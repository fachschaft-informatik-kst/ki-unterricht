---
title: "KI-Unterricht"
author: "Kantonsschule Stadelhofen"
lang: de-CH
---

# Musterlösung · Vom Neuron zum neuronalen Netz

1. Vor dem Lernschritt ist die Summe −0,3, die Ausgabe 0 statt 1. Beim ersten, bereits richtigen Fall (0,0) wird nichts geändert. Beim zweiten Fall (0,1) steigt das Gewicht Freund:innen von 0,2 auf 0,4 und der Bias von −0,5 auf −0,3; das Sonnengewicht bleibt 0,2 (Eingabe 0). Die neue Summe ist 0,1, die Ausgabe 1. Für (1,0) ergibt sich jedoch −0,1 und damit 0 statt 1. Ein korrigierter Fehler bedeutet also noch nicht, dass alle Fälle richtig sind.
2. Die neue Regel verlangt 0, 1, 1, 0. Beispielsweise trennt die OR-Gerade drei Fälle richtig, aber (1,1) falsch. Eine zweite parallele Gerade kann (1,1) ausschliessen, lässt jedoch (0,0) auf der Ja-Seite. Die Ja- und Nein-Punkte liegen diagonal gegenüber; ihre Verbindungsstrecken schneiden sich. Keine einzelne Gerade trennt beide Gruppen vollständig. Zwei parallele Geraden können die Ja-Punkte in einem Streifen einschliessen.
3. Für (0,0) ergeben OR, NAND und AND die Werte 0, 1, 0; für (0,1) die Werte 1, 1, 1; für (1,1) die Werte 1, 0, 0. OR allein würde (1,1) fälschlich zulassen, NAND allein (0,0). AND lässt nur die Fälle zu, die beide Teilneuronen erlauben. Links ist die Eingabeschicht, in der Mitte die Zwischenschicht, rechts die Ausgabeschicht.
4. Ein möglicher Weg: Beim NAND-Zwischenneuron den Bias von 1,5 auf 2,5 erhöhen. Vermutung: Die braune Grenze verschiebt sich nach oben rechts und (1,1) kommt ins Ja-Gebiet. Vorher: 0, 1, 1, 0; nachher: 0, 1, 1, 1. NAND liefert dann bei allen vier Fällen 1, das AND-Ausgabeneuron folgt somit OR. (0,0) bleibt Nein, weil OR dort 0 liefert. Auch Bias 2,0 funktioniert, weil die Aktivierung ab Summe 0 erfolgt. Andere funktionierende Einzeländerungen sind möglich. Das Zurücksetzen stellt XOR wieder her.
