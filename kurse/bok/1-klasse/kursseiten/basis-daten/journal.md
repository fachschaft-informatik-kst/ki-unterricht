<span class="section-label">Eigenes Bildprojekt · Arbeitsplatz</span>
<h1>Unser Projekt: Versuch und Journal</h1>
<div class="subnav" aria-label="Projektbereiche">
  <a class="btn" href="#basis-daten">Fahrplan</a><a class="btn" href="#projekt-fotostudio">Fotostudio</a><a class="btn" href="#projekt-werkbank">Versuch</a><a class="btn" href="#projekt-reflexionen">Reflexionen</a><a class="btn" href="#basis-bewertung">Bewertung &amp; Abgabe</a><a class="btn primary" href="#basis-sicherung">Sichern</a>
</div>
<p class="small">Ein gemeinsamer Stand auf einem Gerät. Für Gerätewechsel Notizen und Projekt herunterladen und später unter «Notizen &amp; Projekt» wiederherstellen.</p>
<div class="grid two">
  <label class="field"><span>Namen des Tandems</span><textarea data-basis-answer="basis-journal-namen" maxlength="200" placeholder="Vorname Nachname · Vorname Nachname" rows="2"></textarea></label>
  <label class="field"><span>Klasse und Projekttitel</span><textarea data-basis-answer="basis-journal-klasse" maxlength="100" placeholder="1… · Unser Projekt" rows="2"></textarea></label>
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
    <button type="button" class="ki-notebook-launch" id="start-project" data-lab="ki_tandemprojekt.ipynb">Notebook hier öffnen</button>
  </div>
  <p class="small">Eigene Fotostudio-JSON auswählen und die Zellen der Reihe nach ausführen. Den Abschlusstest erst nach Ihrer begründeten Auswahl freigeben. Die direkt im Notebook geladene JSON wird beim ZIP-Export mitgesichert; zusätzliche Dateien nur bei Bedarf unter <a href="#basis-sicherung">Notizen &amp; Projekt</a> ergänzen.</p>
  
</div>
<div id="projekt-reflexionen">
  <!-- MD:START -->
## 2 · Ergebnisse im Journal festhalten
<!-- MD:END -->
  <p>Bearbeiten Sie die fünf Reflexionen passend zu Ihren Projektetappen. <strong>Das Notebook dokumentiert Einstellungen, Messwerte, Bilder und Ihre begründete Modellwahl automatisch.</strong> Im Journal erklären Sie, was die Ergebnisse bedeuten, und begründen Ihre Überlegungen. Verweisen Sie gezielt auf Bildnummern, Kurven und aussagekräftige Zahlen; schreiben Sie keine vollständigen Tabellen ab. Kurze, nachvollziehbare Antworten genügen. Bei einem vereinbarten Referenz-Ersatz nennen Sie die Quelle und die nicht geprüfte Exemplaridentität. Das Journal gehört zum Abgabepaket; kein zusätzliches Lerntagebuch nötig.</p>
  <details class="journal-step" open="">
    <summary>1 · Anwendung &amp; Vermutung<span class="completion" data-completion="0"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Was soll Ihr Modell unterscheiden?</span><textarea data-basis-answer="purpose" maxlength="20000" placeholder="Unsere Anwendung …" rows="2"></textarea></label>
      <label class="field"><span>b) Wofür wäre das nützlich?</span><textarea data-basis-answer="purpose_use" maxlength="20000" placeholder="Ein Beispiel …" rows="2"></textarea></label>
      <label class="field"><span>c) Welche Variante erwarten Sie als besser?</span><textarea data-basis-answer="hypothesis" maxlength="20000" placeholder="Wir vermuten …" rows="2"></textarea></label>
      <label class="field"><span>d) Warum könnte Bildvielfalt helfen?</span><textarea data-basis-answer="hypothesis_reason" maxlength="20000" placeholder="Weil …" rows="2"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>2 · Datenplan &amp; Quellen<span class="completion" data-completion="1"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Welche unterschiedlichen Exemplare stehen hinter T1, T2, V1, P1 und P2?</span><textarea data-basis-answer="groups" maxlength="20000" placeholder="Exemplare …" rows="2"></textarea></label>
      <label class="field"><span>b) Woher stammen die Fotos? Die Bildzahlen stehen bereits im Notebook.</span><textarea data-basis-answer="groups_source" maxlength="20000" placeholder="Herkunft …" rows="2"></textarea></label>
      <label class="field"><span>c) Nennen Sie ein konkretes Bildproblem.</span><textarea data-basis-answer="data_limits" maxlength="20000" placeholder="Beobachtung …" rows="2"></textarea></label>
      <label class="field"><span>d) Was könnte das Netz dadurch fälschlicherweise lernen?</span><textarea data-basis-answer="data_limits_effect" maxlength="20000" placeholder="Mögliche Folge …" rows="2"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>3 · Lernen &amp; Vergleich – vor dem Test<span class="completion" data-completion="2"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Warum ist der Vergleich von A und B fair? Was wird verändert und was bleibt gleich?</span><textarea data-basis-answer="comparison" maxlength="20000" placeholder="Der Vergleich ist fair, weil …" rows="3"></textarea></label>
      <label class="field"><span>b) Was fällt im Lernverlauf und im Vergleich von Training und V1 auf? Nutzen Sie die Ausgaben als Belege.</span><textarea data-basis-answer="comparison_observation" maxlength="20000" placeholder="Auffällig ist …; das könnte bedeuten …" rows="3"></textarea></label>
      <label class="field"><span>c) Was macht das Ergebnis des Vergleichs unsicher? Ihre Wahl zwischen A und B begründen Sie nur im Notebook.</span><textarea data-basis-answer="selection" maxlength="20000" placeholder="Unsicher bleibt …, weil …" rows="3"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>4 · Abschlusstest &amp; Grenzen<span class="completion" data-completion="3"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Vergleichen Sie V1 mit dem Abschlusstest. Was fällt auch bei P1 und P2 auf?</span><textarea data-basis-answer="test" maxlength="20000" placeholder="Im Vergleich zu V1 …" rows="2"></textarea></label>
      <label class="field"><span>b) Warum darf jetzt nicht mehr trainiert werden?</span><textarea data-basis-answer="test_independence" maxlength="20000" placeholder="Unabhängig, weil …" rows="2"></textarea></label>
      <label class="field"><span>c) Wählen Sie ein konkretes Testbild (Bildnummer) und erklären Sie die Vorhersage.</span><textarea data-basis-answer="examples" maxlength="20000" placeholder="Bild Nr. …; Beobachtung …" rows="2"></textarea></label>
      <label class="field"><span>d) Welche mögliche Ursache gibt es für einen Fehler oder eine Unsicherheit? Wenn alles richtig ist, nennen Sie eine nicht geprüfte Situation.</span><textarea data-basis-answer="examples_cause" maxlength="20000" placeholder="Mögliche Erklärung …" rows="2"></textarea></label>
      
    </div>
  </details>
  <details class="journal-step">
    <summary>5 · Fazit &amp; Zusammenarbeit<span class="completion" data-completion="4"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Was können Sie aus Ihrem Versuch über Bildvielfalt schliessen?</span><textarea data-basis-answer="conclusion" maxlength="20000" placeholder="Unsere Vermutung …" rows="2"></textarea></label>
      <label class="field"><span>b) Was können Sie noch nicht schliessen?</span><textarea data-basis-answer="conclusion_open" maxlength="20000" placeholder="Die Grenze …" rows="2"></textarea></label>
      <label class="field"><span>c) Welche konkrete Änderung würden Sie als Nächstes untersuchen, und warum?</span><textarea data-basis-answer="contribution" maxlength="20000" placeholder="Nächster Versuch …, weil …" rows="2"></textarea></label>
      <label class="field"><span>d) Wer hat welche Aufgaben übernommen?</span><textarea data-basis-answer="contribution_tasks" maxlength="20000" placeholder="Aufgaben im Tandem …" rows="2"></textarea></label>
      <label class="field"><span>Welche Hilfen (auch KI) haben Sie wofür genutzt? Falls keine: «Keine». Zahlen, Beobachtungen und Deutungen stammen von Ihnen.</span><textarea data-basis-answer="ki_nutzung" maxlength="20000" placeholder="Hilfe …; wofür …" rows="3"></textarea></label>
    </div>
  </details>
</div>
