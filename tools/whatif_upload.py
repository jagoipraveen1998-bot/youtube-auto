"""Upload a 'What if' Short to Twist Tales (scheduled), once. python tools/whatif_upload.py whatif/upload_men.json"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from autotube.uploader import _client, upload
from autotube.util import load_config

job = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
done = Path(sys.argv[1]).with_suffix(".done")
if done.exists():
    sys.exit(f"Already uploaded: {done.read_text()}")
hcfg = load_config()["horror"]
yt = _client("YT_HORROR_REFRESH_TOKEN")
me = yt.channels().list(part="snippet", mine=True).execute()
if hcfg["channel_id"] not in [c["id"] for c in me.get("items", [])]:
    sys.exit("The token is not for Twist Tales: nothing uploaded")
ycfg = {"youtube": {**hcfg["youtube"], "category_id": job.get("category_id", "27")}, "channel": {"language": "en"}}
vid = upload(Path(job["video"]), None, job["title"], job["description"], job["tags"], ycfg,
             token_env="YT_HORROR_REFRESH_TOKEN", publish_at=job.get("publish_at"))
done.write_text(f"https://youtube.com/shorts/{vid} scheduled {job.get('publish_at')}")
if job.get("comment"):
    try:
        yt.commentThreads().insert(part="snippet", body={"snippet": {"videoId": vid, "topLevelComment": {"snippet": {"textOriginal": job["comment"]}}}}).execute()
        print("Comment posted")
    except Exception as exc:
        print(f"Comment not posted ({str(exc)[:200]})")
print(done.read_text())
