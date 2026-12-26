<details class="kapitel" id="lernendes-neuron" data-kurz="Aus Fehlern lernen: Lernregel, Lernrate, Lernschritt und Epoche an einem durchgerechneten Beispiel.">
  <summary><span class="kapitel-nr">5</span>
    <h2 class="kapitel-titel">Das lernende Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p>Gewichte und Bias von Hand zu suchen, ist schon bei zwei Eingaben mühsam, bei Tausenden unmöglich. Darum lässt man das Neuron <strong>lernen</strong>: Es bekommt <strong>Trainingspunkte</strong>, also Beispiele, bei denen der richtige Ausgabewert, der <strong>Soll-Wert</strong>, bekannt ist. Diese Lernart kennen Sie aus dem Kapitel <a href="#basis-lernen">«Wie lernt KI?»</a>: <strong>überwachtes Lernen</strong>.</p>
    <p><strong>Gelernt werden nur die Gewichte und der Bias.</strong> Die Rechnung «Summe bilden, ab 0 ist y = 1» ändert sich nie. Gewichte und Bias sind der <strong>Erfahrungsschatz</strong> des Neurons aus dem EVA-Modell: Alles, was es aus den Beispielen gelernt hat, steckt in diesen Zahlen.</p>
    <!-- MD:START -->
### Die Lernregel

Für einen Trainingspunkt berechnet das Neuron zuerst wie gewohnt Σ und y. Dann vergleicht es y mit dem Soll-Wert. Der **Fehler** ist **e = soll − y**.

| Fall | Fehler e | Was passiert? |
|:---|:--:|:---|
| y = soll | 0 | Die Antwort stimmt: Gewichte und Bias bleiben gleich. |
| y = 0, soll = 1 | +1 | Das Neuron sagt zu Unrecht Nein: Gewichte und Bias werden so angepasst, dass Σ grösser wird. |
| y = 1, soll = 0 | −1 | Das Neuron sagt zu Unrecht Ja: Gewichte und Bias werden so angepasst, dass Σ kleiner wird. |
<!-- MD:END -->
    <p class="process"><span><strong>w<sub>i</sub> (neu) = w<sub>i</sub> (alt) + α · e · x<sub>i</sub></strong></span><span><strong>b (neu) = b (alt) + α · e</strong></span></p>
    <!-- MD:START -->
- Die **Lernrate α** (Alpha) bestimmt, wie gross ein Korrekturschritt ist, zum Beispiel α = 0.5. Zu grosse Schritte würden das Neuron nur auf das zuletzt gesehene Beispiel zuschneiden.
- Ein Gewicht ändert sich umso stärker, je grösser seine Eingabe x<sub>i</sub> ist. Ist eine Eingabe 0, bleibt ihr Gewicht gleich: Sie war an der Fehlentscheidung nicht beteiligt.
- Der Bias wird wie ein Gewicht behandelt, dessen Eingabe immer 1 ist.
- Einen Trainingspunkt verarbeiten und anpassen heisst **Lernschritt**. Einmal alle Trainingspunkte der Reihe nach verarbeiten heisst **Epoche**.
<!-- MD:END -->
    <!-- MD:START -->
### Beispiel: eine Epoche durchgerechnet

Ein Neuron soll die folgenden vier Trainingspunkte richtig einordnen. Die Anfangseinstellungen sind w₁ = 0, w₂ = 0, b = 0, die Lernrate ist α = 0.5.

| x₁ | x₂ | soll |
|:--:|:--:|:--:|
| 1 | 2 | 0 |
| 3 | 1 | 1 |
| 2 | 3 | 0 |
| 3 | 2 | 1 |

**Erster Lernschritt, ausführlich:** Für den Punkt (1, 2) gilt Σ = 0·1 + 0·2 + 0 = 0. Weil Σ ≥ 0 ist, gibt das Neuron y = 1 aus, soll ist aber 0. Der Fehler ist e = 0 − 1 = −1. Damit wird

- w₁ (neu) = 0 + 0.5 · (−1) · 1 = −0.5
- w₂ (neu) = 0 + 0.5 · (−1) · 2 = −1
- b (neu) = 0 + 0.5 · (−1) = −0.5

Die neuen Werte sind die alten Werte für den nächsten Trainingspunkt. Die ganze erste Epoche sieht so aus:

| x₁ | x₂ | soll | w₁ (alt) | w₂ (alt) | b (alt) | Σ | y | w₁ (neu) | w₂ (neu) | b (neu) |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| 1 | 2 | 0 | 0 | 0 | 0 | 0 | 1 | −0.5 | −1 | −0.5 |
| 3 | 1 | 1 | −0.5 | −1 | −0.5 | −3 | 0 | 1 | −0.5 | 0 |
| 2 | 3 | 0 | 1 | −0.5 | 0 | 0.5 | 1 | 0 | −2 | −0.5 |
| 3 | 2 | 1 | 0 | −2 | −0.5 | −4.5 | 0 | 1.5 | −1 | 0 |

Nach einer Epoche gilt w₁ = 1.5, w₂ = −1, b = 0. In dieser Epoche lag das Neuron bei allen vier Punkten falsch und hat viermal korrigiert.
<!-- MD:END -->
    <!-- MD:START -->
### Wann ist das Training abgeschlossen?

Das Training ist abgeschlossen, wenn das Neuron **während einer ganzen Epoche** alle Trainingspunkte richtig einordnet und sich darum nichts mehr ändert. Im Beispiel ist das nach der ersten Epoche noch nicht der Fall: Mit w₁ = 1.5, w₂ = −1, b = 0 ergibt der Punkt (2, 3) die Summe Σ = 3 − 3 + 0 = 0, also y = 1 statt 0. Es braucht weitere Epochen:

| Epoche | Korrekturen | Werte danach (w₁, w₂, b) |
|:--:|:--:|:--:|
| 1 | 4 | 1.5 / −1 / 0 |
| 2 | 2 | 2 / −1.5 / 0 |
| 3 | 0 | 2 / −1.5 / 0 |

In der dritten Epoche stimmen alle vier Punkte, es gibt keine Korrektur mehr: Das Training ist abgeschlossen. Das Neuron hat keine Wenn-dann-Regeln gelernt, sondern drei Zahlen gefunden, mit denen alle Beispiele stimmen.
<!-- MD:END -->
  </div>
</details>
