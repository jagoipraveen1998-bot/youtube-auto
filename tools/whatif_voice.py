"""Voice and word timing for a 'What if' Short (runs on GitHub: Gemini TTS + Whisper).

    python tools/whatif_voice.py whatif/men.json      -> whatif/out/<id>_voice.wav, <id>_words.json
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import soundfile as sf
from autotube.voice import acted_take
from autotube.horror3d import _whisper_words

spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
out = Path("whatif/out"); out.mkdir(parents=True, exist_ok=True)
words = [w for l in spec["lines"] for w in l.split()]
for attempt in range(3):              # a take that skips or garbles lines (Whisper can't find them) is made again
    wav = acted_take(spec["lines"], spec["voice"], out / f"{spec['id']}_take{attempt}")
    if not wav:
        sys.exit("Gemini could not perform the voice today")
    a, sr = sf.read(str(wav), dtype="float32")
    got = _whisper_words(a, sr, words)
    if got is None:
        break
    n = len(words); first = sum(t is not None for t in got[:12]); total = sum(t is not None for t in got)
    if first >= 6 and total >= 0.93 * n:
        break
    print(f"Take {attempt + 1} rejected: {total}/{n} words heard, {first}/12 of the opening")
if not got or sum(t is not None for t in got) < 0.85 * len(words):
    sys.exit("take rejected: too few words of the script are in the recording")
sf.write(str(out / f"{spec['id']}_voice.wav"), a, sr)
(out / f"{spec['id']}_words.json").write_text(json.dumps({"sr": sr, "dur": len(a) / sr, "lines": [len(l.split()) for l in spec["lines"]],
                                                          "words": words, "times": got}, indent=0))
print(f"{len(a) / sr:.1f}s, {sum(t is not None for t in (got or []))}/{len(words)} words timed")
