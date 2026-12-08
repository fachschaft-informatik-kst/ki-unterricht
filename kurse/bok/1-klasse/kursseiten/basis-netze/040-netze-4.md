<details class="kapitel" id="netze-4" data-kurz="Erkenntnisse sichern und auf das Bildprojekt übertragen." open>
  <summary><span class="kapitel-nr">4</span><h2 class="kapitel-titel">Das Wichtigste und die Brücke zum Bildprojekt</h2></summary>
  <div class="kapitel-body">
<label class="field answer"><span>Journal · Warum können mehrere Neuronen gemeinsam mehr als ein einzelnes? Erklären Sie es mit den zwei Trennlinien.</span><textarea data-answer="netze" maxlength="10000" placeholder="Ein Neuron … / Zwei Neuronen …" rows="3"></textarea></label>
<div class="callout" id="netze-bruecke">
<!-- MD:START -->
**Bildprojekt:** Ein fertiges Netz (MobileNet) berechnet für jedes Foto 1280 Merkmale. Nur das kleine Netz dahinter lernt unsere beiden Klassen. Dazu vergleicht es die Vorhersage mit dem bekannten Ziel (Klassenlabel) und passt seine Gewichte an.
<!-- MD:END -->
<figure class="concept-figure">
        <img alt="Ablauf im Bildprojekt: Ein Foto geht in MobileNet, das vorab trainiert wurde und fest bleibt. MobileNet liefert 1280 Zahlen je Foto. Ein kleines Netz lernt aus diesen Zahlen Gewichte und Bias und gibt eine Vorhersage für Klasse A oder B aus. Beim Training bekommt es zu jedem Foto das Label, also die Klasse, die Sie dem Foto gegeben haben (überwachtes Lernen)." loading="lazy" src="grafiken/mobilenet_bruecke.svg"/>
        <figcaption>MobileNet bleibt fest; das kleine Netz lernt aus den Klassenlabels.</figcaption>
      </figure>
</div>
<div class="callout" id="projekt-bereit-check" data-p1-diagnostic>
<label class="field answer"><span>Lernstandscheck · Welcher Teil lernt im Bildprojekt, welcher bleibt fest? Woher kennt das Netz das richtige Ziel?</span><textarea data-answer="projekt_bereit_check" maxlength="10000" placeholder="MobileNet … / Das kleine Netz … / Ziel …" rows="3"></textarea></label>
<details class="basis-hint"><summary>Selbstkontrolle und Hilfe</summary><div class="detail-body"><!-- MD:START -->
Ein einzelnes Neuron bildet eine gerade Grenze. Mehrere Neuronen kombinieren mehrere Grenzen und können so XOR lösen. MobileNet bleibt fest; nur das kleine Netz lernt Gewichte und Bias aus den Klassenlabels.
<!-- MD:END --></div></details>
</div>
  </div>
</details>
