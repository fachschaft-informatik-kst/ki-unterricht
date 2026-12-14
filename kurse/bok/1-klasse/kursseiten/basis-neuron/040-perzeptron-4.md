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
<div class="callout" style="text-align:center;max-width:640px;margin:16px auto;padding:16px 12px;line-height:1.7">
  <div><strong>1. Fehler berechnen</strong></div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.18em;margin:4px 0 14px">e = y<sub>Ziel</sub> − y<sub>Ausgabe</sub></div>
  <div style="border-top:1px solid var(--line);padding-top:12px"><strong>2. Gewichte korrigieren</strong></div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.18em;margin:4px 0">w<sub>i,neu</sub> = w<sub>i,alt</sub> + η · e · x<sub>i</sub></div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.05em">w<sub>1,neu</sub> = w<sub>1,alt</sub> + η · e · x<sub>1</sub></div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.05em;margin-bottom:14px">w<sub>2,neu</sub> = w<sub>2,alt</sub> + η · e · x<sub>2</sub></div>
  <div style="border-top:1px solid var(--line);padding-top:12px"><strong>3. Bias korrigieren</strong></div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.18em;margin-top:4px">b<sub>neu</sub> = b<sub>alt</sub> + η · e</div>
</div>
<!-- MD:START -->
| Symbol | Bedeutung |
|:---:|:---|
| e | Fehler |
| η | Lernrate (Eta) |
| y<sub>Ziel</sub> | erwartete Ausgabe |
| y<sub>Ausgabe</sub> | berechnete Ausgabe |
| x<sub>i</sub> | Eingabe i |
| w<sub>i</sub> | Gewicht zu Eingabe i |
| b | Bias |
| alt / neu | vor / nach der Korrektur |

### Beispiel: Gewichte und Bias korrigieren

Die Eingaben und Startwerte entsprechen dem Schwimmbad-Beispiel in der Grafik.
<!-- MD:END -->
<div style="max-width:640px;margin:12px auto">
  <div class="callout" style="text-align:center;padding:12px">
    <div><strong>Ausgangslage</strong></div>
    <div style="margin-top:6px">x₁ = 0 &nbsp;|&nbsp; x₂ = 1</div>
    <div>w₁ = 0,2 &nbsp;|&nbsp; w₂ = 0,2 &nbsp;|&nbsp; b = −0,5</div>
    <div>y<sub>Ziel</sub> = 1 &nbsp;|&nbsp; y<sub>Ausgabe</sub> = 0 &nbsp;|&nbsp; η = 0,2</div>
  </div>
  <div style="border:1px solid var(--line);border-radius:10px;padding:14px 12px;margin:12px 0;text-align:center">
    <div><strong>1. Fehler berechnen</strong></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75;margin-top:8px">e = y<sub>Ziel</sub> − y<sub>Ausgabe</sub></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= 1 − 0 = <strong>1</strong></div>
  </div>
  <div style="border:1px solid var(--line);border-radius:10px;padding:14px 12px;margin:12px 0;text-align:center">
    <div><strong>2. Gewichte korrigieren</strong></div>
    <div style="margin-top:12px"><strong>Sonne (x₁ = 0)</strong></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75">w<sub>1,neu</sub> = w<sub>1,alt</sub> + η · e · x₁</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= 0,2 + 0,2 · 1 · 0 = <strong>0,2</strong></div>
    <div class="small" style="margin-top:4px">Das Gewicht bleibt gleich, weil x₁ = 0.</div>
    <div style="border-top:1px solid var(--line);margin-top:12px;padding-top:12px"><strong>Freund:innen (x₂ = 1)</strong></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75">w<sub>2,neu</sub> = w<sub>2,alt</sub> + η · e · x₂</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= 0,2 + 0,2 · 1 · 1 = <strong>0,4</strong></div>
    <div class="small" style="margin-top:4px">Das Gewicht steigt um 0,2.</div>
  </div>
  <div style="border:1px solid var(--line);border-radius:10px;padding:14px 12px;margin:12px 0;text-align:center">
    <div><strong>3. Bias korrigieren</strong></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75;margin-top:8px">b<sub>neu</sub> = b<sub>alt</sub> + η · e</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= −0,5 + 0,2 · 1 = <strong>−0,3</strong></div>
  </div>
  <div class="callout" style="text-align:center;padding:14px 12px">
    <div><strong>Neue Ausgabe berechnen</strong></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75;margin-top:8px">Summe = x₁ · w<sub>1,neu</sub> + x₂ · w<sub>2,neu</sub> + b<sub>neu</sub></div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em;line-height:1.75">= 0 · 0,2 + 1 · 0,4 − 0,3</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= <strong>0,1</strong></div>
    <div style="margin-top:8px"><strong>Summe ≥ 0 → Ausgabe 1</strong></div>
    <div class="small">Die Ausgabe entspricht jetzt dem Ziel.</div>
  </div>
</div>
<!-- MD:START -->
Bei einer richtigen Vorhersage wird nichts korrigiert. Eingaben, Ziel und Rechenregel bleiben gleich. Eine richtige Vorhersage bedeutet noch nicht, dass alle anderen Beispiele stimmen.
<!-- MD:END -->
  </div>
</details>
