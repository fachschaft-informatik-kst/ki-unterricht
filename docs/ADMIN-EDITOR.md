# Lehrpersonen-Editor für den KI-Unterricht

## Was jetzt umgesetzt ist

Die statische Website enthält unter \`/projekt/admin/\` einen Editor für vorhandene
Kapitel und neue Unterkapitel in den bestehenden Unterrichtsbereichen. Er kann:

- bestehende Markdown-/HTML-Kapitel **lesen und bearbeiten** (unveränderte IDs beibehalten),
- neue Unterkapitel mit YAML-Kopf **ohne HTML-Code** anlegen,
- Unterkapitel durch Dateiumbenennung verschieben oder **ausblenden** statt unwiederbringlich löschen,
- neue Antwortfelder mit eindeutigen \`data-answer\`-Schlüsseln einfügen,
- **PNG/JPEG/WebP** bis 3 MB zusammen mit der zugehörigen Markdown-Datei einreichen,
- Inhalte in einem **skriptgesperrten Vorschau-iframe** ansehen,
- alles als **einen atomaren Commit auf einem neuen Branch und Pull Request** einreichen.

Eine neue Doppellektion erzeugt einen Themenordner mit `planung.json`, erstem
Kapitel und `materialien.md` und ergänzt das **Manifest des ausgewählten Kurses**. Navigation,
Übersichtskarte und Lehrpersonenübersichten entstehen beim Build automatisch.
Über «Unterrichtsplan bearbeiten» erscheint ein **AVIVA-Formular für das ausgewählte
Thema**, bei mehreren Lektionen mit Auswahlfeld. Lernziele, Leitfrage, fünf Phasen,
Zeiten, Sozialformen und Arbeitsschritte sind ohne JSON-Kenntnisse bearbeitbar.
Die Minutenanzeige prüft auf 90 Minuten; `order` bestimmt die Reihenfolge, nicht
die unveränderliche Lektions-ID. «Materialien bearbeiten» öffnet die zugehörige
Markdown-Datei. Bei Bildern werden AVIVA-Phase und Sozialform abgefragt.
Alles wird zusammen als Pull Request eingereicht, innerhalb des Limits von
12 Dateien. Zusätzliche Lektionen in bestehenden Themen können lokal mit
`scripts/new_lesson.py "Titel" --course bok/4-klasse --section <thema>` angelegt und danach im Formular bearbeitet
werden. Siehe [Redaktionskonzept](ARCHITEKTUR.md).

Unter **«Arbeitsblätter bearbeiten»** wählen BOK-Lehrpersonen die Doppellektion und bearbeiten Aufgabenüberschriften, Kurztheorie, Beispiele, Aufträge, Schreiblinien, Formeln, Tabellen, Kontrolllisten und Bildlegenden in einem Formular. Die rechte Vorschau zeigt das echte A4-HTML. Unter **«Arbeitsblatt-Musterlösungen»** werden die zugehörigen Lösungsantworten bearbeitet. Änderungen werden als kurslokale JSON-Quellen vorgemerkt; der Worker erzeugt die betroffenen HTML-Arbeitsblätter und Lösungen gemeinsam im selben Commit. Die generierten HTML-Dateien werden nicht direkt geändert, damit die nächste lokale Generierung keine Bearbeitungen überschreibt. IRN behält Word-Dokumente. Bestehende Aufgabennummern und Kursgrafiken bleiben erhalten.

Der Materialkoffer bleibt in den kurslokalen `materialien.md` bearbeitbar.
«Drucken / PDF» gibt die ausgewählte Doppellektion aus.

Der Pull Request startet die **bestehende GitHub-Action**. Erst ein erfolgreicher
Merge nach \`main\` löst die Veröffentlichung über GitHub Pages aus. Es gibt
**keine automatische Veröffentlichung unmittelbar nach dem Bearbeiten**.
Die Publikationsprüfung kontrolliert für jeden veröffentlichten Kurs die
generierte Schülerseite, AVIVA-Pläne, Materialzuordnungen, Navigation und
eindeutigen Antwortschlüssel, unabhängig von Formulierungen und Lektionsanzahl.

Die bisherige Kursseite ist weiter rein statisch; es gibt kein Backend für
Schülerdaten und keine Cloud-Speicherung von Schülerantworten.

## Glossar der gewählten Lehrperson

Unter **«Glossar bearbeiten»** wird ausschliesslich
`kurse/<lehrperson>/<klasse>/kursseiten/glossar.json` über strukturierte
Felder bearbeitet. Alle Lehrpersonen haben eigene JSON-Glossare. Die Erklärungen für
**1. Kurzgymnasium** und **4. Kurzgymnasium** bleiben getrennt; Fachbegriff,
Beispiel, Leitfrage und aufklappbare Kurzantwort sind aktuell gemeinsam. Die
Vorschau lässt sich zwischen blauem Basis-Kurs und grünem vertieftem Kurs
umschalten. Neue Begriffe erhalten eine dauerhafte ID, bestehende IDs können
wegen der Kursverlinkungen nicht gelöscht werden. Änderungen werden wie Kapitel
vorgemerkt und als PR eingereicht. Die Worker-Validierung schützt die gemeinsame
JSON-Datenstruktur auch bei direkten API-Aufrufen.

## Einmalige Einrichtung des GitHub-Logins (erforderlich)

**WICHTIG:** Die Anwendung ist zwar im Repository eingebaut, die Anmeldung kann
erst funktionieren, wenn eine GitHub App installiert und ein Worker bereitgestellt
wurde. Weder Cloudflare noch GitHub-App-Zugangsdaten werden hier im Repository
angelegt, und GitHub-Pages-Seiten können keine geheimen OAuth-Schlüssel speichern.

1. Bei Cloudflare anmelden und **Workers** aktivieren. Im geklonten Repository:

   \`\`\`sh
   cd admin-worker
   npx wrangler login
   npx wrangler deploy
   \`\`\`

   Die CLI zeigt die Admin-URL an, etwa
   \`https://kst-ki-admin.<konto>.workers.dev/\`. Ein anderes, sicher per HTTPS
   erreichbares Worker-Hostname ist ebenfalls möglich. Die Worker-Konfiguration
   liegt in \`admin-worker/wrangler.jsonc\`.

2. Bei GitHub unter **Settings → Developer settings → GitHub Apps → New GitHub App**
   eine App für diesen Editor anlegen.

   - **Homepage URL:** \`https://fachschaft-informatik-kst.github.io/ki-unterricht/projekt/\`
   - **Callback URL:** \`https://<worker-host>/auth/callback\`
   - **Webhook:** deaktivieren, sofern nicht anderweitig benötigt
   - **Repository permissions:** \`Contents: Read and write\`,
     \`Pull requests: Read and write\`, \`Metadata: Read\`.
   - Die App auf **nur** \`fachschaft-informatik-kst/ki-unterricht\` installieren
     (nicht auf alle Repositories).
   - GitHub-App-Client-ID und einen neu generierten Client-Secret bereithalten.

3. Im Verzeichnis \`admin-worker\` die Secrets **per CLI-Eingabe** hinterlegen,
   niemals in Git, in einer Markdown-Datei oder in der Browser-Konsole:

   \`\`\`sh
   npx wrangler secret put GITHUB_CLIENT_ID
   npx wrangler secret put GITHUB_CLIENT_SECRET
   \`\`\`

   Für die Cookie-Verschlüsselung einen **zufälligen Schlüssel mit 32 Bytes**
   erzeugen und als base64url kodieren. Beispiel auf einem vertrauenswürdigen
   Rechner (Ausgabe **nicht** veröffentlichen):

   \`\`\`sh
   python -c 'import base64,secrets; print(base64.urlsafe_b64encode(secrets.token_bytes(32)).decode().rstrip("="))'
   npx wrangler secret put SESSION_KEY
   \`\`\`

   Den ausgegebenen Wert bei \`SESSION_KEY\` einfügen.

4. **Admin-Worker-URL direkt im Browser öffnen**, dann **«Mit GitHub anmelden»**.
   Nur GitHub-Nutzende mit Repository-Schreibberechtigung können Inhalte speichern.
   Die App legt ihre kurzlebige Sitzung in einem verschlüsselten
   \`HttpOnly; Secure; SameSite=Lax\`-Cookie ab und sendet das GitHub-Token
   **niemals** an das Browser-JavaScript.

   Der öffentliche Link \`/projekt/admin/\` zeigt den Editor und diese
   Einrichtungsanleitung, aber auf der GitHub-Pages-Origin ist der Schreibzugriff
   absichtlich **nicht** aktiv. Die sichere, angemeldete Ansicht befindet sich
   auf der Worker-Origin, wo auch der Login-Cookie gültig ist.

5. Automatische Worker-Updates: Im Repository unter **Settings → Secrets and variables → Actions** zwei Repository-Secrets anlegen:
   - `CLOUDFLARE_API_TOKEN`: Cloudflare-API-Token mit Bearbeitungsrecht für Workers Scripts im betreffenden Account.
   - `CLOUDFLARE_ACCOUNT_ID`: Cloudflare-Konto-ID.

   Die Werte bleiben in GitHub Actions verborgen. **Keine GitHub-App-Secrets und keinen Session-Key in GitHub hinterlegen.** Die bereits im Worker hinterlegten Secrets bleiben beim Deploy erhalten.

   Nach jedem erfolgreichen Build auf `main` prüft GitHub Actions, ob sich `admin-worker/` oder der Workflow geändert hat. Nur dann wird der Worker automatisch mit Wrangler aktualisiert. Fehlen die beiden Secrets, schlägt der Deploy-Schritt mit einer klaren Fehlermeldung fehl; die Website kann unabhängig davon veröffentlicht werden.

   Für einen manuellen Deploy weiterhin möglich:

   ```sh
   cd admin-worker
   npx wrangler deploy
   ```

## Redaktionsablauf

1. Im Admin-Worker via GitHub anmelden und die richtige **Lehrperson und Klassenstufe** auswählen.
2. Links einen Bereich und ein Kapitel auswählen, Text im Quellfeld ändern.
3. Bei Bedarf **Überschrift**, **Antwortfeld** oder **Bild** am Cursor einfügen.
   Bei älteren Dateien auf die bestehende HTML-Struktur achten.
4. **Vorschau** betrachten (vereinfachte Darstellung; Notebooks werden nicht ausgeführt).
5. **«Änderung vormerken»**, ggf. mehrere Kapitel bearbeiten.
6. Unten **«Pull Request erstellen»**, GitHub-Link öffnen, CI abwarten und
   den PR nach Review in \`main\` mergen. Die bestehende GitHub Action baut neu.

GitHub bleibt die **einzige Quelle**. Konflikte werden vor dem Schreiben gegen
den aktuellen \`main\`-Commit geprüft. Bei parallelen Änderungen erscheint
eine Fehlermeldung statt eines stillen Überschreibens.
Beim Einreichen validiert der Worker den betroffenen Kurs und lädt jede benötigte
JSON-Quelldatei höchstens einmal pro Anfrage. Unbeteiligte Kurse werden nicht
erneut abgerufen; die vollständige Prüfung aller Kurse erfolgt weiterhin in CI.
So wächst die Zahl der GitHub-Abrufe nicht mit der Anzahl anderer Lehrpersonen.

### Lokale Entwurfssicherung

Der Editor sichert vorgemerkte Dateien und noch nicht vorgemerkten Quelltext
automatisch im lokalen Browserspeicher, getrennt nach GitHub-Konto und Kurs.
Nach dem Neuladen werden die Entwürfe wiederhergestellt; Entwürfe anderer Kurse
öffnen sich beim Wechsel zum betreffenden Kurs. Die ursprünglichen Dateiversionen
bleiben erhalten, damit zwischenzeitliche Änderungen anderer Lehrpersonen beim
Einreichen weiterhin als Konflikt erkannt werden. Erfolgreich eingereichte
Änderungen werden aus der lokalen Sicherung entfernt.

Die Sicherung gilt nur für diesen Browser und diese Worker-Origin, ist keine
Cloud-Sicherung und bleibt auch nach dem Abmelden lokal vorhanden. Auf gemeinsam
genutzten Geräten Browserprofile trennen und keine vertraulichen Daten in
Kursentwürfen ablegen. Bei gesperrtem oder vollem Browserspeicher zeigt der Editor
einen Fehler an. Änderungen im laufenden JupyterLite müssen zuerst mit
«Notebook-Stand übernehmen» in den Editor übernommen werden; nicht übernommene
Kernel-Änderungen sind nicht Bestandteil dieser Sicherung.

## Weitere Lehrperson hinzufügen

`python scripts/add_teacher_course.py MAI 1 "Künstliche Intelligenz"` erzeugt einen
Kursentwurf mit eigenem Manifest, AVIVA-Platzhaltern, Aufgaben, Materialkoffer,
Musterlösungen und Glossar. Der Editor lädt neue Kursprofile aus
`shared/course-sites.json`; es ist kein zusätzlicher Worker nötig. Die
Freigabe eines generischen Schülerkurses erfolgt nach Prüfung über
`source: generated` und `status: published`.
Siehe [Mehrkurs-Deployment](MULTIKURS-DEPLOYMENT.md).

## Einschränkungen und Sicherheit

- **Neue Doppellektionen** verwenden dasselbe Schema wie bestehende. Die sichtbare Nummer entsteht aus der Reihenfolge beim Build. Die Platzhalter im Plan müssen vor der Freigabe fachlich konkretisiert werden.
- Alte Unterkapitel enthalten teilweise echtes HTML und interaktive Elemente.
  Der Editor ist deshalb ein **Quelltexteditor mit vereinfachter Vorschau**,
  noch kein vollständig visueller WYSIWYG-Editor.
- Die Vorschau wird in einem \`sandbox=""\`-iframe dargestellt: kein JavaScript,
  keine Formularsendung und kein Zugriff auf das GitHub-Login.
- Keine SVG-Uploads, weil fremde SVGs aktive Inhalte enthalten können.
  Bestehende gepflegte SVGs bleiben weiterhin nutzbar.
- **Ausblenden statt Löschen:** Ein Kapitel bleibt im Quelltext und im generierten HTML mit allen bisherigen Antwort-IDs erhalten. Die Anzeige wird per YAML-Metadatum `archiviert: true` bzw. HTML-Attribut `data-archived` verborgen. Rückgängig machen: Marker entfernen.
- Bereits bestehende \`data-answer\`, \`data-journal\`, Notebook- und
  Beurteilungs-IDs **nicht ändern oder löschen**. Der Editor warnt beim
  Entfernen, die CI prüft die Verträge mit gespeicherten Schülerdaten.
- Max. 12 Dateien pro PR. Schreibbar sind nummerierte Kapitel,
  Themenpläne, Themenmaterialien, das Bereichsmanifest und neue Bilddateien
  unter \`kurse/<lehrperson>/<klasse>/assets/grafiken/uploads/\`. Der Worker prüft den Gesamtkurs auf
  bestehende IDs, vollständige Themen, eindeutige Reihenfolge und gültige AVIVA-Pläne.
  JS, GitHub-Workflows und Administrationscode bleiben gesperrt.
- HTML in bearbeiteten Kapiteln kann auf der veröffentlichten öffentlichen
  Website ausgeführt werden. Deshalb gehören auch Editor-Pull-Requests
  in ein **Code-Review**; GitHub App nur an vertrauenswürdige Maintainer geben.
- Es gibt keine Persistenz unfertiger Änderungen über das Schliessen des Tabs
  hinaus. Vor dem Schliessen Änderungen vormerken **und** PR erstellen.
- Browserzustand und ZIP-Format der Lernenden werden nicht umgestellt.

## Technischer Aufbau

- \`shared/portal/admin/index.html\` – Oberfläche
- \`shared/portal/admin/admin.css\` – Gestaltung
- \`shared/portal/admin/admin.js\` – Editor, Vorschau, kurslokaler Upload
- \`admin-worker/src/index.mjs\` – OAuth, Berechtigungskontrolle, atomische Commits und PR
- \`admin-worker/wrangler.jsonc\` – Deploykonfiguration (ohne Secrets)
- \`tests/check_admin.mjs\` – nicht authentifizierte API / OAuth Sicherheitschecks
- \`tests/check_admin.py\` – Content und Einbindung

Der Worker proxyt die statischen Editor-Assets auf seine **eigene Origin**. Das
vermeidet Drittanbieter-Cookies und hält das GitHub-Token ausschliesslich auf
der Serverseite. OAuth nutzt PKCE (S256) und \`state\`; Sitzungsdaten werden
mit AES-GCM verschlüsselt und nach spätestens einer Stunde ungültig.

## Materialüberschriften und Lektionszuordnung

Überschriften in Materialdateien dürfen frei umbenannt werden. Gehören mehrere
Lektionen zum gleichen Themenordner, ordnen Markierungen wie `<!-- lesson:05 -->`
die folgenden Materialien der stabilen Lektions-ID aus dem AVIVA-Plan zu.
Diese Markierungen beibehalten; sie sind unabhängig von der sichtbaren
Lektionsnummer. Neue Lektionen erhalten die Markierung automatisch.
Bild-Uploads nutzen diese Zuordnung auch nach einer Umbenennung der Überschrift.
