"""Paper-first lesson guidance for BOK and its templates.

The existing fields remain in collapsed, explicitly alternative forms so stored
answers, imports, digital accessibility and self-directed work still function.
Only matched paper tasks are transformed; interactive checks and the project
journal are never touched. New/edited course fragments remain usable.
"""
from pathlib import Path
import re

FIELD = re.compile(r'\bdata-(?:basis-)?answer=["\x27]([^"\x27]+)["\x27]')
BLOCK = re.compile(r'<table\b[^>]*>.*?</table>|<label\b[^>]*>.*?</label>', re.S | re.I)

def align_course_section(content: str, course_root: Path, section: str) -> str:
    if course_root.parent.name not in {"bok", "_vorlagen"}:
        return content
    grade = 1 if course_root.name == "1-klasse" else 4
    # keys refer to the original controls, not translated display labels.
    # (worksheet DL, task number, key patterns).
    common = {
        "neuron": [
            (2, ["neuron_wozu", "sw_*", "sw2_*"]),
            (4, ["hand_and_*", "hand_or_*", "hand_nand_*"]),
            (5, ["neuron_gelernt", "lernschritt_selbst"]),
            (6, ["lr_*", "perzeptron"]),
        ],
        "netze": [
            (1, ["hand_xor_max"]),
            (2, ["xor_warum"]),
            (3, ["netze_zwischenschicht"]),
            (4, ["netz_schwimmbad_grenzen"]),
            (5, ["xornetz_*"]),
        ],
        "sprache": [
            (1 if grade == 1 else 2, ["pap_*"]),
            (2 if grade == 1 else 3, ["pst_*"]),
            (3 if grade == 1 else 4, ["sprache_netz"]),
            (4 if grade == 1 else 5, ["sprache_transkript"]),
            (5 if grade == 1 else 6, ["sprache_pruefen", "sprache"]),
        ],
    }
    from fnmatch import fnmatchcase
    if grade == 1:
        sections = {
            "basis-ki": (1, [(4, ["dl1_lernarten_kompakt"])]),
            "basis-neuron": (2, common["neuron"]),
            "basis-netze": (3, common["netze"]),
            "basis-sprache": (7, common["sprache"]),
            "basis-gesellschaft": (8, [(2, ["video_beispiel", "video_zeit"]), (3, ["video"])]),
        }
    else:
        sections = {
            "einstieg": (1, [(4, ["regeln_oder_daten"]), (5, ["gesetze"]), (6, ["begriffe"])]),
            "lernarten": (2, [(2, ["eva_erklaerung"]), (3, ["memory-*"]), (5, ["memory", "lernart_sicherung"])]),
            "perzeptron": (3, common["neuron"]),
            "netze": (4, common["netze"]),
            "sprache": (9, common["sprache"] + [(3, ["soe_*"])]),
            "gesellschaft": (10, [(4, ["loop_text", "loop_bruch", "urteil_massnahme"]), (5, ["crit_*", "these_begruendung"]), (6, ["rueck_synthese"])]),
        }
    if section not in sections:
        return content
    dl, groups = sections[section]
    def task_for(key):
        if grade == 1:
            key = key.removeprefix("basis-sprache-")
        return next((task for task, patterns in groups if any(fnmatchcase(key, p) for p in patterns)), None)
    def convert(match):
        block = match.group()
        keys = FIELD.findall(block)
        tasks = {task_for(key) for key in keys}
        if not keys or None in tasks or len(tasks) != 1:
            return block
        task = tasks.pop()
        # Not a replacement for checked sorting tasks, which are never mapped.
        return (
            f'<details class="worksheet-alternative" data-worksheet-dl="{dl}" data-worksheet-task="{task}" '
            'style="margin:.65rem 0;padding:.55rem .8rem;border-left:3px solid var(--accent,#3653a3);background:rgba(100,120,150,.07)">'
            f'<summary style="cursor:pointer"><strong>Arbeitsblatt · DL {dl}, Aufgabe {task}</strong> '
            '– auf Papier festhalten. Digitale Alternative öffnen.</summary>'
            '<p class="small">Nur einen Weg wählen: Antworten entweder auf dem Arbeitsblatt oder hier eingeben, nicht doppelt.</p>'
            + block + '</details>'
        )
    return BLOCK.sub(convert, content)
