"""Checks the teaching claims: XOR, fair A/B, held-out gate."""
import copy
import json
import os
import sys
from pathlib import Path
from types import SimpleNamespace
import numpy as np
import matplotlib
matplotlib.use('Agg')
root=Path(__file__).resolve().parents[1]
# BOK 4 by default; KI_COURSE_CONTENT selects another course, e.g. kurse/irn/1-klasse/content.
content=root/os.environ.get('KI_COURSE_CONTENT','kurse/bok/4-klasse/content')
sys.path[:0]=[str(content),str(content/'ki_projekt')]
import unterricht_tools as u
import ki_foto_tools as foto
import ki_projekt_tools as ki

def rejects(fn):
    try:fn()
    except ValueError:return
    raise AssertionError('Invalid input accepted')

def main():
    np.testing.assert_array_equal(u.xor_netz(),[0,1,1,0])
    # All three inputs pass through a hidden-layer decision: OR, NAND, NOT P.
    # The output ANDs these three intermediate values; P=1 always vetoes.
    for sonnenschein in (0,1):
        for freunde in (0,1):
            zwischen_or=int(sonnenschein+freunde-.5>=0)
            zwischen_nand=int(-sonnenschein-freunde+1.5>=0)
            for pruefung in (0,1):
                zwischen_keine_pruefung=int(-pruefung+.5>=0)
                ausgang=int(zwischen_or+zwischen_nand+zwischen_keine_pruefung-2.5>=0)
                assert ausgang==((sonnenschein ^ freunde) and not pruefung)
    # All network SVGs must load, carry meaningful descriptions and fit their
    # declared canvas (including transformed desktop/mobile learning panels).
    import re
    import xml.etree.ElementTree as ET
    asset_dir=content.parent/'assets'/'grafiken'
    # BOK and templates use the new Schwimmbad diagrams; IRN deliberately
    # maintains its own older SVG set. Only enforce shared file integrity on IRN.
    irn='irn' in content.parts
    names=(('neuron_entscheider.svg','perzeptron.svg','xor_gerade.svg') if irn else
           ('neuron_entscheider.svg','neuron_entscheider_mobil.svg',
            'schwimmbad_lernschritt.svg','schwimmbad_lernschritt_mobil.svg',
            'schwimmbad_xor_einzelne_neuron.svg',
            'schwimmbad_xor_einzelne_neuron_mobil.svg',
            'schwimmbad_xor_netz.svg','schwimmbad_xor_netz_mobil.svg'))
    for diagram in names:
        svg=ET.parse(asset_dir/diagram).getroot()
        w,h=(float(v) for v in svg.attrib['viewBox'].split()[2:])
        assert svg.tag=='{http://www.w3.org/2000/svg}svg' and w>0 and h>0,diagram
        if irn:
            # IRN originals may omit <title>/<desc> and use different geometry.
            # Check that the independent graphics are valid, nonempty SVG files.
            assert len(svg)>0,diagram
            continue
        assert svg.find('{http://www.w3.org/2000/svg}title') is not None,diagram
        assert svg.find('{http://www.w3.org/2000/svg}desc') is not None,diagram
        def walk(elem,scale=1.,shift_x=0.,shift_y=0.):
            tr=elem.attrib.get('transform','')
            m=re.search(r'translate\(([-.\d]+)\s+([-.\d]+)\)',tr)
            if m:
                shift_x+=scale*float(m.group(1))
                shift_y+=scale*float(m.group(2))
            m=re.search(r'scale\(([-.\d]+)\)',tr)
            if m:scale*=float(m.group(1))
            tag=elem.tag.rsplit('}',1)[-1]
            if tag=='rect':
                x=shift_x+scale*float(elem.attrib.get('x',0))
                y=shift_y+scale*float(elem.attrib.get('y',0))
                rw=scale*float(elem.attrib['width'])
                rh=scale*float(elem.attrib['height'])
                assert x>=-1 and y>=-1 and x+rw<=w+1 and y+rh<=h+1,(diagram,x,y,rw,rh,w,h)
            elif tag=='circle':
                x=shift_x+scale*float(elem.attrib['cx'])
                y=shift_y+scale*float(elem.attrib['cy'])
                r=scale*float(elem.attrib['r'])
                assert x-r>=-1 and y-r>=-1 and x+r<=w+1 and y+r<=h+1,(diagram,x,y,r,w,h)
            for child in elem:walk(child,scale,shift_x,shift_y)
        walk(svg)
        # Die BOK-/Vorlagen-SVGs stellen die Gewichte wieder direkt an den
        # Verbindungen dar; Bias-Werte bleiben beim verarbeitenden Neuron.
        # IRN hat eigenständige Kursgrafiken und ist hier nicht betroffen.
        if 'bok' in content.parts or '_vorlagen' in content.parts:
            canonical=diagram.replace('_mobil.svg','.svg')
            expected={
                'neuron_entscheider.svg': ('+2','+2','−4'),
                'schwimmbad_lernschritt.svg': ('+0','+2','−4','+1','+2','−4'),
                'schwimmbad_xor_einzelne_neuron.svg': ('+1','+1','−2'),
                'schwimmbad_xor_netz.svg': ('+1','+1','−1','−1','−1','+1','+1','+1'),
            }[canonical]
            ns='{http://www.w3.org/2000/svg}'
            labels=svg.findall(f'.//{ns}text[@class="line-weight"]')
            assert tuple(el.text.removeprefix('w = ') for el in labels)==expected,diagram
            for el in labels:
                x,y=(float(el.attrib[key]) for key in ('x','y'))
                assert 0<=x<=w and 0<=y<=h,(diagram,x,y)
                assert float(el.attrib['font-size'])>=14
            bias_labels=svg.findall(f'.//{ns}text[@class="neuron-bias"]')
            expected_bias=4 if canonical=='schwimmbad_xor_netz.svg' else (
                2 if canonical=='schwimmbad_lernschritt.svg' else 1)
            assert len(bias_labels)==expected_bias,(diagram,len(bias_labels))
            if canonical!='schwimmbad_xor_netz.svg':
                # Single-neuron weights must share the edge's translated/scaled
                # group. A root-level text with local coordinates is incorrect.
                panels=svg.findall(f'{ns}g')
                assert len(panels)==(2 if canonical=='schwimmbad_lernschritt.svg' else 1),diagram
                for panel in panels:
                    edges=panel.findall(f'{ns}line')[:3]
                    weights=panel.findall(f'{ns}text[@class="line-weight"]')
                    backgrounds=panel.findall(f'{ns}rect[@class="weight-background"]')
                    assert len(edges)==len(weights)==len(backgrounds)==3,diagram
                    for edge,label,background in zip(edges,weights,backgrounds):
                        x1,y1,x2,y2=(float(edge.get(k)) for k in ('x1','y1','x2','y2'))
                        cx,cy=(x1+x2)/2,(y1+y2)/2
                        font=float(label.get('font-size'))
                        assert abs(float(label.get('x'))-cx)<.1,diagram
                        assert abs(float(label.get('y'))-font*.34-cy)<.1,diagram
                        assert abs(float(background.get('x'))+float(background.get('width'))/2-cx)<.1,diagram
                        assert abs(float(background.get('y'))+float(background.get('height'))/2-cy)<.1,diagram
            if canonical=='neuron_entscheider.svg':
                # The SVG can translate/scale its content. The bias must share
                # the sum circle's coordinate system, not sit outside its <g>.
                panel=svg.find(f'.//{ns}g')
                assert panel is not None,diagram
                summation_radius=47 if diagram.endswith('_mobil.svg') else 51
                summation=next((elem for elem in panel.findall(f'{ns}circle')
                                if float(elem.get('r'))==summation_radius),None)
                assert summation is not None,diagram
                bias=panel.find(f'{ns}text[@class="neuron-bias"]')
                assert bias is bias_labels[0],(diagram,'bias must be in the sum circle group')
                assert bias.get('text-anchor')=='middle',diagram
                assert float(bias.get('x'))==float(summation.get('cx')),diagram
                distance=float(bias.get('y'))-float(summation.get('cy'))-summation_radius
                assert 20<distance<40,(diagram,distance)
            if canonical=='schwimmbad_xor_netz.svg':
                # Only +1 / −1 on each connection; w= is explained once in
                # the legend. Main example: (S,F,P)=(1,0,0) -> Ja (y=1).
                assert all(label.text in ('+1','−1') for label in labels),diagram
                all_text=[label.text for label in svg.findall(f'.//{ns}text')]
                for expected_text in ('AND','Σ + b','+0,5','Ja','y = 1'):
                    assert expected_text in all_text,(diagram,expected_text)
                # Bias labels reuse data-node IDs; select circles only. Some
                # neurons also show their rule name before the numeric output,
                # so locate the value inside each circle rather than relying on
                # the order of SVG elements.
                texts=svg.findall(f'.//{ns}text')
                for node_id,value in (('s','1'),('f','0'),('p','0'),('or','1'),('nand','1'),('no_exam','1')):
                    circles=svg.findall(f'.//{ns}circle[@data-node="{node_id}"]')
                    assert len(circles)==1,(diagram,node_id,len(circles))
                    circle=circles[0]
                    cx,cy,r=(float(circle.get(key)) for key in ('cx','cy','r'))
                    values=[el for el in texts if el.text==value and
                            el.get('x') is not None and el.get('y') is not None and
                            abs(float(el.get('x'))-cx)<r and
                            abs(float(el.get('y'))-cy)<r]
                    assert len(values)==1,(diagram,node_id,value,len(values))
                # Position labels consistently on their own connections:
                # 32% from each input; 50% from hidden neuron to output.
                segments={edge.get('data-edge'):edge for edge in svg.findall(f'.//{ns}line[@class="network-edge"]')}
                assert len(segments)==8,(diagram,len(segments))
                assert 'p-out' not in segments and 'p-no_exam' in segments
                for label in labels:
                    segment=segments[label.get('data-edge')]
                    t=.5 if label.get('data-edge').endswith('-out') else .32
                    x1,y1,x2,y2=(float(segment.attrib[k]) for k in ('x1','y1','x2','y2'))
                    offset=4.8 if '_mobil' in diagram else 6.
                    assert abs(float(label.get('x'))-(x1+(x2-x1)*t))<.7,diagram
                    assert abs(float(label.get('y'))-(y1+(y2-y1)*t+offset))<.7,diagram
                    assert label.get('text-anchor')=='middle',diagram
                nodes={circle.get('data-node'):circle for circle in svg.findall(f'.//{ns}circle')}
                assert {b.get('data-node') for b in bias_labels}=={'or','nand','no_exam','out'}
                for label in bias_labels:
                    circle=nodes[label.get('data-node')]
                    cx=float(circle.get('cx'))
                    bottom=float(circle.get('cy'))+float(circle.get('r'))
                    assert float(label.get('x'))==cx,(diagram,label.get('data-node'))
                    assert 20<float(label.get('y'))-bottom<38,diagram
                    assert label.get('text-anchor')=='middle',diagram

    regeln={
        'UND (AND)': [0,0,0,1],
        'ODER (OR)': [0,1,1,1],
        'NAND': [1,1,1,0],
        'XOR': [0,1,1,0],
    }
    for regel,erwartet in regeln.items():
        np.testing.assert_array_equal(u.logik_ausgaben(regel),erwartet)
    rejects(lambda:u.logik_ausgaben('unbekannt'))
    d=foto.projekt_laden();assert d.X.shape==(80,1280)
    assert len(d.val)==16 and len(d.test)==32
    exp=foto.vergleichen(d)
    a,b=exp['laeufe'];assert a['seed']==b['seed']==11
    assert len(a['ids'])==len(b['ids'])==16
    assert set(d.personen[a['ids']])=={'T1'}
    assert set(d.personen[b['ids']])=={'T1','T2'}
    for x in (a,b):
        assert set(x['ids']).isdisjoint(d.val) and set(x['ids']).isdisjoint(d.test)
        assert np.bincount(d.y[x['ids']]).tolist()==[8,8]
        assert x['netz'].hidden_layer_sizes==(16,)
    assert set(b['ids'][d.personen[b['ids']]=='T1'])<=set(a['ids'])
    rejects(lambda:foto.beispiele(exp,test=True))
    assert foto.projekt_test(exp,freigabe=False) is None
    result=foto.projekt_test(exp,begruendung='B wurde vor Testeinsicht anhand der Validierung gewählt.',freigabe=True)
    assert result['n_bilder']==32 and len(result['scores'])==1
    rejects(lambda:foto.vergleichen(d))
    rejects(lambda:foto.beispiele(exp,variante='A',test=True))
    # Imported own-photo path using a schema fixture, not a claim these are real photos.
    reference=(content/'ki_projekt/referenz_wildtiere.json').is_file()
    source=json.loads((content/'ki_projekt'/('referenz_wildtiere.json' if reference else 'foto_uebungsdaten.json')).read_text())
    if reference: assert d.klassen==['Leopard','Jaguar']
    by_id={x['id']:x for x in source['records']}
    records=[dict(by_id[id],group=str(group)) for id,group in zip(d.ids,d.personen)]
    doc=dict(source,synthetic=False,records=records)
    def load(doc):return foto.projekt_laden('EIGENE_DATEN',upload=SimpleNamespace(value=({'content':json.dumps(doc).encode()},)))
    own=load(doc);np.testing.assert_array_equal(own.X,d.X)
    rejects(lambda:load(dict(doc,synthetic=True)))
    rejects(lambda:load(dict(doc,records=records[:-1])))
    bad=copy.deepcopy(doc);bad['records'][0]['group']='V1';rejects(lambda:load(bad))
    repeated=foto.vergleichen(own,wiederholen=True);assert len(repeated['laeufe'])==6
    # Fremdtest: Modell eines anderen Tandems beurteilt die eigenen Klassen C und D.
    if reference:
        eigene=foto.projekt_laden('UEBUNG',['Violine','Bratsche'])
        assert eigene.klassen==['Violine','Bratsche']
        assert set(d.ids).isdisjoint(eigene.ids)
        foto.training_zeigen(exp)
    else:
        umbenannt=dict(doc,records=[dict(r,label={'Kreis':'Hund','Dreieck':'Katze'}[r['label']]) for r in records])
        eigene=foto.projekt_laden('EIGENE_DATEN',['Hund','Katze'],upload=SimpleNamespace(value=({'content':json.dumps(umbenannt).encode()},)))
    ft=foto.fremdtest(exp,eigene);assert ft['matrix'].shape==(2,2) and ft['matrix'].sum()==80 and 0.5<=ft['trennschaerfe']<=1
    rejects(lambda:foto.fremdtest(exp,eigene,variante='Z'))
    # Ziffernbeispiele: trainierte Netze müssen auf neuen Bildern deutlich besser als Raten sein.
    X,y,_,val=u._ziffern_daten();netz=u.ziffern(16);assert netz.score(X[val],y[val])>.9
    u.ziffer_durchs_netz(netz,0);rejects(lambda:u.ziffer_durchs_netz(netz,10**6))
    u.neuron_ziffern(0,1);rejects(lambda:u.neuron_ziffern(3,3))
    u.drei_rollen(100);rejects(lambda:u.drei_rollen(5))
    # Datenleck: Kopien der Trainingsbilder täuschen eine bessere Leistung vor als neue Bilder.
    if hasattr(u, '_leck_werte'):
        # Vertiefung nur in der 4. Klasse: Datenleck durch Testkopien.
        werte=u._leck_werte(40,16)[-1];assert werte[1]>werte[2]+.15,werte
        u.datenleck_versuch(100);rejects(lambda:u.datenleck_versuch(5))
    else:
        # Der Basisweg der 1. Klasse behandelt die drei Datenrollen,
        # aber enthält das zusätzliche Datenleck-Experiment nicht.
        assert content.parent.name == '1-klasse'
        assert not hasattr(u, 'datenleck_versuch')
    for regler in (u.ziffern_regler,u.ziffer_regler,u.xor_lernen_regler):regler()
    u.ziffern_vorschau()
    # Lernschritt-Diagramm ohne Matplotlib-Ausgabe: das Notebook soll auch nach
    # einem Klick funktionieren, wenn beim Start nur NumPy geladen wurde.
    lern_grafik=[]
    display_alt=u.display
    try:
        u.display=lambda obj:lern_grafik.append(obj)
        u._lern_bild(u._Lerner('AND',.2), {'x': (1,0)})
        # AND mit Lernrate 0.4: Nach 3 Korrekturen liegt die Grenze (x1 + x2 = 4.5)
        # ausserhalb des Bildes; die Grafik muss das erklären statt nichts Fettes zu zeigen.
        lerner=u._Lerner('AND',.4)
        while len(lerner.staende)-1<3: info=lerner.schritt()
        u._lern_bild(lerner, info)
        while len(lerner.staende)-1<4: info=lerner.schritt()
        u._lern_bild(lerner, info)
    finally:
        u.display=display_alt
    assert len(lern_grafik)==3
    assert '<svg' in lern_grafik[0].data and 'Aktuelle Grenze' in lern_grafik[0].data
    assert 'ausserhalb des Bildes' not in lern_grafik[0].data
    assert 'ausserhalb des Bildes' in lern_grafik[1].data and 'überall 0 aus' in lern_grafik[1].data
    assert 'ausserhalb des Bildes' not in lern_grafik[2].data and 'stroke-width="3"/>' in lern_grafik[2].data
    # Lernweg Neuron: Gatter konvergieren, XOR nie; ein Neuron löst XOR höchstens 3 von 4, vier versteckte Neuronen vollständig.
    for aufgabe in ('AND','OR','NAND','NOR'):
        w,b=u.perzeptron_lernen(aufgabe);assert np.all((u._EINGABEN@w+b>=0)==np.array(u._ZIELE[aufgabe]))
    w,b=u.perzeptron_lernen('XOR',runden=8);assert np.sum((u._EINGABEN@w+b>=0)==np.array(u._ZIELE['XOR']))<4
    rejects(lambda:u.perzeptron_lernen('XYZ'));rejects(lambda:u.perzeptron(aufgabe='XYZ'))
    u.neuron_vergleich();assert u.neuron_zeigen(1,1,1,1,-1.5)==1 and u.neuron_zeigen(1,0,1,1,-1.5)==0
    w,b=u.iris_neuron();assert w.shape==(2,)
    assert u.xor_lernen(1).score(u._EINGABEN,u._ZIELE['XOR'])<1 and u.xor_lernen(4).score(u._EINGABEN,u._ZIELE['XOR'])==1
    rejects(lambda:u.xor_lernen(0))
    # Gleiches Schaubild wie in der Doppellektion: drei veränderbare Eingaben,
    # Gewichte, Summe + Bias und Output. Ohne externe SVG-Datei / JS lauffähig.
    import base64, re
    import xml.etree.ElementTree as ET
    aufgezeichnet=[]
    original_display=u.display
    try:
        u.display=lambda widget: aufgezeichnet.append(widget)
        assert u.live_alltag() is None
    finally:
        u.display=original_display
    assert len(aufgezeichnet)==1
    controls=aufgezeichnet[0].children
    sliders=controls[3].children
    tabelle=controls[-1]
    checks=next(c for c in controls if isinstance(c,u.widgets.HBox)).children
    schaubild=next(c for c in controls if isinstance(c,u.widgets.HTML)
                   and 'data:image/svg+xml;base64,' in c.value)
    def grafikwerte():
        match=re.search(r'data:image/svg\+xml;base64,([^"]+)',schaubild.value)
        assert match, 'Das Schwimmbad-Schaubild fehlt'
        svg=base64.b64decode(match.group(1))
        xml=ET.fromstring(svg)
        assert xml.attrib['viewBox']=='0 0 760 330'
        return [node.text for node in xml.iter() if node.tag.endswith('text')]
    ursprung=schaubild.value
    assert '5/8 richtig' in tabelle.value
    assert all(w.value==v for w,v in zip(sliders,[2.,2.,-1.,-1.]))
    assert [c.value for c in checks]==[True,False,True]
    assert 'Ja' in grafikwerte() and '= +0' in grafikwerte()
    sliders[2].value=-4.
    assert '8/8 richtig' in tabelle.value
    assert schaubild.value!=ursprung
    assert 'Nein' in grafikwerte() and '= −3' in grafikwerte()
    assert any('−4'==value for value in grafikwerte())
    checks[2].value=False
    assert 'Ja' in grafikwerte() and '= +1' in grafikwerte()
    checks[0].value=False
    assert 'Nein' in grafikwerte() and '= −1' in grafikwerte()
    assert tabelle.value.count('<tr>')==9  # Kopfzeile + acht Situationen

    # DL3 Gatter-Experiment und DL4 XOR: dieselben Parameter für vier einzeln gezeichnete
    # Neuronen (00, 01, 10, 11), inklusive Ausgabe und Ziel.
    shown=[]
    original_display=u.display
    try:
        u.display=lambda widget: shown.append(widget)
        assert u.live_gatter('AND') is None
    finally:
        u.display=original_display
    assert len(shown)==1 and len(shown[0].children)==4
    gate=shown[0].children[0]
    w1,w2,b=shown[0].children[1].children
    table=shown[0].children[3]
    cards=shown[0].children[2]
    assert cards.value.count('data:image/svg+xml;base64,')==4
    assert cards.value.count('Fall ') == 4
    assert 'Gatter: AND' in cards.value and '4/4 richtig' in cards.value
    assert table.value.count('<tr>')==5  # Kopfzeile und vier Fälle.
    def minineuronen():
        matches=re.findall(r'data:image/svg\+xml;base64,([^"]+)',cards.value)
        assert len(matches)==4
        xmls=[ET.fromstring(base64.b64decode(encoded)) for encoded in matches]
        assert all(xml.attrib['viewBox']=='0 0 470 242' for xml in xmls)
        return [[node.text for node in xml.iter() if node.tag.endswith('text')]
                for xml in xmls]
    assert ['y = 0','Ziel 0 ✓'] == [
        value for value in minineuronen()[0] if value in ('y = 0','Ziel 0 ✓')]
    old_cards=cards.value
    w1.value=0.
    assert cards.value!=old_cards and '3/4 richtig' in cards.value
    assert 'y = 0' in minineuronen()[3]
    assert 'XOR' not in gate.options, 'DL3 must not teach XOR early'
    # DL4 uses the same reusable visualization, but exposes XOR explicitly.
    original_display=u.display
    try:
        u.display=lambda widget: shown.append(widget)
        assert u.live_gatter('XOR') is None
    finally:
        u.display=original_display
    xor_gate=shown[-1].children[0]
    xor_w1,xor_w2,xor_b=shown[-1].children[1].children
    xor_cards=shown[-1].children[2]
    assert xor_gate.value=='XOR' and 'XOR' in xor_gate.options
    assert 'Gatter: XOR' in xor_cards.value and '4/4 richtig' not in xor_cards.value
    assert xor_cards.value.count('data:image/svg+xml;base64,')==4
    xor_w1.value=3.
    assert 'Gatter: XOR' in xor_cards.value

    # Experiment 3: Auch der Lernschritt zeigt das bearbeitete Neuron;
    # nach dem Klick dieselbe Eingabe mit alten und neuen Gewichten.
    shown=[]
    original_display=u.display
    try:
        u.display=lambda widget: shown.append(widget)
        assert u.lernen_klick('AND', .2) is None
    finally:
        u.display=original_display
    assert len(shown)==1
    learning_view=shown[0].children[2]
    assert learning_view.value.count('data:image/svg+xml;base64,')==1
    shown[0].children[1].children[1].click()  # Ganze Runde: vier Beispiele
    assert learning_view.value.count('data:image/svg+xml;base64,')==2
    assert 'Vorher · Entscheidung' in learning_view.value
    assert 'Nachher · neue Gewichte' in learning_view.value
    # The state change is also verified through the old/new SVG neuron cards,
    # without requiring a public Python object return from the UI function.
    assert 'Nachher · neue Gewichte' in learning_view.value
    shown[0].children[1].children[2].click()  # Zurücksetzen
    assert learning_view.value.count('data:image/svg+xml;base64,')==1

    # Gemeinsamer Backendtest: DL3-Neuron, DL4-XOR-Limit und Lernen.
    ziel=[u._alltag_ziel(s,f,p) for s in (0,1) for f in (0,1) for p in (0,1)]
    assert list(u.alltagsneuron(1,1,-3,-.5))==ziel and list(u.alltagsneuron())!=ziel
    for aufgabe in ('AND','OR','NAND','NOR'):
        l=u._Lerner(aufgabe)
        while l.schritt():pass
        assert l.fertig and np.all((u._EINGABEN@l.w+l.b>=0)==np.array(u._ZIELE[aufgabe]))
    l=u._Lerner('XOR')
    while l.schritt():pass
    assert l.abgebrochen and not l.fertig
    l=u._Lerner('AND',.2);erste=[l.schritt() for _ in range(4)][3]
    assert erste['fehler']==1 and np.allclose(erste['w_neu'],[.4,.4]) and abs(erste['b_neu']+.3)<1e-9
    assert u.lernen_klick() is None;u.xor_problem();assert u.xor_versuch(1,1,-.5)<4
    z=u.xor_suche();assert z['AND'][4]>0 and z['XOR'][4]==0 and z['XOR'][3]>0
    # Freiwillige Ziffernexperimente müssen beim Öffnen nur Regler anzeigen.
    # Weder die Datensätze noch ein rechenintensives Modell dürfen vor dem
    # bewussten Klick auf «Modell berechnen» geladen / trainiert werden.
    def nicht_beim_start(*args, **kwargs):
        raise AssertionError('Teures Ziffernmodell beim Notebookstart berechnet')
    ziffern_alt, daten_alt, netz_alt = u.ziffern, u._ziffern_daten, u._netz_fuer
    try:
        u.ziffern = nicht_beim_start
        u._ziffern_daten = nicht_beim_start
        u._netz_fuer = nicht_beim_start
        u.ziffern_regler()
        u.ziffer_regler()
    finally:
        u.ziffern, u._ziffern_daten, u._netz_fuer = ziffern_alt, daten_alt, netz_alt
    for regler in (u.regler_alltag,u.neuron_rechner,u.lernen_regler,u.iris_regler,u.regler_xor):regler()
    u.frage('Test',['a','b'],0,'ok');rejects(lambda:u.frage('Test',['a'],2,'x'))
    foto.gruppen_zeigen(d);foto.bild_durchs_netz(exp,'B',0);foto.vorhersagen_zeigen(exp,'A')
    rejects(lambda:foto.bild_durchs_netz(exp,'B',99))
    print('PASS basis: XOR, 80-photo import, equal samples, group separation, final gate and optional repeats')

if __name__=='__main__':main()
