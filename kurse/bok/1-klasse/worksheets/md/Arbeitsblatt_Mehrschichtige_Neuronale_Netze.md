---
title: "KI-Unterricht"
author: "Kantonsschule Stadelhofen"
lang: de-CH
---

# Vom Neuron zum neuronalen Netz

## 1 · Die Herausforderung: Kann ein Neuron jede Regel lernen?
Kann ein einzelnes Neuron jede Entscheidungsregel lernen, wenn man nur die richtigen Gewichte findet? Bisher reicht mindestens eine Bedingung: Sonne oder Freund:innen. Neu gehen wir nur, wenn genau eine zutrifft. Lässt sich das mit einem einzigen Neuron lernen?

Blauer Punkt = Ziel Ja, rotes Kreuz = Ziel Nein. Eine Gerade teilt die Fläche in zwei Entscheidungsgebiete.

Zeichnen Sie rechts eine Gerade ein, die möglichst viele Fälle richtig trennt. Markieren Sie die Ja-Seite. Versuchen Sie es mit einer anders gelegenen Geraden (zweite Farbe oder gestrichelt). Welche Fälle sind jeweils falsch? Wie könnten Sie mit zwei Geraden ein Ja-Gebiet bilden? Zeichnen und begründen Sie Ihre Idee.


## 2 · Bauen Sie aus Teilentscheidungen eine Lösung
OR erlaubt mindestens eine Bedingung. NAND erlaubt alle Fälle ausser dem mit beiden Bedingungen. AND erhält die beiden Teilergebnisse.

AND gibt nur dann 1 aus, wenn beide Teilentscheidungen 1 sind. Vergleichen Sie die Grafik mit Ihrem eigenen Vorschlag.

Füllen Sie die Tabelle für OR, NAND und AND aus. Prüfen Sie damit Ihre Idee aus Aufgabe 1. Welcher falsche Fall würde durchkommen, wenn nur OR bzw. nur NAND entscheiden dürfte? Beschriften Sie die drei Schichten der Grafik.

| (Sonne, Freund:innen) | OR | NAND | AND der beiden |
|---|---|---|---|
| (0,0) | … | … | … |
| (0,1) | … | … | … |
| (1,1) | … | … | … |

## 3 · Forscherauftrag: Verändern Sie das Entscheidungsgebiet
Die Startwerte lösen die Regel «genau eine Bedingung». Mit nur einer Parameteränderung soll das Netz wieder die alte Regel «mindestens eine» erfüllen.

Notieren Sie Zwischenneuron, Parameter und alten/neuen Wert. Prüfen Sie, ob Ihre Vermutung mit der Grafik übereinstimmt. Bei einem Fehlversuch dürfen Sie denselben Parameter weiter verändern oder zurücksetzen.

Experiment 1: Prüfen Sie die vier Fälle. Experiment 2: Das Netz soll neu auch bei (1,1) Ja sagen, ohne bei (0,0) Ja zu sagen oder die bisherigen Ja-Fälle zu verlieren. Wählen Sie ein Zwischenneuron und genau ein Gewicht oder den Bias. Vermuten Sie vorab, wie sich die Grenze verschiebt. Testen Sie, notieren Sie die vier Ausgaben und erklären Sie Ihre Lösung. Setzen Sie die Gewichte zurück.

| Fall (Sonne, Freund:innen) | Ausgabe vorher | Ausgabe nachher |
|---|---|---|
| (0,0) | … | … |
| (0,1) | … | … |
| (1,0) | … | … |
| (1,1) | … | … |
