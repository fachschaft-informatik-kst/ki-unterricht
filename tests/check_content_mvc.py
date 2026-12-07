"""Test MVC separation: teaching content must already exist in the built HTML."""
import json
import sys
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from worksheet_alignment import redundant_key

soup = BeautifulSoup((ROOT / "_build/site/projekt/index.html").read_text(), "html.parser")
js = (ROOT / "shared/portal/portal.js").read_text()
for forbidden in ("createElement('figure')", "createElement('article')",
                  "createElement('iframe')", "createElement('textarea')",
                  "setChapterTitle(", "embeddedLearningPath(",
                  "const learningExamples=", "const ruleTask=",
                  "const papageiMount=", "const turingMount=",
                  "const saveSection="):
    assert forbidden not in js, f"Authored content leaked into controller: {forbidden}"
for selector in ("#lernarten-wissen article.card", "#lernarten-lernend article.card",
                 "#lernarten-intro figure", "#sprache-2 iframe",
                 "#sprache-4 aside.turing-activity", "#sicherung .transfer-flow",
                 "#lernarten-5 .learning-example-links",
                 "#lernarten-6 .learning-example-links",
                 "#lernarten-7 .learning-example-links"):
    assert len(soup.select(selector)) == 1, selector
keys = [el["data-answer"] for el in soup.select("[data-answer]")]
assert len(keys) == len(set(keys)), "Duplicate answer keys"
assert "lernend_daten" in keys, "Independent reflection must remain"
pairs = json.loads(soup.select_one("#memory-pairs").get_text())
assert len(pairs) == 3 and all(len(pair) == 2 for pair in pairs)

# All persisted answer fields authored in lesson fragments must survive
# Markdown/HTML generation. A build may not silently drop a field.
import re
source_keys = set()
for fragment in (ROOT / "kurse/bok/4-klasse/kursseiten").glob("*/*.md"):
    if not re.match(r"^[0-9]{3}-", fragment.name):
        continue
    raw = fragment.read_text(encoding="utf-8")
    source_keys.update(re.findall(r'data-answer="([^"]+)"', raw))
# Intentional paper-first omissions are declared in worksheet_alignment.
# All other authored keys must survive the build.
expected_keys = {key for key in source_keys if not redundant_key(4, key)}
assert expected_keys <= set(keys), "Lost authored answer keys: " + ", ".join(sorted(expected_keys - set(keys)))
for key in ("hand_xor_max", "lernschritt_selbst", "pap_text_a", "memory-supervised"):
    assert key not in keys, f"Duplicate worksheet input: {key}"

print("PASS static lesson content, stable keys, Memory source data and MVC separation")
