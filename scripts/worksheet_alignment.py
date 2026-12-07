"""Single writing location per task for BOK and its templates.

The authored sources retain historic answer keys for editorial compatibility.
The course renderer omits redundant controls instead of showing a second
digital form. Independent interactive tasks, experiment results and project
journal fields remain unchanged. IRN is deliberately not affected.
"""
from fnmatch import fnmatchcase
from pathlib import Path
import re

FIELD = re.compile(r'\bdata-(?:basis-)?answer=["\x27]([^"\x27]+)["\x27]')
# Match tables and the complete basis-answer wrapper before nested labels.
BLOCK = re.compile(
    r'<table\b[^>]*>.*?</table>|<div\b[^>]*class=["\x27]basis-answer["\x27][^>]*>.*?</div>|'
    r'<label\b[^>]*>.*?</label>', re.S | re.I,
)
ROW = re.compile(r'<tr\b[^>]*>.*?</tr>', re.S | re.I)

PAPER = {
  "1": {
    "basis-ki": [
      1,
      [
        [
          3,
          [
            "regeln_oder_daten",
            "begriff_bsp_*",
            "begriffe_saetze"
          ]
        ],
        [
          4,
          [
            "dl1_lernarten_kompakt"
          ]
        ]
      ]
    ],
    "basis-neuron": [
      2,
      [
        [
          2,
          [
            "neuron_wozu",
            "sw_*",
            "sw2_*"
          ]
        ],
        [
          4,
          [
            "hand_and_*",
            "hand_or_*",
            "hand_nand_*"
          ]
        ],
        [
          5,
          [
            "neuron_gelernt",
            "lernschritt_selbst"
          ]
        ],
        [
          6,
          [
            "lr_*"
          ]
        ]
      ]
    ],
    "basis-netze": [
      3,
      [
        [
          5,
          [
            "hand_xor_max"
          ]
        ],
        [
          7,
          [
            "netze_zwischenschicht"
          ]
        ]
      ]
    ],
    "basis-daten": [
      4,
      [
        [
          2,
          [
            "drei_werte"
          ]
        ]
      ]
    ],
    "basis-sprache": [
      7,
      [
        [
          1,
          [
            "pap_*"
          ]
        ],
        [
          2,
          [
            "pst_1_*",
            "pst_2_*",
            "pst_3_*",
            "pst_beob"
          ]
        ],
        [
          3,
          [
            "sprache_netz"
          ]
        ],
        [
          4,
          [
            "sprache_transkript"
          ]
        ]
      ]
    ],
    "basis-gesellschaft": [
      8,
      [
        [
          2,
          [
            "video_beispiel",
            "video_zeit"
          ]
        ],
        [
          3,
          [
            "video"
          ]
        ],
        [
          4,
          [
            "basis-gesellschaft-pro",
            "basis-gesellschaft-contra",
            "basis-gesellschaft-urteil"
          ]
        ],
        [
          5,
          [
            "rueck_erkenntnis",
            "rueck_frage"
          ]
        ]
      ]
    ]
  },
  "4": {
    "einstieg": [
      1,
      [
        [
          4,
          [
            "regeln_oder_daten",
            "begriff_bsp_*",
            "begriffe_saetze",
            "ki_ordnung"
          ]
        ],
        [
          5,
          [
            "gesetze"
          ]
        ]
      ]
    ],
    "lernarten": [
      2,
      [
        [
          2,
          [
            "eva_erklaerung"
          ]
        ],
        [
          3,
          [
            "memory-*"
          ]
        ],
        [
          5,
          [
            "memory"
          ]
        ]
      ]
    ],
    "perzeptron": [
      3,
      [
        [
          2,
          [
            "neuron_wozu",
            "sw_*",
            "sw2_*"
          ]
        ],
        [
          4,
          [
            "hand_and_*",
            "hand_or_*",
            "hand_nand_*"
          ]
        ],
        [
          5,
          [
            "neuron_gelernt",
            "lernschritt_selbst"
          ]
        ],
        [
          6,
          [
            "lr_*"
          ]
        ]
      ]
    ],
    "netze": [
      4,
      [
        [
          5,
          [
            "hand_xor_max"
          ]
        ],
        [
          7,
          [
            "netze_zwischenschicht"
          ]
        ]
      ]
    ],
    "projekt": [
      5,
      [
        [
          2,
          [
            "drei_werte"
          ]
        ]
      ]
    ],
    "sprache": [
      9,
      [
        [
          2,
          [
            "pap_*"
          ]
        ],
        [
          3,
          [
            "soe_*"
          ]
        ],
        [
          4,
          [
            "sprache_netz"
          ]
        ],
        [
          5,
          [
            "sprache_transkript"
          ]
        ],
        [
          6,
          [
            "sprache"
          ]
        ]
      ]
    ],
    "gesellschaft": [
      10,
      [
        [
          4,
          [
            "loop_text",
            "loop_bruch",
            "urteil_massnahme"
          ]
        ],
        [
          5,
          [
            "crit_*"
          ]
        ],
        [
          6,
          [
            "rueck_synthese",
            "rueck_erkenntnis",
            "rueck_frage"
          ]
        ]
      ]
    ]
  }
}

ORAL = {
  "1": {
    "basis-sprache": [
      "basis-sprache-a"
    ]
  },
  "4": {
    "lernarten": [
      "wissen_fragen",
      "wissen_unbekannt",
      "wissen_regeln",
      "lernend_nachbarn",
      "lernend_aendert"
    ],
    "sprache": [
      "pst_1_*",
      "pst_2_*",
      "pst_3_*"
    ]
  }
}

WORDING = [
  [
    "Schreiben Sie Ihre Beobachtung direkt nach jeder Runde in das Antwortfeld des zugehörigen Kapitels.",
    "Halten Sie die Beobachtungen zu den drei Runden auf dem Arbeitsblatt (Aufgabe 3) fest."
  ],
  [
    "Notieren Sie drei Fragen und wie die Antwort jeweils die nächste Frage bestimmt.",
    "Verfolgen Sie drei Fragen und besprechen Sie, wie die Antwort jeweils die nächste Frage bestimmt."
  ],
  [
    "Notieren Sie Einstellungen und Ergebnisse. Sie werden im Browser und im ZIP gespeichert.",
    "Halten Sie Einstellungen, Rechnungen und Ergebnisse auf dem Arbeitsblatt (Aufgaben 2, 4–6) fest. Schreiben Sie am Ende nur die wichtigste Erkenntnis ins digitale Journal."
  ],
  [
    "Notieren Sie die Einstellungen und Ergebnisse. Sie werden im Browser und im ZIP gespeichert.",
    "Halten Sie Einstellungen, Rechnungen und Ergebnisse auf dem Arbeitsblatt fest."
  ],
  [
    "Erklären Sie die Begriffe KI, maschinelles Lernen, Deep Learning und generative KI in je einem eigenen Satz.",
    "Erklären Sie einander mündlich die Begriffe KI, maschinelles Lernen, Deep Learning und generative KI in je einem eigenen Satz."
  ],
  [
    "Notieren Sie jeweils zuerst eine Vermutung und führen Sie dann die Zelle aus.",
    "Notieren Sie jeweils zuerst eine Vermutung auf dem Arbeitsblatt und führen Sie dann die Zelle aus."
  ],
  [
    "Notieren Sie zu jeder Aussage «stimmt», «stimmt nicht» oder «nicht belegbar» und die Quelle, die Sie verwendet haben.",
    "Notieren Sie zu jeder Aussage auf dem Arbeitsblatt «stimmt», «stimmt nicht» oder «nicht belegbar» sowie die verwendete Quelle."
  ],
  [
    "Notiert kurze Stichwörter. Haltet mindestens",
    "Notiert kurze Stichwörter auf dem Arbeitsblatt (Aufgabe 2). Haltet mindestens"
  ],
  [
    "Schreibe eine Chance und ein Risiko auf, die du erklären kannst.",
    "Schreibe auf dem Arbeitsblatt (Aufgabe 3) eine Chance und ein Risiko auf, die du erklären kannst."
  ],
  [
    "Halten Sie zwei Argumente fest.",
    "Halten Sie die zwei Argumente auf dem Arbeitsblatt (Aufgabe 5) fest."
  ]
]

def normalize_key(key: str) -> str:
    return key.removeprefix("basis-sprache-") if key.startswith("basis-sprache-") and key not in {"basis-sprache-a", "basis-sprache-b"} else key

def paper_task(grade: int, section: str, key: str):
    section_rule = PAPER[str(grade)].get(section)
    if section_rule is None:
        return None
    dl, groups = section_rule
    key = normalize_key(key)
    for task, patterns in groups:
        if any(fnmatchcase(key, pattern) for pattern in patterns):
            return dl, task
    return None

def oral_task(grade: int, section: str, key: str) -> bool:
    return any(fnmatchcase(normalize_key(key), pattern)
               for pattern in ORAL[str(grade)].get(section, []))

def redundant_key(grade: int, key: str) -> bool:
    """Used for solution exports; the exact same key rules as the renderer."""
    return any(paper_task(grade, section, key) is not None or oral_task(grade, section, key)
               for section in set(PAPER[str(grade)]) | set(ORAL[str(grade)]))

def align_course_section(content: str, course_root: Path, section: str) -> str:
    if course_root.parent.name not in {"bok", "_vorlagen"}:
        return content
    grade = 1 if course_root.name == "1-klasse" else 4
    if section not in PAPER[str(grade)] and section not in ORAL[str(grade)]:
        return content

    # Remove the obsolete free-example form completely, including its empty
    # details wrapper. The actual drag-and-drop sorting exercises stay.
    if section in {"einstieg", "basis-ki"}:
        content = re.sub(r'<details class="ki-sort-legacy">.*?</details>', "", content, flags=re.S)

    def destination(key):
        task = paper_task(grade, section, key)
        return task if task is not None else "oral" if oral_task(grade, section, key) else None

    def destinations(block):
        keys = FIELD.findall(block)
        return {destination(key) for key in keys}

    # Avoid showing multiple identical paper pointers for adjacent fields.
    # The task number is the one in the generated worksheet for this DL.
    seen = set()
    def pointer(target):
        if target in seen:
            return ""
        seen.add(target)
        if target == "oral":
            return '<p class="small worksheet-reference">Besprechen Sie die Beobachtungen mündlich; kein zusätzliches Protokoll.</p>'
        dl, task = target
        return (f'<p class="small worksheet-reference" data-worksheet-dl="{dl}" data-worksheet-task="{task}">'
                f'<strong>Arbeitsblatt · Aufgabe {task}:</strong> Halten Sie die Antwort auf dem Blatt fest.</p>')

    def pointers(targets):
        return "".join(pointer(target) for target in sorted(targets, key=str))

    def convert(match):
        block = match.group()
        targets = destinations(block)
        if not targets or targets == {None}:
            return block
        if None not in targets:
            return pointers(targets)
        if block.lower().startswith("<table"):
            removed = set()
            def row_replace(row_match):
                row = row_match.group()
                row_targets = destinations(row)
                if row_targets and None not in row_targets:
                    removed.update(row_targets)
                    return ""
                return row
            retained = ROW.sub(row_replace, block)
            return retained + pointers(removed)
        return block

    content = BLOCK.sub(convert, content)
    for old, new in WORDING:
        content = content.replace(old, new)

    # Only the actual experiment/transfer responses belong in the journal.
    # Keep old identifiers on retained fields for import compatibility.
    if section in {"netze", "basis-netze"}:
        content = re.sub(
            r'(<label class="field answer"><span>)1 · Netz: Warum scheitert ein einzelnes Neuron an XOR\?.*?(</span><textarea data-(?:basis-)?answer="netze")',
            r'\g<1>Warum kann ein Netz mit mehreren Neuronen Entscheidungen treffen, die ein einzelnes Neuron nicht treffen kann? Erklären Sie dies anhand der beiden Entscheidungsgrenzen und ihrer Kombination im Schwimmbadbeispiel.\g<2>',
            content, flags=re.S,
        )
        # The old numeric prompt was replaced by the transfer question.
        content = content.replace('Bei P = 0 ergibt XOR …, OR …, NAND …; bei P = 1 wirkt der Prüfungswert …',
                                  'OR und NAND bilden zwei Grenzen … / gemeinsam …')
    if section in {"basis-neuron", "perzeptron"}:
        content = content.replace("Wie beeinflussen Gewicht und Bias die Ausgabe? Was ändert sich beim überwachten Lernen nach einem Fehler (Ausgabe ≠ Label)? Erklären Sie es an einem Notebook-Beispiel.",
                                  "Journal: Was unterscheidet das Entscheiden vom Lernen, und wo steckt das Gelernte? Formulieren Sie die wichtigste Erkenntnis aus Ihrem Versuch in zwei Sätzen.")
    if section == "basis-sprache":
        content = content.replace("Unser verbesserter Prompt und unsere Faktenprüfung",
                                  "Journal: Wie prüft ihr eine plausibel klingende KI-Aussage? Formuliert einen kurzen Merksatz.")
        content = content.replace("Unser Prompt: … / Die Behauptung ist … / Quelle: …",
                                  "Ich prüfe wichtige Aussagen, indem …")
    return content
