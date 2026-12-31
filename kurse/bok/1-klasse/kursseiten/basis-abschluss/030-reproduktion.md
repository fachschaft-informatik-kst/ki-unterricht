---
type: chapter
id: reproduktion
nummer: "2"
titel: "Daten & Ergebnisse prüfen"
kurz: "Trainingsgruppen, unabhängige Testbilder und Resultate untersuchen."
open: false
---

<p class="page-crumb"><a href="#basis-abschluss">‹ Fahrplan</a><span>Etappe 2 · Tandem · ca. 25 Min. · unbenotet</span></p>

## Wie verlässlich sind die Datenaufteilung und die Ergebnisse des fremden Projekts?

<p class="section-intro">Arbeiten Sie im <strong>privaten Fenster</strong> mit dem separaten Notebook «Fremdmodell prüfen» und dem fremden <code>Versuchsprotokoll.json</code>. Sie müssen <strong>keinen neuen Modellvergleich planen</strong>. Ein Durchlauf genügt.</p>

<div class="ki-notebook-block" data-notebook="content/ki_projekt/ki_fremdmodell.ipynb" data-title="Fremdmodell prüfen">
  <h3>Jupyter-Notebook · Fremdmodell prüfen</h3>
  <p>Führen Sie die Abschnitte 1 und 2 aus: fremde Daten laden, ursprüngliche Variante mit den protokollierten Netzparametern wiederherstellen und die Ergebnisse vergleichen.</p>
  <button type="button" class="ki-notebook-launch" data-lab="ki_fremdmodell.ipynb">Notebook öffnen</button>
</div>

<div class="dl8-section-head"><h3>Ihr Auftrag in 3 Schritten</h3><span class="dl8-meta">Im Tandem · ca. 25 Min.</span></div>
<ol class="dl8-steps">
  <li><div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">01</span><span class="dl8-step-time">5 Min.</span></div><h4>Daten ansehen</h4><div class="dl8-step-copy"><p>Lesen Sie im Journal die beiden Klassen und den Datenplan. Prüfen Sie in der fremden JSON mindestens ein Trainings- und ein Testexemplar: Sind T1/T2, V1 und P1/P2 wirklich getrennt?</p></div></li>
  <li><div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">02</span><span class="dl8-step-time">5 Min.</span></div><h4>Originalergebnisse lesen</h4><div class="dl8-step-copy"><p>Notieren Sie aus dem Journal oder Versuchsprotokoll die A/B-Werte auf V1, die gewählte Variante und die Trefferquote auf P1/P2.</p></div></li>
  <li><div class="dl8-step-top"><span class="dl8-step-num" aria-hidden="true">03</span><span class="dl8-step-time">15 Min.</span></div><h4>Modell für den Versuch wiederherstellen</h4><div class="dl8-step-copy"><p>Führen Sie im separaten Notebook die Abschnitte 1 und 2 aus. Laden Sie die fremde Fotostudio-JSON und das originale <code>Versuchsprotokoll.json</code> hoch. Das Notebook übernimmt Klassenreihenfolge, Netzparameter, Bildauswahl und begründete Modellwahl automatisch. Keine neue Auswahl und keine Optimierung.</p></div></li>
</ol>
<label class="field answer"><span>Welche Klassen und Exemplare wurden verwendet? Sind die Datengruppen getrennt? Welche Variante wurde gewählt und wie gut war der ursprüngliche Test?</span><textarea data-basis-answer="reproduktion" maxlength="20000" rows="4" placeholder="Klassen …; Trainings-/Testexemplar …; A/B auf V1 …; Wahl …; P1/P2 …"></textarea></label>
<p class="small">Wenn das Notebook nicht startet, folgen Sie der <a href="#dl8-notfall">Notfallkarte</a>. Fehlende Ergebnisse ausdrücklich kennzeichnen.</p>

<nav class="page-next" aria-label="Weiter in Doppellektion 6">
  <a class="btn" href="#dl8-vorbereiten">‹ Dateien vorbereiten</a>
  <a class="btn primary" href="#fremdtest">Weiter: Eigene Bilder testen →</a>
</nav>
