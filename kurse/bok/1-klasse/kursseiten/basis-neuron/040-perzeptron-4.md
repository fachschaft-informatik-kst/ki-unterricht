<details class="kapitel" id="perzeptron-4" data-kurz="Überwachtes Lernen und die Korrektur von Gewichten und Bias nachvollziehen." open>
  <summary><span class="kapitel-nr">4</span><h2 class="kapitel-titel">Wie lernt ein Neuron?</h2></summary>
  <div class="kapitel-body">
<!-- MD:START -->
Wir betrachten Sonne (x₁ = 0) und Freund:innen (x₂ = 1) ohne Prüfung. Bei OR ist das bekannte Ziel y<sub>Ziel</sub> = 1. Die Startgewichte sind w₁ = 0,2 und w₂ = 0,2, der Bias b = −0,5. Die berechnete Ausgabe ist jedoch y<sub>Ausgabe</sub> = 0.

Das Neuron korrigiert seine Gewichte und den Bias, um die Ausgabe an das bekannte Ziel anzupassen. Bei einer Eingabe von 0 bleibt das zugehörige Gewicht unverändert, da die Korrektur mit der Eingabe multipliziert wird.
<!-- MD:END -->
<figure class="concept-figure neuron-detail-figure neuron-detail-learning">
<img class="neuron-graphic-desktop" src="grafiken/schwimmbad_lernschritt.svg" alt="Vorher Ausgabe 0, nachher 1; Freund:innen-Gewicht 0,2 auf 0,4, Bias −0,5 auf −0,3." loading="lazy"/>
<img class="neuron-graphic-mobile" src="grafiken/schwimmbad_lernschritt_mobil.svg" alt="Vorher und nachher bei gleichen Eingaben 0 und 1 und Ziel 1." loading="lazy"/>
<figcaption>Bei Eingabe 0 bleibt das zugehörige Gewicht gleich. Lernrate: 0,2.</figcaption>
</figure>
<!-- MD:START -->
Beim **überwachten Lernen** kennt das Neuron das richtige Ziel (Label). Es berechnet eine Vorhersage, vergleicht sie mit dem Ziel und korrigiert bei einem Fehler Gewichte und Bias. Danach wiederholt es den Vorgang mit weiteren Beispielen.

### Lernregel
<!-- MD:END -->
<div class="callout">
<p>e = y<sub>Ziel</sub> − y<sub>Ausgabe</sub></p>
<p>w<sub>i,neu</sub> = w<sub>i,alt</sub> + η · e · x<sub>i</sub></p>
<p>w<sub>1,neu</sub> = w<sub>1,alt</sub> + η · e · x<sub>1</sub></p>
<p>w<sub>2,neu</sub> = w<sub>2,alt</sub> + η · e · x<sub>2</sub></p>
<p>b<sub>neu</sub> = b<sub>alt</sub> + η · e</p>
</div>
<!-- MD:START -->
**e:** Fehler; **η:** Lernrate (Eta); **y<sub>Ziel</sub>:** erwartete Ausgabe; **y<sub>Ausgabe</sub>:** berechnete Ausgabe; **x<sub>i</sub>:** Eingabe i; **w<sub>i</sub>:** Gewicht zu Eingabe i; **b:** Bias; **alt / neu:** vor / nach der Korrektur.

### Beispiel: Gewichte und Bias korrigieren

Lernrate η = 0,2.

1. **Fehler berechnen:** e = 1 − 0 = 1.
2. **Gewichte korrigieren:**
   - Sonne: w<sub>1,neu</sub> = 0,2 + 0,2 · 1 · 0 = 0,2.
   - Freund:innen: w<sub>2,neu</sub> = 0,2 + 0,2 · 1 · 1 = 0,4.
3. **Bias korrigieren:** b<sub>neu</sub> = −0,5 + 0,2 · 1 = −0,3.

Neue Summe = x₁ · w<sub>1,neu</sub> + x₂ · w<sub>2,neu</sub> + b<sub>neu</sub> = 0 · 0,2 + 1 · 0,4 − 0,3 = 0,1 → Ausgabe 1.

Bei einer richtigen Vorhersage wird nichts korrigiert. Eingaben, Ziel und Rechenregel bleiben gleich. Eine richtige Vorhersage bedeutet noch nicht, dass alle anderen Beispiele stimmen.
<!-- MD:END -->
  </div>
</details>
