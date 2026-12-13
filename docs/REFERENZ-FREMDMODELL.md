# Referenzversuch mit fremden Bildern

Nur für Lehrpersonen und technische Tests; keine wählbaren Schülerthemen.
Die Referenzklassen Apfel, Banane, Pfirsich und Pflaume sind reserviert.
Apfel/Banane bleiben als vorhandener einfacher Einstieg erhalten.
Pfirsich/Pflaume sind ein potenziell anspruchsvolleres Paar: Beide sind
rundliche Steinfrüchte mit je nach Sorte ähnlichen Farben und Konturen.
Ob der Unterschied wirklich schwieriger ist, zeigen erst die Messwerte.

Je Datensatz: zwei Klassen, fünf getrennte Quellsammlungen je Klasse,
acht Fotos je Sammlung, insgesamt 80 Bilder. Quelle: Fruits-360
(CC BY-SA 4.0), gleicher festgelegter Repository-Stand wie die bisherigen
Testbilder. Quellen und SHA-256 werden für jede Datei mitgeliefert.
Die Quellsammlungen sind kein garantierter Nachweis unterschiedlicher
physischer Exemplare. Freigestellte Fotos sind keine Alltagsaufnahmen.

## Ausführen

Im GitHub-Workflow **Referenzbilder und Fremdmodell** wird der neue
Fotodatensatz erzeugt und mit den echten MobileNet-Merkmalen verarbeitet.
Das herunterladbare Workflow-Artefakt enthält die Originalbilder,
Quellen, Fotostudio-JSON und die Ergebnisse beider BOK-Klassenstufen.
Die JSON kann auch direkt im Versuchsnotebook genutzt werden:
EIGENE_DATEN, Klassen Pfirsich und Pflaume.

Lokal nach Installation der bisherigen Foto-Generator-Abhängigkeiten:

    python tests/generate_testbilder.py --course bok/4-klasse --dataset fremd
    node tests/generate_testbilder_json.cjs bok/4-klasse fremd
    python tests/check_fremdbilder.py --course bok/1-klasse --output referenz-ergebnisse/1-klasse
    python tests/check_fremdbilder.py --course bok/4-klasse --output referenz-ergebnisse/4-klasse

Der Test verwendet die originalen kurslokalen Python-Hilfen. Er vergleicht
A/B, wählt ausschliesslich mit V1, testet die ausgewählte Variante auf
P1/P2, reproduziert das Modell und prüft das jeweils andere Klassenpaar.
Für die 4. Klasse werden auch die drei Startwerte ausgewertet; der
eigentliche Abschlusstest folgt wie im Notebook mit Startwert 11.
Es gibt keine Mindesttrefferquote: Auch ein schwieriger Datensatz ist
ein gültiges Testergebnis. Fremdvorhersagen sind keine Trefferquote.

Dies ist kein vollständiger Browser-, Upload- oder ZIP-Wiederherstellungstest.
Die Fotodateien und JSON werden als Workflow-Artefakt erzeugt, nicht als
grosse neue Binärsammlung in jedem Kurs eingecheckt.
