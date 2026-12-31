"""Unit test of the archive splitter; fixture pixels are NOT reference photos."""
import io
from pathlib import Path
import tarfile
import tempfile

from PIL import Image
from prepare_controlled_reference import prepare, LABELS, GROUPS

with tempfile.TemporaryDirectory() as folder:
    root=Path(folder)
    arc=root/'fixture.tgz'
    with tarfile.open(arc,'w:gz') as tar:
        for ci,c in enumerate(LABELS):
            for i in range(1,6):
                for j in range(41):
                    b=io.BytesIO()
                    Image.new('RGB',(32,32),(ci*200,i*40,j*6)).save(b,format='PNG')
                    payload=b.getvalue()
                    member=tarfile.TarInfo(f'eth80-cropped256/{c}{i}/{c}{i}-{j:03d}-045.png')
                    member.size=len(payload);tar.addfile(member,io.BytesIO(payload))
    doc=prepare(arc,root/'output','Unit-test fixture; no real photographs')
    assert len(doc['records'])==80 and not doc['p2_stresstest']
    assert len({r['sha256'] for r in doc['records']})==80
    for label in LABELS.values():
        owners={}
        for group in GROUPS:
            rows=[r for r in doc['records'] if r['path'].startswith(f'{label}/{group}/')]
            assert len(rows)==8 and len({r['collection'] for r in rows})==1
            assert len({r['view'] for r in rows})==8
            owner=rows[0]['collection']
            assert owner not in owners
            owners[owner]=group
    try:
        prepare(arc,root/'output','fixture')
    except ValueError:
        pass
    else:
        raise AssertionError('Must not overwrite existing dataset')
print('PASS controlled archive grouping (unit-test fixture)')
