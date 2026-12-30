"""Post a 'What if' Short to Instagram as a Reel, once. python tools/whatif_instagram.py whatif/ig_women.json"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from autotube.instagram import publish_reel

job = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
done = Path(sys.argv[1]).with_suffix(".done")
if done.exists():
    sys.exit(f"Already posted: {done.read_text()}")
mid = publish_reel(Path(job["video"]), job["caption"], job.get("cover_ms", 2500))
if not mid:
    sys.exit("Instagram did not accept the Reel")
done.write_text(f"instagram media {mid}")
print(done.read_text())
