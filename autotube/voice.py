"""Turn text into speech.

Kokoro (free, open source, natural sounding) is used first; the Microsoft Edge
voices are kept as an automatic backup so a video is never lost to a TTS problem.
Every character can have its own voice and pitch, which is what makes a story
sound like a cartoon instead of one person reading aloud.
"""
import asyncio
import re
import wave
from pathlib import Path

from .util import log, media_duration, run

TICKS = 10_000_000  # edge-tts reports time in 100-nanosecond units
SR = 24_000         # Kokoro's sample rate
_PIPELINES: dict[str, object] = {}
_KOKORO_OFF = False


# ---------------------------------------------------------------- voices per character
def voice_for(vcfg: dict, who: str | None) -> dict:
    """Voice settings for one speaker ("narrator", "milo", ...), falling back to the default."""
    vcfg = vcfg or {}
    part = (vcfg.get("cast") or {}).get((who or "").strip().lower()) if who else None
    if isinstance(part, str):
        part = {"kokoro_voice": part}
    return {**vcfg, **(part or {})}


# ---------------------------------------------------------------- Kokoro
def _pipeline(lang_code: str):
    if lang_code not in _PIPELINES:
        from kokoro import KPipeline
        _PIPELINES[lang_code] = KPipeline(lang_code=lang_code, repo_id="hexgrad/Kokoro-82M")
        log(f"Kokoro voice ready ({lang_code})")
    return _PIPELINES[lang_code]


def _write_wav(samples, path: Path) -> None:
    import numpy as np

    pcm = (np.clip(np.concatenate(samples), -1.0, 1.0) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def _encode(wav: Path, out: Path, semitones: float) -> None:
    """wav -> mp3, shifting the pitch (not the speed) when a character needs it."""
    af = []
    if semitones:
        r = 2 ** (semitones / 12)
        af = ["-af", f"asetrate={int(SR * r)},aresample={SR},atempo={1 / r:.6f}"]
    run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(wav), *af,
         "-c:a", "libmp3lame", "-q:a", "3", str(out)])


def _kokoro(text: str, voice: str, lang_code: str, speed: float, semitones: float,
            out: Path) -> tuple[float, list[dict]]:
    import numpy as np

    pipe = _pipeline(lang_code)
    audio_parts, words, offset = [], [], 0.0
    for part in pipe(text, voice=voice, speed=speed):
        audio = part.audio
        if audio is None:
            continue
        audio = audio.detach().cpu().numpy() if hasattr(audio, "detach") else np.asarray(audio)
        for tok in (part.tokens or []):
            word = (getattr(tok, "text", "") or "").strip()
            start = getattr(tok, "start_ts", None)
            if not word or start is None:
                continue
            end = getattr(tok, "end_ts", None)
            words.append({"start": offset + float(start),
                          "end": offset + float(end if end is not None else start),
                          "text": word})
        audio_parts.append(audio)
        offset += len(audio) / SR
    if not audio_parts:
        raise RuntimeError("Kokoro produced no audio")
    wav = out.with_name(out.stem + "_k.wav")
    _write_wav(audio_parts, wav)
    _encode(wav, out, semitones)
    wav.unlink(missing_ok=True)
    if semitones:  # the pitch shift keeps the timing, but re-check the real length
        words = [w for w in words if w["start"] < media_duration(out) + 0.5]
    return media_duration(out), words


# ---------------------------------------------------------------- OmniVoice (designed voices)
_OMNI = None
_OMNI_OFF = False
_OMNI_REFS: dict[str, tuple[str, str]] = {}
REF_TEXT = "Some nights the house is quiet. Other nights, it listens back."
TAG = re.compile(r"\[[a-z\-]+\]")


def _omni_model():
    global _OMNI
    if _OMNI is None:
        import torch
        from omnivoice import OmniVoice
        torch.set_num_threads(max(1, __import__("os").cpu_count() or 2))
        _OMNI = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cpu", dtype=torch.float32)
        log("OmniVoice ready")
    return _OMNI


def _omni_ref(instruct: str, key: str, workdir: Path) -> tuple[str, str]:
    """Design each character's voice once and reuse it, so every line sounds like the same person."""
    import soundfile as sf
    import torch
    import zlib

    ref_key = f"{key}|{instruct}"
    if ref_key not in _OMNI_REFS:
        torch.manual_seed(zlib.crc32(ref_key.encode()))     # same description -> same voice, every video
        audio = _omni_model().generate(text=REF_TEXT, instruct=instruct, num_step=32)
        path = workdir / f"ref_{zlib.crc32(ref_key.encode()):08x}.wav"
        sf.write(path, audio[0], SR)
        _OMNI_REFS[ref_key] = (str(path), REF_TEXT)
        log(f"Designed voice for {key}: {instruct}")
    return _OMNI_REFS[ref_key]


def _estimate_words(text: str, audio) -> list[dict]:
    """OmniVoice gives no word timings: place the words over the voiced parts of the audio, by length."""
    import numpy as np

    words = [w for w in TAG.sub(" ", text).split() if re.search(r"[A-Za-z0-9]", w)]
    if not words:
        return []
    hop = int(SR * 0.01)
    n = len(audio) // hop
    e = np.sqrt((np.asarray(audio[: n * hop]).reshape(n, hop) ** 2).mean(1)) if n else np.zeros(1)
    voiced = e > max(e.max() * 0.06, 1e-4)
    idx = np.flatnonzero(voiced)
    if not len(idx):
        return []
    times = idx * 0.01                                   # voiced moments in order
    weights = np.array([len(re.sub(r"[^A-Za-z0-9]", "", w)) + 1.5 for w in words], float)
    edges = np.concatenate([[0], np.cumsum(weights) / weights.sum()])
    pick = lambda q: float(times[min(len(times) - 1, int(q * (len(times) - 1)))])
    return [{"start": pick(edges[i]), "end": pick(edges[i + 1]), "text": w} for i, w in enumerate(words)]


def _omnivoice(text: str, vcfg: dict, out: Path) -> tuple[float, list[dict]]:
    import soundfile as sf

    ref_audio, ref_text = _omni_ref(vcfg["omni"], vcfg.get("omni_key", "voice"), out.parent)
    audio = _omni_model().generate(text=vcfg.get("omni_text") or text, ref_audio=ref_audio, ref_text=ref_text,
                                   num_step=int(vcfg.get("omni_steps", 16)), speed=float(vcfg.get("omni_speed", vcfg.get("speed", 1.0))))
    wav = out.with_name(out.stem + "_o.wav")
    sf.write(wav, audio[0], SR)
    words = _estimate_words(vcfg.get("omni_text") or text, audio[0])
    _encode(wav, out, float(vcfg.get("omni_semitones", 0.0)))
    wav.unlink(missing_ok=True)
    return media_duration(out), words


# ---------------------------------------------------------------- Gemini TTS (acted, emotional delivery)
_GEMINI_OFF = False
GEMINI_TTS_MODELS = ["gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts", "gemini-2.5-pro-preview-tts"]


def _trim(a, thr=0.012, pad=0.04):
    import numpy as np
    idx = np.flatnonzero(np.abs(a) > thr)
    if not len(idx):
        return a
    p = int(pad * SR)
    return a[max(0, idx[0] - p): min(len(a), idx[-1] + p)]


_GEMINI_NEXT: dict = {}        # model -> earliest time the next request may go out (free tier is a few per minute)
_GEMINI_DEAD: set = set()      # models with no quota left today / not available on this key
GEMINI_CACHE = Path(__import__("os").environ.get("GEMINI_VOICE_CACHE", "voice_cache"))


def _quota_info(r) -> tuple[float, bool]:
    """From a 429 reply: how long Google asks us to wait, and whether the limit is a daily (or zero) one."""
    import re
    wait, daily = 0.0, False
    try:
        for d in r.json().get("error", {}).get("details", []):
            if "retryDelay" in d:
                wait = float(re.sub(r"[^0-9.]", "", d["retryDelay"]) or 0)
            for v in d.get("violations", []):
                q = (v.get("quotaId", "") + v.get("quotaMetric", "")).lower()
                if "perday" in q or "per_day" in q:
                    daily = True
    except Exception:
        pass
    if "limit: 0" in r.text:
        daily = True
    return wait, daily


def _gemini_tts(text: str, vcfg: dict, out: Path) -> tuple[float, list[dict]]:
    """An acted line: Gemini TTS performs the words with the character's voice and this line's emotion.

    Acted takes are cached (voice_cache/, kept between workflow runs), so a re-render only asks for new or
    changed lines. Requests are paced to the free-tier per-minute limit and wait as long as Google asks."""
    global _GEMINI_OFF
    import base64
    import hashlib
    import os
    import time
    import numpy as np
    import requests
    import soundfile as sf

    who = vcfg.get("persona", "a young man")
    style = vcfg.get("style") or "natural, conversational"
    voice = vcfg.get("gemini_voice", "Charon")
    prompt = (f"Voice: {who}. Delivery: {style}. Perform it like a real person reacting in the moment, "
              f"not like a narrator. Speak exactly these words and nothing else:\n{text}")
    key = hashlib.sha1(f"{voice}|{vcfg.get('raw_prompt') or prompt}|{vcfg.get('speech_config')}".encode()).hexdigest()[:20]
    cached = GEMINI_CACHE / f"{key}.wav"
    wav = out.with_name(out.stem + "_g.wav")
    if cached.exists():
        a, _ = sf.read(cached, dtype="float32")
        sf.write(wav, a, SR)
        words = _estimate_words(text, a)
        _encode(wav, out, float(vcfg.get("gemini_semitones", 0.0)))
        wav.unlink(missing_ok=True)
        log(f"Acted line (cached, {voice}): {text[:50]}")
        return media_duration(out), words

    if vcfg.get("raw_prompt"):                # a ready-made dialogue script (cast_take)
        prompt = vcfg["raw_prompt"]
    speech = vcfg.get("speech_config") or {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": speech}}
    last = None
    deadline = time.time() + 600            # up to 10 minutes per line before using the backup voice
    attempt = 0
    while time.time() < deadline:
        alive = [m for m in GEMINI_TTS_MODELS if m not in _GEMINI_DEAD]
        if not alive:
            _GEMINI_OFF = True
            raise RuntimeError(f"Gemini TTS: no model has quota left today ({last})")
        model = min(alive, key=lambda m: _GEMINI_NEXT.get(m, 0))   # the model that is free soonest
        pause = _GEMINI_NEXT.get(model, 0) - time.time()
        if pause > 0:
            time.sleep(pause)
        attempt += 1
        try:
            r = requests.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                              headers={"x-goog-api-key": os.environ["GEMINI_API_KEY"]}, json=body, timeout=120)
            _GEMINI_NEXT[model] = time.time() + 21          # about 3 requests a minute per model
            if r.status_code == 429:
                wait, daily = _quota_info(r)
                if daily:
                    _GEMINI_DEAD.add(model)
                    log(f"Gemini TTS ({model}): daily quota used up; not asking it again this run ({r.text[:300]})")
                else:
                    _GEMINI_NEXT[model] = time.time() + max(21, wait + 1)
                    log(f"Gemini TTS ({model}): busy, waiting {max(21, wait + 1):.0f}s")
                last = f"429 {r.text[:160]}"
                continue
            if r.status_code == 404 or "not supported" in r.text.lower():
                _GEMINI_DEAD.add(model)
                last = f"{r.status_code} {r.text[:160]}"
                continue
            if r.status_code in (400, 403):
                raise ValueError(f"{r.status_code} {r.text[:200]}")
            r.raise_for_status()
            part = r.json()["candidates"][0]["content"]["parts"][0]
            a = np.frombuffer(base64.b64decode(part["inlineData"]["data"]), dtype="<i2").astype(np.float32) / 32768.0
            a = _trim(a)
            if len(a) < SR * 0.2:
                raise RuntimeError("Gemini returned almost no audio")
            GEMINI_CACHE.mkdir(parents=True, exist_ok=True)
            sf.write(cached, a, SR)
            sf.write(wav, a, SR)
            words = _estimate_words(text, a)
            _encode(wav, out, float(vcfg.get("gemini_semitones", 0.0)))
            wav.unlink(missing_ok=True)
            log(f"Acted line ({model}, {voice}): {text[:50]}")
            return media_duration(out), words
        except ValueError as exc:                 # the request itself is refused: retrying will not help
            _GEMINI_OFF = True
            raise RuntimeError(f"Gemini TTS refused the request: {exc}")
        except Exception as exc:
            last = exc
            log(f"Gemini TTS ({model}) attempt {attempt} failed: {str(exc)[:160]}")
            time.sleep(min(30, 5 * attempt))
    raise RuntimeError(f"Gemini TTS failed after 10 minutes: {last}")


# ---------------------------------------------------------------- Edge (backup)
async def _speak(text: str, voice: str, rate: str, out: Path, pitch: str = "+0Hz") -> list[dict]:
    import edge_tts

    try:
        com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, boundary="WordBoundary")
    except TypeError:  # older edge-tts versions always send word boundaries
        com = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
    words = []
    with open(out, "wb") as f:
        async for chunk in com.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append({
                    "start": chunk["offset"] / TICKS,
                    "end": (chunk["offset"] + chunk["duration"]) / TICKS,
                    "text": chunk["text"],
                })
    return words


def speak_words(text: str, voice: str, rate: str, pitch: str, out: Path) -> tuple[float, list[dict]]:
    """Edge voices. Creates "out" (mp3) and returns (duration_seconds, word timings)."""
    for attempt in range(4):
        try:
            words = asyncio.run(_speak(text, voice, rate, out, pitch))
            if out.exists() and out.stat().st_size > 500:
                return media_duration(out), words
        except Exception as exc:
            log(f"Edge TTS attempt {attempt + 1} failed: {exc}")
    raise RuntimeError(f"Text-to-speech failed for: {text[:40]}")


# ---------------------------------------------------------------- what callers use
# Sitcom dialogue: two voice actors (a man and a woman) play every part, in ONE Gemini request per Short.
ACTORS = {"Him": "Fenrir", "Her": "Kore"}
PARTS = {
    "Doug": ("Him", "Doug, a loud, dim, overconfident middle-aged dad: nasal, whiny when caught, breaks into a wheezy chuckle at his own ideas"),
    "Rita": ("Her", "Rita, his sharp, dry, sarcastic wife: deadpan, unimpressed, quick"),
    "Tyler": ("Him", "Tyler, their teenage son: flat, bored, mumbly, cracks into excitement only about views and money"),
    "Grandma Edna": ("Her", "Grandma Edna: a raspy, mischievous old lady, sweet tone saying savage things"),
    "Mr Pruitt": ("Him", "Mr Pruitt, the uptight neighbour: thin, prissy, nasal, easily scandalised"),
    "Officer Mike": ("Him", "Officer Mike: deep, slow, bored-cop drawl, completely deadpan"),
    "narrator": ("Him", "a deep, cold, slow voice (a talking fridge or an announcer)"),
    "Grim Reaper": ("Him", "the Grim Reaper: deep, hollow, theatrical, then pathetic when he loses"),
    "Robot": ("Him", "a robot: flat, monotone, precise, no emotion even when cruel"),
    "Ghost": ("Him", "a ghost from 1952: old-timey, offended, prissy"),
    "Host": ("Him", "a cheesy game-show host: huge fake enthusiasm"),
    "Boss": ("Him", "a smug corporate boss: loud, pleased with himself"),
    "Scientist": ("Him", "a nervous scientist: awkward, fast, apologetic"),
    "Filmmaker": ("Him", "a hushed, reverent nature-documentary narrator"),
    "Lawyer": ("Him", "a dry, slow, formal lawyer"),
    "Priest": ("Him", "a gentle, slow priest"),
    "Cousin Vince": ("Him", "Cousin Vince: smug show-off, sneering"),
    "Waiter": ("Him", "a snooty waiter"),
    "Fan": ("Her", "a young woman, bubbly then miserable"),
    "Cashier": ("Her", "a bored, unimpressed bank cashier"),
    "Doctor": ("Her", "a cheerful, money-minded doctor: chirpy about terrible news"),
}


# parts with a voice of their own (a third actor), recorded in a second request and spliced into the scene
SOLO = {"Grandma Edna": ("Gacrux", "a raspy, crackly, mischievous eighty-year-old grandmother: slow, sweet old-lady voice that says savage things, "
                         "a little wheezy chuckle, clearly elderly")}


def _take_request(prompt: str, speech: dict, out: Path, tag: str) -> Path:
    import subprocess
    mp3 = out.with_suffix(f".{tag}.mp3")
    _gemini_tts(tag, {"raw_prompt": prompt, "gemini_voice": tag, "speech_config": speech}, mp3)
    wav = out.with_suffix(f".{tag}.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3), "-ar", "48000", "-ac", "1", str(wav)], check=True)
    return wav


def _split(lines: list[str], wav: Path) -> list:
    """One take -> one audio clip per line (cut at its pauses)."""
    from autotube import horror_video as hv
    from autotube import horror_audio as ha
    audio, timing = hv.voice_from_take({"beats": [{"line": l} for l in lines]}, wav)
    return [audio[int(t["start"] * ha.SR):int(t["end"] * ha.SR)] for t in timing]


def cast_take(lines: list[str], speakers: list[str], cfg: dict, out: Path, notes: list[str] | None = None) -> Path | None:
    """A sitcom scene performed as dialogue: each line by its character's voice actor.
    Two actors (a man and a woman) share the main request; parts in SOLO get their own voice in a second request.
    Returns a WAV with a short pause between lines (the video cuts on those pauses), or None."""
    import numpy as np
    import soundfile as sf
    clean = [TAG.sub("", l.replace("*", "")).strip() for l in lines]
    notes = notes or [None] * len(clean)
    main = [k for k, sp in enumerate(speakers) if sp not in SOLO]
    solos = {sp: [k for k, x in enumerate(speakers) if x == sp] for sp in dict.fromkeys(speakers) if sp in SOLO}
    clips = [None] * len(clean)
    try:
        if main:
            cast_notes, dir_notes = [], []
            for sp in dict.fromkeys(speakers[k] for k in main):
                actor, desc = PARTS.get(sp) or ("Her" if any(w in sp.lower() for w in ("mrs", "lady", "woman", "nurse", "girl")) else "Him", f"{sp}, a sitcom side character")
                cast_notes.append(f"- {actor} plays {desc}.")
            rows = []
            for n, k in enumerate(main):
                actor = (PARTS.get(speakers[k]) or ("Him", ""))[0]
                dir_notes.append(f"Line {n + 1} is {speakers[k]}" + (f" ({notes[k]})" if notes[k] else "") + ".")
                rows.append(f"{actor}: {clean[k]}")
            prompt = ("Perform this scene from an adult animated sitcom, fast and funny, like a prime-time cartoon: real comic timing, big reactions, "
                      "each character clearly different. Two voice actors play all the parts:\n" + "\n".join(cast_notes) + "\n" + "\n".join(dir_notes)
                      + "\nLeave a short silent pause (about half a second) between lines. Speak exactly the words below, never the names or these notes.\n\n"
                      + "\n".join(rows))
            speech = {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [{"speaker": a, "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": v}}} for a, v in ACTORS.items()]}}
            wav = _take_request(prompt, speech, out, "main")
            for k, c in zip(main, _split([clean[k] for k in main], wav)):
                clips[k] = c
        for sp, ks in solos.items():
            voice, desc = SOLO[sp]
            prompt = (f"Voice: {desc}. This is an adult animated sitcom: real comic timing. Perform each line below as its own moment"
                      + "".join(f" Line {n + 1}: {notes[k]}." for n, k in enumerate(ks) if notes[k])
                      + " Leave a silent pause of about one second between lines. Speak exactly these words and nothing else:\n"
                      + "\n".join(clean[k] for k in ks))
            wav = _take_request(prompt, {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}, out, "solo_" + voice)
            for k, c in zip(ks, _split([clean[k] for k in ks], wav)):
                clips[k] = c
    except Exception as exc:
        log(f"Dialogue take unavailable ({str(exc)[:160]})")
        return None
    if any(c is None or len(c) < 2400 for c in clips):
        log("Dialogue take: a line came back empty"); return None
    gap = np.zeros(int(0.4 * 48000), dtype=np.float32)          # always longer than any pause inside a line (squeezed below)
    lead = np.zeros(int(0.15 * 48000), dtype=np.float32)
    parts = [lead]
    for c in clips:
        c = _squeeze_silence(np.asarray(c, dtype=np.float32), 48000, longest=0.22)   # snappy, and the line cuts stay unambiguous
        peak = float(np.abs(c).max()) or 1.0
        parts += [(c / peak * 0.85).astype(np.float32), gap]          # every voice at the same level
    a = np.concatenate(parts)
    wav = out.with_suffix(".wav"); sf.write(str(wav), a, 48000)
    words = sum(len(l.split()) for l in clean); dur = len(a) / 48000
    if not (words / 4.5 < dur < words / 1.2):
        log(f"Dialogue take rejected: {dur:.0f}s for {words} words"); return None
    log(f"Dialogue take: {len(clean)} lines, {len(set(speakers))} characters ({', '.join(solos) or 'no'} solo), {dur:.1f}s")
    return wav


def acted_take(lines: list[str], cfg: dict, out: Path) -> Path | None:
    """The whole Short performed in ONE Gemini request (one request per Short fits the free daily limit).
    Returns a WAV of the take, or None if Gemini cannot do it today (the Short then uses the usual voices)."""
    import subprocess
    import soundfile as sf
    clean = [TAG.sub("", l.replace("*", "")).strip() for l in lines]
    vcfg = {"gemini_voice": cfg.get("gemini_voice", "Charon"), "persona": cfg.get("persona", "a storyteller"),
            "style": cfg.get("style") or ("tell it as one continuous story, like the best animated story channels: natural rhythm, dry humour "
                      "on the funny lines, a hushed tense voice on the scary ones, give quoted characters their own voice. "
                      "Leave a clear, silent pause of about three quarters of a second after every line (this matters: the video cuts on those pauses)")}
    import numpy as np
    words = sum(len(l.split()) for l in clean)
    base_style = vcfg["style"]
    for attempt in range(3):          # a bad take (skipped, repeated or dragged-out words) gets re-performed, not a robot voice
        if attempt:
            vcfg["style"] = base_style + (" Keep a steady, gripping storytelling pace: no long dramatic silences, "
                                          "read every line exactly once." if attempt == 1 else
                                          " Brisk and clear, like a trailer voice-over. Read each line once, in order.")
        try:
            mp3 = out.with_suffix(f".{attempt}.mp3")
            _gemini_tts("\n".join(clean), vcfg, mp3)
            wav = out.with_suffix(".wav")
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3), "-ar", str(SR), "-ac", "1", str(wav)], check=True)
            a, sr = sf.read(str(wav), dtype="float32")
            a = _squeeze_silence(a, sr, longest=float(cfg.get("max_pause", 0.9)))   # long dramatic pauses get capped: the cuts still land on them
            sf.write(str(wav), a, sr)
            dur = len(a) / sr
            if not (words / 4.2 < dur < words / 1.4):      # Gemini skipped or repeated text: do not trust the take
                log(f"Acted take {attempt + 1} rejected: {dur:.0f}s for {words} words")
                continue
            log(f"Acted take: {len(clean)} lines, {words} words, {dur:.1f}s")
            return wav
        except Exception as exc:
            log(f"Acted take unavailable ({str(exc)[:160]})")
            return None
    return None


def _squeeze_silence(a, sr, longest: float = 0.9, quiet_db: float = -42.0):
    """Shorten every silence longer than `longest` seconds down to `longest`."""
    import numpy as np
    hop = int(sr * 0.02)
    n = len(a) // hop
    if n < 3:
        return a
    rms = np.sqrt(np.mean(a[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    quiet = 20 * np.log10(rms) < quiet_db
    keep, i = [], 0
    limit = int(longest * sr / hop)
    while i < n:
        j = i
        while j < n and quiet[j] == quiet[i]:
            j += 1
        if quiet[i] and j - i > limit:
            keep.append(a[i * hop:(i + limit) * hop])
        else:
            keep.append(a[i * hop:j * hop])
        i = j
    keep.append(a[n * hop:])
    return np.concatenate(keep)


GEMINI_MISSED: list = []      # lines meant to be acted by Gemini that got the backup voice instead


def say(text: str, vcfg: dict, out: Path) -> tuple[float, list[dict]]:
    """Speak "text" in this character's voice. Returns (duration_seconds, word timings)."""
    global _KOKORO_OFF, _OMNI_OFF, _GEMINI_OFF
    vcfg = vcfg or {}
    if vcfg.get("gemini_voice"):
        if not _GEMINI_OFF:
            try:
                return _gemini_tts(TAG.sub("", text).strip() if not vcfg.get("keep_tags") else text, vcfg, out)
            except Exception as exc:
                log(f"Gemini TTS unavailable ({exc}); this line uses the backup voice")
        GEMINI_MISSED.append(text)
    if vcfg.get("omni") and not _OMNI_OFF:
        for attempt in range(2):
            try:
                return _omnivoice(text, vcfg, out)
            except Exception as exc:
                log(f"OmniVoice attempt {attempt + 1} failed: {exc}")
                if isinstance(exc, ImportError):
                    break
        _OMNI_OFF = True
        log("OmniVoice unavailable; using Kokoro for the rest of this run.")
    text = TAG.sub("", text).replace("  ", " ").strip()      # [laughter] etc. are OmniVoice-only
    if vcfg.get("engine", "kokoro") == "kokoro" and not _KOKORO_OFF:
        for attempt in range(2):
            try:
                return _kokoro(text, vcfg.get("kokoro_voice") or "af_heart",
                               vcfg.get("kokoro_lang", "a"), float(vcfg.get("speed", 1.0)),
                               float(vcfg.get("semitones", 0.0)), out)
            except Exception as exc:
                log(f"Kokoro attempt {attempt + 1} failed: {exc}")
        _KOKORO_OFF = True  # don't keep retrying a broken install; use Edge for the rest
        log("Falling back to the Edge voices for the rest of this run.")
    return speak_words(text, vcfg.get("name", "en-US-AnaNeural"), vcfg.get("rate", "+0%"),
                       vcfg.get("pitch", "+0Hz"), out)


def speak(text: str, cfg: dict, out: Path) -> tuple[float, list[dict]]:
    """Old news-video helper. Creates "out" (mp3). Returns (duration_seconds, subtitle_cues)."""
    duration, words = say(text, cfg.get("voice", {}), out)
    return duration, words_to_cues(words, text, duration)


def words_to_cues(words: list[dict], text: str, duration: float, max_words: int = 7) -> list[dict]:
    """Group words into short subtitle lines."""
    if not words:  # no timings -> spread the sentences evenly over the audio
        return even_cues(text, duration, max_words)
    cues, group = [], []
    for w in words:
        group.append(w)
        if len(group) >= max_words or re.search(r"[.,!?;:]$", w["text"]):
            cues.append(_cue(group))
            group = []
    if group:
        cues.append(_cue(group))
    # keep each line on screen until the next one starts
    for a, b in zip(cues, cues[1:]):
        a["end"] = max(a["end"], min(b["start"], a["end"] + 0.6))
    return cues


def _cue(group: list[dict]) -> dict:
    return {"start": group[0]["start"], "end": group[-1]["end"],
            "text": " ".join(w["text"] for w in group)}


def even_cues(text: str, duration: float, max_words: int = 7) -> list[dict]:
    tokens = text.split()
    chunks = [" ".join(tokens[i:i + max_words]) for i in range(0, len(tokens), max_words)]
    total = sum(len(c) for c in chunks) or 1
    t, cues = 0.0, []
    for c in chunks:
        d = duration * len(c) / total
        cues.append({"start": t, "end": t + d, "text": c})
        t += d
    return cues
