# Arbeitsblätter für Lernende

Ein druckfertiges A4-Arbeitsblatt und eine separate Musterlösung je Doppellektion, als Begleitung zur geöffneten Kursseite. Fachliche Aufgaben, Kurztheorie, Formeln, Kursgrafiken, Arbeitstabellen und Schreibflächen stehen in lehrperson/arbeitsblaetter.json (nach stabiler Lektions-ID). Titel und Reihenfolge stammen aus der aktuellen Planung. Die SVG-Grafiken aus assets/grafiken werden mit deutschen Beschriftungen als eigenständige Bilder eingebettet; die Arbeitsblätter lassen sich ohne Netzwerk drucken. Die zugehörigen Musterlösungen stehen in lehrperson/arbeitsblatt-loesungen.json in derselben Aufgabennummerierung. Bei Änderungen bitte Aufgaben und Musterlösungen gemeinsam abgleichen.

**Generierte HTML-Dateien nicht von Hand bearbeiten.** Neu erzeugen mit `node scripts/build_lesson_documents.mjs --course _vorlagen/1-klasse` oder `make dokumente DOKUMENTE_KURS=_vorlagen/1-klasse`.
IRN behält seine Word-Dateien.
