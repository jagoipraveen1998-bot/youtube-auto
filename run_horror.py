import re
"""Make (and upload) one horror Short for CreepyCartoonTales.

    python run_horror.py                     # write, animate, upload
    python run_horror.py --no-upload         # build it only (output_horror/short.mp4)
    python run_horror.py --story horror/stories/six_am.json --voice-file voice.mp3 --no-upload   # local test
"""
import argparse
import json
import os
import random
import shutil
from datetime import datetime, timedelta, timezone
from pathlib import Path

from autotube import horror_video as hv
from autotube.horror_writer import repair, write_story
from autotube.util import ROOT, check_playable, load_config, log

IST = timezone(timedelta(hours=5, minutes=30))


def latest_long_video() -> dict | None:
    """The newest public long video, so every Short sends viewers to it (long videos earn watch hours)."""
    best = None
    for f in ("horror_long_history.json", "horror_history.json"):
        p = ROOT / "data" / f
        if p.exists():
            d = json.loads(p.read_text(encoding="utf-8"))
            for v in d.get("videos" if f.startswith("horror_long") else "long_videos", []):
                if v.get("video_id") and (best is None or str(v.get("date", "")) >= str(best.get("date", ""))):
                    best = v
    return best


CAST_CALL = ("Want to be in a Twist Tales story? 🌀 Comment \"Put me in\" with your FIRST NAME and you might "
             "become the next character! (If you enjoyed this one, a like and follow helps a lot 🙏)")


def link_part2(p1_id: str, p2_id: str) -> None:
    """Put "PART 2 is out" at the top of Part 1's description (never stops the run)."""
    try:
        from autotube.uploader import _client
        yt = _client("YT_HORROR_REFRESH_TOKEN")
        v = yt.videos().list(part="snippet", id=p1_id).execute()["items"][0]["snippet"]
        if p2_id in v.get("description", ""):
            return
        v["description"] = f"▶ PART 2 is out: https://youtube.com/shorts/{p2_id}\n\n" + v.get("description", "")
        yt.videos().update(part="snippet", body={"id": p1_id, "snippet": {
            k: v[k] for k in ("title", "description", "categoryId", "tags", "defaultLanguage", "defaultAudioLanguage") if k in v}}).execute()
        log(f"Part 1 ({p1_id}) now links to Part 2")
    except Exception as exc:
        log(f"Could not link Part 1 to Part 2: {str(exc)[:200]}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-upload", action="store_true")
    ap.add_argument("--story", help="use a story JSON file instead of asking Gemini")
    ap.add_argument("--voice-file", help="use a recorded narration (testing)")
    ap.add_argument("--phase", choices=["all", "prepare", "finish"], default="all",
                    help="prepare: stop once a 3D Short is set up (the workflow renders it on several machines); "
                         "finish: frames are in output_horror/work/frames3d, make the video and upload it")
    args = ap.parse_args()

    import os
    pause = ROOT / "data" / "horror_pause_until.txt"
    if os.environ.get("GITHUB_EVENT_NAME") == "schedule" and pause.exists():
        until = datetime.fromisoformat(pause.read_text(encoding="utf-8").strip())
        if datetime.now(timezone.utc) < until:
            log(f"A scheduled batch is still going out (until {until.astimezone(IST):%d %b %H:%M} IST); skipping this slot")
            return
    cfg = load_config()
    hcfg = cfg["horror"]
    out = ROOT / "output_horror"
    work = out / "work"
    hist_path = ROOT / "data" / "horror_history.json"
    hist = json.loads(hist_path.read_text(encoding="utf-8")) if hist_path.exists() else {"stories": [], "videos": []}
    if args.phase == "finish":                    # the frames were rendered on several machines: finish and publish
        from autotube import horror3d
        story = json.loads((out / "story.json").read_text(encoding="utf-8"))
        try:
            video, thumb, plan = horror3d.make_short(story, None, work, stage="finish")
        except Exception as exc:
            raise SystemExit(f"3D build failed ({type(exc).__name__}: {exc}); nothing uploaded, the story stays in the queue")
        return publish(args, cfg, hcfg, out, hist, hist_path, story, video, thumb, plan)
    shutil.rmtree(out, ignore_errors=True)
    work.mkdir(parents=True)

    catch_up = args.story == "catchup"              # the clock workflow's hourly wake-up: same rules as a scheduled run
    if catch_up:
        args.story = None
    force_auto = args.story == "auto"               # dispatch with story=auto: make today's automatic comedy even if scripts are waiting
    if force_auto:
        args.story = None
    a3 = hcfg.get("auto3d", {})
    if (catch_up or os.environ.get("GITHUB_EVENT_NAME") == "schedule") and a3.get("slots") and a3.get("from"):
        # GitHub starts scheduled runs late or drops them, so the workflow wakes every hour and makes a Short only when
        # fewer have gone out since the campaign began than the slots that have passed (one per run, catching up)
        now = datetime.now(IST); start = datetime.fromisoformat(str(a3["from"])).date()
        end = datetime.fromisoformat(str(a3.get("until", "2999-12-31"))).date()
        due, d = 0, start
        while d <= min(now.date(), end):
            for hm in a3["slots"]:
                h, mi = map(int, str(hm).split(":"))
                if datetime(d.year, d.month, d.day, h, mi, tzinfo=IST) <= now:
                    due += 1
            d += timedelta(days=1)
        done = sum(1 for v in hist["videos"] if str(v.get("date", ""))[:10] >= str(a3["from"]))
        if done >= due:
            log(f"On schedule: {done} Shorts out of {due} due since {a3['from']}; nothing to make this hour")
            return
        log(f"{due - done} Short(s) behind ({done} of {due} since {a3['from']}): making one now")
    if args.story and ("script_queue" in args.story or "horror/episodes" in args.story):   # an approved script (word for word): a queued Short, or a series episode
        script = json.loads(Path(args.story).read_text(encoding="utf-8"))
        log(f"Approved script (remake): {script['id']}")
        if script.get("three_d") == "auto":            # a comedy script for the automatic set: staged, word for word
            from autotube.auto3d import stage_script
            story = stage_script(cfg, script)
        else:
            story = write_story(cfg, hist["stories"], script=script)
        story["part"] = script.get("part")
        story["script_pair"] = script.get("pair")
        story["three_d"] = script.get("three_d")
        story["cta"] = script.get("cta")
        for k in ("episode", "series", "season", "format", "next", "parts", "part_covers", "speed", "cover_line", "cover_offset", "cover_text", "pace", "hashtags"):   # a series episode: horizontal, published as a normal video
            if script.get(k) is not None:
                story[k] = script[k]
        if story.get("episode"):
            story["title"] = script["title"]
            story["description"] = script.get("description", story.get("description", ""))
            story["story_id"] = script["id"]
            done = {x.split(":")[0] for x in hist["stories"]}
            if script["id"] in done and not args.no_upload:
                log(f"{script['id']} is already published: nothing to do")
                return
        if script.get("part"):
            story["min_len"] = 93
    elif args.story:
        story = json.loads(Path(args.story).read_text(encoding="utf-8"))
        if not story.get("storyboard"):        # hand-made storyboards are used exactly as written
            story = repair(story)
    else:
        try:
            queue = ROOT / "horror" / "script_queue"
            done_ids = {x.split(":")[0] for x in hist["stories"]}
            approved = [json.loads(p.read_text(encoding="utf-8")) for p in sorted(queue.glob("*.json"))]
            approved = [s for s in approved if s.get("approved") and s["id"] not in done_ids]
            today = datetime.now(IST).strftime("%Y-%m-%d")
            approved = [s for s in approved if s.get("release_from", "") <= today]     # a script can wait for its day
            if hcfg.get("three_d_only"):                 # 3D only: a story waits in the queue until its 3D set is built
                waiting = [s["id"] for s in approved if not (s.get("three_d") and (ROOT / "horror3d" / "stories" / s["three_d"] / "story.js").exists())]
                approved = [s for s in approved if s["id"] not in waiting]
                if not approved and not hcfg.get("auto3d", {}).get("enabled"):
                    log(f"No approved story has a 3D set yet ({len(waiting)} waiting): skipping this Short (3D only)")
                    return
            auto = None
            a3 = hcfg.get("auto3d", {})
            if a3.get("until") and datetime.now(IST).date().isoformat() > str(a3["until"]) and not force_auto:
                a3 = {}                                 # the 30-day run of automatic comedies is over
                if not approved:
                    log(f"Automatic comedies ended on {hcfg['auto3d']['until']}: skipping this Short")
                    return
            if (force_auto or not approved) and a3.get("enabled"):   # Praveen, 29 Nov 2026: four dark-comedy Shorts a day, written and staged automatically
                from autotube.auto3d import write_auto
                try:
                    auto = write_auto(cfg, hist["stories"])
                except Exception as exc:
                    log(f"Could not write today's comedy ({str(exc)[:200]}): skipping this Short")
                    return
            if auto:
                story = auto
            elif approved and approved[0].get("three_d") == "auto":   # Praveen's approved comedy script: staged automatically, word for word
                script = approved[0]
                log(f"Approved script: {script['id']} ({len(approved)} left in the queue)")
                from autotube.auto3d import stage_script
                try:
                    story = stage_script(cfg, script)
                except Exception as exc:
                    log(f"Could not stage {script['id']} ({str(exc)[:200]}): trying again next hour")
                    return
            elif approved:                                # Praveen's approved scripts, word for word, in order
                script = approved[0]
                log(f"Approved script: {script['id']} ({len(approved)} left in the queue)")
                story = write_story(cfg, hist["stories"], script=script)
                story["part"] = script.get("part")
                story["script_pair"] = script.get("pair")
                story["three_d"] = script.get("three_d")
                story["cta"] = script.get("cta")
                for k in ("speed", "cover_line", "cover_offset", "cover_text", "pace", "hashtags"):   # per-script look, pace and tags
                    if script.get(k) is not None:
                        story[k] = script[k]
                if script.get("part"):
                    story["min_len"] = 93               # two-part stories stay at least 1:30; one-part stories run 50-60 s
            elif hcfg.get("approved_scripts_only"):
                log("No approved script left in horror/script_queue: skipping this Short (add scripts to continue)")
                return
            else:
                part_of = hist.get("open_part")             # yesterday's cliffhanger gets its Part 2 next
                story = write_story(cfg, hist["stories"], part_of=part_of)
                story["part"] = 2 if part_of else 1
            tag = f"(Part {story['part']})"
            if story.get("part") and tag.lower() not in story["title"].lower():          # the writer sometimes forgets: viewers need it
                t = story["title"]
                cut = t.lower().find(" #")
                story["title"] = (t[:cut] + f" {tag}" + t[cut:]) if cut > 0 else f"{t} {tag}"
        except Exception as exc:
            # Gemini down: use an original backup story that has not been posted yet
            used = {x.split(":")[0] for x in hist["stories"]}
            bank = [p for p in sorted((ROOT / "horror" / "stories" / "bank").glob("*.json"))
                    if json.loads(p.read_text(encoding="utf-8")).get("story_id") not in used]
            if not bank:
                raise
            pick = random.choice(bank)
            log(f"Gemini failed ({exc}); using backup story {pick.name}")
            story = repair(json.loads(pick.read_text(encoding="utf-8")))
    (out / "story.json").write_text(json.dumps(story, indent=2, ensure_ascii=False), encoding="utf-8")

    now_ist = datetime.now(IST)
    if os.environ.get("CAST_CALL") == "1" or (now_ist.weekday() == 0 and now_ist.hour < 12):
        story["cast_call"] = True                 # Monday morning's Short invites viewers into a story
    seed = random.randint(0, 10_000)
    take = None
    if not args.voice_file:
        # Praveen's rule: ONLY the storyteller voice. If it can't be had right now, nothing is uploaded:
        # the script stays first in the queue and the next run (03:07 / 08:07 / 14:07 UTC) tries again.
        take = None
        if hcfg.get("voice_provider") == "elevenlabs" and os.environ.get("ELEVENLABS_API_KEY") and not story.get("dialogue"):
            from autotube.eleven import eleven_take           # Praveen, 19 Nov 2026: the ElevenLabs "Jeremy" voice
            work.mkdir(parents=True, exist_ok=True)
            try:
                take = eleven_take([b["line"] for b in story["beats"]], hcfg.get("eleven", {}), work / "take")
            except Exception as exc:                  # e.g. 402: the free plan can't use library voices
                log(f"ElevenLabs failed ({str(exc)[:160]})"); take = None
            if take is None:
                log("ElevenLabs not available: falling back to the Gemini storyteller")
        if take is None and os.environ.get("GEMINI_API_KEY"):
            from autotube.voice import acted_take
            work.mkdir(parents=True, exist_ok=True)
            tcfg = dict(hcfg["acted_take"])
            if story.get("pace") == "brisk":          # a quicker read: short breaths between lines, no long dramatic pauses
                tcfg["style"] = ("a gripping storyteller on the best animated story channels: quick, confident pace, tense and hushed on the "
                                 "scary words, give quoted characters (and any radio or phone) their own voice; only a short breath "
                                 "between lines, no long dramatic pauses")
                tcfg["max_pause"] = 0.45
            if story.get("dialogue"):                 # sitcom: every character speaks in their own voice
                from autotube.voice import cast_take
                take = cast_take([b["line"] for b in story["beats"]], [b.get("speaker") or "narrator" for b in story["beats"]], tcfg, work / "take",
                                 [b.get("note") for b in story["beats"]])
            else:
                take = acted_take([b["line"] for b in story["beats"]], tcfg, work / "take")
        if take is None:
            log(f"Storyteller voice not available for {story.get('story_id')}: nothing uploaded; the script waits for the next run")
            (out / "WAITING_FOR_VOICE").write_text(story.get("story_id", ""), encoding="utf-8")
            return
    video = None
    if story.get("three_d") and take:            # this story has a 3D set: make it in 3D; any failure falls back to the drawn style
        try:
            from autotube import horror3d
            if args.phase == "prepare":           # the workflow renders the frames on several machines, then runs --phase finish
                total = horror3d.make_short(story, take, work, stage="prepare")
                (out / "story.json").write_text(json.dumps(story, indent=2, ensure_ascii=False), encoding="utf-8")
                if os.environ.get("GITHUB_OUTPUT"):
                    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as gh:
                        gh.write(f"render=yes\nframes={total}\n")
                log(f"3D Short prepared ({total} frames): the render machines take over")
                return
            video, thumb, plan = horror3d.make_short(story, take, work)
        except Exception as exc:
            if hcfg.get("three_d_only"):
                raise SystemExit(f"3D build failed ({type(exc).__name__}: {exc}); nothing uploaded, the story stays in the queue")
            log(f"3D build failed ({type(exc).__name__}: {exc}); making this Short in the usual style instead")
            video = None
    if video is None:
        video, thumb, plan = hv.make_short(story, hcfg["voice"], work, seed,
                                           Path(args.voice_file) if args.voice_file else None, take=take)
    return publish(args, cfg, hcfg, out, hist, hist_path, story, video, thumb, plan)


def publish(args, cfg, hcfg, out, hist, hist_path, story, video, thumb, plan):
    length = check_playable(video, 15, 900 if story.get("episode") and not story.get("parts") else 175)   # Shorts up to 3 minutes; episodes up to 15

    full = latest_long_video()
    if story.get("part") == 2 and story.get("script_pair"):
        prev = next((v for v in reversed(hist["videos"]) if v.get("pair") == story["script_pair"]), None)
        if prev:
            story["description"] = f"Part 1: https://youtube.com/shorts/{prev['video_id']}\n" + story["description"]
    elif story.get("part") == 2 and hist.get("open_part", {}).get("video_id"):
        story["description"] = f"Part 1: https://youtube.com/shorts/{hist['open_part']['video_id']}\n" + story["description"]
    if story.get("choices"):
        a, b = story["choices"][:2]
        story["description"] = (f"What would you do? Comment A or B 👇\nA) {a}\nB) {b}\n"
                                + ("Part 2 is coming next. Follow so you don't miss it.\n" if story.get("part") == 1 else "")
                                + "\n" + story["description"])
    if story.get("cast_call"):                   # once a week: viewers can ask to be a character (first name only)
        story["description"] = (CAST_CALL + "\n\n" + story["description"])
    if story.get("cta"):                                  # the end line also opens the description
        story["description"] = story["cta"] + " \U0001F447\n\n" + story["description"]
    if story.get("episode"):                     # a series episode: no Shorts tags, point to the next one
        description = "\n".join([story["description"], "", *([f"Next: {story['next']}.", ""] if story.get("next") else []),
                                 " ".join(hcfg.get("hashtags", ["#twisttales"])[1:])])
    else:
        description = "\n".join([story["description"], "",
                             *([f"🎬 Full animated story: {full['title']} → https://youtu.be/{full['video_id']}", ""] if full else []),
                             "Twist Tales: original animated stories, and every one ends with a twist. New Short every day.",
                             "", " ".join(list(dict.fromkeys(hcfg.get("hashtags", ["#shorts"]) + story.get("hashtags", [])))[:12])])   # channel tags + the story's own (e.g. #superhero)
    (out / "description.txt").write_text(description, encoding="utf-8")
    tags = list(dict.fromkeys(story.get("tags", []) + hcfg.get("extra_tags", [])))
    title = re.sub(r"\s*#\w+", "", story["title"]).strip()[:100]   # clean hook title; the hashtags live in the description

    if args.no_upload or story.get("parts"):     # an episode cut into parts goes out through data/upload_queue.json
        log(f"Upload skipped. Files are in {out.name}/ ({length:.0f}s)"
            + (f"; {len(story['parts'])} parts are published from the upload queue" if story.get("parts") else ""))
        return

    from autotube.uploader import _client, upload
    # safety: never post a horror Short to the wrong channel
    me = _client("YT_HORROR_REFRESH_TOKEN").channels().list(part="snippet", mine=True).execute()
    names = [c["snippet"]["title"] for c in me.get("items", [])]
    ids = [c["id"] for c in me.get("items", [])]
    if hcfg.get("channel_id") not in ids:            # by channel ID: the name changed (CreepyCartoonTales -> Twist Tales)
        raise SystemExit(f"YT_HORROR_REFRESH_TOKEN belongs to {names}, not {hcfg.get('channel')}. "
                         "Re-run get_youtube_token.py and pick Twist Tales (formerly CreepyCartoonTales).")
    ycfg = {"youtube": hcfg["youtube"], "channel": {"language": "en"}}
    video_id = upload(video, thumb, title, description, tags, ycfg, token_env="YT_HORROR_REFRESH_TOKEN")
    today = datetime.now(IST).strftime("%Y-%m-%d %H:%M")
    hist["stories"] = (hist["stories"] + [f"{story['story_id']}: {story['beats'][0]['line']}"])[-300:]
    hist["videos"] = (hist["videos"] + [{"date": today, "title": title, "video_id": video_id,
                                         "length": f"{length:.0f}s"}])[-300:]
    if story.get("script_pair"):
        hist["videos"][-1]["pair"] = story["script_pair"]
    if story.get("part") == 1 and not story.get("script_pair"):   # remember the cliffhanger: the next Short is its Part 2
        hist["open_part"] = {"title": title, "video_id": video_id, "lines": [b["line"] for b in story["beats"]]}
    elif story.get("part") == 2 and not story.get("script_pair"):
        hist.pop("open_part", None)
    hist_path.parent.mkdir(parents=True, exist_ok=True)
    hist_path.write_text(json.dumps(hist, indent=2, ensure_ascii=False), encoding="utf-8")
    log(f"Horror {'episode' if story.get('episode') else 'Short'} uploaded: https://youtu.be/{video_id}")
    (out / "uploaded.json").write_text(json.dumps({"video_id": video_id, "title": title, "date": today,
                                                   "part": story.get("part"), "pair": story.get("script_pair")}), encoding="utf-8")
    if story.get("part") == 2:                       # Part 1 now points straight to Part 2
        p1 = next((v for v in reversed(hist["videos"][:-1]) if story.get("script_pair") and v.get("pair") == story["script_pair"]), None)
        if p1:
            link_part2(p1["video_id"], video_id)
    # the same Short goes to Instagram as a Reel straight away (skipped quietly if IG_ACCESS_TOKEN is not set);
    # horizontal episodes are not Reels
    try:
        if story.get("episode"):
            raise RuntimeError("episodes are horizontal, not posted as Reels")
        from autotube.instagram import ig_caption, publish_reel
        ig_id = publish_reel(video, ig_caption(title, story.get("description", ""),
                                               hcfg.get("instagram_hashtags", ["#horror", "#reels"])))
        if ig_id:
            hist["videos"][-1]["instagram_id"] = ig_id
            hist_path.write_text(json.dumps(hist, indent=2, ensure_ascii=False), encoding="utf-8")
    except Exception as exc:
        log(f"Instagram Reel failed ({type(exc).__name__}: {exc}); the YouTube Short is already live")

    # translated titles last, and never allowed to hold up the run: they stop after 6 minutes
    import threading
    from autotube.localize import add_languages, subtitle_lines
    th = threading.Thread(target=lambda: add_languages(cfg, video_id, title, description, subtitle_lines(story, plan)), daemon=True)
    th.start(); th.join(360)
    if th.is_alive():
        log("Translations took too long; skipped for this Short")
    import sys; sys.stdout.flush(); sys.stderr.flush()
    os._exit(0)                       # don't wait for a stuck translation thread


if __name__ == "__main__":
    main()
