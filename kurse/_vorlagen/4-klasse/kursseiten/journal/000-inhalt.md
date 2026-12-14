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
      <label class="field"><span>Formulieren Sie die Anwendung mit zwei Klassen und erklären Sie ihren Nutzen anhand eines konkreten Grenzfalls.</span><textarea data-journal="purpose" maxlength="20000" placeholder="Anwendung …; Grenzfall …; Nutzen …" rows="3"></textarea></label>
      <label class="field"><span>Begründen Sie Ihre prüfbare Vermutung zum Einfluss von Bildvielfalt. Skizzieren Sie kurz Etappen, Zuständigkeiten und Zeitreserve.</span><textarea data-journal="hypothesis" maxlength="20000" placeholder="Vermutung …, weil …; Plan …" rows="4"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>2 · Datenplan &amp; Quellen<span class="completion" data-completion="1"></span></summary>
    <div class="detail-body">
      <label class="field"><span>Welche unabhängigen Exemplare stehen hinter den fünf Gruppen, wie wurden sie ausgewählt und woher stammen die Fotos? Begründen Sie die Trennung. Nennen Sie relevante Aufnahmebedingungen und gegebenenfalls Einverständnisse. Bildzahlen und technische Gruppenlisten nicht abschreiben.</span><textarea data-journal="groups" maxlength="20000" placeholder="Exemplare T1/T2/V1/P1/P2 …; Herkunft …; Trennung und Bedingungen …" rows="5"></textarea></label>
      <details class="journal-extra"><summary>Zusätzliche Quellenangaben (freiwillig)</summary><label class="field"><span>Weitere Quellenangaben oder ältere Einträge (freiwillig; Herkunft bereits unter Datenplan dokumentieren).</span><textarea data-journal="sources" maxlength="20000" placeholder="Ergänzung …" rows="3" data-optional=""></textarea></label></details>
      <label class="field"><span>Zeigen Sie an einem konkreten Foto oder Exemplar eine mögliche Verzerrung. Welche Abkürzung könnte das Modell lernen? Welche Folge erwarten Sie auf neuen Bildern?</span><textarea data-journal="data_limits" maxlength="20000" placeholder="Bild/Exemplar …; Beobachtung …; mögliche Folge …" rows="4"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>3 · Lernen &amp; Vergleich – vor dem Test<span class="completion" data-completion="2"></span></summary>
    <div class="detail-body">
      <label class="field"><span><strong style="display:block;margin-bottom:6px">Lernen erklären statt Zahlen abschreiben</strong> Vergleichen Sie die Parametererkundung mit dem Ausgangsmodell: Was verändert sich am Lernverlauf und an V1, und warum wählen Sie Ihre Einstellungen? Deuten Sie anschliessend den Abstand zwischen Training und V1 bei A und B. Verknüpfen Sie an einem ausgewählten V1-Bild eine konkrete Aktivierung oder einen Klassenwert mit der Vorhersage: Was bleibt fest, was lernt? Wählen Sie aussagekräftige Belege aus den Ausgaben.</span><textarea data-journal="comparison" maxlength="20000" placeholder="Parameteränderung und Deutung …&#10;A/B-Lernverlauf und Übertragbarkeit …&#10;V1-Bild Nr. …; Erklärung …" rows="8"></textarea></label>
      <label class="field"><span><strong style="display:block;margin-bottom:6px">Belastbarkeit der Modellwahl</strong> Bleibt der Vorteil einer Variante über die drei Startwerte bestehen? Erklären Sie, warum gleiche Trainingsbilder und Netzparameter wichtig sind. Diskutieren Sie eine alternative Erklärung für den Unterschied. Die eigentliche Wahl A/B und ihre Begründung erfassen Sie nur im Notebook.</span><textarea data-journal="selection" maxlength="20000" placeholder="Stabilität …; fairer Vergleich …; alternative Erklärung …" rows="5"></textarea></label>
    </div>
  </details>
  <details class="journal-step">
    <summary>4 · Abschlusstest &amp; Grenzen<span class="completion" data-completion="3"></span></summary>
    <div class="detail-body">
      <label class="field"><span>Interpretieren Sie den Unterschied zwischen V1 und P1/P2. Was sagt das über die Übertragbarkeit aus, und warum muss der Abschlusstest unabhängig bleiben? Verwenden Sie gezielt einen aussagekräftigen Vergleich.</span><textarea data-journal="test" maxlength="20000" placeholder="Vergleich …; Deutung …; Unabhängigkeit …" rows="4"></textarea></label>
      <label class="field"><span>Untersuchen Sie zwei unterschiedliche Testbilder anhand ihrer Nummern und Modellwerte. Vergleichen Sie die Vorhersagen; trennen Sie sichtbare Beobachtungen von möglichen Ursachen. Erklären Sie, warum ein hoher Modellwert keine Garantie ist. Bei fehlerfreiem Test: unsichere oder unterschiedliche richtige Beispiele und eine nicht geprüfte Situation.</span><textarea data-journal="examples" maxlength="20000" placeholder="Bild Nr. … und …&#10;Vergleich und mögliche Erklärung …" rows="5"></textarea></label>
      <details class="journal-extra"><summary>Weitere Grenzen (freiwillig)</summary><label class="field"><span>Weitere Anwendungsgrenzen oder ältere Einträge (freiwillig; die zentrale Grenze gehört ins Fazit).</span><textarea data-journal="limits" maxlength="20000" placeholder="Ergänzung …" rows="3" data-optional=""></textarea></label></details>
    </div>
  </details>
  <details class="journal-step">
    <summary>5 · Fazit &amp; Zusammenarbeit<span class="completion" data-completion="4"></span></summary>
    <div class="detail-body">
      <label class="field"><span>Beantworten Sie Ihre Forschungsfrage mit Bezug auf V1 und Test. Welche Schlussfolgerung ist gerechtfertigt, welche nicht? Planen Sie einen konkreten Folgeversuch mit unabhängigen Daten: Was ändern Sie, was bleibt gleich, und welches Ergebnis würde Ihre Erklärung stützen oder widerlegen?</span><textarea data-journal="conclusion" maxlength="20000" placeholder="Fazit …; Grenze …&#10;Folgeversuch …; erwartetes Ergebnis …" rows="5"></textarea></label>
      <label class="field"><span>Wer hat welche Aufgaben übernommen? Was mussten Sie im Plan ändern, und wie haben Sie die Rollen gewechselt?</span><textarea data-journal="contribution" maxlength="20000" placeholder="Aufgaben/Rollen …; Anpassung …" rows="3"></textarea></label>
      <details class="journal-extra"><summary>Verwendete Hilfen (freiwillig)</summary><label class="field"><span>Welche Hilfen (auch KI) haben Sie wofür benutzt? Nur falls verwendet; Zahlen und Deutungen stammen von Ihnen.</span><textarea data-journal="ki_nutzung" maxlength="20000" placeholder="Hilfe …; wofür …" rows="3" data-optional=""></textarea></label></details>
    </div>
  </details>
</div>
