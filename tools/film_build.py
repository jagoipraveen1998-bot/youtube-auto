"""Timeline for a cartoon Short: places the voice clips, writes timing.js. python tools/film_build.py whatif/film/film01.json <web folder>"""
import json, sys
from pathlib import Path
f = Path(sys.argv[1]); spec = json.loads(f.read_text(encoding="utf-8")); W = json.loads((f.parent / f"{spec['id']}_voice" / "words.json").read_text())
G = spec.get("gaps", {}); t = spec.get("lead", 0.25); L = []
for k, l in enumerate(spec["lines"]):
    x = W[str(k)]; ws = l[1].split(); g = G.get(str(k), [0.12, 0.12]); start = t + g[0]; tm = [list(q) if q else None for q in x["times"]]; n = len(ws)      # g = [quiet before, quiet after]
    known = [i for i in range(n) if tm[i]]; tail = x["dur"] - 0.05
    for i in range(n):
        if tm[i] is None:
            a = max([tm[j][1] for j in known if j < i] or [0.04]); b = min([tm[j][0] for j in known if j > i] or [tail]); m = sum(1 for j in range(n) if tm[j] is None and (max([z for z in known if z < i] or [-1]) < j < min([z for z in known if z > i] or [n]))); p = sum(1 for j in range(i) if j not in known and j > max([z for z in known if z < i] or [-1])); tm[i] = None or [a + (b - a) * p / m, a + (b - a) * (p + 1) / m]
    L.append({"who": l[0], "cut": round(t, 3), "a": round(start, 3), "b": round(start + x["dur"], 3), "words": [[w, round(start + q[0], 3), round(start + q[1], 3)] for w, q in zip(ws, tm)]}); t = start + x["dur"] + g[1]
for k, w in spec.get("mid", {}).items(): L[int(k)]["mid"] = round(L[int(k)]["words"][w][1] - L[int(k)]["cut"], 3)
T = round(t, 3); (Path(sys.argv[2]) / "timing.js").write_text(f"export const TOTAL = {T};\nexport const L = {json.dumps(L)};\n", encoding="utf-8")
(f.parent / f"{spec['id']}_timeline.json").write_text(json.dumps({"total": T, "lines": L}, indent=0)); print("total", T, [l["cut"] for l in L])
