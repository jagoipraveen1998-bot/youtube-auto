"""3D Shorts (cartoon-short-kit): the storyteller's take is cut into lines, a 3D shot is timed to every line,
headless Chromium renders the frames (three.js, software GL), and captions + sound are added here.

A story is made in 3D when its script says  "three_d": "<folder in horror3d/stories>".  If anything fails,
run_horror.py makes the Short in the usual drawn style instead, so an upload is never lost."""
from __future__ import annotations

import importlib.util
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np

from . import horror_audio as ha
from .util import ROOT, log

FPS = 30
KIT = ROOT / "horror3d"
TAIL = 1.6          # seconds held on the last shot after the final word


def line_frames(timing: list[dict], tail: float = TAIL) -> tuple[list[dict], int]:
    """Each line owns the frames from its first word to the next line's first word (the last one also gets the tail)."""
    starts = [int(round(t["start"] * FPS)) for t in timing]
    starts[0] = 0
    total = int(round((timing[-1]["end"] + tail) * FPS))
    out = []
    for i, t in enumerate(timing):
        a = starts[i]
        b = (starts[i + 1] if i + 1 < len(timing) else total) - 1
        out.append({"a": a, "b": max(a + 1, b), "beat": min(max(a + 2, int(round(t["beat"] * FPS))), max(a + 2, b - 2))})
    return out, total


def _whisper_words(voice, sr: int, script_words: list[str]):
    """Word start/end times (s) for the script's words, heard from the finished voice with Whisper.
    Returns a list parallel to script_words (None where a word could not be matched), or None if Whisper is unavailable."""
    import difflib
    import numpy as np
    try:
        from faster_whisper import WhisperModel
    except Exception:
        return None
    try:
        a = np.asarray(voice, dtype=np.float32)
        if a.ndim > 1:
            a = a.mean(axis=1)
        if sr != 16000:                                            # Whisper listens at 16 kHz
            idx = np.arange(0, len(a), sr / 16000.0)
            a = np.interp(idx, np.arange(len(a)), a).astype(np.float32)
        model = WhisperModel("base.en", device="cpu", compute_type="int8")
        segs, _ = model.transcribe(a, language="en", word_timestamps=True, beam_size=5, vad_filter=False,
                                   initial_prompt=" ".join(script_words)[:800])
        heard = [(w.word, w.start, w.end) for sg in segs for w in (sg.words or [])]
    except Exception as exc:
        log(f"Whisper word timing unavailable ({str(exc)[:120]})")
        return None
    norm = lambda w: "".join(ch for ch in w.lower() if ch.isalnum())
    A, B = [norm(w) for w in script_words], [norm(w) for w, _, _ in heard]
    out = [None] * len(A)
    for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
        for i in range(blk.size):
            out[blk.a + i] = (heard[blk.b + i][1], heard[blk.b + i][2])
    log(f"Whisper heard {len(heard)} words; {sum(o is not None for o in out)} of {len(A)} script words timed exactly")
    return out


def _voiced_spread(voice, sr: int, t0: float, t1: float, words: list[str]):
    """Fallback: spread a line's words over the parts of its span where the voice is actually sounding (pauses skipped),
    weighted by syllables."""
    import re as _re
    import numpy as np
    a = np.abs(np.asarray(voice[int(t0 * sr):int(t1 * sr)], dtype=np.float32))
    hop = int(0.01 * sr)
    if len(a) < hop * 3:
        return None
    env = np.array([a[i:i + hop].mean() for i in range(0, len(a) - hop, hop)])
    on = env > max(env.max() * 0.08, 1e-4)
    if on.sum() < 3:
        return None
    # bursts of speech split by pauses of 150 ms or more; if they match the line's phrases (split at . , ! ? ...),
    # each phrase gets its own burst
    runs, i = [], 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and (on[j] or (j + 15 < len(on) and on[j:j + 15].any())):
                j += 1
            runs.append((i, j)); i = j
        else:
            i += 1
    pieces, cur = [], []
    for w in words:
        cur.append(w)
        if w[-1:] in ".,!?;:":
            pieces.append(cur); cur = []
    if cur:
        pieces.append(cur)
    if len(runs) == len(pieces) > 1:
        out = []
        for (r0, r1), pc in zip(runs, pieces):
            syl = [max(1, len(_re.findall(r"[aeiouy]+", w.lower()))) for w in pc]; tot = sum(syl); acc = 0
            for wsyl in syl:
                out.append((t0 + (r0 + (r1 - r0) * acc / tot) * 0.01, t0 + (r0 + (r1 - r0) * (acc + wsyl) / tot) * 0.01)); acc += wsyl
        return out
    cum = np.cumsum(on) / on.sum()                                  # share of voiced time reached at each 10 ms step
    syl = [max(1, len(_re.findall(r"[aeiouy]+", w.lower()))) + (0.6 if w[-1:] in ".,!?;:" else 0) for w in words]
    tot, acc, out = sum(syl), 0.0, []
    for wsyl in syl:
        s0, s1 = acc / tot, (acc + wsyl) / tot; acc += wsyl
        cand = np.nonzero(on & (cum > s0 + 1e-6))[0]                # first sounding moment after the previous word
        i0 = int(cand[0]) if len(cand) else len(cum) - 1
        i1 = int(np.searchsorted(cum, s1 - 1e-6))
        out.append((t0 + i0 * 0.01, t0 + max(i1, i0 + 1) * 0.01))
    return out


def _word_frames(story: dict, take: Path | None, shots: list[dict], timing: list[dict], voice=None):
    """shots[k]["words"] = [[word, first frame, last frame], ...]: when each word is spoken. Exact when the take came
    with word timings (ElevenLabs writes take.words.json), otherwise spread over the line by word length."""
    import re as _re
    exact = None
    wj = take.with_suffix(".words.json") if take else None
    if wj is None or not wj.exists():
        wj = (take.parent / "take.words.json") if take else None
    if wj is not None and wj.exists():
        try:
            exact = json.loads(wj.read_text(encoding="utf-8"))
            if len(exact) != len(shots):
                exact = None
        except Exception:
            exact = None
    sp = float(story.get("speed") or 1.0)
    per_line = [_re.findall(r"[A-Za-z0-9'][A-Za-z0-9'.,!?;:\-]*", story["beats"][k]["line"].replace("*", "")) for k in range(len(shots))]
    heard = None
    if not exact and voice is not None:
        from autotube import horror_audio as ha
        flat = [w for ws in per_line for w in ws]
        got = _whisper_words(voice, ha.SR, flat)
        if got:
            heard, i = [], 0
            for ws in per_line:
                heard.append(got[i:i + len(ws)]); i += len(ws)
    for k, s in enumerate(shots):
        words = per_line[k]
        t0s, t1s = timing[k]["start"], timing[k]["end"]
        if not exact and voice is not None:
            from autotube import horror_audio as ha
            times = list(heard[k]) if heard else [None] * len(words)
            spread = _voiced_spread(voice, ha.SR, t0s, t1s, words) if any(t is None for t in times) else None
            for j in range(len(words)):                            # keep heard times inside the line, fill gaps from the voiced spread
                if times[j] is not None and not (t0s - 0.25 <= times[j][0] <= t1s + 0.25):
                    times[j] = None
                if times[j] is None and spread:
                    times[j] = spread[j]
            if all(t is not None for t in times):
                fixed = []
                for j, (a, b) in enumerate(times):                 # never go backwards
                    a = max(a, fixed[-1][1] if fixed else t0s); fixed.append((a, max(b, a + 0.06)))
                s["words"] = [[w, int(round(a * FPS)), int(round(b * FPS))] for w, (a, b) in zip(words, fixed)]
                continue
        if exact:
            s["words"] = [[w, int(round(a / sp * FPS)), int(round(b / sp * FPS))] for w, a, b in exact[k]["words"]]
            continue
        t0, t1 = timing[k]["start"] * FPS, timing[k]["end"] * FPS
        wts = [len(w) + 2 for w in words]; tot = sum(wts) or 1; acc = t0; out = []
        for w, wt in zip(words, wts):
            d = (t1 - t0) * wt / tot
            out.append([w, int(round(acc)), int(round(acc + d))]); acc += d
        s["words"] = out


def _captions(frames_dir: Path, lines: list[str], shots: list[dict], total: int, cta: str = ""):
    """Yield every frame as JPEG bytes with the word-by-word caption burned in."""
    from io import BytesIO
    from PIL import Image, ImageDraw, ImageFont
    fonts = ["/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
             "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"]
    font = ImageFont.truetype(next(f for f in fonts if Path(f).exists()), 64)
    fpath = next(f for f in fonts if Path(f).exists())
    big = 128
    _fc = {}
    def _font_cap(n):
        if n not in _fc:
            _fc[n] = ImageFont.truetype(fpath, n)
        return _fc[n]
    for f in range(total):
        im = Image.open(frames_dir / f"f{f:05d}.jpg").convert("RGB")
        cx, wrap = im.width / 2, min(920, im.width * 0.7)
        base = 1500 if im.height > im.width else im.height - 190            # captions low on a horizontal frame
        k = next((i for i, s in enumerate(shots) if s["a"] <= f <= s["b"]), None)
        last = shots[-1]
        if cta and f > last.get("said", last["b"]) + int(0.5 * FPS):          # the end line: "Tag a friend who..."
            d = ImageDraw.Draw(im, "RGBA")
            rows, cur = [], ""
            for w in cta.split():
                t = (cur + " " + w).strip()
                if d.textlength(t, font=font) > wrap - 60 and cur:
                    rows.append(cur); cur = w
                else:
                    cur = t
            rows.append(cur)
            y0 = base - (len(rows) - 1) * 42
            wmax = max(d.textlength(r, font=font) for r in rows)
            d.rounded_rectangle((cx - wmax / 2 - 44, y0 - 26, cx + wmax / 2 + 44, y0 + len(rows) * 84 + 14), 34, fill=(20, 12, 28, 215))
            for i, row in enumerate(rows):
                d.text((cx - d.textlength(row, font=font) / 2, y0 + i * 84), row, font=font, fill=(255, 225, 74), stroke_width=4, stroke_fill=(20, 12, 28))
        elif k is not None and shots[k].get("words"):
            # one word at a time, big, popping in on the word (Rick's Clips / top story Shorts)
            ws = shots[k]["words"]
            j = max((i for i, w in enumerate(ws) if w[1] <= f), default=None)
            if j is not None and f <= max(ws[j][2], (ws[j + 1][1] - 1) if j + 1 < len(ws) else shots[k].get("said", shots[k]["b"])) + 3:
                d = ImageDraw.Draw(im)
                word = ws[j][0].strip(".,;:!?\"'")
                age = f - ws[j][1]
                size = int(big * (1.18 if age <= 1 else 1.07 if age <= 3 else 1.0))
                fnt = _font_cap(size)
                while d.textlength(word, font=fnt) > im.width * 0.86 and size > 50:
                    size -= 6; fnt = _font_cap(size)
                col = (255, 225, 74) if (lines[k].strip().startswith("*") or word.isupper() or j == len(ws) - 1) else (255, 255, 255)
                d.text((cx - d.textlength(word, font=fnt) / 2, base - size * 0.6), word, font=fnt, fill=col,
                       stroke_width=max(8, size // 9), stroke_fill=(20, 12, 28))
        buf = BytesIO(); im.save(buf, "JPEG", quality=93)
        yield f, im, buf.getvalue()


def _mouth_track(voice, total: int) -> str:
    """Per frame: how open a speaking mouth is (0-9) and its shape (A open, E wide, O round), read from the voice itself,
    so a character's lips follow the real words. Two characters per frame, e.g. '0A5E7O'."""
    v = np.asarray(voice, dtype=np.float64); hop = ha.SR / FPS; out = []
    rms = []; zc = []
    for f in range(total):
        a, b = int(f * hop), int((f + 1) * hop); seg = v[a:b] if a < len(v) else np.zeros(1)
        if len(seg) < 2: seg = np.zeros(2)
        rms.append(float(np.sqrt(np.mean(seg ** 2)))); zc.append(float(np.mean(np.abs(np.diff(np.sign(seg)))) / 2))
    rms = np.array(rms); ref = np.percentile(rms[rms > 0], 95) if (rms > 0).any() else 1.0
    for f in range(total):
        lv = int(np.clip(rms[f] / max(ref, 1e-9) * 9, 0, 9)); lv = 0 if lv < 2 else lv
        shape = "E" if zc[f] > 0.16 else ("O" if zc[f] < 0.05 else "A")
        out.append(f"{lv}{shape}")
    return "".join(out)


def render_frames(web: Path, frames: Path, total: int, machines: int = 1, k: int = 0) -> None:
    """Render this machine's share of the frames (every machines-th frame from k), split over all its CPU cores."""
    mine = [f for f in range(total) if f % machines == k]
    n = max(1, min(len(mine), int(os.environ.get("RENDER_WORKERS") or (os.cpu_count() or 2))))
    procs = [subprocess.Popen([sys.executable, str(KIT / "render_worker.py"), str(web), str(frames), str(total), "1", "0",
                               ",".join(map(str, mine[j::n]))]) for j in range(n)]
    codes = [p.wait() for p in procs]
    missing = [f for f in mine if not (frames / f"f{f:05d}.jpg").exists()]
    if any(codes) or missing:
        raise RuntimeError(f"3D render failed (worker exit codes {codes}, {len(missing)} frames missing)")


def make_short(story: dict, take: Path | None, work: Path, stage: str = "all"):
    """stage "all": everything on this machine.  "prepare": set up web3d + state3d.json and stop (the frames are
    rendered on several machines by the workflow).  "finish": frames are already in work/frames3d: sound, captions, encode."""
    from . import horror_video as hv
    name = story["three_d"]
    src = KIT / "stories" / name
    if not (src / "story.js").exists():
        raise FileNotFoundError(f"no 3D set for '{name}' in horror3d/stories")
    web, frames, state = work / "web3d", work / "frames3d", work / "state3d.json"
    if stage == "finish":
        st = json.loads(state.read_text(encoding="utf-8"))
        shots, total = st["shots"], st["total"]
        voice = np.load(work / "voice3d.npy")
        missing = [f for f in range(total) if not (frames / f"f{f:05d}.jpg").exists()]
        if missing:
            raise RuntimeError(f"3D render incomplete: {len(missing)} of {total} frames missing")
        return _finish(story, work, src, name, shots, total, voice, frames)
    if story.get("silent"):                      # pure physical comedy: no voice; each beat lasts what the gag needs
        shots, t = [], 0.0
        for b in story["beats"]:
            a = int(round(t * FPS)); t += float(b["dur"])
            shots.append({"a": a, "b": int(round(t * FPS)) - 1, "beat": a + 2, "said": int(round(t * FPS)) - 1, "words": []})
        total = int(round((t + (3.4 if story.get("cta") else TAIL)) * FPS)); shots[-1]["b"] = total - 1
        voice = np.zeros(int(total / FPS * ha.SR))
        return _prepare_3d(story, work, src, name, shots, total, voice, frames, web, state, stage)
    if story.get("speed") and take:              # a faster read (e.g. 1.1x): same pitch, the whole film follows the voice
        fast = work / "take_fast.wav"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(take), "-filter:a", f"atempo={float(story['speed'])}", str(fast)], check=True)
        log(f"Voice sped up {story['speed']}x")
        take = fast
    voice, timing = hv.voice_from_take(story, take)
    shots, total = line_frames(timing, 3.4 if story.get("cta") else TAIL)       # hold longer when an end line is shown
    for s, t in zip(shots, timing):
        s["said"] = int(round(t["end"] * FPS))
    _word_frames(story, take, shots, timing, voice)
    return _prepare_3d(story, work, src, name, shots, total, voice, frames, web, state, stage)


def _prepare_3d(story, work, src, name, shots, total, voice, frames, web, state, stage):
    need = int((src / "LINES").read_text().strip()) if (src / "LINES").exists() else len(shots)
    if len(shots) != need:
        raise ValueError(f"the 3D set '{name}' was built for {need} lines but the script has {len(shots)}")
    shutil.rmtree(web, ignore_errors=True)
    shutil.copytree(KIT / "web", web)
    shutil.copy(src / "story.js", web / "story.js")
    if (src / "plan.js").exists():               # an automatic story: the staging plan the set is built from
        shutil.copy(src / "plan.js", web / "plan.js")
    if story.get("plan"):
        (web / "plan.js").write_text(f"export const PLAN = {json.dumps(story['plan'], ensure_ascii=False)};\n", encoding="utf-8")
    (web / "timing.js").write_text(f"export const TIMING = {json.dumps(shots)};\nexport const TOTAL = {total};\n"
                                   f"export const WORDS = {json.dumps([s.get('words', []) for s in shots])};\n"
                                   f"export const VOICE = {json.dumps(_mouth_track(voice, total))};\n", encoding="utf-8")
    log(f"3D Short '{name}': {len(shots)} shots, {total} frames ({total / FPS:.1f}s)")
    shutil.rmtree(frames, ignore_errors=True)
    if stage == "prepare":
        state.write_text(json.dumps({"name": name, "shots": shots, "total": total}), encoding="utf-8")
        np.save(work / "voice3d.npy", np.asarray(voice, dtype=np.float64))
        return total
    render_frames(web, frames, total)
    return _finish(story, work, src, name, shots, total, voice, frames)


def _finish(story, work, src, name, shots, total, voice, frames):
    # sound: the voice on top of the set's own room tone, knocks, creaks and music
    spec = importlib.util.spec_from_file_location("sound3d", src / "sound.py")
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    if story.get("plan"):
        mod.PLAN = story["plan"]
    n_s = int(total / FPS * ha.SR)
    bed = mod.build(shots, total, FPS, ha.SR)[:n_s]
    v = np.zeros(n_s); v[:min(n_s, len(voice))] = voice[:n_s]
    env = np.convolve(np.abs(v), np.ones(2400) / 2400, "same"); duck = 1 - 0.5 * np.clip(env / max(1e-6, env.max()) * 5, 0, 1)
    mix = v / max(1e-6, np.abs(v).max()) * 0.9 + bed * duck
    mix /= max(1.0, np.abs(mix).max() / 0.97)
    wav = work / "mix3d.wav"
    ha.save(wav, mix)

    out_dir = work.parent
    video, thumb = out_dir / "short.mp4", out_dir / "cover.jpg"
    lines = [b["line"].replace("*", "") for b in story["beats"]]
    tw = next((i for i, b in enumerate(story["beats"]) if b.get("twist")), len(shots) - 2)
    cover_f = min(total - 1, shots[tw]["beat"] + 14)
    if story.get("cover_line") is not None:      # a chosen moment for the thumbnail (line index, frames after its beat)
        cover_f = min(total - 1, shots[int(story["cover_line"])]["beat"] + int(story.get("cover_offset", 0)))
    if story.get("parts"):                       # a series episode cut into vertical Shorts: Part 1, Part 2, ...
        return _finish_parts(story, work, name, shots, total, frames, lines, mix, bed, out_dir)
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", str(wav),
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                           "-ac", "2", "-shortest", "-movflags", "+faststart", str(video)], stdin=subprocess.PIPE)
    for f, im, data in _captions(frames, lines, shots, total, cta=story.get("cta") or ""):
        ff.stdin.write(data)
        if f == cover_f:
            Image_open = __import__("PIL.Image", fromlist=["open"]).open
            Image_open(frames / f"f{f:05d}.jpg").save(thumb, quality=92)      # the thumbnail carries no caption
            if story.get("cover_text"):
                _text_cover(thumb, story["cover_text"])
    ff.stdin.close()
    if ff.wait() != 0 or not video.exists():
        raise RuntimeError("ffmpeg could not encode the 3D Short")
    shutil.rmtree(frames, ignore_errors=True)
    plan = {"frames": total, "three_d": name,
            "shots": [{"a": s["a"], "b": s["b"], "ls": s["a"], "le": s["said"], "scene": "3d"} for s in shots]}
    (work / "plan.json").write_text(json.dumps(plan, indent=1), encoding="utf-8")
    log(f"3D Short ready: {video.name} ({total / FPS:.1f}s)")
    return video, thumb, plan


def _font(size: int):
    from PIL import ImageFont
    fonts = ["/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
             "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"]
    return ImageFont.truetype(next(f for f in fonts if Path(f).exists()), size)


def _badge(im, series: str, k: int, n: int):
    """The part badge at the top of every frame: series name small, PART k/n big, so any frame works as the cover."""
    from PIL import ImageDraw
    d = ImageDraw.Draw(im, "RGBA")
    f1, f2 = _font(40), _font(78)
    t1, t2 = series.upper(), f"PART {k} OF {n}"
    w = max(d.textlength(t1, font=f1), d.textlength(t2, font=f2)) + 80
    cx, y = im.width / 2, 200
    d.rounded_rectangle((cx - w / 2, y, cx + w / 2, y + 150), 30, fill=(12, 8, 20, 200))
    d.text((cx - d.textlength(t1, font=f1) / 2, y + 16), t1, font=f1, fill=(225, 230, 255))
    d.text((cx - d.textlength(t2, font=f2) / 2, y + 56), t2, font=f2, fill=(255, 225, 74), stroke_width=3, stroke_fill=(12, 8, 20))


def _end_card(im, rows: list[str]):
    from PIL import ImageDraw
    d = ImageDraw.Draw(im, "RGBA")
    f = _font(66)
    cx, y0 = im.width / 2, 1380
    w = max(d.textlength(r, font=f) for r in rows) + 100
    d.rounded_rectangle((cx - w / 2, y0 - 30, cx + w / 2, y0 + len(rows) * 92 + 10), 36, fill=(12, 8, 20, 225))
    for i, r in enumerate(rows):
        d.text((cx - d.textlength(r, font=f) / 2, y0 + i * 92), r, font=f, fill=(255, 225, 74) if i == 0 else (255, 255, 255),
               stroke_width=4, stroke_fill=(12, 8, 20))


def _text_cover(path: Path, rows: list[str]):
    """Thumbnail words: up to three short rows, huge and outlined, high in the frame so the face and the danger stay
    clear below. Row 1 white, the rest yellow; a row starting with ! is red. Readable at phone-grid size."""
    from PIL import Image, ImageDraw, ImageEnhance
    im = ImageEnhance.Contrast(Image.open(path).convert("RGB")).enhance(1.12)
    d = ImageDraw.Draw(im, "RGBA")
    d.rectangle((0, 0, im.width, int(im.height * 0.36)), fill=(0, 0, 0, 70))
    y = int(im.height * 0.06)
    for i, r in enumerate(rows):
        col = (255, 60, 50) if r.startswith("!") else (255, 255, 255) if i == 0 else (255, 225, 74)
        r = r.lstrip("!")
        size = 200
        while size > 60 and d.textlength(r, font=_font(size)) > im.width * 0.92:
            size -= 6
        f = _font(size)
        d.text((im.width / 2 - d.textlength(r, font=f) / 2, y), r, font=f, fill=col, stroke_width=max(8, size // 14), stroke_fill=(10, 6, 16))
        y += int(size * 1.08)
    im.save(path, quality=92)


def _cover(frame_path: Path, out: Path, series: str, k: int, n: int):
    """Thumbnail: a strong frame, PART k huge in the middle, the series name under it. Readable at phone-grid size."""
    from PIL import Image, ImageDraw, ImageEnhance
    im = ImageEnhance.Brightness(Image.open(frame_path).convert("RGB")).enhance(0.8)
    d = ImageDraw.Draw(im, "RGBA")
    d.rectangle((0, 0, im.width, im.height), fill=(0, 0, 0, 60))
    big, mid = _font(250), _font(92)
    t = f"PART {k}"
    d.text((im.width / 2 - d.textlength(t, font=big) / 2, 640), t, font=big, fill=(255, 225, 74), stroke_width=14, stroke_fill=(10, 6, 16))
    words = series.upper().split()
    rows = [" ".join(words[:2]), " ".join(words[2:])] if len(words) > 2 else [series.upper()]
    for i, r in enumerate(rows):
        d.text((im.width / 2 - d.textlength(r, font=mid) / 2, 960 + i * 110), r, font=mid, fill=(255, 255, 255), stroke_width=8, stroke_fill=(10, 6, 16))
    d.text((im.width / 2 - d.textlength(f"{k} / {n}", font=mid) / 2, 1250), f"{k} / {n}", font=mid, fill=(255, 225, 74), stroke_width=8, stroke_fill=(10, 6, 16))
    im.save(out, quality=92)


def _finish_parts(story, work, name, shots, total, frames, lines, mix, bed, out_dir):
    """Cut the finished episode into Shorts at the cliffhangers given in story["parts"] ([first line, last line] each).
    Every part has the PART k OF n badge, ends on its cliffhanger held about 2.5 s with "PART k+1 IS NEXT"
    (the last part ends on the story's end line), and gets its own cover: partK.mp4 and partK.jpg."""
    from io import BytesIO
    from PIL import Image
    parts, n, series = story["parts"], len(story["parts"]), story.get("series", "")
    hold = int(2.5 * FPS)
    caps = _captions(frames, lines, shots, total, cta=story.get("cta") or "")
    cache = {}
    def frame(f):                                   # captioned frame f (the generator runs forward once)
        while f not in cache:
            g, im, _ = next(caps)
            cache[g] = im
        return cache.pop(f)
    covers = story.get("part_covers") or [p[1] for p in parts]
    videos = []
    for k, (l0, l1) in enumerate(parts, 1):
        a = shots[l0]["a"]
        said = shots[l1].get("said", shots[l1]["b"])
        last = k == n
        b = total - 1 if last else min(shots[l1]["b"], said + hold)
        extra = 0 if last else max(0, said + hold - b)          # freeze the last frame if the next line starts too soon
        nf = b - a + 1 + extra
        sa, sb = int(a / FPS * ha.SR), int((b + 1) / FPS * ha.SR)
        audio = mix[sa:sb].copy()
        if extra:                                    # the hold: this shot's own room tone, no voice
            pad = bed[max(0, sb - int(extra / FPS * ha.SR)):sb]
            audio = np.concatenate([audio, pad[:int(extra / FPS * ha.SR)]])
        fade = int(0.4 * ha.SR)
        audio[-fade:] *= np.linspace(1, 0, fade)
        wav = work / f"part{k}.wav"
        ha.save(wav, audio)
        video = out_dir / f"part{k}.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-i", str(wav),
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
                               "-ac", "2", "-shortest", "-movflags", "+faststart", str(video)], stdin=subprocess.PIPE)
        cover_f = min(b, shots[covers[k - 1]]["beat"] + 14)
        end_from = said + int(0.4 * FPS)
        def ending(f):                               # the held cliffhanger: no subtitle, "PART k+1 IS NEXT"
            e = Image.open(frames / f"f{min(f, b):05d}.jpg").convert("RGB")
            _badge(e, series, k, n)
            _end_card(e, [f"PART {k + 1} IS NEXT", "Follow so you don't miss it"])
            out = BytesIO(); e.save(out, "JPEG", quality=93)
            return out.getvalue()
        for f in range(a, b + 1):
            im = frame(f)
            if f == cover_f:
                _cover(frames / f"f{f:05d}.jpg", out_dir / f"part{k}.jpg", series, k, n)
            if not last and f > end_from:
                ff.stdin.write(ending(f))
                continue
            _badge(im, series, k, n)
            buf = BytesIO(); im.save(buf, "JPEG", quality=93); ff.stdin.write(buf.getvalue())
        if extra:
            held = ending(b)
            for _ in range(extra):
                ff.stdin.write(held)
        ff.stdin.close()
        if ff.wait() != 0 or not video.exists():
            raise RuntimeError(f"ffmpeg could not encode part {k}")
        log(f"Part {k} of {n}: lines {l0 + 1}-{l1 + 1}, {nf / FPS:.1f}s")
        videos.append(video)
    shutil.rmtree(frames, ignore_errors=True)
    plan = {"frames": total, "three_d": name, "parts": [str(v.name) for v in videos],
            "shots": [{"a": s["a"], "b": s["b"], "ls": s["a"], "le": s["said"], "scene": "3d"} for s in shots]}
    (work / "plan.json").write_text(json.dumps(plan, indent=1), encoding="utf-8")
    return videos[0], out_dir / "part1.jpg", plan


if __name__ == "__main__":
    # one render machine of the workflow:  python -m autotube.horror3d <work dir> <machines> <k>
    w, m, k = Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    st = json.loads((w / "state3d.json").read_text(encoding="utf-8"))
    log(f"Rendering part {k + 1} of {m}: {len(range(k, st['total'], m))} of {st['total']} frames")
    render_frames(w / "web3d", w / "frames3d", st["total"], m, k)
    log(f"Part {k + 1} of {m} rendered")
