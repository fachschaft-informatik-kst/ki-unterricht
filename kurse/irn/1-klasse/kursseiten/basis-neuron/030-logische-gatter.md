<details class="kapitel" id="logische-gatter" data-kurz="AND, OR und NAND: drei einfache Regeln, die aus zwei Eingaben 0 oder 1 machen.">
  <summary><span class="kapitel-nr">3</span>
    <h2 class="kapitel-titel">Logische Gatter: AND, OR, NAND</h2>
  </summary>
  <div class="kapitel-body">
    <p>Computer rechnen im Innersten mit nur zwei Werten: <strong>1</strong> bedeutet «ja / ein / wahr», <strong>0</strong> bedeutet «nein / aus / falsch». Ein <strong>logisches Gatter</strong> ist ein Baustein, der aus zwei solchen Eingaben x₁ und x₂ nach einer festen Regel eine Ausgabe 0 oder 1 macht.</p>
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
            <td>Die Ausgabe ist 1, wenn <strong>beide</strong> Eingaben 1 sind.</td>
            <td>Ein Banktresor öffnet sich nur, wenn zwei Personen gleichzeitig ihren Schlüssel drehen.</td>
          </tr>
          <tr>
            <th>OR <span class="gate-de">(ODER)</span></th>
            <td>Die Ausgabe ist 1, wenn <strong>mindestens eine</strong> Eingabe 1 ist.</td>
            <td>Die Hausklingel läutet, wenn jemand an der Vordertür <em>oder</em> an der Hintertür drückt, und natürlich auch, wenn an beiden gedrückt wird.</td>
          </tr>
          <tr>
            <th>NAND <span class="gate-de">(NICHT UND)</span></th>
            <td>Das Gegenteil von AND: Die Ausgabe ist 0, wenn <strong>beide</strong> Eingaben 1 sind, sonst 1.</td>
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
          <tr><th>x₁</th><th>x₂</th><th>AND</th><th>OR</th><th>NAND</th></tr>
        </thead>
        <tbody>
          <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
          <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
          <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
          <tr><td>1</td><td>1</td><td><strong>1</strong></td><td>1</td><td><strong>0</strong></td></tr>
        </tbody>
      </table>
    </div>
    <!-- MD:START -->
**So lesen Sie die Tabelle:** Jede Zeile ist eine Situation. In der letzten Zeile sind beide Eingaben 1: Nur dort gibt AND 1 aus, und nur dort gibt NAND 0 aus. OR gibt nur in der ersten Zeile 0 aus, wenn keine Eingabe 1 ist.
<!-- MD:END -->
    <p><strong>Warum gerade diese Gatter?</strong> Aus solchen einfachen Bausteinen sind alle Rechenschaltungen eines Computers zusammengesetzt. Allein mit NAND-Gattern lässt sich sogar jede andere logische Schaltung bauen.</p>
  </div>
</details>
