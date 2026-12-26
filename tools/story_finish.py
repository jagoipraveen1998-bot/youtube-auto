"""Finish the prepared Story of Us episodes without anyone at the keyboard (approved by Praveen, 24 Dec 2026).
    python tools/story_finish.py voices      # record every missing voice the free daily limit allows
    python tools/story_finish.py todo        # print the episodes that have a voice but no video yet (JSON)
    python tools/story_finish.py upload      # check each finished video and schedule it on its own date
Only episodes 71-100 of The Story of Us and 101-120 (The Story of Tomorrow, episodes 1-20; approved by Praveen, 25 Dec 2026), whose scripts, titles and dates are already in the repo. To stop everything: add a file whatif/autopilot/STOP."""
import datetime as dt, json, re, subprocess, sys, time
from pathlib import Path

W = Path("whatif"); OUT = W / "out"; EPS = [f"story{n:03d}" for n in range(71, 121)]; STOP = (W / "autopilot" / "STOP").exists()


def git(*a):
    return subprocess.run(["git", *a], capture_output=True, text=True)


def save(msg, *paths):
    paths and git("add", "-f", "--sparse", *map(str, paths)); git("commit", "-qm", msg + " [skip ci]")
    for _ in range(12):
        if subprocess.run("git pull --rebase -q origin whatif-shorts && git push -q origin HEAD:whatif-shorts", shell=True).returncode == 0: return
        time.sleep(7)
    sys.exit("could not save to the branch: stopping so nothing is done twice")


def tracked():
    return set(git("ls-tree", "--name-only", "HEAD", "whatif/out/").stdout.split())


def voices():
    for e in EPS:
        if STOP or (OUT / f"{e}_voice.wav").exists() or (W / f"upload_{e}.done").exists(): continue
        r = subprocess.run([sys.executable, "tools/whatif_voice.py", str(W / f"{e}.json")])
        if r.returncode == 0: save(f"Voice for {e}", OUT / f"{e}_voice.wav", OUT / f"{e}_words.json")
        else: print("no voice today for", e, flush=True)


def todo():
    t = tracked()
    return [] if STOP else [e for e in EPS if f"whatif/out/{e}_voice.wav" in t and f"whatif/out/{e}.mp4" not in t and not (W / f"upload_{e}.done").exists()][:16]


def check(e):
    """The faults a machine can see: wrong size, wrong length, no sound, black or frozen picture."""
    f = str(OUT / f"{e}.mp4"); p = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f], capture_output=True, text=True, check=True).stdout)
    v = next(s for s in p["streams"] if s["codec_type"] == "video"); d = float(p["format"]["duration"]); want = json.loads((OUT / f"{e}_words.json").read_text())["dur"]
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-vf", "blackdetect=d=1.5:pix_th=0.04,freezedetect=n=-60dB:d=4", "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    vol = float(re.search(r"mean_volume: (-?[\d.]+)", log)[1]); bad = []
    if (v["width"], v["height"]) != (1080, 1920): bad.append(f"size {v['width']}x{v['height']}")
    if abs(d - want) > 1.2 or not 40 < d < 179: bad.append(f"length {d:.1f}s, voice {want:.1f}s")
    if vol < -35: bad.append(f"sound too quiet ({vol} dB)")
    if "black_start" in log: bad.append("black picture")
    if "freeze_start" in log: bad.append("frozen picture")
    return bad


def upload():
    failed = []
    for e in EPS:
        up, done, claim = W / f"upload_{e}.json", W / f"upload_{e}.done", W / f"upload_{e}.claim"; mp4 = OUT / f"{e}.mp4"
        if STOP or done.exists() or up.exists() or f"whatif/out/{e}.mp4" not in tracked(): continue      # an existing upload_ file belongs to the other upload job
        if claim.exists(): failed.append(f"{e}: an earlier upload stopped half way; look in YouTube Studio before trying again"); continue
        meta = W / "queue" / "meta" / f"upload_{e}.json"; at = dt.datetime.fromisoformat(json.loads(meta.read_text(encoding="utf-8"))["publish_at"].replace("Z", "+00:00"))
        if at < dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=1): failed.append(f"{e}: its date has passed"); continue
        if not mp4.exists(): mp4.write_bytes(subprocess.run(["git", "show", f"HEAD:{mp4.as_posix()}"], capture_output=True, check=True).stdout)
        if bad := check(e): failed.append(f"{e}: " + ", ".join(bad)); continue
        claim.write_text(dt.datetime.now(dt.timezone.utc).isoformat()); save(f"Uploading {e}", claim)      # the claim is saved first, so a crash can never lead to a second upload
        up.write_text(meta.read_text(encoding="utf-8"), encoding="utf-8")
        r = subprocess.run([sys.executable, "tools/whatif_upload.py", str(up)], capture_output=True, text=True); log = r.stdout + r.stderr; print(log[-1500:], flush=True)
        if r.returncode or not done.exists():
            if re.search("quotaExceeded|uploadLimitExceeded|exceeded your|invalid_grant", log):            # YouTube refused it before anything was uploaded: the next run may try again
                claim.unlink(); git("rm", "-q", "--cached", "--sparse", str(claim)); git("commit", "-qm", f"Release {e} [skip ci]"); save(f"Release {e}")
            failed.append(f"{e}: upload failed"); break
        claim.unlink(); git("rm", "-q", "--cached", "--sparse", str(claim)); save(f"Scheduled {e}", done, up); print("scheduled", e, done.read_text())
    if failed: sys.exit("NOT scheduled:\n" + "\n".join(failed))                                         # a red run makes GitHub e-mail Praveen


if __name__ == "__main__":
    a = sys.argv[1]; print(json.dumps(todo())) if a == "todo" else {"voices": voices, "upload": upload}[a]()
    if a == "upload":
        import os; from story_recut import run; run(int(os.environ.get("RECUT_MIN", "68")))      # faster openings (26 Dec 2026)
