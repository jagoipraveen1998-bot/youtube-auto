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
wav = acted_take(spec["lines"], spec["voice"], out / f"{spec['id']}_take")
if not wav:
    sys.exit("Gemini could not perform the voice today")
a, sr = sf.read(str(wav), dtype="float32")
sf.write(str(out / f"{spec['id']}_voice.wav"), a, sr)
words = [w for l in spec["lines"] for w in l.split()]
got = _whisper_words(a, sr, words)
(out / f"{spec['id']}_words.json").write_text(json.dumps({"sr": sr, "dur": len(a) / sr, "lines": [len(l.split()) for l in spec["lines"]],
                                                          "words": words, "times": got}, indent=0))
print(f"{len(a) / sr:.1f}s, {sum(t is not None for t in (got or []))}/{len(words)} words timed")
