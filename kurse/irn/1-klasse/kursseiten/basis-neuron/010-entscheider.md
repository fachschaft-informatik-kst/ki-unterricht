<details class="kapitel" id="entscheider" data-kurz="Ein Neuron macht aus mehreren Zahlen eine Ja/Nein-Entscheidung. So berechnen Sie den Ausgabewert.">
  <summary><span class="kapitel-nr">1</span>
    <h2 class="kapitel-titel">Das künstliche Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p><strong>Ein künstliches Neuron ist ein kleiner Entscheider.</strong> Es bekommt mehrere Eingaben, gewichtet sie und gibt eine Antwort aus. Bei uns heisst das vorläufig: Ein Neuron erhält zwei oder mehr Zahlen (Eingaben) und gibt <span class="tex">1</span> (Ja) oder <span class="tex">0</span> (Nein) aus.</p>
    <p><strong>Ein Beispiel aus dem Alltag: Gehe ich heute schwimmen?</strong> Drei Faktoren, je <span class="tex">1</span> (ja) oder <span class="tex">0</span> (nein): <span class="tex">S</span> für «Sonne scheint», <span class="tex">F</span> für «Freund:innen gehen mit», <span class="tex">P</span> für «Prüfung morgen». Sie wägen ab: Sonne und Freund:innen sprechen dafür, die Prüfung dagegen, und nicht alles ist gleich wichtig. Genau das macht ein Neuron mit Zahlen.</p>
    <figure class="concept-figure">
      <img alt="Ein Neuron als Entscheider: Die Eingaben Sonne 1, Freund:innen 0 und Prüfung 1 werden mit den Gewichten 1, 2 und minus 4 multipliziert, summiert und mit dem Bias minus 1 verrechnet. Das Ergebnis minus 4 liegt unter 0, die Ausgabe ist Nein." loading="lazy" src="grafiken/neuron_entscheider.svg"/>
      <figcaption>Eine Situation durch das Neuron: <span class="tex" style="white-space:nowrap">1\cdot 1 + 0\cdot 2 + 1\cdot(-4) = -3</span>, dazu der Bias <span class="tex" style="white-space:nowrap">-1</span>: <span class="tex" style="white-space:nowrap">-3 + (-1) = -4</span>. Wegen <span class="tex" style="white-space:nowrap">-4 < 0</span> sagt das Neuron Nein, schwimmen fällt aus.</figcaption>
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
            <th>Eingaben <span class="tex">x_1, x_2, \dots</span></th>
            <td><span class="tex">S, F, P</span> (je <span class="tex">1</span> oder <span class="tex">0</span>)</td>
            <td>Die Fakten der Situation. Eingaben können beliebige Zahlen sein, auch negative oder Dezimalzahlen.</td>
          </tr>
          <tr>
            <th>Gewichte <span class="tex">w_1, w_2, \dots</span></th>
            <td><span class="tex">1, 2, -4</span></td>
            <td>Wie wichtig ist jede Eingabe? Ein negatives Gewicht spricht dagegen.</td>
          </tr>
          <tr>
            <th>Bias <span class="tex">b</span></th>
            <td><span class="tex">-1</span></td>
            <td>Grundhaltung: Wie leicht sagt das Neuron überhaupt Ja? Negativ heisst: Es braucht gute Gründe.</td>
          </tr>
          <tr>
            <th>Summe <span class="tex">\Sigma</span></th>
            <td><span class="tex">S\cdot 1 + F\cdot 2 + P\cdot(-4)</span></td>
            <td>Alle Eingaben, gewichtet und zusammengezählt</td>
          </tr>
          <tr>
            <th>Ausgabe <span class="tex">y</span></th>
            <td>Ja (<span class="tex">1</span>) oder Nein (<span class="tex">0</span>)</td>
            <td>Ist <span class="tex">\Sigma + b \ge 0</span>, lautet die Antwort <span class="tex">1</span>, sonst <span class="tex">0</span></td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
### So berechnen Sie den Ausgabewert

1. **Gewichten:** Multiplizieren Sie jede Eingabe mit ihrem Gewicht: <span class="tex">x_1\cdot w_1,\ x_2\cdot w_2,\ \dots</span>
2. **Zusammenzählen:** Addieren Sie alle Produkte. Das Ergebnis heisst **Summe** <span class="tex">\Sigma</span>.
3. **Bias dazuzählen:** Zählen Sie den Bias zur Summe dazu: <span class="tex">\Sigma + b</span>.
4. **Entscheiden:** Ist <span class="tex">\Sigma + b \ge 0</span>, ist der Ausgabewert <span class="tex">y = 1</span>. Ist <span class="tex">\Sigma + b < 0</span>, ist <span class="tex">y = 0</span>.
<!-- MD:END -->
    <div class="formula-box"><span class="tex tex-block">\Sigma = w_1\cdot x_1 + w_2\cdot x_2 + \dots \qquad y = \begin{cases} 1 &amp; \text{falls } \Sigma + b \ge 0 \\ 0 &amp; \text{falls } \Sigma + b < 0 \end{cases}</span></div>
    <p>Diese Entscheidungsregel heisst <strong>Stufenfunktion</strong>: Bei <span class="tex">\Sigma + b < 0</span> gibt sie <span class="tex">0</span> aus, ab <span class="tex">\Sigma + b = 0</span> springt sie auf <span class="tex">1</span>. Wichtig: Bei <span class="tex">\Sigma + b = 0</span> gibt das Neuron bereits <span class="tex">y = 1</span> aus. Es feuert genau dann, wenn <span class="tex">\Sigma + b \ge 0</span> ist.</p>
    <!-- MD:START -->
### Ein Beispiel mit beliebigen Zahlen

Eingaben <span class="tex">x_1 = 2</span> und <span class="tex">x_2 = -1</span>, Gewichte <span class="tex">w_1 = 1.5</span> und <span class="tex">w_2 = 2</span>, Bias <span class="tex">b = -0.5</span>:

| Schritt | Rechnung | Ergebnis |
|:---|:---|:---:|
| 1 · Gewichten | <span class="tex">2\cdot 1.5 = 3</span> und <span class="tex">(-1)\cdot 2 = -2</span> | <span class="tex">3</span> und <span class="tex">-2</span> |
| 2 · Zusammenzählen | <span class="tex">3 + (-2) = 1</span> | <span class="tex">\Sigma = 1</span> |
| 3 · Bias dazuzählen | <span class="tex">1 + (-0.5) = 0.5</span> | <span class="tex">\Sigma + b = 0.5</span> |
| 4 · Entscheiden | <span class="tex">0.5 \ge 0</span> | <span class="tex">y = 1</span> |
<!-- MD:END -->
    <!-- MD:START -->
### Ausprobieren: Werte verändern und Ausgabe beobachten

Klicken Sie im Bild auf eine Eingabe, ein Gewicht oder den Bias und ändern Sie den Wert. Das Neuron rechnet <span class="tex">\Sigma + b</span> und die Ausgabe <span class="tex">y</span> sofort neu aus.
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-neuron-viz data-x="1,0,1" data-w="1,2,-4" data-b="-1" data-labels="S: Sonne scheint|F: Freund:innen gehen mit|P: Prüfung morgen">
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
