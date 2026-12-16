"""Sound for the 'What if' Shorts: voice on top, a dark pulsing bed that ducks under it, a whoosh on every cut,
a hard hit on every number and stamp, a clock tick, and a riser-silence-boom before the turn."""
import numpy as np
from scipy.io import wavfile

SR = 48000
# word hits per line, keyed by how the line starts (index into the line's words)
HITS = {"At midnight": [6], "Four billion": [2, 4], "And by the end": [12], "Hollywood": [11, 18], "Minute one": [2], "Thousands": [4],
        "Where a woman": [10], "Even NASA": [1, 3, 25], "Hour one": [5], "In the US": [4], "Something breaks": [1], "No power": [4, 7, 9],
        "But hospitals": [4], "Ninety-three": [0, 7], "Crime falls": [1], "Day three": [2, 14], "Almost three": [7, 21],
        "The world has": [6], "Women already": [13], "Then someone": [3], "It's the movie": [3, 20, 22], "In twenty eighteen": [2],
        "Those mice": [6], "For humans": [2], "If the labs": [3]}
NO_WHOOSH = ("At midnight", "But that's not", "And humans end", "So what happens")
TURN = "But that's not"


def _idx(spec, prefix):
    return next(i for i, l in enumerate(spec["lines"]) if l.startswith(prefix))


def _env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / a) * np.exp(-t / r)


def hit(rng):
    n = int(SR * 1.4); t = np.arange(n) / SR
    sub = np.sin(2 * np.pi * (48 * np.exp(-t * 3) + 32) * t) * np.exp(-t * 2.6)
    noise = rng.standard_normal(n) * np.exp(-t * 18) * 0.35
    return (sub + noise) * 0.9


def whoosh(rng, dur=0.45):
    n = int(SR * dur); x = rng.standard_normal(n)
    k = np.linspace(0, 1, n); e = np.sin(np.pi * k) ** 2
    # crude band sweep: two moving one-pole filters
    y = np.zeros(n); z = 0.0
    for i in range(0, n):
        a = 0.02 + 0.25 * k[i]; z += a * (x[i] - z); y[i] = z
    return y * e * 1.4


def tick():
    n = int(SR * 0.05); t = np.arange(n) / SR
    return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 160) * 0.5


def riser(dur):
    n = int(SR * dur); t = np.arange(n) / SR; k = t / dur
    f = 180 + 900 * k ** 2
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * k ** 2 * 0.35


def bed(total, lines, turn, seed=3):
    """A low drone and a pulsing bass on A minor; heavier after the turn; out for the turn itself."""
    n = int(SR * total); t = np.arange(n) / SR
    drone = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t) + 0.25 * np.sin(2 * np.pi * 110.3 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.11 * t))
    beat = 60 / 124 / 2
    pulse = np.zeros(n); notes = [55, 55, 55, 65.4, 55, 55, 49, 52]
    k = 0; s = 0.0
    while s < total:
        i0 = int(s * SR); m = min(int(SR * beat * 0.9), n - i0); tt = np.arange(m) / SR
        f = notes[(k // 2) % len(notes)]
        pulse[i0:i0 + m] += (np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + np.sin(2 * np.pi * f * 2 * tt) * 0.5) * np.exp(-tt * 9)
        s += beat; k += 1
    # gentle low-pass on the pulse
    from scipy.signal import lfilter
    y = lfilter([0.08], [1, -0.92], pulse)
    turn_a, turn_b = lines[turn]["a"], lines[turn + 1]["a"]
    after = t > turn_b
    g_pulse = np.where(t < turn_a, 0.55 + 0.25 * (t / turn_a), np.where(after, 0.9, 0.0))
    g_drone = np.where((t >= turn_a) & ~after, 0.25, np.where(after, 0.55, 0.4))
    out = drone * g_drone * 0.22 + y * g_pulse * 0.9
    fade = np.clip((total - t) / 1.2, 0, 1)
    return out * fade


def build(spec, lines, total, voice_wav, out_wav):
    global HITS, NO_WHOOSH, TURN
    snd = spec.get("sound")
    if snd:
        HITS, NO_WHOOSH, TURN = snd["hits"], tuple(snd["no_whoosh"]), snd["turn"]
    rng = np.random.default_rng(7)
    sr, v = wavfile.read(str(voice_wav))
    v = v.astype(np.float32) / (32768.0 if v.dtype == np.int16 else 1.0)
    if v.ndim > 1:
        v = v.mean(axis=1)
    if sr != SR:
        v = np.interp(np.arange(0, len(v), sr / SR), np.arange(len(v)), v).astype(np.float32)
    n = int(SR * total)
    voice = np.zeros(n, np.float32); voice[:min(n, len(v))] = v[:n]
    turn = _idx(spec, TURN)
    music = bed(total, lines, turn)
    # duck the bed under the voice
    hop = SR // 50; env = np.sqrt(np.convolve(voice ** 2, np.ones(hop) / hop, mode="same"))
    duck = 1 - 0.55 * np.clip(env / (env.max() * 0.3 + 1e-9), 0, 1)
    music *= np.convolve(duck, np.ones(SR // 10) / (SR // 10), mode="same")
    fx = np.zeros(n)

    def put(x, at, gain=1.0):
        i = int(at * SR)
        if i < 0 or i >= n:
            return
        m = min(len(x), n - i); fx[i:i + m] += x[:m] * gain

    for i, l in enumerate(lines):
        text = spec["lines"][i]
        if i and not text.startswith(NO_WHOOSH):
            put(whoosh(rng), max(0, l["a"] - 0.2), 0.5)
        for pre, ks in HITS.items():
            if text.startswith(pre):
                for k in ks:
                    w = l["words"][min(k, len(l["words"]) - 1)]
                    put(hit(rng), w[1], 0.55 if pre == "No power" else 0.8)
    # riser into the turn, a beat of silence, then the boom on its last word
    ta = lines[turn]["a"]
    put(riser(2.2), ta - 2.2, 1.0)
    put(hit(rng), lines[turn]["words"][-1][2] + 0.05, 1.2)
    # the clock: ticking under the opening, the clock line, and the ending
    if snd:
        tick_spans = [(lines[_idx(spec, a)]["a"], lines[_idx(spec, b)]["a"]) for a, b in snd.get("ticks", [])]
    else:
        ck, end = _idx(spec, "And the clock"), _idx(spec, "So what happens")
        tick_spans = [(0, lines[_idx(spec, "Minute one")]["a"]), (lines[ck]["a"], lines[ck + 1]["a"]), (lines[end]["a"], total)]
    for a, b in tick_spans:
        s = np.ceil(a)
        while s < b:
            put(tick(), s, 0.55); s += 1.0
    mix = voice * 1.0 + music * 0.55 + fx * 0.6
    peak = np.abs(mix).max()
    mix = np.tanh(mix / peak * 1.4) / np.tanh(1.4) * 0.97
    wavfile.write(str(out_wav), SR, (mix * 32767).astype(np.int16))
    return out_wav
