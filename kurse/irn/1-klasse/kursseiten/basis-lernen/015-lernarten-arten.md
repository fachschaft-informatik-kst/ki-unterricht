<details class="kapitel" id="drei-lernarten" data-kurz="Lernende Systeme lernen überwacht, unüberwacht oder verstärkend; entscheidend ist das Lernsignal.">
  <summary><span class="kapitel-nr">2.3</span>
    <h2 class="kapitel-titel">Die drei Lernarten</h2>
  </summary>
  <div class="kapitel-body">
    <p>Ein <strong>lernendes System</strong> baut seinen Erfahrungsschatz aus Beispielen auf. Je nachdem, welche Information es dabei erhält, unterscheidet man drei <strong>Lernarten</strong>: <strong>überwachtes</strong>, <strong>unüberwachtes</strong> und <strong>verstärkendes Lernen</strong>. Entscheidend ist das <strong>Lernsignal</strong>, also woraus das System lernt: aus Beispielen mit richtiger Antwort, nur aus den Daten selbst oder aus Rückmeldungen auf seine Handlungen.</p>
    <figure class="concept-figure lernart-figure">
      <p class="eva-label"><strong>Überwachtes Lernen</strong><span>Lernsignal: Labels (richtige Antworten)</span></p>
      <div class="lernart-scroll"><img class="lernart-img lernart-img-ue-einfach" src="grafiken/lernart_ueberwacht_einfach.svg" alt="Ablauf des überwachten Lernens: Training mit Trainingsdaten, Test mit Testdaten, Anwendung auf neue Daten." loading="lazy"/></div>
    </figure>
    <p>Das System lernt aus Beispielen mit der richtigen Antwort, dem <strong>Label</strong>, zum Beispiel E-Mails mit «Spam» oder «kein Spam». Im <strong>Training</strong> sucht es Regeln, mit denen es diese Beispiele richtig zuordnet. Im <strong>Test</strong> wird mit Beispielen, die es beim Training nicht gesehen hat, geprüft, wie gut es ist. Danach wird es auf <strong>neue Daten angewendet</strong>. <em>Beispiele:</em> Spamfilter, Bilderkennung.</p>
    <details class="lernart-detail">
      <summary>Überwachtes Lernen: Schwierigkeiten</summary>
      <div class="lernart-detail-body">
        <figure class="concept-figure lernart-figure">
          <div class="lernart-scroll"><img class="lernart-img lernart-img-detail lernart-img-ue-detail" src="grafiken/lernart_ueberwacht_detail.svg" alt="Ablauf des überwachten Lernens: Daten sammeln, Daten labeln, Daten aufteilen in Training und Test, Training mit Trainingsdaten, Test mit Testdaten, Anwendung auf neue Daten. Rückpfeile vom Test: Verfahren ändern, Aufteilung ändern, Datenbasis ändern. Sprechblasen: 1 Bias: Daten alt, fehlerhaft, nicht repräsentativ; 2 Datenbeschaffung legal?; 3 Labels falsch oder aufwendig?; 4 Verfahren wählen und anpassen; 5 Qualitätsermittlung; 6 Unbekannte Fälle?; 7 Fehlfunktion, Diskriminierung wegen Bias?; 8 Ergebnisse nachvollziehbar?" loading="lazy"/></div>
        </figure>
        <div class="table-scroll">
          <table class="typen lernart-probleme">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Erklärung</th>
                <th>Beispiel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>1. Bias in den Daten<br/><small>Daten sammeln</small></th>
                <td>Sind die Daten alt, fehlerhaft oder nicht repräsentativ, übernimmt das System diese Verzerrung. Es lernt die Welt so, wie sie in den Daten aussieht, nicht wie sie wirklich ist.</td>
                <td>Eine Gesichtserkennung wurde vor allem mit Fotos hellhäutiger Menschen trainiert und erkennt dunkelhäutige Menschen schlechter.</td>
              </tr>
              <tr>
                <th>2. Datenbeschaffung legal?<br/><small>Daten sammeln</small></th>
                <td>Für viele Daten gelten Urheberrecht und Datenschutz. Nicht alles, was im Internet steht, darf zum Trainieren verwendet werden.</td>
                <td>Fotos aus sozialen Netzwerken werden ohne Einwilligung der abgebildeten Personen gesammelt.</td>
              </tr>
              <tr>
                <th>3. Falsche oder aufwendige Labels<br/><small>Daten labeln</small></th>
                <td>Jedes Beispiel muss von Menschen mit der richtigen Antwort versehen werden. Das kostet viel Zeit, und falsche Labels lernt das System mit: Es kann nie besser sein als seine Labels.</td>
                <td>Tausende Röntgenbilder müssen von Fachärztinnen und Fachärzten beschriftet werden; ein falsch beschriftetes Bild verwirrt das Training.</td>
              </tr>
              <tr>
                <th>4. Verfahren wählen und anpassen<br/><small>Training</small></th>
                <td>Es gibt viele Lernverfahren, zum Beispiel Entscheidungsbaum, Gerade oder neuronales Netz. Oft passen mehrere Regeln zu denselben Trainingsdaten. Lernt das System zu viele Spezialfälle auswendig, spricht man von <strong>Overfitting</strong>: Es passt perfekt zu den Trainingsdaten, aber schlecht zu neuen Daten.</td>
                <td>Aus acht Spielkarten errät das System die Regel «rote Karten», gemeint war aber «Karten über 7».</td>
              </tr>
              <tr>
                <th>5. Qualitätsermittlung<br/><small>Test</small></th>
                <td>Mit Testdaten, die beim Training nicht vorkamen, wird gemessen, wie oft das System richtig liegt. Man muss festlegen, wann es gut genug ist und welche Fehler besonders schlimm sind.</td>
                <td>Ein Spamfilter liegt bei 95 von 100 Testmails richtig. Ist er gut genug, wenn eine wichtige Mail im Spam landet?</td>
              </tr>
              <tr>
                <th>6. Unbekannte Fälle<br/><small>Anwendung</small></th>
                <td>Das System kennt nur, was in den Trainingsdaten vorkam. Unbekanntes ordnet es trotzdem ein, oft falsch, aber ohne Warnung.</td>
                <td>Ein Entscheidungsbaum für fünf Tiere ordnet einen Pinguin als Frosch ein. Eine Preisvorhersage für Smartphones liefert für ein sehr altes Gerät einen negativen Preis.</td>
              </tr>
              <tr>
                <th>7. Fehlfunktion und Diskriminierung<br/><small>Anwendung</small></th>
                <td>Steckt ein Bias in den Daten, trifft das System im Einsatz systematisch falsche oder unfaire Entscheidungen, oft ohne dass es jemand merkt.</td>
                <td>Ein Programm, das Bewerbungen mit früheren Einstellungsentscheiden gelernt hat, bevorzugt Männer, weil früher vor allem Männer eingestellt wurden.</td>
              </tr>
              <tr>
                <th>8. Ergebnisse nachvollziehbar?<br/><small>Anwendung</small></th>
                <td>Viele lernende Systeme können nicht erklären, warum sie so entschieden haben. Betroffene können eine Entscheidung dann kaum überprüfen oder anfechten.</td>
                <td>Ein Kreditantrag wird automatisch abgelehnt, und niemand kann sagen, welches Merkmal den Ausschlag gab.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>
    <figure class="concept-figure lernart-figure">
      <p class="eva-label"><strong>Unüberwachtes Lernen</strong><span>Lernsignal: Ähnlichkeit in den Daten</span></p>
      <div class="lernart-scroll"><img class="lernart-img lernart-img-un-einfach" src="grafiken/lernart_unueberwacht_einfach.svg" alt="Ablauf des unüberwachten Lernens: Daten sammeln, Training (Kategorien finden und Daten zuordnen), Anwendung (neue Daten zuordnen)." loading="lazy"/></div>
    </figure>
    <p>Das System erhält Daten <strong>ohne Labels</strong>. Im <strong>Training</strong> findet es selbstständig <strong>Kategorien</strong>, indem es nach Ähnlichkeiten und Mustern sucht, und ordnet die Daten diesen Kategorien zu. In der <strong>Anwendung</strong> ordnet es neue Daten den gefundenen Kategorien zu. <em>Beispiele:</em> Kundinnen und Kunden eines Streamingdienstes nach ähnlichem Verhalten gruppieren, auffällige Buchungen in einem Unternehmen erkennen.</p>
    <details class="lernart-detail">
      <summary>Unüberwachtes Lernen: Schwierigkeiten</summary>
      <div class="lernart-detail-body">
        <figure class="concept-figure lernart-figure">
          <div class="lernart-scroll"><img class="lernart-img lernart-img-detail" src="grafiken/lernart_unueberwacht_detail.svg" alt="Ablauf des unüberwachten Lernens mit Sprechblasen zu typischen Problemen: 1 Welche Merkmale zählen? und 4 Datenschutz bei Personendaten? beim Daten sammeln; 2 Wie viele Gruppen?, 3 Ausreisser? und 5 Keine richtige Lösung: Gruppen nicht überprüfbar beim Training; 6 Was bedeuten die Gruppen? bei der Anwendung." loading="lazy"/></div>
        </figure>
        <div class="table-scroll">
          <table class="typen lernart-probleme">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Erklärung</th>
                <th>Beispiel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>1. Welche Merkmale zählen?</th>
                <td>Bevor gruppiert wird, müssen Menschen festlegen, welche Eigenschaften der Daten verglichen werden. Andere Merkmale führen zu ganz anderen Gruppen.</td>
                <td>Spielkarten lassen sich nach Farbe, nach Zahlenwert oder nach Bild- und Zahlenkarten gruppieren.</td>
              </tr>
              <tr>
                <th>2. Wie viele Gruppen?</th>
                <td>Bei vielen Verfahren muss die Anzahl Gruppen vorher festgelegt werden. Das Ergebnis hängt stark davon ab.</td>
                <td>Zwölf Karten in drei Gruppen ergibt eine Einteilung nach Wert, in zwei Gruppen vielleicht rot und schwarz.</td>
              </tr>
              <tr>
                <th>3. Ausreisser?</th>
                <td>Einzelne Daten passen zu keiner Gruppe. Man muss entscheiden, ob sie ein Messfehler sind, eine eigene Gruppe bilden oder gerade das Interessante sind.</td>
                <td>Eine einzelne, ungewöhnlich hohe Buchung in einem Unternehmen kann ein Tippfehler oder ein Betrug sein.</td>
              </tr>
              <tr>
                <th>4. Datenschutz bei Personendaten?</th>
                <td>Oft werden Daten über Menschen gruppiert. Dafür braucht es eine Erlaubnis, und schon die Einteilung in Gruppen kann Menschen in Schubladen stecken.</td>
                <td>Ein Onlineshop teilt Kundinnen und Kunden anhand ihres Klickverhaltens in Gruppen ein und zeigt ihnen unterschiedliche Preise.</td>
              </tr>
              <tr>
                <th>5. Keine richtige Lösung</th>
                <td>Ohne Labels gibt es keine richtige Antwort, mit der man das Ergebnis vergleichen könnte. Ob eine Gruppierung nützlich ist, hängt vom Zweck ab.</td>
                <td>Beim Jassen ist die Einteilung nach Farbe sinnvoll, beim Pokern eher die nach Wert. Beide sind gleich «richtig».</td>
              </tr>
              <tr>
                <th>6. Was bedeuten die Gruppen?</th>
                <td>Das System findet Gruppen, weiss aber nicht, was sie bedeuten. Menschen müssen sie deuten und benennen, und dabei kann man sich auch täuschen.</td>
                <td>Eine Fotos-App gruppiert Bilder nach Gesichtern; erst eine Person gibt der Gruppe den Namen «Oma».</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>
    <figure class="concept-figure lernart-figure">
      <p class="eva-label"><strong>Verstärkendes Lernen</strong><span>Lernsignal: Rückmeldung (Belohnung oder Bestrafung)</span></p>
      <div class="lernart-scroll"><img class="lernart-img lernart-img-ve" src="grafiken/lernart_verstaerkend.png" alt="Kreislauf des verstärkenden Lernens: Zustand erfassen, beste Aktion durchführen, Folgezustand bewerten, Güte der Aktion anpassen, dann wieder Zustand erfassen." loading="lazy"/></div>
    </figure>
    <p>Das System lernt durch <strong>Handeln</strong> in einem Kreislauf: Es <strong>erfasst den Zustand</strong>, zum Beispiel die Spielsituation, und <strong>führt die Aktion durch</strong>, die es für die beste hält. Den <strong>Folgezustand bewertet</strong> es mit einer Belohnung oder Bestrafung und <strong>passt</strong> damit <strong>die Güte der Aktion an</strong>. Nach vielen Durchgängen entsteht so eine gute <strong>Strategie</strong>. <em>Beispiele:</em> Strategiespiele wie NIM, ein Roboter, der durch Ausprobieren laufen lernt.</p>
    <details class="lernart-detail">
      <summary>Verstärkendes Lernen: Schwierigkeiten</summary>
      <div class="lernart-detail-body">
        <figure class="concept-figure lernart-figure">
          <div class="lernart-scroll"><img class="lernart-img lernart-img-detail" src="grafiken/lernart_verstaerkend_detail.svg" alt="Kreislauf des verstärkenden Lernens mit Sprechblasen zu typischen Problemen: 1 Ausprobieren oder Bewährtes nutzen? und 2 Ausprobieren in der echten Welt riskant? bei beste Aktion durchführen; 3 Belohnung kommt erst spät und 4 Misst die Belohnung das eigentliche Ziel? bei Folgezustand bewerten; 5 Sehr viele Durchgänge nötig bei Güte der Aktion anpassen." loading="lazy"/></div>
        </figure>
        <div class="table-scroll">
          <table class="typen lernart-probleme">
            <thead>
              <tr>
                <th>Problem</th>
                <th>Erklärung</th>
                <th>Beispiel</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>1. Ausprobieren oder Bewährtes nutzen?</th>
                <td>Wer immer die bisher beste Aktion wählt, findet vielleicht nie eine noch bessere. Wer zu lange ausprobiert, verschenkt Punkte. Das System muss beides abwägen.</td>
                <td>Im Kartenspiel bringt eine Karte zuverlässig 2 Punkte. Lohnt es sich, eine unbekannte Karte zu probieren, die vielleicht 5 Punkte bringt?</td>
              </tr>
              <tr>
                <th>2. Ausprobieren in der echten Welt riskant?</th>
                <td>Verstärkendes Lernen braucht viele Fehlversuche. In der echten Welt können Fehler teuer oder gefährlich sein; darum wird oft zuerst in einer Simulation trainiert.</td>
                <td>Ein selbstfahrendes Auto darf nicht durch Unfälle lernen, wie man bremst.</td>
              </tr>
              <tr>
                <th>3. Belohnung kommt erst spät</th>
                <td>Kommt die Rückmeldung erst nach vielen Aktionen, ist unklar, welche Aktion gut oder schlecht war. Das Lernen wird dadurch deutlich schwieriger.</td>
                <td>Beim Schach gibt es die Belohnung erst am Ende der Partie: Welcher der vielen Züge hat den Sieg gebracht?</td>
              </tr>
              <tr>
                <th>4. Misst die Belohnung das eigentliche Ziel?</th>
                <td>Das System lernt, die Belohnung möglichst gross zu machen, nicht das, was Menschen eigentlich wollen. Findet es eine Lücke in der Belohnung, nutzt es sie aus. Man spricht von <strong>Reward Hacking</strong>.</td>
                <td>Ein Saugroboter erhält für jedes aufgesaugte Stück Schmutz einen Punkt. Er lernt, seinen Behälter auszukippen und den Schmutz erneut aufzusaugen.</td>
              </tr>
              <tr>
                <th>5. Sehr viele Durchgänge nötig</th>
                <td>Die Rückmeldung sagt nur, wie gut eine Aktion war, nicht warum. Darum braucht das System sehr viele Durchgänge, bis eine gute Strategie entsteht.</td>
                <td>Ein Programm, das ein Videospiel lernt, spielt es Millionen Mal, bevor es besser ist als ein Mensch.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </details>
    <div class="table-scroll">
      <table class="typen">
        <thead>
          <tr>
            <th>Lernart</th>
            <th>Woraus lernt das System?</th>
            <th>Beispiel</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Überwacht</th>
            <td>Aus Beispielen mit richtiger Antwort (Labels).</td>
            <td>Spamfilter, Bilderkennung</td>
          </tr>
          <tr>
            <th>Unüberwacht</th>
            <td>Aus Ähnlichkeiten in Daten ohne Labels.</td>
            <td>Kundengruppen, auffällige Buchungen</td>
          </tr>
          <tr>
            <th>Verstärkend</th>
            <td>Aus Belohnung oder Bestrafung nach eigenen Handlungen.</td>
            <td>Strategiespiele, laufender Roboter</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="small muted">Grafiken: Ausschnitte aus der <a href="https://inf-schule.de/ki/menueansicht" target="_blank" rel="noopener noreferrer">KI-Landkarte von inf-schule.de</a> (CC BY-SA 4.0), teilweise vereinfacht oder ergänzt.</p>
  </div>
</details>
