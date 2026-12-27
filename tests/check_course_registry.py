"""Ensure BOK and IRN copies are truly independent and teachers can clone templates."""
import json
import shutil
import tempfile
from pathlib import Path
import sys

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"scripts"))
from course_registry import load_registry, validate_registry
from add_teacher_course import create
from course_model import load_course

known=load_registry(ROOT)
assert {"bok/1-klasse","bok/4-klasse","irn/1-klasse","irn/4-klasse"} <= {c["slug"] for c in known}
assert len({c["courseRoot"] for c in known})==len(known)
for course in known:
    source=ROOT/course["courseRoot"]
    manifest=json.loads((ROOT/course["manifest"]).read_text(encoding="utf-8"))
    assert len(manifest["sections"])>=1
    for section in manifest["sections"]:
        assert (source/"kursseiten"/section["id"]).is_dir()
    for path in course["teacherFiles"].values():
        assert (ROOT/path).is_file()
    model=load_course(ROOT,course["manifest"])
    # Mindestens eine Doppellektion; IRN 1 besteht nur aus «Was ist KI?» ohne Unterrichtsplan.
    assert len(model["lessons"])+len(model["placeholders"])>=1
for grade in (1,4):
    template=ROOT/"kurse/_vorlagen"/f"{grade}-klasse"
    assert (template/"kursseiten/manifest.json").is_file()
    for teacher in ("bok","irn"):
        copied=ROOT/"kurse"/teacher/f"{grade}-klasse"
        assert copied.resolve()!=template.resolve()
        assert not copied.is_symlink()
        assert (copied/"kursseiten/manifest.json").is_file()
        # Teachers may change their copy after initial cloning; future CI
        # must not require equality with the immutable template.
        assert (copied/"kursseiten/glossar.json").is_file()
        # IRN hat keinen Lehrpersonenbereich (teacherArea: false), BOK schon.
        assert (copied/"lehrperson/musterloesungen.md").is_file()==(teacher=="bok")
        assert list((copied/"content").rglob("*.ipynb"))
with tempfile.TemporaryDirectory() as folder:
    target=Path(folder)
    (target/"shared").mkdir()
    (target/"shared/course-sites.json").write_text(json.dumps({"version":1,"courses":[]}),encoding="utf-8")
    shutil.copytree(ROOT/"kurse/_vorlagen/1-klasse",target/"kurse/_vorlagen/1-klasse")
    dry=create(target,"MAI",1,"Künstliche Intelligenz",dry_run=True)
    assert not (target/"kurse/mai").exists()
    created=create(target,"MAI",1,"Künstliche Intelligenz",accent="#684e9b")
    assert all(path.is_file() for path in created)
    owner=load_registry(target)[0]
    assert owner["manifest"]=="kurse/mai/1-klasse/kursseiten/manifest.json"
    assert owner["sectionPrefix"]=="basis-"
    assert len(load_course(target,owner["manifest"])["lessons"])>=1
    assert owner["status"]=="planned" and owner["source"] is None
    assert (target/"kurse/mai/1-klasse/content").is_dir()
    try: create(target,"MAI",1,"Doppelter Kurs")
    except (ValueError, FileExistsError): pass
    else: raise AssertionError("Duplicate teacher should fail")
    entry=json.loads((target/"shared/course-sites.json").read_text(encoding="utf-8"))["courses"][0]
    entry["status"]="published"; entry["source"]="generated"
    validate_registry([entry],target)
    broken=entry.copy();broken["courseRoot"]="kurse/bok/1-klasse"
    try: validate_registry([broken],target)
    except ValueError: pass
    else: raise AssertionError("Cross-course ownership must fail")
print("PASS independent BOK/IRN copies, complete templates, teacher onboarding")
