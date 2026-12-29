<details class="kapitel" id="texte-erzeugen" data-kurz="Präfix finden, Suffix auswählen, Wort ergänzen: so entsteht ein neuer Text.">
  <summary><span class="kapitel-nr">3.3</span>
    <h2 class="kapitel-titel">Texte erzeugen</h2>
  </summary>
  <div class="kapitel-body">
    <p>Nach dem Training kann das Modell neue Texte schreiben. Man gibt mindestens zwei Startwörter ein, zum Beispiel «Ein Pferd». Dann wiederholt das Modell immer dieselben drei Schritte:</p>
    <ol>
      <li><strong>Präfix finden:</strong> Die letzten beiden Wörter des Textes bilden das Präfix. Das Modell sucht es in seiner Tabelle.</li>
      <li><strong>Suffix auswählen:</strong> Gibt es mehrere passende Suffixe, wird eines <strong>per Zufall</strong> ausgewählt.</li>
      <li><strong>Wort ergänzen:</strong> Das Suffix wird an den Text angehängt. Damit entsteht ein neues Präfix, und es geht wieder bei Schritt 1 weiter.</li>
    </ol>
    <p>Der Text endet, wenn ein Präfix nicht in der Tabelle steht oder genug Wörter geschrieben sind.</p>
    <h3>Warum entstehen verschiedene Texte?</h3>
    <p>Weil bei mehreren Suffixen der Zufall entscheidet, ergibt dieselbe Eingabe nicht immer denselben Text. Nach «ein pferd» kann «ist» oder «kann» folgen, nach «pferd kann» dann «im» oder «schnell».</p>
    <p>Hat ein Präfix dagegen nur ein einziges Suffix, gibt es keine Wahl. Folgen viele solche Präfixe hintereinander, gibt das Modell einen Satz aus dem Trainingstext <strong>wörtlich</strong> wieder. Die Startwörter «Mit den» ergeben zum Beispiel immer den letzten Satz des kurzen Pferdetextes.</p>
    <p>Neue Wörter kann das Modell nicht erfinden: Jedes Suffix stammt aus dem Trainingstext.</p>
  </div>
</details>
