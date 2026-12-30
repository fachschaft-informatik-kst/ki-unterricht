"""Generate importable teacher solution JSON from the current course and field solutions.

Text inputs and textareas only. Archive-only fields and selection/checkbox
controls are not required; no student files or notebooks are included.
The authored Markdown solutions remain the source of truth.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
COURSES = tuple(f"{owner}/{grade}-klasse" for owner in ("bok", "_vorlagen") for grade in (1, 4))
FILENAME = "musterloesungen.json"
HINT = "Musterlösungen für Lehrpersonen. Die als Referenzlauf bezeichneten Werte stammen aus dem Commons-Lauf vom 13.12.2026 bzw. dem bezeichneten lokalen Nachlauf. Andere Beispielwerte sind illustrativ. Eigene Ergebnisse verwenden. Die Datei enthält Textfelder; Import ersetzt den bisherigen Antwortstand. Nur in einem separaten Browserprofil verwenden. Modellwahl einmal im Notebook begründen; die Beispiele im Journal zeigen Deutungen."
HINT_GRADE_4 = " Neue Parametererkundung und Stabilitätsvergleich anhand der eigenen Ausgaben beantworten."
SHORT = {
    "lr_005": "18 (Beispiel)",
    "lr_02": "7 (Beispiel)",
    "lr_05": "4 (Beispiel)",
    "lr_10": "4 (Beispiel)",
    "iris_richtig": "27 von 30 (Beispiel)",
    "video_zeit": "Zeitmarke aus dem Film (mm:ss)",
    "zif_2": "55 % (Beispiel)",
    "zif_4": "69 % (Beispiel)",
    "zif_8": "77 % (Beispiel)",
    "zif_16": "88 % (Beispiel)",
    "zif_32": "91 % (Beispiel)"
}
ROW = re.compile(r"^\|\s*\x60([^\x60]+)\x60\s*\|\s*(.*?)\s*\|\s*$", re.M)


def solution_rows(markdown: str) -> dict[str, str]:
    result = {}
    for key, answer in ROW.findall(markdown):
        result.setdefault(key, answer.replace("**", "").replace("\x60", "").replace(r"\|", "|"))
    return result


def course_markup(course: str) -> tuple[int, str]:
    from build_basis import assemble as basis
    from build_portal import assemble as portal

    base = ROOT / "kurse" / course / "kursseiten"
    manifest = str((base / "manifest.json").relative_to(ROOT))
    grade = int(course.split("/")[-1].split("-")[0])
    if grade == 1:
        page, _ = basis(manifest, base / "glossar.json")
    else:
        page = portal(base, manifest, base / "glossar.json")
    return grade, page


def text_fields(grade: int, markup: str) -> tuple[dict, dict]:
    answers, journal = {}, {}
    for field in BeautifulSoup(markup, "html.parser").select("textarea, input"):
        if field.name == "input" and field.get("type", "text") not in ("text", "number", "search", "email", "url", "tel"):
            continue
        if field.has_attr("hidden") or field.find_parent(attrs={"hidden": True}) or field.find_parent(attrs={"data-archived": "true"}):
            continue
        if grade == 1:
            key = field.get("data-basis-answer")
            target = answers
        else:
            key = field.get("data-journal") or field.get("data-answer")
            target = journal if field.has_attr("data-journal") else answers
        if key:
            target.setdefault(key, field)
    return answers, journal


def payload(course: str) -> tuple[dict, list[str]]:
    grade, page = course_markup(course)
    rows = solution_rows((ROOT / "kurse" / course / "lehrperson/musterloesungen-felder.md").read_text(encoding="utf-8"))
    answer_fields, journal_fields = text_fields(grade, page)
    missing = []

    def values(fields):
        result = {}
        for key, field in sorted(fields.items()):
            answer = SHORT.get(key, rows.get(key))
            if not answer:
                missing.append(key)
                continue
            limit = field.get("maxlength")
            if limit and len(answer) > int(limit):
                missing.append(key + " (zu lang)")
                continue
            result[key] = answer
        return result

    owner = course.split("/")[0]
    # Templates are directly importable into the corresponding BOK course.
    slug = f"bok/{grade}-klasse" if owner == "_vorlagen" else course
    if grade == 1:
        schema = "kst-ki-basis-v1" if slug.startswith("bok/") else "kst-ki-" + slug.replace("/", "-") + "-v1"
        data = {"schema": schema, "answers": values(answer_fields), "_hinweis": HINT}
    else:
        schema = "ki-kursantworten-v1" if slug.startswith("bok/") else "ki-" + slug.replace("/", "-") + "-antworten-v1"
        data = {"schema": schema, "course": slug, "journal": values(journal_fields),
                "answers": values(answer_fields), "progress": None, "_hinweis": HINT + HINT_GRADE_4}
    return data, missing


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--course", default="alle")
    parser.add_argument("--check", action="store_true", help="Check coverage and import format without writing")
    args = parser.parse_args()
    for course in COURSES if args.course == "alle" else (args.course,):
        if course not in COURSES:
            parser.error("Derzeit BOK und Vorlagen (1./4. Klasse).")
        data, missing = payload(course)
        path = ROOT / "kurse" / course / "lehrperson/dokumente" / FILENAME
        if missing:
            print(f"WARNUNG {course}: fehlende oder zu lange Musterlösungen: {', '.join(missing)}", file=sys.stderr)
        if args.check:
            existing = json.loads(path.read_text(encoding="utf-8"))
            assert existing["schema"] == data["schema"], course
            if "journal" in data:
                assert existing["course"] == data["course"], course
            for key in ("answers", "journal"):
                expected = data.get(key, {})
                actual = existing.get(key, {})
                absent = set(expected) - set(actual)
                changed = [field for field in expected.keys() & actual.keys() if expected[field] != actual[field]]
                if absent or changed:
                    print(f"WARNUNG {course}: JSON aktualisieren ({key}: fehlt={sorted(absent)}, geändert={sorted(changed)})", file=sys.stderr)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{course}: {len(data['answers']) + len(data.get('journal', {}))} Textfelder; {len(missing)} offene Lösungen.")


if __name__ == "__main__":
    main()
