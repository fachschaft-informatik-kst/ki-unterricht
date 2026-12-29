'use strict';
(()=>{
const sections=[...document.querySelectorAll('main > section')];
const links=[...document.querySelectorAll('.nav > a')];
const submenus=new Map();
const key='kst-ki-basis-v1';
document.documentElement.classList.add('has-js');
// #feld-<name> jumps to the student field with that data-answer/-basis-answer/-journal name.
function byHash(id){
  if(!id.startsWith('feld-'))return document.getElementById(id);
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
function show(){
  const id=decodeURIComponent((location.hash||'#basis-start').slice(1));
  const chapter=byHash(id);
  const parent=sections.find(s=>s.id===id||s.contains(chapter));
  const active=parent||sections[0];
  for(const s of sections){
    s.classList.toggle('basis-view-hidden',s!==active);
    if(s.hasAttribute('data-pages')){
      const page=s===active?chapter?.closest('details.kapitel,#basis-bewertung'):null;
      const selected=page?.parentElement===s?page:null;
      s.classList.toggle('has-page',!!selected);
      for(const child of s.children)child.classList.toggle('is-page',child===selected);
      if(selected)selected.open=true;
    }
  }
  for(const a of [...document.querySelectorAll('.nav a')])a.removeAttribute('aria-current');
  const navId=active.dataset.navParent||active.id;
  const current=links.find(a=>a.hash==='#'+navId);
  if(current)current.setAttribute('aria-current','page');
  const chapterId=chapter?.closest('details.kapitel,#basis-bewertung')?.id||active.id;
  const chapterLink=[...document.querySelectorAll('.nav-sub a')].find(a=>a.hash==='#'+chapterId);
  if(chapterLink)chapterLink.setAttribute('aria-current','page');
  // Only expand subchapters for the current double lesson. Keep all lesson
  // links visible so students can always switch lessons.
  for(const [lessonId,menu] of submenus){
    const expanded=lessonId===navId;
    menu.hidden=!expanded;
    const lessonLink=links.find(a=>a.hash==='#'+lessonId);
    if(lessonLink)lessonLink.setAttribute('aria-expanded',String(expanded));
  }
  // IRN (data-collapse-chapters): Beim Navigieren bleibt nur das Ziel-Unterkapitel offen.
  if(document.body.hasAttribute('data-collapse-chapters'))for(const k of document.querySelectorAll('details.kapitel'))if(!k.contains(chapter))k.open=false;
  for(let p=chapter;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
  if(id.startsWith('feld-')&&chapter)requestAnimationFrame(()=>jumpToField(chapter));
  else if(id!==active.id&&chapter)requestAnimationFrame(()=>chapter.scrollIntoView({block:'start'}));
  else window.scrollTo({top:0,left:0});
}
for(const section of sections){
 const chapters=[...section.querySelectorAll('details.kapitel')];
 if(!chapters.length)continue;
 const link=links.find(a=>a.hash==='#'+section.id);
 if(!link)continue;
 const submenu=document.createElement('div');submenu.className='nav-sub';submenu.hidden=true;
 submenu.setAttribute('role','group');submenu.setAttribute('aria-label','Unterkapitel zu '+(link.textContent||section.id).trim());
 if(section.hasAttribute('data-pages')){
   const home=document.createElement('a');home.href='#'+section.id;home.textContent='Fahrplan';submenu.append(home);
   for(const chapter of chapters){const summary=chapter.querySelector(':scope > summary');if(summary){summary.tabIndex=-1;summary.addEventListener('click',e=>e.preventDefault());}}
 }
 for(const chapter of chapters){
   const a=document.createElement('a');a.href='#'+chapter.id;
   a.textContent=chapter.querySelector('.kapitel-titel')?.textContent||chapter.id;
   // IRN (data-collapse-chapters): Unterkapitel in der Navigation nummerieren wie in IRN 4.
   const nr=document.body.hasAttribute('data-collapse-chapters')&&chapter.querySelector(':scope > summary .kapitel-nr');
   if(nr){const n=document.createElement('span');n.textContent=nr.textContent.trim();a.prepend(n);}
   // Verschachtelte Unterkapitel (z. B. 2.1, 2.2) eingerückt als zweite Ebene zeigen.
   if(chapter.parentElement.closest('details.kapitel'))a.classList.add('nav-sub-tief');
   submenu.append(a);
 }
 if(section.id==='basis-daten'&&section.querySelector('#projekt-4')){
   const journal=document.getElementById('basis-journal');
   if(journal){journal.dataset.navParent=section.id;const a=document.createElement('a');a.href='#basis-journal';a.textContent='Journal & Notebook';submenu.append(a);}
   const rubric=document.getElementById('basis-bewertung');
   if(rubric&&(section.contains(rubric)||rubric.dataset.navParent===section.id)){const a=document.createElement('a');a.href='#basis-bewertung';a.textContent=rubric.dataset.navParent?'Bewertungsraster':'Bewertung';submenu.append(a);}
 }
 link.after(submenu);
 submenus.set(section.id,submenu);
 link.setAttribute('aria-expanded','false');
}
window.addEventListener('hashchange',show);
show();
// Project checkboxes and the topic selection travel with the normal JSON/ZIP.
const checks=[...document.querySelectorAll('.roadmap [data-check]')];
for(const field of checks)field.dataset.basisAnswer='project-check-'+field.dataset.check;
const topics=[...document.querySelectorAll('[data-topic]')];
let topicField=null;
if(topics.length){
 topicField=document.createElement('input');topicField.type='hidden';topicField.dataset.basisAnswer='project-topic';
 topics[0].parentElement.before(topicField);
}
const fieldValue=f=>f.type==='checkbox'?(f.checked?'true':''):f.value;
const setField=(f,value)=>{if(f.type==='checkbox')f.checked=value==='true';else f.value=value;};
const fields=[...document.querySelectorAll('[data-basis-answer]')];
let data={};
try{const x=JSON.parse(localStorage.getItem(key)||'{}');if(x&&typeof x==='object'&&!Array.isArray(x))data=x;}catch{}
for(const field of fields){
 const name=field.dataset.basisAnswer;
 if(typeof data[name]==='string')setField(field,data[name]);
 field.addEventListener('input',()=>{
   data[name]=fieldValue(field);
   try{localStorage.setItem(key,JSON.stringify(data));document.getElementById('basis-save-status').textContent='Notizen in diesem Browser gespeichert.';}
   catch{document.getElementById('basis-save-status').textContent='Speichern nicht möglich – bitte Notizen herunterladen.';}
 });
}
function renderProject(){
 const projectChecks=checks.filter(c=>c.dataset.check.startsWith('phase-'));
 const progress=document.getElementById('progress'),progressText=document.getElementById('progress-text');
 if(progress&&progressText){progress.max=projectChecks.length;progress.value=projectChecks.filter(c=>c.checked).length;progressText.textContent=progress.value+' von '+progress.max+' Schritten';}
 for(const list of document.querySelectorAll('.roadmap')){
  let next=false;
  for(const step of list.querySelectorAll('.roadmap-step')){
   const c=step.querySelector('[data-check]');step.classList.toggle('is-done',!!c?.checked);
   step.classList.toggle('is-next',!!c&&!c.checked&&!next);if(c&&!c.checked)next=true;
  }
 }
 for(const topic of topics){const selected=topic.dataset.topic===topicField?.value;topic.classList.toggle('is-chosen',selected);const b=topic.querySelector('[data-choose]');if(b){b.setAttribute('aria-pressed',String(selected));b.textContent=selected?'Vorgemerkt ✓':'Als Thema vormerken';}}
 for(const step of document.querySelectorAll('.journal-step')){const inputs=[...step.querySelectorAll('[data-basis-answer]:not([data-optional])')],label=step.querySelector('.completion');if(label)label.textContent=inputs.filter(f=>f.value.trim()).length+' / '+inputs.length;}
}
for(const topic of topics)topic.querySelector('[data-choose]')?.addEventListener('click',()=>{topicField.value=topicField.value===topic.dataset.topic?'':topic.dataset.topic;topicField.dispatchEvent(new Event('input',{bubbles:true}));});
function filterTopics(){const q=document.getElementById('topic-search')?.value.trim().toLocaleLowerCase('de')||'',kind=document.getElementById('topic-filter')?.value||'all';let count=0;for(const topic of topics){topic.hidden=!(topic.textContent.toLocaleLowerCase('de').includes(q)&&(kind==='all'||kind===topic.dataset.kind));if(!topic.hidden)count++;}const out=document.getElementById('topic-count'),empty=document.getElementById('topic-empty');if(out)out.textContent=count+' von '+topics.length+' Themen';if(empty)empty.hidden=count!==0;}
document.getElementById('topic-search')?.addEventListener('input',filterTopics);
document.getElementById('topic-filter')?.addEventListener('change',filterTopics);
document.addEventListener('input',renderProject);
renderProject();if(topics.length)filterTopics();
document.getElementById('start-studio')?.addEventListener('click',()=>{
 const panel=document.getElementById('studio-panel'),frame=document.getElementById('studio-frame');
 if(!panel||!frame)return;panel.hidden=false;panel.open=true;if(!frame.getAttribute('src'))frame.src='studio/index.html';panel.scrollIntoView({block:'start'});
});
const transferStatus=document.getElementById('basis-answer-transfer-status');
document.getElementById('basis-download').addEventListener('click',()=>{
 // Read every current field (including selects), not just keys seen during this session.
 const answers=Object.fromEntries(fields.map(field=>[field.dataset.basisAnswer,fieldValue(field)]));
 const blob=new Blob([JSON.stringify({schema:key,answers},null,2)],{type:'application/json'});
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='KI-1-Klasse-Antworten.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
 transferStatus.textContent='Antworten heruntergeladen. Die JSON-Datei auf einem anderen Gerät hier wieder hochladen.';
});
document.getElementById('basis-import').addEventListener('change',async event=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 try{
  if(file.size>1024*1024)throw Error('Die Antwortdatei ist zu gross (maximal 1 MB).');
  const raw=JSON.parse(await file.text());
  if(raw?.schema!==key||!raw.answers||typeof raw.answers!=='object'||Array.isArray(raw.answers))
   throw Error('Keine gültige Antwortdatei der 1. Klasse.');
  if(Object.keys(raw.answers).length>500)throw Error('Zu viele Antwortfelder in der Datei.');
  for(const value of Object.values(raw.answers))
   if(typeof value!=='string'||value.length>20000)throw Error('Ungültiger oder zu langer Antworttext.');
  if(!confirm('Aktuelle Antworten durch die ausgewählte Datei ersetzen? Notebooks und Fotodaten bleiben erhalten.'))return;
  for(const field of fields){
   const value=raw.answers[field.dataset.basisAnswer]??'';
   setField(field,field.tagName==='SELECT'&&![...field.options].some(option=>option.value===value)?'':value);
   field.dispatchEvent(new Event('input',{bubbles:true}));
  }
  transferStatus.textContent='Antworten wiederhergestellt – auch die Auswahlaufgaben. Notebooks und Fotos wurden nicht verändert.';
 }catch(error){transferStatus.textContent='Antworten nicht geladen: '+error.message;}
 finally{input.value='';}
});
for(const lab of document.querySelectorAll('[data-basis-neuron]')){
 const sliders=[...lab.querySelectorAll('[data-weight]')],out=lab.querySelector('[data-live-output]');
 function render(){
  const w=Object.fromEntries(sliders.map(s=>[s.dataset.weight,Number(s.value)]));
  for(const s of sliders)lab.querySelector('[data-value="'+s.dataset.weight+'"]').textContent=s.value;
  out.replaceChildren();
  for(const sun of [0,1])for(const friend of [0,1]){
   const sum=sun*w.sun+friend*w.friend+w.bias,answer=sum>=0?1:0;
   const tr=document.createElement('tr');
   for(const value of [sun,friend,Number(sum.toFixed(2)),answer]){
    const td=document.createElement('td');td.textContent=String(value);if(value===answer&&tr.children.length===3)td.dataset.on=String(answer);tr.append(td);
   }
   out.append(tr);
  }
 }
 for(const slider of sliders)slider.addEventListener('input',render);
 render();
}
// Künstliches Neuron (IRN 1): ein gemeinsames Bild für alle interaktiven Neuronen.
// Stufenfunktion: Σ = w₁·x₁ + … ist die gewichtete Summe; ist Σ + b grösser oder gleich 0, ist y = 1, sonst 0.
const NV_NS='http://www.w3.org/2000/svg';
const nvFmt=v=>{const r=Math.round(v*1e6)/1e6;return (Object.is(r,-0)?0:r).toString().replace('-','−');};
const nvPar=v=>v<0?'('+nvFmt(v)+')':nvFmt(v);
const nvTex=v=>{const r=Math.round(v*1e6)/1e6;return v<0?'('+r+')':String(Object.is(r,-0)?0:r);};
const nvNum=s=>{const t=String(s).trim().replace(',','.').replace('−','-');const v=Number(t);return t!==''&&Number.isFinite(v)?v:null;};
const nvList=v=>(v||'').split(',').filter(s=>s.trim()!=='').map(Number);
const nvSum=(x,w,b)=>Math.round((x.reduce((s,xi,i)=>s+xi*w[i],0)+b)*1e9)/1e9;
const nvFire=sum=>sum>=0?1:0;
const nvNumTex=v=>{const r=Math.round(v*1e6)/1e6;return String(Object.is(r,-0)?0:r);};
// Zelle oder Element mit einer Zahl bzw. Formel in LaTeX füllen (Ersatztext ohne KaTeX).
function nvMath(el,src,plain){const s=document.createElement('span');nvSetTex(s,src,plain??src);el.replaceChildren(s);return el;}
const nvMathNum=(el,v)=>nvMath(el,nvNumTex(v),nvFmt(v));
function nvSetTex(el,src,plain){el.dataset.tex=src;el.classList.add('tex');
 if(window.katex){try{window.katex.render(src,el,{throwOnError:false});return;}catch{}}
 el.textContent=plain??src;}
function neuronDiagram({n,labels=[],labelsAbove=false,edit={},onInput,inputStep=0}){
 const W=840,H=n===2?370:405,NX=500,NR=62,IX=95,IR=34;
 const NY=n===2?185:190;
 const ys=n===2?[95,275]:Array.from({length:n},(_,i)=>n===1?NY:75+i*(230/(n-1)));
 const el=(tag,attrs,text)=>{const e=document.createElementNS(NV_NS,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;return e;};
 const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,class:'neuron-viz-svg','aria-hidden':'true'});
 for(const [t,x] of [['Eingaben',IX],['Gewichte',265],['Neuron',NX],['Ausgabe',750]])svg.append(el('text',{x,y:20,class:'nv-head','text-anchor':'middle'},t));
 const x1=IX+IR+4,x2=NX-NR-14;
 const lines=ys.map(y=>{const ty=NY+(y-NY)*0.35;const l=el('line',{x1,y1:y,x2,y2:ty,class:'nv-line'});const head=el('polygon',{class:'nv-head-arrow'});svg.append(l,head);return {l,head,y,ty};});
 ys.forEach(y=>svg.append(el('circle',{cx:IX,cy:y,r:IR,class:'nv-input'})));
 svg.append(el('circle',{cx:NX,cy:NY,r:NR,class:'nv-neuron'}));
 svg.append(el('text',{x:NX,y:NY+NR+70,class:'nv-small','text-anchor':'middle'},'(Grundhaltung)'));
 svg.append(el('line',{x1:NX+NR+6,y1:NY,x2:660,y2:NY,class:'nv-out-line'}));
 svg.append(el('polygon',{points:`660,${NY-10} 676,${NY} 660,${NY+10}`,class:'nv-out-arrow'}));
 const box=el('rect',{x:680,y:NY-38,width:150,height:76,rx:12,class:'nv-box'});
 const ja=el('text',{x:755,y:NY+2,class:'nv-answer','text-anchor':'middle'});
 svg.append(box,ja);
 const note=el('text',{x:IX-50,y:H-10,class:'nv-note','text-anchor':'start'},'Negatives Gewicht: Dieser Faktor spricht dagegen.');svg.append(note);
 const stage=document.createElement('div');stage.className='neuron-viz-stage';stage.append(svg);
 // Text mit LaTeX über dem Bild: Position (x,y) ist die Mitte bzw. bei align 'end' der rechte Rand.
 const texAt=(x,y,cls,parts,align='middle')=>{const t=document.createElement('span');t.className='nv-tex '+cls+(align==='end'?' nv-tex-end':'');
  t.style.left=(x/W*100)+'%';t.style.top=(y/H*100)+'%';
  for(const part of parts){if(typeof part==='string')t.append(part);else{const m=document.createElement('span');nvSetTex(m,part.t,part.p);t.append(m);}}
  stage.append(t);return t;};
 ys.forEach((y,i)=>{const label=labels[i]||'x_'+(i+1);const m=/^([^:]+): (.+)$/.exec(label);
  texAt(IX,labelsAbove?y-IR-16:y+IR+15,labelsAbove?'nv-label nv-label-var':'nv-label',
   m?[{t:m[1],p:m[1]},': '+m[2]]:[{t:label,p:label.replace('_','')}]);});
 texAt(NX,NY-17,'nv-sigma',[{t:'\\Sigma + b',p:'Σ + b'}]);
 const sumText=texAt(NX,NY+20,'nv-sum',[]);
 texAt(NX-6,NY+NR+35,'nv-bias',['Bias ',{t:'b =',p:'b ='}],'end');
 const yt=texAt(755,NY+22,'nv-y',[]);
 texAt(755,NY+61,'nv-small',[{t:'\\Sigma + b \\ge 0 \\rightarrow 1',p:'Σ + b ≥ 0 → 1'},', sonst ',{t:'0',p:'0'}]);
 const place=(node,x,y,cls)=>{node.style.left=(x/W*100)+'%';node.style.top=(y/H*100)+'%';node.className=(node.input?'nv-spin ':'nv-field ')+cls;stage.append(node);};
 const field=(editable,label,kind,i)=>{
  if(!editable){const s=document.createElement('span');s.setAttribute('aria-label',label);return s;}
  const inp=document.createElement('input');inp.type='text';inp.inputMode='decimal';inp.setAttribute('aria-label',label);inp.autocomplete='off';
  // Eingaben: 0 und 1 (bzw. Vielfache von inputStep); Gewichte: Vielfache von 0.5; Bias: jede Zahl, Pfeile in 0.5-Schritten.
  const binary=kind==='x'&&!inputStep,step=kind==='x'?inputStep:0.5;
  const grid=v=>Math.abs(v/step-Math.round(v/step))<1e-9;
  const parse=t=>{const v=nvNum(t);if(v===null)return null;if(binary)return v===0||v===1?v:null;return kind==='b'||grid(v)?v:null;};
  if(binary)inp.inputMode='numeric';
  inp.addEventListener('input',()=>{const v=parse(inp.value);inp.classList.toggle('invalid',v===null);if(v!==null)onInput?.(kind,i,v);});
  inp.addEventListener('blur',()=>{if(parse(inp.value)===null)inp.classList.remove('invalid');});
  // Pfeile: Eingaben auf 1 bzw. 0, sonst zum nächsthöheren bzw. nächsttieferen Vielfachen der Schrittweite.
  const stepTo=dir=>{const v=nvNum(inp.value)??0;const n=binary?(dir>0?1:0):dir>0?(Math.floor(v/step+1e-9)+1)*step:(Math.ceil(v/step-1e-9)-1)*step;
   inp.value=nvFmt(n);inp.classList.remove('invalid');onInput?.(kind,i,n);};
  inp.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();stepTo(e.key==='ArrowUp'?1:-1);}});
  const wrap=document.createElement('span');wrap.input=inp;
  const btns=document.createElement('span');btns.className='nv-spin-btns';
  for(const [dir,txt,lab] of binary?[[1,'▲','auf 1 setzen'],[-1,'▼','auf 0 setzen']]:[[1,'▲','um '+step+' erhöhen'],[-1,'▼','um '+step+' verringern']]){const b=document.createElement('button');b.type='button';b.textContent=txt;b.tabIndex=-1;
   b.setAttribute('aria-label',label+' '+lab);b.addEventListener('click',()=>stepTo(dir));btns.append(b);}
  wrap.append(inp,btns);return wrap;};
 const fx=[],fw=[];
 ys.forEach((y,i)=>{const name=labels[i]||('x'+(i+1));
  const a=field(edit.x,'Eingabe '+name,'x',i);place(a,IX,y,'nv-x'+(edit.x?'':' nv-static'));fx.push(a);
  const m=lines[i];const wy=m.y+(m.ty-m.y)*(250-IX-IR)/(x2-IX-IR)-40;
  const c=field(edit.w,'Gewicht w'+(i+1),'w',i);place(c,250,wy,'nv-w'+(edit.w?'':' nv-static'));fw.push(c);});
 const fb=field(edit.b,'Bias b','b',0);place(fb,NX,NY+NR+34,'nv-b'+(edit.b?'':' nv-static'));
 const show=(n,v)=>{const node=n.input||n;if(node.tagName==='INPUT'){if(document.activeElement!==node){node.value=nvFmt(v);node.classList.remove('invalid');}}else node.textContent=nvFmt(v);};
 function set({x,w,b}){
  x.forEach((v,i)=>show(fx[i],v));w.forEach((v,i)=>show(fw[i],v));show(fb,b);
  const sum=nvSum(x,w,b),y=nvFire(sum);
  lines.forEach(({l,head,y:ly,ty},i)=>{const wi=w[i];const cls=wi>0?'pos':wi<0?'neg':'zero';
   l.setAttribute('class','nv-line '+cls);head.setAttribute('class','nv-head-arrow '+cls);
   const sw=Math.min(3+1.6*Math.abs(wi),12);l.setAttribute('stroke-width',String(sw));
   const dx=x2-x1,dy=ty-ly,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,s=Math.max(9,sw+5);
   head.setAttribute('points',`${x2+ux*12},${ty+uy*12} ${x2-uy*s},${ty+ux*s} ${x2+uy*s},${ty-ux*s}`);});
  nvMath(sumText,'= '+nvNumTex(sum),'= '+nvFmt(sum));ja.textContent=y?'Ja':'Nein';nvMath(yt,'y = '+y,'y = '+y);
  box.setAttribute('class','nv-box '+(y?'on':'off'));ja.setAttribute('class','nv-answer '+(y?'on':'off'));
  note.style.display=w.some(v=>v<0)?'':'none';
  return {sum,y};}
 const scroll=document.createElement('div');scroll.className='neuron-viz-scroll';scroll.append(stage);
 const hint=document.createElement('p');hint.className='neuron-viz-hint';hint.textContent='Bild seitlich verschieben, um Neuron und Ausgabe zu sehen.';
 return {nodes:[hint,scroll],set};
}
const nvButton=(text,cls='compact')=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=text;return b;};
const nvP=(cls,text)=>{const p=document.createElement('p');p.className=cls;if(text)p.textContent=text;return p;};

// Kapitel 1: Eingaben, Gewichte und Bias direkt im Bild ändern.
for(const lab of document.querySelectorAll('[data-basis-neuron-viz]')){
 const start={x:nvList(lab.dataset.x),w:nvList(lab.dataset.w),b:Number(lab.dataset.b||0)};
 let state=structuredClone(start);
 const d=neuronDiagram({n:start.x.length,labels:(lab.dataset.labels||'').split('|'),edit:{x:true,w:true,b:true},inputStep:Number(lab.dataset.inputStep||0),
  onInput:(k,i,v)=>{if(k==='b')state.b=v;else state[k][i]=v;update();}});
 const formula=nvP('neuron-viz-formula');formula.setAttribute('aria-live','polite');
 const reset=nvButton('Zurücksetzen');reset.addEventListener('click',()=>{state=structuredClone(start);update(true);});
 lab.replaceChildren(...d.nodes,formula,reset);
 function update(){const {sum,y}=d.set(state);
  const plain='Σ + b = '+state.x.map((x,i)=>nvPar(x)+'·'+nvPar(state.w[i])).join(' + ')+' + '+nvPar(state.b)+' = '+nvFmt(sum);
  const src='\\Sigma + b = '+state.x.map((x,i)=>nvTex(x)+'\\cdot '+nvTex(state.w[i])).join(' + ')+' + '+nvTex(state.b)+' = '+(Math.round(sum*1e6)/1e6)
   +(y?' \\ge 0':' < 0');
  const math=document.createElement('span');nvSetTex(math,src,plain+(y?' ≥ 0':' < 0'));
  const out=document.createElement('span');nvSetTex(out,String(y));
  formula.replaceChildren(math,'  →  Die Ausgabe ist ',out,y?' (Ja).':' (Nein).');}
 update();
}

// Kapitel 4: Neuron als logisches Gatter mit anklickbarer Wahrheitstabelle.
const NV_ROWS=[[0,0],[0,1],[1,0],[1,1]];
function nvTruthTable(cols){const t=document.createElement('table');t.className='neuron-truth';
 t.innerHTML='<thead><tr>'+cols.map(()=>'<th scope="col"></th>').join('')+'</tr></thead><tbody></tbody>';
 cols.forEach((c,i)=>{const th=t.tHead.rows[0].cells[i];if(typeof c==='string')th.textContent=c;else{nvMath(th,c.t,c.p);if(c.after)th.append(c.after);}});return t;}
const NV_COL={x1:{t:'x_1',p:'x₁'},x2:{t:'x_2',p:'x₂'},sum:{t:'\\Sigma + b',p:'Σ + b'},y:{t:'y',p:'y'},soll:{t:'\\text{soll}',p:'soll'},
 w1:{t:'w_1',p:'w₁'},w2:{t:'w_2',p:'w₂'},b:{t:'b',p:'b'}};
function nvSelectable(tr,select){tr.tabIndex=0;tr.addEventListener('click',select);
 tr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}});}
for(const lab of document.querySelectorAll('[data-basis-gate]')){
 const gate=lab.dataset.gate||'Gatter',soll=nvList(lab.dataset.soll),editable=lab.dataset.edit==='true';
 const start={w:nvList(lab.dataset.w),b:Number(lab.dataset.b||0)};
 let state={x:[...NV_ROWS[0]],w:[...start.w],b:start.b},selected=0;
 const d=neuronDiagram({n:2,labelsAbove:true,labels:['x_1','x_2'],edit:{w:editable,b:editable},
  onInput:(k,i,v)=>{if(k==='b')state.b=v;else state.w[i]=v;update();}});
 const hint=nvP('neuron-truth-hint','👆 Klicken Sie auf eine Zeile der Wahrheitstabelle: Ihre Eingaben ');
 for(const [k,after] of [['x_1',' und '],['x_2',' werden ins Neuron übernommen.']]){const m=document.createElement('span');nvSetTex(m,k,k.replace('_',''));hint.append(m,after);}
 const table=nvTruthTable([NV_COL.x1,NV_COL.x2,NV_COL.sum,NV_COL.y,{...NV_COL.soll,after:' ('+gate+')'},'']);const body=table.tBodies[0];
 const rows=NV_ROWS.map((r,j)=>{const tr=document.createElement('tr');tr.innerHTML='<td></td><td></td><td></td><td></td><td></td><td></td>';
  nvMathNum(tr.cells[0],r[0]);nvMathNum(tr.cells[1],r[1]);nvMathNum(tr.cells[4],soll[j]);
  tr.setAttribute('aria-label','Eingaben x₁ = '+r[0]+', x₂ = '+r[1]+' ins Neuron übernehmen');
  nvSelectable(tr,()=>{selected=j;state.x=[...r];update();});body.append(tr);return tr;});
 const wrap=document.createElement('div');wrap.className='neuron-truth-wrap';wrap.append(table);
 const status=nvP('neuron-truth-status');status.setAttribute('aria-live','polite');
 const parts=[...d.nodes,hint,wrap,status];
 if(editable){const reset=nvButton('Zurücksetzen');reset.addEventListener('click',()=>{state={x:[...NV_ROWS[0]],w:[...start.w],b:start.b};selected=0;update();});parts.push(reset);}
 lab.replaceChildren(...parts);
 function update(){d.set(state);let ok=0;
  rows.forEach((tr,j)=>{const sum=nvSum(NV_ROWS[j],state.w,state.b),y=nvFire(sum),good=y===soll[j];ok+=good;
   nvMathNum(tr.cells[2],sum);nvMathNum(tr.cells[3],y);tr.cells[3].className=good?'ok':'bad';
   tr.cells[5].textContent=good?'✓':'✗';tr.cells[5].className=good?'ok':'bad';
   tr.classList.toggle('selected',j===selected);tr.setAttribute('aria-current',j===selected?'true':'false');});
  status.className='neuron-truth-status '+(ok===4?'ok':'');
  status.textContent=ok===4?'✓ Alle vier Zeilen stimmen: Dieses Neuron realisiert '+gate+'.':'Noch nicht: '+ok+' von 4 Zeilen stimmen mit dem Soll-Wert überein.';}
 update();
}

// Kapitel 5: Lernendes Neuron mit Lernschritt und Epoche.
for(const lab of document.querySelectorAll('[data-basis-learn]')){
 const points=(lab.dataset.points||'').split(';').map(p=>p.split(',').map(Number)).filter(p=>p.length===3);
 const start={w:nvList(lab.dataset.w),b:Number(lab.dataset.b||0),rate:Number(lab.dataset.rate||0.5)};
 let st;const fresh=()=>({w:[...start.w],b:start.b,rate:start.rate,next:0,shown:0,epoch:1,corr:0,history:[],done:false});st=fresh();
 const d=neuronDiagram({n:2,labelsAbove:true,labels:['x_1','x_2'],edit:{w:true,b:true},
  onInput:(k,i,v)=>{if(k==='b')st.b=v;else st.w[i]=v;st.done=false;update();}});
 const controls=document.createElement('div');controls.className='neuron-learn-controls';
 const stepBtn=nvButton('Ein Lernschritt'),epochBtn=nvButton('Eine Epoche'),resetBtn=nvButton('Zurücksetzen');
 const rateLabel=document.createElement('label');rateLabel.className='neuron-learn-rate';rateLabel.textContent='Lernrate α = ';
 const rate=document.createElement('input');rate.type='text';rate.inputMode='decimal';rate.value=nvFmt(start.rate);rateLabel.append(rate);
 rate.addEventListener('input',()=>{const v=nvNum(rate.value);rate.classList.toggle('invalid',v===null||v<=0);if(v!==null&&v>0)st.rate=v;});
 controls.append(stepBtn,epochBtn,resetBtn,rateLabel);
 const where=nvP('neuron-learn-where');
 const hint=nvP('neuron-truth-hint','👆 Klicken Sie auf eine Zeile, um den Trainingspunkt im Neuron anzuzeigen. Der Pfeil ➜ zeigt, mit welchem Punkt der nächste Lernschritt rechnet.');
 const table=nvTruthTable(['',NV_COL.x1,NV_COL.x2,NV_COL.sum,NV_COL.y,NV_COL.soll,'']);const body=table.tBodies[0];
 const rows=points.map((p,j)=>{const tr=document.createElement('tr');tr.innerHTML='<td class="arrow"></td><td></td><td></td><td></td><td></td><td></td><td></td>';
  nvMathNum(tr.cells[1],p[0]);nvMathNum(tr.cells[2],p[1]);nvMathNum(tr.cells[5],p[2]);
  tr.setAttribute('aria-label','Trainingspunkt ('+p[0]+', '+p[1]+') im Neuron anzeigen');
  nvSelectable(tr,()=>{st.shown=j;update();});body.append(tr);return tr;});
 const wrap=document.createElement('div');wrap.className='neuron-truth-wrap';wrap.append(table);
 const log=document.createElement('div');log.className='neuron-learn-log';log.setAttribute('aria-live','polite');
 log.append(nvP('','Noch kein Lernschritt. Klicken Sie auf «Ein Lernschritt».'));
 const histWrap=document.createElement('div');histWrap.className='neuron-truth-wrap';
 const hist=nvTruthTable(['Epoche','Korrekturen',NV_COL.w1,NV_COL.w2,NV_COL.b]);hist.hidden=true;histWrap.append(hist);
 lab.replaceChildren(...d.nodes,controls,where,hint,wrap,log,histWrap);
 function texLine(src,plain){const p=document.createElement('p');const s=document.createElement('span');nvSetTex(s,src,plain);p.append(s);return p;}
 function step(){if(!points.length)return;
  const j=st.next,[a,b2,soll]=points[j],x=[a,b2],sum=nvSum(x,st.w,st.b),y=nvFire(sum),e=soll-y,old={w:[...st.w],b:st.b},r=st.rate;
  const head=nvP('neuron-learn-head');head.append('Epoche '+st.epoch+', Lernschritt '+(j+1)+': Trainingspunkt ');
  const pt=document.createElement('span');nvSetTex(pt,`(${a}, ${b2}),\\ \\text{soll} = ${soll}`,`(${a}, ${b2}), soll = ${soll}`);head.append(pt);
  const lines=[head,texLine(`\\Sigma + b = ${nvTex(old.w[0])}\\cdot ${a} + ${nvTex(old.w[1])}\\cdot ${b2} + ${nvTex(old.b)} = ${Math.round(sum*1e6)/1e6} \\;\\Rightarrow\\; y = ${y}`,
   `Σ + b = ${nvPar(old.w[0])}·${a} + ${nvPar(old.w[1])}·${b2} + ${nvPar(old.b)} = ${nvFmt(sum)} → y = ${y}`),
   texLine(`e = \\text{soll} - y = ${soll} - ${y} = ${e}`,`e = soll − y = ${soll} − ${y} = ${nvFmt(e)}`)];
  if(e===0)lines.push(nvP('neuron-learn-ok','Die Antwort stimmt: Gewichte und Bias bleiben gleich.'));
  else{st.corr++;
   st.w=st.w.map((w,i)=>Math.round((w+r*e*x[i])*1e9)/1e9);st.b=Math.round((st.b+r*e)*1e9)/1e9;
   x.forEach((xi,i)=>lines.push(texLine(`w_${i+1} = ${nvTex(old.w[i])} + ${r}\\cdot ${nvTex(e)}\\cdot ${xi} = ${Math.round(st.w[i]*1e6)/1e6}`,
    `w${'₁₂'[i]} = ${nvPar(old.w[i])} + ${nvFmt(r)}·${nvPar(e)}·${xi} = ${nvFmt(st.w[i])}`)));
   lines.push(texLine(`b = ${nvTex(old.b)} + ${r}\\cdot ${nvTex(e)} = ${Math.round(st.b*1e6)/1e6}`,`b = ${nvPar(old.b)} + ${nvFmt(r)}·${nvPar(e)} = ${nvFmt(st.b)}`));}
  st.shown=j;st.next=(j+1)%points.length;
  if(st.next===0){st.history.push({epoch:st.epoch,corr:st.corr,w:[...st.w],b:st.b});
   const sum2=nvP(st.corr===0?'neuron-learn-ok':'neuron-learn-head');
   sum2.textContent=st.corr===0?'Epoche '+st.epoch+' ohne Korrektur: Alle Trainingspunkte stimmen, das Training ist abgeschlossen.':'Epoche '+st.epoch+' beendet: '+st.corr+(st.corr===1?' Korrektur.':' Korrekturen.');
   lines.push(sum2);st.done=st.corr===0;st.epoch++;st.corr=0;}
  log.replaceChildren(...lines);}
 stepBtn.addEventListener('click',()=>{step();update();});
 epochBtn.addEventListener('click',()=>{do step();while(st.next!==0);update();});
 resetBtn.addEventListener('click',()=>{st=fresh();rate.value=nvFmt(st.rate);rate.classList.remove('invalid');
  log.replaceChildren(nvP('','Noch kein Lernschritt. Klicken Sie auf «Ein Lernschritt».'));update();});
 function update(){
  const p=points[st.shown]||[0,0,0];d.set({x:[p[0],p[1]],w:st.w,b:st.b});
  rows.forEach((tr,j)=>{const q=points[j],sum=nvSum([q[0],q[1]],st.w,st.b),y=nvFire(sum),good=y===q[2];
   tr.cells[0].textContent=j===st.next?'➜':'';nvMathNum(tr.cells[3],sum);nvMathNum(tr.cells[4],y);tr.cells[4].className=good?'ok':'bad';
   tr.cells[6].textContent=good?'✓':'✗';tr.cells[6].className=good?'ok':'bad';
   tr.classList.toggle('selected',j===st.shown);tr.setAttribute('aria-current',j===st.shown?'true':'false');});
  where.textContent=st.done?'Training abgeschlossen. Mit «Zurücksetzen» beginnt es von vorne.':'Als Nächstes: Epoche '+st.epoch+', Lernschritt '+(st.next+1)+' von '+points.length+'.';
  hist.hidden=!st.history.length;
  hist.tBodies[0].replaceChildren(...st.history.map(h=>{const tr=document.createElement('tr');
   tr.innerHTML=`<td>${h.epoch}</td><td>${h.corr}</td><td></td><td></td><td></td>`;nvMathNum(tr.cells[2],h.w[0]);nvMathNum(tr.cells[3],h.w[1]);nvMathNum(tr.cells[4],h.b);return tr;}));}
 update();
}

// Formeln in LaTeX (.tex, .tex-block) mit KaTeX setzen; KaTeX wird nur bei Bedarf geladen.
function renderTex(){for(const el of document.querySelectorAll('.tex')){const src=el.dataset.tex??el.textContent;el.dataset.tex=src;
 try{window.katex.render(src,el,{throwOnError:false,displayMode:el.classList.contains('tex-block')});}catch{}}}
if(document.querySelector('.tex,[data-basis-learn]')&&!window.katex){
 const css=document.createElement('link');css.rel='stylesheet';css.href='katex/katex.min.css';document.head.append(css);
 const js=document.createElement('script');js.src='katex/katex.min.js';js.addEventListener('load',renderTex);document.head.append(js);
}
// Lokale und bewusst vereinfachte Wortvorhersage (kein Chatbot und kein ML-Modell).
// Feste Beispielwerte illustrieren den Einfluss des Kontexts auf Wortvorschläge.
for(const lab of document.querySelectorAll('[data-basis-language]')){
 const context=lab.querySelector('[data-language-context]'),
  prompt=lab.querySelector('[data-language-prompt]'),
  options=lab.querySelector('[data-language-options]'),
  result=lab.querySelector('[data-language-result]');
 const examples={
  garten:{text:'Im Garten jagt der Hund den …',words:[['Ball',50],['Schmetterling',35],['Fussball',15]]},
  sport:{text:'Auf dem Fussballplatz jagt der Hund den …',words:[['Fussball',75],['Ball',20],['Schmetterling',5]]},
  maerchen:{text:'Im Märchen wohnt der König im …',words:[['Schloss',80],['Haus',15],['Zelt',5]]}
 };
 const redraw=()=>{
  const example=examples[context.value];if(!example)return;
  prompt.textContent=example.text;
  result.textContent='Wähle eine der möglichen Fortsetzungen. Eine hohe Beispiel-Wahrscheinlichkeit beweist keine Wahrheit.';
  options.replaceChildren();
  for(const [word,weight] of example.words){
   const button=document.createElement('button');
   button.type='button';button.className='basis-language-option';
   button.setAttribute('aria-label',word+', Beispiel-Wahrscheinlichkeit '+weight+' Prozent');
   const wordLabel=document.createElement('span');wordLabel.textContent=word;
   const percentage=document.createElement('strong');percentage.textContent=weight+' %';
   const bar=document.createElement('span');bar.className='basis-language-bar';
   const fill=document.createElement('span');fill.style.width=weight+'%';
   bar.append(fill);button.append(wordLabel,percentage,bar);
   button.addEventListener('click',()=>{
    result.textContent=example.text.replace('…',word+'.')+' Das ist nur eine mögliche Fortsetzung.';
   });
   options.append(button);
  }
 };
 context.addEventListener('change',redraw);
 redraw();
}

// Zwei-Schicht-XOR ist als logisches Modell vollständig lokal ausführbar.
for(const lab of document.querySelectorAll('[data-basis-network]')){
 const a=lab.querySelector('[data-network-input="a"]'),b=lab.querySelector('[data-network-input="b"]');
 const rows=lab.querySelector('[data-network-rows]'),result=lab.querySelector('[data-network-result]');
 const calc=(x,y)=>{const or=Number(Boolean(x||y)),nand=Number(!(x&&y));return [or,nand,Number(Boolean(or&&nand))]};
 const render=()=>{
  const x=Number(a.checked),y=Number(b.checked);
  lab.querySelector('[data-network-value="a"]').textContent=x;
  lab.querySelector('[data-network-value="b"]').textContent=y;
  rows.replaceChildren();
  for(const i of [0,1])for(const j of [0,1]){
   const tr=document.createElement('tr'),vals=[i,j,...calc(i,j)];
   if(i===x&&j===y)tr.dataset.selected='true';
   for(const v of vals){const td=document.createElement('td');td.textContent=String(v);tr.append(td);}
   rows.append(tr);
  }
  const [or,nand,xor]=calc(x,y);
  result.textContent='OR = '+or+', NAND = '+nand+' → XOR = '+xor+' (genau eine Eingabe aktiv).';
 };
 a.addEventListener('change',render);b.addEventListener('change',render);render();
}
// Die drei Lernarten aus der 4. Klasse behalten ihr Memory als selbstständige Sicherung.
const memory=document.querySelector('#memory-board');
const cardsData=document.querySelector('#memory-pairs');
if(memory&&cardsData){
 const pairs=JSON.parse(cardsData.textContent),status=document.querySelector('#memory-status');
 let first=null,matched=new Set();
 const deck=pairs.flatMap(([left,right],i)=>[{value:left,pair:i},{value:right,pair:i}]);
 const buttons=[];
 const hideUnmatched=()=>{buttons.forEach((button,index)=>{if(!matched.has(index)&&index!==first){button.textContent='?';button.setAttribute('aria-label','Verdeckte Memory-Karte');}});};
 const shuffle=()=>{
  matched=new Set();first=null;buttons.length=0;memory.replaceChildren();
  const cards=[...deck].sort(()=>Math.random()-.5);
  const grid=document.createElement('div');grid.className='basis-memory-grid';
  cards.forEach(({value,pair},index)=>{
    const button=document.createElement('button');button.type='button';button.textContent='?';button.dataset.matched='false';
    button.setAttribute('aria-label','Verdeckte Memory-Karte');
    button.addEventListener('click',()=>{
      if(matched.has(index)||button===buttons[first])return;
      button.textContent=value;button.setAttribute('aria-label',value);
      if(first===null){first=index;status.textContent='Welche passende Karte gehört dazu?';return;}
      const start=first;first=null;
      if(cards[start].pair===pair){
        matched.add(start);matched.add(index);
        buttons[start].dataset.matched='true';button.dataset.matched='true';
        status.textContent=matched.size===cards.length?'Alle drei Lernarten richtig zugeordnet!':'Richtig – das Paar gehört zusammen.';
      }else{
        status.textContent='Noch kein Paar: überlegen und erneut versuchen.';
        setTimeout(()=>{if(!matched.has(start)&&!matched.has(index)){buttons[start].textContent='?';button.textContent='?';}},800);
      }
    });
    buttons.push(button);grid.append(button);
  });
  memory.append(grid);status.textContent='Drehen Sie zwei Karten um.';
 };
 document.querySelector('#memory-reset')?.addEventListener('click',shuffle);
 shuffle();
}
// Keep the desktop navigation collapsible like the fourth-year course.
// Persist this independently so both courses can use different preferences.
{
 const sidebar=document.querySelector('.sidebar'),navKey='kst-ki-basis-nav-collapsed';
 const toggle=document.createElement('button');
 let collapsed=false;
 try{collapsed=localStorage.getItem(navKey)==='1';}catch{}
 toggle.type='button';toggle.className='nav-toggle';
 const media=matchMedia('(min-width:721px)');
 const apply=()=>{
   document.body.classList.toggle('nav-collapsed',collapsed);
   sidebar.inert=collapsed&&media.matches;
   toggle.setAttribute('aria-expanded',String(!collapsed));
   toggle.setAttribute('aria-label',collapsed?'Navigation einblenden':'Navigation einklappen');
   toggle.title=toggle.getAttribute('aria-label');
   toggle.textContent=collapsed?'›':'‹';
 };
 toggle.addEventListener('click',()=>{collapsed=!collapsed;try{localStorage.setItem(navKey,collapsed?'1':'0');}catch{}apply();});
 media.addEventListener('change',apply);
 document.body.append(toggle);apply();
}
document.getElementById('print-page')?.addEventListener('click',()=>window.print());
})();
