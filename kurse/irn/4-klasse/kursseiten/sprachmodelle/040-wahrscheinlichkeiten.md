<details class="kapitel" id="wahrscheinlichkeiten" data-kurz="Häufige Wortfolgen werden wahrscheinlicher, und ein längerer Trainingstext liefert mehr Auswahl.">
  <summary><span class="kapitel-nr">3.4</span>
    <h2 class="kapitel-titel">Häufigkeiten und Wahrscheinlichkeiten</h2>
  </summary>
  <div class="kapitel-body">
    <h3>1. Verbesserung: Häufigkeiten einbeziehen</h3>
    <p>Bisher war jedes passende Suffix gleich wahrscheinlich. Besser ist es, wenn Wortfolgen, die im Trainingstext häufiger vorkommen, auch häufiger erzeugt werden. Dazu zählt das Modell, wie oft jedes Suffix nach einem Präfix vorkommt.</p>
    <p><strong>Beispiel:</strong> Nach «ein pferd» folgt im kurzen Trainingstext einmal «ist» und zweimal «kann». Insgesamt sind das <span class="tex">1 + 2 = 3</span> Fälle. Darum wird «kann» mit der Wahrscheinlichkeit <span class="tex">\frac{2}{3}</span> und «ist» mit der Wahrscheinlichkeit <span class="tex">\frac{1}{3}</span> gewählt.</p>
    <div class="callout">
      <p><span class="tex tex-block">\text{Wahrscheinlichkeit eines Suffixes} = \frac{\text{Häufigkeit dieses Suffixes}}{\text{Summe der Häufigkeiten aller Suffixe des Präfixes}}</span></p>
    </div>
    <p>Für einen ganzen Satz multipliziert man die Wahrscheinlichkeiten der einzelnen Schritte. Hat das erste Wort die Wahrscheinlichkeit <span class="tex">\frac{1}{2}</span> und das zweite die Wahrscheinlichkeit <span class="tex">\frac{3}{4}</span>, so entsteht diese Wortfolge mit der Wahrscheinlichkeit <span class="tex">\frac{1}{2}\cdot\frac{3}{4} = \frac{3}{8} = 37{,}5\,\%</span>.</p>
    <p>Wer den Trainingstext verändert, verändert diese Wahrscheinlichkeiten. Kommt ein Satz im Trainingstext sehr oft vor, wird er auch sehr oft erzeugt, selbst wenn er falsch ist.</p>
    <h3>2. Verbesserung: ein längerer Trainingstext</h3>
    <p>Mit einem viel längeren und sachlich korrekten Text über Pferde kennt das Modell mehr Präfixe und mehr Suffixe. Die Texte werden dadurch abwechslungsreicher. Trotzdem zeigt sich:</p>
    <ul>
      <li>Die Sätze sind grammatikalisch oft nicht korrekt und ergeben manchmal keinen Sinn.</li>
      <li>Die Sachinformationen sind manchmal plausibel und manchmal nicht, obwohl der Trainingstext stimmt.</li>
    </ul>
    <p>Das Problem liegt hier beim Sprachmodell, nicht beim Trainingstext: Weil es nur auf zwei Wörter zurückschaut, verliert es schnell den Zusammenhang. Es setzt Satzteile aus verschiedenen Stellen des Textes zusammen, die einzeln stimmen, zusammen aber Unsinn ergeben.</p>
  </div>
</details>
