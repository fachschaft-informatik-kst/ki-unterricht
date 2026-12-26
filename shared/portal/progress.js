
'use strict';
(()=>{
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s));
const key='kst-ki-projekt-2026-v1',schema='ki-projekt-seitenstand-v1';
const checks=all('[data-check]'),skills=all('[data-skill]'),notes=all('[data-note]'),topics=all('[data-topic]'),scores=all('[data-score]');
const blank=()=>({schema,checks:{},skills:{},notes:{},scores:{},topic:''});let state=blank(),storageOK=true;
function valid(raw){
 if(!raw||raw.schema!==schema)throw Error('Bitte eine exportierte Datei mit dem Seitenstand auswählen.');
 const clean=blank();
 for(const x of checks)clean.checks[x.dataset.check]=raw.checks?.[x.dataset.check]===true;
 for(const x of skills){const v=raw.skills?.[x.dataset.skill];clean.skills[x.dataset.skill]=['offen','ueben','hilfe','sicher'].includes(v)?v:'offen';}
 for(const x of notes){const v=raw.notes?.[x.dataset.note];clean.notes[x.dataset.note]=typeof v==='string'?v.slice(0,20000):'';}
 for(const x of scores){const v=raw.scores?.[x.dataset.score];clean.scores[x.dataset.score]=['0','1','2','3'].includes(v)?v:'';}
 clean.topic=topics.some(t=>t.dataset.topic===raw.topic)?raw.topic:'';return clean;
}
try{const saved=localStorage.getItem(key);if(saved)state=valid(JSON.parse(saved));}catch(e){storageOK=false;}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;$('save-status').textContent='Stand in diesem Browser gespeichert. Keine automatische Abgabe.';}
 catch(e){storageOK=false;$('save-status').textContent='Lokales Speichern ist nicht verfügbar. Nutzen Sie «Stand herunterladen», bevor Sie die Seite schliessen.';}
}
// Fahrplan: erledigte Etappen abheben, in jedem Fahrplan die nächste offene Etappe hervorheben.
function roadmap(){
 all('.roadmap').forEach(list=>{
  let found=false;
  list.querySelectorAll('.roadmap-step').forEach(r=>{
   const c=r.querySelector('[data-check]'),done=Boolean(c&&c.checked),next=!found&&Boolean(c)&&!done;
   if(next)found=true;
   r.classList.toggle('is-done',done);
   r.classList.toggle('is-next',next);
  });
 });
}
// Die Anzeige «x von y Schritten» gehört zum Projekt; Häkchen mit Präfix «dl8-» stehen im Fahrplan von DL 8.
const projectChecks=checks.filter(x=>!x.dataset.check.startsWith('dl8-'));
function progress(){const n=projectChecks.filter(x=>x.checked).length;if($('progress')){$('progress').value=n;$('progress-text').textContent=n+' von '+projectChecks.length+' Schritten';}roadmap();const safe=skills.filter(x=>x.value==='sicher').length;const summary=$('skill-summary');if(summary)summary.textContent=safe+' von '+skills.length+' Kompetenzen: «Sicher erklären». Eigene Einschätzung, keine Note.';}
function grade(){
 const answered=scores.filter(x=>x.value!=='');
 const weight=x=>Number(x.dataset.scoreWeight||1);
 const points=answered.reduce((sum,x)=>sum+Number(x.value)*weight(x),0);
 const maximum=scores.reduce((sum,x)=>sum+Math.max(...Array.from(x.options,o=>Number(o.value)))*weight(x),0);
 const result=$('grade-result');
 if(!result||!maximum)return;
 if(answered.length!==scores.length){result.textContent=points+' Punkte bisher · '+answered.length+' / '+scores.length+' Kompetenzen eingeschätzt. Noch keine Gesamtnote.';return;}
 const raw=1+5*points/maximum,rounded=Math.round(raw*4)/4;
 result.textContent=points+' / '+maximum+' Punkte → Note '+rounded.toLocaleString('de-CH',{minimumFractionDigits:2,maximumFractionDigits:2})+' (ungerundet: '+raw.toLocaleString('de-CH',{maximumFractionDigits:3})+').';
}
function choose(){topics.forEach(t=>{const on=state.topic===t.dataset.topic;t.classList.toggle('is-chosen',on);const b=t.querySelector('[data-choose]');b.setAttribute('aria-pressed',String(on));b.textContent=on?'Vorgemerkt ✓':'Als Thema vormerken';});}
function render(){checks.forEach(x=>x.checked=state.checks[x.dataset.check]===true);skills.forEach(x=>x.value=state.skills[x.dataset.skill]||'offen');notes.forEach(x=>x.value=state.notes[x.dataset.note]||'');scores.forEach(x=>x.value=state.scores?.[x.dataset.score]??'');choose();progress();grade();}
checks.forEach(x=>x.addEventListener('change',()=>{state.checks[x.dataset.check]=x.checked;progress();save();}));
skills.forEach(x=>x.addEventListener('change',()=>{state.skills[x.dataset.skill]=x.value;progress();save();}));
scores.forEach(x=>x.addEventListener('change',()=>{state.scores[x.dataset.score]=x.value;grade();save();}));
notes.forEach(x=>{x.maxLength=20000;x.addEventListener('input',()=>{state.notes[x.dataset.note]=x.value;save();});});
all('[data-choose]').forEach(b=>b.addEventListener('click',()=>{state.topic=state.topic===b.dataset.choose?'':b.dataset.choose;choose();save();}));
function filter(){if(!$('topic-search'))return;const q=$('topic-search').value.trim().toLocaleLowerCase('de'),kind=$('topic-filter').value;let n=0;topics.forEach(t=>{const visible=t.textContent.toLocaleLowerCase('de').includes(q)&&(kind==='all'||kind===t.dataset.kind);t.hidden=!visible;if(visible)n++;});$('topic-count').textContent=n+' von 12 Themen';$('topic-empty').hidden=n!==0;}
$('topic-search')?.addEventListener('input',filter);$('topic-filter')?.addEventListener('change',filter);
function experiment(name){all('[data-experiment]').forEach(x=>x.hidden=x.dataset.experiment!==name);all('[data-exp]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exp===name)));}
all('[data-exp]').forEach(b=>b.addEventListener('click',()=>experiment(b.dataset.exp)));
$('export-state')?.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='ki-projekt-seitenstand.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('import-state')?.addEventListener('change',async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>250000)throw Error('Die Datei ist zu gross für einen Seitenstand.');const next=valid(JSON.parse(await f.text()));if(!confirm('Den aktuellen Seitenstand durch die importierte Datei ersetzen?'))return;state=next;render();save();}catch(err){$('save-status').textContent='Import fehlgeschlagen: '+err.message;}finally{e.target.value='';}});
$('reset-state')?.addEventListener('click',()=>{if(confirm('Häkchen, Notizen, Themenwahl und Selbsteinschätzung auf diesem Gerät zurücksetzen? Notebook und Fotos bleiben erhalten.')){state=blank();render();save();}});
let beforePrint=[];window.addEventListener('beforeprint',()=>{beforePrint=all('details').map(d=>[d,d.open]);all('details').forEach(d=>d.open=true);});window.addEventListener('afterprint',()=>beforePrint.forEach(([d,open])=>d.open=open));$('print-page').addEventListener('click',()=>window.print());
const links=all('.nav a'),views=all('main > section');
let chapterObserver=null;
// Seitenmodus (Bildprojekt): Ein Abschnitt mit data-pages zeigt jeweils ein Kapitel als eigene Seite.
// Die Unternavigation bleibt auch in Journal, Bewertung und Sichern (data-nav) sichtbar.
const pagesHome=view=>{const home=$(view.dataset.nav||view.id);return home&&home.hasAttribute('data-pages')?home:null;};
function renderPagesNav(home,view,page){
 const navLink=links.find(a=>a.hash==='#'+home.id);
 if(!navLink)return;
 const box=document.createElement('div');box.className='nav-sub nav-sub--pages';
 const add=(href,nr,title,current)=>{
  const a=document.createElement('a'),n=document.createElement('span');
  a.href=href;n.textContent=nr;a.append(n,title);
  if(current)a.setAttribute('aria-current','page');
  box.append(a);
 };
 add('#'+home.id,'⌂',home.dataset.pages,view===home&&!page);
 for(const k of home.querySelectorAll(':scope > details.kapitel:not([data-archived])'))add('#'+k.id,k.querySelector('.kapitel-nr').textContent,k.querySelector('.kapitel-titel').textContent,k===page);
 for(const s of views)if(s.dataset.nav===home.id&&s.dataset.navTitle)add('#'+s.id,s.dataset.navLabel||'',s.dataset.navTitle,s===view);
 navLink.after(box);
}
for(const home of views.filter(v=>v.hasAttribute('data-pages')))
 for(const summary of home.querySelectorAll(':scope > details.kapitel > summary')){
  summary.tabIndex=-1;
  summary.addEventListener('click',e=>e.preventDefault());
 }
// Kapitel der aktuellen Seite: Unterpunkte in der Navigation, Knopf «Alle ein-/aufklappen», aktuelle Leseposition.
function renderChapters(view,page=null){
 all('.nav-sub').forEach(e=>e.remove());
 if(chapterObserver){chapterObserver.disconnect();chapterObserver=null;}
 const home=pagesHome(view);
 if(home){renderPagesNav(home,view,page);return;}
 const chapters=Array.from(view.querySelectorAll('details.kapitel'));
 if(chapters.length<2)return;
 const navLink=links.find(a=>a.hash==='#'+(view.dataset.nav||view.id));
 const subLinks=new Map();
 if(navLink){
  const box=document.createElement('div');box.className='nav-sub';
  for(const k of chapters){
   const a=document.createElement('a'),nr=document.createElement('span');
   a.href='#'+k.id;nr.textContent=k.querySelector('.kapitel-nr').textContent;
   a.append(nr,k.querySelector('.kapitel-titel').textContent);box.append(a);subLinks.set(k,a);
  }
  navLink.after(box);
 }
 // Die Unterkapitel stehen bereits in der Seitennavigation und als aufklappbare Kapitel.
 // Keine zweite Kapitelübersicht über dem Inhalt erzeugen.
 view.querySelectorAll('.kapitel-uebersicht').forEach(e=>e.remove());
 if('IntersectionObserver' in window&&subLinks.size){
  chapterObserver=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){subLinks.forEach((a,k)=>{if(k===e.target)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
  },{rootMargin:'-15% 0px -70% 0px'});
  chapters.forEach(k=>chapterObserver.observe(k));
 }
}
let currentView=null,currentPage=null;
// #feld-<name> jumps to the student field with that data-answer/-basis-answer/-journal name.
function byHash(id){
 if(!id.startsWith('feld-'))return $(id);
 const name=id.slice(5);
 return [...document.querySelectorAll('[data-answer],[data-basis-answer],[data-journal]')]
  .find(e=>e.dataset.answer===name||e.dataset.basisAnswer===name||e.dataset.journal===name)||null;
}
// Lazy images above the field change the layout while it loads, so keep the
// field centered until the page settles or the reader scrolls on their own.
function jumpToField(target){
 const spot=target.closest('label,.ki-sort-card')||target;
 const go=()=>spot.scrollIntoView({block:'center',behavior:'instant'});
 const stop=()=>{document.removeEventListener('load',go,true);for(const t of ['wheel','touchstart','keydown','mousedown'])window.removeEventListener(t,stop,true);};
 go();document.addEventListener('load',go,true);
 for(const t of ['wheel','touchstart','keydown','mousedown'])window.addEventListener(t,stop,{capture:true,once:true});
 spot.classList.add('field-jump');
 setTimeout(()=>{stop();spot.classList.remove('field-jump');},3500);
}
function route(){
 const id=decodeURIComponent(location.hash.slice(1)||'start');
 const target=byHash(id),view=target?.closest('main > section')||$('start');
 views.forEach(v=>v.classList.toggle('view-hidden',v!==view));
 links.forEach(a=>{if(a.hash==='#'+(view.dataset.nav||view.id))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 // Seitenmodus: Das Kapitel, das den Sprungpunkt enthält, ist die aktuelle Seite; ohne Kapitel zeigt der Abschnitt seinen Fahrplan.
 const page=view.hasAttribute('data-pages')&&target?target.closest('details.kapitel'):null;
 if(view.hasAttribute('data-pages')){
  view.classList.toggle('has-page',Boolean(page));
  view.querySelectorAll(':scope > details.kapitel').forEach(k=>k.classList.toggle('is-page',k===page));
 }
 // IRN (data-collapse-chapters): Beim Navigieren bleibt nur das Unterkapitel mit dem Sprungziel offen.
 if(document.body.hasAttribute('data-collapse-chapters'))all('details.kapitel').forEach(k=>{if(!(target&&k.contains(target)))k.open=false;});
 if(target&&target!==view){let p=target;while(p){if(p.tagName==='DETAILS')p.open=true;p=p.parentElement;}}
 currentView=view;currentPage=page;renderChapters(view,page);
 view.tabIndex=-1;
 requestAnimationFrame(()=>{
  const field=Boolean(target)&&id.startsWith('feld-');
  // Ein Link auf eine Seite oder deren Inhaltsblock (z. B. #daten) beginnt oben auf der Seite.
  const pageTop=!target||target===view||target===page||(page!==null&&target.parentElement===page);
  if(field)jumpToField(target);
  else if(!pageTop)target.scrollIntoView({block:'start'});else window.scrollTo({top:0,behavior:'instant'});
  view.focus({preventScroll:true});
 });
}
window.addEventListener('hashchange',route);
// Kurs-Option data-chapter-controls (IRN 4): Knopf «Alle Teile einklappen» je Doppellektion und
// erneuter Klick auf die aktive Doppellektion in der Navigation klappt alle Teile ein bzw. wieder auf.
if(document.body.hasAttribute('data-chapter-controls')){
 const chaptersOf=view=>Array.from(view.querySelectorAll(':scope > details.kapitel'));
 const syncButton=view=>{const b=view.querySelector(':scope > .chapter-toggle');if(!b)return;const anyOpen=chaptersOf(view).some(k=>k.open);
  b.textContent=anyOpen?'Alle Teile einklappen':'Alle Teile ausklappen';b.setAttribute('aria-expanded',String(anyOpen));};
 for(const view of views){
  if(view.hasAttribute('data-pages'))continue;
  const chapters=chaptersOf(view);if(!chapters.length)continue;
  const b=document.createElement('button');b.type='button';b.className='chapter-toggle';
  b.addEventListener('click',()=>{const open=!chapters.some(k=>k.open);chapters.forEach(k=>k.open=open);syncButton(view);});
  chapters[0].before(b);chapters.forEach(k=>k.addEventListener('toggle',()=>syncButton(view)));syncButton(view);
 }
 const saved=new Map();
 links.forEach(a=>a.addEventListener('click',e=>{
  const view=views.find(v=>'#'+v.id===a.hash);
  if(!view||view!==currentView||view.hasAttribute('data-pages'))return;
  const chapters=chaptersOf(view);if(!chapters.length)return;
  e.preventDefault();
  if(a.hasAttribute('aria-current')){
   // Auswahl aufheben: Unterpunkte ausblenden und alle Teile einklappen (Zustand merken).
   saved.set(view,chapters.map(k=>k.open));chapters.forEach(k=>k.open=false);
   a.removeAttribute('aria-current');a.setAttribute('aria-expanded','false');
   all('.nav-sub').forEach(x=>x.remove());
  }else{
   // Erneuter Klick: wie vorher, also Auswahl, Unterpunkte und vorherige Teile wiederherstellen.
   const prev=saved.get(view);chapters.forEach((k,i)=>k.open=prev?prev[i]:true);saved.delete(view);
   a.setAttribute('aria-current','page');a.setAttribute('aria-expanded','true');
   renderChapters(view,null);
  }
  syncButton(view);
  if(location.hash!==a.hash)history.replaceState(null,'',a.hash);
  window.scrollTo({top:0,behavior:'instant'});
 }));
 window.addEventListener('hashchange',()=>{saved.clear();links.forEach(a=>a.removeAttribute('aria-expanded'));});
}
document.addEventListener('DOMContentLoaded',()=>{if(currentView)renderChapters(currentView,currentPage);});
window.KIProgress={get:()=>structuredClone(state),restore:raw=>{state=valid(raw);render();save();}};
render();filter();experiment('vielfalt');document.documentElement.classList.add('has-js');route();
// Navigation einklappen (nur Desktop); der Zustand bleibt im Browser erhalten.
{const toggle=document.createElement('button'),navKey='kst-ki-nav-collapsed',sidebar=document.querySelector('.sidebar');let collapsed=false;
 try{collapsed=localStorage.getItem(navKey)==='1';}catch{}
 toggle.type='button';toggle.className='nav-toggle';
 const apply=()=>{document.body.classList.toggle('nav-collapsed',collapsed);sidebar.inert=collapsed&&matchMedia('(min-width:721px)').matches;toggle.setAttribute('aria-expanded',String(!collapsed));toggle.setAttribute('aria-label',collapsed?'Navigation einblenden':'Navigation einklappen');toggle.title=toggle.getAttribute('aria-label');toggle.textContent=collapsed?'›':'‹';};
 toggle.addEventListener('click',()=>{collapsed=!collapsed;try{localStorage.setItem(navKey,collapsed?'1':'0');}catch{}apply();});
 matchMedia('(min-width:721px)').addEventListener('change',apply);
 document.body.append(toggle);apply();}
if(!storageOK)$('save-status').textContent='Gespeicherter Stand konnte nicht geladen werden. Sichern Sie Ihre Arbeit über den Download.';
})();
// Formeln in LaTeX (.tex, .tex-block) mit KaTeX setzen; KaTeX liegt nur in Kursen mit Formeln (katex/) und wird bei Bedarf geladen.
(()=>{
  if(!document.querySelector('.tex')||window.katex)return;
  const css=document.createElement('link');css.rel='stylesheet';css.href='katex/katex.min.css';document.head.append(css);
  const js=document.createElement('script');js.src='katex/katex.min.js';
  js.addEventListener('load',()=>{for(const el of document.querySelectorAll('.tex')){const src=el.dataset.tex??el.textContent;el.dataset.tex=src;
    try{window.katex.render(src,el,{throwOnError:false,displayMode:el.classList.contains('tex-block')});}catch{}}});
  document.head.append(js);
})();
