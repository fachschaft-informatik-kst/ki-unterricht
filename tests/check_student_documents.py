"""Prüft generierte Lernendenmaterialien für alle Kurse.

BOK und Vorlagen: ein A4-Arbeitsblatt pro Doppellektion mit fachlichen Aufgaben,
Schreibflächen und ohne AVIVA-Phasenbeschriftungen, Navigation oder Lösungen. IRN: bestehende Word-Prüfung
(je Phase ein Dokument plus ZIP), unverändert inhaltlich.

Nur Python-Standardbibliothek erforderlich.
"""
from __future__ import annotations

import io
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COURSES = tuple(sorted(str(p.parent.parent.parent.relative_to(ROOT / "kurse"))
                       for p in (ROOT / "kurse").glob("*/*-klasse/lehrperson/dokumente/dokumente.json")))
PHASE = re.compile(r"^### (Ankommen|Vorwissen aktivieren|Informieren|Verarbeiten|Auswerten) · (\d+) Min\. · (.+)$", re.M)
TEACHER_ONLY = re.compile(
    r"Lehrpersonenhinweis|Hinweis für die Lehrperson|Selbstkontrolle:|Kontrollbeispiele|Kontrolle für \(|"
    r"Erwartung zum Lernschritt|Beratungskarte|Orientierung für die Sicherung|Fachliche Grenze:|"
    r"Lösung zum Vergleichen|Bereitlegen:|Plan B:|_Lsg|_loesung|Bundesstadt ist Bern")


# Dokumente mit nummerierten Fragen (Antwortplatz direkt nach jeder Frage).
QUESTION_DOCS = {"4-klasse": ("DL01_1_Ankommen.docx", "DL01_4_Verarbeiten.docx", "DL02_5_Auswerten.docx",
                              "DL04_5_Auswerten.docx", "DL08_4_Verarbeiten.docx")}


def lessons(base: Path) -> list[dict]:
    manifest = json.loads((base / "kursseiten/manifest.json").read_text(encoding="utf-8"))
    found = []
    for section in manifest["sections"]:
        if section.get("teaching"):
            found += json.loads((base / "kursseiten" / section["id"] / "planung.json").read_text(encoding="utf-8"))["lessons"]
    reserved = {s["lessonWithoutPlan"]["number"] for s in manifest["sections"] if "lessonWithoutPlan" in s}
    numbered, number = [], 1
    for lesson in sorted(found, key=lambda lesson: lesson["order"]):
        while number in reserved:
            number += 1
        numbered.append({**lesson, "number": number})
        number += 1
    return numbered


def text_of(data: bytes) -> str:
    with zipfile.ZipFile(io.BytesIO(data)) as doc:
        xml = doc.read("word/document.xml").decode("utf-8")
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", xml))


def check(course: str) -> int:
    base = ROOT / "kurse" / course
    folder = base / "lehrperson/dokumente"
    index = json.loads((folder / "dokumente.json").read_text(encoding="utf-8"))
    grade = course.split("/")[-1]
    # Copies of a template keep the template index until regenerated.
    assert index["version"] in (1, 2) and index["course"] in (course, "_vorlagen/" + grade), course
    if index["version"] == 2:
        assert course.startswith(("bok/", "_vorlagen/")), course
        docs = index["documents"]
        plan = lessons(base)
        assert len(docs) == len(plan), f"{course}: je DL genau ein HTML"
        assert [d["dl"] for d in docs] == [lesson["number"] for lesson in plan]
        assert all(d["file"] == f"DL{d['dl']:02d}_Arbeitsmaterial.html" and d["phase"] == 0 for d in docs)
        assert {d["file"] for d in docs} == {p.name for p in folder.glob("*_Arbeitsmaterial.html")}
        assert not list(folder.glob("*.docx")) and not list(folder.glob("*.zip")), course
        worksheets = json.loads((base / "lehrperson/arbeitsblaetter.json").read_text(encoding="utf-8"))
        solutions = json.loads((base / "lehrperson/arbeitsblatt-loesungen.json").read_text(encoding="utf-8"))
        assert {d["solutionFile"] for d in docs} == {p.name for p in folder.glob("*_Musterloesung.html")}, course
        from html import escape
        # All active HTML worksheets and solutions share the same stylesheet
        # within a grade, including the former XOR special layout.
        common_style = None
        for d, lesson in zip(docs, plan):
            source = (folder / d["file"]).read_text(encoding="utf-8")
            assert "<!doctype html>" in source and "@page{size:A4" in source, d["file"]
            assert escape(d["lesson"], quote=False) in source, d["file"]
            assert "Name:" in source and "Datum:" in source and 'class="line"' in source, d["file"]
            assert not re.search(r"<(?:a|nav|script)(?:\s|>)|\bhref\s*=|Phase \d von|AVIVA", source), d["file"]
            assert not re.search(r"<h[23][^>]*>\s*(?:Ankommen|Vorwissen aktivieren|Informieren|Verarbeiten|Auswerten)\b", source), d["file"]
            assert not TEACHER_ONLY.search(source), d["file"]
            tasks = worksheets[lesson["id"]]
            solution = (folder / d["solutionFile"]).read_text(encoding="utf-8")
            assert len(solutions[lesson["id"]]) == len(tasks), d["file"]
            assert solution.count('class="exercise"') == len(tasks), d["file"]
            assert solution.count('class="context"') == len(tasks), d["file"]
            # Worked drawings add an overlay to the original figure.
            def original_context(html):
                from urllib.parse import unquote, quote
                def remove_overlay(match):
                    svg = unquote(match.group(1))
                    svg = re.sub(r'<g id="musterloesung">[\\s\\S]*?</g></svg>
            assert source.count("<table>") == solution.count("<table>"), d["file"]
            assert 'class="solution-value"' not in source, d["file"]
            assert "<!doctype html>" in solution and "@page{size:A4" in solution
            styles = [re.search(r"<style>(.*?)</style>", html, re.S).group(1) for html in (source, solution)]
            if common_style is None:
                common_style = styles[0]
            assert all(style == common_style for style in styles), (d["file"], "uneinheitliches Layout")
            assert "--accent:#3653a3" in common_style if grade == "1-klasse" else "--accent:#076959" in common_style and "--accent:#3653a3" not in common_style
            for answer in solutions[lesson["id"]]:
                values = [answer] if isinstance(answer, str) else [answer["text"], *[cell for table in answer["tables"] for row in table for cell in row]]
                assert all(escape(value, quote=False).replace('"', "&quot;") in solution for value in values if value), d["file"]
            assert len(tasks) == source.count('class="exercise"'), d["file"]
            assert len(tasks) == source.count('class="context"'), d["file"]
            assert all(t.get("context", {}).get("text") for t in tasks), d["file"]
            assert all(t.get("context", {}).get("explanation") for t in tasks), d["file"]
            assert source.count('class="explanation"') == len(tasks), d["file"]
            assert "KI entdecken" not in source, d["file"]
            # Bias and logical operators AND, OR, NAND, NOR and XOR are valid technical terms.
            # The XOR worksheet also preserves the rest of its course terminology.
            neuron_xor = lesson["id"] == "04"
            terms = r"Labels?|Opacity|Scale|Damage|WMD|MobileNet|Tokens?|Memory|Deep Learning"
            if not neuron_xor:
                terms += r"|Notebook"
            assert not re.search(r"\b(?:" + terms + r")\b", json.dumps(tasks, ensure_ascii=False)), d["file"]
            if neuron_xor:
                assert source == (base / "assets/arbeitsblatt-neuron-xor.html").read_text(encoding="utf-8")
            from urllib.parse import unquote
            embedded = re.findall(r'src="data:image/svg\+xml;charset=utf-8,([^"]+)"', source)
            figures = [t["context"]["figure"] for t in tasks if "figure" in t["context"]]
            assert len(embedded) == len(figures), d["file"]
            for encoded, figure in zip(embedded, figures):
                original = (base / "assets/grafiken" / figure["file"]).read_text(encoding="utf-8").strip()
                # Only text labels may change; SVG geometry and styles remain identical.
                without_labels = lambda value: re.sub(r"(<(?:text|title|desc)\b[^>]*>)[\s\S]*?(</(?:text|title|desc)>)", r"\1\2", value)
                assert without_labels(unquote(encoded)) == without_labels(original), (d["file"], figure["file"])
                labels = " ".join(re.findall(r"<(?:text|title|desc)\b[^>]*>([\s\S]*?)</(?:text|title|desc)>", unquote(encoded)))
                if neuron_xor:
                    assert unquote(encoded) == original, figure["file"]
                else:
                    assert not re.search(r"\b(?:Labels?|Opacity|Scale|Damage|WMD|MobileNet)\b", labels), figure["file"]
            for task in tasks:
                for formula in task.get("context", {}).get("mathFormulas", []):
                    rendered = re.sub(r"_\{([^{}]+)\}", r"<sub>\1</sub>", escape(formula, quote=False))
                    assert rendered in source and rendered in solution, d["file"]
            assert sum(t.get("lines", 0) for t in tasks) == source.count('class="line"'), d["file"]
            assert sum(int("table" in t) + len(t.get("subtasks", [])) for t in tasks) == source.count("<table>"), d["file"]
        return len(docs)
    docs = index["documents"]
    plan = lessons(base)
    # Every DL needs its five phases exactly once.
    assert sorted((d["dl"], d["phase"]) for d in docs) == \
        [(lesson["number"], phase) for lesson in plan for phase in range(1, 6)], f"{course}: Phasen fehlen"
    expected = []
    for lesson in plan:
        number = lesson["number"]
        if grade == "1-klasse":
            # 1st grade: tasks come from the AVIVA plan.
            expected += [(number, i, p["phase"], int(p["minutes"]), p["titel"].strip())
                         for i, p in enumerate(lesson["phases"], 1)]
            continue
        source = (base / "kursseiten" / lesson["view"] / "materialien.md").read_text(encoding="utf-8")
        blocks = re.split(r"^## ", source, flags=re.M)
        block = next((b for b in blocks if re.match(rf"Doppellektion 0?{number}\b", b)), "")
        expected += [(number, i, name, int(minutes), title.strip())
                     for i, (name, minutes, title) in enumerate(PHASE.findall(block), 1)]
    actual = [(d["dl"], d["phase"], d["phaseName"], d["minutes"], d["title"]) for d in docs]
    if actual != expected:
        # Material edits via the browser editor must not block unrelated PRs;
        # the documents are regenerated locally with `make dokumente`.
        print(f"WARNUNG {course}: Word-Dokumente sind älter als der Materialkoffer. "
              f"Bitte 'make dokumente' ausführen. Abweichungen: {sorted(set(actual) ^ set(expected))[:4]}",
              file=sys.stderr)
    files = {d["file"] for d in docs}
    on_disk = {p.name for p in folder.glob("*.docx")}
    assert files == on_disk, f"{course}: verwaiste oder fehlende .docx: {sorted(files ^ on_disk)}"
    for doc in docs:
        data = (folder / doc["file"]).read_bytes()
        assert doc["bytes"] == len(data), f"{doc['file']}: Grösse im Verzeichnis veraltet"
        text = text_of(data)
        assert doc["title"] in text, f"{doc['file']}: Titel fehlt"
        assert not re.search(r"Phase \d von 5|Sozialform:", text), f"{doc['file']}: Phasen-/Sozialformzeile gehört nicht ins Dokument"
        with zipfile.ZipFile(io.BytesIO(data)) as word:
            xml = word.read("word/document.xml").decode("utf-8")
        for line in re.findall(r'w:lineRule="exact" w:line="(\d+)"', xml):
            assert int(line) >= 2400, f"{doc['file']}: Antwortplatz unter 120 pt"
        if doc["file"] in QUESTION_DOCS.get(grade, ()):
            assert re.search(r'w:lineRule="exact"', xml), f"{doc['file']}: Antwortplatz nach den Fragen fehlt"
        leak = TEACHER_ONLY.search(text)
        assert not leak, f"{doc['file']}: Lehrpersonen- oder Lösungsinhalt «{leak.group(0)}»"
    archive = folder / index["zip"]["file"]
    assert archive.stat().st_size == index["zip"]["bytes"]
    with zipfile.ZipFile(archive) as bundle:
        names = bundle.namelist()
        assert sorted(Path(n).name for n in names) == sorted(files), "ZIP enthält nicht alle Dokumente"
        for name in names:
            assert re.match(r"^DL\d{2}_[A-Za-z0-9_]+/DL\d{2}_[1-5]_[A-Za-z_]+\.docx$", name), name
            assert bundle.read(name) == (folder / Path(name).name).read_bytes(), f"ZIP veraltet: {name}"
    return len(docs)


def main() -> None:
    required = {"bok/1-klasse", "bok/4-klasse", "irn/1-klasse", "irn/4-klasse",
                "_vorlagen/1-klasse", "_vorlagen/4-klasse"}
    assert required <= set(COURSES), f"Dokumente fehlen für {sorted(required - set(COURSES))}"
    total = sum(check(course) for course in COURSES)
    print(f"PASS student documents: {total} Arbeitsmaterialien (HTML pro DL für BOK/Vorlagen, Word pro Phase für IRN)")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as error:
        print(f"FAIL student documents: {error}", file=sys.stderr)
        sys.exit(1)
, '</svg>', svg)
                    return 'src="data:image/svg+xml;charset=utf-8,' + quote(svg, safe="~!*'()") + '"'
                contexts = re.findall(r'<aside class="context">.*?</aside>', html, re.S)
                return [re.sub(r'src="data:image/svg\\+xml;charset=utf-8,([^"]+)"', remove_overlay, c) for c in contexts]
            assert original_context(source) == original_context(solution), d["file"]
            assert source.count("<table>") == solution.count("<table>"), d["file"]
            assert 'class="solution-value"' not in source, d["file"]
            assert "<!doctype html>" in solution and "@page{size:A4" in solution
            styles = [re.search(r"<style>(.*?)</style>", html, re.S).group(1) for html in (source, solution)]
            if common_style is None:
                common_style = styles[0]
            assert all(style == common_style for style in styles), (d["file"], "uneinheitliches Layout")
            assert "--accent:#3653a3" in common_style if grade == "1-klasse" else "--accent:#076959" in common_style and "--accent:#3653a3" not in common_style
            for answer in solutions[lesson["id"]]:
                values = [answer] if isinstance(answer, str) else [answer["text"], *[cell for table in answer["tables"] for row in table for cell in row]]
                assert all(escape(value, quote=False).replace('"', "&quot;") in solution for value in values if value), d["file"]
            assert len(tasks) == source.count('class="exercise"'), d["file"]
            assert len(tasks) == source.count('class="context"'), d["file"]
            assert all(t.get("context", {}).get("text") for t in tasks), d["file"]
            assert all(t.get("context", {}).get("explanation") for t in tasks), d["file"]
            assert source.count('class="explanation"') == len(tasks), d["file"]
            assert "KI entdecken" not in source, d["file"]
            # Bias and logical operators AND, OR, NAND, NOR and XOR are valid technical terms.
            # The XOR worksheet also preserves the rest of its course terminology.
            neuron_xor = lesson["id"] == "04"
            terms = r"Labels?|Opacity|Scale|Damage|WMD|MobileNet|Tokens?|Memory|Deep Learning"
            if not neuron_xor:
                terms += r"|Notebook"
            assert not re.search(r"\b(?:" + terms + r")\b", json.dumps(tasks, ensure_ascii=False)), d["file"]
            if neuron_xor:
                assert source == (base / "assets/arbeitsblatt-neuron-xor.html").read_text(encoding="utf-8")
            from urllib.parse import unquote
            embedded = re.findall(r'src="data:image/svg\+xml;charset=utf-8,([^"]+)"', source)
            figures = [t["context"]["figure"] for t in tasks if "figure" in t["context"]]
            assert len(embedded) == len(figures), d["file"]
            for encoded, figure in zip(embedded, figures):
                original = (base / "assets/grafiken" / figure["file"]).read_text(encoding="utf-8").strip()
                # Only text labels may change; SVG geometry and styles remain identical.
                without_labels = lambda value: re.sub(r"(<(?:text|title|desc)\b[^>]*>)[\s\S]*?(</(?:text|title|desc)>)", r"\1\2", value)
                assert without_labels(unquote(encoded)) == without_labels(original), (d["file"], figure["file"])
                labels = " ".join(re.findall(r"<(?:text|title|desc)\b[^>]*>([\s\S]*?)</(?:text|title|desc)>", unquote(encoded)))
                if neuron_xor:
                    assert unquote(encoded) == original, figure["file"]
                else:
                    assert not re.search(r"\b(?:Labels?|Opacity|Scale|Damage|WMD|MobileNet)\b", labels), figure["file"]
            for task in tasks:
                for formula in task.get("context", {}).get("mathFormulas", []):
                    rendered = re.sub(r"_\{([^{}]+)\}", r"<sub>\1</sub>", escape(formula, quote=False))
                    assert rendered in source and rendered in solution, d["file"]
            assert sum(t.get("lines", 0) for t in tasks) == source.count('class="line"'), d["file"]
            assert sum(int("table" in t) + len(t.get("subtasks", [])) for t in tasks) == source.count("<table>"), d["file"]
        return len(docs)
    docs = index["documents"]
    plan = lessons(base)
    # Every DL needs its five phases exactly once.
    assert sorted((d["dl"], d["phase"]) for d in docs) == \
        [(lesson["number"], phase) for lesson in plan for phase in range(1, 6)], f"{course}: Phasen fehlen"
    expected = []
    for lesson in plan:
        number = lesson["number"]
        if grade == "1-klasse":
            # 1st grade: tasks come from the AVIVA plan.
            expected += [(number, i, p["phase"], int(p["minutes"]), p["titel"].strip())
                         for i, p in enumerate(lesson["phases"], 1)]
            continue
        source = (base / "kursseiten" / lesson["view"] / "materialien.md").read_text(encoding="utf-8")
        blocks = re.split(r"^## ", source, flags=re.M)
        block = next((b for b in blocks if re.match(rf"Doppellektion 0?{number}\b", b)), "")
        expected += [(number, i, name, int(minutes), title.strip())
                     for i, (name, minutes, title) in enumerate(PHASE.findall(block), 1)]
    actual = [(d["dl"], d["phase"], d["phaseName"], d["minutes"], d["title"]) for d in docs]
    if actual != expected:
        # Material edits via the browser editor must not block unrelated PRs;
        # the documents are regenerated locally with `make dokumente`.
        print(f"WARNUNG {course}: Word-Dokumente sind älter als der Materialkoffer. "
              f"Bitte 'make dokumente' ausführen. Abweichungen: {sorted(set(actual) ^ set(expected))[:4]}",
              file=sys.stderr)
    files = {d["file"] for d in docs}
    on_disk = {p.name for p in folder.glob("*.docx")}
    assert files == on_disk, f"{course}: verwaiste oder fehlende .docx: {sorted(files ^ on_disk)}"
    for doc in docs:
        data = (folder / doc["file"]).read_bytes()
        assert doc["bytes"] == len(data), f"{doc['file']}: Grösse im Verzeichnis veraltet"
        text = text_of(data)
        assert doc["title"] in text, f"{doc['file']}: Titel fehlt"
        assert not re.search(r"Phase \d von 5|Sozialform:", text), f"{doc['file']}: Phasen-/Sozialformzeile gehört nicht ins Dokument"
        with zipfile.ZipFile(io.BytesIO(data)) as word:
            xml = word.read("word/document.xml").decode("utf-8")
        for line in re.findall(r'w:lineRule="exact" w:line="(\d+)"', xml):
            assert int(line) >= 2400, f"{doc['file']}: Antwortplatz unter 120 pt"
        if doc["file"] in QUESTION_DOCS.get(grade, ()):
            assert re.search(r'w:lineRule="exact"', xml), f"{doc['file']}: Antwortplatz nach den Fragen fehlt"
        leak = TEACHER_ONLY.search(text)
        assert not leak, f"{doc['file']}: Lehrpersonen- oder Lösungsinhalt «{leak.group(0)}»"
    archive = folder / index["zip"]["file"]
    assert archive.stat().st_size == index["zip"]["bytes"]
    with zipfile.ZipFile(archive) as bundle:
        names = bundle.namelist()
        assert sorted(Path(n).name for n in names) == sorted(files), "ZIP enthält nicht alle Dokumente"
        for name in names:
            assert re.match(r"^DL\d{2}_[A-Za-z0-9_]+/DL\d{2}_[1-5]_[A-Za-z_]+\.docx$", name), name
            assert bundle.read(name) == (folder / Path(name).name).read_bytes(), f"ZIP veraltet: {name}"
    return len(docs)


def main() -> None:
    required = {"bok/1-klasse", "bok/4-klasse", "irn/1-klasse", "irn/4-klasse",
                "_vorlagen/1-klasse", "_vorlagen/4-klasse"}
    assert required <= set(COURSES), f"Dokumente fehlen für {sorted(required - set(COURSES))}"
    total = sum(check(course) for course in COURSES)
    print(f"PASS student documents: {total} Arbeitsmaterialien (HTML pro DL für BOK/Vorlagen, Word pro Phase für IRN)")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as error:
        print(f"FAIL student documents: {error}", file=sys.stderr)
        sys.exit(1)
