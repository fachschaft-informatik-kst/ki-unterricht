<details class="kapitel" id="projekt-regeln" data-kurz="Training, Validierung und Test unterscheiden: der Lernpfad zur fairen Datenaufteilung.">
  <summary><span class="kapitel-nr">0</span>
    <h2 class="kapitel-titel">Datenregeln lernen</h2>
  </summary>
  <div class="kapitel-body detail-body" id="daten">
    <p class="page-crumb"><a href="#basis-daten">‹ Fahrplan</a><span>Start · Richtwert DL 4</span></p>
    <!-- MD:START -->
## Daten fair aufteilen.
<!-- MD:END -->
    <p class="section-intro">Drei Datenrollen · Datenlecks erkennen · fünf Gruppen planen.</p>
    <div class="data-learning-path">
    <div class="card data-path-intro">
      <!-- MD:START -->
### Daten fair aufteilen · ca. 30 Minuten

**Das lernen Sie hier:** Sie können die drei Datenrollen unterscheiden, ein Datenleck erkennen und Ihre eigenen Fotos so auf fünf Gruppen verteilen, dass das Ergebnis aussagekräftig bleibt.

<!-- MD:END -->
      <ol class="data-path-route" aria-label="Arbeitsweg">
        <li><b>1</b><span>Erklärungen lesen</span></li>
        <li><b>2</b><span>Fälle selbst lösen</span></li>
        <li><b>3</b><span>Lösungen vergleichen</span></li>
        <li><b>4</b><span>Notebook ausprobieren</span></li>
        <li><b>5</b><span>Eigene Gruppen planen</span></li>
      </ol>
      <!-- MD:START -->
Die Lehrperson bespricht das Ziffernmodell, die drei Datenrollen und das Apfelbeispiel mit Ihnen. Lösen Sie danach den Selbstcheck zu zweit und überprüfen Sie die Regeln im Notebook. Bei Fehlern: Erklärung nochmals lesen und die Lösung verbessern.
<!-- MD:END -->
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### Einstieg · Was erkennt das Ziffernmodell?

Ein Ziffernmodell soll handgeschriebene Ziffern von 0 bis 9 erkennen. Es erhält jeweils ein kleines Graustufenbild mit 8 × 8 Bildpunkten (64 Helligkeitswerte) als Eingabe. Seine Ausgabe ist eine vorhergesagte Ziffer.

Beim Training erhält das neuronale Netz viele solcher Bilder zusammen mit der richtigen Ziffer (dem Label). Wie beim Neuron passt es seine Gewichte an, wenn seine Vorhersage nicht zur richtigen Lösung passt. Danach kann es auch für neue Bilder eine Ziffer vorhersagen.
<!-- MD:END -->
      <div class="lesson-steps" aria-label="Drei Beispielbilder und Vorhersagen">
        <article>
          <figure style="margin:0;text-align:center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="88" height="88" role="img" aria-label="Handgeschriebene Ziffer 3, 8 mal 8 Bildpunkte" shape-rendering="crispEdges"><rect width="8" height="8" fill="#ffffff"/><rect x="2" y="0" width="1" height="1" fill="#9f9f9f"/><rect x="3" y="0" width="1" height="1" fill="#303030"/><rect x="4" y="0" width="1" height="1" fill="#000000"/><rect x="5" y="0" width="1" height="1" fill="#606060"/><rect x="1" y="1" width="1" height="1" fill="#bfbfbf"/><rect x="2" y="1" width="1" height="1" fill="#303030"/><rect x="3" y="1" width="1" height="1" fill="#afafaf"/><rect x="4" y="1" width="1" height="1" fill="#bfbfbf"/><rect x="5" y="1" width="1" height="1" fill="#000000"/><rect x="3" y="2" width="1" height="1" fill="#efefef"/><rect x="4" y="2" width="1" height="1" fill="#606060"/><rect x="5" y="2" width="1" height="1" fill="#808080"/><rect x="3" y="3" width="1" height="1" fill="#404040"/><rect x="4" y="3" width="1" height="1" fill="#000000"/><rect x="5" y="3" width="1" height="1" fill="#cfcfcf"/><rect x="3" y="4" width="1" height="1" fill="#cfcfcf"/><rect x="4" y="4" width="1" height="1" fill="#8f8f8f"/><rect x="5" y="4" width="1" height="1" fill="#101010"/><rect x="6" y="4" width="1" height="1" fill="#efefef"/><rect x="5" y="5" width="1" height="1" fill="#707070"/><rect x="6" y="5" width="1" height="1" fill="#808080"/><rect x="2" y="6" width="1" height="1" fill="#808080"/><rect x="3" y="6" width="1" height="1" fill="#9f9f9f"/><rect x="4" y="6" width="1" height="1" fill="#cfcfcf"/><rect x="5" y="6" width="1" height="1" fill="#505050"/><rect x="6" y="6" width="1" height="1" fill="#8f8f8f"/><rect x="2" y="7" width="1" height="1" fill="#bfbfbf"/><rect x="3" y="7" width="1" height="1" fill="#202020"/><rect x="4" y="7" width="1" height="1" fill="#000000"/><rect x="5" y="7" width="1" height="1" fill="#505050"/><rect x="6" y="7" width="1" height="1" fill="#efefef"/></svg>
            <figcaption><strong>Vorhersage: 3</strong><br>Richtige Ziffer (Label): 3<br>✓ Richtig</figcaption>
          </figure>
        </article>
        <article>
          <figure style="margin:0;text-align:center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="88" height="88" role="img" aria-label="Handgeschriebene Ziffer 7, 8 mal 8 Bildpunkte" shape-rendering="crispEdges"><rect width="8" height="8" fill="#ffffff"/><rect x="2" y="0" width="1" height="1" fill="#707070"/><rect x="3" y="0" width="1" height="1" fill="#303030"/><rect x="4" y="0" width="1" height="1" fill="#000000"/><rect x="5" y="0" width="1" height="1" fill="#000000"/><rect x="6" y="0" width="1" height="1" fill="#bfbfbf"/><rect x="1" y="1" width="1" height="1" fill="#dfdfdf"/><rect x="2" y="1" width="1" height="1" fill="#404040"/><rect x="3" y="1" width="1" height="1" fill="#afafaf"/><rect x="4" y="1" width="1" height="1" fill="#bfbfbf"/><rect x="5" y="1" width="1" height="1" fill="#202020"/><rect x="6" y="1" width="1" height="1" fill="#bfbfbf"/><rect x="4" y="2" width="1" height="1" fill="#afafaf"/><rect x="5" y="2" width="1" height="1" fill="#303030"/><rect x="3" y="3" width="1" height="1" fill="#cfcfcf"/><rect x="4" y="3" width="1" height="1" fill="#303030"/><rect x="5" y="3" width="1" height="1" fill="#404040"/><rect x="6" y="3" width="1" height="1" fill="#afafaf"/><rect x="3" y="4" width="1" height="1" fill="#303030"/><rect x="4" y="4" width="1" height="1" fill="#202020"/><rect x="5" y="4" width="1" height="1" fill="#404040"/><rect x="6" y="4" width="1" height="1" fill="#808080"/><rect x="3" y="5" width="1" height="1" fill="#303030"/><rect x="4" y="5" width="1" height="1" fill="#9f9f9f"/><rect x="2" y="6" width="1" height="1" fill="#bfbfbf"/><rect x="3" y="6" width="1" height="1" fill="#202020"/><rect x="4" y="6" width="1" height="1" fill="#efefef"/><rect x="2" y="7" width="1" height="1" fill="#202020"/><rect x="3" y="7" width="1" height="1" fill="#8f8f8f"/></svg>
            <figcaption><strong>Vorhersage: 7</strong><br>Richtige Ziffer (Label): 7<br>✓ Richtig</figcaption>
          </figure>
        </article>
        <article>
          <figure style="margin:0;text-align:center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="88" height="88" role="img" aria-label="Handgeschriebene Ziffer 8, 8 mal 8 Bildpunkte" shape-rendering="crispEdges"><rect width="8" height="8" fill="#ffffff"/><rect x="2" y="0" width="1" height="1" fill="#bfbfbf"/><rect x="3" y="0" width="1" height="1" fill="#505050"/><rect x="4" y="0" width="1" height="1" fill="#202020"/><rect x="5" y="0" width="1" height="1" fill="#bfbfbf"/><rect x="1" y="1" width="1" height="1" fill="#afafaf"/><rect x="2" y="1" width="1" height="1" fill="#303030"/><rect x="3" y="1" width="1" height="1" fill="#bfbfbf"/><rect x="4" y="1" width="1" height="1" fill="#707070"/><rect x="5" y="1" width="1" height="1" fill="#8f8f8f"/><rect x="1" y="2" width="1" height="1" fill="#8f8f8f"/><rect x="2" y="2" width="1" height="1" fill="#606060"/><rect x="3" y="2" width="1" height="1" fill="#606060"/><rect x="4" y="2" width="1" height="1" fill="#303030"/><rect x="5" y="2" width="1" height="1" fill="#dfdfdf"/><rect x="1" y="3" width="1" height="1" fill="#efefef"/><rect x="2" y="3" width="1" height="1" fill="#707070"/><rect x="3" y="3" width="1" height="1" fill="#000000"/><rect x="4" y="3" width="1" height="1" fill="#101010"/><rect x="5" y="3" width="1" height="1" fill="#dfdfdf"/><rect x="2" y="4" width="1" height="1" fill="#808080"/><rect x="3" y="4" width="1" height="1" fill="#8f8f8f"/><rect x="4" y="4" width="1" height="1" fill="#707070"/><rect x="5" y="4" width="1" height="1" fill="#404040"/><rect x="2" y="5" width="1" height="1" fill="#404040"/><rect x="4" y="5" width="1" height="1" fill="#efefef"/><rect x="5" y="5" width="1" height="1" fill="#202020"/><rect x="6" y="5" width="1" height="1" fill="#afafaf"/><rect x="2" y="6" width="1" height="1" fill="#505050"/><rect x="3" y="6" width="1" height="1" fill="#9f9f9f"/><rect x="5" y="6" width="1" height="1" fill="#8f8f8f"/><rect x="6" y="6" width="1" height="1" fill="#808080"/><rect x="2" y="7" width="1" height="1" fill="#dfdfdf"/><rect x="3" y="7" width="1" height="1" fill="#101010"/><rect x="4" y="7" width="1" height="1" fill="#000000"/><rect x="5" y="7" width="1" height="1" fill="#101010"/><rect x="6" y="7" width="1" height="1" fill="#bfbfbf"/></svg>
            <figcaption><strong>Vorhersage: 3</strong><br>Richtige Ziffer (Label): 8<br>✗ Falsch</figcaption>
          </figure>
        </article>
      </div>
      <!-- MD:START -->
Die richtige Ziffer kennen wir und können sie mit der Vorhersage vergleichen. In diesen drei Beispielen aus einem Modelllauf sind zwei Vorhersagen richtig und eine falsch. Die Trefferquote gibt an, welcher Anteil der Bilder richtig erkannt wird.

**Überlegen Sie:** Wenn das Netz alle Bilder wiedererkennt, mit denen es gelernt hat, erkennt es dann auch neue Handschriften zuverlässig? Um das herauszufinden, brauchen wir getrennte Daten zum Lernen, Auswählen und Prüfen. Genau das untersuchen Sie im folgenden Ziffernversuch, bevor Sie die Regeln auf Ihre eigenen Fotos übertragen.
<!-- MD:END -->
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### 1 · Verstehen: Datenrollen und fünf Gruppen

Jede der fünf Gruppen enthält pro Klasse ein anderes Exemplar mit acht Fotos. Die Übersicht steht auf der Seite [«Daten &amp; Fotos»](#projekt-3).
<!-- MD:END -->
      <div class="data-path-groups" aria-label="Fünf unabhängige Gruppen: zwei für Training, eine für Validierung, zwei für Test">
        <div class="data-role-training"><strong>Training</strong><div><span>T1</span><span>T2</span></div><small>Gewichte lernen</small></div>
        <div class="data-role-validation"><strong>Validierung</strong><div><span>V1</span></div><small>Variante auswählen</small></div>
        <div class="data-role-test"><strong>Test (Prüfung)</strong><div><span>P1</span><span>P2</span></div><small>Unabhängig prüfen</small></div>
      </div>
      <!-- MD:START -->

**Überwachtes Lernen braucht Labels:** Ihr Bildmodell lernt überwacht, wie das Neuron in Doppellektion 2. Jedes Foto trägt als **Label** seine Klasse (zum Beispiel «Apfel»), die Sie beim Sortieren im Fotostudio festlegen. Training, Validierung und Test nutzen dieselben Labels, aber verschieden: Das Training lernt daran. Validierung und Test vergleichen nur die Vorhersage mit dem Label, ohne danach zu lernen.
<!-- MD:END -->
      <div class="lesson-steps data-role-cards">
        <article class="data-role-training">
          <b>1 · Training: Gewichte lernen</b>
          <!-- MD:START -->
Mit den **Trainingsbildern** passt unser **kleines Netz** seine Gewichte an: Es vergleicht seine Vorhersage mit dem Label jedes Bildes. Das MobileNet davor bleibt unverändert ([Wer weiss was?](#projekt-wer-weiss-was)). Beispiele aus T1 und T2 dürfen beim Lernen verwendet werden. Dass das Netz diese Bilder erkennt, sagt allein noch nicht, ob es neue Bilder erkennt.
<!-- MD:END -->
        </article>
        <article class="data-role-validation">
          <b>2 · Validierung: Variante auswählen</b>
          <!-- MD:START -->
**V1** enthält neue Exemplare, deren Bilder nicht im Training waren. Mit diesen Ergebnissen vergleichen Sie Modell A und B und entscheiden **vor** dem Abschlusstest, welche Variante Sie behalten.
<!-- MD:END -->
        </article>
        <article class="data-role-test">
          <b>3 · Test: unabhängig prüfen</b>
          <!-- MD:START -->
**P1 und P2** bleiben bis nach der Auswahl unbenutzt. Sie zeigen, wie die **festgelegte** Variante mit bisher unbekannten Exemplaren zurechtkommt. Nach dem Test werden weder die Gewichte noch die Modellwahl nachträglich angepasst.
<!-- MD:END -->
        </article>
      </div>
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### 2 · Fallbeispiel: Ein Apfel in zwei Gruppen

Ein Tandem fotografiert einen roten Apfel **achtmal** mit verschiedenen Hintergründen. Vier Fotos legt es nach T1, vier nach P1. Der Test ergibt eine sehr hohe Trefferquote.

<!-- MD:END -->
      <div class="data-path-case" aria-label="Derselbe rote Apfel: vier Fotos in T1 und vier Fotos in P1">
        <div class="data-role-training"><strong>T1 · Training</strong><span class="data-case-apple" aria-hidden="true">🍎</span><small>4 Fotos desselben Apfels</small></div>
        <div class="data-path-case-link">Dasselbe Exemplar</div>
        <div class="data-role-test"><strong>P1 · Test</strong><span class="data-case-apple" aria-hidden="true">🍎</span><small>4 weitere Fotos</small></div>
      </div>
      <!-- MD:START -->
**Überlegen Sie ohne Lösung:** Kann das ein überzeugender unabhängiger Test sein? Entscheidend ist nicht nur, ob zwei Bilddateien verschieden sind, sondern **ob derselbe reale Gegenstand** schon beim Training vorkam.
<!-- MD:END -->
      <details>
        <summary>Lösung zum Apfelbeispiel prüfen</summary>
        <div class="detail-body">
          <!-- MD:START -->
**Nein: Datenleck.** Das Netz könnte Merkmale genau dieses Apfels wiedererkennen. Andere Perspektive und anderer Hintergrund machen aus demselben Apfel **kein neues Exemplar**. Alle acht Bilder dieses Apfels gehören in dieselbe Gruppe. Für P1 benötigen Sie einen **anderen Apfel**, der im Training nicht vorkam.
<!-- MD:END -->
        </div>
      </details>
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### 3 · Selbstcheck: Drei Entscheidungen

Ordnen Sie zunächst ohne Hilfe zu und begründen Sie kurz:

1. Sie probieren zwei Netzwerkvarianten aus. Mit welchen Bildern entscheiden Sie, welche besser geeignet ist: T1, V1 oder P1?
2. Nach der Modellwahl fotografieren Sie einen bisher unbekannten Gegenstand. In welchen Bereich gehört der unabhängige Abschlusstest?
3. Eine Person wurde für T2 fotografiert und zeigt dieselbe Geste nochmals für P2. Darf das als unabhängiger Test verwendet werden?

Vergleichen Sie Ihre Antworten erst, wenn Sie alle drei gelöst haben.
<!-- MD:END -->
      <label class="field answer"><span>Selbstcheck: Notieren Sie Ihre drei Entscheidungen zu V1/P1, unabhängigem Abschlusstest und Datenleck – jeweils mit kurzer Begründung.</span><textarea data-answer="projekt_datencheck" rows="4" maxlength="10000" placeholder="1. Zur Modellwahl … / 2. Der Abschlusstest … / 3. Dieselbe Person …"></textarea></label>
      <details>
        <summary>Musterlösung und Begründungen anzeigen</summary>
        <div class="detail-body">
          <!-- MD:START -->
1. **V1 (Validierung):** Mit V1 vergleichen Sie A und B, ohne den Abschlusstest zu verbrauchen.
2. **P1/P2 (Test):** Die ausgewählte Variante wird mit neuen, bislang ungesehenen Exemplaren geprüft.
3. **Nein:** Dieselbe Person in T2 und P2 ist ein Datenleck. Für die Testgruppen braucht es andere Personen. Bei Gesten sind fünf unterschiedliche Personen nötig, die jeweils beide Gesten zeigen.

**Merksatz:** Trainingsdaten helfen beim Lernen, Validierungsdaten bei der Auswahl und Testdaten prüfen am Schluss unabhängig.
<!-- MD:END -->
        </div>
      </details>
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### 4 · Interaktiver Versuch: Datenleck erkennen

Notieren Sie jeweils zuerst eine Vermutung und führen Sie dann die Zelle aus. Lesen Sie zuerst den Einstieg zum Ziffernmodell im Notebook. Bearbeiten Sie dann die drei Versuchsabschnitte in dieser Reihenfolge:

1. **Drei Aufgaben für Daten**
2. **Ein Datenleck entdecken** – ein Durchlauf mit der voreingestellten Bildzahl genügt.
3. **Vergleich · Drei Werte**

Vergleichen Sie Ihre Beobachtung mit dem Merksatz.
<!-- MD:END -->
      <div class="ki-notebook-block" data-notebook="content/daten_training.ipynb" data-title="Daten fair aufteilen">
        <!-- MD:START -->
### Jupyter-Notebook · Daten fair aufteilen
<!-- MD:END -->
        <!-- MD:START -->
Die Python-Zellen hier öffnen, bearbeiten und mit Shift + Enter ausführen.
<!-- MD:END -->
        <button type="button" class="ki-notebook-launch" data-lab="daten_training.ipynb">Notebook hier öffnen</button>
      </div>
      <label class="field answer"><span>Datenleck-Versuch: Wie viel Prozent erreichte das Netz mit Kopien der Trainingsbilder, wie viel mit wirklich neuen Bildern? Warum ist der Wert mit Kopien kein unabhängiger Test?</span><textarea data-answer="datenleck_versuch" rows="4" maxlength="10000" placeholder="Mit Kopien … %, mit neuen Bildern … %. Der Wert mit Kopien sagt nichts aus, weil …"></textarea></label>
      <label class="field answer"><span>Drei Werte: Welcher Wert (Training, Validierung oder Test) beschreibt die endgültig gewählte Variante am besten, und warum nicht die beiden anderen?</span><textarea data-answer="drei_werte" rows="3" maxlength="10000" placeholder="Am besten beschreibt der … Wert die Variante, weil … Der Trainingswert ist hoch, weil …"></textarea></label>
      <details>
        <summary>Selbstkontrolle zum Versuch</summary>
        <div class="detail-body">
          <!-- MD:START -->
**Datenleck:** Mit Kopien der Trainingsbilder schneidet das Netz deutlich besser ab als mit wirklich neuen Bildern (Beispiel bei 100 Trainingsbildern: etwa 96 % gegen 84 %). Der Wert mit Kopien zeigt nur, dass das Netz Bekanntes wiedererkennt. Ihre Zahlen können abweichen, die Richtung bleibt.

**Drei Werte:** Der Trainingswert ist fast immer am höchsten, weil das Netz diese Bilder kennt. Die Validierung hilft bei der Auswahl, ihr Wert ist dadurch schon etwas beschönigt. Der Test, einmal und erst nach der Auswahl mit neuen Exemplaren, beschreibt die gewählte Variante am ehrlichsten.
<!-- MD:END -->
        </div>
      </details>
    </div>
    <div class="card data-path-panel">
      <!-- MD:START -->
### 5 · Übertragen: Eigene Gruppen planen

Nutzen Sie die Datenregeln anschliessend für Ihren eigenen Datenplan auf der Seite [«Daten &amp; Fotos»](#projekt-3). Wählen Sie zuerst Ihr Thema.
<!-- MD:END -->
    </div>
    </div>
    <nav class="page-next" aria-label="Weiter im Projekt">
      <a class="btn" href="#basis-daten">‹ Fahrplan</a>
      <a class="btn primary" href="#projekt-2">Weiter: Thema wählen →</a>
    </nav>
  </div>
</details>
