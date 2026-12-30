<details class="kapitel" id="projekt-4" data-kurz="A gegen B: Helfen vielfältigere Bilder? Ein fairer Vergleich.">
  <summary><span class="kapitel-nr">3–4</span>
    <h2 class="kapitel-titel">A/B-Versuch</h2>
  </summary>
  <div class="kapitel-body detail-body" id="versuch">
    <p class="page-crumb"><a href="#projekt">‹ Fahrplan</a><span>Etappen 3–4 · Richtwert DL 6</span></p>
    <div class="ab-path">
      <section class="card ab-card">
        <h3><span class="ab-number">1</span> Versuchsaufbau · Helfen vielfältigere Bilder?</h3>
        <p>Beide Varianten trainieren mit 16 Bildern. Nur die Auswahl aus den Trainingsgruppen unterscheidet sich.</p>
        <article class="experiment ab-experiment" data-experiment="vielfalt">
          <div class="ab-variants">
            <div class="ab-variant"><div class="ab-variant-title"><strong>A · weniger Vielfalt</strong><span>1 Exemplar je Klasse</span></div>
              <div class="ab-photos" role="img" aria-label="8 Fotos aus T1 pro Klasse"><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span></div>
              <p><b>8 aus T1</b> · je Klasse</p>
            </div>
            <div class="ab-variant"><div class="ab-variant-title"><strong>B · mehr Vielfalt</strong><span>2 Exemplare je Klasse</span></div>
              <div class="ab-photos" role="img" aria-label="4 Fotos aus T1 und 4 Fotos aus T2 pro Klasse"><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t1" aria-hidden="true"></span><span class="ab-photo t2" aria-hidden="true"></span><span class="ab-photo t2" aria-hidden="true"></span><span class="ab-photo t2" aria-hidden="true"></span><span class="ab-photo t2" aria-hidden="true"></span></div>
              <p><b>4 aus T1 + 4 aus T2</b> · je Klasse</p>
            </div>
          </div>
          <p class="ab-legend"><span><i class="ab-photo t1"></i> T1</span><span><i class="ab-photo t2"></i> T2</span><small>Blau = Training; T2 ist schraffiert. Jedes Kästchen steht für ein Foto; dargestellt ist eine der beiden Klassen.</small></p>
          <div class="ab-constants"><strong>Bleibt gleich</strong><div><span>16 Trainingsbilder</span><span>Gewählte Neuronenzahl</span><span>Gewählte Lernrate</span><span>Gewählter Startwert</span><span>60 Epochen</span><span class="data-role-validation">V1: 16 Bilder</span></div></div>
        </article>
        <p class="ab-note">Bei eigenen Daten: vergleichbare Beleuchtung, Hintergründe und Perspektiven wählen. Unterschiede können trotzdem mehrere Ursachen haben.</p>
      </section>
      <section class="card ab-card">
        <h3 id="projekt-training-titel"><span class="ab-number">2</span> Was lernt das Netz?</h3>
        <figure class="concept-figure">
          <img src="grafiken/mobilenet_bruecke.svg" alt="Foto, festes MobileNet, 1280 Merkmale, trainierbares kleines Netz und Vorhersage." loading="lazy"/>
          <figcaption>Nur das kleine Netz passt Gewichte und Bias an.</figcaption>
        </figure>
        <ol class="project-train-flow">
          <li><strong>1 · Fotos</strong><span>80 Bilder, zwei Labels.</span></li>
          <li class="model-fixed"><strong>2 · MobileNet</strong><span>1280 Merkmale pro Foto.</span><em>Vortrainiert · bleibt unverändert</em></li>
          <li class="model-trained"><strong>3 · Kleines Netz</strong><span>4–32 Neuronen · 60 Epochen · Vorhersage mit Label vergleichen.</span><em>Hier wird wirklich trainiert!</em></li>
          <li><strong>4 · Ausgabe</strong><span>Zwei Klassenwerte; Prüfung mit neuen Bildern.</span></li>
        </ol>
        <div class="project-who-knows" id="projekt-wer-weiss-was">
          <h4>Wer weiss was?</h4>
          <div class="who-grid">
            <article class="who-card model-fixed"><strong>MobileNet · fest</strong><p>Überwacht vortrainiert mit über einer Million Fotos und 1000 Klassen. Liefert Zahlenmuster zu Formen und Texturen. Die ursprünglichen Ausgabeklassen werden nicht verwendet.</p></article>
            <article class="who-card model-trained"><strong>Unser Netz · lernt</strong><p>Ordnet die Merkmale den beiden eigenen Labels zu. Es kann auch zufällige Eigenschaften wie Hintergrund oder Licht nutzen.</p></article>
          </div>
        </div>
      </section>
      <section class="card ab-card ab-work">
        <h3><span class="ab-number">3</span> Durchführen und auswerten</h3>
        <p>Arbeiten Sie im <strong>Notebook «Unser Versuch»</strong>. Dort sind alle Schritte vorbereitet. Sie ändern nur Einstellungen und analysieren die Ausgaben; eigener Python-Code ist nicht nötig.</p>
        <div class="ab-decisions">
          <div><strong>Neuronenzahl · 4–32</strong><p>Ausgang: 16. Mehr Neuronen können komplexere Muster lernen, aber auch überanpassen.</p></div>
          <div><strong>Lernrate · 0,001–0,03</strong><p>Ausgang: 0,003. Kleine Werte ändern Gewichte vorsichtiger, grössere stärker.</p></div>
          <div><strong>Startwert · 11 / 22 / 33</strong><p>Ausgang: 11. Bestimmt die zufällige Initialisierung und Lernreihenfolge. Höher ist nicht besser; die Bildauswahl bleibt gleich.</p></div>
        </div>
        <div class="ab-actions"><a class="btn primary" href="#projekt-werkbank">Notebook «Unser Versuch» öffnen</a><a class="btn" href="#projekt-reflexionen">Reflexion 3 im Journal</a></div>
        <ol class="ab-checks">
          <li><b>Parameter erkunden:</b> Mit Leopard/Jaguar mindestens eine Einstellung im Vergleich verändern und Lernkurven sowie V1 beobachten.</li>
          <li><b>Daten prüfen:</b> eigene Fotostudio-JSON importieren oder mit Leopard/Jaguar einen Probelauf machen.</li>
          <li><b>Gemeinsame Einstellungen festlegen:</b> gewählte Neuronenzahl, Lernrate und Startwert im Journal begründen. Für A und B gleich halten.</li>
          <li><b>A und B trainieren:</b> Lernfehler und Trefferquoten ansehen.</li>
          <li><b>Ein Bild untersuchen:</b> Merkmale, Aktivierungen der Neuronen und Klassenwerte vergleichen.</li>
          <li><b>V1 auswerten:</b> richtige, falsche und unsichere Vorhersagen vergleichen. Die drei Startwerte 11, 22 und 33 vor der Modellwahl bei gleicher Bildauswahl untersuchen. Der vorher gewählte Startwert bleibt für den Abschlusstest massgebend.</li>
        </ol>
        <p class="ab-note">Der Probelauf verwendet 80 Commons-Fotos von Leopard und Jaguar. Die Gruppen wurden automatisch gebildet; die Exemplaridentität ist nicht geprüft. Für das eigene Projekt die eigenen Daten verwenden; Ersatz nach Absprache.</p>
      </section>
      <section class="card ab-card">
        <h3><span class="ab-number">4</span> Modellwahl begründen · vor dem Test</h3>
        <div class="ab-decisions">
          <div><strong>Beobachten</strong><p>Training und V1 vergleichen. Welche Variante erkennt wie viele der 16 V1-Bilder richtig? Welche konkreten Vorhersagen fallen auf?</p></div>
          <div><strong>Einordnen</strong><p>B muss nicht besser sein. V1 enthält bei eigenen Daten nur ein Exemplar je Klasse; 16 Fotos sind nicht 16 unabhängige Exemplare. Ein Bild entspricht 6,25 Prozentpunkten. Höchstens zwei Bilder Unterschied sind als Faustregel kein belastbarer Beleg.</p></div>
          <div><strong>Entscheiden</strong><p>Wahl A oder B und Begründung einmal im Notebook dokumentieren. Bei ähnlichen Ergebnissen konkrete Beispiele als zusätzliches Argument nutzen.</p></div>
        </div>
        <div class="ab-test-lock"><strong>P1/P2 bleiben gesperrt</strong><span>Erst nach der begründeten Wahl einmal testen. Gesamtwert und P1/P2 getrennt betrachten. Eine Differenz isoliert den Hintergrundeffekt nicht. Danach keine neue Modellwahl und kein weiteres Training.</span></div>
      </section>
    </div>
    <nav class="page-next" aria-label="Weiter im Projekt">
      <a class="btn" href="#projekt-3">‹ Daten &amp; Fotos</a>
      <a class="btn primary" href="#projekt-abschluss">Weiter: Abschluss &amp; Abgabe →</a>
    </nav>
  </div>
</details>