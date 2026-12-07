/** A4-Arbeitsblätter für Lernende; Aufgabenquellen liegen kurslokal in lehrperson/arbeitsblaetter.json.
 * Die Unterrichtsplanung bestimmt DL-Reihenfolge und Titel, nicht die Darstellung des Arbeitsblatts.
 * BOK und Vorlagen: HTML je Doppellektion. IRN: weiterhin Word.
 */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
function esc(value){return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function renderTable(table){
  if(!table)return "";
  if(!Array.isArray(table.head)||!table.head.length||!table.rows?.length||table.rows.some(row=>row.length!==table.head.length))
    throw Error("Ungültige Arbeitstabelle");
  return '<table><thead><tr>'+table.head.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+
    '</tr></thead><tbody>'+table.rows.map(row=>'<tr>'+row.map(x=>'<td'+(x===""?' class="blank"':'')+'>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
}
// Only translate wording in the worksheet copy; course artwork and layout remain unchanged.
function germanGraphic(svg){
  const words=text=>text.replace(/\bBias-Werte\b/g,"Werte für b").replace(/\bBias\b/g,"b")
    .replace(/\bLabels\b/g,"Klassen").replace(/\bLabel\b/g,"Klasse")
    .replace(/\bMobileNet\b/g,"Merkmalsnetz")
    .replace(/\bXOR\b/g,"genau eines").replace(/\bNAND\b/g,"NICHT-UND")
    .replace(/\bAND\b/g,"UND").replace(/\bOR\b/g,"ODER")
    .replace(/\bOpacity\b/g,"Undurchsichtig").replace(/\bScale\b/g,"Reichweite")
    .replace(/\bDamage\b/g,"Schaden").replace(/\bWMD\b/g,"Alle drei")
    .replace(/\bJob\b/g,"Arbeit");
  return svg.replace(/(<(?:text|title|desc)\b[^>]*>)([\s\S]*?)(<\/(?:text|title|desc)>)/g,(_,start,text,end)=>start+words(text)+end);
}
function renderContext(context,readGraphic){
  if(!context||!context.title||!context.text)throw Error("Fachlicher Kontext fehlt");
  const formulas=context.formulas?.length?'<div class="formulas">'+context.formulas.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div>':"";
  const flow=context.flow?.length?'<div class="flow">'+context.flow.map((x,i)=>(i?'<span class="arrow" aria-hidden="true">→</span>':'')+'<span class="step">'+esc(x)+'</span>').join("")+'</div>':"";
  let figure="";
  if(context.figure){
    const {file,caption}=context.figure;
    if(!/^[a-z0-9_]+\.svg$/.test(file)||!caption)throw Error("Ungültige Kursgrafik: "+file);
    const svg=germanGraphic(readGraphic(file).trim());
    if(!svg.startsWith("<svg")||/<(?:script|foreignObject)\b/i.test(svg))throw Error("Ungültige SVG-Grafik: "+file);
    figure='<figure><img src="data:image/svg+xml;charset=utf-8,'+esc(encodeURIComponent(svg))+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+'</figcaption></figure>';
  }
  return '<aside class="context"><h3>'+esc(context.title)+'</h3><p>'+esc(context.text)+'</p>'+
    (context.explanation?'<p class="explanation">'+esc(context.explanation)+'</p>':"")+formulas+flow+figure+'</aside>';
}
function renderTask(task,i,readGraphic){
  if(!task.title||!task.prompt||!Number.isInteger(task.lines??0)||(task.lines??0)<0||(task.lines??0)>8)
    throw Error("Ungültiger Auftrag: "+task.title);
  const checks=task.checks?.length?'<ul class="checks">'+task.checks.map(x=>'<li><span class="checkbox" aria-hidden="true"></span>'+esc(x)+'</li>').join("")+'</ul>':"";
  const lines=task.lines?'<div class="answer" aria-label="Platz für handschriftliche Antworten">'+Array.from({length:task.lines},()=>'<div class="line"></div>').join("")+'</div>':"";
  return '<section class="exercise"><h2><span class="number">'+(i+1)+'.</span> '+esc(task.title)+'</h2>'+renderContext(task.context,readGraphic)+'<p class="task"><strong>Auftrag:</strong> '+esc(task.prompt)+'</p>'+renderTable(task.table)+checks+lines+'</section>';
}
const CSS="*{box-sizing:border-box}\n:root{--accent:#076959;--ink:#182b31;--muted:#55656a;--line:#cbd5d4;--soft:#edf5f1}\nhtml{background:#f5f4ee;color:var(--ink)}\nbody{margin:0;font:11pt/1.4 Calibri,Arial,Helvetica,sans-serif}\nmain{width:210mm;max-width:100%;margin:12px auto 24px;padding:14mm 16mm;background:#fff;box-shadow:0 2px 14px #0001}\nheader{margin-bottom:5mm;border-bottom:1pt solid var(--accent);padding-bottom:3mm}\n.meta{display:flex;justify-content:space-between;gap:3mm;border-bottom:.6pt solid var(--line);padding-bottom:2mm;font-size:9pt;color:var(--muted);font-weight:600}\nh1{color:var(--accent);font-size:21pt;line-height:1.16;letter-spacing:-.2pt;margin:4mm 0}\n.identity{display:grid;grid-template-columns:2fr 1fr;gap:9mm;font-size:10pt;margin-bottom:3mm}\n.identity>div{display:flex;align-items:baseline;gap:2mm}\n.identity span{border-bottom:.65pt solid #777;flex:1;height:4mm}\n.hint{font-size:9.5pt;line-height:1.35;color:var(--muted);margin:0}\n.exercise{margin:0 0 5mm;padding:3mm 4mm;border:.6pt solid var(--line);border-radius:2mm;break-inside:avoid;page-break-inside:avoid}\nh2{color:var(--accent);font-size:13pt;line-height:1.25;margin:0 0 2mm;break-after:avoid;page-break-after:avoid}\n.number{font-weight:700}\n.exercise p{margin:0 0 2mm;orphans:3;widows:3;overflow-wrap:break-word}\n.context{border-left:2pt solid var(--accent);background:var(--soft);padding:2mm 3mm;margin:0 0 3mm;break-inside:avoid;font-size:10pt}\n.context h3{font-size:10pt;color:var(--accent);margin:0 0 1mm;font-weight:700}\n.context p:last-child{margin-bottom:0}\n.formulas{margin:1.5mm 0 0;padding:1.5mm 2mm;background:#fff;border:.5pt solid var(--line);font-size:10.5pt;font-weight:700;line-height:1.5;overflow-wrap:anywhere}\n.flow{display:flex;align-items:center;gap:1.5mm;margin:2mm 0 0;font-size:9.5pt}\n.step{flex:1;text-align:center;border:.65pt solid var(--line);background:#fff;border-radius:1mm;padding:1.5mm;overflow-wrap:anywhere}\n.arrow{color:var(--accent);font-weight:bold}\nfigure{margin:2mm 0 0;text-align:center;break-inside:avoid}\nfigure img{display:block;width:100%;height:auto;max-height:68mm;object-fit:contain;margin:0 auto}\nfigcaption{font-size:8.5pt;color:var(--muted);line-height:1.25;margin-top:1mm;text-align:left}\ntable{width:100%;border-collapse:collapse;table-layout:fixed;margin:2mm 0 2mm;font-size:10pt}\nth,td{border:.65pt solid #849492;text-align:left;vertical-align:top;padding:1.7mm 2mm;overflow-wrap:break-word}\nth{font-weight:700;background:var(--soft);color:var(--ink)}td{height:8mm}td.blank{height:11mm}\nthead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}\n.answer{margin:1mm 0 0;break-inside:avoid}\n.line{height:7mm;border-bottom:.5pt solid #9ca8a7}\n.checks{list-style:none;margin:2mm 0 1mm;padding:0;font-size:10pt}\n.checks li{display:flex;gap:2mm;margin:1.5mm 0;break-inside:avoid}\n.checkbox{flex:0 0 3mm;width:3mm;height:3mm;border:.65pt solid #444;margin-top:.6mm}\n@page{size:A4;margin:14mm 15mm}\n@media print{html,body{background:#fff;color:#111}main{width:auto;max-width:none;padding:0;margin:0;box-shadow:none}.exercise{break-inside:avoid;page-break-inside:avoid;border-radius:0}.context{background:#fff}.formulas,.step{background:#fff}h1,h2,h3{break-after:avoid}table{break-inside:avoid}figure img{max-height:68mm}th{background:#fff}}\n@media screen and (max-width:650px){main{padding:8mm 5mm;margin:0 auto}.meta{flex-wrap:wrap}.identity{gap:4mm}h1{font-size:17pt}table{font-size:9pt}th,td{padding:1mm}.exercise{padding:2mm}.flow{flex-wrap:wrap}}";

/** Dedicated three-part layout for the neuron-to-XOR worksheet. */
function xorFigure(figure,readGraphic){
  if(!figure)return "";
  const {file,caption}=figure;
  if(!/^[a-z0-9_]+\.svg$/.test(file)||!caption)throw Error("Ungültige Kursgrafik: "+file);
  const svg=readGraphic(file).trim();
  if(!svg.startsWith("<svg")||/<(?:script|foreignObject)\b/i.test(svg))throw Error("Ungültige SVG-Grafik: "+file);
  return '<figure><img src="data:image/svg+xml;charset=utf-8,'+esc(encodeURIComponent(svg))+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+'</figcaption></figure>';
}
function xorExercise(task,i,readGraphic){
  if(!task.title||!task.prompt||!task.context?.title||!task.context?.text||!Number.isInteger(task.lines??0)||(task.lines??0)<0||(task.lines??0)>8)throw Error("Ungültiger XOR-Auftrag");
  const c=task.context, split=i===1||i===3;
  const figure=xorFigure(c.figure,readGraphic);
  const formulas=c.formulas?.length?'<div class="formulas">'+c.formulas.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div>':"";
  const lines=task.lines?'<div class="answer" aria-label="Platz für handschriftliche Antworten">'+Array.from({length:task.lines},()=>'<div class="line"></div>').join("")+'</div>':"";
  const answer=renderTable(task.table)+'<p class="task">'+esc(task.prompt)+'</p>'+lines;
  return '<section class="exercise"><h2><span class="number">'+(i+1)+'</span> '+esc(task.title)+'</h2>'+
    '<aside class="context"><p>'+esc(c.text)+'</p>'+
    (c.explanation?'<p class="explanation">'+esc(c.explanation)+'</p>':"")+(!split?figure:"")+formulas+'</aside>'+
    (split?'<div class="xor-split"><div>'+answer+'</div>'+figure+'</div>':answer)+'</section>';
}
const XOR_CSS="\n@page{size:A4;margin:12mm 14mm}\nmain.xor-sheet{--accent:#176c63;--soft:#edf5f1;padding:12mm 14mm;font:10pt/1.28 Calibri,Arial,Helvetica,sans-serif}\n.xor-sheet header{margin-bottom:3mm;padding-bottom:1mm;border:0}\n.xor-sheet h1{font-size:23pt;color:var(--ink);margin:3mm 0}\n.xor-sheet .meta{border-bottom:1.4pt solid var(--accent);color:var(--accent);font-size:9pt;text-transform:uppercase}\n.xor-sheet .identity{margin:1mm 0 2mm}\n.xor-sheet .exercise{border:0;border-radius:0;padding:0;margin:0 0 2.5mm}\n.xor-sheet h2{display:flex;align-items:center;gap:3mm;color:var(--ink);font-size:13.5pt;margin-bottom:1.5mm}\n.xor-sheet .number{display:inline-flex;align-items:center;justify-content:center;background:var(--accent);color:#fff;width:7mm;height:7mm;border-radius:1.5mm;font-size:11pt;flex:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}\n.xor-sheet .context{background:none;border:0;padding:0;margin:0 0 1.5mm;font-size:inherit}\n.xor-sheet .context p{margin:0 0 1.4mm}\n.xor-sheet .formulas{background:var(--soft);color:var(--ink);border:0;border-radius:1.5mm;padding:2mm 3mm;font-size:10pt;line-height:1.35;margin:1mm 0 0;print-color-adjust:exact;-webkit-print-color-adjust:exact}\n.xor-sheet .xor-split{display:grid;grid-template-columns:1.12fr 1fr;gap:5mm;align-items:start}\n.xor-sheet figure{margin:1mm 0}\n.xor-sheet figure img{max-height:42mm;max-width:100%;width:100%;object-fit:contain}\n.xor-sheet .xor-split figure img{max-height:58mm}\n.xor-sheet figcaption{display:none}\n.xor-sheet table{font-size:10pt;margin:1mm 0 1.5mm}\n.xor-sheet th,.xor-sheet td{padding:1.3mm 1.5mm;text-align:center;vertical-align:middle;height:6mm}\n.xor-sheet td.blank{height:8mm}\n.xor-sheet .task{font-weight:600;margin:1mm 0}\n.xor-sheet .line{height:5mm}\n.xor-sheet .answer{margin:0}\n.xor-sheet .xor-page+ .xor-page{margin-top:9mm;border-top:1px solid var(--line);padding-top:5mm}\n.xor-sheet .xor-page footer{border-top:.6pt solid var(--line);font-size:8.5pt;color:var(--muted);display:flex;justify-content:space-between;padding-top:1.5mm;margin-top:3mm}\n@media print{main.xor-sheet{padding:0;margin:0;width:auto}.xor-sheet .xor-page+ .xor-page{break-before:page;page-break-before:always;margin:0;border:0;padding:0}.xor-sheet th{background:var(--soft);print-color-adjust:exact;-webkit-print-color-adjust:exact}}\n@media screen and (max-width:650px){main.xor-sheet{padding:5mm}.xor-sheet .xor-split{grid-template-columns:1fr;gap:2mm}.xor-sheet .xor-split figure img{max-height:70mm}}\n";
function xorDocumentHtml(lesson,number,grade,tasks,readGraphic){
  if(tasks.length!==7)throw Error("Das Neuron-XOR-Arbeitsblatt benötigt sieben Aufgaben");
  const meta='<div class="meta"><span>Informatik · Neuronale Netze</span><span>'+grade+'. Klasse · DL '+number+'</span></div>';
  const footer=i=>'<footer><span>Informatik · Arbeitsblatt</span><span>Teil '+i+'</span></footer>';
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(lesson.title)+' – Vom Neuron zur Trennlinie</title><style>'+CSS+XOR_CSS+'</style></head><body><main class="xor-sheet"><div class="xor-page"><header>'+meta+'<h1>Vom Neuron zur Trennlinie</h1><div class="identity"><div>Name: <span></span></div><div>Datum: <span></span></div></div></header>'+tasks.slice(0,3).map((t,i)=>xorExercise(t,i,readGraphic)).join("\n")+footer(1)+'</div><div class="xor-page"><header>'+meta+'<h1>XOR – eine neue Herausforderung</h1><p class="hint">Vom einzelnen Neuron zum neuronalen Netz</p></header>'+tasks.slice(3,5).map((t,i)=>xorExercise(t,i+3,readGraphic)).join("\n")+footer(2)+'</div><div class="xor-page"><header>'+meta+'<h1>Vom einzelnen Neuron zum Netz</h1><p class="hint">Grenzen erkennen und Teilentscheidungen verbinden</p></header>'+tasks.slice(5).map((t,i)=>xorExercise(t,i+5,readGraphic)).join("\n")+footer(3)+'</div></main></body></html>\n';
}

function documentHtml(lesson,number,grade,tasks,readGraphic){
  if(lesson.id==="04"&&tasks?.[0]?.title==="Ein Neuron entscheidet")return xorDocumentHtml(lesson,number,grade,tasks,readGraphic);
  if(!Array.isArray(tasks)||!tasks.length)throw Error("Arbeitsblatt fehlt: "+lesson.id);
  const title="DL "+String(number).padStart(2,"0")+" · "+lesson.title;
  const accent=grade===1?":root{--accent:#3653a3;--soft:#edf1fb}":"";
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+'</title><style>'+CSS+accent+'</style></head><body><main>'+
    '<header><div class="meta"><span>Informatik · Künstliche Intelligenz · '+grade+'. Klasse</span><span>Arbeitsblatt '+String(number).padStart(2,"0")+'</span></div>'+
    '<h1>'+esc(lesson.title)+'</h1><div class="identity"><div>Name: <span></span></div><div>Datum: <span></span></div></div>'+
    '<p class="hint">Lesen Sie die fachlichen Erklärungen und bearbeiten Sie die nummerierten Aufträge. Nutzen Sie die Kursseite für Grafiken und Versuche. Notieren Sie eigene Rechnungen und Beobachtungen; verbindliche Projektergebnisse gehören ins digitale Journal.</p></header>'+
    tasks.map((task,i)=>renderTask(task,i,readGraphic)).join("\n")+'</main></body></html>\n';
}
function solutionHtml(lesson,number,grade,tasks,solutions){
  if(!Array.isArray(solutions)||solutions.length!==tasks.length||solutions.some(x=>typeof x!=="string"||!x.trim()))throw Error("Musterlösung fehlt: "+lesson.id);
  const title="DL "+String(number).padStart(2,"0")+" · Musterlösung · "+lesson.title;
  const accent=grade===1?":root{--accent:#3653a3;--soft:#edf1fb}":"";
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+'</title><style>'+CSS+accent+'</style></head><body><main>'+
    '<header><div class="meta"><span>Informatik · Künstliche Intelligenz · '+grade+'. Klasse</span><span>Musterlösung '+String(number).padStart(2,"0")+'</span></div><h1>'+esc(lesson.title)+'</h1><p class="hint">Musterlösungen zum Arbeitsblatt. Bei offenen Aufgaben sind andere begründete Antworten möglich. Zahlenbeispiele sind keine gemessenen Ergebnisse; eigene Versuchswerte verwenden.</p></header>'+
    tasks.map((task,i)=>'<section class="exercise"><h2><span class="number">'+(i+1)+'.</span> '+esc(task.title)+'</h2><p>'+esc(task.prompt)+'</p><aside class="context"><h3>Mögliche Lösung</h3><p>'+esc(solutions[i])+'</p></aside></section>').join("\n")+'</main></body></html>\n';
}
function build(course){
  if(!/^(bok|_vorlagen)\/(1|4)-klasse$/.test(course))throw Error("IRN bleibt unverändert: "+course);
  const base=path.join(ROOT,"kurse",course);
  const manifest=JSON.parse(fs.readFileSync(path.join(base,"kursseiten/manifest.json"),"utf8"));
  const lessons=manifest.sections.filter(s=>s.teaching).flatMap(s=>JSON.parse(fs.readFileSync(path.join(base,"kursseiten",s.id,"planung.json"),"utf8")).lessons).sort((a,b)=>a.order-b.order);
  const worksheets=JSON.parse(fs.readFileSync(path.join(base,"lehrperson/arbeitsblaetter.json"),"utf8"));
  const solutions=JSON.parse(fs.readFileSync(path.join(base,"lehrperson/arbeitsblatt-loesungen.json"),"utf8"));
  const reserved=new Set(manifest.sections.filter(s=>s.lessonWithoutPlan).map(s=>s.lessonWithoutPlan.number));
  const grade=Number(course.match(/(1|4)-klasse$/)[1]);
  let num=0;const documents=[], generated=[];
  for(const lesson of lessons){
    do{num++;}while(reserved.has(num));
    const file="DL"+String(num).padStart(2,"0")+"_Arbeitsmaterial.html";
    const html=documentHtml(lesson,num,grade,worksheets[lesson.id],file=>fs.readFileSync(path.join(base,"assets/grafiken",file),"utf8"));
    generated.push({file,html});
    if(lesson.id==="04"&&worksheets[lesson.id]?.[0]?.title==="Ein Neuron entscheidet")fs.writeFileSync(path.join(base,"assets","arbeitsblatt-neuron-xor.html"),html,"utf8");
    const solutionFile="DL"+String(num).padStart(2,"0")+"_Musterloesung.html";
    generated.push({file:solutionFile,html:solutionHtml(lesson,num,grade,worksheets[lesson.id],solutions[lesson.id])});
    documents.push({dl:num,lesson:lesson.title,title:lesson.title,phase:0,phaseName:"Arbeitsblatt",minutes:90,file,solutionFile,bytes:null});
  }
  const target=path.join(base,"lehrperson/dokumente");fs.mkdirSync(target,{recursive:true});
  for(const file of fs.readdirSync(target))if(/^(DL\d+_.*\.(docx|html)|.*\.zip)$/.test(file))fs.unlinkSync(path.join(target,file));
  for(const {file,html} of generated)fs.writeFileSync(path.join(target,file),html,"utf8");
  fs.writeFileSync(path.join(target,"dokumente.json"),JSON.stringify({version:2,course,generator:"scripts/build_lesson_documents.mjs",format:"html",zip:null,documents},null,2)+"\n");
  fs.writeFileSync(path.join(target,"README.md"),"# Arbeitsblätter für Lernende\n\nEin druckfertiges A4-Arbeitsblatt und eine separate Musterlösung je Doppellektion, als Begleitung zur geöffneten Kursseite. Fachliche Aufgaben, Kurztheorie, Formeln, Kursgrafiken, Arbeitstabellen und Schreibflächen stehen in lehrperson/arbeitsblaetter.json (nach stabiler Lektions-ID). Titel und Reihenfolge stammen aus der aktuellen Planung. Die SVG-Grafiken aus assets/grafiken werden mit deutschen Beschriftungen als eigenständige Bilder eingebettet; die Arbeitsblätter lassen sich ohne Netzwerk drucken. Die zugehörigen Musterlösungen stehen in lehrperson/arbeitsblatt-loesungen.json in derselben Aufgabennummerierung. Bei Änderungen bitte Aufgaben und Musterlösungen gemeinsam abgleichen.\n\n**Generierte HTML-Dateien nicht von Hand bearbeiten.** Neu erzeugen mit `node scripts/build_lesson_documents.mjs --course "+course+"` oder `make dokumente DOKUMENTE_KURS="+course+"`.\nIRN behält seine Word-Dateien.\n");
  console.log(course+": "+documents.length+" A4-Arbeitsblätter");
}
const arg=process.argv.includes("--course")?process.argv[process.argv.indexOf("--course")+1]:"alle";
for(const c of(arg==="alle"?["bok/1-klasse","bok/4-klasse","_vorlagen/1-klasse","_vorlagen/4-klasse"]:[arg]))build(c);
