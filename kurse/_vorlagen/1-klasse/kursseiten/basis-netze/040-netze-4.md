<details class="kapitel" id="netze-4" data-kurz="Ausblick auf das eigene Bildprojekt." open>
  <summary><span class="kapitel-nr">4</span><h2 class="kapitel-titel">Das Wichtigste und die Brücke zum Bildprojekt</h2></summary>
  <div class="kapitel-body">

<div class="callout" id="netze-bruecke">
<!-- MD:START -->
Mehrere Neuronen können gemeinsam komplexere Aufgaben lösen. Im nächsten Projekt nutzen Sie diese Idee, um zwei selbst gewählte Bildklassen zu unterscheiden.

Ein fertiges Netz (MobileNet) berechnet für jedes Foto 1280 Merkmale. Es bleibt unverändert. Nur das kleine Netz dahinter lernt, welche Merkmale zu Ihren beiden Klassen passen. Dabei vergleicht es seine Vorhersage mit der bekannten Klasse und passt seine Gewichte und Bias-Werte an.

Sie erstellen dazu eigene Bilddaten, trainieren ein Modell und untersuchen, wie zuverlässig es auch neue Bilder erkennt.
<!-- MD:END -->
<figure class="concept-figure">
        <img alt="Ablauf im Bildprojekt: Ein Foto geht in MobileNet, das vorab trainiert wurde und fest bleibt. MobileNet liefert 1280 Zahlen je Foto. Ein kleines Netz lernt aus diesen Zahlen Gewichte und Bias und gibt eine Vorhersage für Klasse A oder B aus. Beim Training bekommt es zu jedem Foto das Label, also die Klasse, die Sie dem Foto gegeben haben (überwachtes Lernen)." loading="lazy" src="grafiken/mobilenet_bruecke.svg"/>
        <figcaption>MobileNet bleibt fest; das kleine Netz lernt aus den Klassenlabels.</figcaption>
      </figure>
</div>
  </div>
</details>
