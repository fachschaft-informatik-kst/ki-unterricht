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
| `class` | Beispiel: 4a · Apfel oder Birne? |
| `purpose` | Wir unterscheiden Äpfel und Birnen auf Fotos (unsere zwei Labels: «Apfel» und «Birne»). Nützlich etwa als Demonstration einer Sortierhilfe; bei ungewöhnlichen Sorten kann sie irren. |
| `hypothesis` | Wir vermuten, dass B mit zwei Fruchtexemplaren je Klasse besser generalisiert. DL5: Datenplan, Abnahme der Exemplarliste, erste Fotos; DL6: Import und A/B; DL7: Auswertung, Test, ZIP. Mia sammelt und dokumentiert, Luca prüft Daten/Notebook; beide kontrollieren gemeinsam. Reserve für fehlerhafte Aufnahmen. |
| `groups` | Apfel/Birne je 8 Fotos: T1 Apfel A1/Birne B1; T2 A2/B2; V1 A3/B3; P1 A4/B4; P2 A5/B5. Insgesamt 2×5×8=80 Bilder: 32 Trainingspool, 16 V1, 32 P1/P2; kein Exemplar doppelt in zwei Gruppen. |
| `sources` | 80 selbst fotografierte Fotos mit Zustimmung der Eigentümer. Je 8 Ansichten pro Frucht, vergleichbares Licht, gleicher Tisch und wechselnde Perspektiven. Pro Gruppe anderes Fruchtexemplar; Bildnamen und Quellen in der JSON vermerkt. |
| `data_limits` | Nur fünf Exemplare je Klasse, möglicherweise ähnlicher Hintergrund oder ähnliche Sorten. Das Netz kann Farbe oder Beleuchtung statt Fruchtform nutzen. Beispiel: Auf mehreren Birnenbildern ist derselbe dunkle Tisch zu sehen. Das ist eine Beobachtung; ob der Tisch die Vorhersage beeinflusst, ist eine Vermutung. Das Netz könnte diese Abkürzung lernen und bei anderen Hintergründen irren. |
| `comparison` | REINES ZAHLENBEISPIEL: A 11 von 16 (68,75 %), B 14 von 16 (87,5 %) auf V1; Unterschied 3 Bilder. Im Training lagen beide nahe 100 %: Das Netz kennt die Trainingsbilder, V1 zeigt neue Exemplare. Der Abstand zwischen Training und V1 zeigt, wie viel das Netz nur wiedererkennt; er ist bei A grösser (etwa 31 gegen 13 Prozentpunkte) und deutet auf Überanpassung hin. Ein V1-Bild der Birne B3 wurde von A als Apfel und von B als Birne vorhergesagt. Gleich blieben Bildzahl, Netz, Epochen, Startwert und V1; sonst wäre unklar, ob die Vielfalt oder etwas anderes den Unterschied macht. V1 ist nur ein Exemplar je Klasse: Licht, Zufall oder genau diese Exemplare können die Differenz ebenfalls erklären. Zusätzliches illustratives Beispiel (keine gemessenen Projektwerte): V1-Bild 0, Label Birne, Variante B: Merkmal 2 = 0,04, Merkmal 8 = 0,00, Neuron 4 aktiviert mit 0,31; Klassenwerte Apfel 18 %, Birne 82 %. Die Merkmale sind feste normierte Eingaben, Aktivierungen entstehen aus gewichteter Summe und ReLU, die Klassenwerte aus dem trainierten Netz. Lernfehler A beispielsweise 0,69 → 0,12, B 0,69 → 0,10; er kann sinken, weil Gewichte/Bias angepasst werden. Ein kleiner Lernfehler beweist keine gute Generalisierung. Alle Zahlen durch die eigenen Ausgaben ersetzen. |
| `selection` | Vor Einsicht in P1/P2 wählen wir B wegen 14 statt 11 korrekten V1-Bildern (3 Bilder Unterschied, mehr als die Faustregel von zwei). Bei den Startwerten 11, 22 und 33 lag B in zwei Läufen vorn und in einem gleichauf; die Reihenfolge blieb also meist gleich (Zahlenbeispiel). Das beweist nicht, dass B bei beliebigen Früchten besser ist; V1 hat nur ein Exemplar je Klasse, und Zufall bleibt eine andere Erklärung. Bei Gleichstand oder höchstens zwei Bildern Unterschied: Wir wählen B, weil B die beiden Grenzbilder im Einzelfall richtig vorhersagt; der V1-Wert allein unterscheidet die Varianten nicht. Illustrative V1-Bildzahlen je Startwert: 11: A 11/16, B 14/16; 22: A 12/16, B 13/16; 33: A 13/16, B 13/16. Die Rangfolge ist nicht überall eindeutig. |
| `test` | Erst nach dokumentierter Wahl TEST_FREIGEBEN = True; REINES ZAHLENBEISPIEL: B 26 von 32 Testbildern richtig = 81,25 % (P1 und P2 zusammen). P1/P2 erst jetzt, weil ein Test, der die Auswahl beeinflusst hätte, kein unabhängiger Test mehr wäre. Keine Änderung am Modell nach dem Test. Gegenüber 14/16 auf V1 (87,5 %) liegt das Beispieltestergebnis 6,25 Prozentpunkte tiefer. Andere Exemplare oder Aufnahmebedingungen könnten den Unterschied erklären; die kleine Stichprobe erlaubt keine sichere Ursache. |
| `examples` | REINE BEISPIELE: P1/Apfel A4 Bild 02: Apfel → Apfel (richtig); P1/Birne B4 Bild 05: Birne → Apfel (Fehler); P2/Birne B5 Bild 07: Birne → Birne (richtig). Tatsächliche Bild-IDs und Ausgaben ersetzen. Illustrative Modellwerte für die vorherigen drei Beispiele: 91 %, 78 %, 63 %. Die falsche Vorhersage kann trotz hohem Modellwert auftreten. Beobachtung: B4 wurde als Apfel erkannt; Vermutung: rundliche Form oder Hintergrund könnten mitgewirkt haben. Bei fehlerfreiem Test keine Fehler erfinden. |
| `limits` | Hilfreich als Lernbeispiel bei bekannten Früchtearten; nicht verlässlich für beliebige Sorten, schlechte Beleuchtung oder verdeckte Objekte. Eine einzelne Teststichprobe ersetzt keine breit angelegte Prüfung. Unterschieden hat das kleine Netz auf den festen MobileNet-Merkmalen, nicht MobileNet selbst. Hintergrund oder Licht könnten mitgeholfen haben; ein Stresstest mit P2 an einem anderen Ort oder weitere neue Exemplare würden das prüfen. |
| `conclusion` | Im Beispiel spricht V1 für die vielfältigere Trainingsauswahl B, doch der Test beweist keine allgemeine Regel. Nächster Versuch: mehr unabhängige Exemplare und mehrere vorab festgelegte Startwerte, ohne P1/P2 nachträglich zum Optimieren zu benutzen. Konkreter Folgeversuch: bei neuen unabhängigen Exemplaren beide Klassen vor unterschiedlichen, vergleichbaren Hintergründen fotografieren; Netz, Bildzahl, Startwert und Datenrollen konstant halten. Falls ein bisher beobachteter Leistungsabfall bei Hintergrundwechseln erneut auftritt, stützt das die Hintergrund-Hypothese; andernfalls wird sie schwächer. Keine Wiederverwendung der bisherigen P1/P2 zur Optimierung. |
| `contribution` | Mia und Luca wechseln die Rollen: In DL5 sammelt Mia Fotos und Quellenliste, Luca prüft Daten; in DL6 importiert Luca und Mia prüft den Vergleich; in DL7 schreiben beide Reflexion 4–5 und erklären sich gegenseitig das Projekt. Wir mussten zwei unscharfe Fotos neu aufnehmen und eine halbe Etappe verschieben. |
| `ki_nutzung` | Kursnotebook und Glossar als Nachschlagehilfe; eine KI nur, um zwei Sätze der Zusammenfassung sprachlich zu glätten. Alle Zahlen, Beobachtungen und Deutungen stammen aus unserem Versuch; keine generierten Messergebnisse übernommen. |
| `reproduktion` | FREMDES TANDEM – Gabel/Löffel (andere Klassen als unsere Äpfel/Birnen). 1 T1/T2: Klassen Gabel/Löffel; je Gruppe andere Exemplare, 8 Bilder je Klasse und Gruppe, 80 insgesamt. 2 V1: anderes Exemplar als T1/T2. 3 P1/P2: andere Exemplare als T1/T2 und V1; auf möglichen gleichen Tischhintergrund achten; P1/P2 gehört nicht ins Training, sonst wäre das Testresultat kein unabhängiger Test. 4 Originalbeispiel A auf V1 11/16, B 13/16, Wahl B vor dem Test; Nachlauf mit Startwert 11: B 13/16. 5 Originaltest P1/P2 25/32, Nachlauf 25/32. Rückfragen: Sind Beleuchtung und Abstand beider Klassen vergleichbar? Der V1-Unterschied beträgt nur 2 Bilder (nach der Faustregel kein Beleg): Mit welchem Argument wurde B gewählt? Alle Zahlen illustrativ, keine fremden Originalwerte. |
| `fremd_erwartung` | «Es rät nur» oder «teilweise» – Vermutung vor dem Versuch; jede begründete Erwartung zulässig. |
| `fremd_c_1` | 23 (eigene Apfel-Fotos vom fremden Modell als Gabel klassifiziert, Beispiel). |
| `fremd_c_2` | 17 (eigene Apfel-Fotos als Löffel, Beispiel). |
| `fremd_d_1` | 19 (eigene Birnen-Fotos als Gabel, Beispiel). |
| `fremd_d_2` | 21 (eigene Birnen-Fotos als Löffel, Beispiel). |
| `fremd_trenn` | 55 % = (23 + 21) / 80 bei der besseren Zuordnung; ausdrücklich KEINE Trefferquote für Apfel/Birne. |
| `fremd_wert` | Beispiel: 64 % mittlerer Modellwert; in der Realität Notebookwert einsetzen. |
| `fremd_zuordnung` | C (Apfel) → ursprüngliche Klasse 1 Gabel; D (Birne) → ursprüngliche Klasse 2 Löffel. Nur eine rechnerische Ausgabenzuordnung, keine neue Klassifikation. |
| `fremd_trennt` | Unklar; Form, Farbe, Hintergrund und Beleuchtung sind Hypothesen. |
| `fremd_warum` | Beispiel: Ein heller Apfel wurde als Löffel ausgegeben. Vermutung: heller Hintergrund; Test: dieselbe Frucht bei konstantem Motiv vor zwei Hintergründen fotografieren, ohne das Modell neu zu trainieren. |
| `fremd_grenze` | P1/P2 enthält neue Exemplare der gelernten Klassen Gabel/Löffel und erlaubt dafür eine Trefferquote. Äpfel/Birnen kommen in den trainierten Ausgaben nicht vor; 55 % Trennschärfe und 64 % Modellwert belegen keine richtige Apfel-/Birnenerkennung. |
| `fremd_rueckmeldung` | Die fünf Gruppen enthalten im Beispiel voneinander unabhängige Gabeln/Löffel; bei P1/P2 fällt jedoch der gleiche helle Hintergrund auf. Prüft als Nächstes neue Gegenstände vor wechselnden Hintergründen, um Hintergrundeffekte abzuschätzen. |
| `fremd_name_1` | Mia Muster (fiktiv). |
| `fremd_reflexion_1_test` | Beim fremden Gabel/Löffel-Modell wurden P1/P2 beispielhaft zu 25/32 korrekt erkannt; mit unseren Äpfeln/Birnen ergab sich eine Trennschärfe von 55 %, aber keine Apfel-/Birnen-Trefferquote. |
| `fremd_reflexion_1_grenzen` | Neue Gabeln/Löffel auf P1/P2 testen die Generalisierung derselben gelernten Klassen. Bei Apfel/Birne erzwingt das Modell Gabel oder Löffel. Möglicher Einfluss: Hintergrund. Folgetest: dieselbe Frucht vor zwei Hintergründen, Modell unverändert. |
| `fremd_reflexion_1_repro` | Original V1/B 13/16 und P1/P2 25/32; eigener Nachlauf mit gleichem Startwert ebenfalls 13/16 und 25/32 (nur Beispiel). |
| `fremd_reflexion_1_transfer` | Kontrolliertes Gegenlicht bei beiden ursprünglichen Klassen Gabel/Löffel mit neuen Exemplaren erproben. |
| `fremd_name_2` | Luca Beispiel (fiktiv). |
| `fremd_reflexion_2_test` | Der Originaltest auf ungesehenen Gabeln/Löffeln hatte im Beispiel 25/32 richtige Ergebnisse. Für Äpfel/Birnen lieferte das fremde Netz 23/17 bzw. 19/21 Vorhersagen; es kennt diese Klassen nicht. |
| `fremd_reflexion_2_grenzen` | P1/P2 ist ein unabhängiger Test für Gabel/Löffel; bei Äpfeln/Birnen gibt es kein korrektes Label unter den Ausgaben. Die Trennung kann durch Farben oder Licht entstehen. Folgetest: gleiche Objekte mit kontrolliert wechselnder Beleuchtung fotografieren. |
| `fremd_reflexion_2_repro` | Nachlauf mit Startwert 11 reproduziert beispielsweise die V1-Wahl B und 25/32 im Test; bei Abweichungen exakte Zahlen notieren. |
| `fremd_reflexion_2_transfer` | Beide ursprünglichen Klassen auf einer zweiten Kamera mit neuen Exemplaren testen. |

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

