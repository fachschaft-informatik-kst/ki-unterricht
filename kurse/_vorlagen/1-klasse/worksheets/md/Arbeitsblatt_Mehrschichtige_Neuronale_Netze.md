---
title: "KI-Unterricht"
author: "Kantonsschule Stadelhofen"
lang: de-CH
---

# Vom Neuron zum neuronalen Netz

## 1 · Ein Fehler ist korrigiert – hat das Neuron schon gelernt?
OR: Sonne = 0, Freund:innen = 1, Ziel = 1. Startgewichte je 0,2, Bias −0,5, Lernrate 0,2.

Ziel für (0,1) ist 1. Berechnen Sie zunächst die Ausgabe. Die erste Eingabe (0,0) ist bereits richtig.

- Fehler = Ziel − Ausgabe
- Gewicht neu = Gewicht alt + Lernrate × Fehler × Eingabe
- Bias neu = Bias alt + Lernrate × Fehler

Vermuten Sie zuerst, welche Zahlen sich beim Fall (0,1) ändern. Prüfen Sie im Neuron-Labor (Experiment 3: OR, Lernrate 0,2, zurücksetzen; zweimal «Nächstes Beispiel»). Füllen Sie die Tabelle beim zweiten Fall aus. Berechnen Sie mit den neuen Werten die Ausgabe für (1,0), ohne weiter zu trainieren. Ist jetzt auch dieser Fall richtig?

| Parameter | Vorher | Nachher |
|---|---|---|
| Gewicht Sonne | … | … |
| Gewicht Freund:innen | … | … |
| Bias | … | … |
| Ausgabe | … | … |

## 2 · Kann eine einzige Gerade die neue Regel erfüllen?
Bisher reicht mindestens eine Bedingung: Sonne oder Freund:innen. Neu gehen wir nur, wenn genau eine zutrifft. Lässt sich das mit einem einzigen Neuron lernen?

Blauer Punkt = Ziel Ja, rotes Kreuz = Ziel Nein. Eine Gerade teilt die Fläche in zwei Entscheidungsgebiete.

Zeichnen Sie rechts eine Gerade ein, die möglichst viele Fälle richtig trennt. Markieren Sie die Ja-Seite. Versuchen Sie es mit einer anders gelegenen Gerade (zweite Farbe oder gestrichelt). Welche Fälle sind jeweils falsch? Wie könnten Sie mit zwei Geraden ein Ja-Gebiet bilden? Zeichnen und begründen Sie Ihre Idee.


## 3 · Bauen Sie aus Teilentscheidungen eine Lösung
OR erlaubt mindestens eine Bedingung. NAND erlaubt alle Fälle ausser dem mit beiden Bedingungen. AND erhält die beiden Teilergebnisse.

AND gibt nur dann 1 aus, wenn beide Teilentscheidungen 1 sind. Vergleichen Sie die Grafik mit Ihrem eigenen Vorschlag.

Füllen Sie die Tabelle für OR, NAND und AND aus. Prüfen Sie damit Ihre Idee aus Aufgabe 2. Welcher falsche Fall würde durchkommen, wenn nur OR bzw. nur NAND entscheiden dürfte? Beschriften Sie die drei Schichten der Grafik.

| (Sonne, Freund:innen) | OR | NAND | AND der beiden |
|---|---|---|---|
| (0,0) | … | … | … |
| (0,1) | … | … | … |
| (1,1) | … | … | … |

## 4 · Forscherauftrag: Verändern Sie das Entscheidungsgebiet
Die Startwerte lösen die Regel «genau eine Bedingung». Mit nur einer Parameteränderung soll das Netz wieder die alte Regel «mindestens eine» erfüllen.

Notieren Sie Zwischenneuron, Parameter und alten/neuen Wert. Prüfen Sie, ob Ihre Vermutung mit der Grafik übereinstimmt. Bei einem Fehlversuch dürfen Sie denselben Parameter weiter verändern oder zurücksetzen.

Experiment 1: Prüfen Sie die vier Fälle. Experiment 2: Das Netz soll neu auch bei (1,1) Ja sagen, ohne bei (0,0) Ja zu sagen oder die bisherigen Ja-Fälle zu verlieren. Wählen Sie ein Zwischenneuron und genau ein Gewicht oder den Bias. Vermuten Sie vorab, wie sich die Grenze verschiebt. Testen Sie, notieren Sie die vier Ausgaben und erklären Sie Ihre Lösung. Setzen Sie die Gewichte zurück.

| Fall (Sonne, Freund:innen) | Ausgabe vorher | Ausgabe nachher |
|---|---|---|
| (0,0) | … | … |
| (0,1) | … | … |
| (1,0) | … | … |
| (1,1) | … | … |
