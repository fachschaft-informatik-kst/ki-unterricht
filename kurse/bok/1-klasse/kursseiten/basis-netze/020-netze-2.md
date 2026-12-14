<details class="kapitel" id="netze-2" data-kurz="Zwei Grenzen und eine Zwischenschicht verstehen." open>
  <summary><span class="kapitel-nr">2</span><h2 class="kapitel-titel">Warum mehrere Neuronen helfen</h2></summary>
  <div class="kapitel-body">
<!-- MD:START -->
Wir kombinieren drei Neuronen, deren Regeln Sie bereits aus DL 2 kennen.

- **OR:** Mindestens eine Bedingung trifft zu. Die erste Gerade schliesst den Fall (0,0) aus.
- **NAND:** Nicht beide Bedingungen treffen gleichzeitig zu. Die zweite Gerade schliesst den Fall (1,1) aus.
- **AND:** Das Ausgabeneuron erhält die Ausgaben von OR und NAND als Eingaben. Es gibt nur dann 1 aus, wenn beide Teilentscheidungen 1 ergeben.

Damit bleiben genau die Fälle übrig, in denen entweder die Sonne scheint oder Freund:innen mitkommen, aber nicht beides. Das ist XOR.

| Sonne | Freund:innen | OR | NAND | AND(OR, NAND) |
|:--:|:--:|:--:|:--:|:--:|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 1 | 0 | 0 |
<!-- MD:END -->
<figure class="concept-figure"><img src="grafiken/or_nand_kombination.svg" alt="OR und NAND bilden je eine Entscheidungsgrenze. AND kombiniert beide Ja-Gebiete; nur die beiden diagonalen XOR-Ja-Punkte bleiben im gemeinsamen Streifen." loading="lazy"/><figcaption>OR und NAND bilden zwei Grenzen. AND verknüpft ihre Ausgaben: Nur die Punkte im gemeinsamen Ja-Gebiet ergeben 1.</figcaption></figure>
<figure class="concept-figure"><img src="grafiken/netz-zwei-grenzen.svg" alt="Zwei parallele Geraden schliessen die beiden diagonalen Ja-Punkte in einem Streifen ein. Daneben ein Netz mit zwei Eingaben, zwei Zwischenneuronen und einer Ausgabe." loading="lazy"/><figcaption>OR und NAND in der Zwischenschicht; AND in der Ausgabeschicht.</figcaption></figure>
<!-- MD:START -->
### Aufbau eines neuronalen Netzes
- **Eingabeschicht:** nimmt die Eingaben auf.
- **Zwischenschicht:** bildet Teilentscheidungen aus den Eingaben.
- **Ausgabeschicht:** verbindet die Zwischenergebnisse zur endgültigen Vorhersage.

Die Gewichte bestimmen, wie stark die Verbindungen wirken. Beim Training werden die Gewichte und Bias-Werte anhand der bekannten Ziele angepasst.
<!-- MD:END -->
    <div class="ki-notebook-block" data-notebook="content/mehrschichtige_netze.ipynb" data-title="Neuronale Netze · Doppellektion 3">
      <!-- MD:START -->
### Jupyter-Notebook · Neuronale Netze · Doppellektion 3
<!-- MD:END -->
      <!-- MD:START -->
Öffnen Sie das Notebook, passen Sie Werte an und führen Sie Python-Zellen mit Shift + Enter aus.
<!-- MD:END -->
      <button type="button" class="ki-notebook-launch" data-lab="mehrschichtige_netze.ipynb">Notebook «Neuronale Netze» öffnen</button>
    </div>
  </div>
</details>
