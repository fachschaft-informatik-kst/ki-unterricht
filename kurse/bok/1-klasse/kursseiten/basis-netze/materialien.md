## Doppellektion 03

**Bereitlegen:** [Arbeitsblatt «Vom Neuron zur Trennlinie»](arbeitsblatt-neuron-xor.html) (auch im Materialkoffer unter Arbeitsmaterialien); Beamer für [XOR mit einem Neuron](materialien/downloads/xor_einzelne_neuronen.ipynb); Notebook [Neuronale Netze](materialien/downloads/mehrschichtige_netze.ipynb).

### Ankommen · 4 Min. · Vom Neuron zur Trennlinie

**Tandem · 4 Min.** Arbeitsblatt Aufgabe 1: Gewichte, Bias und Aktivierung am Schwimmbad-Neuron wiederholen. Eine Ausgabe berechnen. Das Notebook «Neuronale Netze» öffnen.

### Vorwissen aktivieren · 6 Min. · OR und Entscheidungsgrenze

**Tandem · 6 Min.** Arbeitsblatt Aufgaben 2–3: OR-Tabelle ausfüllen und mit der grünen Gerade vergleichen. Eine zweite passende Trennlinie zeichnen; Gewichte und Bias anhand der Grafik thematisieren.

### Informieren · 20 Min. · XOR-Grenze und Zwischenschicht

**Tandem · 5 Min.** Aufgaben 4–5: XOR-Ziele ergänzen und zwei eigene Trennversuche einzeichnen.

**Klasse · 5 Min.** XOR-Rätsel am Beamer. Gewichte und Bias vorschlagen, für alle vier Fälle testen und besten Parametersatz sowie Trefferzahl auf dem Blatt notieren.

**Tandem · 3 Min.** Aufgabe 6: Die diagonale Anordnung der Punkte erklären, begründen, weshalb weiteres Lernen nicht hilft, und zwei Trennlinien als Lösungsidee skizzieren. Maximal drei von vier Fällen sind richtig. Ein Parametersatz muss für alle vier Fälle gelten.

#### Tafelkarte · OR und NAND als neue Merkmale (Lehrperson · 7 Min.)

| Neuron | Gewichte | Bias | Bedeutung |
|---|---|---:|---|
| h₁ | 1 / 1 | −0,5 | OR der Eingaben |
| h₂ | −1 / −1 | 1,5 | NAND der Eingaben |
| Ausgang | 1 / 1 | −1,5 | AND von h₁ und h₂ (bei P = 0) |

![OR- und NAND-Entscheidungsgrenzen bei XOR](materialien/downloads/koordinatengitter_or_nand_xor.svg "Informieren | Lehrperson")

### Verarbeiten · 47 Min. · Vom Versuch zum Signalweg

**Tandem → Tandem → Klasse · 27 / 15 / 5 Min.**

1. Öffnen Sie das [Netzwerk-Kapitel](index.html#netze-2) und arbeiten Sie im Notebook «Neuronale Netze». Verfolgen Sie OR → NAND → AND und lösen Sie die vier XOR-Fälle mit dem Netz. Der Abschnitt «Selbstcheck · Ein anderer Fall» entfällt, dafür folgt die Papieraufgabe.
2. Rechnen Sie im Tandem einen zusätzlichen Eingabefall vollständig durch (Tabelle unten).
3. **Klasse · Demo am Beamer:** Die Lehrperson lässt das Netz mit 1, 2 und 4 versteckten Neuronen lernen (überwachtes Lernen: Zu den vier Eingaben sind die XOR-Zielwerte als Labels bekannt). Mehr Neuronen garantieren in einem einzelnen Trainingslauf keinen Erfolg.

| Eingabe | OR: Summe / h₁ | NAND: Summe / h₂ | Ausgang: Summe / y | XOR-Ziel |
|---|---|---|---|---|
| (0,0) | ____________________ | ____________________ | ____________________ | 0 |
| (0,1) | ____________________ | ____________________ | ____________________ | 1 |
| (1,0) | ____________________ | ____________________ | ____________________ | 1 |
| (1,1) | ____________________ | ____________________ | ____________________ | 0 |

![Leeres Gitter für die Skizze der Zwischenschicht](materialien/downloads/koordinatengitter_or_nand_xor_leer.svg "Verarbeiten | Tandem")

> **Kontrolle für (0,1):** OR-Summe 0.5 → 1; NAND-Summe 0.5 → 1; Ausgangssumme 0.5 → 1. Die Zwischenschicht berechnet neue Merkmale; sie ist nicht nur «mehr Rechenleistung».

Kein drittes Notebook in dieser Lektion: [Ziffernerkennung](index.html#netze-5) · [eigenständiges Ziffern-Notebook](materialien/downloads/ziffernerkennung.ipynb). Auch das Ziffernnetz lernt überwacht (zu jedem Bild ist die richtige Ziffer bekannt); nur die Ausgabe wird mit dem Label verglichen, die versteckten Neuronen bekommen keine eigenen Labels.

### Auswerten · 13 Min. · Sicherung vor dem Projekt

**Tandem → Einzeln → Klasse → Lehrperson · 2 / 5 / 4 / 2 Min.**

Erklären Sie einander mündlich die XOR-Grenze und den Signalweg. Schreiben Sie danach allein auf der Kursseite (Kapitel 4, unbenotet):

1. **Netz:** Warum scheitert ein einzelnes Neuron bei XOR, und wie löst die Zwischenschicht das Problem? Erklären Sie die Ausgaben von OR, NAND und AND für (1,1).
2. **Brücke:** Im Projekt liefert ein fertiges Netz 1280 Zahlen je Foto. Welcher Teil lernt, welcher bleibt fest, und woher kennt der lernende Teil die richtige Antwort (Label, überwachtes Lernen)?
3. **Vorschau (Raten erlaubt):** Welche Bilder sollten erst ganz am Schluss für eine unabhängige Prüfung geöffnet werden, und warum?

Danach vergleichen die Lernenden mit der Selbstkontrolle; die Lehrperson liest zwei bis drei Antworten an und sammelt offene Fragen für den Start in DL 4.

**Ausblick, kein neuer Fachinput:** Der selbstständige Lernpfad zur Datenaufteilung beginnt erst in DL4. Ein Satz zur Brücke: Im Bildprojekt liefert das fertige MobileNet 1280 Zahlen je Foto, nur das kleine Netz dahinter lernt, wieder überwacht mit Ihren Klassen als Labels (Skizze und Brückenkarte am Ende der Kursseite).

**Vorbereitungsauftrag bis DL 4:** Thema und zwei Klassen aus der [Themenliste](index.html#basis-daten) wählen, die kein anderes Tandem verwendet (Eintrag in die Klassenliste; Vorlage in den Materialien zu DL 4 im Projektteil; wer zuerst einträgt, behält die Klasse), und passende Gegenstände besorgen (zehn verschiedene Exemplare, fünf je Klasse). Noch nicht fotografieren: Fotografiert wird in DL 4 erst nach dem Lernpfad und der Abnahme der Exemplarliste. Die Lehrperson gibt Thema und Klassen am Anfang von DL 4 frei, wenn beide Klassen noch frei sind (etwa eine Minute je Tandem, während die Tandems den Lernpfad lesen).
