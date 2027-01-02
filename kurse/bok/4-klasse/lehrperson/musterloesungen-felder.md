# 4. Klasse · Feldgenaue Musterlösungen

**Nur für Lehrpersonen.** Zu jedem in der Kursseite gespeicherten Antwortfeld steht unten eine mögliche Antwort. Die Kennung in der linken Spalte ist die technische Journal-/Antwortkennung und erleichtert den Abgleich mit ZIP-Dateien. **Alle Zahlen, Namen, Filmfortsetzungen und Beobachtungen ohne Originalnachweis sind frei erfundene didaktische Beispiele**, keine tatsächlich ausgeführten Notebooks und keine echten Projektmessungen. Bei offenen Fragen gelten andere fachlich begründete Antworten ebenso. Bei Videoaufgaben müssen Lernende den tatsächlichen Film und die echte Zeitmarke belegen. Versteckte Alt-Felder und weitere Übungen sind nur der Vollständigkeit halber dokumentiert.

## DL 1 · KI, Beispiele und Grenzfälle

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `dl1_regeln_automat` | Regelbasiert: Ein fest programmiertes Guthaben und ein Knopfdruck steuern die Ausgabe; keine Anpassung aus Daten. |
| `dl1_regeln_uebersetzung` | Lernt aus Daten: Das beschriebene Übersetzungsmodell wurde mit Satzpaaren trainiert. |
| `dl1_regeln_ampel` | Regelbasiert: Sie wiederholt einen festen Zeitplan und lernt nicht. |
| `dl1_regeln_gesicht` | Lernt aus Daten: Das Bildmodell wurde anhand von Beispielen trainiert. |
| `dl1_begriffe_ampel` | Keine KI. |
| `dl1_begriffe_schach` | Regelbasierte KI. |
| `dl1_begriffe_spam` | Maschinelles Lernen (hier ausdrücklich ohne tiefes Netz). |
| `dl1_begriffe_bilder` | Deep Learning. |
| `dl1_begriffe_text` | Generative KI. |
| `ki_zeitstrahl` | Frühe symbolische Systeme nutzten handformulierte Regeln; tiefe neuronale Netze lernen viele Merkmale aus Beispieldaten. Regeln bleiben etwa bei Sicherheitsprüfungen wichtig. Die Meilensteine zeigen keinen vollständigen Ersatz von Regeln durch Lernen. |
| `typ_bsp_1` | Früheres Feld: regelbasiertes Schachprogramm. |
| `typ_1` | Frühere Kategorie: regelbasierte KI. |
| `typ_bsp_2` | Früheres Feld: trainierter Spamfilter. |
| `typ_2` | Frühere Kategorie: maschinelles Lernen. |
| `typ_bsp_3` | Früheres Feld: Tierbildklassifikator. |
| `typ_3` | Frühere Kategorie: Deep Learning. |
| `typ_bsp_4` | Früheres Feld: textgenerierendes Sprachmodell. |
| `typ_4` | Frühere Kategorie: generative KI. |
| `begriffe` | Kriterium (Beispiel): Ein System ist intelligent, wenn es eine Aufgabe löst, für die ein Mensch Intelligenz einsetzen müsste, und mit Neuem zurechtkommt. Eine zeitgesteuerte Ampel führt feste Regeln aus und lernt nicht, sie ist keine KI. Ein Schachprogramm mit festen Regeln kann regelbasierte KI sein, lernt aber nicht aus Daten; ein Spamfilter mit gelerntem Entscheidungsbaum passt sein Modell anhand von Beispielen an. Nicht jedes automatisch arbeitende Programm ist also eine KI. Offen bleibt, wie man bei Grenzfällen KI sinnvoll abgrenzt. |

## DL 2 · Lernen aus Daten

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `wissen_akinator` | Beobachtungen können abweichen. Mögliche Belege: Er rät auch seltene Figuren, die niemand in eine feste Fragenliste geschrieben hätte; bei mehrfach falschem Raten fragt er nach dem Namen der Figur und erweitert seine Datenbank; er nutzt Erfahrungen früherer Spielender. Wie er genau arbeitet, ist nicht öffentlich; die Aussage «lernt aus früheren Spielen» stützt sich auf die Beschreibung des Anbieters und auf Beobachtungen. |
| `lernend_daten` | Vermutlich aus Filmmerkmalen, Nutzendenbewertungen und ihren Mustern; die genaue Implementierung bleibt ohne Dokumentation offen. |
| `lernart_sicherung` | Beispiel: Ein Musikdienst empfiehlt Lieder. Lernsignal: Rückmeldung (angehört, übersprungen, «Gefällt mir») oder Ähnlichkeit (Menschen mit ähnlichem Geschmack). Erkennbar daran, dass die Empfehlung aus früheren Daten entsteht und nicht aus einer festgelegten Regel. Labels nur, wenn die Lieder vorher beschriftet wurden. Mehrere Antworten sind richtig, wenn das Lernsignal begründet ist; bewertet wird die Begründung, nicht der Name der Lernart. |

## DL 3 · Neuron und Protokoll

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `iris_richtig` | Beispielwert: 27 von 30; echte Notebook-Ausgabe übernehmen. |
| `iris_gewicht` | Abhängig vom trainierten Versuch; das Merkmal mit dem grösseren Betrag des gelernten Gewichts eintragen und die Ausgabe nennen. |
| `perzeptron` | Beim Entscheiden bleiben Gewichte und Bias gleich; das Neuron berechnet die Ausgabe. Beim überwachten Lernen wird die Ausgabe mit dem bekannten Ziel verglichen und bei einem Fehler werden Gewichte und Bias korrigiert. In diesen Parametern steckt das Gelernte. |

## DL 4 · XOR und Ziffern

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `xor_warum` | Beispiel: Beim Wechsel von OR zu XOR mit w₁ = w₂ = 1 und b = −0,5 bleibt die Gerade gleich; (1,1) wird falsch. Beste mögliche Trefferzahl: 3 von 4, z. B. mit denselben Parametern. Eigene Einstellungen können abweichen. Gewichte und Bias verändern Lage oder Richtung der Grenze, aber keine einzelne Gerade trennt alle XOR-Zielpunkte. |
| `netz_schwimmbad_grenzen` | Bei Änderung eines Gewichts verändert sich der Einfluss der entsprechenden Eingabe; die Entscheidungsgrenze kann sich drehen oder verschieben. Eine Änderung des Bias verschiebt die Grenze parallel, solange die Gewichte gleich bleiben. Dadurch können einzelne der vier Eingabefälle auf der anderen Seite liegen und eine andere Ausgabe erhalten. Beispiel: Bei OR mit w₁ = w₂ = 1 verschiebt ein Bias von −0,5 auf −1,5 die Grenze so, dass nur noch (1,1) eine 1 ergibt. Bei P = 1 liefert «Keine Prüfung» eine 0; die Schwimmbad-Ausgabe bleibt Nein. Beobachtungen aus dem eigenen Versuch können abweichen. |
| `xornetz_1` | Beispiel: 3 von 4; der konkrete Notebooklauf zählt. |
| `xornetz_2` | Beispiel: 4 von 4; der konkrete Notebooklauf zählt. |
| `xornetz_4` | Beispiel: 4 von 4; der konkrete Notebooklauf zählt. |
| `xornetz_start` | Nein; das Ergebnis kann mit anderen Startwerten variieren. |
| `xornetz_beob` | Beispielsweise genügten 2 versteckte Neuronen bei einem Startwert; bei einem anderen scheiterte das Training. Ergebnisse nur als Beobachtung eines konkreten Laufs deuten. |
| `netze` | OR schliesst (0,0) aus, NAND schliesst (1,1) aus. AND verbindet die beiden Teilentscheidungen: Nur im gemeinsamen Ja-Gebiet liegt die Ausgabe 1. So entsteht ein Streifen mit zwei Grenzen statt einer einzelnen Geraden. Bei P = 1 verhindert das Zwischenneuron «Keine Prüfung» die Ja-Ausgabe. |
| `projekt_bereit_check` | Brücke: MobileNet bleibt fest und liefert 1280 Zahlen je Foto; nur das kleine Netz lernt (Gewichte und Bias), Eingaben und Ausgabeklassen bleiben. Die richtige Antwort kennt es aus dem Label, der Klasse jedes Fotos (überwachtes Lernen). Vorschau (Raten erlaubt): Die Testbilder müssen bis zum Schluss ungeöffnet bleiben, sonst sind sie keine neuen Daten. Das wird in DL 5 genau geklärt. Offene Frage zum Beispiel: Wie erkennt man ein Datenleck bei fast gleichen Bildern? |
| `zif_2` | Beispiel: 55 %; Notebookwert einsetzen. |
| `zif_4` | Beispiel: 69 %; Notebookwert einsetzen. |
| `zif_8` | Beispiel: 77 %; Notebookwert einsetzen. |
| `zif_16` | Beispiel: 88 %; Notebookwert einsetzen. |
| `zif_32` | Beispiel: 91 %; Notebookwert einsetzen. |
| `zif_brauchbar` | In diesem frei erfundenen Zahlenbeispiel 16 Neuronen (erstmals mindestens 80 %); im eigenen Lauf kann die Grenze anders liegen. |
| `zif_verw_a` | Beispiel: tatsächliche Ziffer 8. |
| `zif_verw_b` | Beispiel: vorhergesagte Ziffer 3. |
| `zif_beob` | Die handschriftliche 8 könnte wegen einer offenen Schlaufe ähnlich wie eine 3 wirken. Nur auf eine tatsächlich angezeigte Verwechslung beziehen. |
| `netze_ziffern` | Das 8×8-Bild liefert 64 Eingaben, die verborgene Schicht umfasst z. B. 16 Neuronen, der Ausgang 10 Ziffern. Gewichte wurden aus Trainingsbeispielen gelernt: Zu jedem Bild war die richtige Ziffer als Label bekannt (überwachtes Lernen), und das Netz verglich seine Vorhersage damit. Unbekannte Testbilder prüfen die Übertragung. |

## DL 5–8 · Datenlernen, eigenes Tandemjournal und Fremdprüfung

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `projekt_datencheck` | 1. V1 für den A/B-Vergleich. 2. P1 und P2 für den unabhängigen Abschlusstest nach der Wahl. 3. Nein: Dieselbe Person in T2 und P2 wäre ein Datenleck; neue Personen verwenden. |
| `datenleck_versuch` | Beispiel (100 Trainingsbilder): mit Kopien etwa 96 %, mit neuen Bildern etwa 84 %; bei 40 Bildern etwa 100 % gegen 67 %, bei 400 etwa 96 % gegen 94 %. Der Wert mit Kopien misst das Wiedererkennen bekannter Bilder, nicht das Lernen; je weniger Trainingsbilder, desto stärker täuscht das Leck. Die Zahlen können abweichen, die Richtung nicht. |
| `names` | Beispiel: Mia Muster · Luca Beispiel (fiktive Namen). |
| `class` | Referenz-Probelauf · Leopard/Jaguar |
| `purpose` | Referenz-Probelauf: Das Modell soll Leoparden und Jaguare auf Fotos unterscheiden. |
| `purpose_use` | Es könnte beim Vorsortieren von Wildtieraufnahmen helfen. Beispiel für einen Grenzfall: Ein Tier ist teilweise verdeckt und die Fellzeichnung kaum sichtbar; das Netz entscheidet sich trotzdem für eine der beiden Klassen. Vor einem Einsatz müsste es mit weiteren unabhängigen Daten geprüft werden. |
| `hypothesis` | B könnte auf V1 besser abschneiden, weil die Trainingsbilder aus T1 und T2 stammen. Bei den automatisch gebildeten Referenzgruppen ist die Exemplaridentität nicht geprüft; ein Unterschied beweist keinen Effekt der Exemplarvielfalt. |
| `hypothesis_plan` | Beispiel (fiktiv): Daten und Datenplan, A/B-Vergleich und Auswahl, Abschlusstest, Fazit. Mia verantwortet Daten und Quellen, Luca das Notebook; das Journal entsteht gemeinsam. Eine Lektion bleibt als Reserve für Probleme und Sicherung. |
| `groups` | Die Referenzbilder stammen aus Wikimedia Commons und wurden automatisch auf die Gruppen T1, T2, V1, P1 und P2 verteilt; die Identität der Tiere ist nicht gesichert. Bei eigenen Fotos konkrete Exemplare und Herkunft nennen. |
| `groups_separation` | Die Dateien sind in Trainings-, Validierungs- und Testgruppen getrennt, denn nur eine unabhängige Aufteilung erlaubt eine aussagekräftige Prüfung der Übertragbarkeit. Licht, Perspektive und Hintergrund variieren. Für Wildtierbilder ist kein Einverständnis abgebildeter Personen nötig. |
| `sources` | einzelne Quellen-URLs und Lizenznachweise aus der Referenzdatei. |
| `data_limits` | Beispiel: Licht, Hintergrund und Perspektive unterscheiden sich von Bild zu Bild, und die Fellzeichnungen sind ähnlich. Die Referenzgruppen wurden automatisch gebildet; ob Tiere in mehreren Gruppen vorkommen, ist nicht gesichert. |
| `data_limits_shortcut` | Das Netz könnte Hintergrund oder Licht statt Merkmale des Tiers mit der Klasse verbinden. |
| `data_limits_effect` | Vor einem anderen Hintergrund oder bei anderem Licht könnte es Leoparden und Jaguare häufiger verwechseln. |
| `comparison` | Beim Parametervergleich eine konkrete Änderung und ihre beobachtete Wirkung auf Lernfehler und V1 erklären; die Resultate der neuen Erkundung sind hier nicht vorweggenommen. 16 Neuronen und Lernrate 0.003 sind ein plausibler Ausgangspunkt, aber keine erwiesene optimale Wahl. |
| `comparison_gap` | Historischer Referenzlauf: A und B erreichen 100 % im Training, auf V1 jedoch 50 % bzw. 62,5 %. Das spricht für begrenzte Übertragbarkeit. |
| `comparison_activation` | V1-Bild 0 (Leopard) wurde in einem lokalen Nachlauf von B mit 59 % als Jaguar eingeordnet. MobileNet liefert feste Merkmale; das kleine Netz lernt Gewichte und Bias. Eine Aktivierung entsteht aus den gewichteten Eingaben und ReLU, ist aber kein eindeutiger Nachweis für ein sichtbares Fellmerkmal. Eigene konkrete Lernkurven und Bildwerte einsetzen. |
| `selection` | Die drei Startwerte mit identischer Trainingsbildauswahl aus dem eigenen Notebook vergleichen: Bleibt der Vorteil bestehen oder ändert sich die Reihenfolge? Ein wechselnder Vorteil spricht gegen eine robuste Aussage. Die historische Messung verwendete bei weiteren Startwerten andere Bildauswahlen; daraus keine neuen Stabilitätswerte ableiten. |
| `selection_fairness` | Trainingsbildauswahl und Netzparameter müssen gleich bleiben, damit Unterschiede nicht zugleich durch andere Bilder oder Einstellungen entstehen. |
| `selection_alternative` | Auch ähnliche Hintergründe oder Beleuchtung können V1 beeinflussen. Die konkrete Modellwahl und Begründung stehen im Notebook. |
| `test` | Im historischen Referenzlauf fällt B von 62,5 % auf V1 auf 50 % im Test. Die getrennten P1- und P2-Werte aus dem eigenen Notebook nennen. Unterschiede könnten an den abgebildeten Tieren, am Licht oder am Hintergrund liegen; weil sich mehrere Bedingungen zugleich ändern und die Gruppen klein sind, lässt sich keine Ursache eindeutig belegen. |
| `test_transfer` | Das Ergebnis spricht gegen eine zuverlässige Übertragbarkeit auf neue Bilder. |
| `test_independence` | P1/P2 bleiben bis zur Wahl unbenutzt, damit sie nicht indirekt die Einstellung oder Auswahl bestimmen. Nach der Testeinsicht würde weiteres Optimieren diesen unabhängigen Nachweis entwerten. |
| `examples` | Im lokalen Referenz-Nachlauf wird Testbild 3 (Jaguar) richtig als Jaguar mit 79 % erkannt, Bild 13 (Leopard) hingegen mit 95 % als Jaguar. Eigene Bilder konkret vergleichen. |
| `examples_causes` | Beobachtet sind die Vorhersagen und Modellwerte. Eine ähnliche Fellzeichnung, Perspektive oder Hintergrund könnten eine Ursache sein; anhand der Werte allein lässt sich das nicht feststellen. Sichtbare Eigenschaften der eigenen Bilder beschreiben und Vermutungen als solche kennzeichnen. |
| `examples_confidence` | Ein hoher Modellwert zeigt nur, wie stark das Netz eine Klasse bevorzugt, nicht ob sie stimmt: Das falsch erkannte Bild 13 erhält sogar den höheren Wert als das richtig erkannte Bild 3. |
| `limits` | Verdeckte Tiere, Nachtaufnahmen oder andere Kameras wurden nicht gezielt geprüft; eine sichere Artbestimmung würde weitere unabhängige Tests erfordern. |
| `conclusion` | Der Vorteil von B auf V1 reicht angesichts von 50 % im Test nicht aus, um zuverlässige Übertragbarkeit oder einen kausalen Effekt von Exemplarvielfalt zu behaupten. Das Netz ist keine verlässliche Artbestimmung. |
| `conclusion_followup` | Bei gesicherter Exemplaridentität gezielt den Hintergrund zwischen den Gruppen kontrollieren, Bildzahl, Netzparameter und Datenrollen konstant halten und auf neuen Exemplaren prüfen. |
| `conclusion_criterion` | Bleibt der Vorteil von B bestehen, stützt das die Erklärung durch Bildvielfalt; verschwindet er, war der Hintergrund eine plausible alternative Erklärung. |
| `contribution` | Beispiel (fiktiv): Mia kontrollierte Daten und Quellen, Luca den Notebook-Lauf; die Ergebnisse wurden gemeinsam geprüft. |
| `contribution_changes` | Beispiel (fiktiv): Weil die Bildauswahl länger dauerte, nutzten wir die Zeitreserve. Nach dem Lauf zu A tauschten wir die Rollen. |
| `ki_nutzung` | Beispiel für die Dokumentation: Kursnotebook und Glossar verwendet; nur eigene Beobachtungen und tatsächliche Messwerte übernommen. |
| `reproduktion` | Instrumente-Referenzlauf (13.12.2026): Violine/Bratsche, 80 Fotos, 8 pro Klasse und Gruppe; Exemplaridentität nicht geprüft. V1 A 7/16, B 8/16, B vor Test gewählt, P1/P2 B 14/32. Mit Startwert 11 und Originalbegründung reproduzieren; Abweichungen offen dokumentieren. |
| `fremd_erwartung` | «Es rät nur» oder «teilweise» – Vermutung vor dem Versuch; jede begründete Erwartung zulässig. |
| `fremd_c_1` | 2 |
| `fremd_c_2` | 38 |
| `fremd_d_1` | 0 |
| `fremd_d_2` | 40 |
| `fremd_trenn` | 52,5 % |
| `fremd_wert` | 84,9 % |
| `fremd_zuordnung` | C (Apfel) → ursprüngliche Klasse 1 Gabel; D (Birne) → ursprüngliche Klasse 2 Löffel. Nur eine rechnerische Ausgabenzuordnung, keine neue Klassifikation. |
| `fremd_trennt` | Unklar; Form, Farbe, Hintergrund und Beleuchtung sind Hypothesen. |
| `fremd_warum` | Referenzlauf: 38 von 40 Leoparden und alle 40 Jaguare werden als Bratsche ausgegeben. Ein möglicher Einfluss ist der Hintergrund; das müsste mit kontrollierten neuen Bildern überprüft werden. |
| `fremd_grenze` | Das Instrumentemodell kennt nur Violine/Bratsche. Bei Leopard/Jaguar fehlt das richtige Label unter den möglichen Ausgaben. Die Trennschärfe von 52,5 % ist keine Trefferquote für Wildtiere. |
| `fremd_rueckmeldung` | Exemplaridentität der Referenzgruppen nicht geprüft. Die Testleistung von 43,75 % zeigt Grenzen. Neue unabhängige Instrumente und kontrollierte Hintergründe prüfen. |
| `fremd_name_1` | Mia Muster (fiktiv). |
| `fremd_reflexion_1_test` | Instrumentemodell: Test 14/32. Wildtierbilder: Trennschärfe 52,5 %, mittlerer Modellwert 84,9 %, keine Wildtier-Trefferquote. |
| `fremd_reflexion_1_grenzen` | Neue Violinen und Bratschen können innerhalb der gelernten Klassen getestet werden. Wildtiere haben kein passendes Ausgabelabel. Hohe Modellwerte zeigen keine zuverlässige Erkennung. |
| `fremd_reflexion_1_repro` | Original V1/B 8/16, P1/P2 14/32; Nachlauf mit Startwert 11 vergleichen und Abweichungen dokumentieren. |
| `fremd_reflexion_1_transfer` | Neue unabhängige Instrumente unter kontrollierter Beleuchtung testen. |
| `fremd_name_2` | Luca Beispiel (fiktiv). |
| `fremd_reflexion_2_test` | Leopard: 2 Violine, 38 Bratsche; Jaguar: 0 Violine, 40 Bratsche. Kein korrektes Wildtierlabel möglich. |
| `fremd_reflexion_2_grenzen` | Das Modell gibt selbst bei Leoparden und Jaguaren Instrumenteklassen aus. Ein weiterer Versuch mit neuen unabhängigen Bildern und kontrolliertem Hintergrund könnte mögliche Abkürzungen prüfen. |
| `fremd_reflexion_2_repro` | Die Originalwahl B bleibt unverändert; V1 und Test mit Originaldaten und Startwert 11 nachvollziehen. |
| `fremd_reflexion_2_transfer` | Neue unabhängige Instrumente mit verschiedenen vergleichbaren Hintergründen testen. |

## DL 9 · Sprachmodelle

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `pst_beob` | Mit mehr Kontext passt die Fortsetzung möglicherweise besser; «Der Mond besteht aus Käse» kann sprachlich plausibel wirken und ist trotzdem falsch. |
| `turing_eindruck` | Beispiel: Ich vermutete einen Chatbot. |
| `turing_richtig` | Beispiel: «Ja»; erst nach der Auflösung eintragen. |
| `turing_hinweise` | Wiederholte allgemeine Aussagen und fehlender Bezug auf Rückfragen; echte Chatbelege verwenden. |
| `netz_kennt` | Nein, wenn die betreffende Wortfolge nie in der kleinen Papagei-Tabelle vorkam. |
| `netz_warum` | Ein neuronales Netz kann aus gelernten Gewichten Muster auf neue Wortfolgen übertragen. |
| `netz_wahr` | Nein; Wortvorhersage ist keine unabhängige Faktenprüfung. |
| `sprache_pruefen` | Ich prüfe KI-Aussagen, indem ich eine unabhängige zweite Quelle (Fachseite, Behörde, Lexikon) suche und die Aussage mit eigenem Wissen oder Daten vergleiche. Ein Sprachmodell kann das nicht leisten, weil es nur das wahrscheinlichste nächste Wort berechnet und nicht prüft, ob die Aussage stimmt; ein sicherer Ton oder ein hoher Prozentwert ist kein Beleg. |

## DL 10 · KI und Gesellschaft

| Antwortfeld | Beispielantwort / Erwartungshorizont |
|---|---|
| `video_beispiel` | Nur ein wirklich im angesehenen Video genanntes Beispiel eintragen, z. B. Bewerbungsverfahren, FALLS dort gezeigt. |
| `video_zeit` | Original-Zeitmarke beim Ansehen notieren (z. B. mm:ss), keine Zeitmarke erfinden. |
| `video` | Falls im Video belegt: Auswahlverfahren benachteiligt Menschen → verzerrte historische Daten → unabhängige Überprüfung, Einspruch und Wirkungskontrolle. |
| `wmd_video_o` | Videoabhängig: «hoch», falls Entscheidungsweg nicht nachvollziehbar; mit Filmbeleg. |
| `wmd_video_s` | Videoabhängig: «hoch» bei grosser Reichweite; mit Beleg. |
| `wmd_video_d` | Videoabhängig: «hoch» bei konkreten Schäden; mit Beleg. |
| `wmd_video_u` | Videoabhängig: «WMD» nur wenn Opazität, Reichweite und Schäden belegt sind; sonst «unklar». |
| `wmd_fall_wahl` | Kreditentscheidungen (selbst erdachter Musterfall). |
| `wmd_fall_o` | Hoch: Betroffene sehen die Gewichtung nicht. |
| `wmd_fall_s` | Hoch: Viele Kreditanträge werden automatisiert beurteilt. |
| `wmd_fall_d` | Hoch: ungerechte Ablehnungen können Schaden verursachen. |
| `wmd_fall_u` | Im entworfenen Fall eine WMD, sofern alle drei Kriterien nachgewiesen werden. |
| `wmd_bild_o` | Niedrig: unser kleines Schulprojekt ist transparent dokumentiert. |
| `wmd_bild_s` | Niedrig: keine massenhafte Anwendung. |
| `wmd_bild_d` | Niedrig: beim Schulversuch keine kredit- oder berufsrelevanten Folgen. |
| `wmd_bild_u` | Keine WMD im beschriebenen, nicht öffentlich eingesetzten Schulversuch. |
| `wmd_begruendung` | Unser Bildprojekt betrifft nur einen kleinen, kontrollierten Versuch, ohne massenhafte schädliche Entscheidungen. Für das Video fehlen ohne konkrete Beobachtung gegebenenfalls Angaben zu Reichweite und Schäden. |
| `these_vorher` | Eher Zustimmung (Beispielposition). |
| `these_nachher` | Stimme nicht zu: gleiche Regeln garantieren bei ungleichen Ausgangsdaten keine Fairness. |
| `these_begruendung` | Gleiche Regeln sind nicht automatisch fair: Historisch verzerrte Trainingsdaten können durch identische Modellregeln Benachteiligung fortschreiben; im Kreditfall erhalten Personen aus einem Quartier schlechtere Konditionen, nur weil das Wohngebiet als Stellvertreter dient. |
| `rueck_best` | Der Rückkopplungskreislauf half mir, Ursache und Wirkung zu unterscheiden. |
| `rueck_wunsch` | Noch einen kurzen, überprüfbaren Praxisfall mit Einspruchsmöglichkeiten besprechen. |

