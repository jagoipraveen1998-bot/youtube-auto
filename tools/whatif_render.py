"""Render a 'What if' Short from its narration spec, voice and word timing.

    python tools/whatif_render.py whatif/men.json [--board]   # --board: stills only (3 per line), estimated timing if no voice yet
"""
import json, os, shutil, subprocess, sys, tempfile
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
FPS = 30
spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
board = "--board" in sys.argv
out = ROOT / "whatif" / "out"; out.mkdir(parents=True, exist_ok=True)
wj = out / f"{spec['id']}_words.json"


def timing():
    """Per line: start a, and words [text, t0, t1]. Untimed words are spread between their timed neighbours."""
    words = [w for l in spec["lines"] for w in l.split()]
    if wj.exists():
        J = json.loads(wj.read_text()); times, dur = J["times"] or [None] * len(words), J["dur"]
        assert J["words"] == words, "the voice was made from different lines: run the voice job again"
    else:                                      # no voice yet: about 2.9 words a second with a short gap between lines
        times, t, dur = [], 0.3, 0
        for l in spec["lines"]:
            for w in l.split():
                d = 0.16 + 0.045 * len(w); times.append((t, t + d)); t += d + 0.04
            t += 0.35
        dur = t
    T = [list(x) if x else None for x in times]
    for k in range(len(T)):
        if T[k] is None:
            a = next((T[j][1] for j in range(k - 1, -1, -1) if T[j]), 0.0)
            nb = next(((j, T[j][0]) for j in range(k + 1, len(T)) if T[j]), (len(T), dur))
            gap = (nb[1] - a) / (nb[0] - k + 1); T[k] = [a + gap * 0.1, a + gap * 0.9]
    lines, n = [], 0
    for li, l in enumerate(spec["lines"]):
        ws = l.split(); seg = [[w, round(T[n + j][0], 3), round(T[n + j][1], 3)] for j, w in enumerate(ws)]; n += len(ws)
        lines.append({"a": 0.0 if li == 0 else max(seg[0][1] - 0.12, 0), "words": seg})
    return lines, dur


lines, dur = timing()
total = int(round((dur + 0.4) * FPS))
tmp = Path(tempfile.mkdtemp()); web = tmp / "web"; shutil.copytree(ROOT / "whatif" / "web", web)
shutil.copy(web / f"scenes_{spec.get('scenes', 'men')}.js", web / "scenes.js")
if (web / f"plan_{spec['id']}.js").exists(): shutil.copy(web / f"plan_{spec['id']}.js", web / "plan.js")
(web / "timing.js").write_text(f"export const T = {json.dumps({'total': total, 'lines': lines})};\n")
(web / "story.js").write_text("export const SIZE = [1080, 1920];\n")
frames = tmp / "frames"
worker = [sys.executable, str(ROOT / "horror3d" / "render_worker.py"), str(web), str(frames), str(total)]
env = {**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")}
if board:
    picks = []
    for i, l in enumerate(lines):
        a, b = int(l["a"] * FPS), int((lines[i + 1]["a"] if i + 1 < len(lines) else dur) * FPS) - 1
        picks += [a + 4, (a + b) // 2, b - 2]
    subprocess.run(worker + ["1", "0", ",".join(map(str, picks))], check=True, env=env)
    from PIL import Image
    Wt, Ht = 216, 384
    sheet = Image.new("RGB", (Wt * 12, Ht * ((len(picks) + 11) // 12)))
    for k, f in enumerate(picks):
        sheet.paste(Image.open(frames / f"f{f:05d}.jpg").resize((Wt, Ht)), ((k % 12) * Wt, (k // 12) * Ht))
    dst = Path(f"/tmp/{spec['id']}_board.jpg"); sheet.save(dst, quality=82); shutil.copytree(frames, f"/tmp/{spec['id']}_frames", dirs_exist_ok=True)
    print(dst); sys.exit()

X264 = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-maxrate", "7M", "-bufsize", "14M", "-profile:v", "high", "-tune", "animation", "-pix_fmt", "yuv420p"]
from tools.whatif_sound import build
wav, mp4 = out / f"{spec['id']}_mix.wav", out / f"{spec['id']}.mp4"
if "--shard" in sys.argv:      # one contiguous part, for the parallel render on GitHub: --shard 2/8 -> parts/<id>_2.mp4
    i, n = map(int, sys.argv[sys.argv.index("--shard") + 1].split("/")); fr = list(range(total * i // n, total * (i + 1) // n)); W = max(2, (os.cpu_count() or 2) - 1)
    ps = [subprocess.Popen(worker + ["1", "0", ",".join(map(str, fr[k::W]))], env=env) for k in range(W)]
    assert all(p.wait() == 0 for p in ps), "frame render failed"
    parts = ROOT / "parts"; parts.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-start_number", str(fr[0]), "-i", str(frames / "f%05d.jpg"), "-frames:v", str(len(fr)), *X264, str(parts / f"{spec['id']}_{i}.mp4")], check=True); sys.exit()
if "--join" in sys.argv:       # --join 8: parts/<id>_0..7.mp4 + sound -> the finished Short
    n = int(sys.argv[sys.argv.index("--join") + 1]); lst = tmp / "list.txt"; lst.write_text("".join(f"file '{ROOT / 'parts' / (spec['id'] + '_' + str(i) + '.mp4')}'\n" for i in range(n)))
    build(spec, lines, total / FPS, out / f"{spec['id']}_voice.wav", wav)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-i", str(wav), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", f"{total / FPS:.4f}", "-movflags", "+faststart", str(mp4)], check=True)
    nf = int(subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", str(mp4)], capture_output=True, text=True).stdout.strip().strip(","))
    assert abs(nf - total) <= 3, f"{nf} frames, expected {total}"; print(mp4, f"{total / FPS:.1f}s", nf, "frames"); sys.exit()

# full render: two Chrome workers side by side
procs = [subprocess.Popen(worker + ["2", str(k)], env=env) for k in range(2)]
assert all(p.wait() == 0 for p in procs), "frame render failed"
build(spec, lines, total / FPS, out / f"{spec['id']}_voice.wav", wav)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(frames / "f%05d.jpg"), "-i", str(wav),
                *X264, "-c:a", "aac", "-b:a", "192k", "-shortest",
                "-movflags", "+faststart", str(mp4)], check=True)
print(mp4, f"{total / FPS:.1f}s")
