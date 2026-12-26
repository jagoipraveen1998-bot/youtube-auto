"""The Story of Us without anyone at the keyboard (approved by Praveen, 24 Dec 2026).
    python tools/story_autopilot.py swap [minutes]   # swap each scheduled episode for its new-look file as soon as that is rendered
    python tools/story_autopilot.py reel             # post the Reel of the video that went live today (or one missed in the last 3 days)
Every finished step leaves a marker file on the branch, so nothing is done twice. Never touches a public video (see whatif_replace.py)."""
import datetime as dt, json, re, subprocess, sys, time
from pathlib import Path

W = Path("whatif"); MARK = W / "replace" / "newlook"; EPS = range(1, 57); SINCE = "2026-12-24T08:56:00+00:00"
now = lambda: dt.datetime.now(dt.timezone.utc)
iso = lambda s: dt.datetime.fromisoformat(s.replace("Z", "+00:00"))


def sh(*a, check=True):
    return subprocess.run(a, check=check, capture_output=True, text=True).stdout.strip()


def save(msg, *paths):
    sh("git", "add", "-A", "-f", *[str(p) for p in paths]); sh("git", "commit", "-qm", msg + " [skip ci]", check=False)
    for _ in range(8):
        if subprocess.run("git pull --rebase -q && git push -q", shell=True).returncode == 0: return
        time.sleep(8)
    sys.exit("could not save the marker: stopping so nothing is done twice")


def swap(minutes):
    end = time.time() + minutes * 60; bad = {}
    while True:
        sh("git", "pull", "--rebase", "-q", check=False); left = []
        for n in EPS:
            e = f"story{n:03d}"; meta = json.loads((W / f"upload_{e}.json").read_text(encoding="utf-8"))
            if (MARK / e).exists() or iso(meta["publish_at"]) < now() + dt.timedelta(minutes=45): continue      # done, or too close to going live
            left.append(e); c = sh("git", "log", "-1", "--format=%cI", "--", f"whatif/out/{e}.mp4")
            if not c or iso(c) < iso(SINCE) or bad.get(e, 0) > time.time(): continue
            old = re.search(r"shorts/([\w-]+)", (W / f"upload_{e}.done").read_text())[1]; j = W / "replace" / f"{e}.json"
            old_done = j.with_suffix(".done")
            if old_done.exists(): old_done.unlink(); j.with_suffix(".new").unlink(missing_ok=True)               # markers of an earlier swap
            j.write_text(json.dumps({"id": e, "old": old})); r = subprocess.run([sys.executable, "tools/whatif_replace.py", str(j)], capture_output=True, text=True)
            print(r.stdout[-400:], r.stderr[-600:], flush=True)
            if r.returncode == 0: MARK.mkdir(parents=True, exist_ok=True); (MARK / e).write_text(now().isoformat()); left.remove(e)
            else: bad[e] = time.time() + 1800                                                                        # the old one is still there; try again later
            save(f"New look: {e} {'swapped' if r.returncode == 0 else 'not yet'}", W / "replace", W / f"upload_{e}.done")
            if r.returncode and re.search("quota|uploadLimitExceeded|exceeded", r.stderr): bad = {f"story{k:03d}": time.time() + 3600 for k in EPS}; break
        print(now().strftime("%H:%M"), len(left), "left", flush=True)
        if not left or time.time() > end: return
        time.sleep(90)


def reel():
    live = {"origin7": dt.date(2026, 12, 24)}
    for p in W.glob("upload_story*.json"): live[p.stem[7:]] = iso(json.loads(p.read_text(encoding="utf-8"))["publish_at"]).date()
    for x, d in sorted(live.items(), key=lambda q: q[1]):
        at = dt.datetime(d.year, d.month, d.day, 12, 5, tzinfo=dt.timezone.utc); done = W / f"ig_{x}.done"
        if done.exists() or not at <= now() < at + dt.timedelta(days=3): continue
        j = next((q for q in (W / f"ig_{x}.json", W / "pending" / f"ig_{x}.json") if q.exists()), None)
        if not j: continue
        v = Path(json.loads(j.read_text(encoding="utf-8"))["video"])                                                    # the daily job downloads only this one video, not all of them
        if not v.exists(): v.parent.mkdir(parents=True, exist_ok=True); v.write_bytes(subprocess.run(["git", "show", f"HEAD:{v.as_posix()}"], check=True, capture_output=True).stdout)
        if (W / "recut" / f"{x}.done").exists():                                                                          # the YouTube version has the faster opening: post the same one
            try:
                from story_recut import cut
                t = Path("/tmp") / v.name; cut(x, v, t); v.write_bytes(t.read_bytes())
            except Exception as err: print("faster opening not made, posting the original:", str(err)[:200])
        subprocess.run([sys.executable, "tools/whatif_instagram.py", str(j)], check=True); made = j.with_suffix(".done")
        if made != done: made.rename(done)
        sh("git", "checkout", "--ignore-skip-worktree-bits", "--", v.as_posix(), check=False)
        save(f"Reel posted: {x}", W / f"ig_{x}.done"); return print("posted", x)
    print("no Reel due")


if __name__ == "__main__":
    swap(int(sys.argv[2]) if len(sys.argv) > 2 else 20) if sys.argv[1] == "swap" else reel()
