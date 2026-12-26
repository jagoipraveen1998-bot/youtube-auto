"""Acted voices for a cartoon Short: one Gemini request per character, saved as one clip per line.
    python tools/film_voice.py whatif/film/film01.json   -> whatif/film/film01_voice/NN.wav + words.json"""
import json, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import numpy as np, soundfile as sf
from autotube.voice import _gemini_tts
from autotube.horror3d import _whisper_words

SR = 48000; f = Path(sys.argv[1]); spec = json.loads(f.read_text(encoding="utf-8")); out = f.parent / f"{spec['id']}_voice"; out.mkdir(exist_ok=True)
wj = out / "words.json"; W = json.loads(wj.read_text()) if wj.exists() else {}


def pieces(a, n):
    """Cut a take into n clips at its n-1 longest pauses."""
    h = SR // 100; e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, len(a) - h, h)]); q = e < max(0.012, e.max() * 0.03)
    runs, s = [], None
    for i, x in enumerate(list(q) + [False]):
        if x and s is None: s = i
        if not x and s is not None: runs.append((s, i)); s = None
    first = next((b for a0, b in runs if a0 == 0), 0); last = next((a0 for a0, b in runs if b >= len(q)), len(q)); mid = sorted((r for r in runs if r[0] > first and r[1] < last), key=lambda r: r[0] - r[1])[:n - 1]
    if len(mid) < n - 1: return None
    cut = [first] + [p for r in sorted(mid) for p in r] + [last]
    print("pauses kept", [round((b - a0) / 100, 2) for a0, b in sorted(mid)]); return [a[max(0, cut[2 * k] * h - 600):cut[2 * k + 1] * h + 1600] for k in range(n)]


bad = False
for who, c in spec["cast"].items():
    ks = [k for k, l in enumerate(spec["lines"]) if l[0] == who]
    if all((out / f"{k:02d}.wav").exists() for k in ks): continue
    p = (c["direction"] + "".join(f" Line {n + 1}: {spec['lines'][k][2]}." for n, k in enumerate(ks) if len(spec["lines"][k]) > 2)
         + " Leave a completely silent pause of about two seconds between lines. Speak exactly these words and nothing else:\n" + "\n".join(spec["lines"][k][1] for k in ks))
    for attempt in range(2):
        try:
            mp3, wav = out / f"{who}.mp3", out / f"take_{who}.wav"
            _gemini_tts(who, {"raw_prompt": p, "gemini_voice": c["voice"], "speech_config": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": c["voice"]}}}}, mp3)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3), "-ar", str(SR), "-ac", "1", str(wav)], check=True); mp3.unlink()
        except Exception as x: print(who, "not today:", str(x)[:300]); bad = True; break
        a, _ = sf.read(str(wav), dtype="float32"); cl = pieces(a, len(ks))
        if not cl: print(who, "take without clear pauses"); continue
        for k, x in zip(ks, cl):
            ws = spec["lines"][k][1].split(); got = _whisper_words(x, SR, ws) or [None] * len(ws); W[str(k)] = {"dur": len(x) / SR, "times": got}
            sf.write(str(out / f"{k:02d}.wav"), x, SR); print(k, who, spec["lines"][k][1], f"{len(x) / SR:.2f}s", sum(t is not None for t in got), "of", len(ws), "words heard")
        break
wj.write_text(json.dumps(W))
