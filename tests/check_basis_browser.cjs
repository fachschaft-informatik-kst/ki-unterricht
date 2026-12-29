/* Real-browser smoke test for the independent Kurzgymi basic course. */
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
const path=require('node:path');
const fs=require('node:fs'),os=require('node:os');
const assert=require('node:assert/strict');
const courses=require('../shared/course-sites.json').courses;

// Browser-level contract shared by the first- and fourth-year notebook panels:
// button and SVG must toggle in both directions, and browser-initiated exits
// (for example Escape) must restore the initial icon and accessible label.
async function checkNotebookFullscreen(page,buttonSelector,panelSelector){
  const button=page.locator(buttonSelector),panel=page.locator(panelSelector);
  await button.waitFor({state:'visible'});
  assert.equal(await button.getAttribute('aria-label'),'Notebook vergrössern');
  assert.equal(await button.getAttribute('aria-pressed'),'false');
  const corners=button.locator('svg path');
  assert.equal(await corners.count(),1,'Fullscreen control needs the editor-style SVG');
  const expand=await corners.getAttribute('d');
  const isDialog=await panel.evaluate(el=>el.tagName==='DIALOG');
  const waitForState=async expanded=>page.waitForFunction(({selector,expanded,isDialog})=>{
    const el=document.querySelector(selector);
    if(!el)return false;
    const actual=isDialog?el.classList.contains('lab-modal-maximized'):document.fullscreenElement===el;
    const pressed=el.querySelector('[aria-label="Notebook verkleinern"],[aria-label="Notebook vergrössern"]')
      ?.getAttribute('aria-pressed');
    return actual===expanded&&pressed===String(expanded);
  },{selector:panelSelector,expanded,isDialog});
  await button.click();
  await waitForState(true);
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  assert.equal(await button.getAttribute('aria-label'),'Notebook verkleinern');
  assert.equal(await button.getAttribute('title'),'Notebook verkleinern');
  assert.notEqual(await corners.getAttribute('d'),expand,'Icon must switch to inward-facing corners');
  await button.click();
  await waitForState(false);
  assert.equal(await button.getAttribute('aria-label'),'Notebook vergrössern');
  assert.equal(await corners.getAttribute('d'),expand);

  await button.click();
  await waitForState(true);
  if(isDialog){
    // Escape closes the native modal and resets its expand icon.
    await page.keyboard.press('Escape');
    await page.waitForFunction(sel=>{
      const el=document.querySelector(sel);
      return el&&!el.open&&!el.classList.contains('lab-modal-maximized');
    },panelSelector);
    assert.equal(await corners.getAttribute('d'),expand,'Closing the modal resets its expand icon');
    assert.equal(await button.getAttribute('aria-pressed'),'false');
  }else{
    await page.evaluate(()=>document.exitFullscreen());
    await waitForState(false);
    assert.equal(await corners.getAttribute('d'),expand);
  }
}
(async()=>{
  const directory=process.env.PORTAL_SITE||path.resolve(__dirname,'../dist');
  const server=spawn('python',['-m','http.server','8770','--bind','127.0.0.1','--directory',directory],{stdio:'ignore'});
  let browser;
  try{
    await new Promise(resolve=>setTimeout(resolve,1000));
    browser=await chromium.launch({headless:true});
    // This smoke test exercises our portal, not the availability of an external
    // teaching site. Keep the iframe URL/markup intact, but answer its request
    // locally so a third-party response cannot block navigation or reload.
    const newPage=async(options)=>{
      const target=await browser.newPage(options);
      await target.route('https://inf-schule.de/**',route=>route.fulfill({
        status:200,contentType:'text/html',body:'<!doctype html><title>External learning resource (CI stub)</title>'
      }));
      return target;
    };
    const page=await newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto('http://127.0.0.1:8770/kurse.html');
    assert.equal(await page.locator('a.choice').count(),4,'BOK and IRN each provide course slots for 1st and 4th year');
    for(const slug of ['bok/1-klasse','bok/4-klasse','irn/1-klasse','irn/4-klasse']){
      assert.equal(await page.locator('a.choice[href="'+slug+'/"]').count(),1);
      const course=courses.find(course=>course.slug===slug);
      assert.equal(await page.locator('a.choice[href="'+slug+'/"] h3').textContent(),course.name);
    }
    const basicCourse=courses.find(course=>course.slug==='bok/1-klasse');
    const expectedTitle=`${basicCourse.name} · ${basicCourse.teacher} · ${basicCourse.grade}. Klasse`;
    // Exercise the new BOK route, then continue regression coverage on the
    // canonical /bok/1-klasse/ course page; the old entrypoint is retired.
    await page.locator('a.choice[href="bok/1-klasse/"]').click();
    assert.equal(await page.title(),expectedTitle);
  await page.addInitScript(()=>document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll("details.worksheet-alternative").forEach(el=>el.open=true);}));
    await page.goto('http://127.0.0.1:8770/bok/1-klasse/');
    assert.equal(await page.title(),expectedTitle);
    // A course section can hold several double lessons. Validate navigability
    // rather than requiring one DOM section (or one menu entry) per lesson.
    const destinations=await page.locator('.nav > a[href^="#"], .sidebar-bottom > a[href^="#"]').evaluateAll(links=>links.map(a=>a.hash.slice(1)));
    assert(destinations.length>0,'Course navigation must exist');
    for(const id of new Set(destinations)){
      assert.equal(await page.locator('main > section[id="'+id+'"]').count(),1,'Navigation target must be a unique main section: '+id);
    }
    assert.equal(await page.locator('main .lesson-plan').count(),8,'Eight scheduled double lessons remain available');
    // Shortened eight-lesson plan must have distinct, correctly numbered section anchors.
    for(const [section,number] of [['basis-ki',1],['basis-neuron',2],['basis-netze',3],['basis-daten',4],['basis-daten',5],['basis-abschluss',6],['basis-sprache',7],['basis-gesellschaft',8]]){
      const plan=page.locator('#'+section+' .lesson-plan[id="doppellektion-'+String(number).padStart(2,'0')+'"]');
      assert.equal(await plan.count(),1,section+' must contain the scheduled AVIVA lesson');
      assert.equal(await plan.getAttribute('id'),'doppellektion-'+String(number).padStart(2,'0'),section+' lesson anchor must match its visible number');
      assert.match(await plan.locator('summary').innerText(),new RegExp('Doppellektion '+number+'\\b'),section+' must display the correct lesson number');
    }
    // Shared KST breadcrumb; track switching happens only via the landing page.
    const basicBreadcrumb=(await page.locator('.crumb').innerText()).replace(/\s+/g,' ').trim();
    assert(!await page.locator('a[href="../projekt/"]').count(),'No direct link to 4th-year course');
    assert.equal(await page.locator('a[href="../../kurse.html"]').count(),1);
    // Full blue surface, network illustration and the same desktop menu behavior.
    const colors=await page.evaluate(()=>({
      background:getComputedStyle(document.body).backgroundImage,
      artwork:getComputedStyle(document.body,'::before').backgroundImage,
      sidebar:getComputedStyle(document.querySelector('.sidebar')).backgroundImage
    }));
    assert(colors.background.includes('223, 233, 255'), 'First-year background glow must be blue');
    assert(colors.artwork.includes('netz_hintergrund_kurs.svg'), 'Illustration must use the course palette');
    assert(colors.sidebar.includes('245, 248, 255'), 'First-year sidebar must be blue-tinted');
    const toggle=page.locator('button.nav-toggle');
    assert.equal(await toggle.count(),1,'Desktop sidebar toggle must match the fourth year');
    await toggle.click();
    assert(await page.locator('body').evaluate(el=>el.classList.contains('nav-collapsed')));
    await toggle.click();
    assert(!await page.locator('body').evaluate(el=>el.classList.contains('nav-collapsed')));
    assert.equal(await page.locator('footer.footer details summary').innerText(),'Quellen & Hinweise für die Lehrperson');
    await page.locator('footer.footer details summary').click();
    assert(await page.locator('footer.footer a[href="https://kst-ki-admin.kevin-bohn.workers.dev/teacher/bok/1-klasse/materialien"]').count());
    assert(await page.locator('footer.footer a[href="https://kst-ki-admin.kevin-bohn.workers.dev/teacher/bok/1-klasse/planung"]').count());
    assert.equal((await page.request.get('http://127.0.0.1:8770/bok/1-klasse/materialien.html')).status(),404);
    assert.equal(await page.locator('footer.footer a[href="https://kst-ki-admin.kevin-bohn.workers.dev/"]').count(),1,'Footer must link directly to authenticated editor');
    const utilityLinks=await page.locator('.sidebar-bottom > a').allTextContents();
    assert.deepEqual(utilityLinks,['Kursauswahl','✎ Unser Journal','Notizen & Projekt'],
      'Sidebar footer uses the same three destinations as the fourth-year course');
    assert.equal(await page.locator('#basis-sicherung').isVisible(),false,
      'Backup must not clutter other lesson views');
    await page.locator('.sidebar-bottom a[href="#basis-journal"]').click();
    await page.locator('#basis-journal').waitFor({state:'visible'});
    assert.equal(await page.locator('#basis-sicherung').isVisible(),false);
    assert.equal(await page.locator('[data-basis-answer="basis-journal-namen"]').count(),1);
    await page.locator('.sidebar-bottom a[href="#basis-sicherung"]').click();
    await page.locator('#basis-sicherung').waitFor({state:'visible'});
    assert.equal(await page.locator('#basis-journal').isVisible(),false);
    assert(await page.locator('#basis-sicherung #basis-backup-controls button').count());
    const advanced=await newPage();
    await advanced.goto('http://127.0.0.1:8770/bok/4-klasse/');
    // Figure limits come from the same styles as the fourth-year course, not a 100% override.
    const figureSizes=async target=>({
      rules:await target.locator('img[src="grafiken/ki_programmierung.png"]').first().evaluate(el=>getComputedStyle(el).maxWidth),
      neuron:await target.locator('img[src="grafiken/neuron_biologisch.svg"]').first().evaluate(el=>getComputedStyle(el).maxWidth)
    });
    const firstYearSizes=await figureSizes(page),fourthYearSizes=await figureSizes(advanced);
    assert.deepEqual(firstYearSizes,fourthYearSizes,'First-year diagrams must retain fourth-year max widths');
    assert.equal(firstYearSizes.rules,'700px');
    assert.equal(firstYearSizes.neuron,'900px');
    // Table styling is covered by the course theme; lesson content need not contain a particular table.
    const advancedBreadcrumb=(await advanced.locator('.crumb').innerText()).replace(/\s+/g,' ').trim();
    assert(basicBreadcrumb && advancedBreadcrumb,'Both course headers need a visible breadcrumb');
    assert.equal(await advanced.locator('a[href="../basis/"]').count(),0,'Advanced course must link to landing, not basic class');
    await advanced.close();
    await page.locator('.nav > a[href="#basis-lernziele"]').click();
    await page.locator('#basis-lernziele .card').first().waitFor({state:'visible'});
    assert.equal(await page.locator('#basis-lernziele .card').count(),7,'Project learning objectives are grouped in one card');
    // Keep all double-lesson links visible, but expand one chapter list only.
    const activeSubmenus=page.locator('.nav-sub:not([hidden])');
    assert.equal(await page.locator('.nav > a[href="#basis-daten"]').count(),1,'One main entry for the grouped project');
    assert.equal(await activeSubmenus.count(),0,'Overview must not expand lesson chapters');
    await page.locator('.nav > a[href="#basis-ki"]').click();
    await activeSubmenus.first().waitFor({state:'visible'});
    assert.equal(await activeSubmenus.count(),1);
    assert.equal(await activeSubmenus.locator('a').count(),await page.locator('#basis-ki details.kapitel').count(),'Chapter navigation must reflect the current lesson');
    assert.equal(await page.locator('.nav > a[href="#basis-ki"]').getAttribute('aria-expanded'),'true');
    assert.equal(await page.locator('.nav > a[href="#basis-neuron"]').getAttribute('aria-expanded'),'false');
    // Deep link: selecting a chapter opens its parent lesson and the detail.
    await page.locator('.nav-sub:not([hidden]) a[href="#einstieg-3"]').click();
    assert.equal(await activeSubmenus.count(),1);
    assert.equal(await page.locator('#einstieg-3').evaluate(el=>el.open),true);
    await page.locator('.nav > a[href="#basis-ki"]').click();
    const note=page.locator('[data-basis-answer="begriffe"]');
    assert(await page.locator('#basis-ki details.kapitel').count()>0,'DL1 must render its chapters');
    assert.equal(await page.locator('#basis-ki #einstieg-5').count(),0,'Trolley ethics detour must not reappear in first-year DL1');
    assert.equal(await page.locator('#basis-ki img[src*="trolley_problem"]').count(),0,'DL1 must not display the Trolley illustration');
    assert.equal(await page.locator('#basis-ki #basis-lernen [data-answer="dl1_lernarten_kompakt"]').count(),0,'Learning observations belong on the worksheet');
    assert.equal(await page.locator('.worksheet-reference, .worksheet-alternative').count(),0,'No worksheet instructions in the student course');

    // Glossary access mirrors the advanced course on every first-year DL start.
    for(const topic of ['basis-ki','basis-neuron','basis-netze','basis-daten','basis-abschluss','basis-sprache','basis-gesellschaft'])
      assert(await page.locator('#'+topic+' .glossary-related a[href^="#basis-glossar-"]').count(),topic+' glossary links');
    assert.equal(await page.locator('#basis-ki #einstieg-3 .milestone-trigger').count(),9);

    // Both course palettes must distinguish rule-based milestones from data-driven ones.
    const milestoneBadgeColours=await page.locator('#basis-ki #einstieg-3 .section-intro .marke').evaluateAll(nodes=>
      nodes.map(node=>({label:node.textContent.trim(),background:getComputedStyle(node).backgroundColor,color:getComputedStyle(node).color})));
    assert.deepEqual(milestoneBadgeColours,[
      {label:'Programmierung durch Menschen',background:'rgb(84, 130, 53)',color:'rgb(255, 255, 255)'},
      {label:'Datengetriebene Programmierung',background:'rgb(51, 65, 85)',color:'rgb(255, 255, 255)'}
    ],'Markers match green/slate DL1 programming graphic');
    const legendDescription=await page.locator('#basis-ki #einstieg-3 .section-intro').innerText();
    assert(legendDescription.includes('Programmierung durch Menschen')&&legendDescription.includes('Datengetriebene Programmierung')&&legendDescription.includes('KI-Winter'));
    assert.equal(await page.locator('#basis-ki #einstieg-3 .section-intro a[href="#einstieg-1"]').count(),1,'Legend links to chapter 1 graphic');
    const introLayout=await page.locator('#basis-ki #einstieg-3 .section-intro').evaluate(el=>({width:el.getBoundingClientRect().width,containerWidth:el.parentElement.clientWidth-parseFloat(getComputedStyle(el.parentElement).paddingLeft)-parseFloat(getComputedStyle(el.parentElement).paddingRight),maxWidth:getComputedStyle(el).maxWidth,align:getComputedStyle(el).textAlign,hyphens:getComputedStyle(el).hyphens}));
    assert.equal(introLayout.maxWidth,'none','Milestone intro must not be limited to 760px');
    assert.equal(introLayout.align,'justify','Milestone intro uses justified text');
    assert.equal(introLayout.hyphens,'auto','Milestone intro allows hyphenation');
    assert(Math.abs(introLayout.width-introLayout.containerWidth)<2,'Milestone intro fills its chapter box');

    const firstYearHistory=page.locator('#basis-ki #einstieg-3 [data-milestone-open="turing"]');
    const basisScrollBefore=await page.evaluate(()=>{window.scrollTo({top:340,behavior:'instant'});return window.scrollY});
    assert(basisScrollBefore>80,'Timeline in first-year course is scrollable');
    const basisHashBefore=await page.evaluate(()=>location.hash);
    await firstYearHistory.evaluate(el=>el.click());
    await page.waitForTimeout(80);
    assert.equal(await page.evaluate(()=>window.scrollY),basisScrollBefore,'Opening in first-year course must not jump to top');
    assert.equal(await page.evaluate(()=>location.hash),basisHashBefore,'Opening popup must not change lesson');
    const firstYearHistoryDialog=page.locator('dialog.milestone-dialog');
    assert(await firstYearHistoryDialog.isVisible(),'History modal in basic course');
    assert((await firstYearHistoryDialog.locator('figcaption').innerText()).includes('Alan Turing'));
    assert(await firstYearHistoryDialog.locator('img[alt]').count());
    assert((await firstYearHistoryDialog.locator('.milestone-source').innerText()).includes('Bildquelle'));
    await page.keyboard.press('Escape');
    await firstYearHistoryDialog.waitFor({state:'hidden'});
    // The native <dialog> "close" event fires asynchronously after the
    // dialog disappears. Wait for our focus-return handler, then check scroll.
    await page.waitForFunction(()=>
      document.activeElement===document.querySelector('#basis-ki #einstieg-3 [data-milestone-open="turing"]'),
      null,{timeout:3000});
    assert.equal(await page.evaluate(()=>window.scrollY),basisScrollBefore,'Closing in first-year course must preserve scroll');

    const logo=page.locator('.crumb img.school-logo');
    assert.equal(await logo.count(),1,'KST school logo must be present');
    assert(await logo.evaluate(img=>img.complete&&img.naturalWidth>0),'KST school logo must actually load');
    const palette=await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
    assert.equal(palette,'#3653a3','First-year theme must be blue, not advanced-course green');
    // Same two DL1 activities in the first-year course; touch/keyboard select persists.
    const basisRules=page.locator('#basis-ki [data-ki-sort-task="regeln"]');
    const basisTerms=page.locator('#basis-ki [data-ki-sort-task="begriffe"]');
    assert.equal(await basisRules.locator('[data-ki-sort-card]').count(),4);
    assert.equal(await basisTerms.locator('[data-ki-sort-card]').count(),5);
    // Exercise the HTML5 drag-and-drop event contract deterministically in Chromium.
    const transfer=await page.evaluateHandle(()=>new DataTransfer());
    await basisRules.locator('[data-ki-sort-card="automat"]').dispatchEvent('dragstart',{dataTransfer:transfer});
    await basisRules.locator('[data-ki-sort-bin="regeln"]').dispatchEvent('dragover',{dataTransfer:transfer});
    await basisRules.locator('[data-ki-sort-bin="regeln"]').dispatchEvent('drop',{dataTransfer:transfer});
    await basisRules.locator('[data-ki-sort-card="automat"]').dispatchEvent('dragend',{dataTransfer:transfer});
    assert.equal(await basisRules.locator('[data-ki-sort-card="automat"] select').inputValue(),'regeln',JSON.stringify(await basisRules.evaluate(el=>({ready:el.classList.contains('ki-sort-ready'),pool:el.querySelector('[data-ki-sort-pool]').children.length,target:el.querySelector('[data-ki-sort-bin="regeln"] [data-ki-sort-target]').children.length}))));
    await basisTerms.locator('[data-ki-sort-card="spam"] select').selectOption('ml');
    assert.equal(await basisTerms.locator('[data-ki-sort-card="spam"] select').inputValue(),'ml');
    await note.fill('Nicht jedes automatische Programm ist KI.');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('.nav > a[href="#basis-ki"]').click();
    assert.equal(await page.locator('#basis-ki [data-ki-sort-card="automat"] select').inputValue(),'regeln','Basis drag answer is saved');
    assert.equal(await page.locator('#basis-ki [data-ki-sort-card="spam"] select').inputValue(),'ml','Basis select answer is saved');
    assert.equal(await page.locator('.nav > a[href="#basis-lernen"]').count(),0,'Learning types are now part of DL1');
    assert.equal(await page.locator('.nav > a[href="#basis-plan"]').count(),0,'Separate letter-training lesson was removed');
    assert.equal(await page.locator('#basis-ki #basis-lernen').count(),1,'Compact learning-types section is present');
    await page.locator('.nav > a[href="#basis-neuron"]').click();
    await page.locator('#perzeptron-1').waitFor({state:'visible'});
    // Lessons may gain, merge or remove chapters. The navigation must follow
    // the authored course rather than a fixed chapter count.
    const assertChapterNavigation=async lesson=>{
      const chapters=page.locator(lesson+' details.kapitel');
      const ids=await chapters.evaluateAll(nodes=>nodes.map(el=>el.id));
      assert(ids.length>0 && ids.every(Boolean) && new Set(ids).size===ids.length,
        lesson+': chapters must have unique navigation targets');
      await page.waitForFunction(id=>document.querySelector('.nav > a[href="'+id+'"]')?.getAttribute('aria-expanded')==='true',lesson);
      assert.equal(await activeSubmenus.count(),1);
      const hrefs=await activeSubmenus.locator('a').evaluateAll(nodes=>nodes.map(el=>el.hash));
      for(const id of ids)assert.equal(hrefs.filter(h=>h==='#'+id).length,1,
        lesson+': each chapter must be reachable exactly once: '+id);
    };
    await assertChapterNavigation('#basis-neuron');
    assert.equal(await page.locator('#basis-neuron img[src="grafiken/neuron_biologisch.svg"]').count(),1);
    assert.equal(await page.locator('#basis-neuron #entscheider [data-basis-neuron-viz]').count(),1,'Schwimmbad-Neuron ist interaktiv');
    assert.equal(await page.locator('#perzeptron-4 img[src="grafiken/schwimmbad_lernschritt.svg"]').count(),1,'DL3 learning diagram must show the updated parameters');
    assert.equal(await page.locator('#perzeptron-4 figure.neuron-detail-figure').count(),1,'Detailed diagram supports readable sizing');
    // Keep the DL3/DL4 diagrams compact in their cards rather than letting
    // the full-width chapter stretch them across the entire screen.
    const assertCompactFigure=async(selector,maxWidth)=>{
      const layout=await page.locator(selector).evaluate(el=>({
        cssMax:getComputedStyle(el).maxWidth,
        renderedWidth:el.getBoundingClientRect().width,
        visible:getComputedStyle(el).display!=='none'
      }));
      assert.equal(layout.cssMax,maxWidth+'px',selector+' must retain its width cap');
      assert(layout.visible&&layout.renderedWidth>0&&layout.renderedWidth<=maxWidth+1,
        selector+' must fit its compact card');
    };
    await assertCompactFigure('#perzeptron-1 .neuron-detail-recap',650);
    await page.locator('#perzeptron-4 details').evaluateAll(nodes=>nodes.forEach(el=>el.open=true));
    await assertCompactFigure('#perzeptron-4 .neuron-detail-learning',1050);
    assert((await page.locator('#perzeptron-4').innerText()).includes('Lernrate'),'DL3 must explain the perceptron learning rule');
    assert((await page.locator('#basis-neuron .ki-notebook-block[data-notebook="content/perzeptron_und_neuronale_netze.ipynb"]').count())>=1,'DL3 has the copied first-year neuron lab');
    // DL2 and DL3 each have one journal field; worksheet inputs stay on paper.
    const neuronAnswer=page.locator('#basis-neuron textarea[data-basis-answer="perzeptron"]');
    assert.equal(await neuronAnswer.count(),1,'DL2 has its own journal field');
    const neuronKey=await neuronAnswer.getAttribute('data-basis-answer');
    const neuronText='Gewichte und Bias werden beim Lernen angepasst; Eingaben und Ziel bleiben gleich.';
    await neuronAnswer.fill(neuronText);
    assert.equal(await page.locator('[data-basis-answer="sw_gs"]').count(),0,'No duplicate worksheet inputs');
    await page.locator('.nav > a[href="#basis-netze"]').click();
    await page.waitForFunction(()=>document.querySelector('.nav > a[href="#basis-netze"]')?.getAttribute('aria-expanded')==='true');
    assert.equal(await activeSubmenus.count(),1,'Navigation should show one expanded lesson submenu');
    assert(await page.locator('#basis-netze details.kapitel').count()>0,'Network lesson must render its chapters');
    assert.equal(await activeSubmenus.locator('a').count(),await page.locator('#basis-netze details.kapitel').count(),'Chapter navigation reflects the current lesson');
    await assertCompactFigure('#netze-1 .neuron-detail-separation',690);
    assert(await page.locator('#basis-netze .ki-notebook-block[data-notebook="content/mehrschichtige_netze.ipynb"]').count(),'Network notebook must be reachable');
    assert.equal(await page.locator('#basis-daten .ki-notebook-block[data-notebook="content/daten_training.ipynb"]').count(),1);
    assert.equal(await page.locator('#basis-daten .ki-notebook-block[data-notebook="content/ki_projekt/ki_lernlabor.ipynb"]').count(),0);
    assert.equal(await page.locator('#projekt-4 .ab-actions a[href="#projekt-werkbank"]').count(),1);
    assert.equal(await page.locator('#basis-journal .ki-notebook-block[data-notebook="content/ki_projekt/ki_tandemprojekt.ipynb"]').count(),1);
    // Journal questions are editable content; validate the storage contract rather
    // than a fixed number of answer fields.
    const journalSteps=page.locator('#projekt-reflexionen details.journal-step');
    assert(await journalSteps.count()>0,'Project journal must render reflection sections');
    const journalKeys=await journalSteps.locator('[data-basis-answer]').evaluateAll(fields=>fields.map(field=>field.dataset.basisAnswer));
    assert(journalKeys.length>0&&journalKeys.every(key=>key&&key.trim()),'Journal fields need nonempty storage keys');
    assert.equal(new Set(journalKeys).size,journalKeys.length,'Journal storage keys must be unique');
    for(const step of await journalSteps.all()){
      assert(await step.locator('[data-basis-answer]').count()>0,'Each reflection must contain an answer field');
      assert.equal(await step.locator('[data-completion]').count(),1,'Each reflection needs a completion indicator');
    }
    // Project chapter navigation and progress must work with the first-year storage.
    await page.locator('.nav > a[href="#basis-daten"]').click();
    const check=page.locator('#basis-daten [data-check="phase-1"]');
    await check.check();
    await page.reload({waitUntil:'domcontentloaded'});
    assert(await check.isChecked(),'Project progress survives reload');
    await page.locator('#basis-daten a[href="#projekt-regeln"]').first().click();
    await page.locator('#projekt-regeln').waitFor({state:'visible'});
    assert.equal(await page.locator('#projekt-2').isVisible(),false,'Other project chapters remain hidden');
    await page.locator('.nav > a[href="#basis-daten"]').click();
    await page.locator('#basis-daten #ablauf').waitFor({state:'visible'});
    assert.equal(await page.locator('.nav > a[href="#basis-training"]').count(),0,'Project has only one main navigation entry');
    await page.locator('#basis-daten a[href="#projekt-4"]').first().click();
    await page.locator('#projekt-4').waitFor({state:'visible'});
    await page.locator('.nav > a[href="#basis-daten"]').click();
    await page.locator('#basis-daten #ablauf').waitFor({state:'visible'});
    await check.uncheck();
    // The assessment is a standalone project child, as in the advanced course.
    await page.locator('.nav > a[href="#basis-daten"]').click();
    await page.locator('.nav-sub:not([hidden]) a[href="#basis-bewertung"]').click();
    const assessment=page.locator('main > section#basis-bewertung');
    await assessment.waitFor({state:'visible'});
    assert.equal(await page.locator('#basis-daten').isVisible(),false);
    assert.equal(await page.locator('.nav > a[href="#basis-daten"]').getAttribute('aria-expanded'),'true');
    assert.equal(await page.locator('.nav-sub:not([hidden]) a[href="#basis-bewertung"]').getAttribute('aria-current'),'page');
    await assessment.locator('a[href="#basis-sicherung"]').click();
    await page.locator('#basis-sicherung').waitFor({state:'visible'});
    await page.locator('.nav > a[href="#basis-netze"]').click();
    assert.equal(await page.locator('#basis-abschluss [data-basis-answer="reproduktion"]').count(),1);
    const networkAnswer=page.locator('#basis-netze textarea[data-basis-answer="projekt_bereit_check"]');
    assert.equal(await networkAnswer.count(),1,'The DL3 journal field must be present once');
    const networkKey=await networkAnswer.getAttribute('data-basis-answer');
    const networkText='Mehrere Neuronen kombinieren Teilentscheidungen. MobileNet bleibt fest.';
    await networkAnswer.fill(networkText);
    await page.locator('.nav > a[href="#basis-sprache"]').click();
    await assertChapterNavigation('#basis-sprache');
    assert.equal(await page.locator('#basis-sprache #basis-sprache-papagei iframe').count(),1);
    const language=page.locator('[data-basis-language]');
    assert.equal(await language.locator('[data-language-options] button').count(),3);
    assert((await language.locator('[data-language-prompt]').innerText()).includes('Garten'));
    const firstChoices=await language.locator('[data-language-options]').innerText();
    await language.locator('[data-language-context]').selectOption('sport');
    const secondChoices=await language.locator('[data-language-options]').innerText();
    assert.notEqual(firstChoices,secondChoices,'Text suggestions must change with context');
    await language.locator('[data-language-options] button').first().click();
    assert((await language.locator('[data-language-result]').innerText()).includes('Fussball'));
    const languageNote=page.locator('[data-basis-answer="basis-sprache-b"]');
    await languageNote.fill('Kontext beeinflusst Fortsetzungen, Behauptungen müssen geprüft werden.');
    await page.reload({waitUntil:'domcontentloaded'});
    await activeSubmenus.first().waitFor({state:'visible'});
    assert.equal(await activeSubmenus.count(),1,'Reload should restore only the current lesson submenu');
    assert.equal(await page.locator('.nav > a[href="#basis-sprache"]').getAttribute('aria-expanded'),'true');
    await page.locator('.nav > a[href="#basis-ki"]').click();
    await page.locator('.nav > a[href="#basis-netze"]').click();
    assert.equal(await networkAnswer.inputValue(),networkText,'Network answer must survive reload');
    await page.locator('.nav > a[href="#basis-ki"]').click();
    assert.equal(await note.inputValue(),'Nicht jedes automatische Programm ist KI.','Basic-course notes must survive reload');
    await page.locator('.nav > a[href="#basis-sprache"]').click();
    assert.equal(await languageNote.inputValue(),'Kontext beeinflusst Fortsetzungen, Behauptungen müssen geprüft werden.');
    assert(await page.evaluate(()=>Boolean(localStorage.getItem('kst-ki-basis-v1'))));
    assert.equal(await page.evaluate(()=>localStorage.getItem('kst-ki-kursportal-v1')),null,
      'Basic course must not use the advanced course storage');
    // Full first-year ZIP round trip: reflection fields, notebook snapshots and Fotostudio JSON.
    const notebook={nbformat:4,nbformat_minor:5,metadata:{},cells:[{cell_type:'code',metadata:{},source:['print("Mein Versuch")'],execution_count:1,outputs:[{output_type:'stream',name:'stdout',text:['Mein Ergebnis\\n']}]}]};
    await page.evaluate(nb=>localStorage.setItem('kst-ki-basis-notebooks-v1',JSON.stringify({'basis_neuron.ipynb':nb})),notebook);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('.nav > a[href="#basis-ki"]').click();
    await note.fill('Gesicherte Reflexion im ZIP.');
     await page.locator('.sidebar-bottom a[href="#basis-journal"]').click();
     await page.locator('[data-basis-answer="basis-journal-namen"]').fill('Ada Beispiel');
     await page.locator('[data-basis-answer="basis-journal-klasse"]').fill('1b');
     await page.locator('.nav > a[href="#basis-ki"]').click();
     const timelineAnswer=page.locator('[data-basis-answer="ki_zeitstrahl"]');
     await timelineAnswer.fill('Jüngere Beispiele lernen aus Daten, feste Regeln bleiben wichtig.');
     await page.locator('.sidebar-bottom a[href="#basis-sicherung"]').click();
     await page.locator('#basis-sicherung').waitFor({state:'visible'});
    const studio={schema:'fotostudio-v1',pipeline:'mobilenet-v2-050-224-rgb-whitepad-v1',records:[]};
    await page.locator('input[aria-label="Fotostudio-JSON zur ZIP-Sicherung hinzufügen"]').setInputFiles({name:'fotos.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(studio))});
    assert.equal(await page.locator('#basis-download').isVisible(),true,'Simple JSON answer backup must be visible');
    assert.equal(await page.locator('#basis-import').count(),1,'Answer import field must exist');
    const answerPromise=page.waitForEvent('download');
    await page.locator('#basis-download').click();
    const answerDownload=await answerPromise;
    const answerPath=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'ki-basis-answers-')),'antworten.json');
    await answerDownload.saveAs(answerPath);
    const answerData=JSON.parse(fs.readFileSync(answerPath,'utf8'));
    assert.equal(answerData.schema,'kst-ki-basis-v1');
    assert.equal(answerData.answers['ki_zeitstrahl'],'Jüngere Beispiele lernen aus Daten, feste Regeln bleiben wichtig.');
    assert.equal(answerData.answers[networkKey],networkText,'Network answer must be included');
    assert.equal(answerData.answers[neuronKey],neuronText,'DL2 answer must be included');
    await page.locator('.nav > a[href="#basis-ki"]').click();
    await note.fill('Wird durch Antwortdatei ersetzt');
    await timelineAnswer.fill('Noch nicht importiert');
    await page.locator('.nav > a[href="#basis-netze"]').click();
    await networkAnswer.fill('Wird durch die Antwortdatei ersetzt');
    await page.locator('.sidebar-bottom a[href="#basis-sicherung"]').click();
    await page.locator('#basis-sicherung').waitFor({state:'visible'});
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('#basis-import').setInputFiles(answerPath);
    await page.waitForFunction(()=>document.querySelector('#basis-answer-transfer-status')?.textContent?.includes('Antworten wiederhergestellt'));
    assert.equal(await note.inputValue(),'Gesicherte Reflexion im ZIP.');
    assert.equal(await timelineAnswer.inputValue(),'Jüngere Beispiele lernen aus Daten, feste Regeln bleiben wichtig.');
    assert.equal(await networkAnswer.inputValue(),networkText);
    await page.locator('#basis-import').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"schema":"wrong","answers":{}}')});
    await page.waitForFunction(()=>document.querySelector('#basis-answer-transfer-status')?.textContent?.includes('Keine gültige Antwortdatei'));
    assert.equal(await note.inputValue(),'Gesicherte Reflexion im ZIP.','Invalid import must preserve answers');
    const downloadPromise=page.waitForEvent('download');
    await page.getByRole('button',{name:'Arbeitsstand als ZIP sichern'}).click();
    const download=await downloadPromise;
    const archivePath=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'ki-basis-zip-')),'kursstand.zip');
    await download.saveAs(archivePath);
    const archive=await import('data:text/javascript;base64,'+fs.readFileSync(path.join(__dirname,'../shared/portal/archive.js')).toString('base64'));
    const files=await archive.readZip(new Blob([fs.readFileSync(archivePath)]));
    assert(files.has('Journal.html')&&files.has('Reflexionen.txt')&&files.has('notebooks/basis_neuron.ipynb')&&files.has('fotodaten/fotostudio.json'));
     const learningJournal=await files.get('Journal.html').text(),reflections=await files.get('Reflexionen.txt').text();
     assert(learningJournal.includes('Gesicherte Reflexion im ZIP.')&&learningJournal.includes('Jüngere Beispiele lernen aus Daten'));
     assert(learningJournal.includes('Ada Beispiel')&&learningJournal.includes('1b'),'Identity belongs in printable journal');
     assert(reflections.includes('Entdeckerfrage zum Zeitstrahl')&&reflections.includes('Gesicherte Reflexion im ZIP.'));
     assert.equal(JSON.parse(await files.get('kursstand.json').text()).answers['ki_zeitstrahl'],'Jüngere Beispiele lernen aus Daten, feste Regeln bleiben wichtig.');
     assert.equal(JSON.parse(await files.get('kursstand.json').text()).answers[networkKey],networkText,'DL3 reflection is present in ZIP');
     assert(learningJournal.includes(networkText),'DL3 reflection belongs in printable journal');
      assert(learningJournal.includes(neuronText),'DL2 reflection belongs in printable journal');
    assert.equal(JSON.parse(await files.get('notebooks/basis_neuron.ipynb').text()).cells[0].source[0],'print("Mein Versuch")');
    await page.locator('.nav > a[href="#basis-ki"]').click();
    await note.fill('Wird beim Import ersetzt');
    await page.locator('.nav > a[href="#basis-netze"]').click();
    await networkAnswer.fill('Wird durch das ZIP ersetzt');
    await page.locator('.sidebar-bottom a[href="#basis-sicherung"]').click();
    await page.locator('#basis-sicherung').waitFor({state:'visible'});
    const restoredPhoto=page.waitForEvent('download');
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('input[aria-label="ZIP-Kursstand wiederherstellen"]').setInputFiles(archivePath);
    await restoredPhoto;
    assert.equal(await note.inputValue(),'Gesicherte Reflexion im ZIP.');
     assert.equal(await timelineAnswer.inputValue(),'Jüngere Beispiele lernen aus Daten, feste Regeln bleiben wichtig.');
    assert.equal(await networkAnswer.inputValue(),networkText,'DL3 reflection restored from ZIP');
    assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('kst-ki-basis-notebooks-v1')))['basis_neuron.ipynb'].cells[0].execution_count,1);
    // ZIP export/import must remain accessible when the navigation becomes mobile.
    const mobilePage=await newPage({viewport:{width:390,height:840}});
    await mobilePage.goto('http://127.0.0.1:8770/bok/1-klasse/');
    assert.equal(await mobilePage.locator('#basis-sicherung').isVisible(),false,
      'Mobile lessons must also stay focused');
    await mobilePage.locator('.basis-mobile-links a[href="#basis-sicherung"]').click();
    await mobilePage.locator('#basis-sicherung').waitFor({state:'visible'});
    assert(await mobilePage.locator('#basis-sicherung #basis-backup-controls button').isVisible(),
      'Mobile devices must expose the full ZIP backup controls outside the hidden sidebar');
    // Every DL3/DL4 network illustration must use the legible mobile SVG,
    // without introducing its own horizontal overflow at phone width.
    for(const [lesson,selectors] of [
      ['basis-neuron',['#perzeptron-1 .neuron-detail-recap',
                       '#perzeptron-4 .neuron-detail-learning']],
      ['basis-netze',['#netze-1 .neuron-detail-separation']]
    ]){
      await mobilePage.goto('http://127.0.0.1:8770/bok/1-klasse/#'+lesson);
      for(const selector of selectors){
        const figure=mobilePage.locator(selector);
        await figure.evaluate(el=>{for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;});
        await figure.waitFor({state:'visible'});
        const mobile=figure.locator('img.neuron-graphic-mobile');
        const desktop=figure.locator('img.neuron-graphic-desktop');
        // CSS visibility must be correct independently of image loading. Lazy
        // images can have zero height until they enter the viewport, so checking
        // isVisible() before scrolling would misdiagnose a valid mobile layout.
        const displays=await figure.evaluate(el=>({
          mobile:getComputedStyle(el.querySelector('img.neuron-graphic-mobile')).display,
          desktop:getComputedStyle(el.querySelector('img.neuron-graphic-desktop')).display
        }));
        assert.notEqual(displays.mobile,'none',selector+' must select the mobile illustration');
        assert.equal(displays.desktop,'none',selector+' must hide desktop SVG');
        await figure.scrollIntoViewIfNeeded();
        // Some browsers can reject decode() while a freshly exposed lazy SVG
        // is still pending. Wait for the request and report the exact image
        // when there is a real loading/decoding failure.
        await mobile.evaluate(async img=>{
          if (!img.complete) {
            await new Promise((resolve,reject)=>{
              img.addEventListener('load',resolve,{once:true});
              img.addEventListener('error',()=>reject(new Error('SVG network/load error: '+img.currentSrc)),{once:true});
            });
          }
          try {
            await img.decode();
          } catch (error) {
            throw new Error('SVG decode failed: '+img.currentSrc
              +' (complete='+img.complete+', width='+img.naturalWidth+'): '+String(error));
          }
        });
        assert(await mobile.isVisible(),selector+' must show the loaded mobile illustration');
        assert.equal(await desktop.isVisible(),false,selector+' must hide desktop SVG');
        const dimensions=await mobile.evaluate(img=>{
          const r=img.getBoundingClientRect();
          const parent=img.closest('figure').getBoundingClientRect();
          return {width:r.width,right:r.right,figureWidth:parent.width,
                  complete:img.complete,naturalWidth:img.naturalWidth,
                  windowWidth:window.innerWidth};
        });
        assert(dimensions.complete && dimensions.naturalWidth>0,
          selector+' mobile asset must load');
        assert(dimensions.width<=dimensions.figureWidth+1,
          selector+' image must fit inside its figure');
        assert(dimensions.right<=dimensions.windowWidth+1,
          selector+' image must not extend beyond mobile viewport');
      }
    }
    await mobilePage.close();
    // The first-year buttons must launch the selected notebook directly inside
    // the same lab-panel component used in the fourth-year course.
    for(const [lesson,notebook] of [
      ['basis-neuron','perzeptron_und_neuronale_netze.ipynb'],
      ['basis-netze','mehrschichtige_netze.ipynb']
    ]){
      const notebookPage=await newPage();
      await notebookPage.goto('http://127.0.0.1:8770/bok/1-klasse/#'+lesson);
      const notebookCard=notebookPage.locator('#'+lesson+' .ki-notebook-block[data-notebook="content/'+notebook+'"]').first();
      const title=await notebookCard.getAttribute('data-title');
      assert(title,'Notebook card must supply a title');
      await notebookCard.locator('.ki-notebook-launch').click();
      await notebookPage.waitForFunction(()=>!!document.querySelector('#basis-lab-frame')?.getAttribute('src'));
      const source=await notebookPage.locator('#basis-lab-frame').getAttribute('src');
      assert.equal(new URL(source,notebookPage.url()).searchParams.get('path'),'portal/bok/1-klasse/'+notebook,
        'Notebook must launch its own Jupyter document directly');
      assert.equal(await notebookPage.locator('#basis-lab-title').innerText(),title);
      assert.equal(await notebookPage.locator('#basis-notebook-panel.lab-panel').count(),1);
      assert.equal(await notebookPage.getByText('Notebook der 1. Klasse').count(),0);
      assert.equal(await notebookPage.locator('#basis-lab-fullscreen').count(),1);
      const basicDialog=notebookPage.locator('#basis-notebook-panel');
      assert.equal(await basicDialog.evaluate(el=>el.tagName),'DIALOG');
      assert.equal(await basicDialog.getAttribute('open'),'');
      assert.equal(await basicDialog.getAttribute('aria-labelledby'),'basis-lab-title');
      if(notebook==='perzeptron_und_neuronale_netze.ipynb'){
        await basicDialog.getByRole('button',{name:'Notebook schliessen'}).click();
        await basicDialog.waitFor({state:'hidden'});
        assert.equal(await notebookPage.locator('#basis-neuron .ki-notebook-block[data-notebook="content/perzeptron_und_neuronale_netze.ipynb"] .ki-notebook-launch').first().getAttribute('aria-expanded'),'false',
          'Closing the modal must reset the launcher for keyboard and screen-reader users');
        assert.equal(await basicDialog.count(),1,'Closing must not destroy notebook markup');
        assert.equal(await notebookPage.locator('#basis-lab-frame').getAttribute('src'),source,
          'Closing the dialog must not reload or remove the notebook iframe');
        await notebookPage.locator('#basis-neuron .ki-notebook-block[data-notebook="content/perzeptron_und_neuronale_netze.ipynb"] .ki-notebook-launch').first().click();
        await notebookPage.waitForFunction(()=>document.querySelector('#basis-notebook-panel')?.open===true);
        assert.equal(await notebookPage.locator('#basis-lab-frame').getAttribute('src'),source,
          'Reopen must retain the same kernel document, not restart Python');
        await basicDialog.getByRole('button',{name:'Notebook schliessen'}).click();
        await basicDialog.waitFor({state:'hidden'});
        await notebookPage.locator('#basis-neuron .ki-notebook-block[data-notebook="content/perzeptron_und_neuronale_netze.ipynb"] .ki-notebook-launch').first().click();
        await notebookPage.waitForFunction(()=>document.querySelector('#basis-notebook-panel')?.open===true);
      }
      if(notebook==='perzeptron_und_neuronale_netze.ipynb'){
        await checkNotebookFullscreen(notebookPage,'#basis-lab-fullscreen','#basis-notebook-panel');
      }
      await notebookPage.close();
    }
    // Jupyter notebooks can now be launched and edited within the chapter.
    // The expensive Python runtime must only load after explicit interaction.
    const notebookPageInline=await newPage();
    await notebookPageInline.route('**/lab/index.html?**',route=>route.fulfill({
      status:200,contentType:'text/html',body:'<!doctype html><html><body>JupyterLite test runtime</body></html>'
    }));
    for(const [url,section,expected] of [
      ['http://127.0.0.1:8770/bok/1-klasse/','basis-neuron','content/perzeptron_und_neuronale_netze.ipynb'],
      ['http://127.0.0.1:8770/bok/4-klasse/','perzeptron','content/perzeptron_und_neuronale_netze.ipynb']
    ]){
      // Navigate just as a student would: inactive lesson sections are hidden.
      // Opening only the nested <details> does not make a hidden lesson visible.
      await notebookPageInline.goto(url+'#'+section);
      const matches=notebookPageInline.locator('.ki-notebook-block[data-notebook="'+expected+'"]');
      assert((await matches.count())>=1,'Notebook must be present in the matching chapter');
      const card=matches.first();
      await card.evaluate(el=>{el.closest('details.kapitel').open=true;});
      assert.equal(await card.locator('.ki-notebook-iframe').count(),0,'No runtime iframe before user action');
      const launch=card.locator('.ki-notebook-launch');
      const scriptResult=await notebookPageInline.request.get(new URL('notebook-blocks.js',url).href);
      assert.equal(scriptResult.status(),200,'Notebook block script must be served alongside each course');
      await notebookPageInline.waitForFunction(path=>{
        const card=document.querySelector('.ki-notebook-block[data-notebook="'+path+'"]');
        return !!card?.querySelector('.ki-notebook-launch');
      },expected,{timeout:10000}).catch(async e=>{
        throw Error('Notebook launcher missing: '+JSON.stringify(await card.evaluate(el=>({
          script:[...document.scripts].map(s=>s.src).filter(x=>x.includes('notebook')),
          outer:el.outerHTML.slice(0,1400),
          scriptCount:document.querySelectorAll('.ki-notebook-block').length
        })))+' '+e.message);
      });
      // A deliberate pointer hover prepares one JupyterLite browsing context.
      // The click must use this SAME frame, even before kernel readiness.
      await launch.hover();
      const frame=notebookPageInline.locator(url.includes('/bok/4-klasse/')?'#project-frame':'#basis-lab-frame');
      await notebookPageInline.waitForFunction(selector=>!!document.querySelector(selector)?.getAttribute('src'),
        url.includes('/bok/4-klasse/')?'#project-frame':'#basis-lab-frame',{timeout:12000});
      const warmedSrc=await frame.getAttribute('src');
      await launch.click();
      assert.equal(await launch.getAttribute('aria-expanded'),'true');
      assert.equal(await frame.getAttribute('src'),warmedSrc,'Notebook click must reuse its intent-warmed iframe');
      await frame.waitFor({state:'attached'});
      assert.equal(new URL(await frame.getAttribute('src'),url).searchParams.get('path'),'portal'+new URL(url).pathname+expected.split('/').pop());
      assert.equal(await card.locator('.lab-panel').count(),0,'The modal must not move into lesson cards and restart the iframe');
      assert.equal(await frame.evaluate(el=>el.closest('dialog')?.parentElement?.tagName),'MAIN',
        'A fixed dialog in the course page must retain its live Python browsing context');
      if(url.includes('/bok/4-klasse/')){
        const projectDialog=notebookPageInline.locator('#project-lab');
        assert.equal(await projectDialog.evaluate(el=>el.tagName),'DIALOG');
        assert.equal(await projectDialog.getAttribute('open'),'');
        await checkNotebookFullscreen(notebookPageInline,'[data-fullscreen="project-frame"]','#project-lab');
        // The fullscreen regression also checks Escape, which closes a
        // native dialog. Reopen before exercising the explicit close button.
        if(!await projectDialog.evaluate(el=>el.open)) await launch.click();
        await projectDialog.getByRole('button',{name:'Notebook schliessen'}).click();
        await projectDialog.waitFor({state:'hidden'});
        // The native <dialog> close event updates the launcher's state asynchronously.
        await notebookPageInline.waitForFunction(()=>document.querySelector('#project-lab')?.open===false);
        assert.equal(await launch.getAttribute('aria-expanded'),'false','Closing the modal must reset the notebook launcher');
        const srcBefore=await frame.getAttribute('src');
        assert(srcBefore,'Notebook iframe must remain after closing');
        await launch.click();
        await notebookPageInline.waitForFunction(()=>document.querySelector('#project-lab')?.open===true);
        assert.equal(await frame.getAttribute('src'),srcBefore,'Reopening must retain the iframe document');
        assert.equal(await notebookPageInline.locator('#project-frame').count(),1,'One stable iframe only');
      }
      assert.equal(await card.locator('a.ki-notebook-direct').getAttribute('target'),'_blank');
    }
    await notebookPageInline.close();
    // Glossary links open an accessible explanation without leaving the current lesson.
    const glossaryPage=await newPage();
    await glossaryPage.goto('http://127.0.0.1:8770/bok/1-klasse/#basis-abschluss');
    await glossaryPage.locator('#basis-abschluss a[href="#basis-glossar-modell"]').click();
    assert(await glossaryPage.locator('dialog.glossary-dialog').isVisible(),'Inline glossary dialog');
    assert((await glossaryPage.locator('dialog.glossary-dialog').innerText()).includes('Modell'));
    const popupAnswer=glossaryPage.locator('dialog.glossary-dialog details.glossary-answer');
    assert(!await popupAnswer.evaluate(el=>el.open),'Antwort in der Begriffs-Erklärung bleibt anfangs zu');
    const popupToggle=popupAnswer.locator('summary');
    assert.equal(await popupToggle.innerText(),'Antwort anzeigen');
    assert.equal(await popupToggle.evaluate(el=>getComputedStyle(el,'::after').content),'none','Kein überlagerndes globales Plus-Symbol');
    assert((await popupToggle.boundingBox()).height>=44,'Gut antippbarer Schalter auch im Dialog');
    await popupToggle.click();
    assert(await popupAnswer.evaluate(el=>el.open),'Antwort lässt sich im Dialog aufklappen');
    assert.equal(await popupToggle.innerText(),'Antwort verbergen');
    await popupToggle.click();
    assert(!await popupAnswer.evaluate(el=>el.open),'Antwort lässt sich wieder schliessen');
    await glossaryPage.locator('dialog.glossary-dialog .glossary-close').click();
    assert(!await glossaryPage.locator('dialog.glossary-dialog').isVisible());
    await glossaryPage.locator('.nav a[href="#basis-glossar"]').click();
    await glossaryPage.locator('#basis-glossar [data-glossary-search]').waitFor({state:'visible',timeout:10000});
    await glossaryPage.locator('[data-glossary-search]').fill('Token');
    assert(await glossaryPage.locator('#basis-glossar-token').isVisible());
    const tokenAnswer=glossaryPage.locator('#basis-glossar-token details.glossary-answer');
    assert(!await tokenAnswer.evaluate(el=>el.open),'Glossar-Antwort ist zunächst verborgen');
    await tokenAnswer.locator('summary').click();
    assert(await tokenAnswer.evaluate(el=>el.open),'Glossar-Antwort lässt sich öffnen');
    assert(await tokenAnswer.locator('.glossary-answer-content').isVisible());
    await glossaryPage.setViewportSize({width:390,height:844});
    const mobileToggle=tokenAnswer.locator('summary');
    assert((await mobileToggle.boundingBox()).height>=44,'Mobile Schaltfläche ist gross genug');
    assert(await glossaryPage.locator('#basis-glossar-token .glossary-selfcheck').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'Kein horizontales Überlaufen');
    assert(!await glossaryPage.locator('#basis-glossar-xor').isVisible());
    await glossaryPage.locator('[data-glossary-search]').fill('');
    const expectedGlossaryCount=JSON.parse(fs.readFileSync(path.resolve(__dirname,
      '../kurse/bok/1-klasse/kursseiten/glossar.json'),'utf8')).begriffe.length;
    assert.equal(await glossaryPage.locator('#basis-glossar .glossary-entry:visible').count(),expectedGlossaryCount);
    await glossaryPage.close();
    assert.deepEqual(errors,[]);
    console.log('PASS both course links, eight lessons, reused KI/ML, blue KST layout, two-layer network, live neuron controls and isolated persistent answers');
  }finally{if(browser)await browser.close();server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1});
