<details class="kapitel" id="perzeptron-4" data-kurz="Überwachtes Lernen anhand eines Fehlers entdecken." open>
  <summary><span class="kapitel-nr">4</span><h2 class="kapitel-titel">Wie lernt ein Neuron?</h2></summary>
  <div class="kapitel-body">
<!-- MD:START -->
Wir betrachten Sonne = 0 und Freund:innen = 1 (keine Prüfung). Bei OR ist das bekannte Ziel 1. Die Startgewichte sind 0,2 und 0,2, der Bias −0,5. Das Neuron sagt jedoch 0.

**Zuerst vermuten:** Was müsste sich ändern, damit die Ausgabe 1 wird? Welche Zahlen darf das Neuron verändern? Warum hat die Eingabe 0 keinen Einfluss auf die Summe?
<!-- MD:END -->
<details><summary>Auflösung · Was ändert sich beim Lernen?</summary>
<figure class="concept-figure neuron-detail-figure neuron-detail-learning">
<img class="neuron-graphic-desktop" src="grafiken/schwimmbad_lernschritt.svg" alt="Vorher Ausgabe 0, nachher 1; Freund:innen-Gewicht 0,2 auf 0,4, Bias −0,5 auf −0,3." loading="lazy"/>
<img class="neuron-graphic-mobile" src="grafiken/schwimmbad_lernschritt_mobil.svg" alt="Vorher und nachher bei gleichen Eingaben 0 und 1 und Ziel 1." loading="lazy"/>
<figcaption>Bei Eingabe 0 bleibt das zugehörige Gewicht gleich. Lernrate: 0,2.</figcaption>
</figure>
<!-- MD:START -->
Beim **überwachten Lernen** kennt das Neuron das richtige Ziel (Label). Es berechnet eine Vorhersage, vergleicht sie mit dem Ziel und korrigiert bei einem Fehler Gewichte und Bias. Danach wiederholt es den Vorgang mit weiteren Beispielen.

### Lernregel (einmal gemeinsam rechnen)
<!-- MD:END -->
<div class="callout"><p>Fehler = Ziel − Ausgabe = 1 − 0 = 1</p><p>Gewicht neu = Gewicht alt + Lernrate × Fehler × Eingabe</p><p>Bias neu = Bias alt + Lernrate × Fehler</p></div>
<!-- MD:START -->
Für Sonne: 0,2 + 0,2 × 1 × 0 = 0,2. Für Freund:innen: 0,2 + 0,2 × 1 × 1 = 0,4. Neuer Bias: −0,5 + 0,2 × 1 = −0,3. Neue Summe: 0,1 → Ausgabe 1.

Bei einer richtigen Vorhersage wird nichts korrigiert. Eingaben, Ziel und Rechenregel bleiben gleich. Eine richtige Vorhersage bedeutet noch nicht, dass alle anderen Beispiele stimmen.
<!-- MD:END -->
</details>
<!-- MD:START -->
Halten Sie die Beobachtung auf dem Arbeitsblatt fest. Führen Sie Experiment 3 im [Neuron-Labor](#perzeptron-3) durch.
<!-- MD:END -->
  </div>
</details>
