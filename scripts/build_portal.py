"""Assemble the course page from content fragments without changing existing HTML."""
from __future__ import annotations

import html
import json
from pathlib import Path
import re
import shutil

from markdown_it import MarkdownIt
import yaml
from course_model import load_course, output
from glossary import render_glossary

ROOT = Path(__file__).resolve().parents[1]
PAGES = ROOT / "kurse/bok/4-klasse/kursseiten"
PORTAL = ROOT / "shared/portal"
MARKDOWN = MarkdownIt("commonmark", {"html": True}).enable("table")


def render_fragment(source: str, filename: Path) -> str:
    """Render new Markdown while preserving old HTML and form keys byte-for-byte."""
    if source.startswith("---\n"):
        match = re.match(r"\A---\r?\n(.*?)\r?\n---\r?\n", source, re.S)
        if not match:
            raise ValueError(f"Invalid YAML header in {filename}")
        meta = yaml.safe_load(match.group(1))
        if not isinstance(meta, dict) or meta.get("type") != "chapter":
            raise ValueError(f"Chapter metadata requires type: chapter in {filename}")
        chapter_id = str(meta.get("id", ""))
        if not re.fullmatch(r"[a-z][a-z0-9-]*", chapter_id):
            raise ValueError(f"Invalid chapter ID in {filename}: {chapter_id!r}")
        number, title, short = (str(meta.get(key, "")) for key in ("nummer", "titel", "kurz"))
        if not (number and title and short):
            raise ValueError(f"Chapter needs nummer, titel and kurz in {filename}")
        archived = meta.get("archiviert") is True
        status = " open" if meta.get("open", True) and not archived else ""
        if archived:
            status += ' data-archived="true" hidden style="display:none"'
        body = MARKDOWN.render(source[match.end():])
        return (
            f'<details class="kapitel" id="{html.escape(chapter_id)}" '
            f'data-kurz="{html.escape(short)}"{status}>'
            f'<summary><span class="kapitel-nr">{html.escape(number)}</span>'
            f'<h2 class="kapitel-titel">{html.escape(title)}</h2></summary>'
            f'<div class="kapitel-body">{body}</div></details>'
        )

    pattern = r"<!-- MD:START -->\r?\n(.*?)\r?\n<!-- MD:END -->"
    return re.sub(pattern, lambda m: MARKDOWN.render(m.group(1)), source, flags=re.S)


from worksheet_alignment import align_course_section


def assemble(pages: Path | None = None, manifest_path: str = "kurse/bok/4-klasse/kursseiten/manifest.json", glossary_path: Path | None = None) -> str:
    pages = PAGES if pages is None else pages
    manifest = json.loads((pages / "manifest.json").read_text(encoding="utf-8"))
    sections = manifest["sections"]
    # IRN (navLabelsPlain): Kapitelnummern ohne führende Null (1, 2, 3); andere Kurse behalten 01, 02, …
    num = (lambda n: str(n)) if manifest.get("navLabelsPlain") else (lambda n: f"{n:02d}")
    course = load_course(ROOT, manifest_path)
    grouped = {s["id"]: [l for l in course["lessons"] if l["view"] == s["id"]] for s in sections}
    def nav_order(section):
        if section.get("lessonWithoutPlan"):
            return section["lessonWithoutPlan"]["number"]
        return grouped[section["id"]][0]["number"] if grouped[section["id"]] else (1000 + section["navigation"]["order"] if section["navigation"]["order"] >= 9 else -100 + section["navigation"]["order"])

    overview = []
    for section in sorted((s for s in sections if s.get("teaching") or s.get("lessonWithoutPlan")), key=nav_order):
        lessons = grouped[section["id"]]
        if not lessons:
            # Doppellektion ohne Unterrichtsplan (Theorieseite): Karte mit ihrer fest reservierten Nummer.
            meta = section.get("overview", {})
            tag = f'{section["lessonWithoutPlan"]["number"]}. Doppellektion'
            overview.append(f'<a class="course-card" href="#{section["id"]}"><span class="tag">{html.escape(tag)}</span>'
                            f'<h3>{html.escape(meta.get("title", section["navigation"]["title"]))}</h3><p>{html.escape(meta.get("summary", ""))}</p>'
                            f'<span aria-hidden="true" class="course-arrow">↗</span></a>')
            continue
        first, last = lessons[0]["number"], lessons[-1]["number"]
        number = f"{first}.–{last}." if first != last else f"{first}."
        meta = section.get("overview", {})
        title = meta.get("title", section["navigation"]["title"])
        summary = meta.get("summary", lessons[0]["goal"])
        overview.append(f'<a class="course-card" href="#{section["id"]}"><span class="tag">{number} Doppellektion</span>'
                        f'<h3>{html.escape(html.unescape(title))}</h3><p>{html.escape(summary)}</p><span aria-hidden="true" class="course-arrow">↗</span></a>')
    page = (PORTAL / "index.template.html").read_text(encoding="utf-8")
    if manifest.get("chapterControls"):
        # Kurs-Option: Knopf «Alle Teile einklappen» und erneuter Klick auf die aktive Doppellektion klappt ein.
        if page.count("<body>") != 1:
            raise ValueError("Expected exactly one <body>")
        page = page.replace("<body>", "<body data-chapter-controls>", 1)
    rendered = []
    for section in sections:
        view = section["id"]
        folder = pages / view
        files = sorted(folder.glob("[0-9][0-9][0-9]-*.md"))
        if not files:
            raise ValueError(f"No content files in {folder}")
        parts = [render_fragment(path.read_text(encoding="utf-8"), path) for path in files]
        content = "".join(parts)
        content = content.replace("<!-- GLOSSARY -->", render_glossary("vertieft", source=glossary_path))
        content = content.replace("<!-- OVERVIEW -->", '<div class="course-grid">' + "".join(overview) + "</div>")
        lessons = [l for l in course["lessons"] if l["view"] == view]
        if lessons and f"<!-- LESSONS:{view} -->" not in content:
            content = f'<!-- LESSONS:{view} --><!-- /LESSONS:{view} -->' + content
        content = align_course_section(content, pages.parent, view)
        attrs = f'class="{html.escape(section["class"])}" id="{view}"'
        if section.get("navParent"):
            attrs += f' data-nav="{html.escape(section["navParent"])}"'
        if section.get("pages"):
            attrs += f' data-pages="{html.escape(section["pages"])}"'
        if section.get("navChild"):
            child = section["navChild"]
            attrs += f' data-nav-label="{html.escape(child["label"])}" data-nav-title="{html.escape(child["title"])}"'
        rendered.append(f"<section {attrs}>{content}</section>")
    navigation = []
    for section in sorted((s for s in sections if "navigation" in s), key=nav_order):
        nav = section["navigation"]
        label = nav["label"]
        if section.get("lessonWithoutPlan"):
            label = num(section["lessonWithoutPlan"]["number"])
        elif grouped[section["id"]]:
            nums = [l["number"] for l in grouped[section["id"]]]
            label = num(nums[0]) if len(nums) == 1 else f"{num(nums[0])}–{num(nums[-1])}"
        navigation.append(f'<a href="#{section["id"]}"><span>{html.escape(label)}</span>{html.escape(nav["title"])}</a>')
    for marker, content in [("<!-- COURSE -->", "".join(rendered)), ("<!-- NAVIGATION -->", "".join(navigation))]:
        if page.count(marker) != 1:
            raise ValueError(f"Expected exactly one marker: {marker}")
        page = page.replace(marker, content)
    # Kurse ohne Journal- oder Projektbereich (z. B. reine Theorieseiten) zeigen
    # in der Seitenleiste keine Links ins Leere und laden keine Projektsteuerung.
    ids = {s["id"] for s in sections}
    for target in ("journal", "sicherung"):
        if target not in ids:
            page = re.sub(rf'<a href="#{target}">[^<]*</a>', "", page, count=1)
    if "journal" not in ids:
        # portal.js steuert nur Journal, Projekt-Notebooks und Abgabe.
        page = page.replace('<script src="portal.js" type="module"></script>', "", 1)
    return page


def build() -> None:
    target = output(ROOT)
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)
    generated = {"index.html", "unterrichtsplan.html", "materialien.html", "musterloesungen", "materialien"}
    def ignore(folder, names):
        return [name for name in names if name.endswith(".template.html") or name == "README.md"
                or (Path(folder) == PORTAL and name in generated)]
    shutil.copytree(PORTAL, target, dirs_exist_ok=True, ignore=ignore)
    shutil.copytree(ROOT / "kurse/bok/4-klasse/assets", target, dirs_exist_ok=True)
    for path in (ROOT / "shared").glob("*"):
        if path.is_file():
            shutil.copyfile(path, target / "admin" / path.name)
    shutil.copyfile(ROOT / "kurse/bok/4-klasse/experimente/registry.json", target / "experiments.json")
    (target / "index.html").write_text(assemble(glossary_path=(ROOT / "kurse/bok/4-klasse/kursseiten/glossar.json" if (ROOT / "kurse/bok/4-klasse/kursseiten/glossar.json").is_file() else None)), encoding="utf-8")
    (target / "kurs.json").write_text(json.dumps(load_course(ROOT, "kurse/bok/4-klasse/kursseiten/manifest.json"), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    from build_solutions import build as build_solutions
    build_solutions()
    print("Built course portal from editable content fragments")


if __name__ == "__main__":
    build()
