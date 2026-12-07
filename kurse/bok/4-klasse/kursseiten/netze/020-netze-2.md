<details class="kapitel" id="netze-2" data-kurz="Drei Zwischenentscheidungen lösen die neue Schwimmbadregel." open>
  <summary><span class="kapitel-nr">2</span>
    <h2 class="kapitel-titel">Warum mehrere Neuronen helfen</h2>
  </summary>
  <div class="kapitel-body">
    <!-- MD:START -->
### Zwei Geraden kombinieren (zunächst P = 0)
<!-- MD:END -->
    <p>OR schliesst (0,0) aus. NAND schliesst (1,1) aus. AND gibt nur dann 1 aus, wenn beide Zwischenentscheidungen Ja sagen. So entsteht zwischen zwei Grenzen genau das XOR-Ja-Gebiet.</p>
    <figure class="concept-figure">
      <img src="grafiken/or_nand_kombination.svg" alt="OR- und NAND-Ja-Gebiete überlappen in einem Streifen; darin liegen nur die beiden XOR-Ja-Punkte." loading="lazy" style="max-width:690px;width:100%;height:auto"/>
      <figcaption>OR und NAND erzeugen gemeinsam die XOR-Entscheidungsregion.</figcaption>
    </figure>
    <p><strong>Arbeitsblatt Aufgabe 7:</strong> Ergänzen Sie zuerst OR, NAND und die AND-Ausgabe für alle vier Fälle bei P = 0. Prüfen Sie die Werte im Netzwerk-Notebook.</p>
    <!-- MD:START -->
### Die vollständige Schwimmbadregel
<!-- MD:END -->
    <p>Nun ergänzen wir in der Zwischenschicht «Keine Prüfung» (1 bei P = 0, sonst 0). Das Ausgabeneuron gibt nur dann Ja aus, wenn alle drei Zwischenwerte 1 sind. Bei P = 1 bleibt die Ausgabe also Nein, auch wenn genau eine der anderen Bedingungen erfüllt ist.</p>
    <figure class="concept-figure neuron-detail-figure neuron-detail-net">
      <img class="neuron-graphic-desktop" alt="Schwimmbad-Netz: Sonne 1, Freund:innen 0 und Prüfung 0 ergeben in der Zwischenschicht OR 1, NAND 1 und Keine Prüfung 1. Das AND-Ausgabeneuron verknüpft die drei Zwischenwerte und liefert mit Bias minus 2,5 die Summe plus 0,5: Ja. Die Zahlen auf den Pfeilen sind Gewichte, die Bias-Werte stehen unter den Neuronen." loading="lazy" src="grafiken/schwimmbad_xor_netz.svg"/>
      <img class="neuron-graphic-mobile" alt="Mobile Schwimmbad-Netzgrafik: Sonne 1, Freund:innen 0, Prüfung 0. OR, NAND und Keine Prüfung liefern je 1. Das AND-Ausgabeneuron ergibt Ja; bei Prüfung 1 wäre es Nein." loading="lazy" src="grafiken/schwimmbad_xor_netz_mobil.svg"/>
      <figcaption>Beispiel S = 1, F = 0, P = 0: OR = 1, NAND = 1 und «Keine Prüfung» = 1 → Ja. Bei P = 1 ergibt sich Nein. Die Tabelle zeigt alle acht Fälle.</figcaption>
    </figure>
    <details><summary>Alle acht Fälle zum Vergleichen (nach Aufgabe 7)</summary>
    <div class="table-scroll">
      <table class="typen">
        <thead><tr><th>Sonne S</th><th>Freund:innen F</th><th>Prüfung P</th><th>OR</th><th>NAND</th><th>Keine Prüfung</th><th>Schwimmen?</th></tr></thead>
        <tbody>
          <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td><strong>0</strong></td></tr>
          <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
          <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td><strong>1</strong></td></tr>
          <tr><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td><strong>0</strong></td></tr>
          <tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td><strong>0</strong></td></tr>
          <tr><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td><strong>0</strong></td></tr>
          <tr><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td><strong>0</strong></td></tr>
          <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td><strong>0</strong></td></tr>
        </tbody>
      </table>
    </div>
    </details>
    <p><strong>Rechenbeispiel (S = 1, F = 0):</strong> OR = 1 und NAND = 1. Ohne Prüfung (<strong>P = 0</strong>) ist «Keine Prüfung» = 1: <strong>1 + 1 + 1 − 2,5 = +0,5 → Ja</strong>. Mit Prüfung (<strong>P = 1</strong>) wird dieser Zwischenwert 0: <strong>1 + 1 + 0 − 2,5 = −0,5 → Nein</strong>. <strong>Weiter im Notebook:</strong> Testen Sie diese drei Zwischenneuronen mit allen Schwimmbadfällen, verändern Sie Gewichte und Bias und beobachten Sie die Entscheidungsgrenzen. Erst danach trainieren Sie ein eigenes XOR-Netz bei P = 0.</p>
  </div>
</details>