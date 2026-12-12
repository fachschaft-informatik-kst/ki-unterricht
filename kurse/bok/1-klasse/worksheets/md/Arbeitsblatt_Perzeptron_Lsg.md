---
title: "KI-Unterricht"
author: "Kantonsschule Stadelhofen"
lang: de-CH
---

# Musterlösung · Ein Neuron

1. AND: 0, 0, 0, 1. OR: 0, 1, 1, 1 (Reihenfolge 00, 01, 10, 11).

2. Start: Sonne +2, Freund:innen +2, Prüfung −1, Bias −1 → 5/8 richtig. Beispiel für alle acht Fälle richtig: Sonne +2, Freund:innen +2, Prüfung −4, Bias −1 → 8/8. Bei unveränderten übrigen Werten funktioniert jedes Prüfungsgewicht kleiner als −3; am Regler ab −3,5. Ein negatives Gewicht senkt bei Eingabe 1 die Summe; bei Eingabe 0 ist sein Beitrag 0. Ein höherer Bias erhöht die Summe und begünstigt Ausgabe 1, ein niedrigerer Bias Ausgabe 0.

3. a) AND: 00: 0·(1) + 0·(1) − 1,5 = −1,5 → 0; 01: 0·(1) + 1·(1) − 1,5 = −0,5 → 0; 10: 1·(1) + 0·(1) − 1,5 = −0,5 → 0; 11: 1·(1) + 1·(1) − 1,5 = 0,5 → 1. b) OR: 00: 0·(1) + 0·(1) − 0,5 = −0,5 → 0; 01: 0·(1) + 1·(1) − 0,5 = 0,5 → 1; 10: 1·(1) + 0·(1) − 0,5 = 0,5 → 1; 11: 1·(1) + 1·(1) − 0,5 = 1,5 → 1.

4. Andere mögliche Einstellungen (w₁, w₂, Bias b): AND (2, 2, −3); OR (2, 2, −1); NAND (−2, −2, 3). Alle liefern 4/4 richtige Ausgaben. Ja-Punkte: AND 11; OR 01, 10, 11; NAND 00, 01, 10. Andere passende Werte sind möglich. Beispiel: Bei OR mit (1, 1, −0,5) ist (0,1) Ja. Bei gleichem Gewicht und Bias −1,5 verschiebt sich die Grenze parallel; (0,1) liegt jetzt auf der Nein-Seite. Ein geändertes einzelnes Gewicht kann die Neigung der Grenze ändern. Entscheidend ist, auf welcher Seite der Punkt liegt.

5. Rechenbeispiel mit Start (w₁ = 0,2; w₂ = 0,2; b = −0,5), η = 0,2 und Eingabe (x₁ = 0; x₂ = 1): Summe −0,3 → berechnete Ausgabe 0, erwartete Ausgabe 1. Fehler e = 1 − 0 = 1. w₁ neu = 0,2 + 0,2 · 1 · 0 = 0,2; w₂ neu = 0,2 + 0,2 · 1 · 1 = 0,4; b neu = −0,5 + 0,2 · 1 = −0,3. Das Gewicht w₁ bleibt wegen x₁ = 0 gleich. Bei anderen Startwerten gilt dieselbe Formel; die eigenen Versuchswerte zählen.

6. Eine kleinere Lernrate bewirkt bei gleichem Fehler kleinere Korrekturschritte für Gewichte und Bias. Deshalb können mehr Runden nötig sein, bis alle Fälle stimmen. Beispiel für die Regel «keine der beiden», bei Start (0,2; 0,2; −0,5): 0,05 → 18, 0,2 → 7, 0,5 → 4, 1,0 → 4 Runden (mit letzter Runde ohne Korrektur). Tatsächliche Werte aus dem Versuch übernehmen; grössere Lernrate ist nicht immer besser.
