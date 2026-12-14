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

**Didaktik:** In der 1. Klasse sind vier plus fünf eindeutige Beispiele und eine kurze Reflexion vorgesehen. In der 4. Klasse begründen die Lernenden zusätzlich zwei Grenzfälle. Tastatur-/Touch-Auswahl ist gleichwertig mit Drag-and-drop. Die automatische Selbstkontrolle gibt erst nach vollständiger Einordnung Rückmeldung.

**Leitfrage** («Wann ist ein System intelligent, und worin unterscheiden sich feste Regeln vom Lernen aus Daten?»): «Ein System wirkt intelligent, wenn es eine Aufgabe löst, für die ein Mensch Intelligenz bräuchte, und mit Neuem zurechtkommt. Ein Getränkeautomat führt feste Regeln aus, während ein trainierter Spamfilter Modellparameter aus Beispielen anpasst. Es gibt dennoch auch regelbasierte KI; 'automatisch' ist nicht gleich 'KI'.» Wer sein Kriterium vom Anfang ändert oder präzisiert, hat die Frage gut genutzt.

## 1 · Drei Lernarten anhand von Links erkunden (Doppellektion 1)

Beim **überwachten Lernen** trainiert ein Modell mit Beispielen, zu denen die richtige Antwort (das Label) bekannt ist. **Im Smiley-Spiel** sind das «fröhlich» und «traurig»; das System wurde bereits mit Beispielen trainiert. Eine falsche Vorhersage zeigt, dass neue Zeichnungen von den Trainingsbeispielen abweichen können. Die SuS trainieren das Modell durch das Zeichnen nicht selbst.

Beim **unüberwachten Lernen** sucht das System Gruppen oder Muster ohne vorgegebene Klassenlabels. **K-Means** ordnet Punkte dem jeweils nahen Mittelpunkt zu und verschiebt diese Mittelpunkte in den folgenden Schritten. Die Gruppierung hängt auch von der Startkonfiguration ab.

Beim **verstärkenden Lernen** werden Handlungen anhand ihrer Folgen bewertet. **NIM** veranschaulicht, wie Gewinn oder Verlust und die daraus folgende Rückmeldung die Wahl späterer Züge beeinflussen können. Nicht behaupten, die KI habe sich verbessert, ohne eine beobachtete Veränderung zu beschreiben.

**Vergleich im Antwortfeld:** Smiley-Spiel → beschriftete Trainingsbeispiele (überwacht); K-Means → Ähnlichkeit ohne Zielklassen (unüberwacht); NIM → Rückmeldung zu Spielzügen (verstärkend). Entscheidend ist die Art der Information, die beim Lernen zur Verfügung steht.

## 2 · Perzeptron (Doppellektion 2)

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

## 3 · XOR und neuronale Netze (Doppellektion 3)

### Warum XOR ein einzelnes Neuron überfordert

**XOR als neue Schwimmbadregel** (genau eine der Bedingungen Sonne oder Freund:innen trifft zu, Prüfung = 0): Nur (0,1) und (1,0) ergeben 1, die beiden anderen Fälle 0. Eine einzige Gerade kann die Punkte nicht korrekt trennen. Deshalb scheitert ein einzelnes Perzeptron an XOR, egal welche Gewichte es lernt.

### Zwei Grenzen und eine Zwischenschicht

OR und NAND erzeugen zwei gerade Grenzen. Das AND-Ausgabeneuron kombiniert die beiden Ergebnisse. Die Ja-Punkte liegen im gemeinsamen Gebiet. Die SuS erklären dieses Prinzip grafisch; keine zusätzliche Prüfungsbedingung oder Herleitung der Gewichte nötig.

### Ziffernerkennung

Ein handgeschriebenes Ziffernbild hat **64 Pixelwerte** (8 × 8), die versteckte Schicht **16 Neuronen** und der Ausgang **10 Werte** für 0 bis 9. Der höchste Wert bestimmt die Vorhersage, garantiert aber keine Korrektheit. Eine echte Verwechslung muss anhand des gezeigten Bilds erläutert werden. Das Netz lernt überwacht: Zu jedem der 1257 Trainingsbilder ist die richtige Ziffer als Label bekannt, und das Netz vergleicht seine Vorhersage damit. Nur die Ausgabe wird mit dem Label verglichen; die versteckten Neuronen bekommen keine eigenen Labels. Auch die 540 Prüfbilder haben Labels, das Netz lernt aber nicht an ihnen.

### Brücke zum Bildprojekt

«Im Bildprojekt arbeitet ein Netz wie hier, aber mit 1280 statt 2 Eingaben. Die Zahlen berechnet MobileNet, ein fertiges Netz, das sich nicht verändert. Nur das kleine Netz dahinter lernt unsere zwei Klassen, wieder überwacht: vorhersagen, Fehler gegen das Label bewerten, Gewichte anpassen.» Entscheidend ist die Trennung zwischen **fest** (MobileNet) und **lernend** (kleines Netz).

## DL 4–6 · Geführtes Tandemprojekt: Erwartungshorizont

Die folgenden Projektwerte stammen aus dem Commons-Referenzlauf vom 13.12.2026. Im eigenen Projekt tatsächliche Messwerte einsetzen.

### DL 4 · Datenregeln und Planung

Ein Ziffernnetz hat keine Buchstaben-Ausgabe. Training passt Gewichte an, V1 dient der Auswahl, P1/P2 dem unabhängigen Abschlusstest. Dasselbe Exemplar in T1 und P1 wäre ein Datenleck; beim Daten-Notebook ist der Wert mit Kopien daher zu optimistisch.

Reflexion 1: Referenz-Probelauf: Leopard und Jaguar unterscheiden. Ein solches Netz könnte beim Vorsortieren von Wildtieraufnahmen helfen, müsste aber mit weiteren unabhängigen Daten geprüft werden. B könnte auf V1 besser abschneiden, weil die Trainingsbilder aus T1 und T2 stammen. Bei den automatisch gebildeten Referenzgruppen ist die Exemplaridentität nicht geprüft; ein Unterschied beweist keinen Effekt der Exemplarvielfalt.

Reflexion 2: Commons-Referenz: 40 Leopard- und 40 Jaguar-Fotos, je 8 pro Klasse und Gruppe T1, T2, V1, P1, P2. 32 Trainingspool, 16 Validierung, 32 Abschlusstest. Bilddateien getrennt; Identität einzelner Tiere nicht geprüft. Wikimedia Commons; Autor, Lizenz, Datei und Quellen-URL stehen je Foto in den Referenz-JSONs. Aufnahmebedingungen variieren; es sind keine eigenen Fotos.

### DL 5 · A/B, Test und Fazit

Beispiel für eine Parameterwahl: 16 Neuronen als überschaubare Netzgrösse, Lernrate 0.003 als vorsichtiger Ausgangspunkt, Startwert 11 vorab gewählt. Eigene Werte und Begründung eintragen. Der historische Referenzlauf mit drei Startwerten verwendete noch startwertabhängige Bildauswahlen; die neuen Stabilitätswerte dürfen deshalb abweichen.

MobileNet bleibt unverändert und liefert Merkmale; nur das kleine Netz lernt anhand der Labels. Beide Varianten erhalten gleich viele Bilder, dieselben Einstellungen und dieselbe Validierung. Nur die Vielfalt der Exemplare unterscheidet sich.

Reflexion 3: Gemessener Referenzlauf vom 13.12.2026, Startwert 11: A 8/16 (50 %), B 10/16 (62,5 %) auf V1; beide Training 100 %. Gleiche Bildzahl, Netz, Epochen, Startwert und V1. Der Abstand zwischen Training und V1 zeigt, dass gute Trainingswerte keine guten Vorhersagen auf neuen Bildern garantieren. B vor der Testeinsicht gewählt: 10 statt 8 V1-Bilder richtig. Zwei Bilder Unterschied sind kein belastbarer Nachweis; die nicht geprüfte Exemplaridentität und mögliche Einflüsse von Licht oder Hintergrund bleiben Grenzen.

Reflexion 4: Gemessener Referenzlauf: B 16/32 = 50 % auf P1/P2. Gegenüber V1 (62,5 %) 12,5 Prozentpunkte weniger. Erst nach der Wahl testen, danach nicht optimieren. Die Datenaufteilung ist getrennt, die Identität der Tiere aber nicht geprüft. Im Referenz-Nachlauf mit scikit-learn 1.8.0: Testbild 0, P2, Leopard → Jaguar (82 %); Testbild 3, P2, Jaguar → Jaguar (79 %); Testbild 13, P2, Leopard → Jaguar (95 %). Hohe Modellwerte garantieren keine richtige Vorhersage. Fell, Licht oder Hintergrund sind mögliche Erklärungen, keine nachgewiesenen Ursachen. Bei eigenen Projekten tatsächliche Bildnummern und Werte einsetzen.

Reflexion 5: B war auf V1 besser, im Abschlusstest lag B aber bei 50 %. Das Referenzbeispiel zeigt Überanpassung bzw. mangelnde Übertragbarkeit, nicht den kausalen Effekt von Exemplarvielfalt. Nächster Versuch: fünf sicher verschiedene Tiere je Klasse mit je acht Bildern sammeln, vergleichbare Aufnahmebedingungen und unabhängige Gruppen sicherstellen. Dieselbe Bildzahl und dieselben Netzeinstellungen beibehalten.

### DL 6 · Fachgespräch und Fremdmodell

Leitfragen: Was lernt? Warum ist der Vergleich fair? Was zeigen V1 und P1/P2? Was bedeuten die eigenen Vorhersagen und Grenzen?

Referenzbeispiel: Instrumente-Referenzlauf (13.12.2026): Violine/Bratsche, 80 Fotos, 8 pro Klasse und Gruppe; Exemplaridentität nicht geprüft. V1 A 7/16, B 8/16, B vor Test gewählt, P1/P2 B 14/32. Mit Startwert 11 und Originalbegründung reproduzieren; Abweichungen offen dokumentieren. Referenzlauf: 38 von 40 Leoparden und alle 40 Jaguare werden als Bratsche ausgegeben. Ein möglicher Einfluss ist der Hintergrund; das müsste mit kontrollierten neuen Bildern überprüft werden. Das Instrumentemodell kennt nur Violine/Bratsche. Bei Leopard/Jaguar fehlt das richtige Label unter den möglichen Ausgaben. Die Trennschärfe von 52,5 % ist keine Trefferquote für Wildtiere. Die Fremdauswertung bleibt unbenotet.

## 7 · Sprachmodelle (Doppellektion 7)

### Papierexperiment, Papagei und Soekia

**Mögliche Beobachtung:** Vier sichtbare Wörter ergeben oft einen nachvollziehbareren Satz als zwei, aber selbst längerer Kontext verhindert Widersprüche nicht.

**Beispiel für eine problematische Fortsetzung, nicht als echtes Soekia-Ergebnis ausgeben:** «Eine Person ist zuerst 20 und später 80 Jahre alt.» Grammatik und Plausibilität beweisen keine Faktentreue. Die echten Texte aus den Versuchen sind im Protokoll zu dokumentieren.

**Grenzen des vereinfachten Papageis:** sehr kurzer Kontext; seltene oder ungesehene Wortfolgen sind kaum abgedeckt. Er zählt Häufigkeiten, während heutige neuronale Sprachmodelle die Vorhersage aus **gelernten Gewichten und vielen Schichten** berechnen und typischerweise mit **Tokens** arbeiten.

**Turing-Test:** Ein menschlich wirkender Chat ist kein Beweis für menschliches Denken oder Bewusstsein. Hinweise müssen aus dem tatsächlichen Gespräch stammen.

**Festhalten:** «Mehr Kontext kann Texte verständlicher machen, garantiert aber keine korrekten Tatsachen. Wichtige Behauptungen brauchen eine unabhängige Prüfung.»

## 8 · KI und Gesellschaft (Doppellektion 8)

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

Wichtiger als der genaue Wortlaut sind **Fachrichtigkeit, eigene Belege, alternative Erklärungen und ehrliche Grenzen**. Die 1. Klasse erhält maximal **30 Punkte** (12 gemeinsam, 18 individuell); die Fremdmodellprüfung ist unbenotet.
