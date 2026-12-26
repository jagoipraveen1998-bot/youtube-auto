"""Replace a scheduled (still private) Short: upload the new version for the same time, check it, then delete the old one.
    python tools/whatif_replace.py whatif/replace/story001.json     # {"id": "story001", "old": "<video id>"}
Never touches a video that is already public, or one whose title or time does not match."""
import json, sys, time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from autotube.uploader import _client, upload
from autotube.util import load_config

req = Path(sys.argv[1]); job = json.loads(req.read_text()); done = req.with_suffix(".done"); state = req.with_suffix(".new")
up = Path(f"whatif/upload_{job['id']}.json"); meta = json.loads(up.read_text(encoding="utf-8")); mark = up.with_suffix(".done")
hcfg = load_config()["horror"]; yt = _client("YT_HORROR_REFRESH_TOKEN")
assert hcfg["channel_id"] in [c["id"] for c in yt.channels().list(part="snippet", mine=True).execute().get("items", [])], "wrong channel"


def info(v):
    it = yt.videos().list(part="snippet,status,processingDetails", id=v).execute().get("items", []); return it[0] if it else None


def scheduled(v, what):
    x = info(v); assert x, f"{what} {v} not found"
    st = x["status"]; assert x["snippet"]["channelId"] == hcfg["channel_id"], f"{what}: other channel"
    assert st["privacyStatus"] == "private" and st.get("publishAt", "")[:16] == meta["publish_at"][:16], f"{what} {v}: {st['privacyStatus']} {st.get('publishAt')}, expected private {meta['publish_at']}"
    return x


old = job["old"]; assert old in mark.read_text(), f"{old} is not the recorded upload of {job['id']}"
o = scheduled(old, "old"); assert o["snippet"]["title"][:30] == job.get("old_title", meta["title"]).strip()[:30], f"old title differs: {o['snippet']['title']}"
if state.exists():
    new = state.read_text().strip()
else:
    ycfg = {"youtube": {**hcfg["youtube"], "category_id": meta.get("category_id", "27")}, "channel": {"language": "en"}}
    new = upload(Path(job.get("video", meta["video"])), None, meta["title"], meta["description"], meta["tags"], ycfg, token_env="YT_HORROR_REFRESH_TOKEN", publish_at=meta["publish_at"]); state.write_text(new)
assert new != old
for k in range(40):                       # wait until YouTube has processed the new file
    x = scheduled(new, "new"); s = x["status"]["uploadStatus"]
    if s == "processed": break
    assert s == "uploaded", f"new {new}: {s} {x['status'].get('failureReason') or x['status'].get('rejectionReason')}"
    time.sleep(15)
else:
    sys.exit(f"new {new} not processed yet: old one kept")
yt.videos().delete(id=old).execute()
mark.write_text(f"https://youtube.com/shorts/{new} scheduled {meta['publish_at']}"); done.write_text(f"{new} replaced {old}")
print(f"{job['id']}: https://youtube.com/shorts/{new} scheduled {meta['publish_at']}; old {old} deleted")
