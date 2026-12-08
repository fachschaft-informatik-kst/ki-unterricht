<details class="kapitel" id="netze-2" data-kurz="Zwei Grenzen und eine Zwischenschicht verstehen." open>
  <summary><span class="kapitel-nr">2</span><h2 class="kapitel-titel">Warum mehrere Neuronen helfen</h2></summary>
  <div class="kapitel-body">
<!-- MD:START -->
Ein Neuron kann eine einfache Grenze bilden. Zwei Neuronen können zwei Grenzen bilden. Ein weiteres Neuron kombiniert ihre Ergebnisse: Nur die Punkte zwischen den beiden Geraden gehören zur Ja-Klasse.
<!-- MD:END -->
<figure class="concept-figure"><img src="grafiken/netz-zwei-grenzen.svg" alt="Zwei parallele Geraden schliessen die beiden diagonalen Ja-Punkte in einem Streifen ein. Daneben ein Netz mit zwei Eingaben, zwei Zwischenneuronen und einer Ausgabe." loading="lazy"/><figcaption>Zwei Teilentscheidungen werden zu einer gemeinsamen Entscheidung verbunden.</figcaption></figure>
<!-- MD:START -->
### Aufbau eines neuronalen Netzes
- **Eingabeschicht:** nimmt die Eingaben auf.
- **Zwischenschicht:** bildet Teilentscheidungen aus den Eingaben.
- **Ausgabeschicht:** verbindet die Zwischenergebnisse zur endgültigen Vorhersage.

Die Gewichte bestimmen, wie stark die Verbindungen wirken. Beim Training werden die Gewichte und Bias-Werte anhand der bekannten Ziele angepasst.
<!-- MD:END -->
  </div>
</details>
