// Build with scripts/copy_portal.py first. Set PORTAL_SITE, CHROMIUM_PATH,
// optional CHROMIUM_ARGS (JSON). Requires playwright-core.
const {chromium}=require('playwright-core'),{spawn}=require('node:child_process');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const server=spawn('python',['-m','http.server','8765','--bind','127.0.0.1','--directory',process.env.PORTAL_SITE||path.resolve(__dirname,'../dist')],{stdio:'ignore'});
 let browser;
 try{
  await new Promise(r=>setTimeout(r,600));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:JSON.parse(process.env.CHROMIUM_ARGS||'[]')});
  const p=await browser.newPage({viewport:{width:1440,height:1000}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());p.on('console',m=>{if(m.type()==='error')console.error('BROWSER',m.text());});
  await p.addInitScript(()=>document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("details.worksheet-alternative").forEach(el=>el.open=true);}));
  await p.goto('http://127.0.0.1:8765/bok/4-klasse/');
  assert((await p.locator('iframe[src*="lab/index"]').count())<=1,'Background preparation may start one managed Python session');
  assert.equal(await p.locator('#project-lab[open]').count(),0,'Background preparation must never open a notebook dialog');
  assert.equal(await p.locator('.course-card').count(),8);assert.equal(await p.locator('.nav a').count(),11);
  assert((await p.locator('.ki-notebook-block .ki-notebook-direct[href*="/lab/"]').count())>=7,
    'Every registered in-chapter notebook has a direct JupyterLite link');
  assert((await p.locator('iframe[src*="lab/index"]').count())<=1,
    'Notebook prewarming must not create competing Python sessions');
  // Visual geometry smoke test: keep overview cards sizeable on desktop.
  // Full-page desktop/mobile captures below remain available for review.
  const desktopCard=await p.locator('.course-card').first().boundingBox();
  assert(desktopCard&&desktopCard.width>=150&&desktopCard.height>=55,
    'Desktop course card collapsed or invisible');
  await p.screenshot({path:'/tmp/ki-portal-home.png',fullPage:true});
  assert.equal(await p.locator('.lesson-plan').count(),10);
  // Contextual glossary links keep learners in the lesson; answers open on demand.
  await p.locator('.nav a[href="#einstieg"]').click();
  await p.locator('#einstieg .glossary-related a[href="#glossar-ki"]').click();
  const glossaryDialog=p.locator('dialog.glossary-dialog');
  assert(await glossaryDialog.isVisible(),'Begriff wird ohne Kurswechsel erklärt');
  const quickAnswer=glossaryDialog.locator('details.glossary-answer');
  assert(!await quickAnswer.evaluate(el=>el.open),'Leitfrage-Antwort bleibt zunächst verborgen');
  const summary=quickAnswer.locator('summary');
  assert.equal(await summary.innerText(),'Antwort anzeigen');
  assert.equal(await summary.evaluate(el=>getComputedStyle(el,'::after').content),'none','Kein doppeltes Plus-Zeichen aus globalem Kurslayout');
  assert((await summary.boundingBox()).height>=44,'Antwort-Schalter ist ausreichend gross');
  await summary.click();
  assert(await quickAnswer.evaluate(el=>el.open),'Leitfrage-Antwort lässt sich aufklappen');
  assert.equal(await summary.innerText(),'Antwort verbergen');
  assert(await quickAnswer.locator('.glossary-answer-content').isVisible());
  await glossaryDialog.locator('.glossary-close').click();
  await p.locator('.nav a[href="#lernziele"]').click();await p.locator('#lernziele').waitFor({state:'visible'});assert.equal(await p.locator('#lernziele .grid > article').count(),8);
  assert.equal(await p.locator('#lernziele .grid > article').filter({hasText:'Eigenes Bildprojekt durchführen'}).locator('.section-label').innerText(),'05–07');
  assert.equal(await p.locator('#lernziele .grid > article').filter({hasText:'Fremdes Modell kritisch prüfen'}).locator('.section-label').innerText(),'08');
  assert.equal(await p.locator('#lernziele [data-skill]').count(),10);
  await p.locator('#lernziele > details > summary').click();
  assert(await p.locator('#lernziele > details').evaluate(el=>el.open),'Self-assessment must be expandable');
  await p.locator('#lernziele [data-skill="fremd_reproduktion"]').selectOption('sicher');
  await p.locator('#lernziele [data-skill="fremd_kritik"]').selectOption('hilfe');
  await p.reload();
  assert.equal(await p.locator('#lernziele [data-skill="fremd_reproduktion"]').inputValue(),'sicher');
  assert.equal(await p.locator('#lernziele [data-skill="fremd_kritik"]').inputValue(),'hilfe');
  // The assessment belongs to the project journal, not the learning goals.
  await p.locator('.sidebar-bottom a[href="#journal"]').click();
  await p.locator('#journal a[href="#bewertung"]').first().click();
  const scoring=p.locator('#bewertung [data-score]');assert.equal(await scoring.count(),11);
  assert((await p.locator('#grade-result').innerText()).includes('Noch keine Gesamtnote'));
  for(let i=0;i<11;i++)await scoring.nth(i).selectOption(i<6?'3':'0');assert((await p.locator('#grade-result').innerText()).includes('18 / 30 Punkte → Note 4.00'));
  // The four conversation criteria still accept 0–3 raw points each.
  for(const field of await scoring.all())await field.selectOption(/^k(?:7|8|9|10)$/.test(await field.getAttribute('data-score'))?'3':'0');
  assert((await p.locator('#grade-result').innerText()).includes('9 / 30 Punkte → Note 2.50'));
  await scoring.filter({has:p.locator('option[value="1"]')}).first().selectOption('1');
  await p.locator('[data-score="k7"]').selectOption('2');
  assert((await p.locator('#grade-result').innerText()).includes('9.25 / 30 Punkte → Note 2.50'));
  for(let i=0;i<11;i++)await scoring.nth(i).selectOption('3');assert((await p.locator('#grade-result').innerText()).includes('30 / 30 Punkte → Note 6.00'));
  for(let i=0;i<11;i++)await scoring.nth(i).selectOption('0');assert((await p.locator('#grade-result').innerText()).includes('0 / 30 Punkte → Note 1.00'));
  for(let i=0;i<11;i++)await scoring.nth(i).selectOption('2');assert((await p.locator('#grade-result').innerText()).includes('20 / 30 Punkte → Note 4.25'));
  await p.reload();assert((await p.locator('#grade-result').innerText()).includes('20 / 30 Punkte → Note 4.25'));await p.screenshot({path:'/tmp/ki-rubric.png',fullPage:true});
  // DL 8 is a separate, graded submission after the frozen own project. It uses the same roadmap-and-pages layout as the project.
  await p.locator('.nav a[href="#fremdmodell"]').click();
  assert.equal(await p.locator('#fremdmodell details.kapitel').count(),5,'DL 8 must have five pages');
  assert.equal(await p.locator('#fremdmodell .roadmap-step').count(),5,'DL 8 roadmap lists the start plus four stages');
  await p.locator('#fremdmodell .roadmap').waitFor({state:'visible'});
  assert.equal(await p.locator('#fremdmodell #dl8-start a[href="#dl8-warum"]').count(),1,'Roadmap start opens the idea page');
  for(const [stage,target] of Object.entries({1:'#dl8-vorbereiten',2:'#reproduktion',3:'#fremdtest',4:'#dl8-abschluss'}))
    assert.equal(await p.locator('#dl8-etappe-'+stage+' a.roadmap-go[href="'+target+'"]').count(),1,'DL 8 stage '+stage+' opens its own page');
  assert.equal(await p.locator('#fremdmodell .lesson-plan').count(),1,'DL 8 keeps its single lesson description');
  await p.locator('#dl8-etappe-2 a.roadmap-go').click();
  await p.waitForFunction(()=>document.querySelector('#fremdmodell #reproduktion')?.classList.contains('is-page'),null,{timeout:10000}); // hashchange shows the page asynchronously
  assert.equal(await p.locator('#fremdmodell #reproduktion').count(),1);
  assert.equal(await p.locator('#fremdmodell #fremdtest').count(),1);
  await p.locator('#fremdmodell textarea[data-journal="reproduktion"]').fill('Prüfsumme gleich; V1 A: 50 %, B: 75 %.');
  await p.locator('.nav-sub a[href="#dl8-abschluss"]').click();
  await p.waitForFunction(()=>document.querySelector('#fremdmodell #dl8-abschluss')?.classList.contains('is-page'),null,{timeout:10000}); // same navigation contract
  await p.locator('[data-answer="fremd_rueckmeldung"]').fill('Andere Beleuchtung gezielt prüfen.');
  for(const n of [1,2]){
    await p.locator('[data-answer="fremd_name_'+n+'"]').fill('Testperson '+n);
    for(const field of ['test','grenzen'])
      await p.locator('[data-answer="fremd_reflexion_'+n+'_'+field+'"]').fill('Begründung und Beleg '+n+' / '+field);
  }
  const dl8Download=p.waitForEvent('download');
  await p.locator('#download-fremdmodell').click();
  const dl8File=await dl8Download;
  assert.match(dl8File.suggestedFilename(),/^KI-Fremdauswertung-/);
  await dl8File.saveAs('/tmp/ki-fremdauswertung.zip');
  const bytes=fs.readFileSync('/tmp/ki-fremdauswertung.zip'),entries=new Map();
  let offset=0;
  while(offset+30<=bytes.length&&bytes.readUInt32LE(offset)===0x04034b50){
    const size=bytes.readUInt32LE(offset+18),nameLength=bytes.readUInt16LE(offset+26),extraLength=bytes.readUInt16LE(offset+28);
    const name=bytes.subarray(offset+30,offset+30+nameLength).toString('utf8'),begin=offset+30+nameLength+extraLength;
    entries.set(name,bytes.subarray(begin,begin+size).toString('utf8'));
    offset=begin+size;
  }
  assert(entries.has('Fremdauswertung.html')&&entries.has('Fremdauswertung.json'));
  assert(!entries.has('Journal.html')&&!entries.has('kursstand.json'));
  assert(![...entries.keys()].some(name=>name.startsWith('daten/')),'Do not re-export imported foreign pictures');
  const submitted=JSON.parse(entries.get('Fremdauswertung.json'));
  assert.equal(submitted.schema,'ki-fremdauswertung-v1');
  assert.equal(submitted.antworten.fremd_name_1,'Testperson 1');
  assert.equal(submitted.antworten.fremd_reflexion_2_grenzen,'Begründung und Beleg 2 / grenzen');
  assert.equal(submitted.antworten.fremd_reflexion_2_transfer,'','Optional reflection fields remain available but are not required');
  assert.match(entries.get('Fremdauswertung.html'),/Prüfsumme gleich/);
  assert.equal(await p.locator('[data-lab="lernarten.ipynb"]').count(),0);assert.equal(await p.locator('#lernarten a[href="https://inf-schule.de/ki/menueansicht/ki_erkunden/nim-spiel/lernstrecke"]').count(),1);

  await p.locator('.nav a[href="#einstieg"]').click();
    // DL1 two accessible matching activities: mouse drag, select fallback, feedback and reset.
    const rulesTask=p.locator('#einstieg [data-ki-sort-task="regeln"]');
    const termsTask=p.locator('#einstieg [data-ki-sort-task="begriffe"]');
    assert.equal(await rulesTask.locator('[data-ki-sort-card]').count(),4);
    assert.equal(await termsTask.locator('[data-ki-sort-card]').count(),5);
    assert(await rulesTask.locator('[data-ki-sort-check]').isDisabled());
    // Exercise the HTML5 drag-and-drop event contract deterministically in Chromium.
    const transfer=await p.evaluateHandle(()=>new DataTransfer());
    await rulesTask.locator('[data-ki-sort-card="automat"]').dispatchEvent('dragstart',{dataTransfer:transfer});
    await rulesTask.locator('[data-ki-sort-bin="regeln"]').dispatchEvent('dragover',{dataTransfer:transfer});
    await rulesTask.locator('[data-ki-sort-bin="regeln"]').dispatchEvent('drop',{dataTransfer:transfer});
    await rulesTask.locator('[data-ki-sort-card="automat"]').dispatchEvent('dragend',{dataTransfer:transfer});
    assert.equal(await rulesTask.locator('[data-ki-sort-card="automat"] select').inputValue(),'regeln',JSON.stringify(await rulesTask.evaluate(el=>({ready:el.classList.contains('ki-sort-ready'),pool:el.querySelector('[data-ki-sort-pool]').children.length,target:el.querySelector('[data-ki-sort-bin="regeln"] [data-ki-sort-target]').children.length}))),'Drag updates answer field');
    await rulesTask.locator('[data-ki-sort-card="uebersetzung"] select').selectOption('daten');
    await rulesTask.locator('[data-ki-sort-card="ampel"] select').selectOption('regeln');
    await rulesTask.locator('[data-ki-sort-card="gesicht"] select').selectOption('daten');
    await rulesTask.locator('[data-ki-sort-check]').click();
    assert((await rulesTask.locator('[data-ki-sort-status]').innerText()).includes('Alle 4 Beispiele richtig'));
    await rulesTask.locator('[data-ki-sort-reset]').click();
    assert.equal(await rulesTask.locator('[data-ki-sort-card="automat"] select').inputValue(),'');
    await termsTask.locator('[data-ki-sort-card="spam"] select').selectOption('deep');
    await termsTask.locator('[data-ki-sort-card="ampel"] select').selectOption('keine');
    await termsTask.locator('[data-ki-sort-card="schach"] select').selectOption('regelki');
    await termsTask.locator('[data-ki-sort-card="bilder"] select').selectOption('deep');
    await termsTask.locator('[data-ki-sort-card="text"] select').selectOption('generativ');
    await termsTask.locator('[data-ki-sort-check]').click();
    assert((await termsTask.locator('[data-ki-sort-status]').innerText()).includes('4 von 5 richtig'));
    assert.equal(await termsTask.locator('[data-ki-sort-card="spam"]').getAttribute('data-ki-sort-result'),'incorrect');
    await termsTask.locator('[data-ki-sort-card="spam"] select').selectOption('ml');
    await termsTask.locator('[data-ki-sort-check]').click();
    assert((await termsTask.locator('[data-ki-sort-status]').innerText()).includes('Alle 5 Beispiele richtig'));
    assert.equal(await termsTask.locator('select[data-answer]').count(),5);
    assert.equal(await p.locator('#einstieg-2 [data-answer="begriff_bsp_1"]').count(),0,'Free examples on worksheet');
    assert.equal(await p.locator('#einstieg-2 [data-answer="regeln_oder_daten"]').count(),0,'Reflection consolidated in final question');
    assert.equal(await p.locator('#einstieg .external-map').count(),0);
    assert.equal(await p.locator('#einstieg img[src="grafiken/ki_programmierung.png"]').count(),1);
    assert.equal(await p.locator('#einstieg img[src="grafiken/ki_einteilung.png"]').count(),1);
    assert.equal(await p.locator('#einstieg .timeline li').count(),9);

    // Both course palettes must distinguish rule-based milestones from data-driven ones.
    const milestoneBadgeColours=await p.locator('#einstieg-3 .section-intro .marke').evaluateAll(nodes=>
      nodes.map(node=>({label:node.textContent.trim(),background:getComputedStyle(node).backgroundColor,color:getComputedStyle(node).color})));
    assert.deepEqual(milestoneBadgeColours,[
      {label:'Programmierung durch Menschen',background:'rgb(84, 130, 53)',color:'rgb(255, 255, 255)'},
      {label:'Datengetriebene Programmierung',background:'rgb(51, 65, 85)',color:'rgb(255, 255, 255)'}
    ],'Markers match green/slate DL1 programming graphic');
    const legendDescription=await p.locator('#einstieg-3 .section-intro').innerText();
    assert(legendDescription.includes('Programmierung durch Menschen')&&legendDescription.includes('Datengetriebene Programmierung')&&legendDescription.includes('KI-Winter'));
    assert.equal(await p.locator('#einstieg-3 .section-intro a[href="#einstieg-1"]').count(),1,'Legend links to chapter 1 graphic');
    const introLayout=await p.locator('#einstieg-3 .section-intro').evaluate(el=>({width:el.getBoundingClientRect().width,containerWidth:el.parentElement.clientWidth-parseFloat(getComputedStyle(el.parentElement).paddingLeft)-parseFloat(getComputedStyle(el.parentElement).paddingRight),maxWidth:getComputedStyle(el).maxWidth,align:getComputedStyle(el).textAlign,hyphens:getComputedStyle(el).hyphens}));
    assert.equal(introLayout.maxWidth,'none','Milestone intro must not be limited to 760px');
    assert.equal(introLayout.align,'justify','Milestone intro uses justified text');
    assert.equal(introLayout.hyphens,'auto','Milestone intro allows hyphenation');
    assert(Math.abs(introLayout.width-introLayout.containerWidth)<2,'Milestone intro fills its chapter box');
    const projectIntroStyle=await p.locator('#projekt-2 .kapitel-body > .section-intro').evaluate(el=>({maxWidth:getComputedStyle(el).maxWidth,textAlign:getComputedStyle(el).textAlign}));
    assert.deepEqual(projectIntroStyle,{maxWidth:'none',textAlign:'justify'},'Project chapter introductions also use the full box width');
    assert.equal(await p.locator('#projekt .roadmap-step').count(),7,'Project roadmap lists the start plus six stages');
    assert.equal(await p.locator('#ablauf [id^="projekt-etappe-"]').count(),6,'Six project stages remain accessible');
    assert.equal(await p.locator('#projekt-start a[href="#projekt-regeln"]').count(),1,'Roadmap start opens the data rules path');
    for(const [stage,target] of Object.entries({1:'#projekt-2',2:'#projekt-3',3:'#projekt-4',4:'#projekt-4',5:'#projekt-abschluss',6:'#projekt-abschluss'}))
      assert.equal(await p.locator('#projekt-etappe-'+stage+' a.roadmap-go[href="'+target+'"]').count(),1,'Stage '+stage+' opens its own page');
    assert.equal(await p.locator('#projekt .lesson-plan[open]').count(),0,'Project lesson descriptions start collapsed');
    assert.equal(await p.locator('#journal #projekt-werkbank #start-project').count(),1,'Project notebook starts in the workbench');
    assert.equal(await p.locator('#projekt-3 #projekt-fotostudio #start-studio').count(),1,'Photo studio belongs to stage 2 on the data and photos page');
    assert.equal(await p.locator('#projekt-regeln #daten [data-answer="projekt_datencheck"]').count(),1,'The data rules path keeps its saved self-check');
    assert.equal(await p.locator('#projekt #studio-frame').count(),1,'Embedded photo studio stays in the project section');
    assert.equal(await p.locator('#journal #studio-frame').count(),0,'Do not duplicate photo studio on the journal page');
    assert.equal(await p.locator('#journal #start-studio').count(),0,'Journal is for the model experiment, not photo preparation');
    assert.equal(await p.locator('#journal #projekt-reflexionen .journal-step').count(),5,'All five saved reflections remain available');
    const reflectionFields=p.locator('#projekt-reflexionen [data-journal]');
    assert((await reflectionFields.count())>0,'Project reflections must contain editable journal fields');
    assert.equal(await p.locator('#projekt-reflexionen [data-journal][data-optional]').count(),0,'Project reflections are no longer optional');
    for(const step of await p.locator('#projekt-reflexionen .journal-step').all()){
      const fields=step.locator('[data-journal]');
      assert((await fields.count())>0,'Each reflection must have a saved field');
      assert.equal(await step.locator('.completion').innerText(),'0 / '+await fields.count(),'Completion matches current required fields');
    }



    // All nine history titles open sourced image panels without losing lesson position.
    assert.equal(await p.locator('#einstieg-3 .milestone-trigger').count(),9);
    const firstHistory=p.locator('#einstieg-3 .milestone-trigger').first();
    // Native browser activation is tested without Playwright auto-scrolling
    // the target; opening and closing must preserve the actual reading position.
    const historyScrollBefore=await p.evaluate(()=>{window.scrollTo({top:320,behavior:'instant'});return window.scrollY});
    assert(historyScrollBefore>80,'Timeline page is scrollable');
    const historyHashBefore=await p.evaluate(()=>location.hash);
    await firstHistory.evaluate(el=>el.click());
    await p.waitForTimeout(80);
    assert.equal(await p.evaluate(()=>window.scrollY),historyScrollBefore,'Opening a milestone must not scroll to the top');
    assert.equal(await p.evaluate(()=>location.hash),historyHashBefore,'Opening a milestone must not navigate');
    const historyDialog=p.locator('dialog.milestone-dialog');
    assert(await historyDialog.isVisible(),'KI history title opens a modal');
    assert(await historyDialog.locator('img[alt]').count());
    assert((await historyDialog.locator('figcaption').innerText()).length>60);
    assert((await historyDialog.locator('.milestone-source a').getAttribute('href')).includes('commons.wikimedia.org/wiki/File:'));
    await p.keyboard.press('Escape');
    await historyDialog.waitFor({state:'hidden'});
    // A hidden native dialog can still have its "close" event pending.
    // Check the focus-return contract after that event rather than racing it.
    await p.waitForFunction(()=>
      document.activeElement===document.querySelector('#einstieg-3 .milestone-trigger'),
      null,{timeout:3000});
    assert.equal(await p.evaluate(()=>window.scrollY),historyScrollBefore,'Closing a milestone must preserve scroll');
    await p.locator('#einstieg-3 [data-milestone-open="alexnet"]').evaluate(el=>el.click());
    assert((await historyDialog.innerText()).includes('AlexNet'));
    assert.equal(await p.evaluate(()=>window.scrollY),historyScrollBefore,'Opening another popup keeps position');
    await historyDialog.locator('.milestone-close').click();

    // Keep structural chapter coverage without freezing teaching content.
    for(const id of ['einstieg','lernarten','perzeptron','netze','sprache','gesellschaft','projekt']){
      const ids=await p.locator('#'+id+' details.kapitel').evaluateAll(nodes=>nodes.map(el=>el.id));
      assert(ids.length>0 && ids.every(Boolean) && new Set(ids).size===ids.length,
        id+': chapters must have unique navigation targets');
    }
    const introIds=await p.locator('#einstieg details.kapitel').evaluateAll(nodes=>nodes.map(el=>el.id));
    const introLinks=await p.locator('.nav-sub a').evaluateAll(nodes=>nodes.map(el=>el.hash));
    for(const id of introIds)assert.equal(introLinks.filter(h=>h==='#'+id).length,1,
      'Introduction navigation must reflect the authored chapters: '+id);
    assert.equal(await p.locator('.kapitel-uebersicht, .kapitel-karte').count(),0,'Duplicate chapter overview must be absent');
    await p.locator('#einstieg-3 > summary').click();
    assert.equal(await p.locator('#einstieg-3').evaluate(e=>e.open),false);
    await p.locator('.nav-sub a[href="#einstieg-3"]').click();
    await p.waitForFunction(()=>document.getElementById('einstieg-3').open);
    await p.locator('#einstieg-2 > summary').click();
    assert.equal(await p.locator('#einstieg-2').evaluate(e=>e.open),false);
    await p.locator('.nav-sub a[href="#einstieg-2"]').click();
    await p.waitForFunction(()=>document.getElementById('einstieg-2').open);
    assert.equal(await p.locator('#einstieg table.typen').count(),1);
    for(const key of ['ki_ordnung','gesetze'])assert.equal(await p.locator('#einstieg [data-answer="'+key+'"]').count(),0);
    assert.equal(await p.locator('#einstieg [data-answer="begriffe"]').count(),1);
  await p.locator('.nav a[href="#lernarten"]').click();
  await p.locator('#lernarten').waitFor({state:'visible'});
  const systemsOverview=p.locator('#lernarten-1, #lernarten-2, #lernarten-3');
  assert.equal(await systemsOverview.count(),3);
  const systemsText=(await systemsOverview.allInnerTexts()).join(' ');
  assert(systemsText.includes('Wissensbasiert · Regeln anwenden'));
  assert(systemsText.includes('Lernend · Muster aus Daten'));
  assert.equal(await systemsOverview.locator('img').getAttribute('alt').then(value=>value.includes('Erfahrungsschatz')),true);
  assert.equal(await systemsOverview.locator('img').getAttribute('src'),'https://inf-schule.de/content/5_ki/1_menueansicht/1_basiswissen_ki/2_lernarten/2_erkundung_LernendeSysteme/evas.png');
  assert.equal(await systemsOverview.locator('a[href="https://en.akinator.com/"]').count(),1);
  assert.equal(await systemsOverview.locator('a[href="https://pair-code.github.io/tsne-visual-recommender/"]').count(),1);
  assert.equal(await systemsOverview.locator('iframe').count(),0);
  assert.equal(await systemsOverview.locator('a[href*="inf-schule.de"]').count(),0);
  await p.waitForFunction(()=>document.querySelector('#lernarten .lesson-steps article b')?.textContent==='Überwacht · mit Labels');
  const learningCards=p.locator('#lernarten .lesson-steps article');
  assert.equal(await learningCards.count(),3);
  assert((await learningCards.nth(0).textContent()).includes('Überwacht · mit Labels'));
  assert.equal(await learningCards.nth(0).locator('a[href="https://inf-schule.de/kids/computerinalltag/lernende-systeme/schritt2"]').count(),1);
  assert.equal(await learningCards.nth(0).locator('a[href="https://quickdraw.withgoogle.com/"]').count(),1);
  assert((await learningCards.nth(0).textContent()).includes('öffentlichen Datensatz'));
  assert((await learningCards.nth(1).textContent()).includes('Unüberwacht · ohne Labels'));
  assert.equal(await learningCards.nth(1).locator('a[href="https://www.naftaliharris.com/blog/visualizing-k-means-clustering/"]').count(),1);
  assert((await learningCards.nth(2).textContent()).includes('Verstärkend · mit Rückmeldung'));
  assert.equal(await learningCards.nth(2).locator('a[href="https://inf-schule.de/ki/menueansicht/ki_erkunden/nim-spiel/lernstrecke"]').count(),1);
  assert.equal(await p.locator('#nim-example').count(),0);assert.equal(await p.locator('#lernarten h2').filter({hasText:'Verstärkendes Lernen erkunden'}).count(),0);
  assert.equal(await p.locator('#lernarten [data-answer="nim"]').count(),0);
  const groupMemory=p.locator('#lernarten details.kapitel').filter({has:p.locator('[data-answer="lernart_sicherung"]')});
  const memoryIntro=p.locator('#lernarten-4 .group-memory-instructions');
  assert((await memoryIntro.innerText()).includes('In Fünfergruppen'));
  assert((await p.locator('#lernarten-7 .memory-round').innerText()).includes('+1 Punkt'));
  for(const [n,key] of [[5,'memory-supervised'],[6,'memory-unsupervised'],[7,'memory-reinforcement']])assert.equal(await p.locator('#lernarten-'+n+' [data-answer="'+key+'"]').count(),0);
  const groupMemoryNote=await groupMemory.locator('.detail-body > p.small').innerText();
  assert(groupMemoryNote.includes('NIM'));assert(groupMemoryNote.includes('NIM ist das separate Beispiel'));
  const knowledgeCheck=p.locator('#lernarten details').filter({has:p.locator('#memory-board')});
  assert((await knowledgeCheck.locator('summary').innerText()).includes('Wissenssicherung'));
  await knowledgeCheck.locator('summary').click();assert.equal(await p.locator('.memory-card').count(),6);
  assert.equal(await p.locator('.memory-reward-guide').count(),0);
  assert.equal(await p.locator('#memory-status').innerText(),'Drehen Sie zwei Karten um.');
  const memoryCards=p.locator('#memory-board .memory-card');await memoryCards.nth(0).click();await memoryCards.nth(1).click();
  await p.waitForFunction(()=>{const text=document.querySelector('#memory-status').textContent;return text.includes('von 3 Paaren gefunden')||text.includes('Dieses Paar passt noch nicht zusammen');});
  await p.locator('#memory-reset').click();assert.equal(await p.locator('#memory-status').innerText(),'Drehen Sie zwei Karten um.');
  const memoryObservations=p.locator('#lernarten [data-answer^="memory-"]');
  assert.equal(await memoryObservations.count(),0);

  await p.locator('#lernarten [data-answer="lernart_sicherung"]').fill('Labels, Ähnlichkeit und Rückmeldungen sind unterschiedliche Lernsignale.');
  await p.locator('.nav a[href="#perzeptron"]').click();
  assert.equal(await p.locator('#perzeptron [data-answer="neuron_wozu"]').count(),0,'Worksheet-only task must not reappear as an online field');
  await p.locator('#perzeptron [data-answer="perzeptron"]').fill('0.5');await p.locator('.nav a[href="#netze"]').click();await p.locator('#netze [data-answer="xornetz_1"]').selectOption('3');
  await p.locator('.nav a[href="#sprache"]').click();
  await p.locator('#sprache [data-answer="pst_beob"]').fill('Am Samstag gehe ich Brot');await p.locator('#sprache [data-answer="netz_kennt"]').selectOption('ja');
  await p.locator('.nav a[href="#gesellschaft"]').click();
  await p.locator('#gesellschaft [data-answer="wmd_bild_u"]').selectOption('nein');await p.locator('#gesellschaft [data-answer="these_begruendung"]').fill('Kredit abgelehnt');
  await p.locator('.nav a[href="#netze"]').click();
  await p.locator('#netze [data-answer="zif_16"]').fill('95');await p.locator('#netze [data-answer="zif_brauchbar"]').selectOption('8');
  await p.locator('.sidebar-bottom a[href="#journal"]').click();
  await p.locator('[data-journal="names"]').fill('Ada & Alan <script>alert(1)</script>');
  await p.locator('[data-journal="class"]').fill('4f · Obst');
  await p.locator('[data-journal="purpose"]').fill('Äpfel und Birnen unterscheiden.');
  await p.reload();await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.waitForFunction(()=>document.querySelector('[data-journal="names"]').value.includes('Ada'));
  await p.screenshot({path:'/tmp/ki-portal-journal.png',fullPage:true});
  await p.locator('a[href="#sicherung"]').first().click();
  assert.equal(await p.locator('#sicherung.project-transfer').count(),1);
  assert.equal(await p.locator('.project-transfer-primary #download-backup').count(),1);
  assert.equal(await p.locator('#restore-package').count(),1);
  assert(await p.locator('#download-backup').getAttribute('class').then(value=>value.includes('primary')));
  assert.equal(await p.locator('.project-submission-action #download-submission').count(),1);
  assert.equal(await p.locator('#download-backup').innerText(),'Arbeitsstand als ZIP sichern ↓');
  assert.equal(await p.locator('label[for="restore-package"]').innerText(),'ZIP wiederherstellen ↑');
   assert.equal(await p.locator('.transfer-step').count(),4,'Steps for answers, attachments, ZIP and submission');
   assert.equal(await p.locator('#submission-check li').count()>0,true,'Missing items must be shown as a readable checklist');
   assert.equal(await p.locator('#export-state').isVisible(),false,'Legacy JSON export must not compete with ZIP backup');
  assert.equal(await p.locator('#download-answers').isVisible(),true,'Answer export must be obvious');
  const answersDownload=p.waitForEvent('download');
  await p.locator('#download-answers').click();
  const answerFile=await answersDownload;await answerFile.saveAs('/tmp/ki-portal-answers.json');
  const answerJSON=JSON.parse(fs.readFileSync('/tmp/ki-portal-answers.json','utf8'));
  assert.equal(answerJSON.schema,'ki-kursantworten-v1');
  assert.equal(answerJSON.answers.perzeptron,'0.5');
  assert.equal(answerJSON.answers.xornetz_1,'3','Select answers must be exported');
  assert.match(answerJSON.journal.names,/Ada/);
  await p.locator('.sidebar-bottom a[href="#journal"]').click();
  await p.locator('[data-journal="names"]').fill('Wird durch JSON ersetzt');
  await p.locator('.nav a[href="#perzeptron"]').click();
  await p.locator('[data-answer="perzeptron"]').fill('9.0');
  await p.locator('a[href="#sicherung"]').first().click();
  await p.locator('#restore-answers').setInputFiles('/tmp/ki-portal-answers.json');
  await p.waitForFunction(()=>document.querySelector('#answers-transfer-status')?.textContent?.includes('wiederhergestellt'));
  await p.locator('.nav a[href="#perzeptron"]').click();
  assert.equal(await p.locator('[data-answer="perzeptron"]').inputValue(),'0.5');
  assert.equal(await p.locator('[data-answer="xornetz_1"]').inputValue(),'3');
  await p.locator('.sidebar-bottom a[href="#journal"]').click();
  assert.match(await p.locator('[data-journal="names"]').inputValue(),/Ada/);
  await p.locator('a[href="#sicherung"]').first().click();
  await p.locator('#restore-answers').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"schema":"wrong","answers":{},"journal":{}}')});
  await p.waitForFunction(()=>document.querySelector('#answers-transfer-status')?.textContent?.includes('Keine gültige Antwortdatei'));
  await p.locator('#attachments').setInputFiles([{name:'fotos.json',mimeType:'application/json',buffer:Buffer.from('{"schema":"test"}')},{name:'äpfel.png',mimeType:'image/png',buffer:Buffer.from([137,80,78,71,13,10,26,10])}]);
  await p.waitForFunction(()=>document.querySelectorAll('#attachment-list li').length===2);
  let downloaded=p.waitForEvent('download');await p.locator('#download-backup').click();const zip=await downloaded;assert.match(zip.suggestedFilename(),/^KI-Projektstand-/);await zip.saveAs('/tmp/ki-portal-backup.zip');
  await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.locator('[data-journal="names"]').fill('Changed');await p.locator('a[href="#sicherung"]').first().click();
  await p.locator('#restore-package').setInputFiles('/tmp/ki-portal-backup.zip');await p.waitForFunction(()=>document.querySelector('#download-status').textContent.includes('Projektstand wiederhergestellt'));
  await p.locator('.sidebar-bottom a[href="#journal"]').click();assert((await p.locator('[data-journal="names"]').inputValue()).includes('Ada'));
  await p.locator('.nav a[href="#perzeptron"]').click();
  assert.equal(await p.locator('#perzeptron [data-answer="perzeptron"]').inputValue(),'0.5');await p.locator('.nav a[href="#netze"]').click();assert.equal(await p.locator('#netze [data-answer="xornetz_1"]').inputValue(),'3');
  await p.locator('.nav a[href="#sprache"]').click();
  assert.equal(await p.locator('#sprache [data-answer="pst_beob"]').inputValue(),'Am Samstag gehe ich Brot');assert.equal(await p.locator('#sprache [data-answer="netz_kennt"]').inputValue(),'ja');
  await p.locator('.nav a[href="#gesellschaft"]').click();
  assert.equal(await p.locator('#gesellschaft [data-answer="wmd_bild_u"]').inputValue(),'nein');assert.equal(await p.locator('#gesellschaft [data-answer="these_begruendung"]').inputValue(),'Kredit abgelehnt');
  await p.locator('.nav a[href="#netze"]').click();
  assert.equal(await p.locator('#netze [data-answer="zif_16"]').inputValue(),'95');assert.equal(await p.locator('#netze [data-answer="zif_brauchbar"]').inputValue(),'8');
  await p.locator('.nav a[href="#lernarten"]').click();



  assert((await p.locator('#lernarten [data-answer="lernart_sicherung"]').inputValue()).includes('unterschiedliche Lernsignale'));
  await p.locator('.nav a[href="#sprache"]').click();
  const papagei=p.locator('#sprache .external-map iframe');
  assert.equal(await papagei.count(),1);assert.equal(await papagei.getAttribute('src'),'https://inf-schule.de/ki/menueansicht/ki_erkunden/papagei/lernstrecke');
  assert.equal(await papagei.getAttribute('title'),'Papagei-Lernstrecke von inf-schule.de');
  assert.equal(await p.locator('#sprache #language-corpus').count(),0);
  assert.equal(await p.locator('#sprache #papagei-placeholder').count(),0);
    const turing=p.locator('#sprache .turing-activity a');
    assert.equal(await turing.getAttribute('href'),'https://humanornot.so/start-search');assert.equal(await turing.getAttribute('target'),'_blank');
    assert((await p.locator('#sprache .turing-activity').innerText()).includes('Keine persönlichen Angaben teilen'));
  assert.equal(await p.locator('#sprache #language-corpus').count(),0);
  await p.setViewportSize({width:390,height:844});await p.locator('.nav a[href="#start"]').click();await p.locator('#start').waitFor({state:'visible'});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));const mobileCard=await p.locator('.course-card').first().boundingBox();assert(mobileCard&&mobileCard.width>=120,'Mobile overview card collapsed');await p.screenshot({path:'/tmp/ki-portal-mobile.png',fullPage:true});
  assert.deepEqual(errors,[]);console.log('PASS portal navigation, persistence, attachments, ZIP download/import, Papagei learning path, mobile and page errors');
  await p.setViewportSize({width:1440,height:1000});await p.locator('.nav a[href="#perzeptron"]').click();await p.locator('[data-lesson="03"] summary').click();await p.screenshot({path:'/tmp/ki-lesson-plan.png',fullPage:true});
  if(process.env.CHECK_NOTEBOOK){
   // The notebook is now a modal editor. Return to the lesson before using
   // course navigation/backups. The live iframe continues running when closed.
   const dismissNotebook=async()=>{
     const close=p.locator('#project-lab[open] .lab-close-toggle');
     if(await close.count()){
       await close.click();
       await p.waitForFunction(()=>!document.querySelector('#project-lab')?.open);
     }
   };
   await p.setViewportSize({width:1440,height:1000});await dismissNotebook();await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.locator('#start-project').click();
   // An idle-prewarmed notebook can already be ready when the learner clicks.
   // Verify that the iframe is never exposed while it is still initializing.
   const initial=await p.evaluate(()=>{
     const loader=document.querySelector('#project-lab-loading');
     const frame=document.querySelector('#project-frame');
     return {loading:!loader.hidden,phase:loader.dataset.state,ready:frame.dataset.ready,inert:frame.inert};
   });
   if(initial.loading){
     assert.equal(initial.phase,'loading','Spinner must cover notebook during initialization');
     assert.equal(initial.inert,true,'Notebook stays inert until initialization completes');
   }else assert.equal(initial.ready,'yes','Notebook without a spinner must already be ready');
   await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes',null,{timeout:180000}).catch(async e=>{console.log('FRAME',await p.frameLocator('#project-frame').locator('body').innerText());console.log('ERRORS',errors);throw e;});
   assert.equal(await p.locator('#project-lab-loading').isVisible(),false,'Spinner must disappear after all startup cells');
   assert.equal(await p.locator('#project-frame').getAttribute('inert'),null,'Ready notebook must accept input');
   const f=p.frameLocator('#project-frame');assert.equal(await f.locator('.jp-SideBar:visible').count(),0);assert.equal(await f.locator('#jp-top-panel:visible').count(),0);assert.equal(await f.locator('#jp-left-stack:visible').count(),0);
   assert(await f.locator('.jp-NotebookPanel').evaluate(e=>{const r=e.getBoundingClientRect();return r.left===0&&r.top===0&&Math.abs(r.width-innerWidth)<2;}));
   await p.screenshot({path:'/tmp/ki-portal-embedded.png',fullPage:true});
   await dismissNotebook();await p.locator('a[href="#sicherung"]').first().click();downloaded=p.waitForEvent('download');await p.locator('#download-backup').click();const file=await downloaded;await file.saveAs('/tmp/ki-portal-notebook.zip');
   assert.equal(await p.locator('iframe[src*="lab/index"]').count(),1);
   console.log('PASS independent project initializes on demand, hides file navigation and exports real notebook');
  await p.reload();await dismissNotebook();await p.locator('a[href="#sicherung"]').first().click();await p.locator('#restore-package').setInputFiles('/tmp/ki-portal-notebook.zip');await p.waitForFunction(()=>document.querySelector('#download-status').textContent.includes('Projektstand wiederhergestellt'));
   await dismissNotebook();await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.locator('#start-project').click();await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.restored==='yes',null,{timeout:180000}).catch(async e=>{console.log('RESTORE STATUS',await p.locator('#project-lab-status').innerText());console.log('RESTORE FRAME',await p.frameLocator('#project-frame').locator('body').innerText());throw e;});
   assert.equal(await p.frameLocator('#project-frame').locator('.jp-CodeCell').nth(3).locator('.jp-InputPrompt').innerText(),'[ ]:');
   console.log('PASS imported notebook restored inside iframe without automatic training or test');
   if(process.env.CHECK_TRAINING){
    const cells=p.frameLocator('#project-frame').locator('.jp-NotebookPanel:not(.lm-mod-hidden) .jp-CodeCell');
    assert.equal(await cells.nth(3).locator('.jp-InputPrompt').innerText(),'[ ]:');
    const testCellIndex=(await cells.allInnerTexts()).findIndex(t=>t.includes('AUSGEWAEHLT ='));
    assert(testCellIndex>=0,'Final test cell exists');
    for(let i=0;i<=testCellIndex;i++){
     const editor=cells.nth(i).locator('.cm-content');await editor.click();
     if(i===testCellIndex)await editor.fill("AUSGEWAEHLT = 'B'\nBEGRUENDUNG = 'Wir wählen B anhand der Validierung; bei Gleichstand bevorzugen wir die vielfältigere Trainingsauswahl.'\nTEST_FREIGEBEN = True\ntest = foto.projekt_test(experiment, AUSGEWAEHLT, BEGRUENDUNG, TEST_FREIGEBEN)");
     await p.keyboard.press('Shift+Enter');
     await p.waitForFunction(i=>{const text=document.querySelector('#project-frame').contentDocument.querySelectorAll('.jp-CodeCell')[i].querySelector('.jp-InputPrompt').textContent;return /\[\d+\]/.test(text);},i,{timeout:180000});
     assert.equal(await cells.nth(i).locator('.jp-OutputArea-error').count(),0,await cells.nth(i).innerText());
    }
    await dismissNotebook();await p.locator('a[href="#sicherung"]').first().click();downloaded=p.waitForEvent('download');await p.locator('#download-backup').click();await(await downloaded.catch(async e=>{console.log('EXPORT STATUS',await p.locator('#download-status').innerText());console.log('CELLS',await cells.allInnerTexts());throw e;})).saveAs('/tmp/ki-portal-trained.zip');
    console.log('PASS actual training, manual final test and result package');
    const kernelBefore=await p.locator('#project-frame').getAttribute('data-kernel-id');await dismissNotebook();await p.locator('.nav a[href="#perzeptron"]').click();await p.locator('[data-lab="perzeptron_und_neuronale_netze.ipynb"]').first().click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/perzeptron_und_neuronale_netze.ipynb',null,{timeout:180000});
    assert.notEqual(await p.locator('#project-frame').getAttribute('data-kernel-id'),kernelBefore);
    assert.equal(await p.locator('iframe[src*="lab/index"]').count(),2,
      'The project and neuron notebook must retain separate cached sessions');
    assert.equal(await p.frameLocator('#project-frame').locator('.jp-NotebookPanel').count(),1);
    assert((await p.frameLocator('#project-frame').locator('body').innerText()).includes('Gewichte'));
     assert.equal(await p.locator('#project-lab-loading').isVisible(),false,'Spinner must also disappear after neuron startup');
     const liveTable=p.frameLocator('#project-frame').locator('.widget-html table').first();
     await liveTable.waitFor({state:'visible'});
     assert.equal(await liveTable.locator('tbody tr').count(),8,'Expected eight swim situations');
     // The interactive figure must match the swimming example on the lesson
     // page, and change when one of its three scenario inputs changes.
     const neuronFigure=p.frameLocator('#project-frame').locator('.widget-html img[alt^="Schwimmbad-Neuron"]').first();
     await neuronFigure.waitFor({state:'visible'});
     const originalNeuron=await neuronFigure.getAttribute('src');
     assert(originalNeuron.startsWith('data:image/svg+xml;base64,'));
     const originalSvg=Buffer.from(originalNeuron.split(',')[1],'base64').toString('utf8');
     assert(originalSvg.includes('Eingaben')&&originalSvg.includes('Gewichte')&&originalSvg.includes('Neuron')&&originalSvg.includes('Ausgabe'));
     assert(originalSvg.includes('= +0')&&originalSvg.includes('>Ja</text>'));
     const checks=p.frameLocator('#project-frame').locator('.jp-CodeCell').nth(1).locator('.widget-checkbox input[type="checkbox"]');
     assert.equal(await checks.count(),3,'Expected all three changeable situation inputs');
     await checks.nth(2).uncheck();
     await p.waitForFunction(before=>{
       const image=document.querySelector('#project-frame')?.contentDocument?.querySelector('.widget-html img[alt^="Schwimmbad-Neuron"]');
       return image&&image.getAttribute('src')!==before;
     },originalNeuron,{timeout:20000});
     const updatedSvg=Buffer.from((await neuronFigure.getAttribute('src')).split(',')[1],'base64').toString('utf8');
     assert(updatedSvg.includes('= +1')&&updatedSvg.includes('>Ja</text>'),'Changing an input must update the weighted sum and output');
     assert(!/FloatSlider\(value=|HTML\(value=/.test(await p.frameLocator('#project-frame').locator('.jp-CodeCell').nth(1).locator('.jp-OutputArea').innerText()),'Notebook must show widgets without echoing their Python repr');
     await liveTable.scrollIntoViewIfNeeded();
     await p.screenshot({path:'/tmp/ki-notebook-interactive-table.png',fullPage:true});
     const lessonCells=p.frameLocator('#project-frame').locator('.jp-CodeCell');
    assert(/\[\d+\]/.test(await lessonCells.nth(1).locator('.jp-InputPrompt').innerText()));
    // DL3 retains four visualized AND/OR cases but must not show XOR.
    const smallNeuron='img[alt^="Neuron: Eingaben"]';
    const gateCell=lessonCells.nth(2);
    const gateCards=gateCell.locator(smallNeuron);
    await gateCards.first().waitFor({state:'visible'});
    assert.equal(await gateCards.count(),4,'AND must show one neuron per input pair');
    assert.equal(await gateCell.locator('.widget-dropdown option:text-is("XOR")').count(),0,'XOR belongs in DL4');
    const andSource=await gateCards.last().getAttribute('src');
    assert(andSource.startsWith('data:image/svg+xml;base64,'));
    assert(Buffer.from(andSource.split(',')[1],'base64').toString('utf8').includes('Ziel 1 ✓'));
    await gateCell.locator('.widget-dropdown select').selectOption('OR');
    await p.waitForFunction(()=>{
      const html=document.querySelector('#project-frame')?.contentDocument
        ?.querySelectorAll('.jp-CodeCell')[2]?.innerText||'';
      return html.includes('Gatter: OR');
    },null,{timeout:20000});
    assert.equal(await gateCards.count(),4,'Changing the gate must preserve all four neuron cases');
    assert((await gateCell.innerText()).includes('2/4 richtig'),'OR must initially be 2/4 with AND weights');
    const learnCell=lessonCells.nth(3);
    await learnCell.locator(smallNeuron).first().waitFor({state:'visible'});
    assert.equal(await learnCell.locator(smallNeuron).count(),1,'Learning should show its starting neuron');
    await learnCell.getByRole('button',{name:'Ganze Runde ▶▶'}).click();
    await p.waitForFunction(()=>{
      const cell=document.querySelector('#project-frame')?.contentDocument?.querySelectorAll('.jp-CodeCell')[3];
      return cell?.querySelectorAll('img[alt^="Neuron: Eingaben"]').length===2;
    },null,{timeout:30000});
    assert((await learnCell.innerText()).includes('Vorher · Entscheidung'));
    assert((await learnCell.innerText()).includes('Nachher · neue Gewichte'));
    const prior=await lessonCells.nth(1).locator('.jp-InputPrompt').innerText();await lessonCells.nth(1).locator('.cm-content').click();await p.keyboard.press('Shift+Enter');
    await p.waitForFunction(prior=>{const text=document.querySelector('#project-frame').contentDocument.querySelectorAll('.jp-CodeCell')[1].querySelector('.jp-InputPrompt').textContent;return /\[\d+\]/.test(text)&&text!==prior;},prior);
    // DL4 now starts with its own single-neuron XOR experiment after the theory.
    await dismissNotebook();await p.locator('.nav a[href="#netze"]').click();
    assert.equal(await p.locator('#netze-1 [data-lab="xor_einzelne_neuronen.ipynb"]').count(),1);
    assert.equal(await p.locator('#netze-3 [data-lab="mehrschichtige_netze.ipynb"]').count(),1);
    assert.equal(await p.locator('#netze-5 [data-lab="ziffernerkennung.ipynb"]').count(),1);
    await dismissNotebook();await p.locator('#netze-1 [data-lab="xor_einzelne_neuronen.ipynb"]').click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/xor_einzelne_neuronen.ipynb',null,{timeout:180000});
    const xorCells=p.frameLocator('#project-frame').locator('.jp-CodeCell');
    const xorCell=xorCells.nth(1);
    await xorCell.locator(smallNeuron).first().waitFor({state:'visible'});
    assert.equal(await xorCell.locator(smallNeuron).count(),4,'DL4 starts with four OR decisions');
    await xorCell.getByText('Gatter: OR · 4/4 richtig.',{exact:true}).waitFor({state:'visible'});
    const dl4Gate=xorCell.locator('.widget-dropdown select');
    assert.equal(await dl4Gate.inputValue(),'OR','The published experiment starts with OR');
    assert.equal(await dl4Gate.locator('option:text-is("XOR")').count(),1,'XOR should be selectable in DL4');
    await dl4Gate.selectOption('XOR');
    await xorCell.getByText('Gatter: XOR · 3/4 richtig.',{exact:true}).waitFor({state:'visible',timeout:30000});
    assert.equal(await xorCell.locator(smallNeuron).count(),4,'Switching to XOR must retain all four cases');
    assert((await xorCell.locator('.jp-OutputArea').innerText()).includes('Ziel'));
    // Network experiment is another notebook, not the XOR single-neuron cell.
    await dismissNotebook();await p.locator('#netze-3 [data-lab="mehrschichtige_netze.ipynb"]').click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/mehrschichtige_netze.ipynb',null,{timeout:180000});
    const multiCells=p.frameLocator('#project-frame').locator('.jp-CodeCell');
    await multiCells.nth(2).locator('.jp-OutputArea').waitFor({state:'visible',timeout:60000});
    assert.equal(await multiCells.nth(1).locator('img[alt^="Neuron: Eingaben"]').count(),0,'XOR single-neuron experiment must be separate from network notebook');

    // Optional handwriting recognition is now its own notebook. Training must
    // only start from explicit manual buttons, not while opening the notebook.
    await dismissNotebook();await p.locator('#netze-5 [data-lab="ziffernerkennung.ipynb"]').click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/ziffernerkennung.ipynb',null,{timeout:180000});
    const digitFrame=p.frameLocator('#project-frame');
    await digitFrame.getByRole('button',{name:/Modell berechnen/}).first().waitFor({state:'visible',timeout:60000});
    await digitFrame.getByRole('button',{name:/Vorhersage berechnen/}).first().waitFor({state:'visible',timeout:60000});
    assert.equal(await digitFrame.locator('.jp-OutputArea-error').count(),0,'Optional digit notebook must start with controls, not model errors');

    await dismissNotebook();await p.locator('.nav a[href="#projekt"]').click();await p.locator('#projekt-etappe-3 a.roadmap-go[href="#projekt-4"]').click();
    assert.equal(await p.locator('#projekt-4 [data-lab="ki_lernlabor.ipynb"]').count(),0);
    await p.locator('#projekt-4 .ab-actions a[href="#projekt-werkbank"]').click();
    await p.locator('#start-project').waitFor({state:'visible'});
    if(!await p.locator('#project-lab').isVisible())await p.locator('#start-project').click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/ki_tandemprojekt.ipynb',null,{timeout:180000});
    assert.equal(await p.locator('#project-frame').getAttribute('data-kernel-id'),kernelBefore,'A/B course page reopens the same project kernel');
    await dismissNotebook();await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes'&&document.querySelector('#project-frame').dataset.path==='portal/bok/4-klasse/ki_tandemprojekt.ipynb',null,{timeout:180000});assert.equal(await p.locator('#project-frame').count(),1);
    assert((await cells.nth(testCellIndex).innerText()).includes('Abschlusstest'));
    assert.equal(await p.locator('#project-frame').getAttribute('data-kernel-id'),kernelBefore,
      'Returning to the trained project must reuse its original Python kernel');
    await dismissNotebook();await p.locator('a[href="#sicherung"]').first().click();downloaded=p.waitForEvent('download');await p.locator('#download-backup').click();await(await downloaded).saveAs('/tmp/ki-portal-after-switch.zip');
    const archive=await import('data:text/javascript;base64,'+fs.readFileSync(path.join(__dirname,'../shared/portal/archive.js')).toString('base64'));
    const before=await archive.readZip(new Blob([fs.readFileSync('/tmp/ki-portal-trained.zip')]));const after=await archive.readZip(new Blob([fs.readFileSync('/tmp/ki-portal-after-switch.zip')]));
    assert.deepEqual(JSON.parse(await before.get('Versuchsprotokoll.json').text()),JSON.parse(await after.get('Versuchsprotokoll.json').text()));
    console.log('PASS one visible notebook at a time, cached kernels, interactive exercises and preserved project outputs/protocol');
    // A twice-imported preparation and extra autostart tags must never execute.
    const imported=JSON.parse(await before.get('versuch.ipynb').text());
    imported.cells=imported.cells.filter(c=>!c.metadata?.['ki-journal-export']);
    imported.cells.find(c=>c.cell_type==='code').source=["raise RuntimeError('Imported preparation ran automatically')"];
    imported.cells.push({id:'manual-only-check',cell_type:'code',metadata:{tags:['ki-autostart']},source:["raise RuntimeError('Imported training ran automatically')"],outputs:[],execution_count:null});
    for(let attempt=0;attempt<2;attempt++)await p.evaluate(nb=>new Promise((resolve,reject)=>{
     const f=document.querySelector('#project-frame'),id=crypto.randomUUID();
     const timer=setTimeout(()=>{window.removeEventListener('message',receive);reject(Error('Restore timeout'));},120000);
     function receive(e){if(e.source!==f.contentWindow||e.data?.id!==id)return;clearTimeout(timer);window.removeEventListener('message',receive);e.data.type==='error'?reject(Error(e.data.error)):resolve();}
     window.addEventListener('message',receive);f.contentWindow.postMessage({channel:'ki-portal-v1',type:'restore',id,notebook:nb},location.origin);
    }),imported);
    assert.equal(await p.frameLocator('#project-frame').locator('.jp-OutputArea-error').count(),0);
    await dismissNotebook();await p.locator('.sidebar-bottom a[href="#journal"]').click();
    // Shift+Enter appends a blank cell at the end; keep the executed cell's index.
    const importedCells=p.frameLocator('#project-frame').locator('.jp-CodeCell');
    const last=importedCells.nth(await importedCells.count()-1);
    assert.equal(await last.locator('.jp-InputPrompt').innerText(),'[ ]:');
    // A slow runner can drop the typed text or the key press while the restored notebook re-renders: retry the input, never the assertion.
    let confirmed=false;
    for(let attempt=0;attempt<3&&!confirmed;attempt++){
     const editor=last.locator('.cm-content');
     await editor.fill("assert 'experiment' not in globals() and 'foto' not in globals()\nprint('Fresh kernel confirmed')");
     await p.keyboard.press('Shift+Enter');
     confirmed=await last.locator('.jp-OutputArea-output').filter({hasText:'Fresh kernel confirmed'}).waitFor({timeout:90000}).then(()=>true,()=>false);
    }
    assert(confirmed,'Fresh kernel not confirmed: '+await last.innerText());
    // Reload must also refuse an edited preparation, even with an original filename.
    await dismissNotebook();await p.locator('a[href="#sicherung"]').first().click();downloaded=p.waitForEvent('download');await p.locator('#download-backup').click();await(await downloaded).saveAs('/tmp/ki-portal-import-check.zip');
    await p.reload();await dismissNotebook();await p.locator('.sidebar-bottom a[href="#journal"]').click();await p.locator('#start-project').click();
    await p.waitForFunction(()=>document.querySelector('#project-frame').dataset.ready==='yes',null,{timeout:180000});
    assert.equal(await p.frameLocator('#project-frame').locator('.jp-OutputArea-error').count(),0);
    assert((await p.frameLocator('#project-frame').locator('.ki-autostart-status').innerText()).includes('Gesicherter Stand'));
    console.log('PASS repeated import clears live Python; neither imported setup nor extra tags execute, including after reload');
   }

  }
 }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
