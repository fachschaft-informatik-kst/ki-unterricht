<details class="kapitel" id="gatter-mit-neuron" data-kurz="Mit passenden Gewichten und Bias verhält sich ein Neuron wie ein logisches Gatter. Prüfen und selbst einstellen.">
  <summary><span class="kapitel-nr">3.4</span>
    <h2 class="kapitel-titel">Logische Gatter mit künstlichem Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p>Ein Neuron mit zwei Eingaben gibt ebenfalls <span class="tex">0</span> oder <span class="tex">1</span> aus. Mit passenden Gewichten <span class="tex">w_1, w_2</span> und passendem Bias <span class="tex">b</span> verhält es sich deshalb genau wie ein logisches Gatter. Die Rechnung bleibt immer dieselbe: <span class="tex">\Sigma = w_1\cdot x_1 + w_2\cdot x_2</span>. Ist <span class="tex">\Sigma + b \ge 0</span>, ist <span class="tex">y = 1</span>, sonst <span class="tex">y = 0</span>.</p>
    <!-- MD:START -->
### Prüfen: Realisiert ein Neuron ein Gatter?

Ein Neuron **realisiert** ein Gatter, wenn es für **alle vier** Eingabekombinationen den Soll-Wert ausgibt. Schon **eine** falsche Zeile genügt für ein Nein.

**Beispiel AND** mit den festen Werten <span class="tex">w_1 = 1</span>, <span class="tex">w_2 = 1</span> und <span class="tex">b = -2</span>. Klicken Sie nacheinander auf alle vier Zeilen der Wahrheitstabelle und beobachten Sie, was das Neuron ausgibt.
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-gate data-gate="AND" data-soll="0,0,0,1" data-w="1,1" data-b="-2"><p class="small muted">Das interaktive Neuron braucht JavaScript.</p></div>
    <p>Nur wenn beide Eingaben <span class="tex">1</span> sind, gilt <span class="tex">\Sigma + b \ge 0</span>: <span class="tex">\Sigma + b = 1\cdot 1 + 1\cdot 1 + (-2) = 0</span>. In allen anderen Zeilen gilt <span class="tex">\Sigma + b < 0</span>. Alle vier Zeilen stimmen: Dieses Neuron realisiert ein AND-Gatter.</p>
    <!-- MD:START -->
### Selbst einstellen: OR und NAND

Jetzt sind Sie dran. Klicken Sie im Bild auf die Gewichte und den Bias und ändern Sie die Werte, bis in der Wahrheitstabelle **alle vier Zeilen** ein <span class="haken">✓</span> haben. Die Tabelle rechnet bei jeder Änderung alle Zeilen sofort neu. Es gibt viele richtige Lösungen.

#### Aufgabe 1: OR
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-gate data-edit="true" data-gate="OR" data-soll="0,1,1,1" data-w="0,0" data-b="0"><p class="small muted">Das interaktive Neuron braucht JavaScript.</p></div>
    <!-- MD:START -->
#### Aufgabe 2: NAND
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-gate data-edit="true" data-gate="NAND" data-soll="1,1,1,0" data-w="0,0" data-b="0"><p class="small muted">Das interaktive Neuron braucht JavaScript.</p></div>
    <details class="lernart-detail">
      <summary>Vier Bedingungen</summary>
      <div class="lernart-detail-body">
      <p>Weil die Eingaben nur <span class="tex">0</span> oder <span class="tex">1</span> sind, wird <span class="tex">\Sigma + b</span> in jeder Zeile sehr einfach. Aus jeder Zeile der Wahrheitstabelle entsteht eine <strong>Bedingung</strong>:</p>
      <p><strong>AND</strong></p>
      <div class="table-scroll-plain">
        <table class="truth-table">
          <thead>
            <tr><th><span class="tex">x_1</span></th><th><span class="tex">x_2</span></th><th><span class="tex">\Sigma + b</span></th><th><span class="tex">\text{soll}</span></th><th>Bedingung</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">b</span></td><td><span class="tex">0</span></td><td><span class="tex">b < 0</span></td></tr>
            <tr><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">w_2 + b</span></td><td><span class="tex">0</span></td><td><span class="tex">w_2 + b < 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">0</span></td><td><span class="tex">w_1 + b</span></td><td><span class="tex">0</span></td><td><span class="tex">w_1 + b < 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + w_2 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + w_2 + b \ge 0</span></td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>OR</strong></p>
      <div class="table-scroll-plain">
        <table class="truth-table">
          <thead>
            <tr><th><span class="tex">x_1</span></th><th><span class="tex">x_2</span></th><th><span class="tex">\Sigma + b</span></th><th><span class="tex">\text{soll}</span></th><th>Bedingung</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">b</span></td><td><span class="tex">0</span></td><td><span class="tex">b < 0</span></td></tr>
            <tr><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">w_2 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_2 + b \ge 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">0</span></td><td><span class="tex">w_1 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + b \ge 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + w_2 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + w_2 + b \ge 0</span></td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>NAND</strong></p>
      <div class="table-scroll-plain">
        <table class="truth-table">
          <thead>
            <tr><th><span class="tex">x_1</span></th><th><span class="tex">x_2</span></th><th><span class="tex">\Sigma + b</span></th><th><span class="tex">\text{soll}</span></th><th>Bedingung</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">b</span></td><td><span class="tex">1</span></td><td><span class="tex">b \ge 0</span></td></tr>
            <tr><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">w_2 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_2 + b \ge 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">0</span></td><td><span class="tex">w_1 + b</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + b \ge 0</span></td></tr>
            <tr><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">w_1 + w_2 + b</span></td><td><span class="tex">0</span></td><td><span class="tex">w_1 + w_2 + b < 0</span></td></tr>
          </tbody>
        </table>
      </div>
      <p>Jede Wahl von <span class="tex">w_1</span>, <span class="tex">w_2</span> und <span class="tex">b</span>, die alle vier Bedingungen erfüllt, realisiert das Gatter.</p>
      </div>
    </details>
    <p><strong>Eine Grenze:</strong> Nicht jedes Gatter lässt sich mit einem einzigen Neuron bauen. Für XOR («entweder oder», Ausgabe <span class="tex">1</span> bei genau einer aktiven Eingabe) gibt es keine passenden Gewichte. Dafür braucht es mehrere Neuronen, die zusammenarbeiten: ein künstliches neuronales Netz.</p>
  </div>
</details>
