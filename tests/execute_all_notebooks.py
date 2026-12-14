"""Execute every code cell of all registered teaching notebooks, including optional sections.

Runs locally with the CI Python packages, not as a replacement for browser/Pyodide tests.
Browser-only file upload remains covered by check_ki_basis and Chromium tests.
"""
import io
import json
import sys
from contextlib import redirect_stdout, redirect_stderr
from pathlib import Path
import nbformat
import matplotlib
matplotlib.use("Agg")
from IPython.core.interactiveshell import InteractiveShell

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / "kurse/bok/4-klasse/content"), str(ROOT / "kurse/bok/4-klasse/content/ki_projekt")]
# The registry is the single source of truth: newly separated exercises must
# never escape the full notebook execution check.
PATHS = [e["source"] for e in json.loads((ROOT / "kurse/bok/4-klasse/experimente/registry.json").read_text())]

def run_notebook(path):
    shell = InteractiveShell.instance()
    shell.reset(new_session=True)
    nb = nbformat.read(ROOT / "kurse/bok/4-klasse/content" / path, as_version=4)
    executed = 0
    for index, cell in enumerate(nb.cells, 1):
        if cell.cell_type != "code":
            continue
        source = cell.source
        # Use the published reference pair for the manual-upload workflow in CI.
        # The learner notebook keeps its explicit choice and upload defaults.
        if Path(path).name == "ki_fremdmodell.ipynb":
            if cell.id == "fremd-upload":
                source = source.replace("FREMD_MODUS = 'EIGENE_DATEN'", "FREMD_MODUS = 'REFERENZ'").replace("['Klasse 1', 'Klasse 2']", "['Violine', 'Bratsche']")
            elif cell.id == "fremd-training":
                source = source.replace("FREMD_VARIANTE = ''", "FREMD_VARIANTE = 'B'").replace("ORIGINAL_BEGRUENDUNG = ''", "ORIGINAL_BEGRUENDUNG = 'Referenzlauf: ursprüngliche Modellwahl B vor Testeinsicht übernommen.'")
            elif cell.id == "eigene-upload":
                source = source.replace("EIGEN_MODUS = 'EIGENE_DATEN'", "EIGEN_MODUS = 'REFERENZ'").replace("['C', 'D']", "['Leopard', 'Jaguar']")
        # Standalone-only cells also run; optional exercises must not be silently skipped.
        try:
            with redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO()):
                result = shell.run_cell(source, store_history=False)
            if result.error_before_exec or result.error_in_exec:
                raise result.error_before_exec or result.error_in_exec
        except Exception as exc:
            raise AssertionError(f"{path}: code cell {index} failed: {exc}") from exc
        executed += 1
    assert executed == sum(c.cell_type == "code" for c in nb.cells)
    print(f"PASS {path}: executed all {executed} code cells (including optional sections)")

def check_project_parameters():
    import numpy as np
    import ki_foto_tools as foto
    import ki_projekt_tools as ki
    d = foto.projekt_laden('UEBUNG', ['Leopard','Jaguar'])
    e = foto.vergleichen(d, neuronen=8, lernrate=.01, startwert=22, feste_auswahl=True)
    assert e['einstellungen']['varianten'][0]['neuronen'] == e['einstellungen']['varianten'][1]['neuronen'] == 8
    assert e['einstellungen']['lernrate'] == .01 and e['einstellungen']['seeds'] == [22]
    assert e['einstellungen']['auswahl_startwert'] == 11
    assert e['test'] is None and not d.test_verwendet
    repeated = foto.startwerte_pruefen(e)
    for r in e['laeufe']:
        for other in repeated['laeufe']:
            if r['variante'] == other['variante']:
                assert np.array_equal(r['ids'],other['ids']), 'Startwert darf die Bildauswahl nicht verändern'
    assert len(e['startwertvergleich']) == 6
    replay = foto.vergleichen(d, neuronen=8, lernrate=.01, startwert=22, feste_auswahl=True)
    for first, second in zip(e['laeufe'], replay['laeufe']):
        assert np.array_equal(first['ids'],second['ids'])
        assert np.allclose(first['netz'].coefs_[0],second['netz'].coefs_[0])
    for args in [(3,.003,11),(33,.003,11),(16,.1,11),(16,.003,12)]:
        try:
            foto.parameter_pruefen(*args)
        except ValueError:
            pass
        else:
            raise AssertionError('Ungültige Parameter akzeptiert')
    assert e['test'] is None and not d.test_verwendet
    assert ki.protokoll(e,export=False)['einstellungen']['seeds'] == [22]
    assert len(ki.protokoll(e,export=False)['startwertvergleich']) == 6
    try:
        foto.beispiele(e,variante='B',test=True,nummern=[0])
    except ValueError:
        pass
    else:
        raise AssertionError('Testbild vor Testfreigabe zugänglich')
    foto.projekt_test(e,'B','Wir verwenden die vor dem Test festgelegten Einstellungen und Variante B.',True)
    before=ki.protokoll(e,export=False)
    foto.beispiele(e,variante='B',test=True,nummern=[0,31])
    assert ki.protokoll(e,export=False)==before, 'Bildansicht darf Modellwahl und Protokoll nicht verändern'
    for numbers in ([-1],[32],[0,0],[]):
        try:
            foto.beispiele(e,variante='B',test=True,nummern=numbers)
        except ValueError:
            pass
        else:
            raise AssertionError('Ungültige Bildnummer akzeptiert')
    try:
        foto.startwerte_pruefen(e)
    except ValueError:
        pass
    else:
        raise AssertionError('Erneutes Training nach Testeinsicht erlaubt')
    print('PASS project parameters, fixed image selection, replay and test lock')


if __name__ == "__main__":
    for name in PATHS:
        run_notebook(name)
    check_project_parameters()
