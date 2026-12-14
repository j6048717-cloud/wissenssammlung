#!/usr/bin/env python3
"""Baut wissen/_index.json aus den Artikeln. Wird nach jedem Lauf ausgefuehrt."""
import glob, json, os, re
import yaml

WURZEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WISSEN = os.path.join(WURZEL, "wissen")


def frontmatter(text):
    if not text.startswith("---"):
        return {}, text
    teile = text.split("---", 2)
    if len(teile) < 3:
        return {}, text
    try:
        daten = yaml.safe_load(teile[1]) or {}
    except Exception:
        daten = {}
    return daten, teile[2]


def nur_text(md):
    t = md
    t = re.sub(r"```.*?```", " ", t, flags=re.S)
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", t)
    t = re.sub(r"\[\[([^\]|]+)\|?([^\]]*)\]\]", lambda m: m.group(2) or m.group(1), t)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"^[#>\-\*\s]+", " ", t, flags=re.M)
    t = re.sub(r"[*_`]", "", t)
    t = re.sub(r"\s+", " ", t)
    return t.strip()


def main():
    eintraege = []
    for pfad in sorted(glob.glob(os.path.join(WISSEN, "*.md"))):
        name = os.path.basename(pfad)
        if name.startswith("_"):
            continue
        with open(pfad, encoding="utf-8") as f:
            roh = f.read()
        fm, body = frontmatter(roh)
        slug = fm.get("slug") or name[:-3]
        eintraege.append({
            "slug": slug,
            "titel": fm.get("titel", slug),
            "bereich": fm.get("bereich", ""),
            "unterbereich": fm.get("unterbereich", ""),
            "tags": fm.get("tags") or [],
            "status": fm.get("status", ""),
            "kurzfassung": fm.get("kurzfassung", ""),
            "zuletzt_geprueft": str(fm.get("zuletzt_geprueft", "")),
            "pfad": "wissen/" + name,
            "text": nur_text(body),
        })
    eintraege.sort(key=lambda e: e["titel"].lower())
    ziel = os.path.join(WISSEN, "_index.json")
    with open(ziel, "w", encoding="utf-8") as f:
        json.dump({"artikel": eintraege, "anzahl": len(eintraege)}, f,
                  ensure_ascii=False, separators=(",", ":"))
    print(f"{len(eintraege)} Artikel in _index.json")


if __name__ == "__main__":
    main()
