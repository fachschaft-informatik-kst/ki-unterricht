"""Titelbilder der IRN-Theoriekapitel (SVG), je Kurs in der Kursfarbe.

Aufruf: python scripts/irn_kapitel_bilder.py
Schreibt kapitel_*.svg nach kurse/irn/<klasse>/assets/grafiken/.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
W, H = 1200, 360
INK, MUTED, LINE = "#1f2d33", "#5b6b70", "#d5dde0"
WARM, WARM_SOFT = "#c8692e", "#fbe9dc"
FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif"


def shade(hexcolor, percent):
    rgb = [int(hexcolor[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(
        f"{max(0, min(255, round(x + (255 - x) * percent if percent >= 0 else x * (1 + percent)))):02x}"
        for x in rgb)


def svg(body, title, acc):
    soft = shade(acc, .9)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
            f'font-family="{FONT}" role="img" aria-label="{title}">\n<title>{title}</title>\n'
            f'<defs><marker id="pf" viewBox="0 0 10 10" refX="8.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="20" markerHeight="20" orient="auto-start-reverse">'
            f'<path d="M0,0 L10,5 L0,10 z" fill="{acc}"/></marker>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/>'
            f'<stop offset="1" stop-color="{soft}"/></linearGradient></defs>\n'
            f'<rect width="{W}" height="{H}" rx="18" fill="url(#bg)"/>\n{body}</svg>\n')


def label(x, y, t, size=20, fill=INK, weight=700, anchor="middle"):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{t}</text>\n'


def arrow(x1, y1, x2, y2, acc, width=4, dash=""):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{acc}" stroke-width="{width}" '
            f'stroke-linecap="round" marker-end="url(#pf)"{d}/>\n')


def net(nodes, edges, acc, r=7, fill=None, stroke_w=2):
    out = "".join(f'<line x1="{nodes[a][0]}" y1="{nodes[a][1]}" x2="{nodes[b][0]}" y2="{nodes[b][1]}" '
                  f'stroke="{acc}" stroke-opacity=".55" stroke-width="{stroke_w}"/>\n' for a, b in edges)
    out += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill or acc}" stroke="#fff" stroke-width="2"/>\n'
                   for x, y in nodes)
    return out


# 1 · Was ist KI? Menschliche Intelligenz als Vorbild, Maschine ahmt nach.
def was_ist_ki(acc):
    soft = shade(acc, .86)
    b = ""
    # Kopf im Profil (Blick nach rechts)
    b += (f'<path d="M150,300 L150,250 C112,232 92,196 96,150 C100,92 148,52 210,52 C272,52 318,94 320,150 '
          f'C322,170 330,182 344,198 C350,206 344,212 334,214 L326,216 C330,236 326,252 306,256 '
          f'C292,258 282,262 280,280 L280,300 Z" fill="{soft}" stroke="{acc}" stroke-width="4" stroke-linejoin="round"/>\n')
    # Netz im Kopf (Gehirn als Netzwerk)
    hn = [(160, 120), (205, 92), (255, 105), (180, 165), (232, 150), (280, 150), (205, 205), (255, 195)]
    he = [(0, 1), (1, 2), (0, 3), (1, 4), (2, 4), (2, 5), (3, 4), (4, 5), (3, 6), (4, 6), (4, 7), (5, 7), (6, 7), (0, 4)]
    b += net(hn, he, acc, r=8)
    b += label(215, 336, "Menschliche Intelligenz", 21)
    # Mittelteil: Begriffe und Pfeil
    b += arrow(362, 176, 436, 176, acc, 4)
    for i, t in enumerate(["wahrnehmen", "denken", "lernen", "handeln"]):
        y = 112 + i * 40
        b += f'<rect x="452" y="{y - 24}" width="150" height="34" rx="17" fill="#fff" stroke="{LINE}" stroke-width="2"/>\n'
        b += label(527, y, t, 18, INK, 600)
    b += arrow(632, 176, 760, 176, acc, 5)
    b += label(696, 160, "nachahmen", 18, acc, 700)
    # Chip mit Netz
    cx, cy, s = 950, 176, 150
    pins = ""
    for k in range(5):
        o = -60 + k * 30
        pins += (f'<line x1="{cx + o}" y1="{cy - s / 2 - 22}" x2="{cx + o}" y2="{cy - s / 2}" stroke="{acc}" stroke-width="6" stroke-linecap="round"/>'
                 f'<line x1="{cx + o}" y1="{cy + s / 2}" x2="{cx + o}" y2="{cy + s / 2 + 22}" stroke="{acc}" stroke-width="6" stroke-linecap="round"/>'
                 f'<line x1="{cx - s / 2 - 22}" y1="{cy + o}" x2="{cx - s / 2}" y2="{cy + o}" stroke="{acc}" stroke-width="6" stroke-linecap="round"/>'
                 f'<line x1="{cx + s / 2}" y1="{cy + o}" x2="{cx + s / 2 + 22}" y2="{cy + o}" stroke="{acc}" stroke-width="6" stroke-linecap="round"/>\n')
    b += pins
    b += f'<rect x="{cx - s / 2}" y="{cy - s / 2}" width="{s}" height="{s}" rx="16" fill="{soft}" stroke="{acc}" stroke-width="4"/>\n'
    cn = [(cx - 45, cy - 40), (cx - 45, cy), (cx - 45, cy + 40), (cx, cy - 22), (cx, cy + 22), (cx + 45, cy)]
    ce = [(0, 3), (0, 4), (1, 3), (1, 4), (2, 3), (2, 4), (3, 5), (4, 5)]
    b += net(cn, ce, acc, r=8)
    b += label(950, 336, "Künstliche Intelligenz", 21)
    return svg(b, "Was ist KI? Menschliche Intelligenz als Vorbild: Eine Maschine ahmt Wahrnehmen, Denken, Lernen und Handeln nach.", acc)


# 2 · Wie lernt KI? Aus Beispieldaten entsteht eine Regel (Trennlinie), die neue Fälle einordnet.
POINTS_A = [(60, 70), (95, 40), (40, 120), (110, 95), (75, 150), (140, 60), (125, 135), (30, 60)]
POINTS_B = [(200, 170), (235, 120), (180, 215), (250, 200), (215, 245), (270, 150), (160, 250), (255, 240)]


def panel(x0, y0, acc, line=False, new=False, colored=True):
    b = f'<rect x="{x0}" y="{y0}" width="300" height="270" rx="14" fill="#fff" stroke="{LINE}" stroke-width="2"/>\n'
    b += (f'<line x1="{x0 + 22}" y1="{y0 + 248}" x2="{x0 + 285}" y2="{y0 + 248}" stroke="{MUTED}" stroke-width="2" marker-end="url(#pg)"/>'
          f'<line x1="{x0 + 22}" y1="{y0 + 248}" x2="{x0 + 22}" y2="{y0 + 14}" stroke="{MUTED}" stroke-width="2" marker-end="url(#pg)"/>\n')
    if line:
        b += (f'<path d="M{x0 + 22},{y0 + 248} L{x0 + 22},{y0 + 14} L{x0 + 270},{y0 + 14} Z" fill="{acc}" fill-opacity=".07"/>'
              f'<path d="M{x0 + 22},{y0 + 248} L{x0 + 270},{y0 + 14} L{x0 + 285},{y0 + 14} L{x0 + 285},{y0 + 248} Z" fill="{WARM}" fill-opacity=".07"/>\n')
        b += f'<line x1="{x0 + 22}" y1="{y0 + 248}" x2="{x0 + 270}" y2="{y0 + 14}" stroke="{INK}" stroke-width="4" stroke-dasharray="10 7"/>\n'
    for (px, py) in POINTS_A:
        c = acc if colored else MUTED
        b += f'<circle cx="{x0 + 22 + px * .95}" cy="{y0 + py * .9}" r="9" fill="{c}" stroke="#fff" stroke-width="2"/>\n'
    for (px, py) in POINTS_B:
        c = WARM if colored else MUTED
        b += (f'<rect x="{x0 + 22 + px * .95 - 8}" y="{y0 + py * .9 - 8}" width="16" height="16" rx="3" fill="{c}" '
              f'stroke="#fff" stroke-width="2"/>\n')
    if new:
        nx, ny = x0 + 52, y0 + 168
        b += (f'<circle cx="{nx}" cy="{ny}" r="15" fill="#fff" stroke="{acc}" stroke-width="4" stroke-dasharray="5 4"/>'
              f'<text x="{nx}" y="{ny + 7}" font-size="20" font-weight="800" fill="{acc}" text-anchor="middle">?</text>\n')
    return b


def wie_lernt_ki(acc):
    b = f'<defs><marker id="pg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{MUTED}"/></marker></defs>\n'
    b += panel(60, 30, acc)
    b += label(210, 335, "Beispieldaten mit Labels", 20)
    # Training: Zahnräder
    b += arrow(390, 165, 470, 165, acc, 5)
    gx, gy = 540, 150
    teeth = "".join(f'<rect x="{gx - 7}" y="{gy - 52}" width="14" height="18" rx="3" fill="{acc}" transform="rotate({k * 45} {gx} {gy})"/>' for k in range(8))
    b += teeth + f'<circle cx="{gx}" cy="{gy}" r="38" fill="{acc}"/><circle cx="{gx}" cy="{gy}" r="15" fill="#fff"/>\n'
    hx, hy = 590, 200
    teeth2 = "".join(f'<rect x="{hx - 5}" y="{hy - 34}" width="10" height="13" rx="2" fill="{shade(acc, .35)}" transform="rotate({k * 60 + 30} {hx} {hy})"/>' for k in range(6))
    b += teeth2 + f'<circle cx="{hx}" cy="{hy}" r="24" fill="{shade(acc, .35)}"/><circle cx="{hx}" cy="{hy}" r="9" fill="#fff"/>\n'
    b += label(560, 268, "Training", 22, acc)
    b += label(560, 294, "Fehler erkennen,", 16, MUTED, 500)
    b += label(560, 314, "Regel anpassen", 16, MUTED, 500)
    b += arrow(640, 165, 720, 165, acc, 5)
    b += panel(740, 30, acc, line=True, new=True)
    b += label(890, 335, "Gelernte Regel ordnet neue Fälle ein", 20)
    b += (f'<g font-size="15" fill="{MUTED}"><circle cx="1075" cy="60" r="7" fill="{acc}"/><text x="1088" y="65">Klasse A</text>'
          f'<rect x="1068" y="80" width="14" height="14" rx="3" fill="{WARM}"/><text x="1088" y="93">Klasse B</text></g>\n')
    return svg(b, "Wie lernt KI? Aus Beispieldaten mit Labels lernt ein Verfahren im Training eine Regel, hier eine Trennlinie, die neue Fälle einordnet.", acc)


# 3 · Deep Learning: Nervenzelle als Vorbild, künstliches Neuron als Rechenmodell, viele Neuronen bilden ein Netz.
def deep_learning(acc):
    soft = shade(acc, .86)
    b = ""
    # Nervenzelle
    sx, sy = 175, 165
    dend = ""
    for ang, ln in [(-150, 70), (-120, 60), (-200, 64), (150, 66), (-90, 52), (200, 58)]:
        import math
        r = math.radians(ang)
        ex, ey = sx + ln * math.cos(r), sy + ln * math.sin(r)
        dend += f'<path d="M{sx},{sy} Q{(sx + ex) / 2 + 8},{(sy + ey) / 2 - 8} {ex:.0f},{ey:.0f}" stroke="{WARM}" stroke-width="7" fill="none" stroke-linecap="round"/>'
        for d in (-25, 25):
            r2 = math.radians(ang + d)
            dend += (f'<line x1="{ex:.0f}" y1="{ey:.0f}" x2="{ex + 22 * math.cos(r2):.0f}" y2="{ey + 22 * math.sin(r2):.0f}" '
                     f'stroke="{WARM}" stroke-width="4" stroke-linecap="round"/>')
    b += dend + "\n"
    b += (f'<path d="M{sx + 30},{sy} C{sx + 90},{sy - 10} {sx + 120},{sy + 30} {sx + 175},{sy + 22}" stroke="{WARM}" stroke-width="9" fill="none" stroke-linecap="round"/>'
          f'<g fill="{WARM}"><circle cx="{sx + 188}" cy="{sy + 10}" r="7"/><circle cx="{sx + 192}" cy="{sy + 30}" r="7"/><circle cx="{sx + 180}" cy="{sy + 44}" r="7"/></g>\n')
    b += f'<circle cx="{sx}" cy="{sy}" r="38" fill="{WARM_SOFT}" stroke="{WARM}" stroke-width="5"/><circle cx="{sx - 4}" cy="{sy - 3}" r="13" fill="{WARM}" fill-opacity=".55"/>\n'
    b += label(185, 312, "Nervenzelle", 21)
    b += label(185, 336, "das Vorbild", 16, MUTED, 500)
    b += arrow(395, 165, 445, 165, acc, 5)
    # Künstliches Neuron
    nx, ny = 625, 165
    ins = [(495, 90), (495, 165), (495, 240)]
    for i, (x, y) in enumerate(ins):
        b += f'<line x1="{x + 22}" y1="{y}" x2="{nx - 52}" y2="{ny + (y - ny) * .3}" stroke="{acc}" stroke-width="{[5, 3, 4][i]}" marker-end="url(#pf)"/>\n'
        b += f'<circle cx="{x}" cy="{y}" r="22" fill="#fff" stroke="{acc}" stroke-width="3"/>' + label(x, y + 7, f"x<tspan font-size=\"13\" dy=\"4\">{i + 1}</tspan>", 19, INK, 600)
    b += label(540, 96, "w₁", 17, acc, 700) + label(545, 155, "w₂", 17, acc, 700) + label(540, 250, "w₃", 17, acc, 700)
    b += f'<circle cx="{nx}" cy="{ny}" r="48" fill="{soft}" stroke="{acc}" stroke-width="4"/>' + label(nx, ny + 9, "Σ + b", 26, INK, 800)
    b += arrow(nx + 50, ny, nx + 98, ny, acc, 4)
    b += f'<rect x="{nx + 104}" y="{ny - 24}" width="56" height="48" rx="10" fill="#fff" stroke="{acc}" stroke-width="3"/>' + label(nx + 132, ny + 9, "0/1", 20, INK, 700)
    b += label(640, 312, "Künstliches Neuron", 21)
    b += label(640, 336, "ein Rechenmodell", 16, MUTED, 500)
    b += arrow(810, 165, 860, 165, acc, 5)
    # Tiefes Netz: 4 Schichten
    layers = [[95, 165, 235], [70, 130, 200, 260], [70, 130, 200, 260], [130, 200]]
    xs = [895, 975, 1055, 1135]
    nodes, edges, idx = [], [], []
    for li, ys in enumerate(layers):
        row = []
        for y in ys:
            row.append(len(nodes)); nodes.append((xs[li], y))
        idx.append(row)
    for a, bb in zip(idx, idx[1:]):
        edges += [(i, j) for i in a for j in bb]
    b += net(nodes, edges, acc, r=11, stroke_w=1.6)
    b += label(1015, 312, "Tiefes neuronales Netz", 21)
    b += label(1015, 336, "viele Schichten", 16, MUTED, 500)
    return svg(b, "Einführung in Deep Learning: Die Nervenzelle ist das Vorbild, das künstliche Neuron rechnet mit Eingaben, Gewichten und Bias, viele Neuronen in Schichten bilden ein tiefes neuronales Netz.", acc)


# 4 · Sprachmodelle: Wahrscheinlichkeiten für das nächste Wort.
def sprachmodelle(acc):
    soft = shade(acc, .86)
    b = ""
    words = ["Am", "Morgen", "trinke", "ich", "gerne"]
    x = 60
    for w in words:
        wd = 26 + len(w) * 12.5
        b += f'<rect x="{x}" y="70" width="{wd}" height="46" rx="10" fill="#fff" stroke="{LINE}" stroke-width="2"/>' + label(x + wd / 2, 100, w, 20, INK, 600)
        x += wd + 10
    b += f'<rect x="{x}" y="70" width="70" height="46" rx="10" fill="{soft}" stroke="{acc}" stroke-width="3" stroke-dasharray="7 5"/>' + label(x + 35, 101, "…?", 22, acc, 800)
    b += label(60, 52, "Text bis jetzt", 16, MUTED, 600, "start")
    # Modell
    b += arrow(250, 140, 250, 196, acc, 4)
    b += f'<rect x="80" y="205" width="340" height="96" rx="16" fill="{acc}"/>'
    b += label(250, 247, "Sprachmodell", 24, "#fff", 800) + label(250, 276, "schätzt, welches Wort folgt", 16, "#fff", 500)
    b += arrow(430, 253, 540, 253, acc, 5)
    # Balken
    bars = [("Kaffee", .46), ("Tee", .27), ("Wasser", .14), ("Milch", .08), ("Fahrrad", .001)]
    b += label(570, 52, "Wahrscheinlichkeit für das nächste Wort", 16, MUTED, 600, "start")
    for i, (w, p) in enumerate(bars):
        y = 78 + i * 52
        b += label(680, y + 25, w, 20, INK, 600 if i else 800, "end")
        b += f'<rect x="696" y="{y + 4}" width="420" height="30" rx="8" fill="#fff" stroke="{LINE}" stroke-width="1.5"/>'
        wd = max(6, 420 * p / .62)
        b += f'<rect x="696" y="{y + 4}" width="{min(wd, 420):.0f}" height="30" rx="8" fill="{acc if i == 0 else shade(acc, .45)}"/>'
        pct = f"{p * 100:.0f} %" if p >= .01 else "&lt; 1 %"
        b += label(696 + min(wd, 420) + 12, y + 26, pct, 17, INK, 700, "start")
    return svg(b, "Sprachmodelle: Aus dem bisherigen Text schätzt ein Sprachmodell für jedes mögliche nächste Wort eine Wahrscheinlichkeit, zum Beispiel Kaffee 46 Prozent, Tee 27 Prozent.", acc)


COURSES = {"1-klasse": "#69419b", "4-klasse": "#1371a0"}
BILDER = {"1-klasse": {"kapitel_was_ist_ki": was_ist_ki, "kapitel_wie_lernt_ki": wie_lernt_ki,
                       "kapitel_deep_learning": deep_learning},
          "4-klasse": {"kapitel_was_ist_ki": was_ist_ki, "kapitel_wie_lernt_ki": wie_lernt_ki,
                       "kapitel_sprachmodelle": sprachmodelle}}

if __name__ == "__main__":
    for klasse, bilder in BILDER.items():
        out = ROOT / "kurse/irn" / klasse / "assets/grafiken"
        for name, fn in bilder.items():
            (out / f"{name}.svg").write_text(fn(COURSES[klasse]), encoding="utf-8")
            print(out / f"{name}.svg")
