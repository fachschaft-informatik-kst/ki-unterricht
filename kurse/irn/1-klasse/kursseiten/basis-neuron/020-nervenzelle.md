<details class="kapitel" id="nervenzelle" data-kurz="Wie eine Nervenzelle Reize aufnimmt, gewichtet, summiert und weiterleitet.">
  <summary><span class="kapitel-nr">3.2</span>
    <h2 class="kapitel-titel">Das Vorbild: Die Nervenzelle</h2>
  </summary>
  <div class="kapitel-body">
    <figure class="concept-figure neuron-figure">
      <img alt="Schematische Nervenzelle mit Dendriten, Synapsen, Zellkörper, Axonhügel und Axon. Jedem Teil ist der passende Baustein des künstlichen Neurons zugeordnet." loading="lazy" src="grafiken/neuron_biologisch.svg"/>
      <figcaption>Das Vorbild: Eine Nervenzelle nimmt Reize auf, gewichtet sie an den Synapsen, summiert sie im Zellkörper und feuert, wenn die Summe gross genug ist. Genau diese Bausteine baut das künstliche Neuron nach, als Rechenmodell und nicht als Nachbau.</figcaption>
    </figure>
    <p><strong>Und der Bias?</strong> Die Nervenzelle feuert erst, wenn die Summe der Reize gross genug ist. Beim künstlichen Neuron übernimmt das der Bias <span class="tex">b</span>: Er wird zur Summe <span class="tex">\Sigma</span> dazugezählt. Die Regel lautet dann immer gleich: Ist <span class="tex">\Sigma + b \ge 0</span>, ist der Ausgabewert <span class="tex">y = 1</span>, sonst <span class="tex">y = 0</span>. Ein negativer Bias heisst: Es braucht starke Reize, bis das Neuron feuert.</p>
  </div>
</details>
