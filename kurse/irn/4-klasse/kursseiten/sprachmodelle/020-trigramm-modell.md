<details class="kapitel" id="trigramm-modell" data-kurz="Aus einem Trainingstext entsteht eine Tabelle: welche Wörter auf welche zwei Wörter folgen.">
  <summary><span class="kapitel-nr">2</span>
    <h2 class="kapitel-titel">Das Trigramm-Sprachmodell</h2>
  </summary>
  <div class="kapitel-body">
    <p>Das Trigramm-Sprachmodell ist ein sehr einfaches Sprachmodell. Es schaut immer auf <strong>zwei Wörter</strong> zurück, wie die erste Runde des Papierexperiments.</p>
    <p class="milestone-chat"><a href="trigramm/" target="_blank" data-popup-window="trigramm" data-popup-width="1180" data-popup-height="820">Trigramm-Sprachmodell öffnen <span aria-hidden="true">↗</span></a></p>
    <h3>Die Trainingsphase</h3>
    <p>In der <strong>Trainingsphase</strong> wird ein <a href="#glossar-trainingstext">Trainingstext</a> analysiert:</p>
    <ol>
      <li>Alle Wörter werden kleingeschrieben. Satzzeichen bleiben direkt am vorangehenden Wort hängen, zum Beispiel «tier.».</li>
      <li>Der Text wird in <a href="#glossar-n-gramm">Trigramme</a> zerlegt. Ein Trigramm sind drei aufeinanderfolgende Wörter.</li>
      <li>Jedes Trigramm wird aufgeteilt: Die ersten beiden Wörter heissen <a href="#glossar-praefix-suffix"><strong>Präfix</strong></a>, das dritte Wort heisst <strong>Suffix</strong>.</li>
      <li>Daraus entsteht eine Statistik: Für jedes Präfix wird festgehalten, welche Suffixe darauf folgen können und wie oft.</li>
    </ol>
    <p>Aus dem Trainingstext «Ein Pferd ist ein grosses Tier. Es ist ein Pflanzenfresser … Ein Pferd kann im Stehen schlafen. Ein Pferd kann schnell davonlaufen, …» entstehen unter anderem diese Zeilen:</p>
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Präfix (2 Wörter)</th>
            <th>Suffix (nächstes Wort)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>ein pferd</td><td>ist (1×), kann (2×)</td></tr>
          <tr><td>pferd kann</td><td>im, schnell</td></tr>
          <tr><td>ist ein</td><td>grosses, pflanzenfresser, fluchttier.</td></tr>
          <tr><td>grosses tier.</td><td>es</td></tr>
        </tbody>
      </table>
    </div>
    <p>Die letzte Zeile zeigt: Trigramme gehen auch über das Satzende hinaus. Nach «grosses tier.» folgt im Trainingstext der nächste Satz mit «es».</p>
    <p>Das Sprachmodell besteht aus nichts anderem als dieser Tabelle. Es beruht also nur auf <strong>statistischen Informationen über den Trainingstext</strong>. Ändert man den Trainingstext, ändert sich auch das Modell: Hängt man zum Beispiel «Ein Pferd macht» an, erhält das Präfix «ein pferd» das zusätzliche Suffix «macht».</p>
    <p>Im EVA-Modell aus «Wie lernt KI?» ist das Trigramm-Sprachmodell ein <strong>lernendes System</strong>: Die Tabelle ist sein Erfahrungsschatz. Niemand hat die Regeln von Hand geschrieben; sie wurden aus den Daten, dem Trainingstext, gewonnen.</p>
  </div>
</details>
