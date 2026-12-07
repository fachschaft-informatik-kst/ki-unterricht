<details class="kapitel" id="perzeptron-6" data-kurz="Gewichte, Bias und Lernen zusammenfassen." open>
  <summary><span class="kapitel-nr">6</span>
    <h2 class="kapitel-titel">Das Neuron auf den Punkt gebracht</h2>
  </summary>
  <div class="kapitel-body">
    <p>Ein Neuron gewichtet Eingaben, addiert den Bias und gibt je nach Summe 0 oder 1 aus.</p>
    <!-- MD:START -->
### Das Wichtigste

- **Gewichte:** Ein stärker negatives Prüfungsgewicht verkleinert die Summe, wenn morgen eine Prüfung stattfindet. Dadurch kann die Ausgabe von Ja (1) zu Nein (0) wechseln.
- **Bias:** Der Bias beeinflusst die Entscheidung auch bei gleichen Eingaben und Gewichten.
- **Lernen:** Bei einem Fehler werden Gewichte und Bias nach der Lernregel korrigiert. Eingaben und Ziel bleiben gleich.

**Rechenbeispiel:** Für die Eingaben (1, 0) mit w₁ = 1, w₂ = 1 und b = −1,5 ergibt sich die Summe 1 · 1 + 0 · 1 − 1,5 = −0,5. Die Ausgabe ist 0. Mit b = −1 ergibt sich die Summe 0 und damit die Ausgabe 1.
<!-- MD:END -->
    <!-- MD:START -->
In DL 4 untersuchen Sie, wann mehrere Neuronen nötig sind.
<!-- MD:END -->
  </div>
</details>