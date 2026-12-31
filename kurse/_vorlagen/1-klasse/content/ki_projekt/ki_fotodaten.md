# Eigene Fotos: der einfache Datenplan

**Zwei Klassen × fünf Gruppen × acht Fotos = 80 Bilder.**

| Gruppe | Inhalt am Beispiel Apfel/Birne | Rolle |
|---|---|---|
| T1 | Apfel 1, Birne 1 | Training A und B |
| T2 | Apfel 2, Birne 2 | zusätzlich Training B |
| V1 | Apfel 3, Birne 3 | A und B vergleichen |
| P1 | Apfel 4, Birne 4 | Abschlusstest |
| P2 | Apfel 5, Birne 5 | Abschlusstest |

Jeder Gegenstand bleibt in genau einer Gruppe. Ein anderer Hintergrund erzeugt kein neues Testobjekt. Bei Gesten: eine andere Person pro Gruppe, jeweils beide Gesten. Bei Symbolen: verschiedene zeichnende Personen. Bei Spielkarten: verschiedene Kartendesigns/Decks. Diese Spezialfälle vorher besprechen.

## Sammeln

1. Zwei eindeutige Klassen wählen, die kein anderes Tandem verwendet (Klassenliste; Vorbereitungsauftrag vor Doppellektion 4). Fünf unabhängige Gruppen legen Sie in Doppellektion 4 nach dem Lernpfad fest und lassen sie abnehmen.
2. Je Klasse/Gruppe acht unterschiedliche JPG/PNG-Fotos aufnehmen. Perspektive, Abstand und Licht variieren. Ähnliche Bedingungen für beide Klassen und alle Gruppen schaffen.
3. **Beide Klassen unter gleichen Bedingungen** aufnehmen (Hintergrund, Licht, Kamera). Sonst lernt das Netz womöglich den Hintergrund statt den Gegenstand: Liegen alle Äpfel auf Holz und alle Birnen auf Weiss, sagt «Holz» die Klasse voraus.
4. Gruppenzuordnung (T1, T2, V1, P1, P2) **vor** dem Fotografieren festlegen und nicht nach den Ergebnissen ändern.
5. Quellen und Aufnahmebedingungen notieren. Eigene Fotos verwenden; Internetbilder nur nach Absprache mit Quellen und Nutzungsbedingungen.
6. Erst fotografieren, wenn die Exemplarliste abgenommen ist (Doppellektion 4, nach dem Lernpfad). Richtwert: Fotos bis Beginn Doppellektion 5 importiert; fehlende Aufnahmen vor dem Training ergänzen und früh mit der Lehrperson besprechen. Planen Sie dafür Zeit ein. Originale ausserhalb des Browsers sichern.

**Personen und Datenschutz:** Personen (etwa bei Gesten) nur mit Einverständnis fotografieren und die lokalen Datenschutzregeln einhalten. Gesichter vermeiden, wenn die Frage sie nicht braucht. Fotos und JSON enthalten die Bilder; das ZIP nur über den Abgabekanal der Lehrperson weitergeben. Das Projekt wird in Doppellektion 6 einem anderen Tandem zur Prüfung zugänglich gemacht: Personen müssen dem vorher zugestimmt haben, sonst melden Sie das der Lehrperson (kein Austausch von Personenfotos).

## Fotostudio

Auf der Kursseite in Etappe 2 das eingebettete Fotostudio öffnen. Beim Arbeiten mit einem eigenständigen Notebook alternativ `foto.fotostudio()` ausführen und die angebotene HTML-Datei im Browser öffnen.
Klasse, Gruppe (T1/T2/V1/P1/P2), Quelle und Fotos eintragen. Vorschau prüfen, verarbeiten, JSON herunterladen. Zum Fortsetzen gesicherte JSON importieren. HEIC vorher als JPG exportieren.

Unter «Notizen & Projekt» die heruntergeladene JSON hinzufügen. Originalfotos separat sichern.

Das Studio verarbeitet lokal; Bibliotheken und Modell werden aus dem Internet geladen. Ohne Download gehen Sammlungen beim Schliessen verloren.

## Import und einheitliche Matrix

Im Versuchsnotebook `EIGENE_DATEN` und die zwei Klassennamen eintragen. JSON auswählen, danach die nächste Zelle starten. Die Gruppenrollen sind vorbereitet. Der Import verlangt genau acht Bilder pro Klasse/Gruppe und prüft Kopien; falsch vergebene Gruppen kann er nicht erkennen.

Jedes Bild wird proportional in **224 × 224 RGB-Pixel** eingepasst, mit weissem Rand. MobileNet V2 (alpha 0.5) liefert **1280 feste Merkmale**; das Notebook normiert sie je Bild. Nur das nachgeschaltete kleine Netz wird trainiert. 64 × 64-Vorschauen dienen der Anzeige.

## Vergleich

A: acht Fotos aus T1 pro Klasse. B: vier aus T1 und vier aus T2 pro Klasse. Auswahl und Netzparameter (16 Neuronen, Lernrate 0.003, Startwert 11, 60 Epochen) sind vorgegeben. V1 hilft auswählen. P1/P2 erst nach der begründeten Auswahl prüfen; Gesamtwert und Gruppenwerte getrennt betrachten.

Ein Lauf, eine Validierungsgruppe und zwei Testgruppen erlauben nur vorsichtige Aussagen. Auch die konkreten Bilder ändern sich; ein Unterschied ist kein isolierter Beweis für den Einfluss der Vielfalt.

## Übung oder Ersatz

`UEBUNG` verwendet 80 echte Commons-Referenzfotos von Leopard/Jaguar. `ERSATZ` nutzt nach Absprache dieselben Fotos; die automatisch gebildeten Gruppen haben keine gesicherte Exemplaridentität. Die Übung zeigt die Bedienung und Interpretation, nicht den kausalen Effekt der Exemplarvielfalt. Quellen stehen in der JSON. Die synthetischen Formen bleiben nur interne technische Prüfdaten.
