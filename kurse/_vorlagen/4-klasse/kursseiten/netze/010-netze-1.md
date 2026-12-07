<details class="kapitel" id="netze-1" data-kurz="Neuron und OR wiederholen, die Trennlinie verstehen und XOR untersuchen." open>
  <summary><span class="kapitel-nr">1</span>
    <h2 class="kapitel-titel">Das XOR-Problem: Warum reicht ein Neuron nicht?</h2>
  </summary>
  <div class="kapitel-body">
    <p><strong>Arbeitsblatt:</strong> <a href="arbeitsblatt-neuron-xor.html" target="_blank" rel="noopener">Vom Neuron zur Trennlinie – OR und XOR (Druckansicht)</a>. Bearbeiten Sie Aufgaben 1–3 zur Wiederholung, dann 4–6 mit dem ersten Notebook. Aufgabe 7 folgt im Netzwerk-Kapitel. Für die vier S/F-Fälle gilt zunächst: keine Prüfung morgen (P = 0).</p>
    <!-- MD:START -->
### 1 · Wiederholung: Ein Neuron und OR
<!-- MD:END -->
    <p>Sonne (S) und Freund:innen (F) sind die beiden Eingaben. Bei OR genügt mindestens eine Bedingung. Ein Neuron mit w₁ = w₂ = +1 und Bias −0,5 löst diese Regel. Ab gewichteter Summe 0 gibt es 1 aus, sonst 0.</p>
    <figure class="concept-figure">
      <img alt="Zwei Eingaben mit Gewichten +1, Bias −0,5, Summation und Aktivierung ab 0." loading="lazy" src="grafiken/or_neuron.svg"/>
      <figcaption>Dasselbe Neuron wie auf dem Arbeitsblatt.</figcaption>
    </figure>
    <figure class="concept-figure neuron-detail-figure">
      <img alt="OR: drei blaue Ja-Punkte, ein roter Nein-Punkt mit Kreuz; grüne Gerade durch die Achsenschnittpunkte 0,5." loading="lazy" src="grafiken/or_trennlinie.svg" style="max-width:320px;width:100%;height:auto"/>
      <figcaption>OR: Die vier Fälle sind mit einer Geraden trennbar. Blau = Ja, rotes Kreuz = Nein.</figcaption>
    </figure>
    <p>Die Aktivierung wechselt bei z = 0. Auf der Entscheidungsgrenze gilt daher <strong>w₁·S + w₂·F + b = 0</strong>. Mit den OR-Werten: S + F − 0,5 = 0 ⇒ <strong>F = −S + 0,5</strong>. Die beiden Achsenschnittpunkte erhalten Sie, wenn Sie S bzw. F gleich 0 setzen. Berechnen Sie diese auf dem Arbeitsblatt.</p>
    <!-- MD:START -->
### 2 · XOR kennenlernen: eine neue Regel
<!-- MD:END -->
    <p><strong>Neue Schwimmbadregel:</strong> Schwimmen, wenn <strong>genau eine</strong> Bedingung erfüllt ist – Sonne (S) oder Freund:innen (F) – und keine Prüfung (P) ansteht. Ergänzen Sie auf dem Arbeitsblatt zuerst die XOR-Ziele und zeichnen Sie zwei Trennversuche ein. Vergleichen Sie anschliessend die Tabelle.</p>
    <details><summary>Wahrheitstabelle zum Vergleichen</summary>
    <div class="table-scroll">
      <table class="typen">
        <thead><tr><th>Sonne (S)</th><th>Freund:innen (F)</th><th>Schwimmen? (XOR)</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>0</td><td>0</td></tr>
          <tr><td>0</td><td>1</td><td>1</td></tr>
          <tr><td>1</td><td>0</td><td>1</td></tr>
          <tr><td>1</td><td>1</td><td>0</td></tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
Nur Sonne oder nur Freund:innen führt zu Ja; anders als bei OR gilt für (1, 1) **Nein**.
<!-- MD:END -->
    </details>
    <!-- MD:START -->
### 3 · Das Rätsel: Schafft ein Neuron alle vier Fälle?
<!-- MD:END -->
    <!-- MD:START -->
**Notebook-Rätsel (Arbeitsblatt Aufgabe 5):** Schätzen Sie, wie viele XOR-Fälle ein Neuron löst. Testen Sie gemeinsam Gewichte und Bias, notieren Sie den besten Parametersatz und die Trefferzahl. Ein Parametersatz gilt für alle vier Fälle.
<!-- MD:END -->
    <div class="ki-notebook-block" data-notebook="content/xor_einzelne_neuronen.ipynb" data-title="XOR mit einem Neuron">
      <!-- MD:START -->
### Jupyter-Notebook · XOR mit einem Neuron
<!-- MD:END -->
      <!-- MD:START -->
Öffnen Sie das Notebook und führen Sie Zellen mit Shift + Enter aus.
<!-- MD:END -->
      <button type="button" class="ki-notebook-launch" data-lab="xor_einzelne_neuronen.ipynb">Notebook hier öffnen</button>
    </div>
    <label class="field answer"><span>Kurzcheck zum Arbeitsblatt: Wie viele XOR-Fälle sind höchstens richtig?</span><select data-answer="hand_xor_max" aria-label="XOR: höchste Zahl richtiger Zeilen"><option value="">–</option><option value="0">höchstens 0 von 4</option><option value="1">höchstens 1 von 4</option><option value="2">höchstens 2 von 4</option><option value="3">höchstens 3 von 4</option><option value="4">höchstens 4 von 4</option></select></label>
    <p><strong>Versuch:</strong> S und F erhalten je +1, P erhält −2, der Bias −0,5. Damit stimmt OR, aber nicht XOR: Bei (1, 1) sagt das Neuron Ja statt Nein. Die Grafik zeigt diesen Fehler, noch keinen allgemeinen Beweis.</p>
    <figure class="concept-figure neuron-detail-figure neuron-detail-xor">
      <img class="neuron-graphic-desktop" alt="Drei Eingaben wie in der Repetition: Sonne 1, Freund:innen 1 und Prüfung morgen 0. Die Gewichte sind +1, +1 und −2; für P = 0 fällt der Prüfungsterm weg, bei P = 1 wirkt die negative Verbindung. Der Bias ist −0,5. Die Ausgabe für Sonne 1 und Freund:innen 1 ist Ja, die künstliche XOR-Zielregel verlangt aber Nein. Diese Einstellung liefert drei korrekte und einen falschen Fall." loading="lazy" src="grafiken/schwimmbad_xor_einzelne_neuron.svg"/>
      <img class="neuron-graphic-mobile" alt="Kompakte Netzwerkansicht wie beim Schwimmbad-Neuron: Sonne 1, Freund:innen 1, Prüfung 0, Gewichte und Bias. Die Ausgabe Ja ist beim XOR-Ziel Nein falsch; bei P = 1 würde das Prüfungsgewicht −2 die Ausgabe hemmen." loading="lazy" src="grafiken/schwimmbad_xor_einzelne_neuron_mobil.svg"/>
      <figcaption>Bei P = 0 erfüllt diese Einstellung drei von vier XOR-Fällen; die Punktgrafik erklärt die Grenze.</figcaption>
    </figure>
    <!-- MD:START -->
### 4 · Das Bild: warum die Gerade nicht reicht
<!-- MD:END -->
    <figure class="concept-figure neuron-detail-figure neuron-detail-separation">
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>OR</strong><img alt="OR: vier richtige Fälle mit derselben grünen Gerade." loading="lazy" src="grafiken/or_trennlinie.svg" style="width:100%;height:auto"/></div>
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>XOR</strong><img class="neuron-graphic-desktop" alt="XOR: der Nein-Punkt (1,1) liegt auf der falschen Seite der OR-Gerade." loading="lazy" src="grafiken/xor_gerade.svg" style="width:100%;height:auto"/><img class="neuron-graphic-mobile" alt="XOR: dieselbe Gerade scheitert bei (1,1)." loading="lazy" src="grafiken/xor_gerade_mobil.svg" style="width:100%;height:auto"/></div>
      </div>
      <figcaption>Gleiche Gewichte, gleicher Bias, gleiche Gerade. Bei XOR ändert sich nur das Ziel für (1,1). Keine einzelne Gerade kann alle XOR-Punkte richtig trennen.</figcaption>
    </figure>
    <p>Bei XOR liegen die beiden Ja-Punkte diagonal gegenüber, ebenso die beiden Nein-Punkte. Keine einzelne Gerade kann sie vollständig trennen: Beide Diagonalen haben denselben Mittelpunkt.</p>
    <!-- MD:START -->
**Fazit:** Kein einzelnes Neuron kann alle vier XOR-Fälle lösen: Keine Gerade trennt die Ja- von den Nein-Punkten. Mehr Lernrunden oder eine andere Lernrate helfen nicht. P ändert daran nichts, denn bei P = 0 bleibt XOR unlösbar.
<!-- MD:END -->
    <details>
      <summary>Die Rechnung dazu: vier Bedingungen, die sich widersprechen</summary>
      <div class="detail-body">
    <!-- MD:START -->
Bearbeiten Sie zuerst Aufgabe 6 auf dem Arbeitsblatt. Vergleichen Sie danach: Ausgabe 1 verlangt Summe ≥ 0, Ausgabe 0 Summe &lt; 0.
<!-- MD:END -->
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Eingabe</th>
            <th>Ziel</th>
            <th>Bedingung</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>(0, 0)</th>
            <td>0</td>
            <td>b &lt; 0</td>
          </tr>
          <tr>
            <th>(0, 1)</th>
            <td>1</td>
            <td>w₂ + b ≥ 0</td>
          </tr>
          <tr>
            <th>(1, 0)</th>
            <td>1</td>
            <td>w₁ + b ≥ 0</td>
          </tr>
          <tr>
            <th>(1, 1)</th>
            <td>0</td>
            <td>w₁ + w₂ + b &lt; 0</td>
          </tr>
        </tbody>
      </table>
    </div>
    <ol>
      <li>Zählen Sie die beiden mittleren Bedingungen zusammen: (w₂ + b) + (w₁ + b) ≥ 0, also <strong>w₁ + w₂ + 2b ≥ 0</strong>.</li>
      <li>Das heisst: w₁ + w₂ + b ≥ −b.</li>
      <li>Aus der ersten Bedingung wissen wir b &lt; 0, also ist −b positiv. Daraus folgt <strong>w₁ + w₂ + b &gt; 0</strong>.</li>
      <li>Die vierte Bedingung verlangt aber <strong>w₁ + w₂ + b &lt; 0</strong>. Das ist ein Widerspruch.</li>
    </ol>
      </div>
    </details>
    <!-- MD:START -->
Kapitel 2 zeigt die Lösung mit mehreren Neuronen.
<!-- MD:END -->
    <label class="field answer"><span>Journal · Was ist die grundsätzliche Grenze eines einzelnen Neurons bei XOR? Formulieren Sie Ihre wichtigste Erkenntnis in einem Satz.</span><textarea data-answer="xor_warum" maxlength="10000" placeholder="Ein einzelnes Neuron …" rows="2"></textarea></label>
  </div>
</details>