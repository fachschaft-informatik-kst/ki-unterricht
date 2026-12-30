"""Fotoimport für CPython und Pyodide. Training erfolgt in ki_projekt_tools.
Das Fotostudio extrahiert Merkmale, dieses Modul prüft und normiert sie.
"""
import base64
import hashlib
import io
import json
from math import comb
from pathlib import Path

import numpy as np
from PIL import Image
import ki_projekt_tools as ki

PIPELINE = 'mobilenet-v2-050-224-rgb-whitepad-v1'


def gespeicherte_uploads():
    """Bereits gesicherte Fotostudio-JSONs aus diesem Notebook wiederverwenden.

    Die Kursseite stellt diese Dateien beim erneuten Öffnen bereit. Sie werden
    nicht automatisch eingelesen oder trainiert: DATEIEN explizit setzen.
    Nach einem Gerätewechsel zuerst den Kursstand als ZIP wiederherstellen.
    """
    folder = Path('/home/pyodide/ki-uploads')
    if not folder.is_dir():
        return []
    return [str(file) for file in sorted(folder.iterdir())
            if file.is_file() and not file.is_symlink() and file.suffix.lower() == '.json']


def fotostudio():
    folder = Path(__file__).parent
    page = (folder / 'fotostudio.html').read_text(encoding='utf-8')
    core = (folder / 'fotostudio_core.js').read_text(encoding='utf-8')
    page = page.replace('<script src="fotostudio_core.js"></script>', '<script>' + core + '</script>')
    ki.download(page, 'fotostudio.html', 'text/html')


def daten_laden(modus='UEBUNG', klassen=None, train=None, val=None,
                test=None, dateien=(), upload=None, profil='basis'):
    # The old geometric fixture is available only to internal technical tests.
    legacy = profil == 'vertiefung'
    if klassen is None:
        klassen = ('Kreis', 'Dreieck') if legacy else ('Leopard', 'Jaguar')
    if train is None: train = ('G01','G02','G03','G04') if legacy else ('T1','T2')
    if val is None: val = ('G05','G06') if legacy else ('V1',)
    if test is None: test = ('G07','G08') if legacy else ('P1','P2')
    ki.pruefe(modus in ('UEBUNG', 'EIGENE_DATEN', 'ERSATZ'), 'Modus: UEBUNG, EIGENE_DATEN oder ERSATZ.')
    if modus in ('UEBUNG', 'ERSATZ'):
        if legacy:
            name = 'foto_uebungsdaten.json'
        else:
            pairs = {frozenset(('Leopard','Jaguar')):'wildtiere', frozenset(('Violine','Bratsche')):'instrumente'}
            pair = pairs.get(frozenset(klassen))
            ki.pruefe(pair is not None, 'Übungsdaten: Leopard/Jaguar; Instrumente nur als Fremdmodellreferenz.')
            name = f'referenz_{pair}.json'
        dateien = [Path(__file__).with_name(name)]
        upload = None
    docs = [json.loads(Path(p).read_text(encoding='utf-8')) for p in dateien]
    if upload is not None:
        values = upload.value.values() if isinstance(upload.value, dict) else upload.value
        docs += [json.loads(bytes(f['content']).decode('utf-8')) for f in values]
    ki.pruefe(bool(docs), 'JSON-Dateien aus dem Fotostudio auswählen.')
    ki.pruefe(profil in ('basis', 'vertiefung'), 'Profil: basis oder vertiefung.')
    if profil == 'basis':
        ki.pruefe(len(klassen)==2, 'Im Projekt genau zwei Klassen wählen.')
    by_id = {}
    for doc in docs:
        ki.pruefe(doc.get('schema') == 'fotostudio-v1' and doc.get('pipeline') == PIPELINE,
                  'Nur Dateien derselben Fotostudio-Pipeline kombinieren.')
        if modus == 'EIGENE_DATEN':
            ki.pruefe(not doc.get('synthetic', False), 'Übungsdaten sind keine eigenen Fotos. UEBUNG oder ERSATZ verwenden.')
        for r in doc.get('records', []):
            ki.pruefe(all(isinstance(r.get(k), str) and r[k].strip() for k in ['id','group','label','source','filename']),
                      'Bild-ID, Gruppe, Klasse, Quelle oder Dateiname fehlt.')
            if r['id'] in by_id:
                ki.pruefe(r == by_id[r['id']], 'Widersprüchliche Bild-ID.')
            by_id[r['id']] = r
    ki.pruefe(2 <= len(klassen) <= 4 and len(set(klassen)) == len(klassen), '2–4 eindeutige Klassen wählen.')
    records = sorted(by_id.values(), key=lambda r:r['id'])
    ki.pruefe(bool(records) and set(r['label'] for r in records) == set(klassen),
              'Klassenliste muss genau den Klassen der importierten Sammlung entsprechen.')
    X = np.asarray([r.get('features', []) for r in records], dtype=np.float32)
    ki.pruefe(X.shape == (len(records),1280) and np.isfinite(X).all(), 'Je Bild 1280 endliche Merkmale erforderlich.')
    norms = np.linalg.norm(X,axis=1,keepdims=True)
    ki.pruefe(np.all(norms>0), 'Leerer Merkmalsvektor.')
    ki.pruefe(len({hashlib.sha256(row.tobytes()).hexdigest() for row in X}) == len(X),
              'Identische Bildmerkmale: Kopien entfernen und Gruppenzuordnung prüfen.')
    X = X / norms  # per-image L2 normalization; no fit on validation or test
    previews=[]
    for r in records:
        value=r.get('preview','')
        ki.pruefe(value.startswith('data:image/png;base64,') and len(value)<100000, 'PNG-Vorschau fehlt oder ist zu gross.')
        with Image.open(io.BytesIO(base64.b64decode(value.split(',',1)[1],validate=True))) as im:
            ki.pruefe(im.size == (64,64), 'Vorschau muss 64 × 64 Pixel haben.')
            previews.append(np.asarray(im.convert('RGB')))
    y=np.array([klassen.index(r['label']) for r in records]);gruppen=np.array([r['group'] for r in records])
    for role in [train,val,test]:
        ki.pruefe(len(role)>=(1 if profil=='basis' else 2) and len(set(role))==len(role), 'Datengruppen fehlen oder sind doppelt; Datenplan prüfen.')
        for g in role:
            ki.pruefe(set(y[gruppen==g])==set(range(len(klassen))), f'{g}: mindestens eine Klasse fehlt.')
    ki.pruefe(len(train)>=(2 if profil=='basis' else 4), 'Zu wenige Trainingsgruppen für dieses Profil.')
    ki.pruefe(set(train).isdisjoint(val) and set(train).isdisjoint(test) and set(val).isdisjoint(test), 'Datengruppen müssen getrennt sein.')
    ki.pruefe(set(gruppen)==set(train)|set(val)|set(test), 'Jede Datengruppe genau einer Rolle zuordnen.')
    if profil == 'basis':
        for g in list(train)+list(val)+list(test):
            for c in range(2):
                ki.pruefe(np.sum((gruppen==g)&(y==c)) == 8,
                          f'{g}/{klassen[c]}: im Projekt genau 8 verschiedene Fotos verwenden.')
    checksum=hashlib.sha256(json.dumps(records,sort_keys=True).encode()).hexdigest()
    for a in [X,y,gruppen]:a.flags.writeable=False
    d=ki.Daten(X,y,gruppen,[r['id'] for r in records],list(klassen),tuple(train),tuple(val),tuple(test),
               np.flatnonzero(np.isin(gruppen,val)),np.flatnonzero(np.isin(gruppen,test)),modus,checksum)
    d.bilder=np.array(previews)
    d.provenienz=dict(pipeline=PIPELINE,normalisierung='L2 je Bild',vortrainiert='MobileNet V2 alpha=0.5; eingefroren',
                     tfjs='4.22.0',mobilenet='2.1.1',
                     bilder=[{k:r[k] for k in ['id','group','label','source','filename']} for r in records])
    print(f'{modus}: {len(X)} Bilder, {len(klassen)} Klassen (die Labels), 1280 feste Merkmale pro Bild.')
    if modus != 'EIGENE_DATEN':
        print('Interne synthetische Testdaten.' if legacy else 'Commons-Referenzfotos: Exemplaridentität der Gruppen nicht geprüft; technische Lern- und Auswertungsdemo, kein Nachweis des Effekts von Exemplarvielfalt.')
    print('Gruppe | '+' | '.join(klassen))
    for g in list(train)+list(val):print(g,'|',' | '.join(str(int(np.sum((gruppen==g)&(y==c)))) for c in range(len(klassen))))
    return d


def projekt_laden(modus='UEBUNG', klassen=('Leopard','Jaguar'), dateien=(), upload=None):
    """80 Fotos: zwei Klassen, fünf unabhängige Gruppen, acht Bilder je Klasse/Gruppe."""
    return daten_laden(modus,klassen,train=('T1','T2'),val=('V1',),test=('P1','P2'),
                       dateien=dateien,upload=upload,profil='basis')


def gruppen_zeigen(daten, je=3):
    """Je Klasse und Trainings-/Validierungsgruppe einige Vorschauen; Testgruppen bleiben verdeckt."""
    import matplotlib.pyplot as plt
    gruppen=list(daten.train_personen)+list(daten.val_personen)
    fig,axes=plt.subplots(len(daten.klassen),len(gruppen)*je,figsize=(1.5*len(gruppen)*je,1.9*len(daten.klassen)),squeeze=False)
    for c,label in enumerate(daten.klassen):
        for g,gruppe in enumerate(gruppen):
            ids=np.flatnonzero((daten.y==c)&(daten.personen==gruppe))[:je]
            for k,i in enumerate(ids):
                ax=axes[c][g*je+k];ki._bild_zeigen(ax,daten,i);ax.axis('off')
                rolle='Training' if gruppe in daten.train_personen else 'Validierung'
                ax.set_title(f'{label}\n{gruppe}',fontsize=9,color=ki.DATENFARBEN[rolle],bbox=dict(facecolor=ki.DATENFARBEN_HELL[rolle],edgecolor='none',pad=3))
    fig.suptitle('Training T1/T2, Validierung V1 · '+('eigene Fotos' if daten.modus=='EIGENE_DATEN' else 'Referenzfotos'))
    plt.tight_layout();plt.show()
    print('Bei eigenen Fotos: gleiche Gruppe = dasselbe Exemplar, andere Gruppe = anderes Exemplar. Bei Referenzfotos ist die Exemplaridentität nicht geprüft.')
    print('P1/P2 bleiben bis zum Abschlusstest ungezeigt.')


def bild_durchs_netz(exp, variante='B', nr=0):
    """Ein V1-Bild, echte normierte Eingaben, Aktivierungen und Modellwerte."""
    import matplotlib.pyplot as plt
    d=exp['daten']
    ki.pruefe(0<=nr<len(d.val), f'nr: Zahl von 0 bis {len(d.val)-1}.')
    runs=[r for r in exp['laeufe'] if r['variante']==variante]
    ki.pruefe(bool(runs),'Variante A oder B wählen.')
    i=d.val[nr];netz=runs[0]['netz'];x=d.X[i]
    aktiv=np.maximum(0, x @ netz.coefs_[0] + netz.intercepts_[0])
    probs=netz.predict_proba(x[None,:])[0]
    guess=int(np.argmax(probs));ok=guess==d.y[i]
    fig,axes=plt.subplots(2,2,figsize=(9,6.5),gridspec_kw=dict(width_ratios=[1,1.6]))
    ki._bild_zeigen(axes[0,0],d,i);axes[0,0].axis('off')
    axes[0,0].set_title(f'1 · Bild aus V1 (Nr. {nr})\nLabel: {d.klassen[d.y[i]]}',fontsize=11)
    axes[0,1].bar(np.arange(1,len(x)+1),x,width=1,color='#30628c')
    quelle='MobileNet · fest'
    axes[0,1].set(title=f'2 · {len(x)} Eingaben ({quelle})',xlabel='Merkmal Nr.',ylabel='Wert (normiert)')
    axes[1,0].bar(np.arange(1,len(aktiv)+1),aktiv,color='#176c63')
    axes[1,0].set(title=f'3 · Kleines Netz: {len(aktiv)} Neuronen',xlabel='Neuron Nr.',ylabel='Aktivierung (ReLU)')
    axes[1,0].set_xticks([1,4,8,12,16] if len(aktiv)==16 else np.arange(1,len(aktiv)+1))
    axes[1,1].barh(d.klassen,probs*100,color=['#176c63' if j==guess else '#c9d3d6' for j in range(len(d.klassen))])
    axes[1,1].set(xlim=(0,100),xlabel='Modellwert (%)',title='4 · Ausgabe: Klassenwerte')
    for j,v in enumerate(probs*100):
        axes[1,1].text(min(float(v)+2,94),j,f'{v:.0f} %',va='center',fontsize=9)
    fig.suptitle(f'Variante {variante} · Ein Bild durch das trainierte Netz',weight='bold')
    plt.tight_layout();plt.show()
    print(f'Label: {d.klassen[d.y[i]]} · Vorhersage: {d.klassen[guess]} ({probs[guess]:.0%}) · '+('richtig' if ok else 'Fehler'))
    print('Erste acht Eingabewerte:',np.round(x[:8],4))
    print('Aktivierungen der Neuronen:',np.round(aktiv,4))
    print('Beim binären Modell entstehen die zwei Klassenwerte aus einer Sigmoid-Ausgabe. Der Modellwert ist keine Garantie für eine richtige Vorhersage.')


def training_zeigen(exp):
    """Bereits aufgezeichnetes Training darstellen; kein neues Training und kein Testzugriff."""
    import matplotlib.pyplot as plt
    fig,axes=plt.subplots(1,2,figsize=(9,3.5))
    seed=exp['einstellungen']['seeds'][0]
    for name,marker in [('A','o'),('B','s')]:
        run=next((r for r in exp['laeufe'] if r['variante']==name and r['seed']==seed),None)
        if run is None:
            continue
        h=np.asarray(run['verlauf'])
        axes[0].plot(h[:,0],h[:,1],marker=marker,ls='-' if name=='A' else '--',markersize=3,color=ki.DATENFARBEN['Training'],label=name)
        axes[1].plot(h[:,0],h[:,2]*100,marker=marker,ls='-' if name=='A' else '--',markersize=3,color=ki.DATENFARBEN['Training'],label=name)
    axes[0].set(title='Lernfehler',xlabel='Epoche',ylabel='Fehlerwert')
    axes[1].set(title='Richtige Trainingsvorhersagen',xlabel='Epoche',ylabel='Trefferquote (%)',ylim=(0,105))
    for ax in axes:
        ax.grid(alpha=.2);ax.legend(title='Variante')
    fig.suptitle(f'Wie das kleine Netz lernt · Startwert {seed}',weight='bold')
    plt.tight_layout();plt.show()
    print('Eine Epoche ist hier ein Durchgang über die Trainingsbilder. Gewichte und Bias werden angepasst; die 1280 Eingabewerte bleiben fest.')
    print('Der Verlauf zeigt nur Training, nicht den unabhängigen Abschlusstest. Eine sinkende Fehlerfunktion bedeutet nicht automatisch gute Vorhersagen bei neuen Exemplaren.')


def vorhersagen_zeigen(exp, variante='B'):
    """Alle Validierungsbilder mit Klasse, Vorhersage und Modellwert."""
    import matplotlib.pyplot as plt
    d=exp['daten']
    runs=[r for r in exp['laeufe'] if r['variante']==variante]
    ki.pruefe(bool(runs),'Variante A oder B wählen.')
    probs=runs[0]['netz'].predict_proba(d.X[d.val]);pred=probs.argmax(axis=1);sure=probs.max(axis=1)
    spalten=8;zeilen=-(-len(d.val)//spalten)
    fig,axes=plt.subplots(zeilen,spalten,figsize=(1.9*spalten,2.4*zeilen),squeeze=False)
    for ax in axes.ravel():ax.axis('off')
    for ax,j,i in zip(axes.ravel(),range(len(d.val)),d.val):
        ki._bild_zeigen(ax,d,i)
        ok=pred[j]==d.y[i]
        ax.set_title(f"Nr. {j} · {'✓' if ok else '✗'} {d.klassen[d.y[i]]}\nNetz: {d.klassen[pred[j]]} ({sure[j]:.0%})",fontsize=9,color=ki.DATENFARBEN['Validierung'],bbox=dict(facecolor=ki.DATENFARBEN_HELL['Validierung'],edgecolor='none',pad=3))
    fig.suptitle(f'Alle {len(d.val)} Validierungsbilder · Variante {variante} · ✓ richtig, ✗ Fehler')
    plt.tight_layout();plt.show()
    unsicher=int(np.argmin(sure))
    print(f'{int(np.sum(pred==d.y[d.val]))} von {len(d.val)} richtig. Unsicherstes Bild: Nr. {unsicher} ({d.klassen[d.y[d.val[unsicher]]]}, Modellwert {sure[unsicher]:.0%}).')
    print('Titel: Bildnummer und Label (tatsächliche Klasse), zweite Zeile = Vorhersage des Netzes mit Modellwert.')
    print('Keine Fehler: nicht erfinden. Auch dann Grenzen der Daten benennen.')


def parameter_pruefen(neuronen, lernrate, startwert):
    ki.pruefe(isinstance(neuronen, (int, np.integer)) and not isinstance(neuronen, bool) and 4 <= neuronen <= 32,
               'Neuronenzahl: eine ganze Zahl von 4 bis 32.')
    ki.pruefe(isinstance(lernrate, (int, float)) and .001 <= lernrate <= .03,
               'Lernrate: Zahl von 0.001 bis 0.03 (Dezimalpunkt).')
    ki.pruefe(startwert in (11,22,33) and isinstance(startwert, (int, np.integer)),
               'Startwert 11, 22 oder 33 wählen.')


def vergleichen(daten, wiederholen=False, neuronen=16, lernrate=.003, startwert=11, feste_auswahl=False):
    """Gleiche Bildzahl und identische Einstellungen für A und B.
    Für neue Projekte feste_auswahl=True: Bildauswahl bleibt auch bei anderem Startwert gleich.
    Standard ohne Option bleibt kompatibel mit älteren Referenzprotokollen.
    """
    ki.pruefe(len(daten.klassen)==2, 'Vergleich mit genau zwei Klassen.')
    parameter_pruefen(neuronen, lernrate, startwert)
    return ki.experiment_starten(daten,weg='vielfalt',bilder_pro_klasse=8,
        wenige_personen=daten.train_personen[:1],neuronen=neuronen,epochen=60,
        lernrate=lernrate,seeds=(11,22,33) if wiederholen else (startwert,),
        auswahl_startwert=11 if feste_auswahl else None)


def parameter_erkunden(neuronen=8, lernrate=.003, startwert=11):
    """Zwei Netze auf denselben Wildtier-Trainingsbildern; nur einen Parameter ändern."""
    import matplotlib.pyplot as plt
    parameter_pruefen(neuronen, lernrate, startwert)
    basis=(16,.003,11)
    wahl=(neuronen,lernrate,startwert)
    ki.pruefe(sum(a!=b for a,b in zip(basis,wahl))==1,
               'Ändern Sie gegenüber 16 / 0.003 / 11 genau eine Einstellung.')
    d=projekt_laden('UEBUNG', ['Leopard','Jaguar'])
    ids=ki._auswahl(d,d.train_personen,8,2037)
    fig,axes=plt.subplots(1,2,figsize=(9,3.6))
    for titel,werte,marker in [('Ausgang',basis,'o'),('Änderung',wahl,'s')]:
        h,lr,seed=werte
        netz,verlauf=ki._trainieren(d,ids,h,60,lr,seed)
        axes[0].plot(verlauf[:,0],verlauf[:,1],marker=marker,markersize=3,label=titel,color=ki.DATENFARBEN['Training'])
        axes[1].plot(verlauf[:,0],verlauf[:,2]*100,ls='--',marker=marker,markersize=3,label=titel+' Training',color=ki.DATENFARBEN['Training'])
        axes[1].plot(verlauf[:,0],verlauf[:,3]*100,marker=marker,markersize=3,label=titel+' V1',color=ki.DATENFARBEN['Validierung'])
        print(f'{titel}: {h} Neuronen · Lernrate {lr:g} · Startwert {seed} | Lernfehler {verlauf[0,1]:.3f} → {verlauf[-1,1]:.3f} | Training {netz.score(d.X[ids],d.y[ids]):.1%} · V1 {netz.score(d.X[d.val],d.y[d.val]):.1%}')
    axes[0].set(title='Lernfehler',xlabel='Epoche')
    axes[1].set(title='Training und Validierung',xlabel='Epoche',ylabel='Richtig (%)',ylim=(0,105))
    for ax in axes:ax.grid(alpha=.2);ax.legend(fontsize=8)
    plt.tight_layout();plt.show()
    print('Gleiche 16 Trainingsbilder (Variante B), gleiche V1-Bilder, 60 Epochen. Nur eine Einstellung verändert. P1/P2 bleiben unbenutzt.')


def startwerte_pruefen(exp):
    """Nur V1: Wiederholung mit gleicher Konfiguration und derselben Bildauswahl."""
    e=exp['einstellungen']
    ki.pruefe(not exp['daten'].test_verwendet, 'Nach dem Abschlusstest nicht weiter trainieren.')
    wiederholung=vergleichen(exp['daten'],wiederholen=True,
        neuronen=e['varianten'][0]['neuronen'],lernrate=e['lernrate'],
        startwert=e['seeds'][0],feste_auswahl=True)
    exp['startwertvergleich']=[dict(variante=r['variante'],seed=r['seed'],train=r['train'],val=r['val']) for r in wiederholung['laeufe']]
    vergleich_zeigen(wiederholung)
    for r in exp['startwertvergleich']:
        print(f"Startwert {r['seed']} · {r['variante']}: V1 {r['val']:.1%}")
    print(f"Für den Abschlusstest bleibt der vorher festgelegte Startwert {e['seeds'][0]} massgebend.")
    return wiederholung


def vergleich_zeigen(exp):
    import matplotlib.pyplot as plt
    runs=exp['laeufe'];n=len(exp['einstellungen']['seeds'])
    fig,ax=plt.subplots(figsize=(7,4))
    zeilen=[]
    for i,name in enumerate(('A','B')):
        vals=[r['val']*100 for r in runs if r['variante']==name]
        train=float(np.mean([r['train']*100 for r in runs if r['variante']==name]))
        ax.bar(i,np.mean(vals),color=ki.DATENFARBEN['Validierung'],width=.55)
        if n>1:ax.scatter(np.full(n,i),vals,c='black',zorder=3)
        ax.hlines(train,i-.35,i+.35,colors=ki.DATENFARBEN['Training'],linestyles='--',zorder=4)
        ax.text(i+.37,train,f'Training\n{train:.0f} %',va='center',fontsize=9)
        ax.text(i,np.mean(vals)+3,f'{np.mean(vals):.1f} %',ha='center',bbox=dict(fc='white',ec='none',pad=1),zorder=5)
        zeilen.append((name,train,float(np.mean(vals))))
    ax.set(xticks=[0,1],xticklabels=['A: ein Exemplar','B: zwei Exemplare'],ylim=(0,110),xlim=(-.55,1.95),
           ylabel='Richtige Vorhersagen (%)',title=f'Validierung · {len(exp["daten"].val)} Bilder · '+('ein Lauf' if n==1 else 'Mittelwert und einzelne Läufe'))
    ax.axhline(50,ls=':',c='#52656a');ax.text(.5,52,'Immer dieselbe Klasse: 50 %',ha='center',fontsize=9)
    plt.tight_layout();plt.show()
    for name,train,val in zeilen:print(f'{name}: Training {train:.0f} % · Validierung {val:.0f} % · Abstand {train-val:+.0f} Prozentpunkte')
    print('Blau, gestrichelt: Training (bekannte Bilder). Gold: Validierung (V1, neue Exemplare). Ein grosser Abstand heisst: Das Netz erkennt Gesehenes besser als Neues (Überanpassung).')
    e=exp['einstellungen']
    print(f"Beide Varianten: 8 Trainingsbilder pro Klasse · {e['varianten'][0]['neuronen']} Neuronen · Lernrate {e['lernrate']:g} · {e['epochen']} Epochen · Startwert(e) {e['seeds']}.")
    print('A: 8 Fotos aus T1. B: je 4 aus T1 und T2. Validierung: nur V1.')
    if exp['daten'].modus != 'EIGENE_DATEN':print('Referenzgruppen: keine gesicherte Exemplaridentität. Keine kausale Aussage über Exemplarvielfalt.')
    print('Ein Lauf und eine Validierungsgruppe: eine Beobachtung, kein Beweis allgemeiner Überlegenheit.')


def beispiele(exp, variante='B', test=False, nummern=None):
    """Maximal drei Fehler, ansonsten richtige Beispiele ausdrücklich als solche."""
    import matplotlib.pyplot as plt
    d=exp['daten']
    if test:
        ki.pruefe(exp['test'] is not None, 'Zuerst die Auswahl begründen und den Abschlusstest freigeben.')
        ki.pruefe(variante==exp['test']['variante'], 'Nach Testeinsicht nur die festgelegte Variante betrachten.')
    runs=[r for r in exp['laeufe'] if r['variante']==variante]
    ki.pruefe(bool(runs),'Variante A oder B wählen.')
    ids=d.test if test else d.val
    probs=runs[0]['netz'].predict_proba(d.X[ids]);pred=probs.argmax(axis=1)
    wrong=np.flatnonzero(pred!=d.y[ids]);right=np.flatnonzero(pred==d.y[ids])
    if nummern is None:
        chosen=np.r_[wrong[:3],right[:max(0,3-len(wrong))]]
    else:
        ki.pruefe(isinstance(nummern,(list,tuple)) and 1 <= len(nummern) <= 3
                  and all(isinstance(j,int) and not isinstance(j,bool) and 0 <= j < len(ids) for j in nummern)
                  and len(set(nummern)) == len(nummern), f'Wählen Sie 1 bis 3 verschiedene Bildnummern von 0 bis {len(ids)-1}.')
        chosen=nummern
    fig,axes=plt.subplots(1,len(chosen),figsize=(max(3,3*len(chosen)),3.5),squeeze=False)
    for ax,j in zip(axes[0],chosen):
        ki._bild_zeigen(ax,d,ids[j]);ax.axis('off')
        ax.set_title(f'{"✗ Fehler" if pred[j]!=d.y[ids[j]] else "✓ Richtig"}\n{d.personen[ids[j]]} · Bild Nr. {j}\nLabel: {d.klassen[d.y[ids[j]]]}\nNetz: {d.klassen[pred[j]]} ({probs[j,pred[j]]:.0%})',fontsize=10,color=ki.DATENFARBEN['Test' if test else 'Validierung'],bbox=dict(facecolor=ki.DATENFARBEN_HELL['Test' if test else 'Validierung'],edgecolor='none',pad=3))
    fig.suptitle(('Abschlusstest' if test else 'Validierung')+f' · Variante {variante} · erster festgelegter Lauf')
    plt.tight_layout();plt.show()
    print(f'{len(wrong)} Fehlvorhersagen von {len(ids)} Bildern. '+('Gezeigt: zuerst Fehler, sonst richtige Beispiele.' if nummern is None else 'Gezeigt: ausgewählte Bildnummern.'))
    print('Falls keine Fehler auftreten: Grenzen benennen, keine Fehler erfinden.')


def projekt_test(exp, variante='B', begruendung='', freigabe=False):
    result=ki.abschlusstest(exp,variante,begruendung,freigabe)
    if result is not None:
        print(f"Modellwahl: {result['variante']} · Begründung: {result['begruendung']}")
        if 'gruppenwerte' in result:
            import matplotlib.pyplot as plt
            gruppen = result['gruppenwerte']
            werte = [result['mittelwert'], gruppen['P1']['mittelwert'], gruppen['P2']['mittelwert']]
            fig, ax = plt.subplots(figsize=(6,3))
            bars = ax.bar(['P1/P2 gesamt (32)', 'P1 (16)', 'P2 (16)'],
                          np.array(werte)*100, color=ki.DATENFARBEN['Test'])
            ax.bar_label(bars, labels=[f'{v:.1%}' for v in werte], padding=3)
            ax.set(ylim=(0,110), ylabel='Richtige Vorhersagen (%)', title='Abschlusstest · festgelegte Variante')
            plt.tight_layout();plt.show()
        beispiele(exp,variante,test=True)
    return result


def fremdtest(exp, eigene, variante=None):
    """Das nachtrainierte Modell eines anderen Tandems beurteilt die eigenen Klassen (C und D)."""
    import matplotlib.pyplot as plt
    fremd=exp['daten']
    ki.pruefe(len(eigene.klassen)==2 and len(fremd.klassen)==2,'Fremdtest mit je genau zwei Klassen.')
    if variante is None:variante=exp['test']['variante'] if exp.get('test') else 'B'
    runs=[r for r in exp['laeufe'] if r['variante']==variante]
    ki.pruefe(bool(runs),'Variante A oder B wählen.')
    netz=runs[0]['netz']
    probs=netz.predict_proba(eigene.X);pred=probs.argmax(axis=1);sicher=probs.max(axis=1)
    n=len(pred);M=np.array([[int(np.sum((eigene.y==c)&(pred==k))) for k in range(2)] for c in range(2)])
    gerade=M[0,0]+M[1,1];gekreuzt=M[0,1]+M[1,0]
    trenn=max(gerade,gekreuzt)/n;best=(0,1) if gerade>=gekreuzt else (1,0)
    farben=['#176c63','#be572b']
    fig,axes=plt.subplots(1,2,figsize=(13,3.8),gridspec_kw=dict(width_ratios=[1,1.7]))
    ax=axes[0]
    for c in range(2):
        anteil=M[c]/M[c].sum()*100
        ax.barh(c,anteil[0],color=farben[0]);ax.barh(c,anteil[1],left=anteil[0],color=farben[1])
        for k in range(2):
            if anteil[k]>=8:ax.text(anteil[:k].sum()+anteil[k]/2,c,f'{anteil[k]:.0f} %',ha='center',va='center',color='white',weight='bold')
    ax.set(yticks=[0,1],yticklabels=[f'Ihre Klasse\n{k}' for k in eigene.klassen],xlim=(0,100),xlabel='Vorhersage des fremden Modells (%)',
           title=f'{n} eigene Bilder · Modell «{variante}» des anderen Tandems')
    ax.invert_yaxis()
    ax.legend(handles=[plt.Rectangle((0,0),1,1,color=farben[k]) for k in range(2)],labels=[f'sagt «{k}»' for k in fremd.klassen],loc='lower center',bbox_to_anchor=(.5,-.5),ncol=2,fontsize=9)
    axes[1].axis('off');sub=axes[1].get_subplotspec().subgridspec(2,4,wspace=.05,hspace=.55)
    for c in range(2):
        ids=np.flatnonzero(eigene.y==c)[:4]
        for j,i in enumerate(ids):
            a=fig.add_subplot(sub[c,j]);a.imshow(eigene.bilder[i]);a.axis('off')
            a.set_title(f'{eigene.klassen[c]}\nModell: {fremd.klassen[pred[i]]} ({sicher[i]:.0%})',fontsize=8,color=farben[pred[i]])
    plt.tight_layout();plt.show()
    print(f'Fremdes Modell: {fremd.klassen[0]} oder {fremd.klassen[1]}. Ihre Klassen: {eigene.klassen[0]} und {eigene.klassen[1]}.')
    print('Zeile = Ihre Klasse, Spalte = Vorhersage des fremden Modells:')
    print(f'{"":14s}'+''.join(f'{"sagt "+k:>16s}' for k in fremd.klassen))
    for c in range(2):print(f'{eigene.klassen[c]:14s}'+''.join(f'{M[c,k]:16d}' for k in range(2)))
    zufall=sum(comb(n,k)*max(k,n-k) for k in range(n+1))/2**n/n  # Erwartung der Trennschärfe bei reinem Raten
    print(f'Trennschärfe: {trenn:.0%} (Zuordnung {eigene.klassen[0]} → {fremd.klassen[best[0]]}, {eigene.klassen[1]} → {fremd.klassen[best[1]]}). Reines Raten ergäbe bei {n} Bildern im Mittel etwa {zufall:.0%}, nicht 50 %.')
    print(f'Mittlerer Modellwert: {sicher.mean():.0%}; {int(np.sum(sicher>=.9))} von {n} Bildern mit mindestens 90 %.')
    if trenn>=.9:print('Das fremde Modell trennt Ihre Klassen fast vollständig, obwohl es sie nie gelernt hat. Prüfen Sie, woran: Gegenstand, Form, Farbe, Hintergrund oder Licht?')
    elif trenn>=.65:print('Das fremde Modell trennt Ihre Klassen teilweise. Bei wenigen Bildern kann auch Zufall so aussehen. Welche Bilder gehen schief, und was haben sie gemeinsam?')
    else:print('Das fremde Modell trennt Ihre Klassen kaum besser als Raten. Es hat diese Unterscheidung nie gelernt.')
    print('Das Modell kann nur zwischen seinen zwei Klassen wählen; «weder noch» kennt es nicht. Ein hoher Modellwert heisst nicht, dass es sich auskennt.')
    return dict(variante=variante,matrix=M,trennschaerfe=float(trenn),zuordnung=best,mittlerer_modellwert=float(sicher.mean()))


def protokoll_laden(upload):
    """Read exactly one original protocol from the upload widget (ipywidgets 7/8)."""
    values = list(upload.value.values()) if isinstance(upload.value, dict) else list(upload.value)
    ki.pruefe(len(values) == 1, 'Genau ein originales Versuchsprotokoll.json auswählen.')
    doc = json.loads(bytes(values[0]['content']).decode('utf-8'))
    ki.pruefe(isinstance(doc, dict) and isinstance(doc.get('klassen'), list) and
               len(doc['klassen']) == 2 and all(isinstance(x,str) and x.strip() for x in doc['klassen']),
               'Kein gültiges Bildprojekt-Protokoll.')
    ki.pruefe(isinstance(doc.get('abschlusstest'), dict), 'Originalprojekt muss bereits getestet sein.')
    return doc


def fremdmodell_wiederherstellen(daten, protokoll):
    """Rebuild the originally selected model; reject mismatched inputs before fitting."""
    ki.pruefe(daten.klassen == protokoll.get('klassen'), 'Klassen oder Reihenfolge stimmen nicht mit dem Protokoll überein.')
    ki.pruefe(daten.checksum == protokoll.get('daten_sha256'), 'Fotostudio-JSON passt nicht zum Protokoll (Prüfsumme).')
    e = protokoll['einstellungen']
    varianten = e['varianten']
    ki.pruefe(e['weg'] == 'vielfalt' and e['epochen'] == 60 and e.get('daten_seed',2026)==2026
              and len(e['seeds']) == 1 and len(varianten) == 2 and
              [v['name'] for v in varianten] == ['A','B'] and
              [v['personen'] for v in varianten] == [['T1'], ['T1','T2']] and
              all(v['bilder_pro_klasse']==8 for v in varianten) and
              varianten[0]['neuronen']==varianten[1]['neuronen'],
              'Versuchsaufbau entspricht nicht dem Bildprojekt.')
    ki.pruefe(e.get('auswahl_startwert') in (None,11), 'Unbekannte Bildauswahlregel.')
    original = protokoll['abschlusstest']
    ki.pruefe(original['variante'] in ('A','B') and len(original['begruendung'].strip())>=30,
              'Originale Modellwahl oder Begründung fehlt.')
    exp = vergleichen(daten, neuronen=varianten[0]['neuronen'], lernrate=e['lernrate'],
                      startwert=e['seeds'][0], feste_auswahl=e.get('auswahl_startwert')==11)
    laeufe = protokoll['laeufe']
    ki.pruefe(len(laeufe)==2, 'Zwei originale A/B-Läufe erwartet.')
    for r, alt in zip(exp['laeufe'], laeufe):
        ki.pruefe(r['variante']==alt['variante'] and r['seed']==alt['seed'] and
                  [daten.ids[i] for i in r['ids']]==alt['training_ids'], 'Originale Trainingsbildauswahl stimmt nicht überein.')
        print(f"{r['variante']}: V1 Original {alt['val']:.1%} · Nachlauf {r['val']:.1%}")
    vergleich_zeigen(exp)
    result = projekt_test(exp, original['variante'], original['begruendung'], True)
    print(f"Abschlusstest: Original {original['mittelwert']:.1%} · Nachlauf {result['mittelwert']:.1%}")
    if any(r['val'] != alt['val'] for r,alt in zip(exp['laeufe'],laeufe)) or result['mittelwert'] != original['mittelwert']:
        print('Abweichung: im Prüfbericht dokumentieren; auch Bibliotheksversionen können eine Rolle spielen. Nicht optimieren.')
    return exp, result
