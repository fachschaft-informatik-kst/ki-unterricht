<details class="kapitel" id="perzeptron-6" data-kurz="Gewichte, Bias und Lernen zusammenfassen." open>
  <summary><span class="kapitel-nr">5</span>
    <h2 class="kapitel-titel">Das Neuron auf den Punkt gebracht</h2>
  </summary>
  <div class="kapitel-body">
    <p>Ein Neuron gewichtet Eingaben, addiert den Bias und gibt je nach Summe 0 oder 1 aus.</p>
    <!-- MD:START -->
### Das Wichtigste

- **Gewichte:** Ein stärker negatives Prüfungsgewicht verkleinert die Summe, wenn morgen eine Prüfung stattfindet. Dadurch kann die Ausgabe von Ja (1) zu Nein (0) wechseln.
- **Bias:** Der Bias beeinflusst die Entscheidung auch bei gleichen Eingaben und Gewichten.
- **Lernen:** Bei einem Fehler werden Gewichte und Bias nach der Lernregel korrigiert. Eingaben und Ziel bleiben gleich.

### Rechenbeispiel: Einfluss des Bias

Die Eingaben und Gewichte bleiben gleich. Nur der Bias b wird verändert.
<!-- MD:END -->
<div class="callout" style="max-width:640px;margin:12px auto;padding:12px;text-align:center;line-height:1.7">
  <div><strong>Eingaben und Gewichte</strong></div>
  <div style="margin-top:6px;font-family:Cambria Math,Georgia,serif;font-size:1.16em">x₁ = 1 &nbsp;|&nbsp; x₂ = 0</div>
  <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">w₁ = 1 &nbsp;|&nbsp; w₂ = 1</div>
  <div style="margin-top:8px;font-family:Cambria Math,Georgia,serif;font-size:1.16em">Summe = x₁ · w₁ + x₂ · w₂ + b</div>
</div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;max-width:640px;margin:12px auto">
  <div style="border:1px solid var(--line);border-radius:10px;padding:14px 12px;text-align:center;line-height:1.7">
    <div><strong>Fall 1 · b = −1,5</strong></div>
    <div style="margin-top:8px;font-family:Cambria Math,Georgia,serif;font-size:1.16em">Summe = 1 · 1 + 0 · 1 − 1,5</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= <strong>−0,5</strong></div>
    <div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px"><strong>Negative Summe → Ausgabe 0</strong></div>
  </div>
  <div style="border:1px solid var(--line);border-radius:10px;padding:14px 12px;text-align:center;line-height:1.7">
    <div><strong>Fall 2 · b = −1</strong></div>
    <div style="margin-top:8px;font-family:Cambria Math,Georgia,serif;font-size:1.16em">Summe = 1 · 1 + 0 · 1 − 1</div>
    <div style="font-family:Cambria Math,Georgia,serif;font-size:1.16em">= <strong>0</strong></div>
    <div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px"><strong>Summe ≥ 0 → Ausgabe 1</strong></div>
  </div>
</div>
<!-- MD:START -->
**Erkenntnis:** Allein die Änderung des Bias kann die Ausgabe von 0 auf 1 wechseln lassen.
<!-- MD:END -->
    <!-- MD:START -->
In DL 3 untersuchen Sie, wann mehrere Neuronen nötig sind.
<!-- MD:END -->
  </div>
</details>