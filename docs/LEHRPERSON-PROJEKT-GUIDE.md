# Lehrpersonen-Guide: Bildprojekt selbst durchspielen

Für BOK 1. und 4. Klasse. Kein Terminal erforderlich. Ziel: zwei Tandems simulieren, beide Projekte sichern und die Modelle austauschen.

## 0. Vorbereitung

1. [Erfolgreichen Commons-Workflow öffnen](https://github.com/fachschaft-informatik-kst/ki-unterricht/actions/runs/49141298841).
2. Unter Artifacts **Lehrpersonenreferenz-Commons** herunterladen ([direkter Link](https://github.com/fachschaft-informatik-kst/ki-unterricht/actions/runs/49141298841/artifacts/16688310206); GitHub-Anmeldung erforderlich). Entpacken. Das Artefakt läuft am 13.03.2027 ab; lokal sichern. Es enthält Fotos, Quellen, JSONs und technische Prüfergebnisse, keine fertigen Kurs-Abgabe-ZIPs.
3. In `referenzbilder/wildtiere/` und `referenzbilder/instrumente/` liegen je 80 Bilder, zwei Kontaktbögen, `quellen.json` und `beispielbilder_fotostudio.json`. Kopiere die beiden JSONs unter eindeutigen Namen `wildtiere.json` und `instrumente.json` in einen lokalen Arbeitsordner.
4. Kontaktbögen auf richtige Motive prüfen. Die automatisch gebildeten Gruppen sind keine nachgewiesenen unabhängigen Exemplare. Im Journal offen vermerken; kein Beweis für den Effekt der Exemplarvielfalt.
5. Zwei separate Browserprofile anlegen (Wildtiere und Instrumente). Zwei Tabs desselben Profils sind nicht getrennt. Zuerst BOK 1. Klasse in beiden Profilen öffnen, danach mit der 4. Klasse wiederholen. Keinen produktiven eigenen Stand überschreiben.

## 1. Projektidee und Datenplan (DL 4 bzw. DL 5)

In der Projektetappe **Thema wählen** das Journal öffnen und Reflexion 1 ausfüllen. Profil 1: Leopard/Jaguar; Profil 2: Violine/Bratsche. Hypothese: Zwei vielfältigere Trainingsgruppen könnten die Validierung verbessern. Keine Messwerte vorwegnehmen.

In **Daten & Fotos** die fünf Gruppen nachvollziehen: T1/T2 Training, V1 Auswahl, P1/P2 Abschlusstest. Je Gruppe acht Bilder pro Klasse, insgesamt 80 (32 Trainingspool, 16 Validierung, 32 Test). Reflexion 2 ausfüllen inklusive Quellen und Einschränkung der Referenzgruppen. Testbilder nicht für Modellwahl verwenden.

## 2. Fotostudio (DL 4–5 bzw. DL 5–6)

**Schnellweg:** Fotostudio öffnen, unter «Gesicherte Sammlung fortsetzen» die fertige Referenz-JSON laden. Kontrolle: 80 Bilder, zehn Klassen-/Gruppen-Kombinationen mit je acht Bildern. «Sammlung als JSON herunterladen».

**Vollständiger Techniktest:** Stattdessen mit leerer Sammlung zehn Bildpakete verarbeiten: Klasse eingeben, Gruppe auswählen, Quelle angeben, acht JPGs aus passendem Ordner wählen, «Ausgewählte Bilder verarbeiten». Wiederholen. Bei manueller Eingabe je Bild die passende Quelle/Lizenz aus quellen.json angeben oder das Manifest separat mitführen. JSON exportieren. Nicht Schnellweg und Rohbilder in dieselbe Sammlung importieren. Fotos und Manifest separat sichern.

## 3. Versuchsnotebook (DL 5 bzw. DL 6–7)

Journal → «Notebook hier öffnen». Erste Codezelle startet automatisch. Nach «Bereit» weitere Codezellen mit Shift+Enter ausführen. Die Zelle foto.fotostudio() ist nur ausserhalb des Kursportals nötig.

Unter Datenmodus wählen für Profil 1:

```python
MODUS = 'EIGENE_DATEN'
KLASSEN = ['Leopard', 'Jaguar']
DATEIEN = []
upload = ki.daten_upload()
```

Profil 2: KLASSEN = ['Violine', 'Bratsche']. Passende JSON auswählen. Nach sichtbarem Upload die Zelle «Daten prüfen» ausführen. Soll: 80 Bilder, 1280 Merkmale je Bild, T1/T2/V1 je acht Fotos pro Klasse. P1/P2 bleiben in der Notebook-Vorschau verborgen.

## 4. A/B und Abschlusstest

- A/B-Zelle ausführen: A acht T1-Bilder je Klasse, B je vier T1/T2. Beide 16 Trainingsbilder, 16 Neuronen, Lernrate 0.003, Startwert 11, 60 Epochen (in Klasse 1 vorgegeben).
- Konkrete Vorhersagen A/B ansehen; V1-Werte notieren. Nur 4. Klasse: Wiederholungszelle mit Startwerten 11, 22, 33 ausführen und Unterschiede notieren.
- Variante anhand V1 wählen, Reflexion 3 ausfüllen. Bei Gleichstand begründen; B muss nicht besser sein. Im folgenden Code B ggf. durch A ersetzen und Begründung mit tatsächlichen Werten ergänzen (mind. 30 Zeichen).

```python
AUSGEWAEHLT = 'B'
BEGRUENDUNG = 'Ich wähle B aufgrund der beobachteten Validierungswerte.'
TEST_FREIGEBEN = True
test = foto.projekt_test(experiment, AUSGEWAEHLT, BEGRUENDUNG, TEST_FREIGEBEN)
```

- Test zeigt 32 Bilder in der Gesamtauswertung sowie P1 und P2 mit je 16 Bildern. Danach nicht optimieren. Reflexion 4 mit einer konkreten Vorhersage (1. Klasse) bzw. zwei (4. Klasse) ausfüllen. Richtige Beispiele sind zulässig.
- Reflexion 5: Erkenntnis, Grenzen, nächster Versuch. Protokollzelle ausführen, Versuchsprotokoll.json herunterladen. Notebook sichern.

## 5. Eigene Abgabe sichern

In «Notizen & Projekt» die Fotostudio-JSON und die Originalfotos hinzufügen bzw. prüfen, ob sie bereits vorhanden sind. «Ganzes Projekt als ZIP sichern» verwenden. Die beiden ZIPs eindeutig benennen (z.B. Wildtiere-1klasse.zip, Instrumente-1klasse.zip).

Entpacken und kontrollieren: Journal.html, Projekt-Notebook, Versuchsprotokoll.json und Fotostudio-JSON (1. Klasse: daten/notebook-uploads/ bzw. fotodaten/, 4. Klasse: daten/), Originalfotos und Quellen separat bzw. im Paket. Bei fehlendem Protokoll die Datei aus dem Notebook zusätzlich sichern. ZIP nicht im produktiven Moodle-Kurs einreichen. Ein Probeupload ist nur in einem Testabgabekanal sinnvoll.

## 6. Fremdmodell prüfen (DL 6 bzw. DL 8)

Beispiel: Du bist Tandem Wildtiere und prüfst das Instrumenten-Modell.

1. Eigene Wildtiere-JSON aus dem eigenen ZIP bereithalten.
2. Fremdes Instrumenten-ZIP entpacken. Ursprüngliche V1-Werte, Variante und Testresultat aus dem Protokoll lesen.
3. Privates Fenster öffnen, Kursseite der gleichen Klassenstufe öffnen, «Notizen & Projekt» → «ZIP wiederherstellen ↑» und Instrumenten-ZIP wählen. Nur in diesem Fenster arbeiten.
4. Im separaten Fremdmodell-Notebook die fremde Instrumenten-JSON und das originale Versuchsprotokoll.json hochladen. Die Prüfsumme, Klassenreihenfolge, Netzparameter, Bildauswahl und Modellwahl werden automatisch übernommen. V1 und Abschlusstest mit Original vergleichen. Nicht neu auswählen oder optimieren.
5. Im Abschnitt Fremdauswertung **eigene** Klassen eintragen:

```python
EIGENE_KLASSEN = ['Leopard', 'Jaguar']
upload_eigen = ki.daten_upload()
```

Eigene Wildtiere-JSON hochladen; nächste Zelle unverändert ausführen. Sie lädt die eigenen 80 Bilder und wendet das fremde Instrumenten-Modell an. Zeilen = Leopard/Jaguar; Spalten = Violine/Bratsche. Das sind keine Trefferquoten. Trennschärfe und Modellwerte interpretieren.

6. Prüfbericht und Reflexion auf der Kursseite ausfüllen, Fremdauswertungs-ZIP herunterladen. Erst danach privates Fenster schliessen. Für die Gegenrichtung neues privates Fenster öffnen, Wildtiere-ZIP importieren und Instrumente als eigene Klassen verwenden. Andere private Fenster vorher schliessen, da sie dieselbe private Sitzung teilen können.

## 7. Kontrollwerte aus dem technischen Referenzlauf

Diese Werte stammen aus dem erfolgreichen Workflow vom 13.12.2026, nicht aus einem vollständigen Browserdurchlauf. V1 ist Startwert 11; Abschlusstest ebenfalls. Beide Klassenstufen wählten B.

| Paar | V1 A | V1 B | P1/P2 B |
|---|---:|---:|---:|
| Leopard/Jaguar | 50 % | 62,5 % | 50 % |
| Violine/Bratsche | 43,75 % | 50 % | 43,75 % |

Fremdprüfung Wildtier-Modell auf Instrumenten: [[20,20],[21,19]], Trennschärfe 51,25 %. Instrumenten-Modell auf Tieren: [[2,38],[0,40]], Trennschärfe 52,5 %. 36 von 80 Tierbildern erhielten einen Modellwert von mindestens 90 %, obwohl das Modell nur Instrumente kennt. Technisch funktioniert der Ablauf; fachlich sind die niedrigen Werte Anlass zur Diskussion, kein Beleg für Exemplarvielfalt. Die historischen Wiederholungswerte der 4. Klasse stammen noch aus dem alten Auswahlmodus. Für neue Vergleiche bei allen Startwerten dieselbe Bildauswahl verwenden.

## 8. Vor Unterrichtsstart abhaken

- [ ] Fotostudio lädt und verarbeitet Bilder; Quellen bleiben nachvollziehbar.
- [ ] Notebook startet in beiden Klassenstufen; JSON-Import funktioniert.
- [ ] A/B und Abschlusstest funktionieren mit echten Daten.
- [ ] Journal und Protokoll lassen sich sichern.
- [ ] Beide ZIPs enthalten die benötigten Dateien.
- [ ] Wiederherstellung im privaten Fenster funktioniert ohne eigenen Stand zu überschreiben.
- [ ] Fremdmodell liefert 80 Vorhersagen, keine angebliche Trefferquote.
- [ ] Fremdauswertungs-ZIP enthält Reflexionen.
- [ ] Referenz-ZIPs für Notfall lokal gesichert.

Bei Problemen Fehlermeldung und betreffenden Schritt notieren; keine Resultate erfinden. Die automatisierten Python-Tests ersetzen diesen Browserdurchlauf nicht.

## 9. Kontrollierte Lehrpersonenreferenz (zusätzlich)

Leopard/Jaguar und Violine/Bratsche bleiben schwierige Commons-Demos. Für einen echten Exemplarvergleich siehe [kontrollierte Lehrpersonenreferenz](LEHRPERSON-KONTROLLIERTE-REFERENZ.md). Die Fotos werden erst nach Aufnahme bzw. rechtmässigem Bezug importiert; es gibt keine vorgetäuschten Messwerte.
