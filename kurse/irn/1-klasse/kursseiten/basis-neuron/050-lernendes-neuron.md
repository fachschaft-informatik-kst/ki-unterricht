<details class="kapitel" id="lernendes-neuron" data-kurz="Aus Fehlern lernen: Lernregel, Lernrate, Lernschritt und Epoche, Schritt für Schritt am interaktiven Neuron.">
  <summary><span class="kapitel-nr">3.5</span>
    <h2 class="kapitel-titel">Das lernende Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p>Gewichte und Bias von Hand zu suchen, ist schon bei zwei Eingaben mühsam, bei Tausenden unmöglich. Darum lässt man das Neuron <strong>lernen</strong>: Es bekommt <strong>Trainingspunkte</strong>, also Beispiele, bei denen der richtige Ausgabewert, der <strong>Soll-Wert</strong>, bekannt ist. Diese Lernart kennen Sie aus dem Kapitel <a href="#basis-lernen">«Lernende Systeme»</a>: <strong>überwachtes Lernen</strong>.</p>
    <p><strong>Gelernt werden nur die Gewichte und der Bias.</strong> Die Rechnung «Summe bilden, Bias dazuzählen; ist <span class="tex">\Sigma + b \ge 0</span>, ist <span class="tex">y = 1</span>» ändert sich nie. Gewichte und Bias sind der <strong>Erfahrungsschatz</strong> des Neurons aus dem EVA-Modell: Alles, was es aus den Beispielen gelernt hat, steckt in diesen Zahlen.</p>
    <!-- MD:START -->
### Die Lernregel

Für einen Trainingspunkt berechnet das Neuron zuerst wie gewohnt <span class="tex">\Sigma + b</span> und <span class="tex">y</span>. Dann vergleicht es <span class="tex">y</span> mit dem Soll-Wert. Daraus ergibt sich der **Fehler** <span class="tex">e</span>:
<!-- MD:END -->
    <div class="formula-box"><span class="tex tex-block">e = \text{soll} - y</span></div>
    <!-- MD:START -->
| Fall | Fehler <span class="tex">e</span> | Was passiert? |
|:---|:--:|:---|
| <span class="tex">y = \text{soll}</span> | <span class="tex">e = 0</span> | Die Antwort stimmt: Gewichte und Bias bleiben gleich. |
| <span class="tex">y = 0,\ \text{soll} = 1</span> | <span class="tex">e = 1 - 0 = 1</span> | Das Neuron sagt zu Unrecht Nein: Gewichte und Bias werden so angepasst, dass <span class="tex">\Sigma + b</span> grösser wird. |
| <span class="tex">y = 1,\ \text{soll} = 0</span> | <span class="tex">e = 0 - 1 = -1</span> | Das Neuron sagt zu Unrecht Ja: Gewichte und Bias werden so angepasst, dass <span class="tex">\Sigma + b</span> kleiner wird. |

Angepasst wird nach diesen beiden Formeln:
<!-- MD:END -->
    <div class="formula-box">
      <span class="tex tex-block">w_i = w_i + \alpha \cdot e \cdot x_i</span>
      <span class="tex tex-block">b = b + \alpha \cdot e</span>
    </div>
    <p>Das Gleichheitszeichen bedeutet hier: Rechts wird mit dem bisherigen Wert gerechnet, und das Ergebnis ersetzt ihn als neuer Wert.</p>
    <!-- MD:START -->
- Die **Lernrate** <span class="tex">\alpha</span> (Alpha) bestimmt, wie gross ein Korrekturschritt ist, zum Beispiel <span class="tex">\alpha = 0.5</span>. Zu grosse Schritte würden das Neuron nur auf das zuletzt gesehene Beispiel zuschneiden.
- Ein Gewicht ändert sich umso stärker, je grösser seine Eingabe <span class="tex">x_i</span> ist. Ist eine Eingabe <span class="tex">x_i = 0</span>, bleibt ihr Gewicht gleich: Sie war an der Fehlentscheidung nicht beteiligt.
- Der Bias wird wie ein Gewicht behandelt, dessen Eingabe immer <span class="tex">1</span> ist.
- Einen Trainingspunkt verarbeiten und anpassen heisst **Lernschritt**. Einmal alle Trainingspunkte der Reihe nach verarbeiten heisst **Epoche**.
<!-- MD:END -->
    <!-- MD:START -->
### Beispiel: die ersten zwei Lernschritte

Ein Neuron soll vier Trainingspunkte richtig einordnen: <span class="tex">(1, 2)</span> mit <span class="tex">\text{soll} = 0</span>, <span class="tex">(3, 1)</span> mit <span class="tex">\text{soll} = 1</span>, <span class="tex">(2, 3)</span> mit <span class="tex">\text{soll} = 0</span> und <span class="tex">(3, 2)</span> mit <span class="tex">\text{soll} = 1</span>. Die Anfangseinstellungen sind <span class="tex">w_1 = 0</span>, <span class="tex">w_2 = 0</span>, <span class="tex">b = 0</span>, die Lernrate ist <span class="tex">\alpha = 0.5</span>.
<!-- MD:END -->
    <p><strong>1. Lernschritt, Trainingspunkt <span class="tex">(1, 2)</span>, <span class="tex">\text{soll} = 0</span>:</strong></p>
    <div class="formula-box">
      <span class="tex tex-block">\Sigma + b = 0 \cdot 1 + 0 \cdot 2 + 0 = 0 \;\Rightarrow\; y = 1</span>
      <span class="tex tex-block">e = \text{soll} - y = 0 - 1 = -1</span>
      <span class="tex tex-block">w_1 = 0 + 0.5 \cdot (-1) \cdot 1 = -0.5</span>
      <span class="tex tex-block">w_2 = 0 + 0.5 \cdot (-1) \cdot 2 = -1</span>
      <span class="tex tex-block">b = 0 + 0.5 \cdot (-1) = -0.5</span>
    </div>
    <p>Wegen <span class="tex">\Sigma + b = 0 \ge 0</span> gibt das Neuron <span class="tex">y = 1</span> aus, also zu Unrecht Ja. Darum werden Gewichte und Bias kleiner.</p>
    <p><strong>2. Lernschritt, Trainingspunkt <span class="tex">(3, 1)</span>, <span class="tex">\text{soll} = 1</span>:</strong></p>
    <div class="formula-box">
      <span class="tex tex-block">\Sigma + b = (-0.5) \cdot 3 + (-1) \cdot 1 + (-0.5) = -3 \;\Rightarrow\; y = 0</span>
      <span class="tex tex-block">e = \text{soll} - y = 1 - 0 = 1</span>
      <span class="tex tex-block">w_1 = -0.5 + 0.5 \cdot 1 \cdot 3 = 1</span>
      <span class="tex tex-block">w_2 = -1 + 0.5 \cdot 1 \cdot 1 = -0.5</span>
      <span class="tex tex-block">b = -0.5 + 0.5 \cdot 1 = 0</span>
    </div>
    <p>Das Neuron hat zu Unrecht Nein gesagt. Darum werden Gewichte und Bias grösser. Mit den neuen Werten rechnet der nächste Lernschritt weiter.</p>
    <!-- MD:START -->
### Ausprobieren: Lernschritte und Epochen

Führen Sie mit «Ein Lernschritt» einzelne Lernschritte aus und vergleichen Sie die Rechnung mit dem Beispiel oben. Mit «Eine Epoche» rechnet das Neuron alle restlichen Trainingspunkte der aktuellen Epoche. Beobachten Sie, wie sich die Gewichte, der Bias und die <span class="haken">✓</span> in der Tabelle verändern. Sie können Gewichte, Bias und Lernrate auch selbst ändern und das Training mit anderen Startwerten wiederholen.
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-learn data-points="1,2,0;3,1,1;2,3,0;3,2,1" data-w="0,0" data-b="0" data-rate="0.5"><p class="small muted">Das interaktive Neuron braucht JavaScript.</p></div>
    <!-- MD:START -->
### Wann ist das Training abgeschlossen?

Das Training ist abgeschlossen, wenn das Neuron **während einer ganzen Epoche** alle Trainingspunkte richtig einordnet und sich darum nichts mehr ändert.
<!-- MD:END -->
    <p>Im Beispiel ist das nach der ersten Epoche noch nicht der Fall: Mit <span class="tex">w_1 = 1.5</span>, <span class="tex">w_2 = -1</span> und <span class="tex">b = 0</span> ergibt der Punkt <span class="tex">(2, 3)</span> genau <span class="tex">\Sigma + b = 1.5 \cdot 2 + (-1) \cdot 3 + 0 = 0</span>. Weil das Neuron schon bei <span class="tex">\Sigma + b = 0</span> feuert, ist <span class="tex">y = 1</span> statt <span class="tex">y = 0</span>. Es braucht weitere Epochen:</p>
    <!-- MD:START -->
| Epoche | Korrekturen | Werte danach <span class="tex">(w_1, w_2, b)</span> |
|:--:|:--:|:--:|
| 1 | 4 | <span class="tex">(1.5, -1, 0)</span> |
| 2 | 2 | <span class="tex">(2, -1.5, 0)</span> |
| 3 | 0 | <span class="tex">(2, -1.5, 0)</span> |
<!-- MD:END -->
    <p>In der dritten Epoche stimmen alle vier Punkte, es gibt keine Korrektur mehr: Das Training ist abgeschlossen. Das Neuron hat keine Wenn-dann-Regeln gelernt, sondern drei Zahlen gefunden, mit denen alle Beispiele stimmen.</p>
  </div>
</details>
