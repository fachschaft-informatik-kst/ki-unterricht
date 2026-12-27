<details class="kapitel" id="entscheidungsbaum" data-kurz="Ein Entscheidungsbaum ordnet mit Ja/Nein-Fragen ein; der Baum ist der Erfahrungsschatz.">
  <summary><span class="kapitel-nr">2</span>
    <h2 class="kapitel-titel">1. Beispiel: Entscheidungsbaum</h2>
  </summary>
  <div class="kapitel-body">
    <figure class="kategorie-marker">
      <img src="grafiken/ki_einteilung_ml.png" alt="Kategorien der KI als ineinander liegende Kreise; ein roter Punkt markiert den Bereich Maschinelles Lernen." loading="lazy"/>
      <figcaption>Kategorie: Maschinelles Lernen</figcaption>
    </figure>
    <p>Ein lernendes System braucht ein <strong>Modell</strong>, in dem es seinen Erfahrungsschatz speichert, und eine Idee, wie es dieses Modell mit neuen Beispielen verbessert. Zwei besonders einfache Modelle sind der <strong>Entscheidungsbaum</strong> und die <strong>lineare Regression</strong>. Dieses Unterkapitel zeigt den Entscheidungsbaum, das nächste die lineare Regression.</p>
    <!-- MD:START -->
Ein **Entscheidungsbaum** ordnet etwas mit einer Reihe von Fragen ein. Jede Frage hat die Antworten «ja» und «nein». Jede Antwort führt entweder zur nächsten Frage oder zu einem Ergebnis. Die Fragen heissen **Knoten**, die Ergebnisse am Ende heissen **Blätter**. Um etwas einzuordnen, beginnt man oben bei der ersten Frage und folgt den Antworten, bis man bei einem Blatt ankommt.
<!-- MD:END -->
    <figure class="concept-figure">
      <img src="grafiken/entscheidungsbaum_tiere.svg" alt="Entscheidungsbaum für fünf Tiere: Kann es fliegen? Ja: Adler. Nein: Lebt es im Wasser? Ja: Hat es Kiemen? Ja: Fisch, nein: Frosch. Nein: Bellt es? Ja: Hund, nein: Katze." loading="lazy"/>
      <figcaption>Ein Entscheidungsbaum für fünf Tiere: Hund, Katze, Fisch, Adler und Frosch.</figcaption>
    </figure>
    <p><strong>Beispiel:</strong> Der Baum oben unterscheidet mit vier Fragen fünf Tiere. Ein Hund kann nicht fliegen, lebt nicht im Wasser und bellt; er landet also beim Blatt «Hund». Ein Entscheidungsbaum ist nur so gut wie seine Fragen: Jede Frage muss für jedes Tier eindeutig zu beantworten sein.</p>
    <p><strong>Als lernendes System:</strong> Der Baum selbst ist der Erfahrungsschatz. Er kennt nur die Tiere, die beim Bau vorkamen. Ein unbekanntes Tier ordnet er trotzdem einem bekannten Blatt zu, falsch, aber ohne Warnung. Aus einem solchen Fehler kann das System lernen, indem es den Baum um eine neue Frage und ein neues Blatt erweitert. Echte Lernverfahren bauen den Baum automatisch aus einer Tabelle mit vielen Beispielen auf.</p>
  </div>
</details>
