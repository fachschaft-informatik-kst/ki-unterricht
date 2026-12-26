<details class="kapitel" id="entscheider" data-kurz="Ein Neuron macht aus mehreren Zahlen eine Ja/Nein-Entscheidung. So berechnen Sie den Ausgabewert.">
  <summary><span class="kapitel-nr">1</span>
    <h2 class="kapitel-titel">Ein kleiner Entscheider</h2>
  </summary>
  <div class="kapitel-body">
    <p><strong>Ein künstliches Neuron ist ein kleiner Entscheider.</strong> Es bekommt mehrere Zahlen (Eingaben) und gibt genau eine Antwort aus: <strong>1 (Ja) oder 0 (Nein)</strong>. Mehr kann es nicht, und mehr braucht es nicht.</p>
    <p><strong>Ein Beispiel aus dem Alltag: Gehe ich heute schwimmen?</strong> Drei Faktoren, je 1 (ja) oder 0 (nein): <strong>S</strong> Sonne scheint, <strong>F</strong> Freund:innen gehen mit, <strong>P</strong> Prüfung morgen. Sie wägen ab: Sonne und Freund:innen sprechen dafür, die Prüfung dagegen, und nicht alles ist gleich wichtig. Genau das macht ein Neuron mit Zahlen.</p>
    <figure class="concept-figure">
      <img alt="Ein Neuron als Entscheider: Die Eingaben Sonne 1, Freund:innen 0 und Prüfung 1 werden mit den Gewichten 2, 2 und minus 4 multipliziert, summiert und mit dem Bias minus 1 verrechnet. Das Ergebnis minus 3 liegt unter 0, die Ausgabe ist Nein." loading="lazy" src="grafiken/neuron_entscheider.svg"/>
      <figcaption>Eine Situation durch das Neuron: <span class="tex">1\cdot 2 + 0\cdot 2 + 1\cdot(-4) = -2</span>, dazu der Bias <span class="tex">-1</span>: <span class="tex">-2 + (-1) = -3</span>. Das ist kleiner als 0: Das Neuron sagt Nein, schwimmen fällt aus.</figcaption>
    </figure>
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Baustein</th>
            <th>Im Beispiel</th>
            <th>Bedeutung</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Eingaben x₁, x₂, …</th>
            <td>S, F, P (je 1 oder 0)</td>
            <td>Die Fakten der Situation. Eingaben können beliebige Zahlen sein, auch negative oder Dezimalzahlen.</td>
          </tr>
          <tr>
            <th>Gewichte w₁, w₂, …</th>
            <td>2, 2, −4</td>
            <td>Wie wichtig ist jede Eingabe? Ein negatives Gewicht spricht dagegen.</td>
          </tr>
          <tr>
            <th>Bias b</th>
            <td>−1</td>
            <td>Grundhaltung: Wie leicht sagt das Neuron überhaupt Ja? Negativ heisst: Es braucht gute Gründe.</td>
          </tr>
          <tr>
            <th>Summe Σ</th>
            <td><span class="tex">S\cdot 2 + F\cdot 2 + P\cdot(-4) + (-1)</span></td>
            <td>Alle Eingaben, gewichtet und zusammengezählt, dazu der Bias</td>
          </tr>
          <tr>
            <th>Ausgabe y</th>
            <td>Ja (1) oder Nein (0)</td>
            <td>Ist <span class="tex">\Sigma > 0</span>, lautet die Antwort 1, sonst 0</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
### So berechnen Sie den Ausgabewert

1. **Gewichten:** Multiplizieren Sie jede Eingabe mit ihrem Gewicht: <span class="tex">x_1\cdot w_1,\ x_2\cdot w_2,\ \dots</span>
2. **Zusammenzählen:** Addieren Sie alle Produkte und zählen Sie den Bias dazu. Das Ergebnis heisst **Summe Σ**.
3. **Entscheiden:** Ist <span class="tex">\Sigma > 0</span>, ist der Ausgabewert <span class="tex">y = 1</span>. Ist <span class="tex">\Sigma \le 0</span>, ist <span class="tex">y = 0</span>.
<!-- MD:END -->
    <div class="formula-box"><span class="tex tex-block">\Sigma = w_1\cdot x_1 + w_2\cdot x_2 + \dots + b \qquad y = \begin{cases} 1 &amp; \text{falls } \Sigma &gt; 0 \\ 0 &amp; \text{falls } \Sigma \le 0 \end{cases}</span></div>
    <p>Diese Entscheidungsregel heisst <strong>Stufenfunktion</strong>: Bis und mit 0 gibt sie 0 aus, oberhalb von 0 springt sie auf 1. Wichtig: Bei <span class="tex">\Sigma = 0</span> gibt das Neuron noch <strong>0</strong> aus. Es feuert erst, wenn die Summe grösser als 0 ist.</p>
    <!-- MD:START -->
### Ein Beispiel mit beliebigen Zahlen

Eingaben <span class="tex">x_1 = 2</span> und <span class="tex">x_2 = -1</span>, Gewichte <span class="tex">w_1 = 1.5</span> und <span class="tex">w_2 = 2</span>, Bias <span class="tex">b = -0.5</span>:

| Schritt | Rechnung | Ergebnis |
|:---|:---|:---:|
| 1 · Gewichten | <span class="tex">2\cdot 1.5 = 3</span> und <span class="tex">(-1)\cdot 2 = -2</span> | 3 und −2 |
| 2 · Zusammenzählen | <span class="tex">3 + (-2) + (-0.5) = 0.5</span> | <span class="tex">\Sigma = 0.5</span> |
| 3 · Entscheiden | <span class="tex">0.5 > 0</span> | <span class="tex">y = 1</span> |
<!-- MD:END -->
    <!-- MD:START -->
### Ausprobieren: Werte verändern und Ausgabe beobachten

Klicken Sie im Bild auf eine Eingabe, ein Gewicht oder den Bias und ändern Sie den Wert. Das Neuron rechnet die Summe Σ und die Ausgabe sofort neu aus.
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-neuron-viz data-x="1,0,1" data-w="2,2,-4" data-b="-1" data-labels="S: Sonne scheint|F: Freund:innen gehen mit|P: Prüfung morgen">
      <p class="small muted">Das interaktive Neuron braucht JavaScript.</p>
    </div>
    <p><strong>Und in der KI?</strong> Auch dort stehen am Ende solche Entscheidungen. Der Unterschied zum Schwimmbad: Es sind nicht drei, sondern oft Tausende Eingaben, und die Gewichte schreibt niemand von Hand. Das Neuron <strong>lernt</strong> sie (Kapitel 5).</p>
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Anwendung</th>
            <th>Die Ja/Nein-Frage</th>
            <th>Eingaben (Beispiele)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Spamfilter</th>
            <td>Ist diese Mail Spam?</td>
            <td>Vorkommen verdächtiger Wörter</td>
          </tr>
          <tr>
            <th>Gesichtsentsperrung</th>
            <td>Ist das die richtige Person?</td>
            <td>Helligkeitswerte der Bildpunkte</td>
          </tr>
          <tr>
            <th>Pflanzen-App</th>
            <td>Ist das Art A?</td>
            <td>Länge und Breite des Kronblatts</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</details>
