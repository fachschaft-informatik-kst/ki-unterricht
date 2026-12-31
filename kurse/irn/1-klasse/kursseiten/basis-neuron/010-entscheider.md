<details class="kapitel" id="entscheider" data-kurz="Ein Neuron macht aus mehreren Zahlen eine Ja/Nein-Entscheidung. So berechnen Sie den Ausgabewert.">
  <summary><span class="kapitel-nr">3.1</span>
    <h2 class="kapitel-titel">Das künstliche Neuron</h2>
  </summary>
  <div class="kapitel-body">
    <p><strong>Ein künstliches Neuron ist ein kleiner Entscheider.</strong> Es bekommt mehrere Eingaben, gewichtet sie und gibt eine Antwort aus. Bei uns heisst das vorläufig: Ein Neuron erhält zwei oder mehr Zahlen (Eingaben) und gibt <span class="tex">1</span> (Ja) oder <span class="tex">0</span> (Nein) aus.</p>
    <p><strong>Ein Beispiel aus dem Alltag: Gehe ich heute im See baden?</strong> Drei Faktoren, je <span class="tex">1</span> (ja) oder <span class="tex">0</span> (nein): <span class="tex">S</span> für «Sonne scheint», <span class="tex">F</span> für «Freund:innen gehen mit», <span class="tex">P</span> für «Prüfung morgen». Sie wägen ab: Sonne und Freund:innen sprechen dafür, die Prüfung dagegen, und nicht alles ist gleich wichtig. Genau das macht ein Neuron mit Zahlen.</p>
    <div class="basis-neuron-viz" data-basis-neuron-viz data-x="1,0,1" data-w="1,2,-4" data-b="-1" data-labels="S: Sonne scheint|F: Freund:innen gehen mit|P: Prüfung morgen">
      <p class="small muted">Das interaktive Neuron braucht JavaScript.</p>
    </div>
    <p class="small muted">Klicken Sie im Bild auf eine Eingabe, ein Gewicht oder den Bias und ändern Sie den Wert. Das Neuron rechnet <span class="tex">\Sigma + b</span> und die Ausgabe <span class="tex">y</span> sofort neu aus.</p>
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
            <td>Die Fakten der Situation. Eingaben können beliebige Zahlen sein, auch negative. Im Beispiel starten die Eingaben mit <span class="tex">x_1 = 2</span> und <span class="tex">x_2 = -1</span>, die Gewichte mit <span class="tex">w_1 = 1.5</span> und <span class="tex">w_2 = 2</span>, der Bias mit <span class="tex">b = -0.5</span>. Stellen Sie die Eingaben als ganze Zahlen und die Gewichte in Schritten von <span class="tex">0.5</span> ein und beobachten Sie, wie sich <span class="tex">\Sigma + b</span> und die Ausgabe <span class="tex">y</span> verändern.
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
    <!-- MD:START -->
### Ein Beispiel mit beliebigen Zahlen

Eingaben können beliebige Zahlen sein, auch negative oder Dezimalzahlen. Im Beispiel starten die Eingaben mit <span class="tex">x_1 = 1.5</span> und <span class="tex">x_2 = -1</span>, die Gewichte mit <span class="tex">w_1 = 2</span> und <span class="tex">w_2 = 1</span>, der Bias mit <span class="tex">b = -0.5</span>. Stellen Sie die Eingaben in Schritten von <span class="tex">0.5</span> und die Gewichte als ganze Zahlen ein und beobachten Sie, wie sich <span class="tex">\Sigma + b</span> und die Ausgabe <span class="tex">y</span> verändern.
<!-- MD:END -->
    <div class="basis-neuron-viz" data-basis-neuron-viz data-input-step="1" data-x="2,-1" data-w="1.5,2" data-b="-0.5">
      <p class="small muted">Das interaktive Neuron braucht JavaScript.</p>
    </div>
    <p><strong>Und in der KI, die wir benutzen?</strong> Auch dort werden ständig solche Entscheidungen gefällt. Der Unterschied zum See-Beispiel: Es sind nicht drei, sondern oft Tausende Eingaben, und die Gewichte schreibt niemand von Hand. Das Neuron <strong>lernt</strong> sie (<a href="#lernendes-neuron">Unterkapitel 3.5</a>).</p>
    <div class="table-scroll tabelle-kompakt">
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
