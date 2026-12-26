"""Sound for the cartoon Short: acted voices on top, hand drums and marimba under them, and drawn-to-picture effects. All made here with numpy.
    python tools/film_sound.py whatif/film/film01.json out.wav"""
import json, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; f = Path(sys.argv[1]); spec = json.loads(f.read_text(encoding="utf-8")); TL = json.loads((f.parent / f"{spec['id']}_timeline.json").read_text()); L, D = TL["lines"], TL["total"]
cut = [0.0] + [l["cut"] for l in L[1:]] + [D]; N = int(D * SR); rng = np.random.default_rng(4)
fx, mu, vo = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros(N)
T = lambda d: np.arange(int(d * SR)) / SR
filt = lambda x, lo, hi: sosfilt(butter(2, [lo, hi], "band", fs=SR, output="sos"), x, axis=0)
low = lambda x, c: sosfilt(butter(2, c, "low", fs=SR, output="sos"), x, axis=0)
noise = lambda d: rng.standard_normal(int(d * SR))


def put(bus, x, at, g=1.0, pan=0.0):
    i = int(at * SR); x = x[max(0, -i):]; i = max(0, i); x = x[:max(0, N - i)]
    if len(x): bus[i:i + len(x), 0] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.41; bus[i:i + len(x), 1] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.41


def drum(p=110, d=0.28, snap=0.3): t = T(d); return np.sin(2 * np.pi * np.cumsum(p * (1 + 0.9 * np.exp(-t * 45))) / SR) * np.exp(-t * 15) + snap * filt(noise(d), 900, 3200) * np.exp(-t * 70)
def marimba(p, d=0.55): t = T(d); return (np.sin(2 * np.pi * p * t) + 0.28 * np.sin(2 * np.pi * p * 3.93 * t) * np.exp(-t * 26) + 0.12 * np.sin(2 * np.pi * p * 9.2 * t) * np.exp(-t * 60)) * np.exp(-t * 8) * np.minimum(1, t * 700)
def bell(p, d=1.2): t = T(d); return (np.sin(2 * np.pi * p * t) + 0.35 * np.sin(2 * np.pi * p * 2.76 * t) * np.exp(-t * 6)) * np.exp(-t * 3.6) * np.minimum(1, t * 500)
def pizz(p, d=0.3): t = T(d); return sum(np.sin(2 * np.pi * p * k * t) / k * np.exp(-t * (9 + 5 * k)) for k in range(1, 7)) * np.minimum(1, t * 900)
def clack(p=1900): t = T(0.09); return (np.sin(2 * np.pi * p * t) + 0.6 * np.sin(2 * np.pi * p * 1.71 * t)) * np.exp(-t * 85) + 0.4 * noise(0.09) * np.exp(-t * 180)
def whoosh(d=0.5, lo=300, hi=1800, pk=0.5): t = np.linspace(0, 1, int(d * SR)); e = np.where(t < pk, (t / pk) ** 2, ((1 - t) / (1 - pk)) ** 1.6); return filt(noise(d), lo, hi) * e * 1.6
def poof(d=0.45): t = T(d); return low(noise(d), 900) * np.exp(-t * 11) * 2.6 + np.sin(2 * np.pi * (120 * np.exp(-t * 9) + 45) * t) * np.exp(-t * 9) * 0.6
def slide(a, b, d): t = np.linspace(0, 1, int(d * SR)); p = a * (b / a) ** t; return np.sin(2 * np.pi * np.cumsum(p * (1 + 0.012 * np.sin(2 * np.pi * 7 * t * d))) / SR) * np.sin(np.pi * np.clip(t, 0, 1)) ** 0.5 * 0.5
def boing(p=170, d=0.5): t = T(d); return np.sin(2 * np.pi * np.cumsum(p * (1 + 0.35 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 5) + t * 0.5)) / SR) * np.exp(-t * 7) * 0.8
def thunder(d=2.4): t = T(d); c = filt(noise(d), 700, 7000) * (np.exp(-t * 26) + 0.45 * np.exp(-np.maximum(0, t - 0.09) * 30) * (t > 0.09)) * 1.5; r = low(noise(d), 170) * np.exp(-t * 1.7) * 6.5 * (0.7 + 0.3 * np.sin(2 * np.pi * 5.5 * t)); s = np.sin(2 * np.pi * (75 * np.exp(-t * 5) + 32) * t) * np.exp(-t * 3) * 0.9; return np.tanh(c + r + s) * 0.9
def crackle(d): x = np.zeros(int(d * SR)); [x.__setitem__(slice(i, i + 220), x[i:i + 220] + (noise(220 / SR)[:220] * np.exp(-np.arange(220) / 45) * rng.uniform(0.2, 1))[:len(x[i:i + 220])]) for i in rng.integers(0, max(1, len(x) - 230), int(d * 15))]; return filt(x, 500, 5000) + low(noise(d), 260) * 0.35
def bed(d, a, b, lo, hi): t = np.linspace(0, 1, int(d * SR)); return filt(noise(d), lo, hi) * np.minimum(1, np.minimum(t / max(a, 1e-3), (1 - t) / max(b, 1e-3)))


c, d = cut, [cut[i + 1] - cut[i] for i in range(18)]
steps = lambda i, rate, u0=0.0, u1=1.0: [k / rate for k in range(int(np.ceil((c[i] + d[i] * u0) * rate)), int((c[i] + d[i] * u1) * rate) + 1)]
# --- effects, shot by shot
put(fx, thunder(), 0.0, 0.85); put(fx, poof(), 0.14, 0.8, -0.2); put(fx, boing(150), 0.62, 0.30)
for i in (0, 1): put(fx, crackle(d[i]), c[i], 0.30, -0.3)
g = c[2] - 0.95; put(fx, slide(260, 900, 0.30), g + 0.12, 0.30); put(fx, clack(700), g + 0.33, 0.9); put(fx, clack(420), g + 0.345, 0.8); put(fx, poof(0.35), g + 0.36, 0.6, 0.3); put(fx, drum(80, 0.3), g + 0.63, 0.8)
for q in steps(2, 3.4, 0.03, 0.60): put(fx, clack(1500 + 500 * rng.random()), q, 0.55)
g = c[2] + d[2] * 0.62; put(fx, clack(600), g - 0.14, 0.4); put(fx, drum(130, 0.2), g - 0.13, 0.4); put(fx, slide(420, 250, 0.32), g + 0.02, 0.22)
for k, p in enumerate((392, 494, 587, 784)): put(fx, marimba(p, 0.8), c[3] + 0.03 + k * 0.05, 0.28)
g = c[3] + d[3] * 0.45; put(fx, whoosh(0.8, 250, 2600, 0.7), g + 0.10, 0.65); [put(fx, bell(p, 0.9), g + 1.0, 0.16) for p in (988, 1319)]
put(fx, whoosh(0.35, 500, 2200), c[4] + d[4] * 0.52 - 0.15, 0.4)
put(fx, bed(d[5] + 0.75, 0.55, 0.15, 220, 900), c[5], 0.42, 0.3)
put(fx, poof(0.5), c[6] + 0.08, 0.9, 0.2); put(fx, whoosh(1.1, 220, 1300, 0.35), c[6] + 0.70, 0.75, -0.3); put(fx, slide(700, 190, 1.0), c[6] + 0.85, 0.20, -0.5)
g = c[7] + L[7]["mid"]; put(fx, slide(240, 330, 0.16), g, 0.35, 0.4); put(fx, thunder(1.0), g + 0.32, 0.14); put(fx, bed(c[9] - g - 0.35, 0.10, 0.03, 1100, 5200), g + 0.35, 0.13); put(fx, bed(0.8, 0.2, 0.7, 2500, 7000), g + 0.45, 0.16)
put(fx, thunder(1.9), c[9], 0.80); put(fx, poof(), c[9] + 0.12, 0.8, 0.4); put(fx, crackle(d[9] - 0.5), c[9] + 0.5, 0.35, 0.3); put(fx, boing(210, 0.45), c[9] + 0.95, 0.25)
for k, q in enumerate(steps(10, 1.7 / 1.0)): pass
for k in range(int(d[10] * 1.7) + 1): put(fx, pizz([196, 233, 220, 262, 247, 294, 277][k % 7]), c[10] + k / 1.7, 0.42)
for k, p in enumerate((1175, 988, 784, 988, 880)): put(fx, bell(p), c[11] + 0.1 + k * 0.40, 0.10)
g = c[12] + L[12]["mid"]; [put(fx, pizz(p, 0.12), c[12] + q, 0.25) for q, p in ((0.35, 880), (0.42, 880), (0.95, 784), (1.02, 784))]; put(fx, poof(0.6), g, 0.85); put(fx, whoosh(0.8, 200, 1200, 0.3), g, 0.45)
[put(fx, bell(p, 1.8), g + 0.12 + k * 0.045, 0.11) for k, p in enumerate((523, 659, 784, 1047, 1319))]
put(fx, crackle(c[17] - g), g, 0.26)
for q, ps in ((0.05, (392, 494, 587)), (0.28, (392, 494, 587)), (0.42, (523, 659, 784))): [put(fx, marimba(p, 0.9), c[14] + q, 0.22) for p in ps]; put(fx, drum(95), c[14] + q, 0.55)
put(fx, slide(180, 82, 0.55), c[15] + d[15] * 0.60, 0.42)
g = c[17] - 0.75; put(fx, slide(1500, 420, 0.7), g, 0.10); put(fx, bed(1.3, 0.01, 0.9, 1800, 8000), c[17], 0.42); put(fx, drum(300, 0.12), c[17], 0.3); [put(fx, pizz(p, 0.12), c[17] + q, 0.22) for q, p in ((0.30, 659), (0.40, 659))]
# --- music: hand drums and marimba; it stops for the jokes
B = 60 / 132
def groove(a, b, lead=1.0, g=1.0):
    k = 0; t = a; m = (196, 0, 294, 247, 0, 294, 330, 294, 196, 0, 294, 247, 392, 330, 294, 247)
    while t < b - 0.02:
        s = k % 16; h = 0.012 * (rng.random() - 0.5)
        if s in (0, 6, 8, 11): put(mu, drum(92, 0.3), t + h, 0.52 * g)
        if s in (4, 12): put(mu, drum(175, 0.2, 0.7), t + h, 0.40 * g, 0.2)
        if s % 2 == 1: put(mu, filt(noise(0.05), 5000, 11000) * np.exp(-T(0.05) * 80), t + h, 0.14 * g, -0.3)
        if m[s] and lead: put(mu, marimba(m[s], 0.4), t + h, 0.17 * g * lead, 0.25)
        t += B / 2; k += 1
groove(c[1] + 0.05, c[2] - 1.0, 1, 0.8); groove(c[3] + 0.3, c[6] - 0.1, 1, 1.0); groove(c[7], c[7] + L[7]["mid"], 1, 1.0)
for i, w in ((8, 0.0),): [put(mu, drum(70, 0.3), c[i] + k * B, 0.45) for k in range(3)]
groove(c[16], c[17] - 0.9, 0.9, 0.55)
def pad(a, b, ps, g): t = T(b - a); e = np.minimum(1, np.minimum(t / 0.5, (t[-1] - t) / 0.5)); [put(mu, np.sin(2 * np.pi * p * t + k) * e * (0.8 + 0.2 * np.sin(2 * np.pi * 0.6 * t + k)), a, g, (k % 3 - 1) * 0.5) for k, p in enumerate(ps)]
pad(c[12] + L[12]["mid"], c[15], (131, 196, 247, 330), 0.035); pad(c[16], c[17] - 0.5, (131, 165, 196, 294), 0.03)
# --- voices: even loudness, a touch of cave echo inside
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)) if (np.abs(x) > 0.02).any() else 1
for k, l in enumerate(L):
    sr, x = wavfile.read(f.parent / f"{spec['id']}_voice" / f"{k:02d}.wav"); x = x.astype(np.float64) / (32768 if x.dtype == np.int16 else 1); x = x * {"N": 0.155, "T": 0.175, "F": 0.12}[l["who"]] / rms(x); x = np.tanh(x * 1.1) / 1.1
    n = int(0.006 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    if k == 13:      # one voice becomes a small family
        y = np.zeros(len(x) + 9000)
        for q, sh, gg in ((0, 1.0, 0.8), (2100, 0.80, 0.6), (4300, 1.22, 0.45)): z = np.interp(np.arange(0, len(x) - 1, sh), np.arange(len(x)), x); z = z[:len(y) - q]; y[q:q + len(z)] += z * gg
        x = y
    if k == 6: x = x * np.linspace(1, 0.75, len(x))
    if k >= 12: ir = np.exp(-T(0.5) * 11) * rng.standard_normal(int(0.5 * SR)); ir /= np.sqrt((ir ** 2).sum()); x = np.concatenate([x, np.zeros(12000)]); x = x + fftconvolve(x, ir)[:len(x)] * (0.16 if k != 16 else 0.05)
    i = int(l["a"] * SR); x = x[:N - i]; vo[i:i + len(x)] += x
env = np.abs(vo); w = int(0.05 * SR); env = np.convolve(env, np.ones(w) / w, "same"); duck = 1 - 0.62 * np.clip(env / 0.07, 0, 1); k = int(0.12 * SR); duck = np.convolve(duck, np.ones(k) / k, "same")[:, None]
mix = vo[:, None] * 1.25 + fx * 0.42 * (0.45 + 0.55 * duck) + mu * 0.50 * duck
mix = np.tanh(mix * 1.15) ; mix *= 0.76 / np.abs(mix).max(); mix[-600:] *= np.linspace(1, 0, 600)[:, None]
wavfile.write(sys.argv[2], SR, (mix * 32767).astype(np.int16)); print(f"{D:.1f}s, voice/effects/music rms", [round(float(np.sqrt((b ** 2).mean())), 4) for b in (vo * 1.25, fx * 0.42 * duck, mu * 0.5 * duck)])
