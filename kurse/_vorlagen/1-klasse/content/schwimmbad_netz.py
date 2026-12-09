"""Interaktives Schwimmbadnetz der DL4-Kursseite: OR, NAND, Keine Prüfung und AND."""
from pathlib import Path

def schwimmbad_labor(modus='alles'):
    """Interaktives Netz; Eingaben oder Gewichte können getrennt untersucht werden."""
    if modus not in ('alles', 'eingaben', 'gewichte'):
        raise ValueError('Unbekannter Labormodus.')
    NETZ_VORLAGE = (Path(__file__).resolve().parent / "img" / "schwimmbad_xor_netz.svg").read_text(encoding="utf-8")

    from base64 import b64encode
    from html import escape
    from xml.etree import ElementTree as ET
    import ipywidgets as widgets
    from IPython.display import display

    # Genau die Startgewichte aus der Schwimmbad-Grafik der Kursseite.
    START = {
        'or': [1.0, 1.0, -0.5],
        'nand': [-1.0, -1.0, 1.5],
        'no_exam': [-1.0, 0.5],
        'out': [1.0, 1.0, 1.0, -2.5],
    }
    gew = {name: werte.copy() for name, werte in START.items()}
    ET.register_namespace('', 'http://www.w3.org/2000/svg')

    def schritt(s, f, p):
        summen = {
            'or': gew['or'][0]*s + gew['or'][1]*f + gew['or'][2],
            'nand': gew['nand'][0]*s + gew['nand'][1]*f + gew['nand'][2],
            'no_exam': gew['no_exam'][0]*p + gew['no_exam'][1],
        }
        zwischen = {n: int(z >= 0) for n, z in summen.items()}
        summen['out'] = sum(gew['out'][i]*zwischen[n]
                            for i, n in enumerate(('or', 'nand', 'no_exam'))) + gew['out'][3]
        zwischen['out'] = int(summen['out'] >= 0)
        return zwischen, summen

    def zahl(z, zeichen=False):
        return (f'{z:+g}' if zeichen else f'{z:g}').replace('-', '−').replace('.', ',')

    def netzbild(s, f, p):
        zwischen, summen = schritt(s, f, p)
        wurzel = ET.fromstring(NETZ_VORLAGE)
        wurzel.set('style', 'display:block;width:100%;min-width:830px;height:auto')
        wurzel.attrib.pop('width', None)
        wurzel.attrib.pop('height', None)
        kanten = {
            's-or': gew['or'][0], 'f-or': gew['or'][1],
            's-nand': gew['nand'][0], 'f-nand': gew['nand'][1],
            'p-no_exam': gew['no_exam'][0],
            'or-out': gew['out'][0], 'nand-out': gew['out'][1],
            'no_exam-out': gew['out'][2],
        }
        beschriftung = {
            ('126', '205'): str(s), ('126', '345'): str(f), ('126', '501'): str(p),
            ('513', '220'): str(zwischen['or']),
            ('513', '360'): str(zwischen['nand']),
            ('513', '523'): str(zwischen['no_exam']),
            ('966', '367'): zahl(summen['out'], True),
            ('1158', '332'): 'Ja' if zwischen['out'] else 'Nein',
            ('1158', '357'): 'y = ' + str(zwischen['out']),
            ('36', '625'): 'Jedes Neuron rechnet mit den gerade eingestellten Gewichten und seinem Bias.',
            ('36', '652'): ('S=' + str(s) + ' · F=' + str(f) + ' · P=' + str(p)
                            + '  |  OR=' + str(zwischen['or'])
                            + ' · NAND=' + str(zwischen['nand'])
                            + ' · Keine Prüfung=' + str(zwischen['no_exam'])
                            + '  →  ' + ('Ja' if zwischen['out'] else 'Nein')),
        }
        for element in wurzel.iter():
            typ = element.tag.rsplit('}', 1)[-1]
            if typ == 'text':
                ort = (element.get('x'), element.get('y'))
                if ort in beschriftung:
                    element.text = beschriftung[ort]
                elif element.get('class') == 'line-weight':
                    element.text = zahl(kanten[element.get('data-edge')], True)
                    element.set('fill', '#be572b' if kanten[element.get('data-edge')] < 0 else '#176c63')
                elif element.get('class') == 'neuron-bias':
                    element.text = 'b = ' + zahl(gew[element.get('data-node')][-1], True)
            elif typ == 'line' and element.get('data-edge') in kanten:
                w = kanten[element.get('data-edge')]
                element.set('stroke', '#be572b' if w < 0 else '#176c63' if w > 0 else '#52656a')
                element.set('marker-end', 'url(#arrNeg)' if w < 0 else 'url(#arrPos)' if w > 0 else 'url(#arrResult)')
            elif typ == 'circle' and element.get('data-node') in zwischen:
                active = zwischen[element.get('data-node')]
                element.set('fill', '#d8f1e6' if active else '#fff0e9')
            elif typ == 'rect' and element.get('x') == '1100' and element.get('y') == '303':
                element.set('fill', '#e0f3e9' if zwischen['out'] else '#fff0e9')
            elif typ == 'desc':
                element.text = ('Schwimmbad mit Sonne ' + str(s) + ', Freund:innen ' + str(f)
                                + ', Prüfung ' + str(p) + '; Ausgang '
                                + ('Ja' if zwischen['out'] else 'Nein') + '.')
        return ET.tostring(wurzel, encoding='unicode')

    def schneiden(ecken, a, b, c, positiv):
        # Ein Halbebenen-Schnitt; die grünen Flächen haben dadurch exakte gerade Kanten.
        def wert(punkt):
            z = a*punkt[0] + b*punkt[1] + c
            return z if positiv else -z
        neu = []
        for vorher, nachher in zip(ecken, ecken[1:] + ecken[:1]):
            u, v = wert(vorher), wert(nachher)
            if (u >= 0) != (v >= 0):
                t = u/(u-v)
                neu.append((vorher[0] + t*(nachher[0]-vorher[0]),
                            vorher[1] + t*(nachher[1]-vorher[1])))
            if v >= 0:
                neu.append(nachher)
        return neu

    def grenze(w):
        a, b, c = w
        lo, hi = -0.25, 1.25
        punkte = []
        if abs(b) > 1e-10:
            for x in (lo, hi):
                y = -(a*x+c)/b
                if lo <= y <= hi: punkte.append((x, y))
        if abs(a) > 1e-10:
            for y in (lo, hi):
                x = -(b*y+c)/a
                if lo <= x <= hi and not any(abs(x-u)+abs(y-v) < 1e-7 for u,v in punkte):
                    punkte.append((x, y))
        return punkte[:2]

    def punktebild(p):
        lo, hi = -0.25, 1.25
        links, oben, breite = 80, 37, 330
        xpx = lambda x: links + (x-lo)/(hi-lo)*breite
        ypx = lambda y: oben + (hi-y)/(hi-lo)*breite
        teile = [
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 465 433" '
            'role="img" aria-label="Entscheidungsgebiete für Sonne und Freund:innen">',
            '<rect width="465" height="433" rx="12" fill="#fff"/>',
            '<text x="231" y="22" text-anchor="middle" font-size="16" font-weight="700" fill="#263b43">'
            + 'Entscheidungsgrenzen bei P = ' + str(p) + '</text>',
            f'<rect x="{links}" y="{oben}" width="{breite}" height="{breite}" fill="#fff0e9" stroke="#a9b8c5"/>',
        ]
        # Alle Kombinationen von OR und NAND, deren Ausgabeneuron Ja sagt, werden grün.
        keine_pruefung = int(gew['no_exam'][0]*p + gew['no_exam'][1] >= 0)
        grund = [(lo,lo),(hi,lo),(hi,hi),(lo,hi)]
        for o in (0,1):
            for n in (0,1):
                ja = int(gew['out'][0]*o + gew['out'][1]*n
                         + gew['out'][2]*keine_pruefung + gew['out'][3] >= 0)
                if not ja:
                    continue
                poly = schneiden(grund, *gew['or'], bool(o))
                if poly:
                    poly = schneiden(poly, *gew['nand'], bool(n))
                if poly:
                    coord = ' '.join(f'{xpx(x):.1f},{ypx(y):.1f}' for x,y in poly)
                    teile.append(f'<polygon points="{coord}" fill="#d8f1e6"/>')
        for t in (0,1):
            xx, yy = xpx(t), ypx(t)
            teile.extend([
                f'<line x1="{xx:.1f}" y1="{oben}" x2="{xx:.1f}" y2="{oben+breite}" stroke="#c9d7dc" stroke-dasharray="2 5"/>',
                f'<line x1="{links}" y1="{yy:.1f}" x2="{links+breite}" y2="{yy:.1f}" stroke="#c9d7dc" stroke-dasharray="2 5"/>',
                f'<text x="{xx:.1f}" y="387" font-size="14" text-anchor="middle">{t}</text>',
                f'<text x="63" y="{yy+5:.1f}" font-size="14" text-anchor="end">{t}</text>',
            ])
        for name, farbe in (('or','#176c63'),('nand','#be572b')):
            g = grenze(gew[name])
            if len(g) == 2:
                (x1,y1),(x2,y2) = g
                teile.append(f'<line x1="{xpx(x1):.1f}" y1="{ypx(y1):.1f}" '
                             f'x2="{xpx(x2):.1f}" y2="{ypx(y2):.1f}" '
                             f'stroke="{farbe}" stroke-width="2.5" stroke-dasharray="7 5"/>')
        for s in (0,1):
            for f in (0,1):
                ziel = int(bool(s) != bool(f) and p == 0)
                ist = schritt(s,f,p)[0]['out']
                xx, yy = xpx(s), ypx(f)
                if ziel:
                    teile.append(f'<circle cx="{xx:.1f}" cy="{yy:.1f}" r="10" fill="#2865a0"/>')
                else:
                    teile.append(f'<circle cx="{xx:.1f}" cy="{yy:.1f}" r="10" fill="white" stroke="#ad4934" stroke-width="2"/>')
                    teile.append(f'<path d="M{xx-5:.1f} {yy-5:.1f}l10 10m0 -10l-10 10" stroke="#ad4934" stroke-width="1.8"/>')
                if ist != ziel:
                    teile.append(f'<circle cx="{xx:.1f}" cy="{yy:.1f}" r="15" fill="none" stroke="#d18a24" stroke-width="2" stroke-dasharray="3 2"/>')
        teile.extend([
            '<text x="245" y="420" font-size="15" text-anchor="middle" fill="#263b43">Sonne (S) →</text>',
            '<text x="20" y="219" font-size="14" text-anchor="middle" fill="#263b43" transform="rotate(-90 20 219)">Freund:innen (F) →</text>',
            '</svg>'
        ])
        return ''.join(teile)

    def svg_bild(svg, alternativ, min_breite=0):
        # HTML-Widgets in JupyterLite rendern Bilder zuverlässiger als Inline-SVG.
        daten = b64encode(svg.encode('utf-8')).decode('ascii')
        return (f'<img src="data:image/svg+xml;base64,{daten}" '
                f'alt="{escape(alternativ, quote=True)}" '
                f'style="display:block;width:100%;min-width:{min_breite}px;height:auto"/>')

    def aktualisieren():
        s, f, p = sonne.value, freunde.value, pruefung.value
        zwischen, summen = schritt(s,f,p)
        ergebnis = 'Ja' if zwischen['out'] else 'Nein'
        ziel = int(s != f and p == 0)
        richtig = sum(schritt(a,b,p)[0]['out'] == int(a != b and p == 0)
                      for a in (0,1) for b in (0,1))
        zeilen = []
        for a,b in ((0,0),(0,1),(1,0),(1,1)):
            werte, _ = schritt(a,b,p)
            soll = int(a != b and p == 0)
            ok = werte['out'] == soll
            hintergrund = '#eaf7ef' if ok else '#fff0e9'
            zeilen.append(
                f'<tr style="background:{hintergrund}"><td>{a}</td><td>{b}</td>'
                f'<td>{werte["or"]}</td><td>{werte["nand"]}</td><td>{werte["no_exam"]}</td>'
                f'<td><strong>{werte["out"]}</strong></td><td>{soll}</td>'
                f'<td>{"✓" if ok else "✗"}</td></tr>')
        oben = ('<p style="margin:7px 0"><strong>Ausgewählter Fall: '
                + f'S={s}, F={f}, P={p} → {ergebnis} (y={zwischen["out"]})</strong>'
                + f' · Ausgangssumme: {zahl(summen["out"], True)}'
                + (' · ✓ Ziel erreicht' if zwischen['out'] == ziel else ' · ✗ Ziel verfehlt')
                + '</p>')
        notiz = ('<p style="margin:6px 0;font-size:13px;color:#52656a">'
                 'Grün = Ja-Gebiet, Hellorange = Nein-Gebiet. Gestrichelt: OR-Grenze (grün) '
                 'und NAND-Grenze (orange). Blauer Punkt = Ziel Ja, rotes Kreuz = Ziel Nein; '
                 'ein orangefarbener Rand kennzeichnet eine falsche Vorhersage.</p>')
        tabelle = (
            f'<strong>Vier Fälle bei P={p}: {richtig}/4 richtig</strong>'
            '<div style="overflow-x:auto"><table style="border-collapse:collapse;'
            'width:100%;text-align:center;font-size:13px;margin-top:7px">'
            '<thead><tr style="background:#eaf2f4">'
            '<th>S</th><th>F</th><th>OR</th><th>NAND</th><th>Keine P</th>'
            '<th>Netz</th><th>Ziel</th><th>✓/✗</th></tr></thead>'
            '<tbody>' + ''.join(zeilen) + '</tbody></table></div>'
            '<p style="font-size:13px;color:#52656a">Ausgabe 1, wenn die gewichtete Summe '
            'der drei Zwischenwerte mit Bias mindestens 0 ist.</p>'
        )
        netz.value = (oben + '<div style="overflow-x:auto;width:100%">'
                      + svg_bild(netzbild(s,f,p), f'Netz: S={s}, F={f}, P={p}; Ausgabe {ergebnis}', 830)
                      + '</div>')
        details.value = ('<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">'
                         '<div style="flex:1 1 340px;max-width:465px">'
                         + svg_bild(punktebild(p), f'Entscheidungsgrenzen bei P={p}') + notiz + '</div>'
                         '<div style="flex:1 1 330px">' + tabelle + '</div></div>')

    def eingabe(name, value):
        return widgets.IntSlider(value=value, min=0, max=1, step=1,
            description=name, continuous_update=False,
            style={'description_width':'125px'},
            layout=widgets.Layout(width='min(100%, 440px)'))

    sonne = eingabe('Sonne (S)', 1)
    freunde = eingabe('Freund:innen (F)', 0)
    pruefung = eingabe('Prüfung morgen (P)', 0)
    auswahl = widgets.Dropdown(options=[('OR','or'),('NAND','nand'),
                                       ('Keine Prüfung','no_exam'),('AND / Ausgabe','out')],
                                value='or', description='Neuron:',
                                style={'description_width':'100px'})
    def regler():
        return widgets.FloatSlider(min=-4, max=4, step=0.5, continuous_update=False,
                                   style={'description_width':'150px'},
                                   layout=widgets.Layout(width='min(100%, 430px)'))
    w1,w2,w3,bias = (regler() for _ in range(4))
    regler_liste = (w1,w2,w3)
    block = [False]
    namen = {
        'or': ['Sonne','Freund:innen'],
        'nand': ['Sonne','Freund:innen'],
        'no_exam': ['Prüfung'],
        'out': ['OR','NAND','Keine Prüfung'],
    }
    def setze_regler():
        block[0] = True
        key = auswahl.value
        werte = gew[key]
        for i, r in enumerate(regler_liste):
            sichtbar = i < len(werte) - 1
            r.layout.display = '' if sichtbar else 'none'
            if sichtbar:
                r.description = 'Gewicht ' + namen[key][i]
                r.value = werte[i]
        bias.description = 'Bias b'
        bias.value = werte[-1]
        block[0] = False
        aktualisieren()

    def wert_geaendert(change):
        if block[0]:
            return
        key = auswahl.value
        for i in range(len(gew[key])-1):
            gew[key][i] = regler_liste[i].value
        gew[key][-1] = bias.value
        aktualisieren()

    for r in (*regler_liste, bias):
        r.observe(wert_geaendert, names='value')
    auswahl.observe(lambda change: setze_regler(), names='value')
    sonne.observe(lambda change: aktualisieren(), names='value')
    freunde.observe(lambda change: aktualisieren(), names='value')
    pruefung.observe(lambda change: aktualisieren(), names='value')
    reset = widgets.Button(description='Gewichte zurücksetzen', icon='undo',
                           tooltip='Alle Gewichte und Bias-Werte auf die Startwerte zurücksetzen',
                           layout=widgets.Layout(width='min(100%, 260px)'))
    def reset_klick(button):
        for name in gew:
            gew[name][:] = START[name]
        setze_regler()
    reset.on_click(reset_klick)
    netz = widgets.HTML(layout=widgets.Layout(width='100%'))
    details = widgets.HTML(layout=widgets.Layout(width='100%'))
    setze_regler()
    eingabe_controls = [
        widgets.HTML('<strong>Eingaben ändern (0 = Nein, 1 = Ja)</strong>'),
        sonne, freunde, pruefung,
    ]
    gewicht_controls = [
        widgets.HTML('<strong>Gewichte und Bias eines Neurons verändern</strong>'),
        auswahl, w1, w2, w3, bias, reset,
    ]
    grafiken = [
        widgets.HTML('<strong>Netz, Entscheidungsgrenzen und vier Fälle vergleichen</strong>'),
        netz, details,
    ]
    if modus == 'eingaben':
        controls = eingabe_controls
    elif modus == 'gewichte':
        controls = gewicht_controls + eingabe_controls
    else:
        controls = eingabe_controls + gewicht_controls
    display(widgets.VBox(controls + grafiken, layout=widgets.Layout(width='100%')))


def schwimmbad_labor_kompakt(modus='eingaben'):
    """Zwei Eingaben, zwei Zwischenneuronen, eine Ausgabe; ohne Prüfungsbedingung."""
    from base64 import b64encode
    import ipywidgets as widgets
    from IPython.display import display

    start = ((1., 1., -.5), (-1., -1., 1.5))
    params = [list(w) for w in start]
    s = widgets.IntSlider(description='Sonne', min=0, max=1, value=1)
    f = widgets.IntSlider(description='Freund:innen', min=0, max=1, value=0)
    neuron = widgets.Dropdown(description='Neuron', options=[('OR (Startwerte)', 0), ('NAND (Startwerte)', 1)])
    sliders = [widgets.FloatSlider(description=n, min=-3, max=3, step=.5, continuous_update=False)
               for n in ('Gewicht Sonne', 'Gewicht Freund:innen', 'Bias')]
    reset = widgets.Button(description='Gewichte zurücksetzen')
    out = widgets.HTML()
    locked = [False]

    def aktiv(a, b, w):
        return int(a*w[0] + b*w[1] + w[2] >= 0)

    def werte(a, b):
        h = [aktiv(a, b, w) for w in params]
        return h, int(all(h))

    def clip(poly, w):
        # Schnitt mit der Ja-Halbebene eines Zwischenneurons.
        res = []
        for a, b in zip(poly, poly[1:] + poly[:1]):
            v = a[0]*w[0] + a[1]*w[1] + w[2]
            z = b[0]*w[0] + b[1]*w[1] + w[2]
            if (v >= 0) != (z >= 0):
                t = v/(v-z)
                res.append((a[0]+t*(b[0]-a[0]), a[1]+t*(b[1]-a[1])))
            if z >= 0:
                res.append(b)
        return res

    def zeichnen(*_):
        a, b = s.value, f.value
        h, y = werte(a,b)
        lo, hi = -.25, 1.25
        x = lambda a: 55 + (a-lo)*160
        yy = lambda b: 30 + (hi-b)*160
        corners = [(lo,lo),(hi,lo),(hi,hi),(lo,hi)]
        poly = corners
        for w in params:
            poly = clip(poly,w)
        svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 320" font-family="Arial,sans-serif" font-size="14">',
               '<rect width="680" height="320" fill="white"/>',
               '<text x="175" y="19" text-anchor="middle" font-weight="bold">Entscheidungsgebiet</text>',
               '<rect x="55" y="30" width="240" height="240" fill="#fff0e9" stroke="#94a3b8"/>']
        if poly:
            coords = ' '.join(f'{x(a):.1f},{yy(b):.1f}' for a,b in poly)
            svg.append(f'<polygon points="{coords}" fill="#dbeafe"/>')
        for w, color in zip(params, ('#16805b','#b45309')):
            points = []
            if abs(w[1]) > 1e-9:
                for a0 in (lo,hi):
                    b0 = -(w[0]*a0+w[2])/w[1]
                    if lo <= b0 <= hi:
                        points.append((a0,b0))
            if abs(w[0]) > 1e-9:
                for b0 in (lo,hi):
                    a0 = -(w[1]*b0+w[2])/w[0]
                    if lo <= a0 <= hi and not any(abs(a0-u)+abs(b0-v)<1e-7 for u,v in points):
                        points.append((a0,b0))
            if len(points)>=2:
                (a0,b0),(a1,b1)=points[:2]
                svg.append(f'<path d="M{x(a0)} {yy(b0)}L{x(a1)} {yy(b1)}" stroke="{color}" stroke-width="2.5" fill="none"/>')
        for i,j in ((0,0),(0,1),(1,0),(1,1)):
            cx,cy=x(i),yy(j)
            goal=int(i!=j)
            if goal:
                svg.append(f'<circle cx="{cx}" cy="{cy}" r="9" fill="#2563eb"/>')
            else:
                svg.append(f'<path d="M{cx-6} {cy-6}l12 12m0 -12l-12 12" stroke="#b91c1c" stroke-width="3"/>')
            if werte(i,j)[1]!=goal:
                svg.append(f'<circle cx="{cx}" cy="{cy}" r="15" fill="none" stroke="#b45309" stroke-dasharray="3 3" stroke-width="2"/>')
        svg.extend([f'<text x="{x(0)}" y="286" text-anchor="middle">0</text>',
                    f'<text x="{x(1)}" y="286" text-anchor="middle">1</text>',
                    f'<text x="39" y="{yy(0)+5}">0</text>',
                    f'<text x="39" y="{yy(1)+5}">1</text>',
                    '<text x="175" y="306" text-anchor="middle">Sonne</text>',
                    '<text transform="translate(15 150) rotate(-90)" text-anchor="middle">Freund:innen</text>',
                    '<text x="495" y="19" text-anchor="middle" font-weight="bold">Netz</text>',
                    '<path d="M355 90L480 90M355 90L480 190M355 190L480 90M355 190L480 190M480 90L610 140M480 190L610 140" stroke="#94a3b8" stroke-width="2" fill="none"/>'])
        for cx,cy,val in ((355,90,a),(355,190,b),(480,90,h[0]),(480,190,h[1]),(610,140,y)):
            svg.append(f'<circle cx="{cx}" cy="{cy}" r="25" fill="#edf1fb" stroke="#3653a3" stroke-width="2"/><text x="{cx}" y="{cy+5}" text-anchor="middle" font-weight="bold">{val}</text>')
        svg.extend(['<g text-anchor="middle" fill="#263b43" font-size="12"><text x="480" y="54" fill="#16805b">OR (Start)</text><text x="480" y="154" fill="#b45309">NAND (Start)</text><text x="610" y="104">AND</text></g>'])
        svg.extend(['<g text-anchor="middle" fill="#263b43"><text x="355" y="245">Eingaben</text><text x="480" y="245">Zwischenschicht</text><text x="610" y="245">Ausgabe</text></g></svg>'])
        encoded=b64encode(''.join(svg).encode('utf-8')).decode('ascii')
        rows=[]
        for i,j in ((0,0),(0,1),(1,0),(1,1)):
            _, pred=werte(i,j)
            goal=int(i!=j)
            rows.append(f'<tr><td>{i}</td><td>{j}</td><td>{pred}</td><td>{goal}</td><td>{"✓" if pred==goal else "✗"}</td></tr>')
        out.value=(f'<p><strong>Sonne {a}, Freund:innen {b}: {"Ja" if y else "Nein"}</strong></p>'
                   f'<img src="data:image/svg+xml;base64,{encoded}" alt="Entscheidungsgebiet und Netz" style="width:100%;max-width:680px"/>'
                   '<p>Grüne Linie = OR (Startwerte); braune Linie = NAND (Startwerte). Blaues Gebiet = Netz sagt Ja. Blauer Punkt = Ziel Ja; rotes Kreuz = Ziel Nein. Ring = Fehler.</p>'
                   '<table><thead><tr><th>Sonne</th><th>Freund:innen</th><th>Ausgabe</th><th>Ziel</th><th>Richtig?</th></tr></thead><tbody>'
                   + ''.join(rows) + '</tbody></table>')

    def sync(*_):
        locked[0]=True
        for slider,val in zip(sliders,params[neuron.value]):
            slider.value=val
        locked[0]=False
        zeichnen()

    def change(*_):
        if not locked[0]:
            params[neuron.value]=[slider.value for slider in sliders]
            zeichnen()

    def restore(_):
        params[:]=[list(w) for w in start]
        sync()

    for slider in sliders:
        slider.observe(change,names='value')
    neuron.observe(sync,names='value')
    s.observe(zeichnen,names='value')
    f.observe(zeichnen,names='value')
    reset.on_click(restore)
    sync()
    controls=[s,f] if modus=='eingaben' else [s,f,neuron,*sliders,reset]
    display(widgets.VBox([*controls,out]))
