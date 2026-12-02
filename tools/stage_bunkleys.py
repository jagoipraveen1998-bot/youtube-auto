"""Hand staging for the Bunkley comedy Shorts (Claude, 1 Dec 2026).

Every line of every queued script gets an exact plan: place, who stands where with which face and hands, who talks,
the camera, the pop word, an icon and a sound. The plan is saved into the script file ("plan"), so the pipeline renders
exactly what was checked here, with no Gemini staging at post time.

  python tools/stage_bunkleys.py            # write the plans into horror/script_queue/1*.json
  python tools/stage_bunkleys.py --board N  # also render the storyboard of script N (1-21) to /tmp/board_N

Line spec: "place[/night]; cam[:Focus]; Name@L|C|R=expr,pose; ...; say=Name; pop=word:TEXT:color; icon=kind@Name; sfx=x; twist"
"""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from autotube.auto3d import FAMILY, check  # noqa: E402

EXTRAS = {
    "Officer Mike": {"kind": "man", "hair": "short", "hair_color": "black", "skin": "brown", "outfit": "navy", "extras": ["cap", "moustache"]},
    "Lawyer": {"kind": "oldman", "hair": "bald", "hair_color": "grey", "skin": "pale", "outfit": "black", "extras": ["glasses", "bowtie"]},
    "Grim Reaper": {"kind": "man", "hair": "bald", "hair_color": "white", "skin": "pale", "outfit": "black", "extras": []},
    "Filmmaker": {"kind": "man", "hair": "short", "hair_color": "grey", "skin": "light", "outfit": "mustard", "extras": ["glasses", "beard"]},
    "Scientist": {"kind": "oldman", "hair": "short", "hair_color": "white", "skin": "tan", "outfit": "white", "extras": ["glasses"]},
    "Cashier": {"kind": "oldwoman", "hair": "bun", "hair_color": "grey", "skin": "brown", "outfit": "blue", "extras": ["glasses"]},
    "Waiter": {"kind": "man", "hair": "short", "hair_color": "black", "skin": "tan", "outfit": "black", "extras": ["bowtie"]},
    "Host": {"kind": "man", "hair": "short", "hair_color": "blonde", "skin": "tan", "outfit": "pink", "extras": ["tie"]},
    "Boss": {"kind": "man", "hair": "bald", "hair_color": "grey", "skin": "light", "outfit": "grey", "extras": ["tie", "stout"]},
    "Robot": {"kind": "man", "hair": "bald", "hair_color": "grey", "skin": "pale", "outfit": "grey", "extras": ["glasses"]},
    "Cousin Vince": {"kind": "man", "hair": "long", "hair_color": "black", "skin": "light", "outfit": "orange", "extras": ["glasses"]},
    "Ghost": {"kind": "oldman", "hair": "bald", "hair_color": "white", "skin": "pale", "outfit": "white", "extras": ["beard"]},
    "Priest": {"kind": "oldman", "hair": "short", "hair_color": "grey", "skin": "brown", "outfit": "black", "extras": ["glasses"]},
    "Doctor": {"kind": "woman", "hair": "bun", "hair_color": "black", "skin": "brown", "outfit": "white", "extras": ["glasses"]},
    "Fan": {"kind": "woman", "hair": "pigtails", "hair_color": "blonde", "skin": "light", "outfit": "pink", "extras": []},
}
SLOT = {"L": "left", "C": "center", "R": "right"}


def parse(text: str, spec: str) -> dict:
    parts = [p.strip() for p in spec.split(";") if p.strip()]
    place, _, light = parts[0].partition("/")
    line = {"text": text, "place": place, "light": "night" if light == "night" else "day", "chars": [], "speaker": "narrator",
            "cam": "medium", "focus": None, "pop": None, "icon": None, "sfx": "none", "twist": False}
    for p in parts[1:]:
        if p in ("wide", "medium", "push") or p.startswith("close"):
            line["cam"], _, f = p.partition(":"); line["focus"] = f or None
        elif "@" in p and "=" in p and not p.startswith(("icon", "pop", "say", "sfx")):
            who, _, rest = p.partition("@"); slot, _, fe = rest.partition("="); expr, _, pose = fe.partition(",")
            line["chars"].append({"name": who.strip(), "slot": SLOT[slot.strip()], "expr": expr.strip(), "pose": pose.strip() or "hang"})
        elif p.startswith("say="):
            line["speaker"] = p[4:].strip()
        elif p.startswith("pop="):
            w, t, c = p[4:].split(":"); line["pop"] = {"word": w, "text": t, "color": c}
        elif p.startswith("icon="):
            k, _, n = p[5:].partition("@"); line["icon"] = {"kind": k, "near": n}
        elif p.startswith("sfx="):
            line["sfx"] = p[4:]
        elif p == "twist":
            line["twist"] = True
        elif p == "off":                                       # the speaker is heard but not seen (e.g. inside a coffin)
            line["offscreen"] = True
        elif p.startswith("note="):                            # acting note for the voice actor
            line["note"] = p[5:].strip()
        else:
            raise ValueError(f"bad token {p!r} in {spec!r}")
    return line


def plan_for(script: dict, specs: list[str]) -> dict:
    lines = [str(t).lstrip("*").strip() for t in script["lines"]]
    assert len(lines) == len(specs), f"{script['id']}: {len(lines)} lines, {len(specs)} specs"
    staged = [parse(t, s) for t, s in zip(lines, specs)]
    names = {c["name"] for l in staged for c in l["chars"]} | {l["speaker"] for l in staged if l["speaker"] != "narrator"}
    fam = {m["name"]: m["look"] for m in FAMILY}
    cast = [{"name": n, "look": fam.get(n) or EXTRAS[n]} for n in sorted(names, key=lambda n: (n not in fam, n))]
    raw = {"title": script["title"], "description": script.get("description", ""), "cta": script.get("cta"),
           "hashtags": script.get("hashtags") or [], "cover": script.get("cover_text"), "cast": cast, "lines": staged, "dialogue": bool(script.get("dialogue"))}
    plan = check(raw, 150)
    for a, b in zip(staged, plan["lines"]):                    # nothing may be dropped by the checker
        assert [c["name"] for c in a["chars"]] == [c["name"] for c in b["chars"]], (script["id"], a["text"], a["chars"], b["chars"])
        assert a["speaker"] == b["speaker"], (script["id"], a["text"], a["speaker"], b["speaker"])
    return plan


from bunkley_specs import SPECS  # noqa: E402  (tools/bunkley_specs.py: one list of line specs per script)


def main():
    files = sorted((ROOT / "horror" / "script_queue").glob("1[0-9][0-9][0-9]_*.json"))
    board = int(sys.argv[sys.argv.index("--board") + 1]) if "--board" in sys.argv else None
    for k, f in enumerate(files, 1):
        script = json.loads(f.read_text(encoding="utf-8"))
        slug = script["id"].replace("bunkleys-", "")
        if slug not in SPECS:
            print(f"{k:2d} {slug}: no staging yet"); continue
        plan = plan_for(script, SPECS[slug])
        script["plan"] = plan
        f.write_text(json.dumps(script, indent=1, ensure_ascii=False), encoding="utf-8")
        print(f"{k:2d} {slug}: staged ({len(plan['lines'])} lines, {len({l['place'] for l in plan['lines']})} places)")
        if board == k:
            sb = ROOT / "horror3d" / "stories" / "auto" / "plan.js"
            keep = sb.read_text(encoding="utf-8")
            sb.write_text("export const PLAN = " + json.dumps(plan, ensure_ascii=False) + ";\n", encoding="utf-8")
            tmp = Path(f"/tmp/board_{k}.json"); tmp.write_text(json.dumps({"title": script["title"], "three_d": "auto", "lines": [l["text"] for l in plan["lines"]]}))
            try:
                subprocess.run([sys.executable, str(ROOT / "tools" / "storyboard.py"), str(tmp), f"/tmp/board_{k}"], check=True)
            finally:
                sb.write_text(keep, encoding="utf-8")


if __name__ == "__main__":
    sys.path.insert(0, str(Path(__file__).parent))
    main()
