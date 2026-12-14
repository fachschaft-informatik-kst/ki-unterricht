<span class="section-label">Eigenes Bildprojekt · Arbeitsplatz</span>
<h1>Unser Projekt: Versuch und Journal</h1>
<div class="subnav" aria-label="Projektbereiche">
  <a class="btn" href="#projekt">Fahrplan</a><a class="btn" href="#projekt-fotostudio">Fotostudio</a><a class="btn" href="#projekt-werkbank">Versuch</a><a class="btn" href="#projekt-reflexionen">Reflexionen</a><a class="btn" href="#bewertung">Bewertung &amp; Abgabe</a><a class="btn primary" href="#sicherung">Sichern</a>
</div>
<p class="small">Ein gemeinsamer Stand auf einem Gerät. Für Gerätewechsel Notizen und Projekt herunterladen und später unter «Notizen &amp; Projekt» wiederherstellen.</p>
<div class="grid two">
  <label class="field"><span>Namen des Tandems</span><textarea data-journal="names" maxlength="20000" placeholder="Vorname Nachname · Vorname Nachname" rows="2"></textarea></label>
  <label class="field"><span>Klasse und Projekttitel</span><textarea data-journal="class" maxlength="20000" placeholder="4… · Unser Projekt" rows="2"></textarea></label>
</div>
<div id="projekt-werkbank">
  <!-- MD:START -->
## 1 · Fotos und Versuch
<!-- MD:END -->
  <p>Die Bilder bereiten Sie vorher in <a href="#projekt-fotostudio">Etappe 2 im Fotostudio</a> auf. Hier führen Sie den A/B-Vergleich im Projekt-Notebook durch. <strong>Wichtig:</strong> Modellwahl vor Testeinsicht begründen; nach dem Abschlusstest nichts mehr optimieren.</p>
  <div class="ki-notebook-block" data-notebook="content/ki_projekt/ki_tandemprojekt.ipynb" data-title="Unser Versuch">
    <!-- MD:START -->
### Jupyter-Notebook · Unser Versuch
<!-- MD:END -->
    <!-- MD:START -->
Die Python-Zellen hier öffnen, bearbeiten und mit Shift + Enter ausführen.
<!-- MD:END -->
    <button type="button" class="ki-notebook-launch" id="start-project">Notebook hier öffnen</button>
  </div>
  <p class="small">Zuerst mit Übungsdaten arbeiten. Danach eigene Fotostudio-JSON auswählen und die folgenden Zellen schrittweise ausführen. Den Abschlusstest erst nach Ihrer begründeten Auswahl freigeben.</p>
  <dialog class="lab-panel" hidden id="project-lab">
    <div class="lab-head">
      <b id="project-lab-title">Unser Versuch</b><a class="btn compact" href="#journal">Zur Reflexion ↑</a><span id="project-lab-status" role="status">Startet …</span><button type="button" class="lab-fullscreen-toggle" data-fullscreen="project-frame" aria-label="Notebook vergrössern" aria-pressed="false" title="Notebook vergrössern"></button>
    </div>
    <details>
      <summary>Die vier Schritte im Versuch</summary>
      <ol>
        <li>Daten: Für eigene Bilder MODUS auf EIGENE_DATEN stellen, Klassennamen anpassen und Fotostudio-JSON auswählen.</li>
        <li>Vergleichen: Zellen der Reihe nach mit Shift + Enter ausführen. A und B erhalten gleich viele Bilder.</li>
        <li>Entscheiden: Variante anhand der Validierung wählen. Im Journal begründen und die Begründung auch bei BEGRUENDUNG im Code eintragen.</li>
        <li>Prüfen: Erst dann TEST_FREIGEBEN auf True setzen. Test ausführen und Fehler im Journal untersuchen.</li>
      </ol>
    </details>
    <p class="small">Beim Notebookwechsel werden die Ergebnisse gesichert und Python startet neu. Zum Weiterrechnen Daten erneut laden; gespeicherte Ausgaben bleiben sichtbar.</p>
    <div class="lab-frame-shell">
      <iframe allow="fullscreen" id="project-frame" title="Projektversuch – Python-Notebook"></iframe>
      <div class="lab-loading" id="project-lab-loading" role="status" aria-live="polite" aria-atomic="true" hidden>
        <span class="lab-loading-spinner" aria-hidden="true"></span>
        <p id="project-lab-loading-text">Notebook wird vorbereitet …</p>
        <button class="btn compact" id="project-lab-retry" type="button" hidden>Erneut versuchen</button>
      </div>
    </div>
  </dialog>
</div>
<div id="projekt-reflexionen">
  <!-- MD:START -->
## 2 · Ergebnisse im Journal festhalten
<!-- MD:END -->
  <p>Füllen Sie die fünf Reflexionen passend zu Ihren Projektetappen aus. Der Probelauf mit Leopard und Jaguar im Notebook «Unser Versuch» zeigt, wie sich Training und Validierung unterscheiden können. Übertragen Sie diese Art der Analyse auf die tatsächlichen Ergebnisse Ihrer eigenen zwei Klassen. Bei einem vereinbarten Referenz-Ersatz geben Sie die Datenquelle und die nicht geprüfte Exemplaridentität ausdrücklich an. Arbeiten Sie mit den vorbereiteten Notebook-Zellen: Sie müssen keinen Python-Code selbst schreiben. Belegen Sie Ihre Deutungen mit eigenen Zahlen, Bildern und Beobachtungen aus den Ausgaben; kurze, nachvollziehbare Antworten genügen. Halten Sie am Ende jeder Arbeitsphase Ihren nächsten Schritt fest. Das Journal ist Teil des <a href="#sicherung">Abgabepakets</a>; ein zusätzliches Lerntagebuch ist nicht nötig.</p>
  <details class="journal-step" open="">
    <summary>1 · Anwendung &amp; Vermutung<span class="completion" data-completion="0"></span></summary>
    <div class="detail-body">
      <label class="field"><span>Was soll Ihr Modell unterscheiden – und für wen ist das nützlich?</span><textarea data-journal="purpose" maxlength="20000" placeholder="Zwei Klassen (Ihre Labels), Zuordnungsregel und ein Grenzfall …" rows="4"></textarea></label>
      <label class="field"><span>Was vermuten Sie: Hilft mehr Bildvielfalt? Warum? Notieren Sie auch kurz Ihren Etappenplan (wer macht was, bis wann, mit Reserve).</span><textarea data-journal="hypothesis" maxlength="20000" placeholder="Wir vermuten …, weil …" rows="4"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>2 · Datenplan &amp; Quellen<span class="completion" data-completion="1"></span></summary>
    <div class="detail-body">
      <label class="field"><span>Welche Exemplare oder Personen gehören zu T1, T2, V1, P1 und P2?</span><textarea data-journal="groups" maxlength="20000" placeholder="Pro Gruppe: anderes Exemplar jeder Klasse · je 8 Fotos" rows="4"></textarea></label>
      <label class="field"><span>Woher stammen die Bilder? Unter welchen Bedingungen wurden sie aufgenommen?</span><textarea data-journal="sources" maxlength="20000" placeholder="Quellen, Einverständnis bei Personen, Licht, Hintergrund …" rows="4"></textarea></label>
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Daten kritisch beurteilen</strong><span style="display:block;margin-top:6px"><b>1.</b> Nennen Sie ein konkretes Datenproblem Ihrer Sammlung und ein Foto oder Exemplar, an dem es erkennbar ist.</span><span style="display:block;margin-top:6px"><b>2.</b> Welche unbeabsichtigte Eigenschaft (z. B. Hintergrund, Licht oder Farbe) könnte das Netz statt der gewünschten Unterscheidung nutzen? Begründen Sie eine mögliche Folge.</span></span><textarea data-journal="data_limits" maxlength="20000" placeholder="Beobachtung an …; mögliche Abkürzung des Netzes …; mögliche Folge …" rows="5"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>3 · Vergleich &amp; Auswahl – vor dem Test<span class="completion" data-completion="2"></span></summary>
    <div class="detail-body">
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Analyse des Lernprozesses und A/B-Vergleichs</strong><span style="display:block;margin-top:6px"><b>1.</b> Parametererkundung: Welche einzelne Einstellung haben Sie bei Leopard/Jaguar verändert? Vergleichen Sie Lernfehler, Training und V1 mit konkreten Werten. Welche Neuronenzahl, Lernrate und welchen Startwert wählen Sie für Ihren eigenen Versuch und warum? </span><span style="display:block;margin-top:6px"><b>2.</b> Ein Bild durch das Netz: Nennen Sie Variante, V1-Bildnummer, Label, zwei konkrete Merkmalswerte oder Aktivierungen (mit Nummer) und die beiden Klassenwerte. Erklären Sie, was diese Zahlen darstellen und welcher Teil des Modells gelernt hat. Eine einzelne Merkmalsnummer muss keiner sichtbaren Eigenschaft entsprechen.</span><span style="display:block;margin-top:6px"><b>3.</b> Lernkurven: Lesen Sie bei A und B den Lernfehler zu Beginn und am Ende ab. Beschreiben Sie eine Auffälligkeit im Verlauf. Erklären Sie den Zusammenhang zwischen den veränderten Gewichten/Bias-Werten und dem Lernfehler.</span><span style="display:block;margin-top:6px"><b>4.</b> Training und Validierung: Vergleichen Sie A und B anhand der richtigen Vorhersagen auf V1 (von 16) und der Trainingswerte. Vergleichen Sie den Abstand zwischen Training und V1. Was könnte ein grosser Abstand bedeuten?</span><span style="display:block;margin-top:6px"><b>5.</b> Fairness und Erklärung: Nennen Sie die konstant gehaltenen Bedingungen und den gezielt veränderten Faktor. Vergleichen Sie eine konkrete V1-Vorhersage von A und B. Begründen Sie eine mögliche Erklärung und eine Alternative (z. B. Licht, Zufall oder Exemplar).</span><span class="small" style="display:block;margin-top:8px">Im eigenen Projekt enthält V1 nur ein Exemplar je Klasse; beim Wildtier-Referenzlauf ist die Exemplaridentität nicht geprüft. Ein Unterschied von höchstens zwei Bildern ist nach der Faustregel kein Beleg. Nutzen Sie die fertigen Notebook-Grafiken; keine eigenen Berechnungsprogramme nötig.</span></span><textarea data-journal="comparison" maxlength="20000" placeholder="1. Parametervergleich und Wahl …&#10;2. Bild und Zahlen …&#10;3. Lernkurven …&#10;4. Training und V1 …&#10;5. Fairness und Erklärung …" rows="12"></textarea></label>
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Modellwahl begründen – vor dem Test</strong><span style="display:block;margin-top:6px"><b>1.</b> Vergleichen Sie die V1-Werte für die Startwerte 11, 22 und 33. Bleibt die Reihenfolge gleich? Nennen Sie die Werte oder Bildzahlen. Warum muss die Bildauswahl dabei gleich bleiben? Welcher vorab gewählte Startwert gilt für den Test?</span><span style="display:block;margin-top:6px"><b>2.</b> Wählen Sie A oder B und begründen Sie die Entscheidung anhand Ihrer Belege. Bei Gleichstand oder kleinen Unterschieden nennen Sie ein anderes Entscheidungskriterium. Was bleibt trotz der Ergebnisse unsicher?</span></span><textarea data-journal="selection" maxlength="20000" placeholder="Startwert 11: A … / B …; 22: …; 33: …&#10;Unsere Wahl …, weil …; unsicher bleibt …" rows="6"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>4 · Abschlusstest &amp; Grenzen<span class="completion" data-completion="3"></span></summary>
    <div class="detail-body">
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Unabhängigen Abschlusstest einordnen</strong><span style="display:block;margin-top:6px"><b>1.</b> Nennen Sie das Ergebnis auf P1/P2 (richtig/gesamt und Prozent). Vergleichen Sie es mit dem V1-Wert der ausgewählten Variante. Ist die Leistung ähnlich oder anders?</span><span style="display:block;margin-top:6px"><b>2.</b> Erklären Sie, warum P1/P2 bis nach der Modellwahl unbenutzt bleiben mussten und warum jetzt nichts mehr angepasst werden darf.</span></span><textarea data-journal="test" maxlength="20000" placeholder="V1 …; P1/P2 …; Vergleich und mögliche Erklärung …; unabhängig, weil …" rows="5"></textarea></label>
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Drei konkrete Vorhersagen analysieren</strong><span style="display:block;margin-top:6px"><b>1.</b> Nennen Sie bei drei Testbildern die Bildnummer bzw. ID, das Label, die Vorhersage und den Modellwert, sofern angezeigt.</span><span style="display:block;margin-top:6px"><b>2.</b> Vergleichen Sie die Beispiele: Was könnte die Unterschiede erklären (beim Wildtierbeispiel etwa Fellzeichnung, Perspektive oder Hintergrund)? Ist ein hoher Modellwert auch bei einem Fehler möglich? Falls alle Vorhersagen richtig sind, untersuchen Sie beispielsweise das unsicherste Bild und benennen Sie eine nicht geprüfte Situation.</span><span style="display:block;margin-top:6px"><b>3.</b> Trennen Sie jeweils Beobachtung und mögliche Erklärung. Erfinden Sie keine Fehler.</span></span><textarea data-journal="examples" maxlength="20000" placeholder="Bild 1: …&#10;Bild 2: …&#10;Bild 3: …&#10;Vergleich: Beobachtung …; mögliche Erklärung …" rows="7"></textarea></label>
      <label class="field"><span>Wo könnte das Modell helfen? Wann sollten wir seiner Vorhersage nicht vertrauen? Welcher Teil hat Ihre zwei Klassen unterscheiden gelernt, und könnten Hintergrund oder Licht mitgeholfen haben?</span><textarea data-journal="limits" maxlength="20000" placeholder="Grenzen der Daten, des Versuchs und der Anwendung. Gelernt hat …; mitgeholfen haben könnte …" rows="4"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>5 · Fazit &amp; Zusammenarbeit<span class="completion" data-completion="4"></span></summary>
    <div class="detail-body">
      <label class="field"><span><strong style="display:block;margin-bottom:8px">Fazit und nächster Versuch</strong><span style="display:block;margin-top:6px"><b>1.</b> Beantworten Sie die Forschungsfrage anhand Ihrer V1- und Testergebnisse. Wird Ihre Vermutung gestützt? Was lässt sich damit noch nicht behaupten?</span><span style="display:block;margin-top:6px"><b>2.</b> Planen Sie einen konkreten Folgeversuch: Welche neue unabhängige Datengruppe oder Bedingung würden Sie untersuchen, was bliebe gleich und welches Ergebnis würde Ihre Erklärung stützen oder widerlegen?</span></span><textarea data-journal="conclusion" maxlength="20000" placeholder="Fazit mit Belegen …; Grenze …; nächster Versuch …; erwartetes Ergebnis …" rows="6"></textarea></label>
      <label class="field"><span>Wer hat welche Aufgaben übernommen, und wie haben Sie die Rollen gewechselt? Was haben Sie an Ihrem Etappenplan geändert?</span><textarea data-journal="contribution" maxlength="20000" placeholder="Bereiten Sie sich beide auf das jeweilige Einzelgespräch vor. Wer machte was, wann haben Sie gewechselt? …" rows="4"></textarea></label>
      <label class="field"><span>Welche Hilfen (auch KI) haben Sie wofür benutzt? Regel: KI nur als Sprachhilfe; Zahlen, Beobachtungen und Deutungen stammen von Ihnen.</span><textarea data-journal="ki_nutzung" maxlength="20000" placeholder="Hilfe … wofür … ; keine Zahlen oder Deutungen aus einer KI-Ausgabe übernommen." rows="3"></textarea></label>
    </div>
  </details>
</div>
