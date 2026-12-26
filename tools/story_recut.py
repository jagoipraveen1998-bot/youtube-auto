"""Faster openings (approved by Praveen, 26 Dec 2026): cut the "Episode N: ..." card out of every video that is not live yet,
use the better titles in tools/story_kit/titles_new.txt (Episodes 3-29), and swap the scheduled upload.
    python tools/story_recut.py run [minutes]        # episodes in date order; safe to run again, goes on where it stopped
    python tools/story_recut.py cut 3 in.mp4 out.mp4
whatif_replace.py uploads the new file first, checks it is scheduled for the same time, and only then deletes the old private one.
Markers: whatif/recut/storyNNN.json (request), .new (new upload), .done. Stops when whatif/autopilot/STOP exists."""
import datetime as dt, json, math, os, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

W = Path("whatif"); R = W / "recut"; EPS = range(3, 121); TMP = Path(os.environ.get("RUNNER_TEMP", "/tmp"))
now = lambda: dt.datetime.now(dt.timezone.utc)
iso = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00"))
git = lambda *a: subprocess.run(["git", *a], check=True, capture_output=True).stdout


def card(e):
    """(start, end) in seconds of the 'Episode N: ...' line, from the voice timing (same rules as whatif_render.py)."""
    spec = json.loads((W / f"{e}.json").read_text(encoding="utf-8")); J = json.loads(git("show", f"HEAD:whatif/out/{e}_words.json"))
    words = [w for l in spec["lines"] for w in l.split()]; assert J["words"] == words, f"{e}: voice and script differ"
    T = [list(x) if x else None for x in (J["times"] or [None] * len(words))]
    for k in range(len(T)):
        if T[k] is None:
            a = next((T[j][1] for j in range(k - 1, -1, -1) if T[j]), 0.0)
            nb = next(((j, T[j][0]) for j in range(k + 1, len(T)) if T[j]), (len(T), J["dur"])); g = (nb[1] - a) / (nb[0] - k + 1); T[k] = [a + g * .1, a + g * .9]
    at, i = [], 0
    for li, l in enumerate(spec["lines"]): at.append(0.0 if li == 0 else max(round(T[i][0], 3) - .12, 0)); i += len(l.split())
    c = [i for i in (1, 2) if re.match(r"episode [a-z-]+", spec["lines"][i], re.I)]; assert len(c) == 1, f"{e}: no single episode line"
    a, b = at[c[0]], at[c[0] + 1]; assert 1.5 < b - a < 8 and 3 < a < 20, f"{e}: odd timing {a:.2f}-{b:.2f}"
    return a, b


def cut(e, src, dst):
    a, b = (math.ceil(x * 30 - 1e-6) for x in card(e)); n = int(probe(src)[1]); t = Path(str(dst) + ".part.mp4")
    fc = (f"[0:v]split[x][y];[x]trim=end_frame={a},setpts=PTS-STARTPTS[v1];[y]trim=start_frame={b},setpts=PTS-STARTPTS[v2];[v1][v2]concat=n=2:v=1[v];"
          f"[0:a]asplit[p][q];[p]atrim=end={a/30:.4f},asetpts=PTS-STARTPTS,afade=t=out:st={a/30-.05:.4f}:d=0.05[a1];"
          f"[q]atrim=start={b/30:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.05[a2];[a1][a2]concat=n=2:v=0:a=1[a]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-filter_complex", fc, "-map", "[v]", "-map", "[a]", "-r", "30", "-c:v", "libx264", "-crf", "19",
                    "-preset", "veryfast", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(t)], check=True)
    size, m = probe(t); assert size == "1080x1920" and abs(int(m) - (n - (b - a))) <= 1, f"{e}: {size}, {m} frames, expected {n - (b - a)}"
    d = {k: float(subprocess.run(["ffprobe", "-v", "error", "-select_streams", k, "-show_entries", "stream=duration", "-of", "csv=p=0", str(t)], capture_output=True, text=True, check=True).stdout.strip().strip(",")) for k in "va"}
    assert abs(d["v"] - d["a"]) < .15, f"{e}: sound and picture differ in length {d}"
    t.replace(dst); return a, b


def probe(p):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=width,height,nb_frames", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True).stdout.strip().strip(",").split(",")
    return f"{o[0]}x{o[1]}", o[2]


def make(e):
    out = TMP / f"cut_{e}.mp4"
    if not out.exists(): src = TMP / f"src_{e}.mp4"; src.write_bytes(git("show", f"HEAD:whatif/out/{e}.mp4")); cut(e, src, out); src.unlink()
    return out


def titles(): return {f"story{int(a):03d}": b.strip() for a, b in (l.split("|", 1) for l in Path("tools/story_kit/titles_new.txt").read_text(encoding="utf-8").splitlines() if "|" in l)}


def leftover(e, old, at):
    """A new upload that was made but not noted (the job was stopped in between): use it instead of uploading twice."""
    sys.path.insert(0, "."); from autotube.uploader import _client
    yt = _client("YT_HORROR_REFRESH_TOKEN"); pl = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]; tok = None
    for _ in range(4):
        r = yt.playlistItems().list(part="contentDetails", playlistId=pl, maxResults=50, pageToken=tok).execute(); ids = [i["contentDetails"]["videoId"] for i in r["items"]]
        for v in yt.videos().list(part="status", id=",".join(ids)).execute()["items"]:
            if v["id"] != old and v["status"].get("publishAt", "")[:16] == at[:16]: return v["id"]
        tok = r.get("nextPageToken")
        if not tok: break


def run(minutes):
    from story_autopilot import save
    end = time.time() + minutes * 60; T = titles(); pool = ThreadPoolExecutor(1); ahead = {}; fails = 0
    due = [e for e in (f"story{n:03d}" for n in EPS) if not (R / f"{e}.done").exists() and iso(json.loads((W / f"upload_{e}.json").read_text(encoding="utf-8"))["publish_at"]) > now() + dt.timedelta(hours=2)]
    print(len(due), "to do", flush=True); R.mkdir(exist_ok=True)
    for k, e in enumerate(due):
        if time.time() > end - 480 or (W / "autopilot" / "STOP").exists(): break
        for x in due[k:k + 2]: ahead.setdefault(x, pool.submit(make, x))                  # cut the next one while this one uploads
        up = W / f"upload_{e}.json"; mark = up.with_suffix(".done"); job = R / f"{e}.json"; ig = W / "pending" / f"ig_{e}.json"
        try:
            f = ahead.pop(e).result()
        except Exception as x:
            print("CUT FAILED", e, str(x)[:300], flush=True); fails += 1; continue
        meta = json.loads(up.read_text(encoding="utf-8"))
        if iso(meta["publish_at"]) < now() + dt.timedelta(minutes=90): continue
        if not job.exists():
            if not mark.exists(): continue
            job.write_text(json.dumps({"id": e, "old": re.search(r"shorts/([\w-]+)", mark.read_text())[1], "old_title": meta["title"], "video": str(f)}, ensure_ascii=False), encoding="utf-8")
            if e in T:
                new = f"{T[e]} (The Story of Us, Ep {int(e[5:])})"; assert len(new) <= 100, new
                if ig.exists():
                    c = json.loads(ig.read_text(encoding="utf-8")); c["caption"] = T[e] + "\n" + c["caption"].split("\n", 1)[1]; ig.write_text(json.dumps(c, ensure_ascii=False), encoding="utf-8")
                meta["title"] = new; up.write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
            save(f"Faster opening: {e} starts", job, up, ig if ig.exists() else job)
        else:
            j = json.loads(job.read_text(encoding="utf-8")); st = job.with_suffix(".new")
            if not st.exists():
                v = leftover(e, j["old"], meta["publish_at"])
                if v: st.write_text(v); print("found earlier upload", e, v, flush=True)
            j["video"] = str(f); job.write_text(json.dumps(j, ensure_ascii=False), encoding="utf-8")
        r = subprocess.run([sys.executable, "tools/whatif_replace.py", str(job)], capture_output=True, text=True); print(r.stdout[-300:].strip(), r.stderr[-500:] if r.returncode else "", flush=True)
        save(f"Faster opening: {e} {'swapped' if r.returncode == 0 else 'not yet'}", R, mark); f.unlink(missing_ok=True)
        if r.returncode:
            fails += 1
            if re.search("quota|uploadLimitExceeded|exceeded", r.stderr) or fails > 4: print("stopping: YouTube's daily limit or too many errors; the next run goes on", flush=True); break
    for x in ahead.values(): x.cancel()
    pool.shutdown(wait=True, cancel_futures=True); print("done:", len(list(R.glob("*.done"))), "of", len(EPS), flush=True)


if __name__ == "__main__":
    print(cut(f"story{int(sys.argv[2]):03d}", sys.argv[3], sys.argv[4])) if sys.argv[1] == "cut" else run(int(sys.argv[2]) if len(sys.argv) > 2 else 60)
