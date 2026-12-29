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


def svg(body, title, acc, defs=""):
    dark, light = shade(acc, -.55), shade(acc, -.25)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{title}">\n'
            f'<title>{title}</title>\n<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{dark}"/><stop offset="1" stop-color="{light}"/></linearGradient>'
            f'<radialGradient id="glow"><stop offset="0" stop-color="#ffffff" stop-opacity=".9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="halo"><stop offset="0" stop-color="{shade(acc, .55)}" stop-opacity=".55"/><stop offset="1" stop-color="{shade(acc, .55)}" stop-opacity="0"/></radialGradient>'
            f'<clipPath id="rund"><rect width="{W}" height="{H}" rx="18"/></clipPath>{defs}</defs>\n'
            f'<g clip-path="url(#rund)"><rect width="{W}" height="{H}" fill="url(#bg)"/>\n{body}</g></svg>\n')


def stars(rng, n, acc, x0=0, x1=W):
    out = ""
    for _ in range(n):
        x, y, r = rng.uniform(x0, x1), rng.uniform(0, H), rng.uniform(.6, 1.8)
        out += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fff" fill-opacity="{rng.uniform(.15, .6):.2f}"/>'
    return out + "\n"


# 1 · Was ist KI? Ein menschliches Profil zerfällt in Lichtpunkte und wird zu einem Netz.
def was_ist_ki(acc):
    rng = random.Random(7)
    light = shade(acc, .7)
    b = stars(rng, 90, acc)
    b += f'<ellipse cx="560" cy="180" rx="420" ry="220" fill="url(#halo)"/>\n'
    # Profil (Blick nach rechts) als Umriss
    prof = ("M330,360 L330,300 C280,280 250,236 254,180 C258,112 316,62 392,62 C466,62 520,112 524,178 "
            "C526,200 534,214 550,232 C557,241 550,248 539,250 L530,252 C534,276 529,294 506,299 "
            "C490,301 478,306 476,328 L476,360")
    b += f'<path d="{prof}" fill="#ffffff" fill-opacity=".10" stroke="{light}" stroke-width="3" stroke-opacity=".9"/>\n'
    # Punkte innerhalb des Kopfes werden nach rechts zu fliegenden Partikeln
    pts = []
    for _ in range(170):
        x, y = rng.uniform(270, 520), rng.uniform(75, 300)
        if (x - 392) ** 2 / 135 ** 2 + (y - 180) ** 2 / 118 ** 2 < 1:
            pts.append((x, y))
    for _ in range(260):
        t = rng.random() ** 1.4
        x = 520 + t * 640
        y = 180 + rng.gauss(0, 30 + 90 * t)
        pts.append((x, y))
    # Verbindungen zwischen nahen Punkten
    lines = ""
    for i, (x, y) in enumerate(pts):
        for (u, v) in pts[i + 1:i + 40]:
            d = math.hypot(x - u, y - v)
            if d < 46:
                lines += f'<line x1="{x:.0f}" y1="{y:.0f}" x2="{u:.0f}" y2="{v:.0f}" stroke="{light}" stroke-opacity="{.45 * (1 - d / 46):.2f}" stroke-width="1.2"/>'
    b += lines + "\n"
    for x, y in pts:
        r = rng.uniform(1.6, 4.2) if x < 520 else rng.uniform(1, 3.4)
        b += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#fff" fill-opacity="{rng.uniform(.55, 1):.2f}"/>'
    b += "\n"
    for cx, cy, r in [(392, 165, 70), (760, 175, 60), (1010, 150, 45)]:
        b += f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#glow)" fill-opacity=".25"/>'
    return svg(b, "Künstlerisches Titelbild: Ein menschliches Profil löst sich in Lichtpunkte auf, die sich zu einem Netz verbinden und davonfliegen.", acc)


# 2 · Wie lernt KI? Aus wirren Punkten entsteht von links nach rechts allmählich Ordnung.
def wie_lernt_ki(acc):
    rng = random.Random(11)
    warm, light = "#f2a46b", shade(acc, .72)
    b = stars(rng, 50, acc)
    b += f'<ellipse cx="900" cy="180" rx="380" ry="200" fill="url(#halo)"/>\n'
    for col in range(46):
        t = col / 45                 # 0 = Chaos, 1 = Ordnung
        x_base = 50 + col * 24.5
        for row in range(11):
            y_order = 40 + row * 28
            cls = row < 5.5 + 1.6 * math.sin(col * .18)
            jitter_x, jitter_y = rng.uniform(-60, 60), rng.uniform(-150, 150)
            x = x_base + jitter_x * (1 - t) ** 2
            y = y_order + jitter_y * (1 - t) ** 1.6
            y = 180 + (y - 180) * (1 - .15 * t)
            r = 3 + 3.5 * t * rng.uniform(.7, 1)
            colr = (light if cls else warm) if t > .25 or rng.random() < t * 4 else "#ffffff"
            op = .35 + .6 * t
            if cls:
                b += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="{colr}" fill-opacity="{op:.2f}"/>'
            else:
                b += (f'<rect x="{x - r:.0f}" y="{y - r:.0f}" width="{2 * r:.1f}" height="{2 * r:.1f}" rx="{r * .3:.1f}" '
                      f'fill="{colr}" fill-opacity="{op:.2f}" transform="rotate({(1 - t) * rng.uniform(-60, 60):.0f} {x:.0f} {y:.0f})"/>')
        b += "\n"
    # Eine sanfte Welle, die mit zunehmender Ordnung ruhiger wird
    path = "M40,180 " + " ".join(f"L{40 + i * 8},{180 + 70 * math.exp(-i / 45) * math.sin(i * .35):.1f}" for i in range(1, 146))
    b += f'<path d="{path}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>\n'
    return svg(b, "Künstlerisches Titelbild: Links wirbeln Punkte und Quadrate wild durcheinander, nach rechts ordnen sie sich allmählich zu einem ruhigen Muster.", acc)


# 3 · Deep Learning: Leuchtende Schichten reihen sich in die Tiefe, verbunden durch feine Lichtfäden.
def deep_learning(acc):
    rng = random.Random(5)
    light = shade(acc, .7)
    b = stars(rng, 70, acc)
    vx, vy = 900, 175           # Fluchtpunkt
    b += f'<circle cx="{vx}" cy="{vy}" r="230" fill="url(#halo)"/><circle cx="{vx}" cy="{vy}" r="70" fill="url(#glow)" fill-opacity=".5"/>\n'
    layers = []
    for k in range(9):
        s = .82 ** k
        cx = vx + (140 - vx) * s
        layers.append((cx, s))
    prev = None
    for k, (cx, s) in reversed(list(enumerate(layers))):
        h, w = 300 * s, 80 * s
        op = .12 + .5 * s
        b += (f'<rect x="{cx - w / 2:.0f}" y="{vy - h / 2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{14 * s:.0f}" '
              f'fill="#fff" fill-opacity="{op * .25:.2f}" stroke="{light}" stroke-opacity="{op:.2f}" stroke-width="{2 * s + .5:.1f}"/>\n')
    nodes = []
    for k, (cx, s) in enumerate(layers):
        m = 6 if k < 3 else 5 if k < 6 else 4
        h = 300 * s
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
    return svg(b, "Künstlerisches Titelbild: Leuchtende Schichten aus Lichtpunkten reihen sich hintereinander in die Tiefe, verbunden durch feine Lichtfäden.", acc)


# 4 · Sprachmodelle: Ein Strom aus Buchstaben fächert sich in viele mögliche Wege auf.
def sprachmodelle(acc):
    rng = random.Random(3)
    light = shade(acc, .75)
    b = stars(rng, 60, acc)
    b += f'<ellipse cx="260" cy="180" rx="260" ry="170" fill="url(#halo)"/><circle cx="170" cy="180" r="60" fill="url(#glow)" fill-opacity=".55"/>\n'
    letters = "ABCDEFGHIJKLMNOPRSTUVWZaeinrstudhlmgo?!.,ÄÖÜäöü"
    for k in range(13):
        spread = (k - 6) / 6
        weight = math.exp(-abs(spread) * 1.6)
        pts = []
        for i in range(60):
            t = i / 59
            x = 170 + t * 1060
            y = 180 + spread * 175 * t ** 1.3 + 12 * math.sin(t * 9 + k)
            pts.append((x, y))
        d = "M" + " L".join(f"{x:.0f},{y:.0f}" for x, y in pts)
        b += f'<path d="{d}" fill="none" stroke="{light}" stroke-opacity="{.18 + .4 * weight:.2f}" stroke-width="{1 + 3 * weight:.1f}"/>\n'
        for i in range(4, 60, 3):
            if rng.random() < .25 + .55 * weight:
                x, y = pts[i]
                size = 11 + 14 * weight * rng.uniform(.6, 1.1)
                op = (.3 + .65 * weight) * (1 - .45 * i / 60)
                b += (f'<text x="{x:.0f}" y="{y + size * .35:.0f}" font-family="Georgia, \'Times New Roman\', serif" font-size="{size:.0f}" '
                      f'fill="#fff" fill-opacity="{op:.2f}" text-anchor="middle" transform="rotate({rng.uniform(-20, 20):.0f} {x:.0f} {y:.0f})">{rng.choice(letters)}</text>')
        b += "\n"
    return svg(b, "Künstlerisches Titelbild: Aus einem hellen Punkt strömen Buchstaben in vielen Bahnen nach rechts und fächern sich auf, die mittleren Bahnen leuchten am stärksten.", acc)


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
