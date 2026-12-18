# Musterlösungen und Erwartungshorizont

**Für die Lehrperson.** Die 4. Klasse (IRN) enthält die Theorieseiten «Was ist KI?», «Wie lernt KI?» und «Sprachmodelle». Die Kursseiten haben keine Antwortfelder. Unten stehen die Musterlösungen zum Arbeitsblatt 03 «Sprachmodelle». Die Antworten sind Beispiele, keine einzig zulässigen Formulierungen.

## 3 · Sprachmodelle (Doppellektion 3)

### Aufgaben 1 und 2 · Papagei und Papierexperiment

Eigene Vorstellungen und Beobachtungen der Lernenden; keine Musterlösung. Erwartet: Mit 4 sichtbaren Wörtern werden die Texte meist zusammenhängender als mit 2.

### Aufgabe 3 · Aufbau des Sprachmodells

Der Trainingstext wird während der Trainingsphase analysiert und in Trigramme unterteilt. Diese werden zusätzlich in Präfixe und Suffixe aufgeteilt. Dann wird eine Statistik erstellt, die festhält, welche Suffixe auf welche Präfixe folgen können. Das Sprachmodell basiert also nur auf statistischen Informationen über den Trainingstext.

**Beispiel:** Das Hinzufügen von «Ein Pferd macht» am Schluss des Textes führt zu einem zusätzlichen Suffix «macht» für das Präfix «ein pferd».

### Aufgabe 4 · Texte erzeugen

- Gibt es für ein Präfix mehrere passende Suffixe, wird eines per Zufall ausgewählt. Deshalb entsteht nicht immer derselbe Text.
- «Mit den» ergibt immer «Mit den ohren und dem schweif zeigen pferde ihre gefühle.», den letzten Satz aus dem Trainingstext.
- Verbesserung: Bei jedem Präfix die Häufigkeit eines Suffixes einbeziehen. Beispiel: «ein pferd ist» kommt nur einmal vor, «ein pferd kann» zweimal. Die Wahrscheinlichkeit für «kann» nach «ein pferd» sollte dann 2/3 sein, für «ist» nur 1/3.

### Aufgabe 5 · Zwei Verbesserungen

- Wahrscheinlichkeit von «sollte» nach «ein pferd»: 2/9.
- Das Sprachmodell gibt inhaltlich immer wieder völlig verschiedene Texte aus.
- Die Sätze sind grammatikalisch meistens nicht korrekt und ergeben manchmal auch keinen Sinn.
- Die Sachinformationen sind manchmal plausibel und manchmal nicht. Eher plausibel: «Ein Pferd benötigt durchschnittlich 20 bis 50 liter wasser pro tag. pferde sind robuste tiere, …». Eher nicht plausibel: «Ein Pferd kann zwischen 1,40 m und 1,80 m groß werden, wobei die größe stark von der gesellschaft anderer pferde. …».
- Der Trainingstext ist sehr lang und sollte faktisch korrekt sein. Das Problem liegt beim Sprachmodell: Weil es nur Trigramme auswertet, ist es extrem beschränkt.
- Strategie für «ist ein Zweibeiner»: Den Satz «Ein Pferd ist ein Zweibeiner.» wiederholt hinzufügen. Das führt zu einer immer höheren Wahrscheinlichkeit für die gewünschte Vervollständigung von «Ein Pferd». Beispiel: 10-maliges Hinzufügen des Satzes führt zu einer Wahrscheinlichkeit von 11/19 ≈ 57,9 % für «ist» nach «Ein Pferd». Nach «pferd ist» kommt nur «ein» in Frage. Dann folgt «zweibeiner.» mit einer Wahrscheinlichkeit von 10/14 ≈ 71,4 %. Insgesamt ergibt das eine Wahrscheinlichkeit von 11/19 · 10/14 ≈ 41,4 % für den Satz «Ein Pferd ist ein Zweibeiner.»

### Quiz · Was kann eine texterzeugende KI?

| Nr. | Aussage | Lösung |
|---|---|---|
| 1 | Die texterzeugende KI lernt nur aus den Trainingstexten. | wahr |
| 2 | Sachlich korrekte Trainingstexte führen immer zu sinnvollen Antworttexten. | falsch |
| 3 | Die texterzeugende KI versteht den Sinn meiner Anfragen. | falsch |
| 4 | Die texterzeugende KI kann mit Wörtern antworten, die nicht im Trainingstext vorkommen. | falsch |
| 5 | Die texterzeugende KI kann mit Sachinformationen antworten, die nicht im Trainingstext vorkommen. | falsch |
| 6 | Sachlich falsche Antworten können auch an fehlerhaften Trainingstexten liegen. | wahr |

### Eigene Sprachmodelle mit SoekiaGPT

- Die Qualität der Ausgabetexte von SoekiaGPT ist mit den Standardeinstellungen deutlich besser als beim Trigramm-Werkzeug. Das liegt daran, dass standardmässig nicht nur Trigramme, sondern alle N-Gramme bis und mit N = 5 einbezogen werden. Es können sogar N-Gramme bis und mit N = 6 berücksichtigt werden. Die Textausgabe reagiert aber gar nicht auf den Prompt: Es werden ähnliche Texte erzeugt, egal welcher Prompt eingegeben wird.
- Je höher die Grenze für N ist, desto verständlicher werden die Ausgabetexte.
- Je höher die Temperatur, desto zufälliger und unverständlicher wird der ausgegebene Text. Je niedriger die Temperatur, desto näher ist der Ausgabetext am Wortlaut des Trainingstextes. Bei einer Temperatur von 0 sind die Sätze exakt wie im Trainingstext.
- Zusatzfrage: Das Hinzufügen eines Ausschnitts aus dem Wikipedia-Eintrag über Pferde führt zu keinen sinnvolleren Texten. Das Modell, das höchstens 5 Wörter zurückschaut, kommt hier trotz zusätzlicher Trainingstexte an seine Grenzen. Vermutlich unterscheiden sich die Texte sprachlich auch zu sehr: Der ursprüngliche Text über Pferde ist relativ umgangssprachlich formuliert, der Wikipedia-Text dagegen sehr wissenschaftlich.
