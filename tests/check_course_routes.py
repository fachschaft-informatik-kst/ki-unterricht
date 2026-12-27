"""Check teacher-scoped public URLs and backwards-compatible entrypoints."""
from pathlib import Path
import json
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from build_course_routes import add_path_depth
assert add_path_depth("../lab/") == "../../lab/"
assert add_path_depth("../../projekt/archive.js") == "../../../projekt/archive.js"
assert add_path_depth("https://example.org/a/../b") == "https://example.org/a/../b"

ROOT = Path(__file__).resolve().parents[1]
dist = ROOT / "dist"
manifest = json.loads((ROOT / "shared/course-sites.json").read_text(encoding="utf-8"))
assert len(manifest["courses"]) >= 4
assert len({c["id"] for c in manifest["courses"]}) == 4
assert len({(c["teacher"], c["grade"]) for c in manifest["courses"]}) == 4
expected = {"bok/1-klasse", "bok/4-klasse", "irn/1-klasse", "irn/4-klasse"}
assert expected <= {row["slug"] for row in manifest["courses"]}
overview = (dist / "kurse.html").read_text(encoding="utf-8")
for slug in {row["slug"] for row in manifest["courses"]}:
    assert (dist / slug / "index.html").is_file(), slug
    assert not (dist / slug / "admin").exists(), "Admin editor must not be copied into public course: "+slug
    assert f'href="{slug}/"' in overview
for slug, legacy in [("bok/1-klasse", "basis"), ("bok/4-klasse", "projekt")]:
    generated = (dist / slug / "index.html").read_text(encoding="utf-8")
    assert "BOK" in generated and f"{slug.split('/')[1][0]}. Klasse" in generated
    assert "data-course-theme" in generated
    assert not (dist / legacy / "index.html").exists(), "Old public course entrypoint remains"
    assert 'href="../../kurse.html"' in generated
    assert (dist / slug / "grafiken/kst_logo.png").is_file()
    assert not (dist / slug / "kurs.json").exists(), "The complete AVIVA JSON must not be public"
    assert not (dist / slug / "unterrichtsplan.html").exists()
    assert not (dist / slug / "materialien.html").exists()
    assert not (dist / slug / "musterloesungen").exists()
    assert "kst-ki-admin.kevin-bohn.workers.dev/teacher/" in generated
    assert 'href="https://kst-ki-admin.kevin-bohn.workers.dev/"' in generated, "Editor footer must link to authenticated Worker"
    assert not re.search(r'href="(?:admin/|\.\./projekt/admin/)"', generated), "Broken relative footer link"
    assert not re.search(r'(?<!\\.)href="../kurse.html"', generated)
assert 'from \'../../projekt/archive.js\'' in (dist / "bok/1-klasse/persistence.js").read_text(encoding="utf-8")
assert "'../../lab/index.html?path='" in (dist / "bok/4-klasse/portal.js").read_text(encoding="utf-8")
assert (dist / "lab/index.html").is_file(), "Shared notebook runtime must remain available"
assert (dist / "projekt/admin/index.html").is_file(), "Existing Cloudflare Worker editor must remain available"
for slug in ("irn/1-klasse", "irn/4-klasse"):
    page = (dist / slug / "index.html").read_text(encoding="utf-8")
    assert "in Vorbereitung" not in page
    assert "data-course-theme" in page
    # Both IRN courses consist of theory pages only (no AVIVA plans, no notebooks on the page).
    assert '<details class="lesson-plan"' not in page
    assert 'data-notebook=' not in page
    for private in ("unterrichtsplan.html", "materialien.html", "kurs.json",
                    "musterloesungen/index.html"):
        assert not (dist / slug / private).exists(), "Public teacher-only file: "+slug+"/"+private
    # IRN-Kurse haben keinen Lehrpersonenbereich: keine Links darauf, Editor-Link bleibt.
    assert "kst-ki-admin.kevin-bohn.workers.dev/teacher/" not in page
    assert "Materialkoffer" not in page and "Ablauftabellen (AVIVA)" not in page
    assert 'href="https://kst-ki-admin.kevin-bohn.workers.dev/"' in page
    if slug.endswith("/4-klasse"):
        progress=(dist/slug/"progress.js").read_text(encoding="utf-8")
        assert "kst-ki-irn-4-klasse-progress-v1" in progress
        assert "kst-ki-projekt-2026-v1" not in progress
        portal=(dist/slug/"portal.js").read_text(encoding="utf-8")
        assert "course:'irn/4-klasse'" in portal
        assert "raw.course!=='irn/4-klasse'" in portal
        assert "'ki-irn-4-klasse-seitenstand-v1'" in portal
    else:
        persistence=(dist/slug/"persistence.js").read_text(encoding="utf-8")
        assert "kst-ki-irn-1-klasse-notebooks-v1" in persistence
        assert "kst-ki-basis-notebooks-v1" not in persistence
assert 'url=kurse.html' in (dist / "index.html").read_text(encoding="utf-8")
print("PASS four teacher/grade URLs without obsolete legacy indexes")

for course in manifest["courses"]:
    slug = course["slug"]
    page = (dist / slug / "index.html").read_text(encoding="utf-8")
    tab_title = re.search(r"<title>([^<]*)</title>", page)
    assert tab_title and tab_title.group(1) == f'{course["name"]} · {course["teacher"]} · {course["grade"]}. Klasse', slug
    assert course["theme"]["accent"] in page, slug
    assert f'style="--course-accent:{course["theme"]["accent"]}"' in overview, slug
    assert course["name"] in page or course["status"] == "published"
    assert f'href="{slug}/"' in overview
assert "COURSE_GROUPS_START" in overview

for root in ("basis", "projekt", "bok/1-klasse", "bok/4-klasse"):
    folder = dist / root
    for path in ("unterrichtsplan.html", "materialien.html", "KI_Planung.md",
                 "musterloesungen/index.html", "kurs.json", "materialien/downloads/Arbeitsblatt_Perzeptron_Lsg.md",
                 "materialien/downloads/KI_Bewertungsraster.md"):
        assert not (folder / path).exists(), f"Public teacher-only file: {root}/{path}"

# IRN pages end with the AI notice; other courses, overview and editor do not.
from ki_hinweis import TEXT as KI_HINWEIS
irn_pages, other_pages = [], [dist / "kurse.html", *sorted((dist / "projekt").rglob("*.html"))]
for course in manifest["courses"]:
    (irn_pages if course["teacher"] == "IRN" else other_pages).extend(sorted((dist / course["slug"]).rglob("*.html")))
assert len(irn_pages) >= 4
for page in irn_pages:
    html = page.read_text(encoding="utf-8")
    if page.parent.name == "trigramm":
        # Eigenständiges Trigramm-Werkzeug: Der eigene Footer nennt die KI-Erstellung.
        assert "mit Hilfe von KI erstellter Nachbau" in html, page
        continue
    assert html.count(KI_HINWEIS) == 1, f"KI-Hinweis fehlt oder doppelt: {page}"
    tail = html[html.index(KI_HINWEIS):].lower()
    assert "</body>" in tail and "<main" not in tail and "<footer" not in tail, f"KI-Hinweis nicht ganz unten: {page}"
for page in other_pages:
    assert KI_HINWEIS not in page.read_text(encoding="utf-8"), f"KI-Hinweis nur für IRN: {page}"
assert KI_HINWEIS not in (ROOT / "shared/portal/admin/index.html").read_text(encoding="utf-8")
worker = (ROOT / "admin-worker/src/teacher.mjs").read_text(encoding="utf-8")
# IRN-Kurse haben keinen Lehrpersonenbereich mehr, daher auch keinen Hinweis im Worker.
assert KI_HINWEIS not in worker
print(f"PASS KI-Hinweis am Seitenende auf {len(irn_pages)} IRN-Seiten, nicht auf {len(other_pages)} anderen")

# IRN: all chapters (Unterkapitel) start collapsed.
for course in manifest["courses"]:
    if course["teacher"] != "IRN":
        continue
    page = (dist / course["slug"] / "index.html").read_text(encoding="utf-8")
    chapters = re.findall(r'<details class="kapitel"[^>]*>', page)
    assert chapters and not any(re.search(r"\sopen[\s>]", tag) for tag in chapters), course["slug"]
    assert "<body data-collapse-chapters" in page, course["slug"]
    assert "<style data-irn-nav>" in page, course["slug"]
for course in manifest["courses"]:
    if course["teacher"] != "IRN":
        page = (dist / course["slug"] / "index.html").read_text(encoding="utf-8")
        assert "data-collapse-chapters" not in page, course["slug"]
for script in ("shared/basis/basis.js", "shared/portal/progress.js"):
    assert "hasAttribute('data-collapse-chapters')" in (ROOT / script).read_text(encoding="utf-8"), script
print("PASS IRN-Unterkapitel standardmässig eingeklappt")

# IRN: standalone ELIZA chat, opened as a pop-up from the Eliza milestone.
for course in manifest["courses"]:
    chat = dist / course["slug"] / "eliza/index.html"
    if course["teacher"] != "IRN":
        assert not chat.exists(), course["slug"]
        continue
    html = chat.read_text(encoding="utf-8")
    assert "function Eliza(" in html and "data-course-theme" not in html, course["slug"]
    page = (dist / course["slug"] / "index.html").read_text(encoding="utf-8")
    assert '<a href="eliza/" target="_blank" data-popup-window="eliza">' in page, course["slug"]
assert "a[data-popup-window]" in (ROOT / "shared/portal/glossar.js").read_text(encoding="utf-8")
print("PASS IRN-ELIZA-Chat als eigenständige Seite mit Pop-up-Link")

# IRN 4: standalone trigram language model (worksheet 03), opened as a pop-up from «Sprachmodelle».
for course in manifest["courses"]:
    tool = dist / course["slug"] / "trigramm/index.html"
    if course["slug"] != "irn/4-klasse":
        assert not tool.exists(), course["slug"]
        continue
    html = tool.read_text(encoding="utf-8")
    assert "function baueModell(" in html and "data-course-theme" not in html
    page = (dist / course["slug"] / "index.html").read_text(encoding="utf-8")
    assert '<a href="trigramm/" target="_blank" data-popup-window="trigramm"' in page
print("PASS IRN-4-Trigramm-Sprachmodell als eigenständige Seite mit Pop-up-Link")
