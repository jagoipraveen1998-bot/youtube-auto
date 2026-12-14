"""Silent Bunkley comedies: no words, just actions, music and cartoon sounds (Praveen, 14 Dec 2026).

Each gag is a list of beats. A beat: place[/night], camera (wide | medium | close + focus), duration in seconds, and per
character keyframes [t, x, z, lift] (t = seconds from the beat's start; x across the room, z depth: -1.2 front .. -1.7 back),
plus timelines for faces, poses, looks and rolls (falls), flying props, pop-up words and sound effects.

    python tools/silent_gags.py            # write the queue files
    python tools/silent_gags.py --board N  # render storyboard frames of queue file N (e.g. 2001)
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from autotube.auto3d import FAMILY  # noqa: E402

D, R, T, G, P, M = "Doug", "Rita", "Tyler", "Grandma Edna", "Mr Pruitt", "Officer Mike"
LOOK = {m["name"]: m["look"] for m in FAMILY}


def ch(name, keys, **kw):
    return {"name": name, "keys": keys, **kw}


GAGS = {
"last-slice": dict(
    n=2001, title="The Last Slice of Cake (No Words Needed)", cta="Tag the friend who always steals the last slice",
    description="Midnight. One slice of cake left. Grandma is watching. Doug is not smart.", cover=["THE LAST", "SLICE"],
    hashtags=["#comedy", "#cartoon", "#nowords"], cover_line=5, cover_offset=50,
    beats=[
        dict(place="kitchen", light="night", cam="wide", dur=3.2,
             chars=[ch(D, [[0, -2.8, -1.5], [2.8, -0.7, -1.5]], act="tiptoe", expr="grin", pose="hold", looks=[[0, 0.9]])],
             props=[dict(icon="cake", keys=[[0, 0.7, 0.95, -2.95]], s=0.24)],
             pops=[[2.2, "LAST SLICE", "pink", 0.7, 1.6]], sfx=[[0.2, "tiptoe"], [1.1, "tiptoe"], [2.0, "tiptoe"]]),
        dict(place="kitchen", light="night", cam="close", focus=D, dur=1.8,
             chars=[ch(D, [[0, -0.7, -1.5]], expr="smug", pose="reach", looks=[[0, 0.7]])], sfx=[[0.7, "gulp"]]),
        dict(place="kitchen", light="night", cam="medium", dur=2.8,
             chars=[ch(D, [[0, -0.7, -1.5], [1.0, -0.1, -1.5], [1.25, -0.1, -1.5, 0.0], [1.45, -0.1, -1.5, 0.45], [1.75, -0.3, -1.5, 0.0]], act="tiptoe",
                       exprs=[[0, "grin"], [1.25, "shock"]], poses=[[0, "reach"], [1.25, "cheek"]], looks=[[1.25, 0.6]]),
                    ch(G, [[0, 3.6, -1.6], [1.0, 3.6, -1.6], [1.22, 0.9, -1.6]], act="run", exprs=[[0, "stern"]], pose="hips", looks=[[1.3, -0.6]])],
             props=[dict(icon="cake", keys=[[0, 0.7, 0.95, -2.95]], s=0.24)],
             sfx=[[1.05, "zip"], [1.25, "boing"]], hush=[[1.3, 2.8]]),
        dict(place="kitchen", light="night", cam="close", focus=G, dur=2.4,
             chars=[ch(G, [[0, 0.9, -1.6]], expr="stern", poses=[[0, "hips"], [0.7, "point"]], looks=[[0, -0.6]])],
             sfx=[[0.7, "sting"]], hush=[[0, 2.4]]),
        dict(place="kitchen", light="night", cam="medium", dur=4.0,
             chars=[ch(D, [[0, -0.2, -1.5], [1.4, -1.2, -1.5], [1.9, -1.2, -1.5], [2.2, -1.2, -1.5], [3.6, 0.1, -1.5]],
                       act="sneak", exprs=[[0, "smile"], [1.9, "grin"]], poses=[[0, "hang"], [2.2, "reach"]], looks=[[1.5, 0.8]]),
                    ch(G, [[0, 0.9, -1.6], [1.6, 0.9, -1.6], [1.8, 3.8, -1.6]], act="run", expr="stern", pose="point", looks=[[0, -0.6]])],
             props=[dict(icon="cake", keys=[[0, 0.7, 0.95, -2.95]], s=0.24)],
             pops=[[0.4, "♪ ♪", "yellow", -0.6, 1.6]], sfx=[[1.62, "zip"], [3.0, "tiptoe"]]),
        dict(place="kitchen", light="night", cam="medium", dur=3.4,
             chars=[ch(D, [[0, 0.1, -1.5], [0.6, 0.1, -1.5], [1.1, -0.5, -1.4], [1.35, -0.65, -1.4, 0.25], [1.7, -0.8, -1.4, 0.0]], act="run",
                       exprs=[[0, "laugh"], [1.1, "shock"], [1.7, "dazed"]], poses=[[0, "reach"], [0.45, "hold"], [1.1, "up"]],
                       roll=[[1.1, 0], [1.6, 85]])],
             props=[dict(icon="cake", keys=[[0, 0.7, 0.95, -2.95], [0.45, 0.35, 0.95, -1.35], [0.6, 0.35, 0.95, -1.35],
                                            [1.1, -0.6, 1.05, -1.3], [1.5, 0.6, 2.3, -1.3], [1.9, 2.4, 2.2, -1.3], [2.3, 4.4, 1.6, -1.3]], s=0.24, spin=9)],
             pops=[[1.15, "WHOOPS", "yellow", -0.3, 1.2]], sfx=[[1.05, "slide_up"], [1.65, "crash"]]),
        dict(place="kitchen", light="night", cam="medium", dur=2.6,
             chars=[ch(M, [[0, 1.4, -1.5]], exprs=[[0, "neutral"], [0.5, "dazed"]], pose="hang", looks=[[0, -0.5]])],
             props=[dict(icon="cake", keys=[[0, -1.6, 2.1, -1.3], [0.5, 1.4, 1.3, -1.32]], s=0.3, spin=0)],
             pops=[[0.5, "SPLAT!", "pink", 1.1, 1.6]], sfx=[[0.5, "splat"]], hush=[[0.6, 2.6]]),
        dict(place="kitchen", light="night", cam="close", focus=M, dur=2.2,
             chars=[ch(M, [[0, 1.4, -1.5]], expr="stern", poses=[[0, "hang"], [1.0, "hips"]], looks=[[0, -0.4]])],
             props=[dict(icon="cake", keys=[[0, 1.4, 1.3, -1.32]], s=0.3)], sfx=[[1.0, "honk"]]),
        dict(place="kitchen", light="night", cam="medium", dur=3.4, twist=True,
             chars=[ch(D, [[0, 0.2, -1.3]], expr="dazed", pose="hang", roll=[[0, 85]]),
                    ch(G, [[0, 2.6, -1.7], [0.4, 0.6, -1.7]], act="run", exprs=[[0, "laugh"]], poses=[[0, "up"]]),
                    ch(M, [[0, 1.5, -1.5]], expr="stern", pose="point", looks=[[0, -0.6]]),
                    ch(T, [[0, -1.3, -1.6]], expr="grin", pose="phone", looks=[[0, 0.6]])],
             props=[dict(icon="cake", keys=[[0, 1.5, 1.3, -1.32]], s=0.3)],
             pops=[[1.4, "10M VIEWS", "green", -1.2, 1.3]], sfx=[[0.3, "laugh"], [1.4, "cheer"]]),
    ]),
}


def plan_of(g: dict) -> dict:
    names = sorted({c["name"] for b in g["beats"] for c in b["chars"]})
    cast = [{"name": n, "look": LOOK.get(n, {"kind": "man", "hair": "short", "hair_color": "brown", "skin": "light", "outfit": "blue", "extras": []})} for n in names]
    for b in g["beats"]:
        assert b["chars"], f"a beat with nobody in it: {b}"
        for c in b["chars"]:
            assert c["keys"] and all(len(k) >= 3 for k in c["keys"]), c
    return {"silent": True, "title": g["title"], "cast": cast, "lines": g["beats"], "bpm": 132, "music_seed": g["n"] % 97}


def write():
    q = ROOT / "horror" / "script_queue"
    for slug, g in GAGS.items():
        plan = plan_of(g)
        j = {"id": f"silent-{slug}", "title": g["title"], "approved": False, "three_d": "auto", "comedy": "silent",
             "description": g["description"], "cta": g["cta"], "hashtags": g["hashtags"], "cover_text": g["cover"],
             "cover_offset": g.get("cover_offset", 20), "written_by": "Claude, 14 Dec 2026 (silent comedy)", "lines": [],
             "plan": plan}
        (q / f"{g['n']}_silent-{slug}.json").write_text(json.dumps(j, indent=1, ensure_ascii=False), encoding="utf-8")
        print(g["n"], slug, f"{len(g['beats'])} beats, {sum(b['dur'] for b in g['beats']):.1f}s")


def board(n: int):
    """Storyboard: three frames per beat, rendered with the real 3D page (no sound)."""
    import subprocess
    f = next((ROOT / "horror" / "script_queue").glob(f"{n}_*.json"))
    plan = json.loads(f.read_text())["plan"]
    FPS, shots, t = 30, [], 0.0
    for b in plan["lines"]:
        a = int(round(t * FPS)); t += b["dur"]; shots.append({"a": a, "b": int(round(t * FPS)) - 1, "beat": a + 2, "said": int(round(t * FPS)) - 1, "words": []})
    total = int(round((t + 1.0) * FPS)); shots[-1]["b"] = total - 1
    picks = [s["a"] + int((s["b"] - s["a"]) * k) for s in shots for k in (0.1, 0.5, 0.92)]
    out = Path(f"/tmp/silent_{n}"); out.mkdir(exist_ok=True)
    subprocess.run([sys.executable, str(ROOT / "tools" / "render_pick.py"), json.dumps(plan), json.dumps(shots), str(total), json.dumps(picks), str(out)], check=True)
    return out


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--board":
        print(board(int(sys.argv[2])))
    else:
        write()
