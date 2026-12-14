import {makeZip,readZip,escapeHTML as esc} from '../projekt/archive.js';
import {bindLabFullscreen,bindNotebookDialog} from '../projekt/lab-fullscreen.js';
import {startNotebookTiming,markNotebookTiming,openedNotebook,finishNotebookTiming} from '../projekt/notebook-performance.js';
import {notebookSessions} from '../projekt/notebook-sessions.js';

// The basic course has its own backup schema and does not alter the fourth-year portal.
const KEY='kst-ki-basis-v1', NBKEY='kst-ki-basis-notebooks-v1', SCHEMA='ki-basis-zip-v1';
const notebookNames=['basis_neuron.ipynb','xor_einzelne_neuronen.ipynb','basis_netze.ipynb','basis_bildmodell.ipynb','basis_fotoprojekt.ipynb',
  'perzeptron_und_neuronale_netze.ipynb','mehrschichtige_netze.ipynb','ziffernerkennung.ipynb','daten_training.ipynb','ki_lernlabor.ipynb','ki_tandemprojekt.ipynb','ki_fremdmodell.ipynb'];
// The fourth-year course uses the same fixed lab panel and direct JupyterLite path.
const notebookTitles={
 'basis_neuron.ipynb':'Ein Neuron',
 'xor_einzelne_neuronen.ipynb':'XOR: Ein Neuron',
 'basis_netze.ipynb':'Neuronale Netze',
 'basis_bildmodell.ipynb':'Ziffern und Buchstaben',
 'basis_fotoprojekt.ipynb':'Eigene Fotos erkennen',
 'perzeptron_und_neuronale_netze.ipynb':'Neuron-Labor · Doppellektion 3',
 'mehrschichtige_netze.ipynb':'Neuronale Netze',
 'ziffernerkennung.ipynb':'Ziffernerkennung'
};
const panel=document.createElement('dialog');panel.id='basis-notebook-panel';panel.className='lab-panel';panel.hidden=true;
panel.innerHTML=`<div class="lab-head">
  <b id="basis-lab-title">Experiment</b>
  <span id="basis-lab-status" role="status">Noch kein Notebook geöffnet.</span>
  <button type="button" class="lab-fullscreen-toggle" id="basis-lab-fullscreen" aria-label="Notebook vergrössern" aria-pressed="false" title="Notebook vergrössern"></button>
</div>
<p class="small">Codezelle anklicken, ändern und mit Shift + Enter ausführen. Die Vorbereitung startet automatisch.</p>
<div class="lab-frame-shell">
  <div class="lab-loading" id="basis-lab-loading" data-state="loading" role="status" hidden>
    <div class="lab-loading-spinner" aria-hidden="true"></div>
    <p id="basis-lab-loading-text">Notebook wird vorbereitet …</p>
    <button type="button" class="btn compact" id="basis-lab-retry" hidden>Erneut öffnen</button>
  </div>
  <iframe id="basis-lab-frame" title="Jupyter Notebook" allow="clipboard-read; clipboard-write"></iframe>
</div>`;
let frame=panel.querySelector('iframe');
const status=panel.querySelector('#basis-lab-status'),heading=panel.querySelector('#basis-lab-title');
const loader=panel.querySelector('#basis-lab-loading'),loaderText=panel.querySelector('#basis-lab-loading-text'),loaderRetry=panel.querySelector('#basis-lab-retry');
const runtime=notebookSessions(frame,(state,message)=>{
 loader.dataset.state=state;loader.hidden=state==='ready';loaderRetry.hidden=state!=='error';
 if(message){loaderText.textContent=message;status.textContent=message;}
});
function notebookLoading(state,message='',session=runtime.active){
 if(session)runtime.loading(session,state,message);
}
bindLabFullscreen(panel.querySelector('#basis-lab-fullscreen'), panel);
const overlay=bindNotebookDialog(panel);
loaderRetry.addEventListener('click',()=>{if(current)void openNotebook(current,owner,true);});
let current=null,owner=null,changed=false;
function startNotebookFrame(name,kind,session=runtime.active){
 const frame=session.frame;
 session.initializing=false;
 frame.dataset.startKind=kind;frame.dataset.startMs=String(performance.now());
 startNotebookTiming(frame,name,kind);
 notebookLoading('loading',saved[name]?'Gesichertes Notebook wird geöffnet …':'Python wird vorbereitet …',session);
 frame.src='../lab/index.html?path='+encodeURIComponent('portal/'+name)+'&ki-embed=1&reset'+(saved[name]?'&ki-restore=1':'');
}
// A failed start is usually one dropped download on a busy network. Try once
// more on a fresh frame before asking the learner to do it by hand.
const startRetries=new Map();
function retryStartup(name,session){
 if((startRetries.get(name)||0)>=1)return false;
 startRetries.set(name,1);
 notebookLoading('loading','Verbindung unterbrochen. Neuer Startversuch …',session);
 setTimeout(()=>{if(runtime.sessions.get(name)===session&&session.phase!=='ready')startNotebookFrame(name,session.frame.dataset.startKind||'open',session);},1000);
 return true;
}
function refreshNotebookFrame(){
 requestAnimationFrame(()=>{try{frame.contentWindow?.dispatchEvent(new Event('resize'));}catch{}});
}
let saved={},legacyNotebooks={},notebookUploads={},photoJSON=null;try{saved=JSON.parse(localStorage.getItem(NBKEY)||'{}')||{};}catch{}
const pending=new Map();
const storeReady=new Promise(resolve=>{
 if(!('indexedDB' in window)){resolve(null);return;}
 const req=indexedDB.open('kst-ki-basis-notebooks',1);
 req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('notebooks'))req.result.createObjectStore('notebooks');};
 req.onsuccess=()=>resolve(req.result);
 req.onerror=()=>resolve(null);
});
const loaded=(async()=>{const db=await storeReady;if(!db)return;
 try{const result=await new Promise((resolve,reject)=>{const tx=db.transaction('notebooks','readonly'),store=tx.objectStore('notebooks');let remaining=4;const values={};for(const name of ['all','uploads','photo','legacy']){const r=store.get(name);r.onsuccess=()=>{values[name]=r.result;if(!--remaining)resolve(values);};r.onerror=()=>reject(r.error);}});
 if(result.all&&typeof result.all==='object')saved={...saved,...result.all};
 if(result.uploads&&typeof result.uploads==='object')notebookUploads=result.uploads;
 if(result.photo?.content)photoJSON=result.photo;
 if(result.legacy&&typeof result.legacy==='object')legacyNotebooks=result.legacy;
 }catch(e){status.textContent='Gesicherte Notebooks konnten nicht gelesen werden: '+e.message;}
})();
async function persistDB(){const db=await storeReady;if(!db)return false;await new Promise((resolve,reject)=>{const tx=db.transaction('notebooks','readwrite');const store=tx.objectStore('notebooks');store.put(saved,'all');store.put(notebookUploads,'uploads');store.put(photoJSON,'photo');store.put(legacyNotebooks,'legacy');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});return true;}
// Older first-year notebook snapshots must not replace the new fourth-year-aligned lessons.
const mirroredFrom={'basis_neuron.ipynb':'content/perzeptron_und_neuronale_netze.ipynb','basis_netze.ipynb':'content/mehrschichtige_netze.ipynb'};
// Restore old student work as an archive, not as an obsolete DL4 diagram.
const DL4_NETZ_REVISION='dl4-schwimmbad-v2',dl4Netze=new Set(['basis_netze.ipynb','mehrschichtige_netze.ipynb']);
function matchesCurrentLesson(name,nb){
 if(dl4Netze.has(name)&&nb?.metadata?.ki_didaktik?.notebook_revision!==DL4_NETZ_REVISION)return false;
 return !mirroredFrom[name]||nb?.metadata?.ki_didaktik?.ursprung===mirroredFrom[name];
}
function validate(nb){if(!nb||nb.nbformat!==4||!Array.isArray(nb.cells)||nb.cells.length>200||JSON.stringify(nb).length>50000000)throw Error('Ungültiges Notebook.');return nb;}
function request(type,extra={},target=frame){return new Promise((resolve,reject)=>{if(!target.contentWindow)return reject(Error('Notebook nicht geladen'));const id=crypto.randomUUID();const timer=setTimeout(()=>{pending.delete(id);reject(Error('Notebook antwortet nicht.'));},type==='restore'?120000:60000);pending.set(id,{resolve,reject,timer,source:target.contentWindow});target.contentWindow.postMessage({channel:'ki-portal-v1',type,id,...extra},location.origin);});}
async function persist(){try{const durable=await persistDB();try{localStorage.setItem(NBKEY,JSON.stringify(saved));}catch{}if(!durable&&!localStorage.getItem(NBKEY))throw Error('Kein verfügbarer Speicher');status.textContent='Notebook im Browser gespeichert. Für eine vollständige Sicherung ZIP herunterladen.';}catch(e){changed=true;status.textContent='Notebook konnte nicht dauerhaft gespeichert werden: '+e.message+'. Bitte ZIP herunterladen.';}}
async function snapshot(){for(const session of runtime.sessions.values()){
 if(session.phase!=='ready'){if(session.frame.dataset.startKind==='warmup')continue;throw Error('Notebook noch nicht bereit.');}
 const name=session.name,result=await request('snapshot',{},session.frame);
 if(runtime.sessions.get(name)!==session)return;
 saved[name]=validate(result.notebook);if(name==='ki_tandemprojekt.ipynb'&&result.protocol)saved[name].metadata={...saved[name].metadata,ki_project_protocol:result.protocol};if(Array.isArray(result.files)&&result.files.length){notebookUploads[name]=result.files.filter(f=>f&&typeof f.name==='string'&&typeof f.content==='string'&&f.content.length<50000000).map(f=>({name:f.name,type:f.type||'application/octet-stream',content:f.content}));}await persist();
}}
// Never move a running JupyterLite iframe between lesson sections: moving it
// destroys the browser kernel and may discard in-flight student edits.
function mount(){
 if(!panel.isConnected)document.getElementById('basis-sicherung').before(panel);
 const hash=decodeURIComponent((location.hash||'').slice(1));
 const active=document.getElementById(hash)?.closest('main > section')?.id||hash;
 panel.hidden=!overlay.isOpen||!current||(!overlay.floating&&active!==owner&&hash!=='basis-sicherung');
}
window.addEventListener('ki-notebook-warmup',event=>{
 const name=event.detail?.name;
 if(!notebookNames.includes(name)||current||overlay.isOpen)return;
 void (async()=>{
  await loaded;
  if(current||overlay.isOpen||document.visibilityState!=='visible')return;
  // Never replace an outdated snapshot until the learner deliberately opens it.
  if(saved[name]&&!matchesCurrentLesson(name,saved[name]))return;
  if(!panel.isConnected)document.getElementById('basis-sicherung').before(panel);
  current=name;owner=null;frame=runtime.select(name).frame;
  status.textContent='Python wird im Hintergrund vorbereitet …';
  startNotebookFrame(name,'warmup');
 })().catch(error=>console.warn('Notebook-Vorbereitung:',error));
});
async function openNotebook(name,view,force=false,host=null){
 // A native dialog must be attached before showModal(); keep it there forever.
 if(!panel.isConnected)document.getElementById('basis-sicherung').before(panel);
 await loaded;
 if(!notebookNames.includes(name))throw Error('Unbekanntes Notebook.');
 if(saved[name]&&!matchesCurrentLesson(name,saved[name])){
  legacyNotebooks[name]=saved[name];delete saved[name];await persist();
  document.getElementById('basis-backup-status').textContent='Älteres Notebook archiviert. Die neue Version wird geöffnet. Den alten Stand könnt ihr als ZIP herunterladen.';
 }
 // The modal stays in its permanent DOM position. Reparenting a live iframe
 // destroys its browsing context (and Pyodide), even if its src is unchanged.
 // The chapter launch button remains the dialog's focus-return target.
 try { sessionStorage.setItem('ki-last-opened-bok-1',name); } catch {}
 owner=view||owner;heading.textContent=host?.dataset?.title||notebookTitles[name]||'Experiment';
 current=name;
 const session=runtime.select(name);frame=session.frame;
 openedNotebook(frame,name);
 if(!force&&frame.getAttribute('src')&&session.phase!=='error'){
  // Reuse the active/warming iframe even when Python is still starting.
  overlay.open(host?.querySelector('.ki-notebook-launch')||document.activeElement);
  mount();refreshNotebookFrame();
  return;
 }
 overlay.open(host?.querySelector('.ki-notebook-launch')||document.activeElement);mount();
 status.textContent='Notebook wird geladen …';
 startNotebookFrame(name,'open');refreshNotebookFrame();
}
document.querySelectorAll('a[href*="../lab/index.html?path="]').forEach(a=>{const url=new URL(a.href);const name=url.searchParams.get('path')?.split('/').pop();if(!notebookNames.includes(name))return;a.addEventListener('click',event=>{event.preventDefault();openNotebook(name,a.closest('main > section')?.id,false,a.closest('.ki-notebook-block')).catch(e=>status.textContent=e.message);});});
// Fourth-year-aligned chapters also use button[data-lab], not only lab links.
// Route both launcher variants through the same first-year managed notebook
// panel so ZIP snapshots and kernel persistence work for every lesson.
document.querySelectorAll('.ki-notebook-block button.ki-notebook-launch[data-lab]').forEach(button=>{
 const name=button.dataset.lab;
 if(!notebookNames.includes(name))return;
 button.addEventListener('click',()=>{
  openNotebook(name,button.closest('main > section')?.id,false,button.closest('.ki-notebook-block'))
   .catch(e=>status.textContent=e.message);
 });
});
window.addEventListener('message',async event=>{if(event.origin!==location.origin||event.data?.channel!=='ki-portal-v1')return;
const session=runtime.fromSource(event.source);if(!session)return;
const frame=session.frame,current=session.name,d=event.data;if(d.path!=='portal/'+current)return;
if(d.type==='milestone'){markNotebookTiming(frame,d.phase);return;}
if(d.id&&pending.has(d.id)){const p=pending.get(d.id);if(p.source!==event.source)return;clearTimeout(p.timer);pending.delete(d.id);d.type==='error'?p.reject(Error(d.error)):p.resolve(d);return;}
if(d.type==='ready'&&d.error){if(retryStartup(current,session))return;notebookLoading('error',d.error,session);return;}
if(d.type==='ready'&&d.ready&&session.phase!=='ready'&&!session.initializing){
 session.initializing=true;
 try{
  await loaded;
  if(runtime.sessions.get(current)!==session)return;
  const restored=saved[current] ? await request('restore',{notebook:validate(saved[current]),keepKernel:true,files:notebookUploads[current]||[]},frame) : null;
  // Published notebooks already exist in the build: a costly initial widget
  // snapshot is unnecessary. Changes auto-save, and ZIP exports always
  // take a fresh snapshot. A running Python environment is ready immediately.
  if(runtime.sessions.get(current)!==session)return;
  startRetries.delete(current);
  frame.dataset.kernelId=d.kernelId||'';
  finishNotebookTiming(frame);
  let message=restored?.widgets?.activated
    ? 'Gesicherter Stand geladen · interaktive Widgets wieder aktiv.'
    : restored ? 'Gesicherter Stand geladen · geänderte Startzellen bitte manuell ausführen.'
      : 'Notebook bereit · Änderungen werden automatisch gesichert.';
  if(restored?.uploadError) message+=' · Uploads: '+restored.uploadError;
  else if(restored?.uploadsRestored) message+=' · '+restored.uploadsRestored+' Upload-Datei(en) wiederverwendbar.';
  notebookLoading('ready',message,session);
 }catch(e){
  if(runtime.sessions.get(current)===session)notebookLoading('error','Wiederherstellung fehlgeschlagen: '+e.message+'. Erneut öffnen.',session);
 }finally{session.initializing=false;}
}
if(d.type==='dirty'){session.dirty=true;session.revision=Math.max(session.revision,d.revision||0);}
if(d.type==='save-error'){session.dirty=true;status.textContent='Notebook noch nicht gesichert: '+d.error;}
if(d.type==='changed'&&session.phase==='ready'&&!session.initializing){try{saved[current]=validate(d.notebook);if(current==='ki_tandemprojekt.ipynb'&&d.protocol)saved[current].metadata={...saved[current].metadata,ki_project_protocol:d.protocol};if(Array.isArray(d.files)&&d.files.length)notebookUploads[current]=d.files.filter(f=>f&&typeof f.name==='string'&&typeof f.content==='string'&&f.content.length<50000000).map(f=>({name:f.name,type:f.type||'application/octet-stream',content:f.content}));await persist();if(status.textContent.startsWith('Notebook im Browser')){changed=false;if((d.revision||0)>=session.revision)session.dirty=false;}}catch(e){session.dirty=true;status.textContent='Notebook konnte nicht gesichert werden: '+e.message;}}
});
window.addEventListener('hashchange',()=>{if(current)mount();});
const backupControls=document.getElementById('basis-backup-controls');
const photoControls=document.getElementById('basis-photo-controls');
const backupStatus=document.getElementById('basis-backup-status');
const backup=document.createElement('button');backup.className='btn primary';backup.textContent='Arbeitsstand als ZIP sichern ↓';backup.type='button';
const restore=document.createElement('input');restore.type='file';restore.accept='.zip';restore.hidden=true;restore.setAttribute('aria-label','ZIP-Kursstand wiederherstellen');const restoreLabel=document.createElement('label');restoreLabel.className='btn';restoreLabel.textContent='ZIP wiederherstellen ↑';restoreLabel.append(restore);
const photoInput=document.createElement('input');photoInput.type='file';photoInput.accept='.json';photoInput.setAttribute('aria-label','Fotostudio-JSON zur ZIP-Sicherung hinzufügen');const photoLabel=document.createElement('label');photoLabel.textContent='Fotostudio-JSON hinzufügen (optional)';photoLabel.append(photoInput);photoInput.style.display='block';
photoInput.addEventListener('change',async()=>{const file=photoInput.files?.[0];if(!file)return;try{const content=await file.text(),obj=JSON.parse(content);if(obj.schema!=='fotostudio-v1')throw Error('Keine Fotostudio-JSON');photoJSON={name:file.name,content};await persist();renderRecoveredFiles();document.getElementById('basis-save-status').textContent='Fotostudio-JSON für ZIP vorgemerkt.';backupStatus.textContent='Fotostudio-JSON hinzugefügt. Nun Kursstand als ZIP sichern.';}catch(e){alert(e.message);}});
const recovered=document.createElement('details');recovered.id='basis-restored-files';recovered.className='basis-transfer-recovered';recovered.hidden=true;
function downloadBytes(data,name,type='application/octet-stream'){
 const blob=data instanceof Blob?data:new Blob([data],{type});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function renderRecoveredFiles(){
 recovered.replaceChildren();
 const files=Object.entries(notebookUploads).flatMap(([notebook,items])=>(items||[]).map(item=>({notebook,...item})));
 if(photoJSON?.content)files.unshift({name:photoJSON.name||'fotostudio.json',type:'application/json',content:btoa(unescape(encodeURIComponent(photoJSON.content))),notebook:'Fotostudio'});
 recovered.hidden=!files.length;
 if(!files.length)return;
 const heading=document.createElement('summary');heading.textContent='Wiederhergestellte Fotodaten und Notebook-Dateien erneut herunterladen ('+files.length+')';recovered.append(heading);
 for(const file of files){
  const b=document.createElement('button');b.type='button';b.className='btn compact';b.textContent=file.notebook+': '+file.name;
  b.addEventListener('click',()=>downloadBytes(Uint8Array.from(atob(file.content),c=>c.charCodeAt(0)),file.name,file.type));
  recovered.append(b);
 }
}
const photoGroup=document.createElement('div');photoGroup.className='basis-transfer-photo';photoGroup.append(photoLabel);
const actionsGroup=document.createElement('div');actionsGroup.className='basis-transfer-buttons';actionsGroup.append(backup,restoreLabel);
photoControls.append(photoGroup);
backupControls.append(actionsGroup,recovered);
loaded.then(renderRecoveredFiles);
function fieldValue(f){return f.type==='checkbox'?(f.checked?'true':''):f.value;}
function answers(){return Object.fromEntries([...document.querySelectorAll('[data-basis-answer]')].map(f=>[f.dataset.basisAnswer,fieldValue(f)]));}
// The JSON retains raw values for ZIP restore; this view explains them to pupils and teachers.
function readableAnswers(){
 return [...document.querySelectorAll('[data-basis-answer]')].filter(f=>String(fieldValue(f)||'').trim()).map(f=>{
  const label=f.closest('label');
  const labelSpan=label?.querySelector('span')?.textContent?.trim();
  const externalLabel=[...document.querySelectorAll('label[for]')].find(l=>l.htmlFor===f.id)?.textContent?.trim();
  const question=(labelSpan&&labelSpan!=='Zuordnung'?labelSpan:null)||
   externalLabel||f.getAttribute('aria-label')||
   (label&&!label.querySelector('option')?label.textContent.trim():null)||
   f.closest('tr')?.querySelector('th')?.textContent?.trim()||f.dataset.basisAnswer;
  const chapter=f.closest('.kapitel')?.querySelector('.kapitel-titel')?.textContent?.trim()||'Weitere Unterrichtsaufgaben';
  const answer=f.tagName==='SELECT'?(Array.from(f.options).find(o=>o.value===f.value)?.textContent?.trim()||f.value):f.type==='checkbox'?'Erledigt':f.value;
  return {chapter,question,answer};
 });
}
function reflectionHTML(rows,{foreign=false}={}){
 const names=document.querySelector('[data-basis-answer="basis-journal-namen"]')?.value?.trim()||'';
 const schoolClass=document.querySelector('[data-basis-answer="basis-journal-klasse"]')?.value?.trim()||'';
 const meta=foreign?'': '<p><strong>Namen:</strong> '+esc(names||'Noch offen')+' · <strong>Klasse:</strong> '+esc(schoolClass||'Noch offen')+'</p>';
 const protocol=foreign?null:saved['ki_tandemprojekt.ipynb']?.metadata?.ki_project_protocol;
 const e=protocol?.einstellungen,choice=protocol?.abschlusstest;
 const pct=v=>typeof v==='number'&&Number.isFinite(v)?(v*100).toFixed(1)+' %':'–';
 const measured=e?.auswahl_startwert===11&&Array.isArray(protocol?.laeufe)
   ?'<section><h2>Automatisch aus dem Versuchsprotokoll</h2><p>Neuronenzahl: '+esc(String(e.varianten?.[0]?.neuronen??'–'))+' · Lernrate: '+esc(String(e.lernrate??'–'))+' · Startwert: '+esc(String(e.seeds?.[0]??'–'))+'</p>'
   +protocol.laeufe.map(r=>'<p>Variante '+esc(String(r.variante))+' · Training '+pct(r.train)+' · V1 '+pct(r.val)+'</p>').join('')
   +(choice?'<p><strong>Modellwahl:</strong> '+esc(String(choice.variante))+'<br>'+esc(String(choice.begruendung??''))+'<br>Abschlusstest: '+pct(choice.mittelwert)+'</p>':'<p>Abschlusstest noch nicht freigegeben.</p>')+'</section>':'';
 const sections=rows.map(e=>'<section><h2>'+esc(e.chapter)+'</h2><h3>'+esc(e.question)+'</h3><p>'+esc(e.answer).replace(/\n/g,'<br>')+'</p></section>').join('');
 return '<!doctype html><html lang="de-CH"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KI-Lernjournal · 1. Klasse</title><style>body{max-width:850px;margin:40px auto;padding:0 24px;color:#182b31;font:16px/1.6 system-ui}h2{font-size:19px;margin-bottom:4px}h3{font-size:16px;margin:0 0 8px}section{border-bottom:1px solid #ddd;margin:22px 0;padding-bottom:14px;break-inside:avoid}p{white-space:normal}</style><h1>KI-Lernjournal · 1. Klasse</h1>'+meta+'<p>Antworten aus dem gesicherten Kursstand (auch Auswahlaufgaben). Weitere Notebook-Ergebnisse befinden sich separat im ZIP.</p>'+measured+(sections||'<p>Noch keine Antworten eingetragen.</p>')+'</html>';
}
backup.addEventListener('click',async()=>{backup.disabled=true;try{await loaded;await snapshot();const data={schema:SCHEMA,answers:answers(),notebooks:notebookNames.filter(n=>saved[n]),archived:notebookNames.filter(n=>legacyNotebooks[n]),uploads:[]};
const rows=readableAnswers();
const entries=[{name:'kursstand.json',data:''},{name:'Journal.html',data:reflectionHTML(rows)},{name:'Reflexionen.txt',data:rows.map(e=>e.chapter+' – '+e.question+'\n'+e.answer).join('\n\n')||'Noch keine Antworten eingetragen.'},
 {name:'LESEN.txt',data:'Journal.html enthält alle ausgefüllten Antworten in lesbarer Form, einschliesslich Auswahlfeldern. Reflexionen.txt enthält dieselben Antworten als Text. notebooks/ enthält bearbeitete Jupyter-Notebooks mit Ausgaben. notebooks/archiv/ enthält die frühere DL3/4-Version, falls sie ersetzt wurde. daten/ enthält Fotostudio-JSON und im Notebook ausgewählte Uploads. Nach ZIP-Import sind Notebook-Ausgaben sichtbar; Python-Variablen und das trainierte Netz müssen durch erneutes Ausführen der Zellen erstellt werden. Fotostudio-JSON vor dem Training erneut im Notebook auswählen. Originalfotos separat sichern.\n'},
 ...data.notebooks.map(n=>({name:'notebooks/'+n,data:JSON.stringify(saved[n])})),
 ...data.archived.map(n=>({name:'notebooks/archiv/'+n,data:JSON.stringify(legacyNotebooks[n])}))];
if(photoJSON)entries.push({name:'fotodaten/fotostudio.json',data:photoJSON.content});
const protocol=saved['ki_tandemprojekt.ipynb']?.metadata?.ki_project_protocol;
if(protocol)entries.push({name:'Versuchsprotokoll.json',data:JSON.stringify(protocol,null,2)});
for(const [n,files] of Object.entries(notebookUploads))if(notebookNames.includes(n))for(const [i,f] of (files||[]).entries()){
 if(!f.name||!f.content||i>=100)continue;
 const safe=f.name.replace(/[^a-zA-Z0-9._-]/g,'_').replace(/\.\.+/g,'_').slice(0,200);
 const path='daten/notebook-uploads/'+n+'/'+i+'_'+safe;
 const bytes=Uint8Array.from(atob(f.content),c=>c.charCodeAt(0));
 entries.push({name:path,data:bytes});
 data.uploads.push({notebook:n,path,name:f.name,type:f.type});
}
entries[0].data=JSON.stringify(data,null,2);
const zip=await makeZip(entries);const url=URL.createObjectURL(zip),a=document.createElement('a');a.href=url;a.download='KI-1-Klasse-Kursstand.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);status.textContent='Kursstand als ZIP gespeichert.';backupStatus.textContent='ZIP heruntergeladen. Für einen Gerätewechsel hier über «ZIP wiederherstellen» laden. Für die Abgabe Journal.html prüfen und die ZIP einreichen.';}catch(e){status.textContent='ZIP nicht erstellt: '+e.message;backupStatus.textContent='ZIP nicht erstellt: '+e.message;}finally{backup.disabled=false;}});
restore.addEventListener('change',async()=>{const file=restore.files?.[0];if(!file)return;try{await loaded;const files=await readZip(file);if(!files.has('kursstand.json'))throw Error('kursstand.json fehlt.');const raw=JSON.parse(await files.get('kursstand.json').text());if(raw.schema!==SCHEMA||!raw.answers||!Array.isArray(raw.notebooks)||raw.notebooks.some(n=>!notebookNames.includes(n)))throw Error('Ungültiger Kursstand.');const next={};for(const n of raw.notebooks){const blob=files.get('notebooks/'+n);if(!blob)throw Error('Notebook fehlt: '+n);next[n]=validate(JSON.parse(await blob.text()));}
if(raw.archived!==undefined&&(!Array.isArray(raw.archived)||raw.archived.some(n=>!notebookNames.includes(n))))throw Error('Ungültiges Notebook-Archiv.');
const nextLegacy={};for(const n of raw.archived||[]){const blob=files.get('notebooks/archiv/'+n);if(!blob)throw Error('Archiviertes Notebook fehlt: '+n);nextLegacy[n]=validate(JSON.parse(await blob.text()));}
const nextUploads={};
if(raw.uploads!==undefined&&!Array.isArray(raw.uploads))throw Error('Ungültige Liste der Notebook-Dateien.');
for(const f of raw.uploads||[]){
 if(!notebookNames.includes(f.notebook)||typeof f.path!=='string'||!f.path.startsWith('daten/notebook-uploads/')||
    typeof f.name!=='string'||f.name.length>300||!files.has(f.path))throw Error('Ungültige oder fehlende Notebook-Upload-Datei.');
 const bytes=new Uint8Array(await files.get(f.path).arrayBuffer());
 let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
 (nextUploads[f.notebook]??=[]).push({name:f.name,type:f.type||'application/octet-stream',content:btoa(binary)});
}
let nextPhoto=null;
if(files.has('fotodaten/fotostudio.json')){const content=await files.get('fotodaten/fotostudio.json').text();if(JSON.parse(content).schema!=='fotostudio-v1')throw Error('Ungültige Fotostudio-JSON');nextPhoto={name:'fotostudio.json',content};}
if(!confirm('Aktuelle Textantworten, Notebooks und Fotodaten durch diese ZIP ersetzen? Ungesicherte Änderungen gehen verloren.'))return;
runtime.clear();frame=panel.querySelector('#basis-lab-frame');startRetries.clear();changed=false;
saved=next;legacyNotebooks=nextLegacy;notebookUploads=nextUploads;photoJSON=nextPhoto;await persist();renderRecoveredFiles();for(const f of document.querySelectorAll('[data-basis-answer]')){const value=typeof raw.answers[f.dataset.basisAnswer]==='string'?raw.answers[f.dataset.basisAnswer]:'';if(f.type==='checkbox')f.checked=value==='true';else f.value=value;f.dispatchEvent(new Event('input',{bubbles:true}));}current=null;owner=null;if(overlay.isOpen)await overlay.close();panel.hidden=true;status.textContent='ZIP geladen. Öffnet ein Notebook, um die gesicherten Zellen wiederherzustellen.';backupStatus.textContent='ZIP wiederhergestellt: Text- und Auswahlantworten sowie Notebookstände übernommen. Notebook bei Bedarf neu öffnen und benötigte Zellen ausführen.';if(photoJSON){const blob=new Blob([photoJSON.content],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='fotostudio-wiederhergestellt.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);}document.getElementById('basis-save-status').textContent='Reflexionen aus ZIP wiederhergestellt.';}catch(e){backupStatus.textContent='Wiederherstellung fehlgeschlagen: '+e.message;alert('Wiederherstellung fehlgeschlagen: '+e.message);}finally{restore.value='';}});
window.addEventListener('beforeunload',event=>{if(changed||[...runtime.sessions.values()].some(session=>session.dirty)){event.preventDefault();event.returnValue='Notebook-Änderungen werden noch gespeichert.';}});

// The foreign-model export includes only the review, never the imported foreign photos.
document.getElementById('download-fremdmodell')?.addEventListener('click',async event=>{
 const button=event.currentTarget,feedback=document.getElementById('fremd-download-status');button.disabled=true;
 try{
  const section=document.getElementById('basis-abschluss');
  const fields=[...section.querySelectorAll('[data-basis-answer]')];
  const values=Object.fromEntries(fields.map(f=>[f.dataset.basisAnswer,fieldValue(f)]));
  const rows=fields.filter(f=>fieldValue(f).trim()).map(f=>({chapter:f.closest('.kapitel')?.querySelector('.kapitel-titel')?.textContent||'Fremdmodellprüfung',question:f.closest('label')?.querySelector('span')?.textContent||f.getAttribute('aria-label')||f.dataset.basisAnswer,answer:f.type==='checkbox'?'Erledigt':f.tagName==='SELECT'?(f.selectedOptions[0]?.textContent||f.value):f.value}));
  const zip=await makeZip([{name:'Fremdauswertung.html',data:reflectionHTML(rows,{foreign:true})},{name:'Fremdauswertung.json',data:JSON.stringify({schema:'ki-basis-fremdauswertung-v1',answers:values},null,2)}]);
  downloadBytes(zip,'KI-1-Klasse-Fremdauswertung.zip','application/zip');if(feedback)feedback.textContent='Fremdauswertung heruntergeladen. ZIP separat einreichen.';
 }catch(e){if(feedback)feedback.textContent='ZIP nicht erstellt: '+e.message;else alert(e.message);}finally{button.disabled=false;}
});
