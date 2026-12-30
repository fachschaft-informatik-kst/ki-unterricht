"""Prepare a locally acquired ETH-80 cropped256 archive for the existing Fotostudio.
No network access, no redistribution, no invented photographs or measurements.
The caller must first clarify usage rights with the provider.
"""
import argparse
from collections import defaultdict
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import tarfile

from PIL import Image

GROUPS = ('T1','T2','V1','P1','P2')
LABELS = {'cow':'Spielzeugkuh', 'horse':'Spielzeugpferd'}
SOURCE = 'https://datasets.d2.mpi-inf.mpg.de/eth80/eth80-cropped256.tgz'
HOMEPAGE = ('https://www.mpi-inf.mpg.de/departments/computer-vision-and-machine-learning/'
            'research/object-recognition-and-scene-understanding/'
            'analyzing-appearance-and-contour-based-methods-for-object-categorization')
PATTERN = re.compile(r'(cow|horse)([1-9][0-9]*)-([0-9]{3}-[0-9]{3})\.png')

def prepare(archive, output, rights):
    if not rights.strip():
        raise ValueError('Nutzungsberechtigung dokumentieren.')
    if output.exists():
        raise ValueError('Neuen leeren Zielordner wählen.')
    records=[]
    selected=defaultdict(dict)
    with tarfile.open(archive,'r:gz') as tar:
        for m in tar:
            p=PurePosixPath(m.name)
            match=PATTERN.fullmatch(p.name)
            if not m.isfile() or not match or 'maps' in p.parts:
                continue
            label, number, view=match.groups()
            instance=f'{label}{number}'
            if p.parts != ('eth80-cropped256',instance,p.name):
                raise ValueError(f'Unerwarteter Bildpfad: {p}')
            if 1 <= int(number) <= 5:
                key=(label,int(number))
                if view in selected[key]:
                    raise ValueError('Doppelte Ansicht: '+p.name)
                selected[key][view]=m
        if set(selected)!={(c,i) for c in LABELS for i in range(1,6)}:
            raise ValueError('Fünf eindeutig identifizierte Exemplare pro Klasse erforderlich.')
        all_views=[set(v) for v in selected.values()]
        if any(len(v)!=41 or v!=all_views[0] for v in all_views):
            raise ValueError('Je Exemplar dieselben 41 dokumentierten Ansichten erforderlich.')
        # Same eight evenly spaced positions in the sorted angle list for each object.
        views=sorted(all_views[0])
        chosen=[views[i*40//7] for i in range(8)]
        seen=set()
        # Stage in memory and validate every image before creating output.
        images=[]
        for label, translated in LABELS.items():
            for i, group in enumerate(GROUPS,1):
                for view in chosen:
                    member=selected[(label,i)][view]
                    with Image.open(io.BytesIO(tar.extractfile(member).read())) as im:
                        buffer=io.BytesIO();im.convert('RGB').save(buffer,format='JPEG',quality=95)
                    payload=buffer.getvalue()
                    digest=hashlib.sha256(payload).hexdigest()
                    if digest in seen:
                        raise ValueError('Identisches Bild in der Auswahl.')
                    seen.add(digest)
                    rel=f'{translated}/{group}/{label}{i}-{view}.jpg'
                    images.append((rel,payload))
                    records.append(dict(path=rel,collection=f'{label}{i}',view=view,
                                        sha256=digest,author='Bastian Leibe / Bernt Schiele (ETH-80)',
                                        original=member.name,url=SOURCE,license=rights,licenseUrl=HOMEPAGE))
    output.mkdir(parents=True)
    for rel,payload in images:
        path=output/rel;path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(payload)
    manifest=dict(dataset='ETH-80 cropped256', labels=list(LABELS.values()), grouping='Objekt-ID; acht gleiche Blickwinkel je Exemplar',
                  source=SOURCE, records=records, p2_stresstest=False, license=rights)
    (output/'quellen.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
    return manifest

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('archive',type=Path)
    p.add_argument('output',type=Path)
    p.add_argument('--rights',required=True,help='Dokumentierte Nutzungsberechtigung; keine angenommene Lizenz')
    a=p.parse_args()
    prepare(a.archive,a.output,a.rights)
    print('80 Fotos in fünf exemplar-getrennten Gruppen vorbereitet. P2 ist kein Umgebungs-Stresstest.')
