"""Erzeugt die Lernart-Grafiken (SVG) für IRN 1 im Stil der inf-schule-KI-Landkarte.

Aufruf: python scripts/irn_lernart_grafiken.py kurse/irn/1-klasse/assets/grafiken
"""
import sys
from pathlib import Path
from xml.sax.saxutils import escape
OUT=Path(sys.argv[1])
BLUE="#4472c4"; LIGHT="#d6dcee"; INK="#1f1f1f"; BUB="#eeeeee"; BUBLINE="#2f5597"
FONT='font-family="Arial, Helvetica, sans-serif"'

def chevron(x,y,w,h,d,fill):
    return f'<polygon points="{x},{y} {x+w-d},{y} {x+w},{y+h/2} {x+w-d},{y+h} {x},{y+h} {x+d},{y+h/2}" fill="{fill}"/>'

def text(cx,cy,lines,size,fill=INK,weight="normal",lh=1.2):
    n=len(lines); out=[]
    for i,l in enumerate(lines):
        yy=cy+(i-(n-1)/2)*size*lh+size*0.35
        out.append(f'<text x="{cx}" y="{yy:.1f}" text-anchor="middle" font-size="{size}" font-weight="{weight}" fill="{fill}" {FONT}>{escape(l)}</text>')
    return "".join(out)

def phase_row(x0,y,h,d,blue_w,blue_label,phases):
    """phases: list of (width, title, subtitle-lines). Returns svg, centres."""
    s=[chevron(x0,y,blue_w,h,d,BLUE),text(x0+blue_w/2+d/3,y+h/2,blue_label,30,"#fff")]
    x=x0+blue_w-d+14; centres=[]
    for w,title,sub in phases:
        s.append(chevron(x,y,w,h,d,LIGHT))
        cx=x+w/2+d/4
        if sub:
            s.append(text(cx,y+h/2-16,title,30))
            s.append(text(cx,y+h/2+12+len(sub)*11,sub,21,lh=1.25))
        else:
            s.append(text(cx,y+h/2,title,30))
        centres.append(cx); x+=w-d+14
    return "".join(s),centres,x+d-14

def bubble(x,y,w,h,lines,tx,ty,base=None,size=25):
    """Sprechblase mit Spitze nach oben oder unten zum Punkt (tx,ty)."""
    r=24; bw=34
    b=min(max(base if base is not None else tx, x+r+bw/2+6), x+w-r-bw/2-6)
    b1,b2=b-bw/2,b+bw/2
    if tx>x+w or tx<x:  # Spitze seitlich
        c=min(max(base if base is not None else ty, y+r+bw/2+4), y+h-r-bw/2-4); c1,c2=c-bw/2,c+bw/2
        if tx>x+w:
            p=(f"M{x+r},{y} H{x+w-r} A{r},{r} 0 0 1 {x+w},{y+r} V{c1} L{tx},{ty} L{x+w},{c2} V{y+h-r} A{r},{r} 0 0 1 {x+w-r},{y+h} "
               f"H{x+r} A{r},{r} 0 0 1 {x},{y+h-r} V{y+r} A{r},{r} 0 0 1 {x+r},{y} Z")
        else:
            p=(f"M{x+r},{y} H{x+w-r} A{r},{r} 0 0 1 {x+w},{y+r} V{y+h-r} A{r},{r} 0 0 1 {x+w-r},{y+h} "
               f"H{x+r} A{r},{r} 0 0 1 {x},{y+h-r} V{c2} L{tx},{ty} L{x},{c1} V{y+r} A{r},{r} 0 0 1 {x+r},{y} Z")
    elif ty>y+h:  # Spitze unten
        p=(f"M{x+r},{y} H{x+w-r} A{r},{r} 0 0 1 {x+w},{y+r} V{y+h-r} A{r},{r} 0 0 1 {x+w-r},{y+h} "
           f"H{b2} L{tx},{ty} L{b1},{y+h} H{x+r} A{r},{r} 0 0 1 {x},{y+h-r} V{y+r} A{r},{r} 0 0 1 {x+r},{y} Z")
    else:       # Spitze oben
        p=(f"M{x+r},{y} H{b1} L{tx},{ty} L{b2},{y} H{x+w-r} A{r},{r} 0 0 1 {x+w},{y+r} V{y+h-r} A{r},{r} 0 0 1 {x+w-r},{y+h} "
           f"H{x+r} A{r},{r} 0 0 1 {x},{y+h-r} V{y+r} A{r},{r} 0 0 1 {x+r},{y} Z")
    return f'<path d="{p}" fill="{BUB}" stroke="{BUBLINE}" stroke-width="3" stroke-linejoin="round"/>'+text(x+w/2,y+h/2,lines,size)

def svg(w,h,body,title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img">'
            f'<title>{escape(title)}</title><rect width="{w}" height="{h}" fill="#fff"/>{body}</svg>\n')

# 1) Überwachtes Lernen, vereinfacht
H,D=150,58
row,c,end=phase_row(10,10,H,D,330,["überwachtes","Lernen"],[(300,["Training"],["Trainingsdaten"]),(300,["Test"],["Testdaten"]),(300,["Anwendung"],["neue Daten"])])
(OUT/"lernart_ueberwacht_einfach.svg").write_text(svg(end+10,H+20,row,"Überwachtes Lernen: Training, Test, Anwendung"),encoding="utf-8")

# 2) Unüberwachtes Lernen, vereinfacht
phases=[(300,["Daten","sammeln"],None),(400,["Training"],["Kategorien finden und","Daten zuordnen"]),(330,["Anwendung"],["neue Daten","zuordnen"])]
row,c,end=phase_row(10,10,H,D,360,["unüberwachtes","Lernen"],phases)
(OUT/"lernart_unueberwacht_einfach.svg").write_text(svg(end+10,H+20,row,"Unüberwachtes Lernen: Daten sammeln, Training, Anwendung"),encoding="utf-8")

# 3) Unüberwachtes Lernen, detailliert
Y=250
row,c,end=phase_row(10,Y,H,D,360,["unüberwachtes","Lernen"],phases)
W=end+10
bub=[
 bubble(200,30,330,120,["① Welche Merkmale","zählen?"],c[0]+10,Y+8),
 bubble(550,30,270,120,["② Wie viele","Gruppen?"],c[1]-60,Y+8),
 bubble(845,30,280,120,["③ Ausreisser?"],c[1]+105,Y+8),
 bubble(170,Y+H+70,360,120,["④ Datenschutz bei","Personendaten?"],c[0]+20,Y+H-8),
 bubble(600,Y+H+70,360,150,["⑤ Keine richtige","Lösung: Gruppen","nicht überprüfbar"],c[1]+10,Y+H-8),
 bubble(1030,Y+H+70,330,120,["⑥ Was bedeuten","die Gruppen?"],c[2],Y+H-8),
]
(OUT/"lernart_unueberwacht_detail.svg").write_text(svg(max(W,1380),Y+H+250,row+"".join(bub),"Unüberwachtes Lernen mit typischen Problemen"),encoding="utf-8")

# 4) Verstärkendes Lernen, detailliert (Kreislauf)
def arrow(path,head):
    return (f'<path d="{path}" fill="none" stroke="{BLUE}" stroke-width="26"/>'
            f'<polygon points="{head}" fill="{BLUE}"/>')
L,R,T,B=560,1000,300,640   # Mittelpunkte der vier Stationen
body=[chevron(40,T-60,380,120,55,BLUE),text(250,T,["Verstärkendes","Lernen"],30,"#fff"),
 text(L,T,["Zustand","erfassen"],30), text(R,T,["beste Aktion","durchführen"],30),
 text(R,B,["Folgezustand","bewerten"],30), text(L,B,["Güte der","Aktion","anpassen"],30),
 arrow(f"M{L+40},{T-80} Q{(L+R)/2},{T-150} {R-80},{T-95}",f"{R-90},{T-125} {R-30},{T-90} {R-85},{T-60}"),
 arrow(f"M{R+40},{T+65} Q{R+75},{(T+B)/2} {R+40},{B-90}",f"{R+5},{B-100} {R+40},{B-45} {R+72},{B-102}"),
 arrow(f"M{R-50},{B+90} Q{(L+R)/2},{B+150} {L+90},{B+95}",f"{L+100},{B+65} {L+40},{B+100} {L+95},{B+128}"),
 arrow(f"M{L-90},{B-80} Q{L-125},{(T+B)/2} {L-90},{T+90}",f"{L-122},{T+102} {L-90},{T+45} {L-55},{T+98}"),
]
bub=[
 bubble(1190,90,330,120,["① Ausprobieren oder","Bewährtes nutzen?"],R+105,T-15,base=170,size=24),
 bubble(1190,250,330,120,["② Ausprobieren in der","echten Welt riskant?"],R+105,T+15,base=300,size=24),
 bubble(1190,520,330,120,["③ Belohnung kommt","erst spät"],R+110,B-15,base=590,size=24),
 bubble(1190,680,330,120,["④ Misst die Belohnung","das eigentliche Ziel?"],R+110,B+15,base=720,size=24),
 bubble(40,560,320,120,["⑤ Sehr viele","Durchgänge nötig"],L-95,B,size=24),
]
(OUT/"lernart_verstaerkend_detail.svg").write_text(svg(1560,860,"".join(body)+"".join(bub),"Verstärkendes Lernen mit typischen Problemen"),encoding="utf-8")
# 5) Überwachtes Lernen, detailliert
def back(x1,x2,y,depth,label):
    """Rückpfeil unter der Pfeilreihe von x1 (Start) nach x2 (Ziel, mit Spitze)."""
    yb=y+depth
    path=f"M{x1},{y} C{x1},{yb} {x2},{yb} {x2},{y+14}"
    head=f"{x2-11},{y+30} {x2},{y+4} {x2+11},{y+30}"
    my=y+depth*0.75
    return (f'<path d="{path}" fill="none" stroke="{INK}" stroke-width="4"/><polygon points="{head}" fill="{INK}"/>'
            f'<rect x="{(x1+x2)/2-len(label)*6.2}" y="{my-15}" width="{len(label)*12.4}" height="28" fill="#fff"/>'
            +text((x1+x2)/2,my-1,[label],22))
Y=230; H=160  # etwas höher, weil die Grafik breiter ist (gleiche Pfeilhöhe auf der Seite)
phases=[(250,["Daten","sammeln"],None),(300,["Daten labeln"],["(Kategorien zuordnen)"]),(320,["Daten aufteilen"],["Training/Test (zufällig)"]),
        (250,["Training"],["Trainingsdaten"]),(230,["Test"],["Testdaten"]),(260,["Anwendung"],["neue Daten"])]
row,c,end=phase_row(10,Y,H,D,330,["überwachtes","Lernen"],phases)
W=end+10
arrows=back(c[4]-55,c[3]-30,Y+H,95,"Verfahren ändern")+back(c[4]-20,c[2],Y+H,165,"Aufteilung ändern")+back(c[4]+15,c[0],Y+H,230,"Datenbasis ändern")
W=max(W,1770)
bub=[
 bubble(20,20,325,150,["① Bias: Daten alt,","fehlerhaft, nicht","repräsentativ"],c[0]-95,Y+8,size=23),
 bubble(360,20,235,120,["② Daten-","beschaffung legal?"],c[0]+25,Y+8,size=23),
 bubble(610,20,245,120,["③ Labels falsch","oder aufwendig?"],c[1],Y+8,size=23),
 bubble(870,20,305,120,["④ Verfahren wählen","und anpassen"],c[3]-15,Y+8,size=23),
 bubble(1190,20,195,120,["⑤ Qualitäts-","ermittlung"],c[4],Y+8,size=23),
 bubble(1390,20,250,120,["⑥ Unbekannte","Fälle?"],c[5]-10,Y+8,size=23),
 bubble(1400,Y+H+60,188,130,["⑦ Fehlfunktion,","Diskriminierung","wegen Bias?"],c[5]-30,Y+H-8,size=21),
 bubble(1598,Y+H+60,166,130,["⑧ Ergebnisse","nachvoll-","ziehbar?"],c[5]+40,Y+H-8,size=21),
]
(OUT/"lernart_ueberwacht_detail.svg").write_text(svg(W,Y+H+215,row+arrows+"".join(bub),"Überwachtes Lernen mit typischen Problemen"),encoding="utf-8")
print("ok")
