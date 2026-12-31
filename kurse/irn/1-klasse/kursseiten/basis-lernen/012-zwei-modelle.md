<details class="kapitel" id="zwei-modelle" data-kurz="Entscheidungsbaum und lineare Regression: zwei einfache Modelle, in denen ein lernendes System seinen Erfahrungsschatz speichert.">
  <summary><span class="kapitel-nr">2.2</span>
    <h2 class="kapitel-titel">Zwei Modelle maschinellen Lernens</h2>
  </summary>
  <div class="kapitel-body">
    <figure class="kategorie-marker">
      <img src="grafiken/ki_einteilung_ml.png" alt="Kategorien der KI als ineinander liegende Kreise; ein roter Punkt markiert den Bereich Maschinelles Lernen." loading="lazy"/>
      <figcaption>Kategorie: Maschinelles Lernen</figcaption>
    </figure>
    <p>Ein lernendes System braucht ein <strong>Modell</strong>, in dem es seinen Erfahrungsschatz speichert, und eine Idee, wie es dieses Modell mit neuen Beispielen verbessert. Zwei besonders einfache Modelle sind der <strong>Entscheidungsbaum</strong> und die <strong>lineare Regression</strong>. Der Entscheidungsbaum ordnet ein, die lineare Regression sagt eine Zahl voraus.</p>
    <details class="kapitel unterkapitel" id="entscheidungsbaum" data-kurz="Ein Entscheidungsbaum ordnet mit Ja/Nein-Fragen ein; der Baum ist der Erfahrungsschatz.">
      <summary><span class="kapitel-nr">2.2.1</span>
        <h3 class="kapitel-titel">Entscheidungsbaum</h3>
      </summary>
      <div class="kapitel-body">
        <!-- MD:START -->
Ein **Entscheidungsbaum** ordnet etwas mit einer Reihe von Fragen ein. Jede Frage hat die Antworten «ja» und «nein». Jede Antwort führt entweder zur nächsten Frage oder zu einem Ergebnis. Die Fragen heissen **Knoten**, die Ergebnisse am Ende heissen **Blätter**. Um etwas einzuordnen, beginnt man oben bei der ersten Frage und folgt den Antworten, bis man bei einem Blatt ankommt.
<!-- MD:END -->
        <p><strong>Beispiel:</strong> Der Baum unten unterscheidet mit vier Fragen fünf Tiere.</p>
        <figure class="concept-figure">
          <img src="grafiken/entscheidungsbaum_tiere.svg" alt="Entscheidungsbaum für fünf Tiere: Kann es fliegen? Ja: Adler. Nein: Lebt es im Wasser? Ja: Hat es Kiemen? Ja: Fisch, nein: Frosch. Nein: Bellt es? Ja: Hund, nein: Katze." loading="lazy"/>
          <figcaption>Ein Entscheidungsbaum für fünf Tiere: Hund, Katze, Fisch, Adler und Frosch.</figcaption>
        </figure>
        <p><strong>Als lernendes System:</strong></p>
        <div class="table-scroll tabelle-kompakt">
          <table class="typen">
            <thead>
              <tr>
                <th>Erfahrungsschatz</th>
                <th>Lernschritt</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Der ganze Baum</td>
                <td>Ein Tier wird falsch eingeordnet: Der Baum bekommt eine neue Frage und ein neues Blatt.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Einsatzbereiche:</strong></p>
        <ul>
          <li><strong>Bank:</strong> Kreditvergabe</li>
          <li><strong>Medizin:</strong> Einschätzung des Krankheitsrisikos</li>
          <li><strong>Kundendienst:</strong> Weiterleitung von Anfragen</li>
        </ul>
      </div>
    </details>
    <details class="kapitel unterkapitel" id="lineare-regression" data-kurz="Eine Gerade passt zu Datenpunkten und sagt neue Werte voraus; Startwert und Steigung sind der Erfahrungsschatz.">
      <summary><span class="kapitel-nr">2.2.2</span>
        <h3 class="kapitel-titel">Lineare Regression</h3>
      </summary>
      <div class="kapitel-body">
        <!-- MD:START -->
Bei der **linearen Regression** sucht man eine **Gerade**, die möglichst gut zu gegebenen Datenpunkten passt. Mit dieser Geraden kann man dann für neue Eingaben einen Wert **vorhersagen**. Die Gerade wird durch zwei Zahlen festgelegt: den **Startwert**, bei dem sie beginnt, und die **Steigung**, also wie stark sie pro Schritt steigt oder fällt.
<!-- MD:END -->
        <p><strong>Beispiel:</strong> Die Tabelle zeigt, für welchen Preis ein bestimmtes Smartphone-Modell gebraucht verkauft wurde.</p>
        <div class="table-scroll-plain">
          <table class="truth-table">
            <tbody>
              <tr><th>Alter (Monate)</th><td><span class="tex">6</span></td><td><span class="tex">12</span></td><td><span class="tex">18</span></td><td><span class="tex">24</span></td><td><span class="tex">30</span></td><td><span class="tex">36</span></td><td><span class="tex">42</span></td><td><span class="tex">48</span></td></tr>
              <tr><th>Preis (CHF)</th><td><span class="tex">615</span></td><td><span class="tex">570</span></td><td><span class="tex">480</span></td><td><span class="tex">450</span></td><td><span class="tex">360</span></td><td><span class="tex">330</span></td><td><span class="tex">240</span></td><td><span class="tex">215</span></td></tr>
            </tbody>
          </table>
        </div>
        <figure class="concept-figure">
          <img src="grafiken/regression_smartphone.svg" alt="Acht Verkäufe eines gebrauchten Smartphones als Punkte: Je älter das Gerät, desto tiefer der Preis. Eine fallende Gerade mit Startwert 675 Franken passt gut zu allen Punkten." loading="lazy"/>
          <figcaption>Verkaufspreise eines gebrauchten Smartphone-Modells und eine passende Gerade.</figcaption>
        </figure>
        <p>Die Punkte liegen fast auf einer Geraden:</p>
        <div class="formula-box"><span class="tex tex-block">\text{Preis} \approx 675 - 10 \cdot \text{Alter}</span></div>
        <p>In Worten: Ein neues Smartphone kostet etwa <span class="tex">675</span> CHF, und pro Monat verliert es <span class="tex">10</span> CHF an Wert. Für ein Gerät, das <span class="tex">20</span> Monate alt ist, sagt die Gerade <span class="tex">675 - 10 \cdot 20 = 475</span> CHF voraus. Die Vorhersage ist nur im Bereich der Trainingsdaten verlässlich: Verlängert man die Gerade weit über <span class="tex">48</span> Monate hinaus, sagt sie irgendwann sogar einen negativen Preis voraus.</p>
        <p><strong>Als lernendes System:</strong></p>
        <div class="table-scroll tabelle-kompakt">
          <table class="typen">
            <thead>
              <tr>
                <th>Erfahrungsschatz</th>
                <th>Lernschritt</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Startwert und Steigung der Geraden</td>
                <td>Ein neuer Verkauf mit Alter und Preis kommt dazu. Die Gerade wird um einen kleinen Teil des <strong>Fehlers</strong> (echter Preis minus Vorhersage) verschoben und gekippt.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p><strong>Einsatzbereiche:</strong></p>
        <ul>
          <li><strong>Immobilien:</strong> Wohnungspreis aus der Fläche</li>
          <li><strong>Energie:</strong> Stromverbrauch aus der Aussentemperatur</li>
          <li><strong>Verkauf:</strong> Glacé-Verkäufe aus der Tagestemperatur</li>
        </ul>
      </div>
    </details>
  </div>
</details>
