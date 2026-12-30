---
type: chapter
id: reproduktion
nummer: "2"
titel: "Daten & Ergebnisse prüfen"
kurz: "Trainingsgruppen, unabhängige Testbilder und Resultate untersuchen."
open: false
---

<p class="page-crumb"><a href="#fremdmodell">‹ Fahrplan</a><span>Etappe 2 · Tandem · ca. 20 Min. · unbenotet (K11)</span></p>

## Wie verlässlich sind die Datenaufteilung und die Ergebnisse des fremden Projekts?

<p class="section-intro">Arbeiten Sie im <strong>privaten Fenster</strong> mit dem separaten Notebook «Fremdmodell prüfen» und dem fremden <code>Versuchsprotokoll.json</code>. Sie müssen <strong>keinen neuen Modellvergleich planen</strong>. Ein Durchlauf genügt.</p>

<div class="ki-notebook-block" data-notebook="content/ki_projekt/ki_fremdmodell.ipynb" data-title="Fremdmodell prüfen">
  <h3>Jupyter-Notebook · Fremdmodell prüfen</h3>
  <p>Führen Sie die Abschnitte 1 und 2 aus: fremde Daten laden, ursprüngliche Variante mit den protokollierten Netzparametern wiederherstellen und die Ergebnisse vergleichen.</p>
  <button type="button" class="ki-notebook-launch" data-lab="ki_fremdmodell.ipynb">Notebook öffnen</button>
</div>

<div class="dl8-section-head"><h3>Ihr Auftrag in 4 Schritten</h3><span class="dl8-meta">Im Tandem</span></div>
<ol class="dl8-steps">
  <li>
    <div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">01</span><span class="dl8-step-time">5 Min.</span></div>
    <h4>Daten ansehen</h4>
    <div class="dl8-step-copy"><p>Notieren Sie die <strong>beiden Klassen</strong> des fremden Projekts. Prüfen Sie in seiner Fotostudio-JSON und im <a href="#journal">Journal</a> die Gruppen <strong>T1/T2 (Training), V1 (Validierung) und P1/P2 (Test)</strong>: je Klasse und Gruppe acht Fotos. Vergleichen Sie mindestens <strong>ein Trainings- und ein Testexemplar</strong>: Sind es wirklich verschiedene Gegenstände oder Personen? Ist ein Hintergrund, eine Beleuchtung oder Quelle auffällig? Schreiben Sie eine konkrete Beobachtung auf.</p></div>
  </li>
  <li>
    <div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">02</span><span class="dl8-step-time">5 Min.</span></div>
    <h4>Originalergebnisse verstehen</h4>
    <div class="dl8-step-copy"><p>Lesen Sie im Protokoll die <strong>A/B-Werte auf V1</strong>, die <strong>ursprüngliche Modellwahl</strong> und das <strong>Abschlusstestergebnis auf P1/P2</strong>. Wo liegt eine Differenz? Begründen Sie in einem Satz, warum P1/P2 nicht schon zum Trainieren benutzt werden durfte.</p></div>
  </li>
  <li>
    <div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">03</span><span class="dl8-step-time">7 Min.</span></div>
    <h4>Selbst ausprobieren</h4>
    <div class="dl8-step-copy"><p>Führen Sie im separaten Notebook die Abschnitte 1 und 2 aus. Laden Sie die fremde Fotostudio-JSON und das originale Versuchsprotokoll.json. Das Notebook prüft die Prüfsumme und übernimmt Klassenreihenfolge, Netzparameter, Bildauswahl und begründete Modellwahl automatisch. Vergleichen Sie einen V1-Wert und das Testergebnis mit dem Originalprotokoll. Nicht nachträglich optimieren.</p></div>
  </li>
  <li>
    <div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">04</span><span class="dl8-step-time">3 Min.</span></div>
    <h4>Beurteilen</h4>
    <div class="dl8-step-copy"><p>Schreiben Sie die wichtigste Beobachtung zur Datenqualität, die beiden Originalergebnisse, Ihren Vergleich und <strong>eine faire Rückfrage</strong> an das Tandem auf. Wenn Zahlen abweichen, nennen Sie die Abweichung; Sie müssen sie nicht schönrechnen.</p></div>
  </li>
</ol>

<div class="dl8-section-head"><h3>Gemeinsamer Prüfbericht in fünf Zeilen</h3><span class="dl8-meta">unbenotet (K11)</span></div>
<div class="table-wrap">
  <table>
    <thead>
      <tr>
        <th scope="col">Prüfpunkt</th>
        <th scope="col">Was notieren Sie?</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1 · T1/T2: Klassen und unabhängige Exemplare</td><td>die beiden Klassen und mindestens ein Trainingsexemplar</td></tr>
      <tr><td>2 · V1: getrennt, für die Auswahl verwendet</td><td>ob V1 ein anderes Exemplar zeigt als T1/T2</td></tr>
      <tr><td>3 · P1/P2: getrennt, erst nach der Auswahl getestet</td><td>mindestens ein Testexemplar; auffälliger Hintergrund oder auffällige Quelle; warum P1/P2 nicht ins Training gehören</td></tr>
      <tr><td>4 · A/B-Werte auf V1 und begründete Modellwahl</td><td>Originalwerte, Ihr Nachlauf und eine Abweichung, falls vorhanden</td></tr>
      <tr><td>5 · Originaltest auf P1/P2</td><td>Originalwert, Ihr Nachlauf und eine faire Rückfrage an das Tandem</td></tr>
    </tbody>
  </table>
</div>

<label class="field answer"><span>Gemeinsamer Prüfbericht (unbenotet): je Prüfpunkt 1–5 eine Zeile mit Beleg oder Beobachtung, dazu eine faire Rückfrage</span><textarea data-journal="reproduktion" data-optional="" maxlength="20000" rows="6" placeholder="1 T1/T2: Klassen …, Trainingsexemplar …&#10;2 V1: …&#10;3 P1/P2: Testexemplar …, Hintergrund/Quelle …; nicht ins Training, weil …&#10;4 A/B auf V1: Original …, unser Nachlauf …; Modellwahl …&#10;5 Originaltest: Original …, unser Nachlauf … / Unsere Rückfrage: …"></textarea></label>

<p class="small"><strong>Technischer Hinweis:</strong> Der Nachlauf prüft die <strong>Wiederholbarkeit</strong> (gleiche Daten, gleiche Netzparameter und gleicher Startwert), nicht, ob das Modell mit anderen Daten gleich abschneiden würde. Stimmen Ergebnisse nicht genau überein, dokumentieren Sie dies; auch unterschiedliche Bibliotheksversionen können eine Rolle spielen. Eine identische <code>daten_sha256</code>-Prüfsumme kann zusätzlich helfen. Falls das Notebook nicht startet, folgen Sie der <a href="#dl8-notfall">Notfallkarte</a> und kennzeichnen den fehlenden eigenen Versuch ausdrücklich.</p>

<nav class="page-next" aria-label="Weiter in Doppellektion 8">
  <a class="btn" href="#dl8-vorbereiten">‹ Dateien vorbereiten</a>
  <a class="btn primary" href="#fremdtest">Weiter: Eigene Bilder testen →</a>
</nav>
