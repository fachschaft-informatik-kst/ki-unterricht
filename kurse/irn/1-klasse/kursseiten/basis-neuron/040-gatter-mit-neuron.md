<details class="kapitel" id="gatter-mit-neuron" data-kurz="Mit passenden Gewichten und Bias verhält sich ein Neuron wie ein logisches Gatter. So prüfen und finden Sie die Werte.">
  <summary><span class="kapitel-nr">4</span>
    <h2 class="kapitel-titel">Logische Gatter mit künstlichem Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p>Ein Neuron mit zwei Eingaben gibt ebenfalls 0 oder 1 aus. Mit passenden Gewichten w₁, w₂ und passendem Bias b verhält es sich deshalb genau wie ein logisches Gatter. Die Rechnung bleibt immer dieselbe: <strong>Σ = w₁·x₁ + w₂·x₂ + b</strong>, und ab Σ ≥ 0 ist y = 1.</p>
    <!-- MD:START -->
### Prüfen: Realisiert ein Neuron ein Gatter?

Ein Neuron **realisiert** ein Gatter, wenn es für **alle vier** Eingabekombinationen den Soll-Wert ausgibt. So gehen Sie vor:

1. Rechnen Sie für jede der vier Zeilen der Wahrheitstabelle Σ und y aus.
2. Vergleichen Sie jedes y mit dem Soll-Wert.
3. Stimmen alle vier Zeilen, realisiert das Neuron das Gatter. Schon **eine** falsche Zeile genügt für ein Nein.

**Beispiel NAND** mit w₁ = −1, w₂ = −1 und b = 1.5:

| x₁ | x₂ | Rechnung | Σ | y | soll (NAND) | |
|:--:|:--:|:---|:--:|:--:|:--:|:--:|
| 0 | 0 | 0·(−1) + 0·(−1) + 1.5 | 1.5 | 1 | 1 | ✓ |
| 0 | 1 | 0·(−1) + 1·(−1) + 1.5 | 0.5 | 1 | 1 | ✓ |
| 1 | 0 | 1·(−1) + 0·(−1) + 1.5 | 0.5 | 1 | 1 | ✓ |
| 1 | 1 | 1·(−1) + 1·(−1) + 1.5 | −0.5 | 0 | 0 | ✓ |

Alle vier Zeilen stimmen: Dieses Neuron realisiert ein NAND-Gatter.
<!-- MD:END -->
    <!-- MD:START -->
### Finden: Welche Werte passen?

Weil die Eingaben nur 0 oder 1 sind, wird die Summe in jeder Zeile sehr einfach. Aus jeder Zeile der Wahrheitstabelle entsteht eine **Bedingung**:

| x₁ | x₂ | Σ vereinfacht | NAND soll | Bedingung |
|:--:|:--:|:---|:--:|:---|
| 0 | 0 | b | 1 | b ≥ 0 |
| 0 | 1 | w₂ + b | 1 | w₂ + b ≥ 0 |
| 1 | 0 | w₁ + b | 1 | w₁ + b ≥ 0 |
| 1 | 1 | w₁ + w₂ + b | 0 | w₁ + w₂ + b &lt; 0 |

Jede Wahl von w₁, w₂ und b, die **alle vier Bedingungen** erfüllt, realisiert NAND. Es gibt also viele richtige Lösungen, zum Beispiel auch w₁ = −2, w₂ = −2, b = 3. Für AND und OR gehen Sie genau gleich vor: Soll-Werte aus der Wahrheitstabelle ablesen, Bedingungen aufstellen, passende Zahlen suchen und alle vier Zeilen kontrollieren. Mit dem interaktiven Neuron aus Kapitel 1 können Sie Ihre Werte überprüfen.
<!-- MD:END -->
    <p><strong>Was bewirkt der Bias?</strong> Der Bias legt die Grundhaltung fest. Bei NAND ist er positiv: Ohne aktive Eingabe sagt das Neuron schon Ja. Die negativen Gewichte ziehen die Summe nach unten, aber erst beide zusammen genug, um unter 0 zu fallen.</p>
    <p><strong>Eine Grenze:</strong> Nicht jedes Gatter lässt sich mit einem einzigen Neuron bauen. Für XOR («entweder oder», Ausgabe 1 bei genau einer aktiven Eingabe) gibt es keine passenden Gewichte. Dafür braucht es mehrere Neuronen, die zusammenarbeiten: ein künstliches neuronales Netz.</p>
  </div>
</details>
