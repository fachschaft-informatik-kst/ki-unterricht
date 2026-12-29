<details class="kapitel" id="soekiagpt" data-kurz="Längere N-Gramme und die Temperatur bestimmen, wie verständlich und wie zufällig die Texte werden.">
  <summary><span class="kapitel-nr">3.6</span>
    <h2 class="kapitel-titel">N-Gramme und Temperatur mit SoekiaGPT</h2>
  </summary>
  <div class="kapitel-body">
    <p><a href="https://www.soekia.ch/GPT/" target="_blank" rel="noopener noreferrer">SoekiaGPT</a> der Pädagogischen Hochschule Schwyz ist ein Sprachmodell zum Ausprobieren. Es arbeitet nach demselben Prinzip wie das Trigramm-Sprachmodell, lässt sich aber genauer einstellen.</p>
    <h3>N-Gramme</h3>
    <p>Ein N-Gramm ist eine Folge von <span class="tex">N</span> Wörtern; ein Trigramm ist ein N-Gramm mit <span class="tex">N = 3</span>. SoekiaGPT bezieht standardmässig alle N-Gramme bis <span class="tex">N = 5</span> ein, also bis zu vier Wörter Rückblick. Deshalb sind seine Texte deutlich besser als die des Trigramm-Sprachmodells.</p>
    <p><strong>Je höher die Grenze für N, desto verständlicher werden die Texte.</strong> Gleichzeitig werden sie dem Trainingstext immer ähnlicher.</p>
    <h3>Temperatur</h3>
    <p>Die Temperatur legt fest, wie stark die Häufigkeiten bei der Auswahl des nächsten Wortes zählen:</p>
    <ul>
      <li><strong>Hohe Temperatur:</strong> Auch seltene Wörter werden oft gewählt. Der Text wird zufälliger und schwerer verständlich.</li>
      <li><strong>Tiefe Temperatur:</strong> Fast immer wird das häufigste Wort gewählt. Der Text bleibt nahe am Wortlaut des Trainingstextes.</li>
      <li><strong>Temperatur <span class="tex">0</span>:</strong> Die Sätze stimmen genau mit dem Trainingstext überein.</li>
    </ul>
    <h3>Hilft ein grösserer Trainingstext immer?</h3>
    <p>Nein. Fügt man weitere Texte hinzu, etwa einen Wikipedia-Artikel über Pferde, werden die Texte nicht automatisch sinnvoller. Ein Modell, das höchstens wenige Wörter zurückschaut, kommt an seine Grenzen. Zudem passen die Texte sprachlich oft nicht zusammen: Ein umgangssprachlicher Text und ein wissenschaftlicher Text ergeben gemischt einen holprigen Stil.</p>
    <p>Auffällig ist auch: SoekiaGPT reagiert kaum auf den Prompt. Es erzeugt ähnliche Texte, egal was man eingibt.</p>
  </div>
</details>
