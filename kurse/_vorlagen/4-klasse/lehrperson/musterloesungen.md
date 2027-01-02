# Musterlösungen und Erwartungshorizont

**Für die Lehrperson.** Die Antworten sind Beispiele, keine einzig zulässigen Formulierungen. Bei eigenen Bildern, Lernstrecken und Notebook-Experimenten zählen tatsächliche Beobachtungen und Belege. **Illustrative Zahlen sind ausdrücklich keine gemessenen Ergebnisse.**

## 1 · Was ist KI? (Doppellektion 1)

### Regeln von Menschen oder Lernen aus Daten?

- **Getränkeautomat:** Feste Regeln (Guthaben vorhanden, Taste gewählt → Getränk ausgeben), kein Lernen.
- **Übersetzungsapp:** Nutzt heute üblicherweise ein anhand vieler Texte trainiertes Modell.
- **Ampel mit festem Zeitplan:** Befolgt Regeln und lernt nicht.
- **Gesichtserkennung:** Nutzt typischerweise gelernte Merkmale aus Beispieldaten.

Eine Katze lässt sich nicht durch wenige handprogrammierte Merkmale erkennen: Posen, Licht, Perspektiven, Hintergründe und Fellfarben variieren. **Nicht jedes automatische System ist KI, aber es gibt auch regelbasierte KI.**

### KI, ML, Deep Learning und generative KI

- **KI:** Oberbegriff, etwa auch für ein regelbasiertes Schachprogramm.
- **Maschinelles Lernen:** Lernparameter werden aus Daten bestimmt, z. B. Spamfilter.
- **Deep Learning:** Teilgebiet des ML mit mehrschichtigen neuronalen Netzen, etwa MobileNet.
- **Generative KI:** Erzeugt neue Inhalte; heutige Systeme nutzen dafür meist Deep Learning.

**Zusammenhang:** Deep Learning ist Teil von ML, ML Teil von KI. «Generativ» beschreibt die Aufgabe, nicht eine vierte gleichrangige technische Schublade. Historisch führen Meilensteine von symbolischen Programmen über Expertensysteme und datengetriebenes Lernen zu tiefen und grossen generativen Modellen.

**Zuordnungsaktivität DL 1 (spezifischste Kategorie):** Ampel mit festem Zeitplan = keine KI; regelbasiertes Schach-Suchprogramm = regelbasierte KI; Spamfilter mit gelerntem Entscheidungsbaum = maschinelles Lernen ohne Deep Learning; Bildklassifikator mit tiefem neuronalem Netz = Deep Learning; Text erzeugendes Sprachmodell = generative KI. Ein tiefes Sprachmodell gehört gleichzeitig zu Deep Learning, ML und KI; die Zuordnung ist deshalb nicht als gegenseitiger Ausschluss zu verstehen. Auf die **konkrete Systembeschreibung** kommt es an.

**Didaktik:** Die Lernenden ordnen Beispiele zu und begründen zusätzlich zwei Grenzfälle. Tastatur-/Touch-Auswahl ist gleichwertig mit Drag-and-drop. Die automatische Selbstkontrolle gibt erst nach vollständiger Einordnung Rückmeldung.

### Schwache und starke KI

- **Schwache KI:** für bestimmte Aufgaben oder Aufgabenbereiche entwickelt; Beispiele sind Schachcomputer, Bilderkennung und heutige Chatbots. Viele Fähigkeiten bedeuten nicht automatisch allgemeine Intelligenz.
- **Starke KI:** hypothetische allgemeine, menschenähnliche Intelligenz; bisher kein allgemein anerkanntes nachgewiesenes Beispiel. Bewusstsein ist nicht mit allgemeiner Intelligenz gleichzusetzen und keine Voraussetzung dieser Einordnung.
- **Begründete Beispiele:** Ein regelbasierter Schachcomputer ist schwache KI ohne maschinelles Lernen; ein trainierter Spamfilter nutzt ML und ist ebenfalls schwache KI. Eine fiktionale Figur kann als starke KI gedacht sein, ohne dass dadurch ihre Existenz belegt wäre.

Die Begriffe «KI/ML/Deep Learning/generativ» beschreiben technische Verfahren beziehungsweise Aufgaben, «schwach/stark» den Grad allgemeiner Fähigkeiten. Sie sind keine austauschbaren Kategorien.

### Asimovs Gesetze: Fall «Schulweg»

**Argument 1:** Starkes Bremsen ist plausibel, aber bei jeder der drei beschriebenen Optionen droht Verletzung. Keine Möglichkeit ist eindeutig sicher.

**Argument 2:** Asimovs erstes Gesetz verbietet Schädigung, löst jedoch nicht den Konflikt, **wessen Schaden zu vermeiden ist**. Entwickler, Gesellschaft und Recht müssen Entscheidungen und Verantwortlichkeiten klären.

Eine andere gut begründete Wahl ist ebenfalls richtig. Bewertet werden zwei nachvollziehbare Argumente, nicht eine bestimmte Fahrtrichtung.

**Leitfrage** («Wann ist ein System intelligent, und worin unterscheiden sich feste Regeln vom Lernen aus Daten?»): «Ein System wirkt intelligent, wenn es eine Aufgabe löst, für die ein Mensch Intelligenz bräuchte, und mit Neuem zurechtkommt. Ein Getränkeautomat führt feste Regeln aus, während ein trainierter Spamfilter Modellparameter aus Beispielen anpasst. Es gibt dennoch auch regelbasierte KI; 'automatisch' ist nicht gleich 'KI'.» Wer sein Kriterium vom Anfang ändert oder präzisiert, hat die Frage gut genutzt.

## 2 · Lernarten (Doppellektion 2)

### EVA und Wissen

Beim **Spamfilter** ist die Eingabe eine E-Mail. Beim Training sieht das Modell Beispiele mit richtigen Labels und passt Parameter an. Diese Parameter bilden den «Erfahrungsschatz». Bei einer neuen E-Mail entsteht daraus eine Vorhersage; nicht jede Benutzung trainiert das Modell erneut.

**Wissensbasiert (Ratebaum auf Papier):** Fragen wie «Lebt es im Wasser?» oder «Hat es Federn?» schränken die Möglichkeiten ein. Ein Tier, das nicht im Baum steht, kann der Baum nicht erkennen; er endet ohne Ergebnis oder bei einem falschen Tier. Fragen und Reihenfolge sind hinterlegtes Wissen, das nur Menschen ändern.

**Akinator (Kontrastfall):** Er stellt ebenfalls Ja-Nein-Fragen, nutzt aber Erfahrungen früherer Spielender; bei mehrfach falschem Raten fragt er nach dem Namen der Figur und erweitert seine Datenbank. Er ist deshalb kein Beispiel für ein System, das nicht lernt. Wie er genau arbeitet, ist nicht öffentlich.

**Filmlandkarte:** Nahe Filme können Gemeinsamkeiten bei Genre oder Nutzerbewertungen haben. Beim Wechsel des Nutzers können sich prognostizierte Bewertungen ändern. **Konkrete Filmtitel und Beobachtungen müssen aus dem eigenen Versuch stammen.**

### Drei Lernarten – Memory und NIM

- **Überwachtes Lernen:** Beispiele mit korrektem Label, z. B. «das Bild zeigt eine Katze». Dieselbe Lernart begegnet den Lernenden später im Neuron (DL 3), im Ziffernnetz (DL 4) und im Bildprojekt.
- **Unüberwachtes Lernen:** Muster und Gruppen ohne vorgegebene Labels, z. B. nach Farbe oder Form.
- **Verstärkendes Lernen:** Rückmeldung über Erfolg/Misserfolg nach Handlungen; beim NIM-Spiel können erfolgreiche Züge verstärkt werden.

**Zuordnung:** richtige Antworten ↔ überwacht; Ähnlichkeiten ↔ unüberwacht; Belohnung ↔ verstärkend. Verschiedene plausible Gruppierungen sind beim unüberwachten Beispiel zulässig.

## 3 · Perzeptron (Doppellektion 3)

### Wie entscheidet ein Neuron?

Es bildet die **gewichtete Summe plus Bias** und gibt ab Summe 0 die Ausgabe 1 aus, sonst 0. Gewichte verändern den Einfluss der Eingaben; der Bias verschiebt die Schwelle.

**Schwimmbadregel AND** (nur bei Sonne und Freund:innen, Prüfung = 0): Gewichte 1 und 1, Bias −1,5:

| Eingabe | Summe | Ausgabe |
|---|---:|---:|
| (0,0) | −1,5 | 0 |
| (0,1) | −0,5 | 0 |
| (1,0) | −0,5 | 0 |
| (1,1) | +0,5 | 1 |

### Was wird gelernt?

**Gewichte und Bias** werden beim überwachten Lernen anhand bekannter Trainingsziele (Labels) schrittweise korrigiert; die Grundrechnung und die Schwelle ändern sich nicht. Eine höhere Lernrate kann schneller korrigieren, aber auch überschiessen. Beobachtete Gewichtsänderungen müssen aus dem eigenen Notebook stammen.

## 4 · XOR und neuronale Netze (Doppellektion 4)

### Warum XOR ein einzelnes Neuron überfordert

**XOR als neue Schwimmbadregel** (genau eine der Bedingungen Sonne oder Freund:innen trifft zu, Prüfung = 0): Nur (0,1) und (1,0) ergeben 1, die beiden anderen Fälle 0. Eine einzige Gerade kann die Punkte nicht korrekt trennen. Deshalb scheitert ein einzelnes Perzeptron an XOR, egal welche Gewichte es lernt.

### Ein mehrschichtiges Netz berücksichtigt auch die Prüfung

Die Zwischenschicht berechnet **OR** und **NAND** aus Sonne und Freund:innen sowie **«Keine Prüfung»** aus P (Gewicht −1, Bias +0,5). Alle drei Werte gehen mit Gewicht +1 zum Ausgabeneuron (Bias −2,5). Nur drei Einsen ergeben **Ja**:

| Sonne | Freund:innen | Prüfung | OR | NAND | Keine Prüfung | Schwimmen? |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | 1 | 0 |
| 0 | 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

**Vergleich:** Bei Sonne = 1 und Freund:innen = 0 liefern OR und NAND beide 1. Ohne Prüfung (P = 0) gilt «Keine Prüfung» = 1, somit 1 + 1 + 1 − 2,5 = +0,5 → **Ja**. Mit Prüfung (P = 1) ist der dritte Zwischenwert 0: 1 + 1 + 0 − 2,5 = −0,5 → **Nein**. Das Notebook trainiert nur die vier XOR-Fälle bei P = 0; das zusätzliche «Keine Prüfung»-Neuron ist eine von uns festgelegte Erweiterung.

Mit einer Zwischenschicht sind auch nichtlinear trennbare Muster möglich. Beim selbst trainierten Netz variiert das Ergebnis unter Umständen mit dem Startwert.

### Ziffernerkennung

Ein handgeschriebenes Ziffernbild hat **64 Pixelwerte** (8 × 8), die versteckte Schicht **16 Neuronen** und der Ausgang **10 Werte** für 0 bis 9. Der höchste Wert bestimmt die Vorhersage, garantiert aber keine Korrektheit. Eine echte Verwechslung muss anhand des gezeigten Bilds erläutert werden. Das Netz lernt überwacht: Zu jedem der 1257 Trainingsbilder ist die richtige Ziffer als Label bekannt, und das Netz vergleicht seine Vorhersage damit. Nur die Ausgabe wird mit dem Label verglichen; die versteckten Neuronen bekommen keine eigenen Labels. Auch die 540 Prüfbilder haben Labels, das Netz lernt aber nicht an ihnen.

### Brücke zum Bildprojekt

«Im Bildprojekt arbeitet ein Netz wie hier, aber mit 1280 statt 2 Eingaben. Die Zahlen berechnet MobileNet, ein fertiges Netz, das sich nicht verändert. Nur das kleine Netz dahinter lernt unsere zwei Klassen, wieder überwacht: vorhersagen, Fehler gegen das Label bewerten, Gewichte anpassen.» Entscheidend ist die Trennung zwischen **fest** (MobileNet) und **lernend** (kleines Netz).

## 5–8 · Tandemprojekt: beispielhafte Musterlösung

### Datenaufteilung selbstständig erarbeiten (Doppellektion 5)

### Warum Gruppen trennen?

- **Training:** Gewichte werden gelernt.
- **Validierung:** A und B werden verglichen und vor der Testeinsicht ausgewählt.
- **Abschlusstest:** Die festgelegte Variante wird auf neuen Exemplaren überprüft.

Fotos derselben Person oder desselben Gegenstands müssen in **derselben Gruppe** bleiben. Sonst entsteht ein Datenleck, das eine zu hohe Leistung vortäuschen kann.

**Beispielthema:** Apfel/Birne. Alle nachfolgenden Prozentzahlen sind **rein fiktive Rechenbeispiele**, **keine tatsächlich gemessenen Modellwerte**. Für das echte Journal müssen die Resultate aus dem ausgeführten Notebook und eigene Bilder verwendet werden.

### Reflexion 1 – Anwendung, Vermutung, Planung

«Unser Modell soll zwei Fruchtarten auf Fotos unterscheiden. Wir vermuten, dass Variante B auf neuen Exemplaren besser arbeitet, weil sie zwei Exemplare jeder Klasse kennenlernt. Wir planen Datenerhebung, Prüfung, A/B-Vergleich, Auswahl, Test und Fazit. Wir teilen die Arbeit auf, prüfen alle Ergebnisse gemeinsam und reservieren Zeit für Probleme und Sicherung.»

### Reflexion 2 – 80 Bilder und mögliche Probleme

- **T1:** Apfel 1 und Birne 1, je acht Fotos; Training beider Varianten.
- **T2:** Apfel 2 und Birne 2, je acht Fotos; zusätzliche Vielfalt bei B.
- **V1:** Apfel 3 und Birne 3, je acht Fotos; Validierung.
- **P1:** Apfel 4 und Birne 4, je acht Fotos; Test.
- **P2:** Apfel 5 und Birne 5, je acht Fotos; Test.

Insgesamt **80 Bilder**, davon **32 im Trainingspool**, **16 in der Validierung**, **32 im Test**. **Pro Modellvariante werden nur 16 Bilder trainiert**: acht pro Klasse.

«Unsere eigenen Fotos zeigen verschiedene Perspektiven. Eine mögliche Schwäche ist unterschiedliches Licht oder ein klassenspezifischer Hintergrund: Das Netz könnte sich daran statt am Objekt orientieren.»

### Was wird technisch tatsächlich trainiert?

**MobileNet V2 ist vortrainiert und bleibt eingefroren.** Es liefert **1280 Bildmerkmale**. Nur das **nachgeschaltete Netz mit 16 Neuronen** lernt anhand der Trainingsbilder: **60 Epochen**, Startwert **11**, Adam-Optimierung. Das Training ist überwachtes Lernen: Jedes Foto trägt seine Klasse als Label, und das kleine Netz vergleicht seine Vorhersage damit. V1 und P1/P2 haben ebenfalls Labels, dienen aber nur zum Vergleichen.

- **A:** acht Fotos eines Exemplars aus T1 je Klasse.
- **B:** je vier Fotos aus T1 und T2 je Klasse.
- Beide verwenden **dieselbe Gesamtzahl Trainingsbilder**, Architektur, Trainingsdauer, Startwert und V1-Bilder.

**Wer weiss was?** (Box auf der Seite «A/B-Versuch», unter «Hintergrund»)

- **MobileNet** kennt Formen, Texturen und Muster aus über einer Million fremder Fotos, lernt im Projekt nichts und kennt unsere zwei Klassen nicht. Es wurde überwacht vortrainiert (Fotos mit 1000 Klassennamen als Labels); dieser Ausgang wird nicht benutzt.
- **Das kleine Netz** lernt, welche Zahlenmuster aus den 1280 Merkmalen zu Klasse A und welche zu Klasse B gehören, überwacht mit unseren Klassen als Labels. Es weiss nicht, was ein «Apfel» ist; Hintergrund und Licht zählen als Merkmale mit.

**Häufige Fehlvorstellungen:** «MobileNet kennt Apfel und Birne schon.» Nein, es liefert nur Merkmale. «Das kleine Netz erkennt den Apfel.» Es ordnet Zahlenmuster zu, notfalls anhand von Hintergrund oder Licht. Darum zählen nur neue Exemplare als Beleg.

### Reflexion 3 – A/B-Vergleich und Auswahl

**Fiktives Zahlenbeispiel:** A erkennt **12/16 = 75 %** von V1 richtig; B erkennt **14/16 = 87,5 %**. Unterschied **12,5 Prozentpunkte**.

«Wir würden B auswählen, weil die Validierungsgenauigkeit im Beispiel höher ist. Ein konkretes Bild, bei dem die Vorhersage abweicht, muss zusätzlich untersucht werden. Licht, Bildauswahl und Zufall können ebenfalls zum Unterschied beigetragen haben. Ein Lauf mit einer Validierungsgruppe beweist nicht, dass B allgemein überlegen ist.»

**B muss nicht besser sein.** Bei Gleichstand kann eine Variante nachvollziehbar begründet gewählt werden. Die Auswahl erfolgt **vor** dem Abschlusstest.

### Reflexion 4 – Abschlusstest und Grenzen

**Testfreigabe:** Variante und Begründung einmal im Notebook eintragen, danach die Testfreigabe-Variable auf **True** setzen. Der Test verwendet **32 Bilder aus P1 und P2**; nach Einsicht nicht weiter optimieren.

**Fiktives Zahlenbeispiel:** 26 von 32 korrekt = **81,25 %**. Zwei unterschiedliche Testbilder müssen wirklich beobachtet und vergleichend erklärt werden; **keine Fehler erfinden**, wenn alle richtig sind.

«Unser Modell wurde nur an wenigen neuen Fruchtexemplaren geprüft. Es ist nicht belegt, dass es bei allen Sorten, Lichtsituationen oder Kameras zuverlässig ist.»

**Zusammenhang in Reflexion 3:** «Welcher Teil hat unsere zwei Klassen unterscheiden gelernt?» Erwartung: das kleine Netz auf den festen MobileNet-Merkmalen, nicht MobileNet selbst. Gute Antworten nennen mögliche Abkürzungen: «Hintergrund oder Licht könnten mitgeholfen haben; ein Stresstest mit P2 an einem anderen Ort oder weitere neue Exemplare würden das prüfen.»

### Reflexion 5 – Fazit, Zusammenarbeit, nächster Versuch

«Die Ergebnisse sprechen im Beispiel für B, beweisen aber nicht, dass ausschliesslich die Datenvielfalt die Ursache war. Ein sinnvoller nächster Versuch wären mehr unabhängige Exemplare und mehrere vorab festgelegte Startwerte. Wir haben unseren Plan angepasst, die Aufgaben verteilt und die Datenquellen sowie eingesetzten KI-Hilfen dokumentiert.»

**Abgabe:** Journal, Notebook mit Ausgaben, Versuchsprotokoll, Fotostudio-JSON und Originaldateien in die ZIP-Sicherung übernehmen und über den Abgabekanal einreichen. Beide können Trainingsgruppen, eingefrorenes MobileNet, eigenes trainiertes Netz, Modellauswahl und Grenzen erklären.

### Konkreter Referenz-Probelauf · Leopard/Jaguar

Reflexion 1:

- a) Das Modell soll Leoparden und Jaguare auf Fotos unterscheiden.
- b) Es könnte beim Vorsortieren von Wildtieraufnahmen helfen. Beispiel für einen Grenzfall: Ein Tier ist teilweise verdeckt und die Fellzeichnung kaum sichtbar; das Netz entscheidet sich trotzdem für eine der beiden Klassen. Vor einem Einsatz müsste es mit weiteren unabhängigen Daten geprüft werden.
- c) B könnte auf V1 besser abschneiden, weil die Trainingsbilder aus T1 und T2 stammen. Bei den automatisch gebildeten Referenzgruppen ist die Exemplaridentität nicht geprüft; ein Unterschied beweist keinen Effekt der Exemplarvielfalt.
- d) Beispiel (fiktiv): Daten und Datenplan, A/B-Vergleich und Auswahl, Abschlusstest, Fazit. Mia verantwortet Daten und Quellen, Luca das Notebook; das Journal entsteht gemeinsam. Eine Lektion bleibt als Reserve für Probleme und Sicherung.

Reflexion 2:

- a) Die Referenzbilder stammen aus Wikimedia Commons und wurden automatisch auf die Gruppen T1, T2, V1, P1 und P2 verteilt; die Identität der Tiere ist nicht gesichert. Bei eigenen Fotos konkrete Exemplare und Herkunft nennen.
- b) Die Dateien sind in Trainings-, Validierungs- und Testgruppen getrennt, denn nur eine unabhängige Aufteilung erlaubt eine aussagekräftige Prüfung der Übertragbarkeit. Licht, Perspektive und Hintergrund variieren. Für Wildtierbilder ist kein Einverständnis abgebildeter Personen nötig.
- c) Quellen und Lizenzen stehen in den Referenzdateien.
- d) Beispiel: Licht, Hintergrund und Perspektive unterscheiden sich von Bild zu Bild, und die Fellzeichnungen sind ähnlich. Die Referenzgruppen wurden automatisch gebildet; ob Tiere in mehreren Gruppen vorkommen, ist nicht gesichert.
- e) Das Netz könnte Hintergrund oder Licht statt Merkmale des Tiers mit der Klasse verbinden.
- f) Vor einem anderen Hintergrund oder bei anderem Licht könnte es Leoparden und Jaguare häufiger verwechseln.

Reflexion 3:

- a) Beim Parametervergleich eine konkrete Änderung und ihre beobachtete Wirkung auf Lernfehler und V1 erklären; die Resultate der neuen Erkundung sind hier nicht vorweggenommen. 16 Neuronen und Lernrate 0.003 sind ein plausibler Ausgangspunkt, aber keine erwiesene optimale Wahl.
- b) Historischer Referenzlauf: A und B erreichen 100 % im Training, auf V1 jedoch 50 % bzw. 62,5 %. Das spricht für begrenzte Übertragbarkeit.
- c) V1-Bild 0 (Leopard) wurde in einem lokalen Nachlauf von B mit 59 % als Jaguar eingeordnet. MobileNet liefert feste Merkmale; das kleine Netz lernt Gewichte und Bias. Eine Aktivierung entsteht aus den gewichteten Eingaben und ReLU, ist aber kein eindeutiger Nachweis für ein sichtbares Fellmerkmal. Eigene konkrete Lernkurven und Bildwerte einsetzen.
- d) Die drei Startwerte mit identischer Trainingsbildauswahl aus dem eigenen Notebook vergleichen: Bleibt der Vorteil bestehen oder ändert sich die Reihenfolge? Ein wechselnder Vorteil spricht gegen eine robuste Aussage. Die historische Messung verwendete bei weiteren Startwerten andere Bildauswahlen; daraus keine neuen Stabilitätswerte ableiten.
- e) Trainingsbildauswahl und Netzparameter müssen gleich bleiben, damit Unterschiede nicht zugleich durch andere Bilder oder Einstellungen entstehen.
- f) Auch ähnliche Hintergründe oder Beleuchtung können V1 beeinflussen. Die konkrete Modellwahl und Begründung stehen im Notebook.

Reflexion 4:

- a) Im historischen Referenzlauf fällt B von 62,5 % auf V1 auf 50 % im Test. Die getrennten P1- und P2-Werte aus dem eigenen Notebook nennen. Unterschiede könnten an den abgebildeten Tieren, am Licht oder am Hintergrund liegen; weil sich mehrere Bedingungen zugleich ändern und die Gruppen klein sind, lässt sich keine Ursache eindeutig belegen.
- b) Das Ergebnis spricht gegen eine zuverlässige Übertragbarkeit auf neue Bilder.
- c) P1/P2 bleiben bis zur Wahl unbenutzt, damit sie nicht indirekt die Einstellung oder Auswahl bestimmen. Nach der Testeinsicht würde weiteres Optimieren diesen unabhängigen Nachweis entwerten.
- d) Im lokalen Referenz-Nachlauf wird Testbild 3 (Jaguar) richtig als Jaguar mit 79 % erkannt, Bild 13 (Leopard) hingegen mit 95 % als Jaguar. Eigene Bilder konkret vergleichen.
- e) Beobachtet sind die Vorhersagen und Modellwerte. Eine ähnliche Fellzeichnung, Perspektive oder Hintergrund könnten eine Ursache sein; anhand der Werte allein lässt sich das nicht feststellen. Sichtbare Eigenschaften der eigenen Bilder beschreiben und Vermutungen als solche kennzeichnen.
- f) Ein hoher Modellwert zeigt nur, wie stark das Netz eine Klasse bevorzugt, nicht ob sie stimmt: Das falsch erkannte Bild 13 erhält sogar den höheren Wert als das richtig erkannte Bild 3.
- g) Verdeckte Tiere, Nachtaufnahmen oder andere Kameras wurden nicht gezielt geprüft; eine sichere Artbestimmung würde weitere unabhängige Tests erfordern.

Reflexion 5:

- a) Der Vorteil von B auf V1 reicht angesichts von 50 % im Test nicht aus, um zuverlässige Übertragbarkeit oder einen kausalen Effekt von Exemplarvielfalt zu behaupten. Das Netz ist keine verlässliche Artbestimmung.
- b) Bei gesicherter Exemplaridentität gezielt den Hintergrund zwischen den Gruppen kontrollieren, Bildzahl, Netzparameter und Datenrollen konstant halten und auf neuen Exemplaren prüfen.
- c) Bleibt der Vorteil von B bestehen, stützt das die Erklärung durch Bildvielfalt; verschwindet er, war der Hintergrund eine plausible alternative Erklärung.
- d) Beispiel (fiktiv): Mia kontrollierte Daten und Quellen, Luca den Notebook-Lauf; die Ergebnisse wurden gemeinsam geprüft.
- e) Beispiel (fiktiv): Weil die Bildauswahl länger dauerte, nutzten wir die Zeitreserve. Nach dem Lauf zu A tauschten wir die Rollen.

### Fremdauswertung (Doppellektion 8)

Trainingsbilder T1/T2, Validierungsbilder V1 und die Testbilder P1/P2 des fremden Modells anhand konkreter Exemplare, Quellen und Originalresultate prüfen. Instrumente-Referenzlauf (13.12.2026): Violine/Bratsche, 80 Fotos, 8 pro Klasse und Gruppe; Exemplaridentität nicht geprüft. V1 A 7/16, B 8/16, B vor Test gewählt, P1/P2 B 14/32. Mit Startwert 11 und Originalbegründung reproduzieren; Abweichungen offen dokumentieren. Das Instrumentemodell kennt nur Violine/Bratsche. Bei Leopard/Jaguar fehlt das richtige Label unter den möglichen Ausgaben. Die Trennschärfe von 52,5 % ist keine Trefferquote für Wildtiere. Referenzlauf: 38 von 40 Leoparden und alle 40 Jaguare werden als Bratsche ausgegeben. Ein möglicher Einfluss ist der Hintergrund; das müsste mit kontrollierten neuen Bildern überprüft werden. Ein Nachlauf mit Startwert **11** liefert einen weiteren Beleg. Danach die eigenen, völlig anderen Bildklassen ausprobieren. **Ungelesene Testbilder derselben Klassen** sind erwünscht; **ganz andere Klassen** hat das Modell nie gelernt. Eine scheinbar gute Trennschärfe ist deshalb keine Klassifikationsgenauigkeit. Das fremde Modell hat überwacht nur die ursprünglichen zwei Klassen (seine Labels) gelernt; **eine Umbenennung seiner Ausgänge ist kein neues Training**. Entscheidend sind die begründete Prüfung und die Grenzen, nicht eine bestimmte Erfolgsquote.

## 9 · Sprachmodelle (Doppellektion 9)

### Papierexperiment, Papagei und Soekia

**Mögliche Beobachtung:** Vier sichtbare Wörter ergeben oft einen nachvollziehbareren Satz als zwei, aber selbst längerer Kontext verhindert Widersprüche nicht.

**Beispiel für eine problematische Fortsetzung (mit einer eigenen Kollektion am 6.11.2026 so beobachtet; die echten Texte der Lernenden gehören ins Protokoll):** Mit dem Trainingstext «Die Hauptstadt der Schweiz ist Zürich. Die Hauptstadt von Frankreich ist Paris. …» schreibt Soekia genau diese Aussagen. Das Modell gibt wieder, was in seinen Trainingstexten steht, und prüft nicht, ob es stimmt (die Bundesstadt ist Bern). Oder: «Eine Person ist zuerst 20 und später 80 Jahre alt.» Grammatik und Plausibilität beweisen keine Faktentreue.

**Grenzen des vereinfachten Papageis:** sehr kurzer Kontext; seltene oder ungesehene Wortfolgen sind kaum abgedeckt. Er zählt Häufigkeiten, während heutige neuronale Sprachmodelle die Vorhersage aus **gelernten Gewichten und vielen Schichten** berechnen und typischerweise mit **Tokens** arbeiten.

**Turing-Test:** Ein menschlich wirkender Chat ist kein Beweis für menschliches Denken oder Bewusstsein. Hinweise müssen aus dem tatsächlichen Gespräch stammen.

**Festhalten:** «Mehr Kontext kann Texte verständlicher machen, garantiert aber keine korrekten Tatsachen. Wichtige Behauptungen brauchen eine unabhängige Prüfung.» Dazu: «Ich prüfe KI-Aussagen, indem ich eine zweite, unabhängige Quelle suche und die Aussage mit eigenem Wissen oder Daten vergleiche; ein Sprachmodell prüft das nicht.»

## 10 · KI und Gesellschaft (Doppellektion 10)

### O'Neil, WMD und Video

Bei der Videoauswertung müssen **tatsächlich erwähnter Fall und Zeitmarke** eingetragen werden; diese Seite erfindet dafür keinen Beleg. Als eigenständiger Musterfall eignet sich eine algorithmische Kreditentscheidung.

Die drei Kriterien einer «Weapon of Math Destruction» nach **Cathy O'Neil** sind:

1. **Opacity:** Entscheidungen sind für Betroffene schwer nachvollziehbar oder anfechtbar.
2. **Scale:** Das Modell beeinflusst sehr viele Menschen.
3. **Damage:** Die Folgen schädigen Menschen konkret, etwa durch Kredit- oder Stellenausschluss.

Nicht jede ungenaue KI erfüllt automatisch alle drei Kriterien.

### Rückkopplung

«Ein Kreditmodell lehnt in einem Quartier häufig ab. Dadurch fehlen Finanzierungsmöglichkeiten. Spätere Daten spiegeln diese Verschlechterung wider. Das Modell nimmt dies als Bestätigung und lehnt erneut häufiger ab.»

**Verbesserung:** unabhängige Daten, Einspruchsmöglichkeit, Kontrollen und Tests auf diskriminierende Auswirkungen; den Effekt dieser Massnahmen überprüfen.

### Debatte und Schlussurteil

**Pro O'Neil:** Intransparente Modelle können bestehende Nachteile massenhaft verstärken. **Gegenargument:** Ein überprüftes Modell kann in manchen Situationen konsistenter sein als Menschen; Transparenz allein schützt nicht vor unfairen Daten.

**Zur These «Gleiche Regeln sind automatisch fair»:** «Nein, gleiche Regeln können Menschen bei historisch verzerrten Daten unterschiedlich treffen. Fairness braucht überprüfte Ziele, Daten, Einspruchswege und laufende Kontrollen.»

**Zielkonflikt:** Transparenz versus Datenschutz oder einheitliche Regeln versus Korrektur historischer Benachteiligung.

## Erwartungshorizont statt Musterwortlaut

Wichtiger als die genaue Formulierung sind **Fachrichtigkeit, selbst beobachtete Belege, alternative Erklärungen, Grenzen und nachvollziehbare Arbeitsprozesse**. Bewertet werden **18 gemeinsame Punkte** für die eigene Abgabe (K1–K6), **9 gewichtete individuelle Punkte (12 Rohpunkte × 0,75)** im Fachgespräch (K7–K10) und **3 individuelle Punkte** für die Fremdreflexion (K12): zusammen **30 Punkte**. Der gemeinsame Daten-/Ergebnischeck K11 und der Versuch mit den eigenen Klassen sind unbenotet.
