"""Sound for the automatic comedies: a quiet room or street, light strings, and per line the sound the plan asks for
(knock, ring, doorbell, thud, pop, crash, cheer, laugh, cash, whoosh, sting), timed to the line's pop word."""
import json
import re
import sys, pathlib
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2]))
from soundkit import Mix

PLAN = None                                      # set by autotube/horror3d.py from the story; plan.js is the fallback


def _plan():
    if PLAN:
        return PLAN
    t = (pathlib.Path(__file__).parent / "plan.js").read_text(encoding="utf-8")
    return json.loads(t[t.index("{"):t.rindex("}") + 1])


def tone(m, at, f, d, g, decay=6.0):
    tt = np.arange(int(d * m.SR)) / m.SR
    m.put(m.sfx, at, np.sin(2 * np.pi * f * tt) * np.exp(-tt * decay) * g)


def crowd(m, at, d, g):
    n = int(d * m.SR); tt = np.arange(n) / m.SR
    m.put(m.sfx, at, m.bp(m.nz(d)[:n], 300, 2600) * np.minimum(1, tt / 0.15) * np.minimum(1, (d - tt) / 0.3 + 1e-3) * g)


def build(shots, total, FPS, SR):
    plan = _plan(); L = plan["lines"]
    ids = [f"s{i}" for i in range(len(shots))]
    m = Mix(shots, total, FPS, SR, ids, seed=len(plan.get("title", "")) or 7)
    m.room(0.3)
    m.score(style="strings")
    for i, l in enumerate(L[:len(shots)]):
        sid = ids[i]
        if l["place"] in ("street", "street_night", "park", "graveyard"):
            m.wind(0.2, mask=m.span(m.a(sid), m.b(sid)))
        at = m.word(sid, l["pop"]["word"]) if l.get("pop") else m.a(sid, 6)
        s = l.get("sfx", "none")
        if s == "knock":
            m.knock(at, 0.6, 3, 0.25)
        elif s in ("ring", "doorbell"):
            for k in range(2 if s == "doorbell" else 4): tone(m, at + k * 0.45, 880 if s == "doorbell" else 1320, 0.35, 0.18, 5)
        elif s == "thud": m.thud(at, 0.7)
        elif s == "pop": m.pop(at, 0.6, 600)
        elif s == "crash": m.thud(at, 0.9); crowd(m, at, 0.4, 0.2)
        elif s == "cheer": crowd(m, at, 1.6, 0.35)
        elif s == "laugh": crowd(m, at, 1.2, 0.25)
        elif s == "cash": tone(m, at, 1320, 0.4, 0.15); tone(m, at + 0.12, 1760, 0.5, 0.15)
        elif s == "whoosh": m.whoosh(at, 0.5, 0.4)
        elif s == "sting": m.sting(at, 0.7)
        if l.get("pop") and s == "none":
            m.pop(at, 0.35, 700)
        if l.get("twist"):
            m.hush(at - 0.5, at); m.sting(at, 0.8)
    m.tail(m.b(ids[min(len(shots), len(L)) - 1], -30), 0.35)
    return m.done()
