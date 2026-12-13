# Lehrpersonenreferenz: Wildtiere und Musikinstrumente

Die vier Klassen Leopard, Jaguar, Violine und Bratsche sind für
Lehrpersonen reserviert und bei Schülerprojekten ausgeschlossen.
Beide Referenzdatensätze gelten für beide BOK-Klassenstufen.
Das bisherige Apfel/Banane-Beispiel bleibt unverändert.

| Referenz | Klasse | ImageNet-Synset | Bilder |
|---|---|---|---:|
| Wildtiere | Leopard | n02128385 | 40 |
| Wildtiere | Jaguar | n02128925 | 40 |
| Instrumente | Violine | n04536866 | 40 |
| Instrumente | Bratsche | n04536335 | 40 |

Leopard, Jaguar und Violine sind in ImageNet-1K enthalten.
Bratsche ist in der erweiterten ImageNet-21K-Klassenliste enthalten.
Siehe https://www.image-net.org/download.php und
https://gist.github.com/BIGBALLON/63d153b966f64a7dbf7a06d7a28396c2.

## Zugang und lokale Verarbeitung

ImageNet-Bilder sind nicht automatisch frei lizenziert. Nur mit
berechtigtem Zugang und für die erlaubte Nutzung beziehen. Keine Bilder,
Merkmale oder Vorschaubilder in dieses veröffentlichte Repository oder
öffentliche CI-Artefakte einchecken. Es wird kein Download vorgetäuscht.

Nach Bezug der vier Synsets liegen die Bilder lokal unter
`/pfad/imagenet/n02128385/` usw. Für echte Exemplargruppen ordnen Sie
vorab acht verschiedene Aufnahmen desselben Exemplars pro Gruppe den
fünf Unterordnern T1/T2/V1/P1/P2 zu. Dann beim Import `--grouped` setzen.
Ohne dieses Flag erfolgt ein reproduzierbarer Bildsplit; das ist nur
eine technische Ablaufdemo, kein Nachweis unabhängiger Exemplare oder
eines Effekts von Exemplarvielfalt. Nahe Duplikate und Klassenlabels
müssen visuell kontrolliert werden.

Installation gemäss requirements.txt; zusätzlich Pillow und für
Merkmalsberechnung @tensorflow/tfjs 4.22.0,
@tensorflow-models/mobilenet 2.1.1 und @napi-rs/canvas.

    python tests/import_imagenet_reference.py --source /pfad/imagenet --output /pfad/referenz
    node tests/generate_testbilder_json.cjs bok/4-klasse /pfad/referenz/wildtiere
    node tests/generate_testbilder_json.cjs bok/4-klasse /pfad/referenz/instrumente
    python tests/check_fremdbilder.py --course bok/1-klasse --reference /pfad/referenz --output /pfad/ergebnisse/1-klasse
    python tests/check_fremdbilder.py --course bok/4-klasse --reference /pfad/referenz --output /pfad/ergebnisse/4-klasse

Das Original-Fotostudio berechnet 1280 MobileNet-Merkmale pro Bild.
Die erzeugte JSON-Datei wird mit den jeweiligen zwei Klassen und
MODUS = EIGENE_DATEN im Originalnotebook geladen.

Der Referenztest nutzt die kurslokalen Python-Hilfsprogramme: A/B,
V1-Auswahl, P1/P2, Reproduktion, Protokolle und gegenseitige Fremdprüfung.
In der 4. Klasse zusätzlich drei Startwerte für die Validierung;
Abschlusstest ausschliesslich mit Startwert 11. Keine Mindestquote.

MobileNet wurde auf ImageNet trainiert: Diese Referenz ist kein
unabhängiger Test eines Bildmerkmalsextraktors. Die Fremdklassen sind
neu für das kleine Tandemnetz, nicht zwingend für MobileNet selbst.
Kein vollständiger Browser- oder ZIP-Test.
