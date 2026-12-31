"""Titelbilder der IRN-Theoriekapitel (SVG), je Kurs in der Kursfarbe.

Die Bilder sind bewusst künstlerisch: Sie stellen die Leitfrage des Kapitels
stimmungsvoll dar und erklären nichts vorweg (keine Beschriftungen, keine Formeln).

Aufruf: python scripts/irn_kapitel_bilder.py
Schreibt kapitel_*.svg nach kurse/irn/<klasse>/assets/grafiken/.
"""
import math
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
W, H = 1200, 360


def shade(hexcolor, percent):
    rgb = [int(hexcolor[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(
        f"{max(0, min(255, round(x + (255 - x) * percent if percent >= 0 else x * (1 + percent)))):02x}"
        for x in rgb)


FONT = "Inter, 'Segoe UI', system-ui, -apple-system, Helvetica, Arial, sans-serif"


def heading(acc, lines, x, y, anchor="start", scrim=None):
    """Kapiteltitel im Bild: lines = [(Text, Schriftgrösse), …], y = Grundlinie der letzten Zeile.
    scrim = (cx, cy, rx, ry): weicher dunkler Hintergrund, damit der Titel gut lesbar bleibt."""
    out = ""
    if scrim:
        cx, cy, rx, ry = scrim
        out += f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="url(#scrim)"/>'
    yy = y - sum(int(sz * 1.15) for _, sz in lines[1:])
    for i, (text, sz) in enumerate(lines):
        if i:
            yy += int(sz * 1.15)
        weight = 800 if sz >= 44 else 600
        op = 1 if sz >= 44 else .85
        out += (f'<text x="{x}" y="{yy}" text-anchor="{anchor}" font-family="{FONT}" font-size="{sz}" font-weight="{weight}" '
                f'letter-spacing="{-sz * .02:.1f}" fill="#fff" fill-opacity="{op}" filter="url(#schatten)">{text}</text>')
    return out + "\n"


def svg(body, title, acc, defs="", head=""):
    dark, light = shade(acc, -.55), shade(acc, -.25)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{title}">\n'
            f'<title>{title}</title>\n<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{dark}"/><stop offset="1" stop-color="{light}"/></linearGradient>'
            f'<radialGradient id="glow"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="halo"><stop offset="0" stop-color="{shade(acc, .55)}" stop-opacity=".55"/><stop offset="1" stop-color="{shade(acc, .55)}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="scrim"><stop offset="0" stop-color="{shade(acc, -.7)}" stop-opacity=".75"/><stop offset=".6" stop-color="{shade(acc, -.7)}" stop-opacity=".45"/><stop offset="1" stop-color="{shade(acc, -.7)}" stop-opacity="0"/></radialGradient>'
            f'<filter id="schatten" x="-10%" y="-40%" width="120%" height="180%"><feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="{shade(acc, -.8)}" flood-opacity=".7"/></filter>'
            f'<clipPath id="rund"><rect width="{W}" height="{H}" rx="18"/></clipPath>{defs}</defs>\n'
            f'<g clip-path="url(#rund)"><rect width="{W}" height="{H}" fill="url(#bg)"/>\n{body}{head}</g></svg>\n')


def stars(rng, n, acc, x0=0, x1=W):
    out = ""
    for _ in range(n):
        x, y, r = rng.uniform(x0, x1), rng.uniform(0, H), rng.uniform(.6, 1.8)
        out += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fff" fill-opacity="{rng.uniform(.15, .6):.2f}"/>'
    return out + "\n"


# 1 · Was ist KI? Ein menschliches Profil löst sich ein wenig in Lichtpunkte auf,
# die rechts wieder zu einem Computerprogramm zusammenfinden.
def was_ist_ki(acc):
    rng = random.Random(7)
    light = shade(acc, .7)
    b = stars(rng, 80, acc)
    b += f'<ellipse cx="600" cy="180" rx="520" ry="220" fill="url(#halo)"/>\n'
    prof = ("M250,360 L250,300 C200,280 170,236 174,180 C178,112 236,62 312,62 C386,62 440,112 444,178 "
            "C446,200 454,214 470,232 C477,241 470,248 459,250 L450,252 C454,276 449,294 426,299 "
            "C410,301 398,306 396,328 L396,360")
    b += f'<path d="{prof}" fill="#ffffff" fill-opacity=".10" stroke="{light}" stroke-width="3" stroke-opacity=".9"/>\n'
    # Programmfenster rechts
    X0, Y0, X1, Y1 = 830, 70, 1140, 292
    b += (f'<rect x="{X0}" y="{Y0}" width="{X1 - X0}" height="{Y1 - Y0}" rx="16" fill="#ffffff" fill-opacity=".10" '
          f'stroke="{light}" stroke-width="3" stroke-opacity=".9"/>'
          f'<line x1="{X0}" y1="{Y0 + 30}" x2="{X1}" y2="{Y0 + 30}" stroke="{light}" stroke-opacity=".5" stroke-width="1.5"/>')
    for i, c in enumerate(["#ff9b8a", "#ffd479", "#9be3a6"]):
        b += f'<circle cx="{X0 + 20 + i * 18}" cy="{Y0 + 15}" r="5" fill="{c}" fill-opacity=".85"/>'
    b += "\n"
    # Codezeilen: Einrückung und Länge, als Folge leuchtender Punkte
    code = [(0, 5), (1, 8), (2, 6), (2, 9), (1, 3), (1, 7), (2, 5), (0, 2)]
    targets = []
    for r, (ind, ln) in enumerate(code):
        y = Y0 + 50 + r * 22
        x = X0 + 26 + ind * 26
        colr = [light, "#ffd479", "#9be3a6", "#ff9b8a"][(r + ln) % 4]
        b += (f'<rect x="{x - 6}" y="{y - 6}" width="{ln * 20 + 12}" height="12" rx="6" fill="{colr}" fill-opacity=".22"/>')
        for k in range(ln):
            targets.append((x + k * 20 + 3, y))
            b += f'<circle cx="{x + k * 20 + 3}" cy="{y}" r="3.6" fill="#fff" fill-opacity=".95"/>'
    b += "\n"
    # Punkte im Kopf
    pts = []
    for _ in range(170):
        x, y = rng.uniform(190, 440), rng.uniform(75, 300)
        if (x - 312) ** 2 / 135 ** 2 + (y - 180) ** 2 / 118 ** 2 < 1:
            pts.append((x, y))
    head_n = len(pts)
    # Unterwegs: der Strom weitet sich nur wenig und zieht sich zum Fenster wieder zusammen
    for _ in range(230):
        t = rng.random()
        x = 440 + t * 380
        cy = 180 + (181 - 180) * t
        sigma = 22 + 48 * math.sin(math.pi * t)
        y = cy + rng.gauss(0, sigma) * (1 - .5 * t)
        pts.append((x, y))
    lines = ""
    for i, (x, y) in enumerate(pts):
        for (u, v) in pts[i + 1:i + 40]:
            d = math.hypot(x - u, y - v)
            if d < 46:
                lines += f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{u:.0f}" y2="{v:.0f}" stroke="{light}" stroke-opacity="{.45 * (1 - d / 46):.2f}" stroke-width="1.2"/>'
    # Die letzten Punkte des Stroms münden in die Codezeilen
    stream = sorted(pts[head_n:], key=lambda p: -p[0])[:40]
    for (tx, ty) in targets:
        sx, sy = min(stream, key=lambda p: (p[1] - ty) ** 2 + (p[0] - 820) ** 2 * .1)
        lines += (f'<path d="M{sx:.0f},{sy:.0f} C{sx + 60:.0f},{sy:.0f} {X0 - 20:.0f},{ty:.0f} {tx:.0f},{ty:.0f}" fill="none" '
                  f'stroke="{light}" stroke-opacity=".22" stroke-width="1"/>')
    b += lines + "\n"
    for i, (x, y) in enumerate(pts):
        r = rng.uniform(1.6, 4.2) if i < head_n else rng.uniform(1, 3.4)
        b += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fff" fill-opacity="{rng.uniform(.55, 1):.2f}"/>'
    b += "\n"
    for cx, cy, r in [(312, 165, 70), (630, 180, 60), (985, 180, 90)]:
        b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#glow)" fill-opacity=".2"/>'
    return svg(b, "Künstlerisches Titelbild: Ein menschliches Profil löst sich in Lichtpunkte auf, die als Netz nach rechts strömen und sich dort zu den Zeilen eines Computerprogramms zusammenfügen.", acc,
               head=heading(acc, [("Was ist KI?", 52)], 640, 328, "middle", (640, 312, 260, 60)))


# 2 · Lernende Systeme: Aus wirren Punkten entsteht von links nach rechts Ordnung;
# rechts liegt die Linie genau zwischen Kreisen und Quadraten.
def wie_lernt_ki(acc):
    rng = random.Random(11)
    warm, light = "#f2a46b", shade(acc, .72)
    b = stars(rng, 50, acc)
    b += f'<ellipse cx="900" cy="180" rx="380" ry="200" fill="url(#halo)"/>\n'
    border = lambda x: 158 + 22 * math.sin(x / 190 + .6)       # Trennlinie, leicht über der Mitte
    for col in range(46):
        t = col / 45                                             # 0 = Chaos, 1 = Ordnung
        x_base = 50 + col * 24.5
        yb = border(x_base)
        rows = [(yb - 18 - 27 * k, True) for k in range(7)] + [(yb + 18 + 27 * k, False) for k in range(8)]
        for y_order, cls in rows:
            if not 12 < y_order < H - 12:
                continue
            x = x_base + rng.uniform(-60, 60) * (1 - t) ** 2
            y = y_order + rng.uniform(-150, 150) * (1 - t) ** 1.6
            r = 3 + 3.5 * t * rng.uniform(.7, 1)
            colr = (light if cls else warm) if t > .25 or rng.random() < t * 4 else "#ffffff"
            op = .35 + .6 * t
            if cls:
                b += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{colr}" fill-opacity="{op:.2f}"/>'
            else:
                b += (f'<rect x="{x - r:.0f}" y="{y - r:.0f}" width="{2 * r:.1f}" height="{2 * r:.1f}" rx="{r * .3:.1f}" '
                      f'fill="{colr}" fill-opacity="{op:.2f}" transform="rotate({(1 - t) * rng.uniform(-60, 60):.0f} {x:.0f} {y:.0f})"/>')
        b += "\n"
    # Linie: links unruhig, nach rechts beruhigt sie sich genau auf die Trennlinie
    path = "M30," + f"{border(30):.1f} " + " ".join(
        f"L{x},{border(x) + 75 * math.exp(-(x - 30) / 260) * math.sin((x - 30) * .045):.1f}" for x in range(38, 1200, 8))
    b += f'<path d="{path}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/>\n'
    return svg(b, "Künstlerisches Titelbild: Links wirbeln Punkte und Quadrate durcheinander, nach rechts ordnen sie sich; eine anfangs unruhige Linie kommt genau zwischen Kreisen und Quadraten zur Ruhe.", acc,
               head=heading(acc, [("Lernende Systeme", 52)], 56, 82, "start", (250, 64, 310, 72)))


# 3 · Deep Learning: Leuchtende Schichten unterschiedlicher Grösse reihen sich in die Tiefe.
def deep_learning(acc):
    rng = random.Random(5)
    light = shade(acc, .7)
    b = stars(rng, 70, acc)
    vx, vy = 900, 175
    b += f'<circle cx="{vx}" cy="{vy}" r="230" fill="url(#halo)"/><circle cx="{vx}" cy="{vy}" r="70" fill="url(#glow)" fill-opacity=".5"/>\n'
    # Verhältnisse wie bei einem gängigen Bildklassifikator: breite Eingabe, gleich breite
    # verborgene Schichten, schmale Ausgabe (z. B. 784 → 512 → … → 512 → 10).
    counts = [8, 5, 5, 5, 5, 5, 5, 5, 2]
    layers = []
    for k in range(len(counts)):
        s = .82 ** k
        layers.append((vx + (140 - vx) * s, s, counts[k]))
    for cx, s, m in reversed(layers):
        h, w = 300 * s * (.45 + .55 * m / 8), 80 * s
        op = .12 + .5 * s
        b += (f'<rect x="{cx - w / 2:.0f}" y="{vy - h / 2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{14 * s:.0f}" '
              f'fill="#fff" fill-opacity="{op * .25:.2f}" stroke="{light}" stroke-opacity="{op:.2f}" stroke-width="{2 * s + .5:.1f}"/>\n')
    nodes = []
    for cx, s, m in layers:
        h = 300 * s * (.45 + .55 * m / 8)
        nodes.append([(cx, vy - h / 2 + h * (j + .5) / m, s) for j in range(m)])
    for a, c in zip(nodes, nodes[1:]):
        for (x1, y1, s1) in a:
            for (x2, y2, s2) in c:
                if rng.random() < .75:
                    b += f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="{light}" stroke-opacity="{.35 * s1:.2f}" stroke-width="{1.4 * s1 + .3:.1f}"/>'
    b += "\n"
    for row in nodes:
        for (x, y, s) in row:
            b += (f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{16 * s:.1f}" fill="url(#glow)" fill-opacity="{.5 * s:.2f}"/>'
                  f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{6 * s + 1:.1f}" fill="#fff" fill-opacity="{.4 + .6 * s:.2f}"/>')
    return svg(b, "Künstlerisches Titelbild: Leuchtende Schichten aus Lichtpunkten reihen sich hintereinander in die Tiefe, verbunden durch feine Lichtfäden.", acc,
               head=heading(acc, [("Einführung in", 30), ("Deep Learning", 52)], 1150, 322, "end", (990, 290, 260, 90)))


# 4 · Sprachmodelle: Aus einem hellen Kern fliessen Buchstabenströme und fächern sich sanft auf.
def sprachmodelle(acc):
    rng = random.Random(3)
    light = shade(acc, .75)
    sx, sy = 150, 180
    defs = (f'<linearGradient id="strang" gradientUnits="userSpaceOnUse" x1="{sx}" y1="0" x2="1200" y2="0">'
            f'<stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset=".05" stop-color="#ffffff" stop-opacity=".9"/>'
            f'<stop offset=".35" stop-color="{light}" stop-opacity=".8"/><stop offset="1" stop-color="{light}" stop-opacity=".35"/></linearGradient>'
            f'<filter id="weich" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>')
    b = stars(rng, 60, acc)
    b += f'<ellipse cx="{sx + 110}" cy="{sy}" rx="300" ry="170" fill="url(#halo)"/>\n'
    letters = "ABCDEFGHIJKLMNOPRSTUVWZaeinrstudhlmgo?!.,ÄÖÜäöü"
    smooth = lambda t: t * t * (3 - 2 * t)
    paths, glyphs = "", ""
    for k in range(13):
        spread = (k - 6) / 6
        weight = math.exp(-abs(spread) * 1.6)
        pts = []
        for i in range(90):
            t = i / 89
            x = sx + t * 1080
            fan = smooth(min(1, t * 1.25)) ** 1.15
            y = sy + spread * (16 + 160 * fan) + 12 * math.sin(t * 9 + k) * fan
            pts.append((x, y))
        d = "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
        paths += f'<path d="{d}" fill="none" stroke="url(#strang)" stroke-opacity="{.3 + .6 * weight:.2f}" stroke-width="{1 + 3 * weight:.1f}" stroke-linecap="round"/>'
        for i in range(14, 90, 4):
            if rng.random() < .25 + .55 * weight:
                x, y = pts[i]
                t = i / 89
                size = (11 + 14 * weight * rng.uniform(.6, 1.1)) * min(1, .4 + t * 2)
                op = (.3 + .65 * weight) * min(1, (t - .12) * 5) * (1 - .45 * t)
                glyphs += (f'<text x="{x:.0f}" y="{y + size * .35:.0f}" font-family="Georgia, \'Times New Roman\', serif" font-size="{size:.0f}" '
                           f'fill="#fff" fill-opacity="{op:.2f}" text-anchor="middle" transform="rotate({rng.uniform(-20, 20) * t:.0f} {x:.0f} {y:.0f})">{rng.choice(letters)}</text>')
    # weicher Lichtschweif hinter den Strängen, dann die Stränge, dann der Kern
    b += f'<g filter="url(#weich)" opacity=".55">{paths}</g>\n{paths}\n{glyphs}\n'
    b += (f'<ellipse cx="{sx + 70}" cy="{sy}" rx="190" ry="80" fill="url(#glow)" fill-opacity=".35"/>'
          f'<circle cx="{sx}" cy="{sy}" r="70" fill="url(#glow)" fill-opacity=".6"/>'
          f'<circle cx="{sx}" cy="{sy}" r="26" fill="url(#glow)" fill-opacity=".9"/>\n')
    return svg(b, "Künstlerisches Titelbild: Aus einem hellen Kern fliessen Buchstaben in vielen Bahnen nach rechts und fächern sich sanft auf, die mittleren Bahnen leuchten am stärksten.", acc, defs,
               head=heading(acc, [("Sprachmodelle", 52)], 56, 326, "start", (230, 310, 280, 62)))


COURSES = {"1-klasse": "#69419b", "4-klasse": "#1371a0"}
BILDER = {"1-klasse": {"kapitel_was_ist_ki": was_ist_ki, "kapitel_wie_lernt_ki": wie_lernt_ki,
                       "kapitel_deep_learning": deep_learning,
                       "kapitel_sprachmodelle": sprachmodelle},
          "4-klasse": {"kapitel_was_ist_ki": was_ist_ki, "kapitel_wie_lernt_ki": wie_lernt_ki,
                       "kapitel_sprachmodelle": sprachmodelle}}

if __name__ == "__main__":
    for klasse, bilder in BILDER.items():
        out = ROOT / "kurse/irn" / klasse / "assets/grafiken"
        for name, fn in bilder.items():
            (out / f"{name}.svg").write_text(fn(COURSES[klasse]), encoding="utf-8")
            print(out / f"{name}.svg")
