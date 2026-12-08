<details class="kapitel" id="netze-1" data-kurz="Neuron und OR wiederholen, die Trennlinie verstehen und XOR untersuchen." open>
  <summary><span class="kapitel-nr">1</span>
    <h2 class="kapitel-titel">Das XOR-Problem: Warum reicht ein Neuron nicht?</h2>
  </summary>
  <div class="kapitel-body">
    <p>Wir betrachten zunächst nur Sonne und Freund:innen: Morgen ist keine Prüfung (P = 0).</p>
    <!-- MD:START -->
### Ein Neuron und seine Entscheidungsgrenze
<!-- MD:END -->
    <p>Sonne (S) und Freund:innen (F) sind die beiden Eingaben. Bei OR genügt mindestens eine Bedingung. Ein Neuron mit w₁ = w₂ = +1 und Bias −0,5 löst diese Regel. Ab gewichteter Summe 0 gibt es 1 aus, sonst 0.</p>
    <figure class="concept-figure">
      <img alt="Zwei Eingaben mit Gewichten +1, Bias −0,5, Summation und Aktivierung ab 0." loading="lazy" src="grafiken/or_neuron.svg"/>
      <figcaption>Das OR-Neuron mit zwei Eingaben und einer gewichteten Summe.</figcaption>
    </figure>
    <p>Die Entscheidungsgrenze liegt bei <strong>w₁·S + w₂·F + b = 0</strong>. Für OR gilt F = −S + 0,5. Eine Änderung des Bias verschiebt die Gerade parallel; eine Änderung eines Gewichts kann ihre Richtung verändern.</p>
    <!-- MD:START -->
### XOR: die Grenze eines einzelnen Neurons
<!-- MD:END -->
    <p><strong>Neue Schwimmbadregel:</strong> Schwimmen, wenn <strong>genau eine</strong> Bedingung erfüllt ist – Sonne (S) oder Freund:innen (F) – und keine Prüfung (P) ansteht.</p>
    <p><strong>Beispiel:</strong> S und F erhalten je +1, P erhält −2, der Bias −0,5. Damit stimmt OR, aber nicht XOR: Bei (1, 1) sagt das Neuron Ja statt Nein. Die Grafik zeigt diesen Fehler, noch keinen allgemeinen Beweis.</p>
    <figure class="concept-figure neuron-detail-figure neuron-detail-xor">
      <img class="neuron-graphic-desktop" alt="Drei Eingaben wie in der Repetition: Sonne 1, Freund:innen 1 und Prüfung morgen 0. Die Gewichte sind +1, +1 und −2; für P = 0 fällt der Prüfungsterm weg, bei P = 1 wirkt die negative Verbindung. Der Bias ist −0,5. Die Ausgabe für Sonne 1 und Freund:innen 1 ist Ja, die künstliche XOR-Zielregel verlangt aber Nein. Diese Einstellung liefert drei korrekte und einen falschen Fall." loading="lazy" src="grafiken/schwimmbad_xor_einzelne_neuron.svg"/>
      <img class="neuron-graphic-mobile" alt="Kompakte Netzwerkansicht wie beim Schwimmbad-Neuron: Sonne 1, Freund:innen 1, Prüfung 0, Gewichte und Bias. Die Ausgabe Ja ist beim XOR-Ziel Nein falsch; bei P = 1 würde das Prüfungsgewicht −2 die Ausgabe hemmen." loading="lazy" src="grafiken/schwimmbad_xor_einzelne_neuron_mobil.svg"/>
      <figcaption>Bei P = 0 erfüllt diese Einstellung drei von vier XOR-Fällen; die Punktgrafik erklärt die Grenze.</figcaption>
    </figure>
    <!-- MD:START -->
### Lineare Trennbarkeit
<!-- MD:END -->
    <figure class="concept-figure neuron-detail-figure neuron-detail-separation">
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>OR</strong><img alt="OR: vier richtige Fälle mit derselben grünen Gerade." loading="lazy" src="grafiken/or_trennlinie.svg" style="width:100%;height:auto"/></div>
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>XOR</strong><img class="neuron-graphic-desktop" alt="XOR: der Nein-Punkt (1,1) liegt auf der falschen Seite der OR-Gerade." loading="lazy" src="grafiken/xor_gerade.svg" style="width:100%;height:auto"/><img class="neuron-graphic-mobile" alt="XOR: dieselbe Gerade scheitert bei (1,1)." loading="lazy" src="grafiken/xor_gerade_mobil.svg" style="width:100%;height:auto"/></div>
      </div>
      <figcaption>Gleiche Gewichte, gleicher Bias, gleiche Gerade. Bei XOR ändert sich nur das Ziel für (1,1). Keine einzelne Gerade kann alle XOR-Punkte richtig trennen.</figcaption>
    </figure>
    <p>Bei XOR liegen die beiden Ja-Punkte diagonal gegenüber, ebenso die beiden Nein-Punkte. XOR ist deshalb nicht linear trennbar.</p>
    <!-- MD:START -->
**Fazit:** Ein einzelnes Neuron kann XOR nicht vollständig lösen. Mehr Lernrunden oder eine andere Lernrate ändern diese grundsätzliche Grenze nicht.
<!-- MD:END -->
    
    <!-- MD:START -->
### Experiment · XOR mit einem Neuron
<!-- MD:END -->
    <p>Untersuchen Sie im Notebook, wie sich der Wechsel von OR zu XOR und Änderungen an Gewichten und Bias auf die Trefferzahl auswirken.</p>
    <div class="ki-notebook-block" data-notebook="content/xor_einzelne_neuronen.ipynb" data-title="XOR mit einem Neuron">
      <!-- MD:START -->
### Jupyter-Notebook · XOR mit einem Neuron
<!-- MD:END -->
      <!-- MD:START -->
Öffnen Sie das Notebook und führen Sie Zellen mit Shift + Enter aus.
<!-- MD:END -->
      <button type="button" class="ki-notebook-launch" data-lab="xor_einzelne_neuronen.ipynb">Notebook hier öffnen</button>
    </div>
    <label class="field answer"><span>Journal · Was passiert beim Wechsel von OR zu XOR mit unveränderten Parametern? Notieren Sie Ihren besten Parametersatz (w₁, w₂, b), die Trefferzahl und Ihre Beobachtung zur Entscheidungsgrenze.</span><textarea data-answer="xor_warum" maxlength="10000" placeholder="Beim Wechsel … / w₁ = …, w₂ = …, b = … / … von 4 / Beobachtung …" rows="3"></textarea></label>
  </div>
</details>