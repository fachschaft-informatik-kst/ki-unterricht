---
title: "KI-Unterricht"
author: "Kantonsschule Stadelhofen"
lang: de-CH
---

# Ein Neuron · Entscheiden und lernen

## 1 · Zwei Sensoren
Die Sensoren melden 0 oder 1. Bei AND öffnet die Tür, wenn beide Sensoren aktiv sind; bei OR genügt ein aktiver Sensor.

0 bedeutet: Der Sensor meldet nichts. 1 bedeutet: Der Sensor ist aktiv. Die Türentscheidung ist ebenfalls 0 (geschlossen) oder 1 (offen). Bei AND genügt ein einzelner aktiver Sensor nicht.



Wann soll die Tür öffnen? Ergänzen Sie die Tabelle für die beiden Regeln.

| Sensor 1 | Sensor 2 | AND | OR |
|---|---|---|---|
| 0 | 0 | … | … |
| 0 | 1 | … | … |
| 1 | 0 | … | … |
| 1 | 1 | … | … |

## 2 · Das Schwimmbad-Neuron
Wir möchten folgende Entscheidungsregel modellieren: Ich gehe schwimmen, wenn die Sonne scheint oder Freund:innen mitkommen (auch wenn beides zutrifft), aber nur, wenn morgen keine Prüfung stattfindet. Das Neuron multipliziert die Eingaben mit ihren Gewichten und addiert den Bias (Grundeinstellung b).

Bei Eingabe 0 ist der zugehörige Beitrag immer 0. Bei Eingabe 1 geht das ganze Gewicht in die Summe ein. Positive Gewichte unterstützen Ja, negative wirken dagegen. Der Bias b legt den Ausgangspunkt der Summe fest, auch wenn alle Eingaben 0 sind.



Experiment 1 im Neuron-Labor: Notieren Sie zuerst die Startgewichte, den Bias und die Anzahl richtiger Entscheidungen. Verändern Sie nur das Gewicht für «Prüfung morgen», bis alle acht Entscheidungen der Regel entsprechen. Tragen Sie die Werte ein. Verändern Sie danach auch die anderen Gewichte und den Bias. Was bewirkt ein negatives Gewicht bei Eingabe 1? Wie beeinflusst der Bias die Entscheidung?

| Einstellung | Sonne | Freund:innen | Prüfung | Bias (b) | Richtig / 8 |
|---|---|---|---|---|---|
| Startwerte | … | … | … | … | … |
| Alle Fälle richtig | … | … | … | … | … |

## 3 · Rechnen von Hand
Multiplizieren Sie jede Eingabe mit ihrem Gewicht, addieren Sie die Produkte und den Bias b. Die Gewichte und der Bias stehen bei jeder Unteraufgabe.

Rechenbeispiel für AND bei x₁ = 1 und x₂ = 0: 1 × 1 + 0 × 1 − 1,5 = −0,5 → Ausgabe 0. Verwenden Sie bei jeder Zeile die vorgegebenen Werte der jeweiligen Regel.

- Summe = x₁ · w₁ + x₂ · w₂ + b
- Summe ≥ 0 → Ausgabe 1 · Summe < 0 → Ausgabe 0

Tragen Sie zuerst für jede Regel und Eingabekombination die erwartete Ausgabe (Ziel) ein. Berechnen Sie danach die gewichtete Summe und die Ausgabe des Neurons. Vergleichen Sie die berechnete mit der erwarteten Ausgabe.

### a) AND – w₁ = 1, w₂ = 1, b = −1,5
| x₁ | x₂ | Berechnung der Summe | Ausgabe | Erwartete Ausgabe |
|---|---|---|---|---|
| 0 | 0 | … | … | … |
| 0 | 1 | … | … | … |
| 1 | 0 | … | … | … |
| 1 | 1 | … | … | … |

### b) OR – w₁ = 1, w₂ = 1, b = −0,5
| x₁ | x₂ | Berechnung der Summe | Ausgabe | Erwartete Ausgabe |
|---|---|---|---|---|
| 0 | 0 | … | … | … |
| 0 | 1 | … | … | … |
| 1 | 0 | … | … | … |
| 1 | 1 | … | … | … |

## 4 · Drei Schwimmbad-Regeln einstellen
Die Linie trennt die Ja- und Nein-Punkte. Mit anderen Gewichten und einem anderen Bias verändert sich die Linie. Beobachten Sie das im Versuch. NAND liefert genau die umgekehrten Ausgaben von AND: Wo AND eine 1 ausgibt, gibt NAND eine 0 aus, und umgekehrt.

Jeder Punkt steht für genau eine Kombination aus Sonne und Freund:innen. Ändern Sie zunächst nur ein Gewicht oder nur b und beobachten Sie, wann ein Punkt auf die andere Seite der Linie gelangt. Dann ändert sich die Entscheidung für diesen Fall.



Experiment 2 im Neuron-Labor: Wählen Sie nacheinander AND, OR und NAND. Finden Sie für AND und OR andere Einstellungen als in Aufgabe 3. Finden Sie auch für NAND passende Gewichte und einen passenden Bias, sodass bei jeder Regel alle vier Eingabekombinationen richtig entschieden werden. Notieren Sie die Gewichte, den Bias und die Anzahl richtiger Entscheidungen (von vier). Beobachten Sie: Wie verändert sich die Entscheidungsgrenze, wenn Sie ein Gewicht oder den Bias verändern? Vergleichen Sie die Linie vor und nach einer reinen Bias-Änderung und einer Gewichtsänderung. Markieren oder beschreiben Sie einen Punkt, dessen Vorhersage sich ändert, und begründen Sie diese Änderung.

| Regel | Gewicht w₁ | Gewicht w₂ | Bias (b) | Richtige Entscheidungen (von 4) |
|---|---|---|---|---|
| AND | … | … | … | … |
| OR | … | … | … | … |
| NAND | … | … | … | … |

## 5 · Ein Neuron lernt
Beim Lernen kennt das Neuron das Ziel. Bei einem Fehler werden die Gewichte aktiver Eingaben und der Bias b korrigiert. Bei einer richtigen Ausgabe bleibt alles gleich. Für b gilt Eingang 1. Startwerte im Versuch: w₁ = 0,2, w₂ = 0,2, b = −0,5. Die Kursgrafik zeigt den zweiten Lernschritt für (0,1), Ziel 1 und Lernrate 0,2.

Ist eine Eingabe 0, bleibt ihr Gewicht unverändert. Ist die Ausgabe richtig (e = 0), ändern sich weder Gewichte noch Bias.

- e = y (Ziel) − y (Ausgabe)
- w (i,neu) = w (i,alt) + η · e · x (i)
- w (1,neu) = w (1,alt) + η · e · x (1)
- w (2,neu) = w (2,alt) + η · e · x (2)
- b (neu) = b (alt) + η · e

Experiment 3: Wählen Sie OR und Lernrate 0,2, setzen Sie zurück und klicken Sie einmal für (0,0). Vermuten Sie vor dem zweiten Klick, welche Werte sich für (0,1) ändern. Berechnen Sie den Fehler, die neuen Gewichte und den neuen Bias von Hand. Klicken Sie erneut und vergleichen Sie Ihre Rechnung mit der Grafik. Welche Werte bleiben gleich, und warum?

| Parameter | Vorher | Änderung | Nachher |
|---|---|---|---|
| w₁ | … | … | … |
| w₂ | … | … | … |
| Bias (b) | … | … | … |

## 6 · Vertiefung: Die Lernrate
Beim Prüfen bleiben Gewichte und Bias b gleich. Beim Lernen werden sie bei Fehlern angepasst. Die Lernrate bestimmt die Schrittgrösse.

Die Lernrate η steht in der Lernformel als Faktor vor der Korrektur von Gewichten und Bias. Vergleichen Sie die Anzahl Runden bei gleichen Startwerten.



Experiment 3: Wählen Sie die Regel NOR («keine der beiden»). Setzen Sie für jede Lernrate zurück und klicken Sie auf «Ganze Runde», bis das Neuron gelernt hat. Tragen Sie die Anzahl Runden in die Tabelle ein. Erklären Sie anhand Ihrer Beobachtungen, was eine kleinere Lernrate bewirkt.

| Lernrate | Runden bis alle Fälle stimmen |
|---|---|
| 0,05 | … |
| 0,2 | … |
| 0,5 | … |
| 1,0 | … |
