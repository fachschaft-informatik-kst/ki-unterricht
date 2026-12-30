"""Real-image reference exchange using the actual course helpers, not a browser test."""
import argparse
import hashlib
import json
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--course", choices=["bok/1-klasse", "bok/4-klasse"], required=True)
parser.add_argument("--output", type=Path, required=True)
parser.add_argument("--reference", type=Path, required=True)
args = parser.parse_args()
sys.path.insert(0, str(ROOT / "kurse" / args.course / "content/ki_projekt"))
import ki_foto_tools as foto
import ki_projekt_tools as ki

reference = args.reference
sets = [
    (reference / "wildtiere", ["Leopard", "Jaguar"]),
    (reference / "instrumente", ["Violine", "Bratsche"]),
]
assert set(sets[0][1]).isdisjoint(sets[1][1])
args.output.mkdir(parents=True, exist_ok=True)
data, experiments, reports = [], [], []

for folder, labels in sets:
    collection = folder / "beispielbilder_fotostudio.json"
    manifest = json.loads((folder / "quellen.json").read_text(encoding="utf-8"))
    doc = json.loads(collection.read_text(encoding="utf-8"))
    assert not doc.get("synthetic", False)
    assert len(manifest["records"]) == len(doc["records"]) == 80
    assert manifest["dataset"] == "Wikimedia Commons" and manifest["labels"] == labels
    by_path = {r["path"]: r for r in manifest["records"]}
    collections = {}
    for r in doc["records"]:
        rel = f"{r['label']}/{r['group']}/{r['filename']}"
        source = by_path[rel]
        assert hashlib.sha256((folder / rel).read_bytes()).hexdigest() == source["sha256"]
        assert all(source[k] in r["source"] for k in ("url", "licenseUrl", "author", "license"))
        key = (r["label"], source["collection"])
        assert collections.setdefault(key, r["group"]) == r["group"]
    for label in labels:
        assert sum(key[0] == label for key in collections) == 5
    d = foto.projekt_laden("EIGENE_DATEN", labels, dateien=[collection])
    assert d.X.shape == (80, 1280)
    assert len(d.val) == 16 and len(d.test) == 32
    exp = foto.vergleichen(d, feste_auswahl=True)
    validation = {r["variante"]: float(r["val"]) for r in exp["laeufe"]}
    foto.vergleich_zeigen(exp)
    plt.savefig(args.output / ("-".join(labels) + "-validierung.png"), dpi=130, bbox_inches="tight")
    repeat = []
    if args.course.endswith("4-klasse"):
        more = foto.startwerte_pruefen(exp)
        for r in more['laeufe']:
            original = next(x for x in exp['laeufe'] if x['variante']==r['variante'])
            np.testing.assert_array_equal(r['ids'], original['ids'])
        repeat = [{"variante": r["variante"], "seed": r["seed"], "val": float(r["val"])}
                  for r in more["laeufe"]]
        choice = max(("A", "B"), key=lambda v: np.mean([r["val"] for r in repeat if r["variante"] == v]))
    else:
        choice = max(("A", "B"), key=validation.get)
    reason = f"Auswahl {choice} anhand der Validierungswerte vor dem Abschlusstest, bei Gleichstand A."
    assert foto.projekt_test(exp, choice, reason, False) is None
    result = foto.projekt_test(exp, choice, reason, True)
    plt.savefig(args.output / ("-".join(labels) + "-testbeispiele.png"), dpi=130, bbox_inches="tight")
    assert result["n_bilder"] == 32
    assert [result["gruppenwerte"][g]["n_bilder"] for g in ("P1", "P2")] == [16,16]
    assert np.isclose(result["mittelwert"], np.mean([v["mittelwert"] for v in result["gruppenwerte"].values()]))
    protocol = ki.protokoll(exp, export=False)
    protocol["validierungswiederholungen"] = repeat
    protocol["referenz_gruppierung"] = manifest["grouping"]
    (args.output / ("-".join(labels) + "-protokoll.json")).write_text(
        json.dumps(protocol, ensure_ascii=False, indent=2), encoding="utf-8")
    reports.append({"klassen": labels, "validierung": validation, "wiederholungen": repeat,
                    "wahl": choice, "abschlusstest": result})
    data.append(d)
    experiments.append(exp)
    plt.close("all")

# Reproduce the selected model from its original JSON, then submit the OTHER
# pair as unknown labels. As in the course, only seed 11 is finally tested.
for i, exp in enumerate(experiments):
    folder, labels = sets[i]
    fresh = foto.projekt_laden("EIGENE_DATEN", labels, dateien=[folder / "beispielbilder_fotostudio.json"])
    old = exp["test"]
    replay, new = foto.fremdmodell_wiederherstellen(fresh, ki.protokoll(exp, export=False))
    assert new == old
    assert [r["val"] for r in exp["laeufe"]] == [r["val"] for r in replay["laeufe"]]
    foreign = foto.fremdtest(replay, data[1-i])
    matrix = np.asarray(foreign["matrix"])
    assert matrix.shape == (2, 2) and matrix.sum() == 80
    assert list(matrix.sum(axis=1)) == [40, 40]
    assert .5 <= foreign["trennschaerfe"] <= 1
    reports[i]["fremdklassen"] = sets[1-i][1]
    reports[i]["fremdtest"] = {**foreign, "matrix": matrix.tolist()}
    plt.savefig(args.output / ("-".join(labels) + "-fremdtest.png"), dpi=130, bbox_inches="tight")
    plt.close("all")
    print("PASS", args.course, labels, "->", sets[1-i][1], matrix.tolist())

(args.output / "ergebnisse.json").write_text(json.dumps(reports, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(reports, ensure_ascii=False, indent=2))
