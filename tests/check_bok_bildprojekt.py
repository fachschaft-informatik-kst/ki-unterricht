"""Offline regression of the current BOK photo notebooks using committed real features."""
import argparse
import copy
import json
import sys
from pathlib import Path
from types import SimpleNamespace

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--grade', type=int, choices=(1,4), required=True)
parser.add_argument('--controlled', type=Path, help='Optional legally obtained Fotostudio JSON')
args = parser.parse_args()
folder = ROOT / f'kurse/bok/{args.grade}-klasse/content/ki_projekt'
template = ROOT / f'kurse/_vorlagen/{args.grade}-klasse/content/ki_projekt'
for name in ('ki_foto_tools.py','ki_projekt_tools.py','ki_tandemprojekt.ipynb','ki_fremdmodell.ipynb',
             'referenz_wildtiere.json','referenz_instrumente.json'):
    assert (folder/name).read_bytes() == (template/name).read_bytes(), name
sys.path.insert(0, str(folder))
import ki_foto_tools as foto
import ki_projekt_tools as ki

def rejects(call, message):
    try:
        call()
    except ValueError as exc:
        assert message in str(exc), str(exc)
    else:
        raise AssertionError('Expected rejection: '+message)

def run(labels, filename=None):
    def load():
        return (foto.projekt_laden('EIGENE_DATEN', labels, dateien=[filename])
                if filename else foto.projekt_laden('UEBUNG', labels))
    d = load()
    assert d.X.shape == (80,1280) and len(d.val) == 16 and len(d.test) == 32
    for group in ('T1','T2','V1','P1','P2'):
        assert np.bincount(d.y[d.personen==group]).tolist() == [8,8]
    exp = foto.vergleichen(d, feste_auswahl=True)
    runs = {r['variante']:r for r in exp['laeufe']}
    for v,r in runs.items():
        assert len(r['ids']) == 16 and np.bincount(d.y[r['ids']]).tolist()==[8,8]
        assert set(r['ids']).isdisjoint(d.val) and set(r['ids']).isdisjoint(d.test)
        assert r['netz'].hidden_layer_sizes == (16,)
    assert set(d.personen[runs['A']['ids']]) == {'T1'}
    assert set(d.personen[runs['B']['ids']]) == {'T1','T2'}
    for group in ('T1','T2'):
        assert np.bincount(d.y[runs['B']['ids']][d.personen[runs['B']['ids']]==group]).tolist()==[4,4]
    assert foto.projekt_test(exp,freigabe=False) is None
    assert not d.test_verwendet and ki.protokoll(exp,export=False)['abschlusstest'] is None
    foto.training_zeigen(exp)
    for ax in plt.gcf().axes:
        assert {line.get_linestyle() for line in ax.lines} == {'-','--'}
    plt.close('all')
    if args.grade == 4:
        repeated = foto.startwerte_pruefen(exp)
        for r in repeated['laeufe']:
            np.testing.assert_array_equal(r['ids'], runs[r['variante']]['ids'])
        means = {v:np.mean([r['val'] for r in repeated['laeufe'] if r['variante']==v]) for v in runs}
        choice = max(('A','B'),key=means.get)
        assert len(exp['startwertvergleich'])==6
    else:
        choice=max(('A','B'),key=lambda v:runs[v]['val'])
    reason='Modellwahl anhand der Validierung vor Testeinsicht; bei Gleichstand A.'
    test=foto.projekt_test(exp,choice,reason,True)
    assert test['n_bilder']==32
    model=runs[choice]['netz']
    for group in ('P1','P2'):
        ids=d.test[d.personen[d.test]==group]
        g=test['gruppenwerte'][group]
        assert len(ids)==g['n_bilder']==16
        assert g['scores']==[float(model.score(d.X[ids],d.y[ids]))]
        assert g['mittelwert']==g['scores'][0]
    assert np.isclose(test['mittelwert'],np.mean([g['mittelwert'] for g in test['gruppenwerte'].values()]))
    rejects(lambda:foto.vergleichen(d), 'bereits angesehen')
    rejects(lambda:foto.projekt_test(exp,'B' if choice=='A' else 'A',reason,True),'nicht ändern')
    protocol=ki.protokoll(exp,export=False)
    payload=json.dumps(protocol).encode()
    for value in ({'p.json':{'content':payload}}, ({'content':memoryview(payload)},)):
        assert foto.protokoll_laden(SimpleNamespace(value=value))==protocol
    bad=copy.deepcopy(protocol);bad['daten_sha256']='wrong'
    rejects(lambda:foto.fremdmodell_wiederherstellen(load(),bad),'Prüfsumme')
    replay,actual=foto.fremdmodell_wiederherstellen(load(),protocol)
    assert actual==test
    for a,b in zip(exp['laeufe'],replay['laeufe']):
        np.testing.assert_array_equal(a['ids'],b['ids'])
        np.testing.assert_allclose(a['netz'].coefs_[0],b['netz'].coefs_[0])
        assert a['val']==b['val']
    print('PASS',args.grade,labels, 'V1', {v:r['val'] for v,r in runs.items()}, 'Test',test)
    plt.close('all')
    return d, replay

pairs=[run(['Leopard','Jaguar']),run(['Violine','Bratsche'])]
for i, (data, exp) in enumerate(pairs):
    foreign=foto.fremdtest(exp,pairs[1-i][0])
    assert foreign['matrix'].shape==(2,2) and foreign['matrix'].sum()==80
    assert list(foreign['matrix'].sum(axis=1))==[40,40]
    assert .5<=foreign['trennschaerfe']<=1
    plt.close('all')
if args.controlled:
    doc=json.loads(args.controlled.read_text())
    labels=sorted({r['label'] for r in doc['records']})
    run(labels,args.controlled)
print('PASS all photo experiment invariants')
