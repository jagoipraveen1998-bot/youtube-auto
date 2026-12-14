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


# ---------- silent comedy: a bouncy little tune and cartoon effects ----------
def _pluck(m, f, d, decay=9.0, bright=0.35):
    tt = np.arange(int(d * m.SR)) / m.SR
    return (np.sin(2 * np.pi * f * tt) + bright * np.sin(4 * np.pi * f * tt) + 0.15 * np.sin(6 * np.pi * f * tt)) * np.exp(-tt * decay) * np.minimum(1, tt / 0.004)


def comedy_tune(m, t0, t1, bpm=132, seed=3):
    """Oom-pah bass, offbeat chord stabs and a cheeky pizzicato melody (C major, I-vi-IV-V)."""
    rng = np.random.default_rng(seed)
    beat = 60.0 / bpm
    prog = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62])]
    scale = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76]
    hz = lambda n: 440.0 * 2 ** ((n - 69) / 12)
    t, bar, mel = t0, 0, 4
    while t < t1:
        root, chord = prog[bar % 4]
        for b in range(4):
            at = t + b * beat
            if at >= t1: break
            m.put(m.mus, at, _pluck(m, hz(root + (7 if b % 2 else 0) - 12), beat * 0.9, 7, 0.2) * 0.55)   # oom (root) ... pah (fifth)
            if b % 2:
                for n in chord: m.put(m.mus, at, _pluck(m, hz(n), beat * 0.4, 16, 0.5) * 0.16)            # stab
            for h in (0, 0.5):                                                                            # melody: 8th notes, some rests
                if rng.random() < 0.72:
                    mel = int(np.clip(mel + rng.choice([-2, -1, 1, 1, 2, 3, -3]), 0, len(scale) - 1))
                    if h == 0 and b == 0: mel = scale.index(chord[0]) if chord[0] in scale else mel
                    m.put(m.mus, at + h * beat, _pluck(m, hz(scale[mel] + 12), beat * 0.45, 14, 0.6) * 0.32)
        t += 4 * beat; bar += 1


def cartoon(m, at, name):
    SR = m.SR
    def T(d): return np.arange(int(d * SR)) / SR
    if name == "boing":
        tt = T(0.7); f = 160 + 90 * np.sin(2 * np.pi * 14 * tt) * np.exp(-tt * 5)
        m.put(m.sfx, at, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4) * 0.8)
    elif name in ("slide_up", "slide_down", "slide"):
        tt = T(0.55); lo, hi = (500, 1500) if name != "slide_down" else (1500, 420)
        f = lo + (hi - lo) * (tt / tt[-1]) ** 0.8 + 18 * np.sin(2 * np.pi * 7 * tt)
        m.put(m.sfx, at, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, tt / 0.03) * np.minimum(1, (tt[-1] - tt) / 0.05) * 0.55)
    elif name == "splat":
        n = int(0.35 * SR); x = m.lp(m.nz(0.35)[:n], 900) * np.exp(-np.arange(n) / SR * 14); m.put(m.sfx, at, x * 1.4); m.thud(at, 0.5)
    elif name == "plink":
        tone(m, at, 1760, 0.12, 0.18, 30)
    elif name == "tiptoe":                      # four little plinks
        for k, f in enumerate((1568, 1760, 1568, 1976)): tone(m, at + k * 0.18, f, 0.1, 0.14, 32)
    elif name == "zip":
        n = int(0.28 * SR); tt = np.arange(n) / SR; x = m.bp(m.nz(0.28)[:n], 1500, 6000) * np.minimum(1, tt / 0.2) * np.exp(-np.maximum(0, tt - 0.2) * 40)
        m.put(m.sfx, at, x * 0.9)
    elif name == "honk":
        tt = T(0.32); m.put(m.sfx, at, np.sign(np.sin(2 * np.pi * 330 * tt)) * 0.18 * np.minimum(1, tt / 0.01) * np.minimum(1, (tt[-1] - tt) / 0.04))
    elif name == "ding":
        tone(m, at, 1760, 0.9, 0.25, 4)
    elif name == "thud": m.thud(at, 0.8)
    elif name == "crash": m.thud(at, 1.0); crowd(m, at, 0.5, 0.25); tone(m, at + 0.05, 2400, 0.3, 0.08, 9)
    elif name == "pop": m.pop(at, 0.6, 600)
    elif name == "whoosh": m.whoosh(at, 0.45, 0.5)
    elif name == "sting": m.sting(at, 0.8)
    elif name == "cheer": crowd(m, at, 1.6, 0.35)
    elif name == "laugh": crowd(m, at, 1.2, 0.3)
    elif name == "gulp": tone(m, at, 220, 0.25, 0.4, 10); tone(m, at + 0.12, 160, 0.25, 0.4, 10)


def build_silent(shots, total, FPS, SR, plan):
    L = plan["lines"]; ids = [f"s{i}" for i in range(len(shots))]
    m = Mix(shots, total, FPS, SR, ids, seed=11)
    m.cut_sounds = False                         # the music carries the cuts
    m.room(0.15)
    comedy_tune(m, 0.0, total / FPS, bpm=plan.get("bpm", 132), seed=plan.get("music_seed", 3))
    for i, l in enumerate(L[:len(shots)]):
        a = m.a(ids[i])
        for t, name in l.get("sfx", []) if isinstance(l.get("sfx"), list) else []:
            cartoon(m, a + t, name)
        for t0, t1 in l.get("hush", []):         # the music stops dead for a frozen moment
            m.hush(a + t0, a + t1)
    return m.done(amb=0.02, sfx=0.42, mus=0.3, bgm=0.0)


def build(shots, total, FPS, SR):
    plan = _plan(); L = plan["lines"]
    if plan.get("silent"):
        return build_silent(shots, total, FPS, SR, plan)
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
