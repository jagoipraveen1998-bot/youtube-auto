"""Long-form video: "I Let AI Run My YouTube Channel. Here's What Happened (Part 1)".

AI narration (Gemini) per chapter, footage from the channel's own renders (GitHub artifacts), YouTube thumbnails of the
early Shorts, the rebuild's lineups and storyboards, and cards/diagrams drawn here. 1920x1080, 30 fps, burned captions,
chapter titles, chapter markers for the description, and a thumbnail.

    python tools/making_of.py --assets assets --out out          # on GitHub (narration + footage)
    python tools/making_of.py --assets assets --out out --dry    # anywhere: silent stand-in narration to test the edit
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
W, H, FPS, SR = 1920, 1080, 30, 48000
MEDIA = ROOT / "media" / "making_of"
INK, GOLD, WHITE = (20, 12, 28), (255, 214, 64), (255, 255, 255)

# ---------------------------------------------------------------- the script (approved by Praveen, 2 Dec 2026)
# each paragraph: (narration, visual)
CHAPTERS = [
    ("Cold open", [
        ("That cartoon was written by an AI. The voices are AI. The 3D animation was rendered by four computers I have never touched, and it was uploaded to YouTube and Instagram while I was at work.",
         ("clip", "live", 8)),
        ("Three times a day, every day, this channel runs itself. But it did not start like this. A month ago it was a horror channel stuck at a thousand views a video. This is the story of how we got here, including everything that went wrong.",
         ("clip", "reaper", 4)),
    ]),
    ("Where it started", [
        ("CreepyCartoonTales began in August as a simple idea: short, drawn horror stories. A tall man living in the wardrobe. A parcel that arrives every night. A calendar that skips a Tuesday.",
         ("thumbs", ["6eUgulBd5FQ", "KXVcR6-YCpI", "RD0CIFCWOSM", "QMTTGidHcKs", "dIjJA_xQWow", "-eZuU-2xTEY"])),
        ("The workflow was already mostly automatic. An AI wrote the story, an AI voice read it, drawings were stitched into a video, and a script on GitHub uploaded it. On a busy day in early November, the channel posted almost one Short an hour.",
         ("uploads", "2026-11-06", "2026-11-07", "6 and 7 November")),
        ("Making videos was easy. Getting people to care was the hard part.",
         ("card", ["MAKING VIDEOS: EASY", "GETTING VIEWS: HARD"], "")),
    ]),
    ("What the numbers said", [
        ("By the sixteenth of November we had fifty-seven videos, about thirty-eight thousand views, and one hundred and fifty-nine subscribers.",
         ("stats", [("57", "videos"), ("38,400", "views"), ("159", "subscribers")], "1 Aug to 16 Nov 2026")),
        ("Almost every Short hit the same wall: around a thousand views, then nothing. Only about one viewer in three hundred subscribed. Most videos had zero comments.",
         ("card", ["~1,000 VIEWS", "THEN NOTHING"], "About 1 viewer in 300 subscribed")),
        ("But the data told us useful things. Most viewers were in the United States and the Philippines. The Shorts that earned subscribers had a few things in common: a first-person title, one strange thing at home, and a running time of twenty to thirty-five seconds. People watched those almost to the end.",
         ("list", "WHAT WORKED", ["Viewers: USA and the Philippines", "A first-person title", "One strange thing at home", "20 to 35 seconds long"])),
        ("So we stopped guessing, and started building to the numbers.",
         ("card", ["STOP GUESSING"], "Build to the numbers")),
    ]),
    ("Going 3D", [
        ("On the fourteenth of November, the first 3D Short went out: Why My Grandma Never Opens the Door on the Second Knock. Every character, room and street was built in code and rendered in a web browser, frame by frame.",
         ("thumb1", "3eOWIxqI1lA", "THE FIRST 3D SHORT")),
        ("It became the most-viewed video on the channel, with over thirteen hundred views, and people watched eighty-two percent of it on average.",
         ("stats", [("1,327", "views"), ("82%", "watched")], "Most-viewed video by 16 Nov")),
        ("So every video after that was 3D. We built a whole town: houses, streets, a school, a graveyard. We added rain, fog and night skies.",
         ("thumbs", ["cb64Oyrz43E", "Rpr0vbhCPFU", "mwTn1HGGiHg", "DjuAkv8Zwu4", "hDXovCMlN1A", "3eOWIxqI1lA"])),
    ]),
    ("Everything that broke", [
        ("And then things started to break.", ("card", ["WHAT BROKE"], "")),
        ("We tried AI-generated photos as backgrounds. They looked fake next to the cartoon characters, so we threw them out and built the city in 3D instead.",
         ("stamp", "plate", "DROPPED")),
        ("The colours got too harsh, and the renders got so heavy they took far too long. We went back to the softer, warmer look of the grandpa-radio video, which I liked best.",
         ("thumb1", "mwTn1HGGiHg", "THE LOOK WE KEPT")),
        ("We tried a paid AI voice. It sounded flat and emotionless, so the acted Gemini voice took over.",
         ("card", ["FLAT AI VOICE", "ACTED AI VOICE"], "")),
        ("On the thirtieth of November we switched to dark comedy and set the channel to post three times a day, on its own. That night, a setting saved in the wrong place made it post every single hour. Five extra videos went out while I slept.",
         ("uploads", "2026-11-30", "2026-12-01", "30 Nov and 1 Dec")),
        ("And the worst one: the first comedy test opened with fifteen seconds of an empty room. The AI had written the story, but the characters never made it onto the screen. So we stopped posting, and rebuilt everything.",
         ("clip", "empty", None)),
    ]),
    ("The rebuild: The Bunkleys", [
        ("Meet the Bunkleys. Doug, the overconfident dad. Rita, who has run out of patience. Tyler, who would sell the family for views. Grandma Edna, sweet and completely ruthless. And Officer Mike, who is always somehow there.",
         ("image", "new_family_lineup.jpg")),
        ("The old characters were simple shapes. The new ones have necks, shoulders, real hands, big expressive eyes and proper clothes. They have thirteen expressions and eleven gestures, they blink, and their mouths move with their words.",
         ("beforeafter",)),
        ("The rooms got wallpaper, sofas, lamps and curtains. The graveyard got an open grave, a coffin and a shovel.",
         ("image", "dark_bunkleys_preview.jpg")),
        ("The writing changed too. One narrator telling a story is not funny. Characters talking to each other is. Now every line is dialogue, played by two AI voice actors, and Grandma gets her own old-lady voice. Every one of the twenty-one scripts was staged line by line: where each character stands, what face they make, and when the joke lands.",
         ("image", "storyboard_reaper.jpg")),
        ("Finally, the captions. They used to drift away from the voice. Now a speech-recognition model listens to the finished audio and times every single word.",
         ("clip", "reaper", 1)),
    ]),
    ("One Short, start to finish", [
        ("Let me show you one Short, start to finish: We Buried Grandma Before The Cop Could Check.",
         ("clip", "live", 0)),
        ("It starts as a script: fourteen lines of dialogue. Doug wants the free funeral sandwiches, Grandma is not actually dead, and Officer Mike refuses to leave until he is sure.",
         ("clip", "live", 3)),
        ("Next, every line is staged by hand. In line six, Grandma sneezes from inside the coffin, so she is heard but not seen, and the word ACHOO pops up on screen.",
         ("clip", "live", 5)),
        ("Then the voices. One request to the AI gives us a man and a woman playing Doug, Rita and Mike. A second request gives Grandma her own voice. The pieces are cut, tightened and stitched back together: forty-two seconds of dialogue.",
         ("stats", [("2", "AI requests"), ("4", "characters"), ("42 s", "of dialogue")], "We Buried Grandma Before The Cop Could Check")),
        ("A speech-recognition model listens to that and times all eighty-nine words, so every caption lands on its word.",
         ("clip", "live", 9)),
        ("Then the four render machines take over: twelve hundred and thirty-two frames, each one a 3D scene drawn in a web browser, with lip sync, blinks and reactions.",
         ("tiles", "live")),
        ("Finally, captions, sound effects and the tag-a-friend line are added, the title is translated, and just before two in the afternoon it went live on YouTube and Instagram. Nobody pressed a button.",
         ("clip", "live", 13)),
    ]),
    ("The machine, and what's next", [
        ("Here is the whole machine. Every hour, a clock checks whether a video is due. If it is, the next approved script goes in. AI voices perform it. Four free cloud computers render more than twelve hundred frames between them. Captions and sound are added, the titles are translated into thirteen languages, and the video goes out to YouTube and Instagram. Start to finish, about twenty-five minutes, with nobody touching it.",
         ("diagram",)),
        ("The AI does the work. My job is taste: deciding what is funny, what looks wrong, and when to stop and start again.",
         ("tiles", "live")),
        ("The Bunkleys are now posting three times a day for the next month. In Part 2, we leave the cartoons behind. I have been building realistic 3D scenes in Blender with AI, and they look nothing like this.",
         ("image", "blender_thumb.jpg")),
        ("Subscribe, so you see what the AI does next. And tag a friend who thinks AI could never be funny.",
         ("endcard",)),
    ]),
]
TITLE = "I Let AI Run My YouTube Channel. Here's What Happened (Part 1)"
VOICE = "Charon"
STYLE = ("Read this as the narrator of a lively YouTube documentary about building an AI-run cartoon channel: warm, curious, "
         "a little wry, clear and well paced, with real energy on the punchlines. Leave a pause of about one second between paragraphs.")

# footage: finished Shorts (artifact name, run id) and their prep state (line timings)
FOOTAGE = {"live": ("horror-short-144", "46838364081"), "reaper": ("horror-short-141", "46814832023"),
           "empty": ("horror-short-130", "46605404058"), "old": ("horror-short-119", "46535614641")}


def run(cmd):
    subprocess.run(cmd, check=True)


def log(m):
    print(f"[making-of] {m}", flush=True)


def font(n, bold=True):
    from PIL import ImageFont
    for f in (["/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
              if bold else ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]):
        if Path(f).exists():
            return ImageFont.truetype(f, n)
    return ImageFont.load_default()


# ---------------------------------------------------------------- assets
class Assets:
    def __init__(self, root: Path, work: Path):
        self.root, self.work = root, work

    def mp4(self, key):
        art, _ = FOOTAGE[key]
        hits = sorted(glob.glob(str(self.root / art / "**" / "*.mp4"), recursive=True))
        return Path(hits[0]) if hits else None

    def line_start(self, key, k):
        """Start time (s) of line k in a finished Short, from its prep state (shots[k]['a'] frames at 30 fps)."""
        _, rid = FOOTAGE[key]
        for st in glob.glob(str(self.root / f"prep3d-{rid}" / "**" / "*.json"), recursive=True):
            try:
                d = json.loads(Path(st).read_text())
                if isinstance(d, dict) and "shots" in d and len(d["shots"]) > k:
                    return max(0.0, d["shots"][k]["a"] / FPS - 0.15), d["shots"][k]["b"] / FPS
            except Exception:
                pass
        return None

    def thumb(self, vid):
        p = self.work / "yt" / f"{vid}.jpg"
        if p.exists():
            return p
        p.parent.mkdir(parents=True, exist_ok=True)
        for q in ("maxresdefault", "hqdefault"):
            try:
                urllib.request.urlretrieve(f"https://i.ytimg.com/vi/{vid}/{q}.jpg", p)
                if p.stat().st_size > 5000:
                    return p
            except Exception:
                pass
        return None


# ---------------------------------------------------------------- stills (PIL)
def bg_gradient(top=(38, 22, 58), bot=(12, 8, 22)):
    from PIL import Image
    im = Image.new("RGB", (W, H))
    px = im.load()
    for y in range(H):
        t = y / H
        c = tuple(int(top[i] * (1 - t) + bot[i] * t) for i in range(3))
        for x in range(W):
            px[x, y] = c
    return im


_BG = None


def bg():
    global _BG
    if _BG is None:
        _BG = bg_gradient()
    return _BG.copy()


def centered(d, y, text, f, fill=WHITE, stroke=8):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill, stroke_width=stroke, stroke_fill=INK)


def still_card(lines, sub):
    from PIL import ImageDraw
    im = bg(); d = ImageDraw.Draw(im)
    size = 150 if max(len(l) for l in lines) < 14 else 110
    f = font(size); y = H / 2 - len(lines) * size * 0.62 - (40 if sub else 0)
    for i, l in enumerate(lines):
        centered(d, y, l, f, GOLD if i == len(lines) - 1 else WHITE); y += size * 1.25
    if sub:
        centered(d, y + 30, sub, font(56), (220, 210, 240), 4)
    return im


def still_stats(items, sub):
    from PIL import ImageDraw
    im = bg(); d = ImageDraw.Draw(im)
    n = len(items); cw = W / n
    for i, (num, lab) in enumerate(items):
        cx = cw * (i + 0.5)
        d.rounded_rectangle((cx - cw * 0.42, 300, cx + cw * 0.42, 720), 40, fill=(52, 36, 78), outline=GOLD, width=6)
        fnum = font(150 if len(num) < 6 else 120)
        w = d.textlength(num, font=fnum); d.text((cx - w / 2, 370), num, font=fnum, fill=GOLD, stroke_width=6, stroke_fill=INK)
        fl = font(64); w = d.textlength(lab, font=fl); d.text((cx - w / 2, 590), lab, font=fl, fill=WHITE)
    if sub:
        centered(d, 820, sub, font(50), (210, 200, 235), 3)
    return im


def still_list(title, items):
    from PIL import ImageDraw
    im = bg(); d = ImageDraw.Draw(im)
    centered(d, 150, title, font(110), GOLD)
    f = font(70)
    for i, it in enumerate(items):
        y = 360 + i * 140
        d.ellipse((330, y + 18, 380, y + 68), fill=GOLD)
        d.text((420, y), it, font=f, fill=WHITE, stroke_width=4, stroke_fill=INK)
    return im


def fit_cover(src, w, h):
    from PIL import Image
    s = max(w / src.width, h / src.height)
    im = src.resize((int(src.width * s) + 1, int(src.height * s) + 1), Image.LANCZOS)
    return im.crop(((im.width - w) // 2, (im.height - h) // 2, (im.width - w) // 2 + w, (im.height - h) // 2 + h))


def blurred_back(src):
    from PIL import ImageEnhance, ImageFilter
    return ImageEnhance.Brightness(fit_cover(src, W, H).filter(ImageFilter.GaussianBlur(40))).enhance(0.45)


def still_image(path, label=None, stamp=None):
    from PIL import Image, ImageDraw
    src = Image.open(path).convert("RGB")
    im = blurred_back(src)
    s = min((W - 160) / src.width, (H - 140) / src.height)
    fg = src.resize((int(src.width * s), int(src.height * s)), Image.LANCZOS)
    im.paste(fg, ((W - fg.width) // 2, (H - fg.height) // 2))
    d = ImageDraw.Draw(im)
    if label:
        f = font(80); w = d.textlength(label, font=f)
        d.rounded_rectangle(((W - w) / 2 - 40, 150, (W + w) / 2 + 40, 260), 30, fill=INK)
        d.text(((W - w) / 2, 162), label, font=f, fill=GOLD)
    if stamp:
        f = font(190); st = Image.new("RGBA", (1100, 330), (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
        sd.rounded_rectangle((10, 10, 1090, 320), 30, outline=(230, 40, 50, 255), width=22)
        w = sd.textlength(stamp, font=f); sd.text(((1100 - w) / 2, 50), stamp, font=f, fill=(230, 40, 50, 255))
        st = st.rotate(14, expand=True, resample=Image.BICUBIC)
        im.paste(st, ((W - st.width) // 2, (H - st.height) // 2), st)
    return im


def still_thumbs(paths):
    from PIL import Image, ImageDraw
    im = bg(); n = len(paths); cols = 3; rows = (n + cols - 1) // cols
    tw, th = 560, 315; gx = (W - cols * tw) / (cols + 1); gy = (H - rows * th) / (rows + 1)
    for i, p in enumerate(paths):
        r, c = divmod(i, cols)
        t = fit_cover(Image.open(p).convert("RGB"), tw, th)
        x, y = int(gx + c * (tw + gx)), int(gy + r * (th + gy))
        ImageDraw.Draw(im).rounded_rectangle((x - 8, y - 8, x + tw + 8, y + th + 8), 18, fill=GOLD)
        im.paste(t, (x, y))
    return im


def still_uploads(a, b, label):
    from PIL import Image, ImageDraw
    hist = json.loads((ROOT / "data" / "horror_history.json").read_text())["videos"]
    rows = [v for v in hist if a <= str(v.get("date", ""))[:10] <= b]
    if a == "2026-11-30":
        rows = rows[:8]
    im = Image.new("RGB", (W, max(H, 260 + len(rows) * 96))); im.paste(bg().resize((W, im.height)))
    d = ImageDraw.Draw(im)
    centered(d, 60, f"UPLOADS, {label.upper()}", font(84), GOLD)
    f, fd = font(46), font(40, bold=False)
    for i, v in enumerate(rows):
        y = 220 + i * 96
        d.rounded_rectangle((180, y, W - 180, y + 80), 20, fill=(52, 36, 78), outline=(120, 100, 160), width=2)
        t = re.sub(r"\s*#\w+", "", v["title"]).strip()[:58]
        d.text((220, y + 16), str(v["date"]).replace("T", " ")[:16].replace(".000Z", ""), font=fd, fill=GOLD)
        d.text((620, y + 14), t, font=f, fill=WHITE)
    return im


def still_diagram(k):
    """The machine, revealed one step at a time (k = steps shown)."""
    from PIL import ImageDraw
    steps = [("CLOCK", "every hour"), ("SCRIPT", "next approved"), ("AI VOICES", "Gemini actors"), ("WORD TIMING", "Whisper"),
             ("4 RENDER PCs", "1,200+ frames"), ("CAPTIONS + SOUND", "13 languages"), ("YOUTUBE + INSTA", "~25 min, no hands")]
    im = bg(); d = ImageDraw.Draw(im)
    centered(d, 70, "THE MACHINE", font(100), GOLD)
    bw, bh = 420, 190
    pos = [(150 + c * 560, 260 + r * 330) for r in range(2) for c in range(3)] + [(710, 920)]
    pos = [(150, 250), (710, 250), (1270, 250), (1270, 520), (710, 520), (150, 520), (710, 800)]
    for i, ((t, s), (x, y)) in enumerate(zip(steps, pos)):
        on = i < k
        d.rounded_rectangle((x, y, x + bw, y + bh), 30, fill=(255, 214, 64) if on else (60, 44, 84), outline=WHITE if on else (90, 74, 120), width=4)
        sz = 50
        while d.textlength(t, font=font(sz)) > bw - 40:
            sz -= 2
        ft = font(sz); w = d.textlength(t, font=ft)
        d.text((x + (bw - w) / 2, y + 36), t, font=ft, fill=INK if on else (140, 124, 170))
        fs = font(38, bold=False); w = d.textlength(s, font=fs)
        d.text((x + (bw - w) / 2, y + 112), s, font=fs, fill=INK if on else (120, 104, 150))
        if 0 < i < k:
            (px, py) = pos[i - 1]
            a = (px + bw / 2, py + bh / 2); b = (x + bw / 2, y + bh / 2)
            if a[1] == b[1]:
                a = (px + (bw if b[0] > a[0] else 0), a[1]); b = (x + (0 if b[0] > px else bw), b[1])
            else:
                a = (a[0], py + bh); b = (b[0], y)
            d.line([a, b], fill=WHITE, width=10)
    return im


def still_endcard(blender):
    from PIL import Image, ImageDraw
    im = blurred_back(Image.open(blender).convert("RGB")); d = ImageDraw.Draw(im)
    src = Image.open(blender).convert("RGB"); s = 560 / src.height
    fg = src.resize((int(src.width * s), 560), Image.LANCZOS); im.paste(fg, ((W - fg.width) // 2, 60))
    centered(d, 650, "PART 2: REALISTIC 3D IN BLENDER", font(84), GOLD)
    centered(d, 770, "SUBSCRIBE SO YOU DON'T MISS IT", font(60), WHITE, 5)
    return im


# ---------------------------------------------------------------- segment renderers (ffmpeg)
def seg_still(im, dur, out, zoom=True):
    png = out.with_suffix(".png"); im.save(png)
    n = max(1, int(round(dur * FPS)))
    vf = (f"scale={W*2}:{H*2},zoompan=z='min(1+0.06*on/{n},1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS}"
          if zoom else f"fps={FPS}")
    run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-i", str(png), "-vf", vf + ",format=yuv420p", "-frames:v", str(n),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), str(out)])


def seg_scroll(im, dur, out):
    png = out.with_suffix(".png"); im.save(png)
    n = max(1, int(round(dur * FPS)))
    travel = max(0, im.height - H)
    run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-i", str(png), "-vf",
         f"crop={W}:{H}:0:'min({travel},max(0,{travel}*(t-1)/{max(dur-2,1)}))',fps={FPS},format=yuv420p", "-frames:v", str(n),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), str(out)])


def seg_clip(src, start, dur, out, audio_out=None):
    """A vertical Short centred on a blurred copy of itself; loops if it runs out."""
    n = max(1, int(round(dur * FPS)))
    fc = (f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=28:3,eq=brightness=-0.22[bg];"
          f"[0:v]scale=-2:{H}[fg];[bg][fg]overlay=(W-w)/2:0,fps={FPS},format=yuv420p[v]")
    run(["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-ss", f"{start:.2f}", "-i", str(src), "-filter_complex", fc,
         "-map", "[v]", "-frames:v", str(n), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), str(out)])
    if audio_out:
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{start:.2f}", "-t", f"{dur:.2f}", "-i", str(src), "-vn", "-ac", "1", "-ar", str(SR), str(audio_out)])


def seg_tiles(src, dur, out):
    """Four moments of a Short side by side: the four render machines' share of the frames."""
    n = max(1, int(round(dur * FPS)))
    probe = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)], capture_output=True, text=True)
    L = float(probe.stdout.strip() or 40)
    ins, fc = [], ""
    for i in range(4):
        ins += ["-stream_loop", "-1", "-ss", f"{L * (0.1 + 0.2 * i):.2f}", "-i", str(src)]
        fc += f"[{i}:v]scale=440:-2,pad={W//4}:{H}:(ow-iw)/2:(oh-ih)/2:color=0x1c1030[t{i}];"
    fc += "[t0][t1][t2][t3]hstack=4,fps=30,format=yuv420p[v]"
    run(["ffmpeg", "-y", "-v", "error", *ins, "-filter_complex", fc, "-map", "[v]", "-frames:v", str(n),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-r", str(FPS), str(out)])


# ---------------------------------------------------------------- narration
def narrate(chapters, work: Path, dry: bool):
    """Per chapter: (audio array, [(start, end) per paragraph]) and word times for captions."""
    import numpy as np
    out = []
    for ci, (name, paras) in enumerate(chapters):
        texts = [p for p, _ in paras]
        if dry:
            segs, parts, t = [], [], 0.0
            for tx in texts:
                d = len(tx.split()) / 2.6
                parts.append(np.zeros(int(d * SR), np.float32)); parts.append(np.zeros(int(0.6 * SR), np.float32))
                segs.append((t, t + d)); t += d + 0.6
            out.append((np.concatenate(parts), segs, None)); continue
        from autotube.voice import _gemini_tts
        from autotube import horror_video as hv
        mp3 = work / f"ch{ci}.mp3"
        prompt = STYLE + "\n\n" + "\n\n".join(texts)
        _gemini_tts("narration", {"raw_prompt": prompt, "gemini_voice": VOICE,
                                  "speech_config": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}, mp3)
        wav = work / f"ch{ci}.wav"
        run(["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-filter:a", "atempo=0.9", "-ar", str(SR), "-ac", "1", str(wav)])
        audio, timing = hv.voice_from_take({"beats": [{"line": t} for t in texts]}, wav)
        audio = np.asarray(audio, np.float32)
        segs = [(t["start"], t["end"]) for t in timing]
        words = None
        try:
            from autotube.horror3d import _whisper_words
            flat = [w for t in texts for w in t.split()]
            got = _whisper_words(audio, SR, flat)
            if got:
                words = list(zip(flat, got))
        except Exception as exc:
            log(f"word timing skipped ({exc})")
        log(f"Chapter {ci + 1} narrated: {len(audio) / SR:.1f}s, {len(texts)} paragraphs")
        out.append((audio, segs, words))
    return out


# ---------------------------------------------------------------- captions (ASS)
def ass_time(t):
    h, r = divmod(max(0, t), 3600); m, s = divmod(r, 60)
    return f"{int(h)}:{int(m):02d}:{s:05.2f}"


def build_ass(events, chapters_at, path: Path):
    head = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\n\n[V4+ Styles]\n"
            "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, "
            "ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
            "Style: Cap,DejaVu Sans,62,&H00FFFFFF,&H00FFFFFF,&H001C0C14,&H96000000,1,0,0,0,100,100,0,0,1,6,0,2,120,120,70,1\n"
            "Style: Chap,DejaVu Sans,46,&H0040D6FF,&H00FFFFFF,&H001C0C14,&HB4140C1C,1,0,0,0,100,100,1,0,3,14,0,7,70,70,60,1\n\n"
            "[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
    lines = [f"Dialogue: 0,{ass_time(a)},{ass_time(b)},Cap,,0,0,0,,{t}" for a, b, t in events]
    lines += [f"Dialogue: 1,{ass_time(a)},{ass_time(a + 3.6)},Chap,,0,0,0,,{{\\fad(250,400)}}CHAPTER {i + 1}  ·  {n.upper()}"
              for i, (a, n) in enumerate(chapters_at)]
    path.write_text(head + "\n".join(lines) + "\n", encoding="utf-8")


def caption_events(texts, segs, words, offset):
    ev = []
    if words:                                     # Whisper times: chunks of up to 6 words, broken at punctuation
        chunk, t0 = [], None
        for w, tt in words:
            if tt is None:
                chunk.append(w); continue
            if t0 is None:
                t0 = tt[0]
            chunk.append(w)
            if len(chunk) >= 6 or w[-1:] in ".,!?:;":
                ev.append((offset + t0, offset + tt[1] + 0.12, " ".join(chunk))); chunk, t0 = [], None
        if chunk and ev:
            ev[-1] = (ev[-1][0], ev[-1][1] + 0.6, ev[-1][2] + " " + " ".join(chunk))
        return [(a, min(b, ev[i + 1][0]) if i + 1 < len(ev) else b, t) for i, (a, b, t) in enumerate(ev)]
    for tx, (a, b) in zip(texts, segs):           # fallback: spread each paragraph's chunks over its span
        ws = tx.split(); chunks = [" ".join(ws[i:i + 6]) for i in range(0, len(ws), 6)]
        tot = sum(len(c) for c in chunks); t = a
        for c in chunks:
            d = (b - a) * len(c) / tot; ev.append((offset + t, offset + t + d, c)); t += d
    return ev


# ---------------------------------------------------------------- main
def main():
    import numpy as np
    ap = argparse.ArgumentParser(); ap.add_argument("--assets", default="assets"); ap.add_argument("--out", default="out")
    ap.add_argument("--dry", action="store_true"); a = ap.parse_args()
    out = Path(a.out); work = out / "work"; shutil.rmtree(out, ignore_errors=True); work.mkdir(parents=True)
    A = Assets(Path(a.assets), work)
    nar = narrate(CHAPTERS, work, a.dry)

    segs_v, track, events, chap_at, t = [], [], [], [], 0.0
    gap = 1.0
    # cold open: the funniest 7 seconds of the live Short, with its own sound
    live = A.mp4("live")
    if live:
        ls = A.line_start("live", 4); le = A.line_start("live", 7)
        st = ls[0] if ls else 14.0; dur = ((le[0] if le else st + 8.0) - st)
        f = work / "s_pre.mp4"; wa = work / "pre.wav"
        seg_clip(live, st, dur, f, audio_out=wa)
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(wa), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
        pa = np.frombuffer(raw, np.float32)
        track.append((0.0, pa)); segs_v.append(f); t = len(pa) / SR
    else:
        t = 0.0
    k = 0
    for ci, ((cname, paras), (audio, psegs, words)) in enumerate(zip(CHAPTERS, nar)):
        chap_at.append((t, cname))
        track.append((t, audio))
        texts = [p for p, _ in paras]
        events += caption_events(texts, psegs, words, t)
        clen = len(audio) / SR
        bounds = [0.0] + [psegs[i + 1][0] - 0.15 for i in range(len(psegs) - 1)] + [clen + gap]
        for pi, (_, vis) in enumerate(paras):
            d = bounds[pi + 1] - bounds[pi]
            f = work / f"s{k:03d}.mp4"; k += 1
            render_visual(A, vis, d, f)
            segs_v.append(f)
        t += clen + gap
    total = t
    # video: concat
    lst = work / "list.txt"
    lst.write_text("".join(f"file '{p.resolve()}'\n" for p in segs_v if p), encoding="utf-8")
    silent = work / "video.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(silent)])
    # audio: narration (+ the cold open's own sound)
    mix = np.zeros(int((total + 1) * SR), np.float32)
    for st, au in track:
        i = int(st * SR); au = np.asarray(au, np.float32)
        if au.ndim > 1:
            au = au.mean(axis=1)
        mix[i:i + len(au)] += au[:len(mix) - i]
    peak = float(np.abs(mix).max()) or 1.0; mix = mix / peak * 0.89
    import wave
    wav = work / "mix.wav"
    with wave.open(str(wav), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(mix, -1, 1) * 32767).astype("<i2").tobytes())
    ass = work / "captions.ass"; build_ass(events, chap_at, ass)
    final = out / "making_of_part1.mp4"
    run(["ffmpeg", "-y", "-v", "error", "-i", str(silent), "-i", str(wav), "-vf", f"ass={ass}", "-map", "0:v", "-map", "1:a",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", str(final)])
    # description with chapters, and the thumbnail
    def ts(x):
        x = int(x); return f"{x // 60}:{x % 60:02d}"
    desc = ("Three cartoon Shorts a day, written, voiced, animated and uploaded by AI. Here is how the channel was built, "
            "everything that broke, and how we rebuilt it as a dark-comedy sitcom.\n\n"
            + "\n".join(f"{ts(0 if i == 0 else a)} {n}" for i, (a, n) in enumerate(chap_at))
            + "\n\nPart 2: realistic 3D scenes in Blender.\n\nTag a friend who thinks AI could never be funny.\n\n#AI #Animation #YouTubeAutomation #Blender")
    (out / "description.txt").write_text(desc, encoding="utf-8")
    (out / "title.txt").write_text(TITLE, encoding="utf-8")
    make_thumb(A, out / "thumbnail.jpg", work)
    log(f"Done: {total / 60:.1f} min, {len(events)} captions, chapters at {', '.join(ts(a) for a, _ in chap_at)}")


def render_visual(A: Assets, vis, d, f):
    from PIL import Image
    kind = vis[0]
    try:
        if kind == "clip":
            src = A.mp4(vis[1])
            if src is None:
                raise FileNotFoundError(vis[1])
            st = 0.0
            if vis[2] is not None:
                ls = A.line_start(vis[1], vis[2]); st = ls[0] if ls else 3.0 * vis[2]
            return seg_clip(src, st, d, f)
        if kind == "tiles":
            src = A.mp4(vis[1])
            if src is None:
                raise FileNotFoundError(vis[1])
            return seg_tiles(src, d, f)
        if kind == "thumbs":
            ps = [p for p in (A.thumb(v) for v in vis[1]) if p]
            if not ps:
                raise FileNotFoundError("thumbnails")
            return seg_still(still_thumbs(ps), d, f)
        if kind == "thumb1":
            p = A.thumb(vis[1])
            if not p:
                raise FileNotFoundError(vis[1])
            return seg_still(still_image(p, label=vis[2]), d, f)
        if kind == "uploads":
            return seg_scroll(still_uploads(vis[1], vis[2], vis[3]), d, f)
        if kind == "card":
            return seg_still(still_card(vis[1], vis[2]), d, f)
        if kind == "stats":
            return seg_still(still_stats(vis[1], vis[2]), d, f)
        if kind == "list":
            return seg_still(still_list(vis[1], vis[2]), d, f)
        if kind == "image":
            return seg_still(still_image(MEDIA / vis[1]), d, f)
        if kind == "stamp":
            plates = sorted((ROOT / "horror" / "plates").glob("*night*.jpg"))
            return seg_still(still_image(plates[3] if len(plates) > 3 else plates[0], stamp=vis[2]), d, f)
        if kind == "beforeafter":
            old = A.mp4("old"); fr = A.work / "old.jpg"
            if old:
                pr = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(old)], capture_output=True, text=True)
                run(["ffmpeg", "-y", "-v", "error", "-ss", f"{float(pr.stdout.strip() or 20) * 0.42:.1f}", "-i", str(old), "-frames:v", "1", str(fr)])
            from PIL import ImageDraw
            im = bg(); dd = ImageDraw.Draw(im)
            if fr.exists():
                o = Image.open(fr).convert("RGB"); s = 860 / o.height; o = o.resize((int(o.width * s), 860)); im.paste(o, (140, 160))
                dd.text((140, 60), "BEFORE", font=font(72), fill=WHITE, stroke_width=5, stroke_fill=INK)
            n = Image.open(MEDIA / "new_family_expressions.jpg").convert("RGB"); s = 1240 / n.width; n = n.resize((1240, int(n.height * s)))
            im.paste(n, (W - 1240 - 60, (H - n.height) // 2 + 40))
            dd.text((W - 1240 - 60, (H - n.height) // 2 - 70), "AFTER", font=font(72), fill=GOLD, stroke_width=5, stroke_fill=INK)
            return seg_still(im, d, f)
        if kind == "diagram":
            parts = []
            for kk in range(1, 8):
                pf = f.with_name(f.stem + f"_d{kk}.mp4"); seg_still(still_diagram(kk), d / 7, pf, zoom=False); parts.append(pf)
            lst = f.with_suffix(".txt"); lst.write_text("".join(f"file '{p.resolve()}'\n" for p in parts))
            return run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(f)])
        if kind == "endcard":
            return seg_still(still_endcard(MEDIA / "blender_thumb.jpg"), d, f, zoom=False)
    except Exception as exc:
        log(f"Visual {vis[0]} unavailable ({str(exc)[:100]}): showing a card instead")
    return seg_still(still_card(["CREEPYCARTOONTALES"], ""), d, f)


def make_thumb(A, path, work):
    from PIL import Image, ImageDraw
    live = A.mp4("live"); fr = work / "thumb_src.jpg"
    if live:
        ls = A.line_start("live", 4)
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{(ls[0] + 1.4) if ls else 12:.2f}", "-i", str(live), "-frames:v", "1", str(fr)])
    im = bg(); d = ImageDraw.Draw(im)
    if fr.exists():
        src = Image.open(fr).convert("RGB")
        src = src.crop((0, int(src.height * 0.12), src.width, int(src.height * 0.12) + src.width))      # square around the face
        src = src.resize((900, 900), Image.LANCZOS)
        d.rounded_rectangle((W - 900 - 90 - 14, 90 - 14, W - 90 + 14, 990 + 14), 40, fill=GOLD)
        im.paste(src, (W - 900 - 90, 90))
    f = font(170)
    for i, l in enumerate(["AI RUNS", "MY", "CHANNEL"]):
        d.text((80, 150 + i * 250), l, font=f, fill=GOLD if i != 1 else WHITE, stroke_width=14, stroke_fill=INK)
    im.save(path, quality=92)


if __name__ == "__main__":
    main()
