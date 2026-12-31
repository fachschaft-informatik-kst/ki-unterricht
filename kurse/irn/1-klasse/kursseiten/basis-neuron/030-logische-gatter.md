<details class="kapitel" id="logische-gatter" data-kurz="AND, OR und NAND: drei einfache Regeln, die aus zwei Eingaben 0 oder 1 machen.">
  <summary><span class="kapitel-nr">3.3</span>
    <h2 class="kapitel-titel">Logische Gatter: AND, OR, NAND</h2>
  </summary>
  <div class="kapitel-body">
    <p>Computer rechnen im Innersten mit nur zwei Werten: <span class="tex">1</span> bedeutet «ja / ein / wahr», <span class="tex">0</span> bedeutet «nein / aus / falsch». Ein <strong>logisches Gatter</strong> ist ein Baustein, der <strong>aus zwei solchen Eingaben <span class="tex">x_1</span> und <span class="tex">x_2</span></strong> nach einer festen Regel <strong>eine Ausgabe <span class="tex">0</span> oder <span class="tex">1</span></strong> macht.</p>
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Gatter</th>
            <th>Regel</th>
            <th>Beispiel aus dem Alltag</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>AND <span class="gate-de">(UND)</span></th>
            <td>Die Ausgabe ist <span class="tex">1</span>, wenn <strong>beide Eingaben</strong> <span class="tex">\mathbf{1}</span> sind.</td>
            <td>Ein Banktresor öffnet sich nur, wenn zwei Personen gleichzeitig ihren Schlüssel drehen.</td>
          </tr>
          <tr>
            <th>OR <span class="gate-de">(ODER)</span></th>
            <td>Die Ausgabe ist <span class="tex">1</span>, wenn <strong>mindestens eine Eingabe</strong> <span class="tex">\mathbf{1}</span> ist.</td>
            <td>Die Hausklingel läutet, wenn jemand an der Vordertür <em>oder</em> an der Hintertür klingelt, und natürlich auch, wenn an beiden geklingelt wird.</td>
          </tr>
          <tr>
            <th>NAND <span class="gate-de">(NICHT UND)</span></th>
            <td>Die Ausgabe ist <span class="tex">1</span>, wenn <strong>mindestens eine Eingabe</strong> <span class="tex">\mathbf{0}</span> ist (das Gegenteil von AND).</td>
            <td>Eine Warnlampe leuchtet, solange <em>nicht beide</em> Sicherheitsgurte geschlossen sind.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
### Die Wahrheitstabelle

Für zwei Eingaben gibt es genau **vier mögliche Kombinationen**. Eine **Wahrheitstabelle** listet für jede Kombination die gewünschte Ausgabe auf, den **Soll-Wert**:
<!-- MD:END -->
    <div class="table-scroll-plain">
      <table class="truth-table">
        <thead>
          <tr><th><span class="tex">x_1</span></th><th><span class="tex">x_2</span></th><th>AND</th><th>OR</th><th>NAND</th></tr>
        </thead>
        <tbody>
          <tr><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">1</span></td></tr>
          <tr><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">1</span></td></tr>
          <tr><td><span class="tex">1</span></td><td><span class="tex">0</span></td><td><span class="tex">0</span></td><td><span class="tex">1</span></td><td><span class="tex">1</span></td></tr>
          <tr><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">1</span></td><td><span class="tex">0</span></td></tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
**So lesen Sie die Tabelle:** Jede Zeile ist eine Situation. In der letzten Zeile sind beide Eingaben <span class="tex">1</span>: Nur dort gibt AND <span class="tex">1</span> aus, und nur dort gibt NAND <span class="tex">0</span> aus. OR gibt nur in der ersten Zeile <span class="tex">0</span> aus, wenn keine Eingabe <span class="tex">1</span> ist.
<!-- MD:END -->
    <p><strong>Warum gerade diese Gatter?</strong> Aus solchen einfachen Bausteinen sind alle Rechenschaltungen eines Computers zusammengesetzt. Allein mit NAND-Gattern lässt sich sogar jede andere logische Schaltung bauen.</p>
  </div>
</details>
