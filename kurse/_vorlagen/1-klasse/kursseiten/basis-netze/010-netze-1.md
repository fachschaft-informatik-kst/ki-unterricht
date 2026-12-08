<details class="kapitel" id="netze-1" data-kurz="OR und XOR an vier Punkten vergleichen." open>
  <summary><span class="kapitel-nr">1</span><h2 class="kapitel-titel">Warum reicht ein Neuron nicht?</h2></summary>
  <div class="kapitel-body">
<!-- MD:START -->
### Ein Neuron und eine Gerade
Wir betrachten nur Sonne (S) und Freund:innen (F). Bei **OR** reicht mindestens eine Bedingung. Ein Neuron mit Gewichten +1, +1 und Bias −0,5 entscheidet alle vier Fälle richtig.
<!-- MD:END -->
<figure class="concept-figure">
      <img alt="Zwei Eingaben mit Gewichten +1, Bias −0,5, Summation und Aktivierung ab 0." loading="lazy" src="grafiken/or_neuron.svg"/>
      <figcaption>Das OR-Neuron mit zwei Eingaben und einer gewichteten Summe.</figcaption>
    </figure>
<!-- MD:START -->
### Eine neue Schwimmbadregel: XOR
Jetzt gehen wir nur schwimmen, wenn **genau eine** Bedingung zutrifft. Bei beiden oder keiner bleiben wir zu Hause.

| Sonne | Freund:innen | OR | XOR |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 0 |
<!-- MD:END -->
<figure class="concept-figure neuron-detail-figure neuron-detail-separation">
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>OR</strong><img alt="OR: vier richtige Fälle mit derselben grünen Gerade." loading="lazy" src="grafiken/or_trennlinie.svg" style="width:100%;height:auto"/></div>
        <div style="flex:1 1 210px;max-width:300px;text-align:center"><strong>XOR</strong><img class="neuron-graphic-desktop" alt="XOR: der Nein-Punkt (1,1) liegt auf der falschen Seite der OR-Gerade." loading="lazy" src="grafiken/xor_gerade.svg" style="width:100%;height:auto"/><img class="neuron-graphic-mobile" alt="XOR: dieselbe Gerade scheitert bei (1,1)." loading="lazy" src="grafiken/xor_gerade_mobil.svg" style="width:100%;height:auto"/></div>
      </div>
      <figcaption>OR lässt sich mit einer Geraden trennen. Bei XOR liegen die Ja-Punkte diagonal gegenüber.</figcaption>
    </figure>
<!-- MD:START -->
**Auftrag:** Versuchen Sie auf dem Arbeitsblatt, die Ja- und Nein-Punkte mit einer Geraden zu trennen. Warum gelingt es nicht?

**Fazit:** Ein einzelnes Neuron mit dieser Aktivierungsregel hat nur eine gerade Grenze. Mehr Lernrunden können keine zweite Gerade erzeugen.
<!-- MD:END -->
<label class="field answer"><span>Journal · Warum kann ein einzelnes Neuron XOR nicht vollständig lösen?</span><textarea data-answer="xor_warum" maxlength="10000" placeholder="Die Ja-Punkte …" rows="3"></textarea></label>
<details><summary>Trennlinie am Bildschirm ausprobieren</summary><div class="ki-notebook-block" data-notebook="content/xor_einzelne_neuronen.ipynb" data-title="XOR mit einem Neuron">
<!-- MD:START -->
### Jupyter-Notebook · XOR mit einem Neuron
Öffnen Sie das Notebook und führen Sie bei Bedarf die Zellen mit Shift + Enter aus.
<!-- MD:END -->
<button type="button" class="ki-notebook-launch" data-lab="xor_einzelne_neuronen.ipynb">Notebook hier öffnen</button>
</div></details>
  </div>
</details>
