# Kontrolliert fotografierte Lehrpersonenreferenz

## Status

Ergänzender Weg für BOK 1. und 4. Klasse sowie die Vorlagen. Die vorhandenen Commons-Referenzen bleiben unverändert. **Noch keine neuen Fotos oder Merkmale im Repository:** Es stehen keine selbst aufgenommenen Fotos zur Verfügung. Eine geeignete externe Sammlung ist ETH-80; ihre Weiterveröffentlichungsrechte sind nicht eindeutig dokumentiert. Daher werden keine Bilder oder Vorschaubilder daraus eingecheckt und keine Messwerte vorweggenommen.

## Weg A: Eigene kontrollierte Fotos (empfohlen)

Zwei Klassen, z. B. Turnschuhe/Wanderschuhe oder Spielzeugkühe/Spielzeugpferde. Je Klasse fünf verschiedene physische Exemplare, eindeutig nummeriert. Je Exemplar acht Bilder aus denselben acht Blickrichtungen. T1/T2/V1/P1 unter vergleichbaren Bedingungen; P2 für beide Klassen in anderer Umgebung. Auch P1/P2 unterscheiden sich in den Exemplaren: Ein Unterschied isoliert den Hintergrundeffekt nicht.

| Gruppe | Exemplar pro Klasse | Fotos je Klasse | Rolle |
|---|---:|---:|---|
| T1 | 1 | 8 | A/B |
| T2 | 2 | 8 | B |
| V1 | 3 | 8 | Auswahl |
| P1 | 4 | 8 | Test |
| P2 | 5 | 8 | Test, andere Umgebung |

80 Fotos im Fotostudio mit Klasse, Gruppe und Quelle importieren. Exemplar-ID und Aufnahmebedingungen im Datenplan dokumentieren. JSON exportieren, im Notebook als EIGENE_DATEN laden, Standardparameter verwenden und Ergebnisse dokumentieren. Fotos nur bei klaren Rechten teilen. Kein Modell auf P1/P2 optimieren.

## Weg B: ETH-80 (lokale Referenz, Nutzungsrecht vorher klären)

Quelle: [ETH-80 – Bastian Leibe und Bernt Schiele, 2003](https://www.mpi-inf.mpg.de/departments/computer-vision-and-machine-learning/research/object-recognition-and-scene-understanding/analyzing-appearance-and-contour-based-methods-for-object-categorization). Die kontrolliert aufgenommenen Bilder haben eindeutige Objekt-IDs und 41 Blickrichtungen je Objekt. Die Auswahl Spielzeugkuh / Spielzeugpferd verwendet je fünf verschiedene Objekt-IDs und acht gemeinsame Blickrichtungen. **P2 ist hier nur ein weiterer unbekannter Gegenstand, kein Stresstest mit anderem Hintergrund.**

Nach Klärung der Nutzungsrechte das Originalarchiv [eth80-cropped256.tgz](https://datasets.d2.mpi-inf.mpg.de/eth80/eth80-cropped256.tgz) lokal speichern. Im Repo-Checkout (Python mit Pillow):

```sh
python tests/prepare_controlled_reference.py /pfad/eth80-cropped256.tgz /pfad/kontrolliert --rights "Dokumentierte Erlaubnis des Rechteinhabers"
```

Der Import prüft 41 identische Ansichts-IDs je Objekt, wählt dieselben acht Ansichten, erstellt JPGs und ein Quellenmanifest. Keine automatische Neuzuordnung nach Trainingsresultaten. Kontaktbogen bzw. Vorschauen vor dem Versuch prüfen.

Merkmale mit dem vorhandenen Fotostudio im Browser extrahieren, oder bei installierten Node-Abhängigkeiten:

```sh
node tests/generate_testbilder_json.cjs bok/4-klasse /pfad/kontrolliert
python tests/check_bok_bildprojekt.py --grade 1 --controlled /pfad/kontrolliert/beispielbilder_fotostudio.json
python tests/check_bok_bildprojekt.py --grade 4 --controlled /pfad/kontrolliert/beispielbilder_fotostudio.json
```

Die beiden Tests geben tatsächliche V1- und Testwerte aus; keine Mindestgenauigkeit vorgegeben. Das erzeugte JSON kann auch über EIGENE_DATEN im Notebook geladen werden (als Lehrpersonenreferenz kennzeichnen, nicht als Schülerfotos). Solange Rechte und echte Ausführung nicht bestätigt sind, keine Fotos, JSONs oder Ergebnisse veröffentlichen. Der automatische Splitter-Test nutzt ausschliesslich klar gekennzeichnete technische Testpixel, nicht den echten ETH-80-Datensatz.
