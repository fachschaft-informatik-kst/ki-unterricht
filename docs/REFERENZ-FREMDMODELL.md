# Lehrpersonenreferenz: Wildtiere und Musikinstrumente

Leopard, Jaguar, Violine und Bratsche sind reserviert und dürfen nicht
als Schülerthema gewählt werden. Beide Paare gelten für beide BOK-Stufen.
Die alten Apfel/Banane-Fotos und JSONs werden für BOK und Vorlagen entfernt; IRN bleibt unverändert.

| Paar | Klasse | Quelle | Bilder |
|---|---|---|---:|
| Wildtiere | Leopard | [Panthera pardus](https://commons.wikimedia.org/wiki/Category:Panthera_pardus) und Unterkategorien | 40 |
| Wildtiere | Jaguar | [Panthera onca](https://commons.wikimedia.org/wiki/Category:Panthera_onca) und Unterkategorien | 40 |
| Instrumente | Violine | [Violins](https://commons.wikimedia.org/wiki/Category:Violins) | 40 |
| Instrumente | Bratsche | [Viola (music)](https://commons.wikimedia.org/wiki/Category:Viola_(music)) und Unterkategorien | 40 |

Der Commons-Import fragt die MediaWiki-API ab, akzeptiert JPEGs mit
CC BY/CC BY-SA, CC0 oder Public Domain und protokolliert für jede Datei
Autor, Lizenz, Lizenz-URL, Dateiseite, Original-URL, SHA-1 und SHA-256.
Er schliesst offensichtliche Fehltypen per Dateinamen aus und prüft auf
Duplikate (Datei-Hash und einfacher perceptual hash).
Die Fotos werden verkleinert (max. 640 px) und als JPEG gespeichert.
Dateinamenfilter ersetzen keine visuelle Prüfung. Die Kontaktbögen
vor der Verwendung auf passende Motive und Lizenzangaben kontrollieren.

**Grenze:** Automatisch gebildete Gruppen sind keine gesicherten
Exemplargruppen. Die Daten sind eine technische Ablaufdemo, kein
Nachweis des Effekts von Exemplarvielfalt. Für diesen Nachweis
müssen acht Aufnahmen desselben Exemplars je Gruppe manuell geprüft
und fünf unabhängige Exemplare pro Klasse ausgewählt werden.

## Download und Test

[Erfolgreicher Referenzlauf vom 13.12.2026](https://github.com/fachschaft-informatik-kst/ki-unterricht/actions/runs/49141298841) · [Artefakt herunterladen](https://github.com/fachschaft-informatik-kst/ki-unterricht/actions/runs/49141298841/artifacts/16688310206) (GitHub-Anmeldung erforderlich, Ablauf 13.03.2027).

[Schritt-für-Schritt-Guide im Browser](LEHRPERSON-PROJEKT-GUIDE.md).

GitHub Actions: Workflow **Lehrpersonenreferenz Commons**.
Das Artefakt **Lehrpersonenreferenz-Commons** enthält die Bilder,
Kontaktbögen, Quellen, Fotostudio-JSONs und (bei erfolgreichem Lauf)
die Ergebnisse für beide Klassenstufen. Die geprüften Fotostudio-JSONs und Quellenlisten aus Lauf 49141298841 liegen dauerhaft in den BOK- und Vorlagen-Kursordnern unter `content/ki_projekt/referenz_wildtiere*.json` und `referenz_instrumente*.json`. Die Fotos werden als 64 × 64 Vorschauen mit den vorab berechneten Merkmalen bereitgestellt; die Originale bleiben im Referenzartefakt. Ein Fehlschlag wird nicht als Erfolg ausgegeben.

Lokal nach Installation gemäss requirements.txt plus Pillow und
Node-Paketen @tensorflow/tfjs 4.22.0, @tensorflow-models/mobilenet 2.1.1,
@napi-rs/canvas:

    python tests/import_commons_reference.py --output referenzbilder
    node tests/generate_testbilder_json.cjs bok/4-klasse referenzbilder/wildtiere
    node tests/generate_testbilder_json.cjs bok/4-klasse referenzbilder/instrumente
    python tests/check_fremdbilder.py --course bok/1-klasse --reference referenzbilder --output referenz-ergebnisse/1-klasse
    python tests/check_fremdbilder.py --course bok/4-klasse --reference referenzbilder --output referenz-ergebnisse/4-klasse

Leopard/Jaguar ist der voreingestellte Übungsmodus im Lernlabor und Projekt-Notebook. Eigene Projekte verwenden weiterhin EIGENE_DATEN. Violine/Bratsche ist ausschliesslich als zugeteilte Referenz im separaten Fremdmodell-Notebook vorgesehen. Ein vollständiger Referenz-Probelauf kann dort auch ohne eigene Uploads durchgeführt werden. A/B, V1-Auswahl, P1/P2, Reproduktion, Protokolle und
gegenseitige Fremdprüfung mit den Original-Hilfsprogrammen.
Vierte Klasse zusätzlich drei Startwerte in V1; Abschlusstest mit
Startwert 11. Keine Mindesttrefferquote. Kein kompletter Browser-/ZIP-Test.

## Referenzwerte (Startwert 11, Lauf 13.12.2026)

| Klassen | Training A/B | V1 A | V1 B | Test B |
|---|---:|---:|---:|---:|
| Leopard/Jaguar | 100 % / 100 % | 8/16 (50 %) | 10/16 (62,5 %) | 16/32 (50 %) |
| Violine/Bratsche | 100 % / 100 % | 7/16 (43,75 %) | 8/16 (50 %) | 14/32 (43,75 %) |

Die Werte dienen als Orientierung, nicht als Zielvorgabe. Andere Laufzeitversionen können abweichen. Die Auswahl B wurde im Referenzlauf vor dem Test festgelegt. Die Gruppen sind automatisch gebildet, kein kausaler Nachweis für Exemplarvielfalt.
