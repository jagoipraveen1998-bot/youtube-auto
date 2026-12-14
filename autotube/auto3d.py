"""Four dark-comedy Shorts a day, written AND staged automatically (Praveen, 29 Nov 2026).

Gemini writes a short twist comedy in the Twist Tales voice and stages every line from a fixed vocabulary:
which place, who stands where, faces, hands, who talks, the camera, a word that pops, an icon, a sound.
horror3d/stories/auto/story.js turns that plan into the 3D film (grandpa-radio look), sound.py into its sound.
Everything is checked and forced into the vocabulary here, so the render can never break on a bad answer."""
import json
from pathlib import Path
import random
import re
import time

from .script_writer import pick_models
from .util import env, log

PLACES = {
    "street": "a sunny little town street: cottages, a lamp post, a parked car, a bench",
    "street_night": "the same town street at night, windows lit, one lamp glowing",
    "kitchen": "a cosy family kitchen with a table, fridge and window",
    "living": "a living room with a sofa, a TV and family photos",
    "bedroom": "a bedroom with a bed, a lamp and a wardrobe (day or night)",
    "office": "an office with desks, a computer and a water cooler",
    "shop": "a little corner shop with a counter, shelves and a till",
    "park": "a park with a bench, trees, a fountain and pigeons",
    "hospital": "a hospital room with a bed and a beeping heart monitor",
    "classroom": "a school classroom with desks and a chalkboard",
    "restaurant": "a fancy restaurant with tables, candles and a waiter's station",
    "graveyard": "a cheerful old graveyard by day: tombstones, a tree, a gate",
    "bank": "a bank hall with a counter, a big round vault door and a queue rope",
}
EXPRS = ["neutral", "smile", "grin", "laugh", "nervous", "shock", "pained", "stern", "dazed", "relief", "smug", "angry", "cry"]
POSES = ["hang", "up", "reach", "point", "cheek", "phone", "hips", "fist", "wave", "shrug"]
SLOTS = ["left", "center", "right"]
CAMS = ["wide", "medium", "close", "push"]
ICONS = ["money", "phone", "cake", "gift", "heart", "coffee", "pizza", "flowers", "letter", "trophy", "ring", "crown", "ghost", "skull", "clock", "key"]
SFX = ["none", "knock", "ring", "doorbell", "thud", "pop", "crash", "cheer", "laugh", "cash", "whoosh", "sting"]
COLORS = {"red": "#c8323a", "blue": "#3a6ab8", "green": "#3a8a4a", "yellow": "#e8b830", "purple": "#7a3ab0", "orange": "#e0782a", "pink": "#e85a8a",
          "teal": "#2a8a8a", "black": "#26262c", "white": "#f2f2ee", "grey": "#8a8e96", "brown": "#7a5236", "navy": "#26346a", "mustard": "#d8a030"}
HAIRC = {"black": "#1a1414", "brown": "#5a3a1a", "blonde": "#e8c46a", "ginger": "#c8501e", "grey": "#a8a8a8", "white": "#ececec"}
SKINS = {"light": "#f2c9a6", "pale": "#f6dcc6", "tan": "#e0b090", "brown": "#b47e58", "dark": "#7a5236"}
KINDS = ["man", "woman", "boy", "girl", "oldman", "oldwoman"]
HAIRS = ["short", "long", "bun", "pigtails", "bald"]
EXTRAS = ["glasses", "moustache", "beard", "cap", "bowtie", "tie", "apron", "stout"]

# the show's regular cast: our own dysfunctional family (Praveen, 1 Dec 2026: dark, Family-Guy-style sitcom comedy)
FAMILY = [
    {"name": "Doug", "about": "the dad: huge, lazy, dumb and hugely overconfident mall security guard; selfish schemes, proud of being awful",
     "look": {"kind": "man", "hair": "short", "hair_color": "brown", "skin": "light", "outfit": "mustard", "extras": ["stout", "moustache"]}},
    {"name": "Rita", "about": "the mom: sarcastic, exhausted night-shift nurse, the only smart one, quietly as evil as the rest",
     "look": {"kind": "woman", "hair": "bun", "hair_color": "ginger", "skin": "light", "outfit": "teal", "extras": []}},
    {"name": "Tyler", "about": "the teen son: wannabe influencer who films every disaster for views and has no feelings",
     "look": {"kind": "boy", "hair": "short", "hair_color": "blonde", "skin": "light", "outfit": "red", "extras": ["cap"]}},
    {"name": "Grandma Edna", "about": "Doug's mother: savage, gambles, has buried three husbands and enjoyed it, insults everyone, refuses to die",
     "look": {"kind": "oldwoman", "hair": "bun", "hair_color": "white", "skin": "light", "outfit": "purple", "extras": ["glasses"]}},
    {"name": "Mr Pruitt", "about": "the smug rich neighbour Doug is jealous of; always wins",
     "look": {"kind": "man", "hair": "short", "hair_color": "black", "skin": "tan", "outfit": "navy", "extras": ["tie", "glasses"]}},
]

PROMPT = """You write and stage ONE short animated comedy for the YouTube channel "Twist Tales" (original cartoon stories, each ends with a twist).
Style: an adult animated sitcom in the spirit of the edgiest American cartoon comedies: REALLY DARK, rude, shocking, fast and absurd.
The comedy comes from a dysfunctional family whose flaws drive everything (the show's regular cast, use them in every Short):
{family}
Up to two extra one-off characters are allowed (a neighbour, a boss, a doctor, a priest, the Grim Reaper...).
How these shows get laughs, and what you must do:
- An ordinary sitcom situation (a dinner, a doctor's visit, a job, a funeral, a will, a birthday) that the family's stupidity,
  greed and selfishness drags into something shocking.
- A joke in EVERY line, rapid-fire. Mean insults, brutal honesty, characters saying the most horrible thing out loud as if it were normal.
- One or two CUTAWAY GAGS: a line like "This is worse than the time Doug..." or "Like the time Grandma Edna..." that jumps to a
  completely unrelated, absurd, dark little moment in another place (stage it there), then the story carries on as if nothing happened.
- One AWKWARD PAUSE beat: an uncomfortable silence after something horrible is said ("Everyone stared. For a really long time.").
- Morbid, dark jokes are welcome: death, funerals, wills, terrible diseases as comic ideas, the Grim Reaper, ghosts, family members who
  hate each other, cheating at a funeral, selling Grandma, a dad who is proud of being awful. Shock the viewer, then make them laugh.
- Characters never learn a lesson; the narrator is deadpan and undercuts them.
- The twist in the LAST one or two lines is the biggest, darkest laugh: cruel, surprising, and it makes sense looking back.
Write your own jokes; never borrow lines, names or characters from any real show.
Before answering, quietly draft three completely different stories and send only the one that would make a room of adults laugh hardest.

Hard limits (YouTube must not remove the video):
- Never put children, babies, prams or animals in danger; nobody is shown hurt, bleeding or killed on screen; no weapons, gore or blood.
- No sex or nudity, no drugs, no slurs, no jokes about race, religion, gender, disability or real tragedies, no suicide or self-harm.
- Mild swear words only (damn, hell, crap); nothing stronger.
- Only our own invented characters with ordinary first names. No real people, celebrities, brands, films, games or copyrighted characters.
- 9 to 11 lines, 65 to 90 words in total (30 to 38 seconds read aloud). Each line at most 16 words, one clear picture per line.
- Line 1 starts "One day" and states the strange situation at once. The title starts "What If" or "My"/"I" and is under 70 characters, no hashtags.
- A quoted line is spoken by the character who says it (put the words in double quotes inside the text).
- Every Short must be a NEW idea. These were already posted, so do not write anything with the same situation, relative, prize or twist:
{used}
  (for example: if a rich uncle's will or fortune is on that list, pick something else entirely: a job, a date, a neighbour, a holiday, a pet, a school, a wedding...)

Stage every line using ONLY these words:
- place: {places}
- light: day or night
- chars: up to 3 characters on screen, each {{"name": cast name, "slot": left|center|right, "expr": {exprs}, "pose": {poses}}}
- speaker: "narrator" or the name of the character speaking a quoted line (that character must be on screen)
- cam: wide (the whole place), medium (the characters), close (a face reaction, set "focus" to that name), push (camera pushes in)
- pop: optional {{"word": a word from the line, "text": up to 2 short words shown big at that moment, e.g. "BANKRUPT!", "color": red|yellow|blue|green|pink|white}}
- icon: optional {{"kind": {icons}, "near": a character name}} a picture that appears beside them
- sfx: {sfx}
- twist: true only on the line where the twist lands
Use close-ups on the funniest reactions (at least 3), put a pop word on every punchline, vary the camera, keep the main story in 2 to 3 places (plus the cutaway) so it is easy to follow.

Cast: the family members you use (with their names exactly as above; their looks are fixed, send any look) plus up to two extras, each {{"name": ..., "look": {{"kind": {kinds}, "hair": {hairs}, "hair_color": {hairc}, "skin": {skins},
"outfit": {colors}, "extras": [any of {extras}]}}}}. Make each character look clearly different.

Answer with JSON only:
{{"title": "...", "description": "one or two funny lines that end with a question to the viewer", "cta": "Tag a friend who ...",
"hashtags": ["#three", "#relevant", "#tags"], "cover": ["2 TO 3", "SHORT", "!WORDS"],
"cast": [...], "lines": [{{"text": "...", "place": "...", "light": "day", "chars": [...], "speaker": "narrator", "cam": "medium", "focus": null,
"pop": null, "icon": null, "sfx": "none", "twist": false}}]}}
(cover: the thumbnail text, 2 or 3 rows, a row starting with ! is shown in red.)"""


def _pick(v, allowed, default):
    v = str(v or "").strip().lower()
    return v if v in allowed else default


def check(raw: dict, max_words: int = 118) -> dict:
    """Force the answer into the vocabulary; raise if the story itself is unusable."""
    cast = []
    for c in raw.get("cast") or []:
        name = re.sub(r"[^A-Za-z' -]", "", str(c.get("name") or "")).strip()[:16]
        if not name or name.lower() in {x["name"].lower() for x in cast} or name.lower() == "narrator":
            continue
        lk = c.get("look") or {}
        fam = next((m for m in FAMILY if m["name"].lower() == name.lower()), None)
        if fam:                                           # the regular cast always looks the same
            lk = fam["look"]; name = fam["name"]
        cast.append({"name": name, "look": {"kind": _pick(lk.get("kind"), KINDS, "man"), "hair": _pick(lk.get("hair"), HAIRS, "short"),
                     "hair_color": _pick(lk.get("hair_color"), HAIRC, "brown"), "skin": _pick(lk.get("skin"), SKINS, "light"),
                     "outfit": _pick(lk.get("outfit"), COLORS, "blue"), "extras": [e for e in (lk.get("extras") or []) if e in EXTRAS][:3]}})
    cast = cast[:6]
    if len(cast) < 1:
        raise ValueError("no cast")
    names = {c["name"].lower(): c["name"] for c in cast}
    lines = []
    for b in raw.get("lines") or []:
        text = re.sub(r"\s+", " ", str(b.get("text") or "")).strip()
        if not text:
            continue
        chars, used = [], set()
        for ch in b.get("chars") or []:
            n = names.get(str(ch.get("name") or "").lower())
            slot = _pick(ch.get("slot"), SLOTS, None)
            if not n or n in [x["name"] for x in chars]:
                continue
            if slot in used or slot is None:
                slot = next(s for s in ["center", "left", "right"] if s not in used) if len(used) < 3 else None
            if slot is None:
                continue
            used.add(slot)
            chars.append({"name": n, "slot": slot, "expr": _pick(ch.get("expr"), EXPRS, "neutral"), "pose": _pick(ch.get("pose"), POSES, "hang")})
        sp = names.get(str(b.get("speaker") or "").lower(), "narrator")
        if sp != "narrator" and sp not in [x["name"] for x in chars] and not b.get("offscreen"):
            slot = next((s for s in ["center", "left", "right"] if s not in used), None)
            if slot:
                chars.append({"name": sp, "slot": slot, "expr": "grin", "pose": "hang"}); used.add(slot)
            else:
                sp = "narrator"
        cam = _pick(b.get("cam"), CAMS, "medium")
        focus = names.get(str(b.get("focus") or "").lower())
        if cam == "close" and focus not in [x["name"] for x in chars]:
            focus = sp if sp != "narrator" else (chars[0]["name"] if chars else None)
            if not focus:
                cam = "wide"
        pop = b.get("pop") if isinstance(b.get("pop"), dict) else None
        if pop:
            w = re.sub(r"[^a-z0-9']", "", str(pop.get("word") or "").lower())
            t = re.sub(r"[^A-Za-z0-9!?$%' .,-]", "", str(pop.get("text") or "")).strip().upper()[:14]
            words = [re.sub(r"[^a-z0-9']", "", x.lower()) for x in text.split()]
            pop = {"word": w, "text": t, "color": _pick(pop.get("color"), {"red", "yellow", "blue", "green", "pink", "white"}, "yellow")} if w in words and t else None
        icon = b.get("icon") if isinstance(b.get("icon"), dict) else None
        if icon:
            kind, near = _pick(icon.get("kind"), ICONS, None), names.get(str(icon.get("near") or "").lower())
            icon = {"kind": kind, "near": near} if kind and near in [x["name"] for x in chars] else None
        lines.append({"note": str(b.get("note") or "")[:80] or None, "offscreen": bool(b.get("offscreen")), "text": text, "place": _pick(b.get("place"), PLACES, "street"), "light": _pick(b.get("light"), {"day", "night"}, "day"),
                      "chars": chars, "speaker": sp, "cam": cam, "focus": focus, "pop": pop, "icon": icon,
                      "sfx": _pick(b.get("sfx"), SFX, "none"), "twist": bool(b.get("twist"))})
    words = sum(len(l["text"].split()) for l in lines)
    if not 8 <= len(lines) <= (20 if raw.get("dialogue") else 13) or not 55 <= words <= max_words:
        raise ValueError(f"{len(lines)} lines, {words} words")
    if not any(l["twist"] for l in lines):
        lines[-1]["twist"] = True
    title = re.sub(r"#\S+", "", str(raw.get("title") or "")).strip()[:90]
    if not title:
        raise ValueError("no title")
    tags = [t if t.startswith("#") else "#" + t for t in (re.sub(r"[^#A-Za-z0-9]", "", str(x)) for x in (raw.get("hashtags") or [])) if len(t) > 1][:3]
    cover = [re.sub(r"[^A-Za-z0-9!?$' -]", "", str(x)).upper()[:12] for x in (raw.get("cover") or [])][:3]
    return {"title": title, "description": str(raw.get("description") or "").strip()[:400],
            "cta": str(raw.get("cta") or "").strip()[:80] or None, "hashtags": tags, "cover": [c for c in cover if c.strip("!")] or None,
            "cast": cast, "lines": lines, "dialogue": bool(raw.get("dialogue"))}


def _words(t: str) -> set:
    stop = {"one", "day", "the", "a", "an", "my", "his", "her", "to", "of", "and", "in", "on", "for", "who", "whoever", "was", "is", "it", "at", "with", "what", "if", "i", "me", "us", "first"}
    return {w for w in re.findall(r"[a-z]+", t.lower()) if w not in stop and len(w) > 2}


def _repeat(plan: dict, done: list[str]) -> bool:
    """True when the new title or opening line shares most of its words with one already posted."""
    new = [_words(plan["title"]), _words(plan["lines"][0]["text"])]
    for u in done:
        old = [_words(u.split(": ", 1)[0][5:].rsplit("-", 1)[0].replace("-", " ")), _words(u.split(": ", 1)[-1])]
        for a in new:
            for b in old:
                if a and b and len(a & b) / min(len(a), len(b)) >= 0.5:
                    return True
    return False


STAGE = """Stage this finished comedy Short for our 3D cartoon. Do NOT change, add or remove any words: keep every line exactly as given,
in the same order, one staged entry per line ({n} lines).
The regular cast (use these exact names; their looks are fixed, send any look):
{family}
Any other named character in the script is a one-off extra: give them a look.

Script:
{lines}

Stage every line using ONLY these words:
- place: {places}
- light: day or night
- chars: up to 3 characters on screen, each {{"name": cast name, "slot": left|center|right, "expr": {exprs}, "pose": {poses}}}
- speaker: "narrator" or the name of the character speaking a quoted line (that character must be on screen)
- cam: wide, medium, close (a face reaction, set "focus" to that name), push
- pop: optional {{"word": a word from the line, "text": up to 2 short words shown big, "color": red|yellow|blue|green|pink|white}}
- icon: optional {{"kind": {icons}, "near": a character name}}
- sfx: {sfx}
- twist: true only on the line where the twist lands
A cutaway line ("This was worse than the time...", "Like the time...") goes to a different place from the lines around it.
Close-ups on the funniest reactions (at least 3), a pop word on every punchline, keep the main story in 2 or 3 places.
Extras' looks use: kind {kinds}, hair {hairs}, hair_color {hairc}, skin {skins}, outfit {colors}, extras [{extras}].

Answer with JSON only:
{{"cast": [{{"name": ..., "look": {{...}}}}], "lines": [{{"text": "...", "place": "...", "light": "day", "chars": [...], "speaker": "narrator",
"cam": "medium", "focus": null, "pop": null, "icon": null, "sfx": "none", "twist": false}}]}}"""


def _story(script: dict, plan: dict, model: str) -> dict:
    tw = script.get("twist_line")
    if tw is not None:
        for k, l in enumerate(plan["lines"]):
            l["twist"] = k == tw
    story = {"story_id": script["id"], "title": plan["title"], "description": plan["description"],
             "beats": [{"line": l["text"], "twist": l["twist"], "speaker": l["speaker"], "note": l.get("note")} for l in plan["lines"]],
             "dialogue": bool(plan.get("dialogue")), "three_d": "auto", "plan": plan, "pace": "brisk", "speed": script.get("speed", 1.1), "part": None,
             "cta": plan["cta"], "hashtags": plan["hashtags"],
             "tags": [t.strip("#") for t in plan["hashtags"]] + ["comedy", "dark comedy", "animation", "sitcom"]}
    twi = next(i for i, l in enumerate(plan["lines"]) if l["twist"])
    story["cover_line"], story["cover_offset"] = twi, 8
    if script.get("cover_text"):
        story["cover_text"] = script["cover_text"]
    log(f"Script '{script['title']}' staged by {model}: {len(plan['lines'])} lines in {len({l['place'] for l in plan['lines']})} places")
    return story


def stage_script(cfg: dict, script: dict) -> dict:
    """Stage one of Praveen's approved, finished scripts word for word (Gemini only does the staging)."""
    if script.get("plan", {}).get("silent"):                  # a silent physical comedy: hand-made beat by beat, no words to check
        plan = script["plan"]
        story = {"story_id": script["id"], "title": script["title"], "description": script["description"], "silent": True,
                 "beats": [{"line": "", "dur": l["dur"], "twist": bool(l.get("twist"))} for l in plan["lines"]],
                 "three_d": "auto", "plan": {**plan, "title": script["title"]}, "part": None, "cta": script["cta"], "hashtags": script["hashtags"],
                 "tags": [t.strip("#") for t in script["hashtags"]] + ["comedy", "silent comedy", "animation", "cartoon", "no words"]}
        tw = next((i for i, l in enumerate(plan["lines"]) if l.get("twist")), len(plan["lines"]) - 1)
        story["cover_line"], story["cover_offset"] = tw, int(script.get("cover_offset", 20))
        if script.get("cover_text"):
            story["cover_text"] = script["cover_text"]
        log(f"Silent comedy '{script['title']}': {len(plan['lines'])} beats, {sum(l['dur'] for l in plan['lines']):.1f}s")
        return story
    lines = [str(x).lstrip("*").strip() for x in script["lines"]]
    if script.get("plan"):                                     # staged by hand and checked frame by frame: use it as is
        raw = dict(script["plan"])
        if [l["text"] for l in raw["lines"]] != lines:
            raise ValueError(f"{script['id']}: saved plan does not match the approved lines")
        return _story(script, check(raw, 150), "hand staging")
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=env("GEMINI_API_KEY"), http_options=types.HttpOptions(timeout=240_000))
    prompt = STAGE.format(n=len(lines), lines="\n".join(f"{k}. {t}" for k, t in enumerate(lines, 1)),
                          family="\n".join(f"- {m['name']}: {m['about']}" for m in FAMILY),
                          places=", ".join(f"{k} ({v})" for k, v in PLACES.items()), exprs="|".join(EXPRS), poses="|".join(POSES),
                          icons="|".join(ICONS), sfx="|".join(SFX), kinds="|".join(KINDS), hairs="|".join(HAIRS),
                          hairc="|".join(HAIRC), skins="|".join(SKINS), colors="|".join(COLORS), extras=", ".join(EXTRAS))
    models = [m for m in pick_models(client, cfg.get("ai", {}).get("gemini_model", "auto")) + ["gemini-2.5-flash", "gemini-flash-latest"] if "lite" not in m]
    dead, last = set(), None
    for attempt in range(10):
        alive = [m for m in dict.fromkeys(models) if m not in dead]
        if not alive:
            break
        model = alive[attempt % len(alive)]
        try:
            resp = client.models.generate_content(model=model, contents=prompt,
                                                  config=types.GenerateContentConfig(response_mime_type="application/json", temperature=0.6))
            raw = json.loads(resp.text)
            got = raw.get("lines") or []
            if len(got) != len(lines):
                raise ValueError(f"staged {len(got)} lines, not {len(lines)}")
            for b, t in zip(got, lines):                       # the words stay exactly as Praveen approved them
                b["text"] = t
            raw.update({"title": script["title"], "description": script.get("description", ""), "cta": script.get("cta"),
                        "hashtags": script.get("hashtags") or [], "cover": script.get("cover_text")})
            return _story(script, check(raw, 150), model)
        except Exception as exc:
            last = exc
            msg = str(exc)
            if "404" in msg or "limit: 0" in msg or "PerDay" in msg:
                dead.add(model); continue
            log(f"Staging attempt {attempt + 1} ({model}) failed: {msg[:200]}")
            time.sleep(min(45, 8 * (attempt + 1)))
    raise RuntimeError(f"could not stage {script['id']}: {last}")


def _premise(n: int):
    """The next premise from horror/ideas/real_life_premises.json, in turn."""
    try:
        ps = json.loads((Path(__file__).resolve().parents[1] / "horror" / "ideas" / "real_life_premises.json").read_text())["premises"]
        return ps[n % len(ps)] if ps else None
    except Exception:
        return None


def write_auto(cfg: dict, used: list[str]) -> dict:
    """Write and stage today's comedy; returns a story ready for the 3D 'auto' set."""
    from google import genai
    from google.genai import types

    client = genai.Client(api_key=env("GEMINI_API_KEY"), http_options=types.HttpOptions(timeout=240_000))
    done = [u for u in used if u.startswith("auto-")][-60:]
    prompt = PROMPT.format(family="\n".join(f"- {m['name']}: {m['about']}" for m in FAMILY),used="\n".join("  - " + u.split(": ", 1)[0][5:].rsplit("-", 1)[0].replace("-", " ") + ": " + u.split(": ", 1)[-1][:90] for u in done) or "  none yet",
                           places=", ".join(f"{k} ({v})" for k, v in PLACES.items()), exprs="|".join(EXPRS), poses="|".join(POSES),
                           icons="|".join(ICONS), sfx="|".join(SFX), kinds="|".join(KINDS), hairs="|".join(HAIRS),
                           hairc="|".join(HAIRC), skins="|".join(SKINS), colors="|".join(COLORS), extras=", ".join(EXTRAS))
    seed = _premise(len(done))
    if seed:                                  # a real-life situation (Quora/Reddit-style threads), rewritten for the family
        prompt += ("\n\nTODAY'S PREMISE (a situation taken from real people's stories online; keep only the situation and write every "
                   "line fresh for our family, never copying anyone's words): " + seed["premise"])
        log(f"Premise: {seed['id']}")
    models = pick_models(client, cfg.get("ai", {}).get("gemini_model", "auto"))
    models = models + [m for m in ("gemini-2.5-flash", "gemini-flash-latest") if m not in models]
    models = [m for m in models if "lite" not in m]          # the lite models write weak jokes: if the big ones are busy, wait for the next hour
    dead, last = set(), None
    for attempt in range(12):
        alive = [m for m in models if m not in dead]
        if not alive:
            break
        model = alive[attempt % len(alive)]
        try:
            resp = client.models.generate_content(model=model, contents=prompt,
                                                  config=types.GenerateContentConfig(response_mime_type="application/json", temperature=1.1))
            plan = check(json.loads(resp.text))
            if _repeat(plan, done):
                raise ValueError(f"too close to an earlier Short: {plan['title']}")
            slug = re.sub(r"[^a-z0-9]+", "-", plan["title"].lower()).strip("-")[:36]
            story = {"story_id": f"auto-{slug}-{random.randint(100, 999)}", "title": plan["title"], "description": plan["description"],
                     "beats": [{"line": l["text"], "twist": l["twist"], "speaker": l["speaker"], "note": l.get("note")} for l in plan["lines"]],
                     "dialogue": bool(plan.get("dialogue")),
                     "three_d": "auto", "plan": plan, "pace": "brisk", "speed": 1.1, "part": None, "cta": plan["cta"], "hashtags": plan["hashtags"],
                     "tags": [t.strip("#") for t in plan["hashtags"]] + ["comedy", "dark humor", "animation", "twist"]}
            tw = next(i for i, l in enumerate(plan["lines"]) if l["twist"])
            story["cover_line"], story["cover_offset"] = tw, 8
            if plan["cover"]:
                story["cover_text"] = plan["cover"]
            log(f"Comedy written and staged by {model}: '{plan['title']}' ({len(plan['lines'])} lines, "
                f"{sum(len(l['text'].split()) for l in plan['lines'])} words, {len({l['place'] for l in plan['lines']})} places)")
            for k, l in enumerate(plan["lines"], 1):
                log(f"  {k}. [{l['place']}, {l['cam']}] {l['text']}")
            return story
        except Exception as exc:
            last = exc
            msg = str(exc)
            if "404" in msg or "limit: 0" in msg or "PerDay" in msg:
                dead.add(model); continue
            log(f"Comedy attempt {attempt + 1} ({model}) failed: {msg[:200]}")
            time.sleep(min(45, 8 * (attempt + 1)))
    raise RuntimeError(f"no comedy today: {last}")
