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
function renderTask(task,i){
  if(!task.title||!task.prompt||!Number.isInteger(task.lines??0)||(task.lines??0)<0||(task.lines??0)>8)
    throw Error("Ungültiger Auftrag: "+task.title);
  const checks=task.checks?.length?'<ul class="checks">'+task.checks.map(x=>'<li><span class="checkbox" aria-hidden="true"></span>'+esc(x)+'</li>').join("")+'</ul>':"";
  const lines=task.lines?'<div class="answer" aria-label="Platz für handschriftliche Antworten">'+Array.from({length:task.lines},()=>'<div class="line"></div>').join("")+'</div>':"";
  return '<section class="exercise"><h2><span class="number">'+(i+1)+'.</span> '+esc(task.title)+'</h2><p>'+esc(task.prompt)+'</p>'+renderTable(task.table)+checks+lines+'</section>';
}
const CSS="*{box-sizing:border-box}\nhtml{background:#ececec;color:#161616}\nbody{margin:0;font:11pt/1.42 Arial,Helvetica,sans-serif}\nmain{width:210mm;max-width:100%;margin:12px auto 24px;padding:14mm 16mm;background:#fff}\nheader{margin-bottom:5mm}\n.meta{display:flex;justify-content:space-between;gap:3mm;border-bottom:.6pt solid #555;padding-bottom:2mm;font-size:9pt;color:#333}\nh1{font-size:19pt;line-height:1.16;letter-spacing:-.2pt;margin:4mm 0 4mm}\n.identity{display:grid;grid-template-columns:2fr 1fr;gap:9mm;font-size:10pt;margin-bottom:4mm}\n.identity>div{display:flex;align-items:baseline;gap:2mm}\n.identity span{border-bottom:.65pt solid #777;flex:1;height:4mm}\n.hint{font-size:9.5pt;line-height:1.35;color:#333;margin:0}\n.exercise{margin:0 0 5mm;break-inside:avoid;page-break-inside:avoid}\nh2{font-size:12pt;line-height:1.25;margin:0 0 1.6mm;break-after:avoid;page-break-after:avoid}\n.number{font-weight:700}\n.exercise p{margin:0 0 2mm;orphans:3;widows:3;overflow-wrap:break-word}\ntable{width:100%;border-collapse:collapse;table-layout:fixed;margin:2mm 0 3mm;font-size:10pt}\nth,td{border:.65pt solid #777;text-align:left;vertical-align:top;padding:1.7mm 2mm;overflow-wrap:break-word}\nth{font-weight:700}td{min-height:8mm;height:9mm}td.blank{height:12mm}\nthead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}\n.answer{margin:1mm 0 0;break-inside:avoid}\n.line{height:7mm;border-bottom:.5pt solid #aaa}\n.checks{list-style:none;margin:2mm 0 1mm;padding:0;font-size:10pt}\n.checks li{display:flex;gap:2mm;margin:1.5mm 0;break-inside:avoid}\n.checkbox{flex:0 0 3mm;width:3mm;height:3mm;border:.65pt solid #444;margin-top:.6mm}\n@page{size:A4;margin:15mm 16mm 15mm}\n@media print{html,body{background:#fff;color:#111}main{width:auto;max-width:none;padding:0;margin:0}.exercise{break-inside:avoid;page-break-inside:avoid}h1,h2{break-after:avoid}table{break-inside:avoid}}\n@media screen and (max-width:650px){main{padding:8mm 5mm;margin:0 auto}.meta{flex-wrap:wrap}.identity{gap:4mm}h1{font-size:17pt}table{font-size:9pt}th,td{padding:1mm}}";
function documentHtml(lesson,number,grade,tasks){
  if(!Array.isArray(tasks)||!tasks.length)throw Error("Arbeitsblatt fehlt: "+lesson.id);
  const title="DL "+String(number).padStart(2,"0")+" · "+lesson.title;
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+'</title><style>'+CSS+'</style></head><body><main>'+
    '<header><div class="meta"><span>Informatik · Künstliche Intelligenz · '+grade+'. Klasse</span><span>Arbeitsblatt '+String(number).padStart(2,"0")+'</span></div>'+
    '<h1>'+esc(lesson.title)+'</h1><div class="identity"><div>Name: <span></span></div><div>Datum: <span></span></div></div>'+
    '<p class="hint">Arbeiten Sie mit der geöffneten Kursseite. Halten Sie hier Ihre Rechnungen, Beobachtungen und Stichworte fest. Verbindliche Journal-Einträge und digitale Aufgaben bleiben auf der Kursseite.</p></header>'+
    tasks.map(renderTask).join("\n")+'</main></body></html>\n';
}
function build(course){
  if(!/^(bok|_vorlagen)\/(1|4)-klasse$/.test(course))throw Error("IRN bleibt unverändert: "+course);
  const base=path.join(ROOT,"kurse",course);
  const manifest=JSON.parse(fs.readFileSync(path.join(base,"kursseiten/manifest.json"),"utf8"));
  const lessons=manifest.sections.filter(s=>s.teaching).flatMap(s=>JSON.parse(fs.readFileSync(path.join(base,"kursseiten",s.id,"planung.json"),"utf8")).lessons).sort((a,b)=>a.order-b.order);
  const worksheets=JSON.parse(fs.readFileSync(path.join(base,"lehrperson/arbeitsblaetter.json"),"utf8"));
  const reserved=new Set(manifest.sections.filter(s=>s.lessonWithoutPlan).map(s=>s.lessonWithoutPlan.number));
  const grade=Number(course.match(/(1|4)-klasse$/)[1]);
  let num=0;const documents=[], generated=[];
  for(const lesson of lessons){
    do{num++;}while(reserved.has(num));
    const file="DL"+String(num).padStart(2,"0")+"_Arbeitsmaterial.html";
    const html=documentHtml(lesson,num,grade,worksheets[lesson.id]);
    generated.push({file,html});
    documents.push({dl:num,lesson:lesson.title,title:lesson.title,phase:0,phaseName:"Arbeitsblatt",minutes:90,file,bytes:null});
  }
  const target=path.join(base,"lehrperson/dokumente");fs.mkdirSync(target,{recursive:true});
  for(const file of fs.readdirSync(target))if(/^(DL\d+_.*\.(docx|html)|.*\.zip)$/.test(file))fs.unlinkSync(path.join(target,file));
  for(const {file,html} of generated)fs.writeFileSync(path.join(target,file),html,"utf8");
  fs.writeFileSync(path.join(target,"dokumente.json"),JSON.stringify({version:2,course,generator:"scripts/build_lesson_documents.mjs",format:"html",zip:null,documents},null,2)+"\n");
  fs.writeFileSync(path.join(target,"README.md"),"# Arbeitsblätter für Lernende\n\nEin druckfertiges A4-Arbeitsblatt je Doppellektion, als Begleitung zur geöffneten Kursseite. Fachliche Aufgaben, Arbeitstabellen und Schreibflächen stehen in lehrperson/arbeitsblaetter.json (nach stabiler Lektions-ID). Titel und Reihenfolge stammen aus der aktuellen Planung. Bei fachlichen Änderungen bitte auch die Aufgabenquelle abgleichen.\n\n**Generierte HTML-Dateien nicht von Hand bearbeiten.** Neu erzeugen mit `node scripts/build_lesson_documents.mjs --course "+course+"` oder `make dokumente DOKUMENTE_KURS="+course+"`.\nIRN behält seine Word-Dateien.\n");
  console.log(course+": "+documents.length+" A4-Arbeitsblätter");
}
const arg=process.argv.includes("--course")?process.argv[process.argv.indexOf("--course")+1]:"alle";
for(const c of(arg==="alle"?["bok/1-klasse","bok/4-klasse","_vorlagen/1-klasse","_vorlagen/4-klasse"]:[arg]))build(c);
