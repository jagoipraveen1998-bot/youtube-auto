"""Render chosen frames of the automatic 3D set for a given plan and shot timing (no voice needed).

    python tools/render_pick.py '<plan json>' '<shots json>' <total> '<frame list json>' <out_dir>
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
plan, shots, total, picks, out = json.loads(sys.argv[1]), json.loads(sys.argv[2]), int(sys.argv[3]), json.loads(sys.argv[4]), Path(sys.argv[5])
out.mkdir(parents=True, exist_ok=True)
tmp = Path(tempfile.mkdtemp()); web = tmp / "web"; fr = tmp / "frames"
shutil.copytree(REPO / "horror3d" / "web", web)
shutil.copy(REPO / "horror3d" / "stories" / "auto" / "story.js", web / "story.js")
(web / "plan.js").write_text(f"export const PLAN = {json.dumps(plan, ensure_ascii=False)};\n", encoding="utf-8")
(web / "timing.js").write_text(f"export const TIMING = {json.dumps(shots)};\nexport const TOTAL = {total};\n"
                               f"export const WORDS = {json.dumps([[] for _ in shots])};\n"
                               f"export const VOICE = {json.dumps('00' * total)};\n", encoding="utf-8")
subprocess.run([sys.executable, str(REPO / "horror3d" / "render_worker.py"), str(web), str(fr), str(total), "1", "0",
                ",".join(map(str, picks))], check=True, env={**os.environ, "CHROME_PATH": os.environ.get("CHROME_PATH", "/usr/bin/google-chrome")})
for f in picks:
    shutil.copy(fr / f"f{f:05d}.jpg", out / f"f{f:05d}.jpg")
print(out)
