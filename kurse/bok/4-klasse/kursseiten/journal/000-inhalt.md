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
        <li>Entscheiden: Variante anhand der Validierung wählen. Die Wahl und ihre Begründung einmal bei BEGRUENDUNG im Notebook eintragen. Im Journal die Belastbarkeit diskutieren.</li>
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
  <p>Bearbeiten Sie die fünf Reflexionen passend zu Ihren Projektetappen. <strong>Das Notebook dokumentiert Einstellungen, Messwerte, Bilder und Ihre begründete Modellwahl automatisch.</strong> Im Journal erklären Sie, was die Ergebnisse bedeuten, und begründen Ihre Überlegungen. Verweisen Sie gezielt auf Bildnummern, Kurven und aussagekräftige Zahlen; schreiben Sie keine vollständigen Tabellen ab. Beobachtung und mögliche Erklärung klar trennen; kurze, begründete Antworten sind wichtiger als lange Texte. Bei einem vereinbarten Referenz-Ersatz nennen Sie die Quelle und die nicht geprüfte Exemplaridentität. Das Journal gehört zum Abgabepaket; kein zusätzliches Lerntagebuch nötig.</p>
  <details class="journal-step" open="">
    <summary>1 · Anwendung &amp; Vermutung<span class="completion" data-completion="0"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Formulieren Sie die Anwendung mit zwei Klassen.</span><textarea data-journal="purpose" maxlength="20000" placeholder="Anwendung …" rows="2"></textarea></label>
      <label class="field"><span>b) Erklären Sie ihren Nutzen anhand eines konkreten Grenzfalls.</span><textarea data-journal="purpose_use" maxlength="20000" placeholder="Grenzfall …; Nutzen …" rows="3"></textarea></label>
      <label class="field"><span>c) Begründen Sie Ihre prüfbare Vermutung zum Einfluss von Bildvielfalt.</span><textarea data-journal="hypothesis" maxlength="20000" placeholder="Vermutung …, weil …" rows="3"></textarea></label>
      <label class="field"><span>d) Skizzieren Sie kurz Etappen, Zuständigkeiten und Zeitreserve.</span><textarea data-journal="hypothesis_plan" maxlength="20000" placeholder="Plan …" rows="3"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>2 · Datenplan &amp; Quellen<span class="completion" data-completion="1"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Welche unabhängigen Exemplare stehen hinter den fünf Gruppen, und wie wurden sie ausgewählt?</span><textarea data-journal="groups" maxlength="20000" placeholder="Exemplare T1/T2/V1/P1/P2 …; Herkunft …" rows="4"></textarea></label>
      <label class="field"><span>b) Begründen Sie die Trennung und nennen Sie relevante Aufnahmebedingungen sowie gegebenenfalls Einverständnisse. Bildzahlen und technische Gruppenlisten nicht abschreiben.</span><textarea data-journal="groups_separation" maxlength="20000" placeholder="Trennung und Bedingungen …" rows="3"></textarea></label>
      <label class="field"><span>c) Dokumentieren Sie die Quellen Ihrer Bilder und gegebenenfalls Lizenznachweise. Bei ausschliesslich eigenen Fotos genügt «Eigene Fotos».</span><textarea data-journal="sources" maxlength="20000" placeholder="Quellen …" rows="3"></textarea></label>
      <label class="field"><span>d) Zeigen Sie an einem konkreten Foto oder Exemplar eine mögliche Verzerrung.</span><textarea data-journal="data_limits" maxlength="20000" placeholder="Bild/Exemplar …; Beobachtung …" rows="3"></textarea></label>
      <label class="field"><span>e) Welche Abkürzung könnte das Modell lernen?</span><textarea data-journal="data_limits_shortcut" maxlength="20000" placeholder="Mögliche Abkürzung …" rows="2"></textarea></label>
      <label class="field"><span>f) Welche Folge erwarten Sie auf neuen Bildern?</span><textarea data-journal="data_limits_effect" maxlength="20000" placeholder="Mögliche Folge …" rows="2"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>3 · Lernen &amp; Vergleich – vor dem Test<span class="completion" data-completion="2"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Vergleichen Sie die Parametererkundung mit dem Ausgangsmodell: Was verändert sich am Lernverlauf und an V1, und warum wählen Sie Ihre Einstellungen?</span><textarea data-journal="comparison" maxlength="20000" placeholder="Parameteränderung und Deutung …" rows="4"></textarea></label>
      <label class="field"><span>b) Deuten Sie den Abstand zwischen Training und V1 bei A und B.</span><textarea data-journal="comparison_gap" maxlength="20000" placeholder="A/B-Lernverlauf und Übertragbarkeit …" rows="3"></textarea></label>
      <label class="field"><span>c) Verknüpfen Sie an einem ausgewählten V1-Bild eine konkrete Aktivierung oder einen Klassenwert mit der Vorhersage: Was bleibt fest, was lernt? Wählen Sie aussagekräftige Belege.</span><textarea data-journal="comparison_activation" maxlength="20000" placeholder="V1-Bild Nr. …; Erklärung …" rows="4"></textarea></label>
      <label class="field"><span>d) Bleibt der Vorteil einer Variante über die drei Startwerte bestehen?</span><textarea data-journal="selection" maxlength="20000" placeholder="Stabilität …" rows="2"></textarea></label>
      <label class="field"><span>e) Warum sind gleiche Trainingsbilder und Netzparameter wichtig?</span><textarea data-journal="selection_fairness" maxlength="20000" placeholder="Fairer Vergleich …" rows="2"></textarea></label>
      <label class="field"><span>f) Diskutieren Sie eine alternative Erklärung für den Unterschied. Die Modellwahl und ihre Begründung erfassen Sie nur im Notebook.</span><textarea data-journal="selection_alternative" maxlength="20000" placeholder="Alternative Erklärung …" rows="3"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>4 · Abschlusstest &amp; Grenzen<span class="completion" data-completion="3"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Interpretieren Sie den Unterschied zwischen V1 und P1/P2 sowie die getrennten P1- und P2-Werte. Woran könnte ein Unterschied liegen, und warum lässt er sich nicht eindeutig erklären?</span><textarea data-journal="test" maxlength="20000" placeholder="Vergleich …; Deutung …" rows="4"></textarea></label>
      <label class="field"><span>b) Was sagt das über die Übertragbarkeit aus?</span><textarea data-journal="test_transfer" maxlength="20000" placeholder="Übertragbarkeit …" rows="2"></textarea></label>
      <label class="field"><span>c) Warum muss der Abschlusstest unabhängig bleiben?</span><textarea data-journal="test_independence" maxlength="20000" placeholder="Unabhängigkeit …" rows="2"></textarea></label>
      <label class="field"><span>d) Untersuchen Sie zwei unterschiedliche Testbilder anhand ihrer Nummern und Modellwerte. Vergleichen Sie die Vorhersagen.</span><textarea data-journal="examples" maxlength="20000" placeholder="Bild Nr. … und …; Vergleich …" rows="3"></textarea></label>
      <label class="field"><span>e) Trennen Sie sichtbare Beobachtungen von möglichen Ursachen.</span><textarea data-journal="examples_causes" maxlength="20000" placeholder="Beobachtung …; mögliche Ursache …" rows="3"></textarea></label>
      <label class="field"><span>f) Warum ist ein hoher Modellwert keine Garantie? Bei fehlerfreiem Test: unsichere oder unterschiedliche richtige Beispiele und eine nicht geprüfte Situation.</span><textarea data-journal="examples_confidence" maxlength="20000" placeholder="Keine Garantie, weil …" rows="3"></textarea></label>
      <label class="field"><span>g) Nennen Sie eine konkrete Situation, in der Ihr Modell an Grenzen stossen könnte, und begründen Sie dies.</span><textarea data-journal="limits" maxlength="20000" placeholder="Situation …, weil …" rows="3"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>5 · Fazit &amp; Zusammenarbeit<span class="completion" data-completion="4"></span></summary>
    <div class="detail-body">
      <label class="field"><span>a) Beantworten Sie Ihre Forschungsfrage mit Bezug auf V1 und Test. Welche Schlussfolgerung ist gerechtfertigt, welche nicht?</span><textarea data-journal="conclusion" maxlength="20000" placeholder="Fazit …; Grenze …" rows="3"></textarea></label>
      <label class="field"><span>b) Planen Sie einen Folgeversuch mit unabhängigen Daten: Was ändern Sie, was bleibt gleich?</span><textarea data-journal="conclusion_followup" maxlength="20000" placeholder="Folgeversuch …" rows="3"></textarea></label>
      <label class="field"><span>c) Welches Ergebnis würde Ihre Erklärung stützen oder widerlegen?</span><textarea data-journal="conclusion_criterion" maxlength="20000" placeholder="Erwartetes Ergebnis …" rows="2"></textarea></label>
      <label class="field"><span>d) Wer hat welche Aufgaben übernommen?</span><textarea data-journal="contribution" maxlength="20000" placeholder="Aufgaben/Rollen …" rows="2"></textarea></label>
      <label class="field"><span>e) Was mussten Sie im Plan ändern, und wie haben Sie die Rollen gewechselt?</span><textarea data-journal="contribution_changes" maxlength="20000" placeholder="Anpassung …" rows="2"></textarea></label>
      <label class="field"><span>Welche Hilfen (auch KI) haben Sie wofür benutzt? Falls keine: «Keine». Zahlen und Deutungen stammen von Ihnen.</span><textarea data-journal="ki_nutzung" maxlength="20000" placeholder="Hilfe …; wofür …" rows="3"></textarea></label>
    </div>
  </details>
</div>
