/** Druckfreundliche HTML-Arbeitsmaterialien: genau eine Datei pro Doppellektion.
 *  Die AVIVA-Planung ist die Inhaltsquelle; leere Arbeitstabellen aus dem Materialkoffer ergänzen sie.
 *  BOK und Vorlagen verwenden HTML, IRN unverändert Word.
 */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const SITE="https://fachschaft-informatik-kst.github.io/ki-unterricht/";
const PHASES=["Ankommen","Vorwissen aktivieren","Informieren","Verarbeiten","Auswerten"];
const role=/^(Einzeln|Tandem|Klasse|Plenum|Gruppe|Dreier|Vierer|Partner)/;
function esc(value){return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function materialForLesson(source,lesson,shared){
  const marker="<!-- lesson:"+lesson.id+" -->";
  if(source.includes(marker))return source.split(marker)[1].split(/<!-- lesson:[a-z0-9-]+ -->/)[0];
  return shared?"":source;
}
function tables(source,phase){
  const heading=source.split("\n").findIndex(line=>line.startsWith("### "+phase+" · "));
  if(heading<0)return "";
  const lines=source.split("\n").slice(heading+1);
  const section=lines.slice(0,lines.findIndex(x=>/^### (Ankommen|Vorwissen aktivieren|Informieren|Verarbeiten|Auswerten) · /.test(x))<0?undefined:lines.findIndex(x=>/^### (Ankommen|Vorwissen aktivieren|Informieren|Verarbeiten|Auswerten) · /.test(x)));
  const out=[];
  for(let i=0;i<section.length-2;i++){
    if(!section[i].startsWith("|")||!(/^\|[\s|:\-]+\|$/.test(section[i+1])))continue;
    const rows=[section[i]];let j=i+2;
    while(j<section.length&&section[j].startsWith("|"))rows.push(section[j++]);
    const text=rows.join("\n");
    if(!/_{4,}/.test(text)||/Lösung|Selbstkontrolle|Kontrollbeispiele/i.test(text)){i=j-1;continue;}
    const cells=rows.map(x=>x.replace(/^\||\|$/g,"").split("|").map(y=>y.trim()));
    out.push('<div class="table-scroll"><table><thead><tr>'+cells[0].map(x=>"<th>"+esc(x)+"</th>").join("")+
      "</tr></thead><tbody>"+cells.slice(1).map(row=>"<tr>"+row.map(x=>"<td>"+esc(x)+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>");
    i=j-1;
  }
  return out.join("");
}
function documentHtml(lesson,number,grade,course,material){
  const accent=grade===1?"#3653a3":"#087365";
  const linkedCourse=course.startsWith("_vorlagen/")?"bok/"+grade+"-klasse":course;
  const courseUrl=SITE+linkedCourse+"/index.html#"+encodeURIComponent(lesson.view);
  const phases=lesson.phases||[];
  if(phases.length!==5||phases.reduce((sum,p)=>sum+Number(p.minutes||0),0)!==90)
    throw Error(course+" DL "+number+": AVIVA muss 5 Phasen und 90 Minuten umfassen.");
  const chapters=phases.map((p,i)=>{
    if(p.phase!==PHASES[i])throw Error("Ungültige Phasenreihenfolge: "+lesson.title);
    const tasks=(p.schritte||[]).filter(s=>role.test(s.wer||"")&&s.art!=="Ergebnis");
    const instructions=tasks.length?'<ol class="tasks">'+tasks.map(s=>
      '<li><span class="role">'+esc(s.wer)+(s.min?" · "+esc(s.min)+" Min.":"")+
      '</span><p>'+esc(s.text)+'</p></li>').join("")+"</ol>":
      '<p class="input">Gemeinsamer Input: Halten Sie die wichtigsten Begriffe und eine offene Frage fest.</p>';
    const table=tables(material,p.phase);
    const notes=tasks.some(s=>/notier|begrün|erklär|vergleich|skizz|prüf|halt|rechn|formulier|reflektier|diskutier|auswert|entscheid|beobacht|schreib|sicher/i.test(s.text));
    return '<section class="phase" id="phase-'+(i+1)+'"><p class="phase-kicker">Phase '+(i+1)+
      ' von 5 · '+esc(p.minutes)+' Min.</p><h2>'+esc(p.phase)+'</h2><h3>'+esc(p.titel)+
      '</h3>'+instructions+(table?"<h3>Arbeits- und Protokolltabelle</h3>"+table:"")+
      (notes?'<div class="notes"><strong>Notizen / Zwischenergebnisse</strong><div class="lines"></div></div>':"")+
      '</section>';
  }).join("\n");
  const css=':root{--accent:'+accent+';--ink:#1f2937;--muted:#596679;--border:#dce3ec;--paper:#f3f5f9}'+
    '*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.57 system-ui,-apple-system,"Segoe UI",sans-serif}'+
    'main{max-width:880px;margin:28px auto 60px;background:white;padding:40px 52px;box-shadow:0 8px 30px #18232e14;border-radius:10px}'+
    'h1,h2,h3{line-height:1.25}h1{font-size:30px;margin:8px 0 22px}h2{font-size:22px;margin:0 0 6px}h3{font-size:16px;margin:0 0 16px;color:#394a5e}'+
    '.eyebrow,.phase-kicker{color:var(--accent);font-weight:750;text-transform:uppercase;letter-spacing:.045em;font-size:12px}'+
    '.intro{background:#f7faff;border-left:4px solid var(--accent);padding:15px 20px;margin:24px 0}.intro p{margin:5px 0 10px}a{color:var(--accent)}'+
    'nav{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 25px}nav a{font-size:13px;text-decoration:none;border:1px solid var(--border);border-radius:20px;padding:7px 11px}'+
    '.phase{border-top:2px solid var(--border);padding:28px 0 19px;break-inside:auto}.tasks{padding-left:25px;margin:10px 0}.tasks li{padding-left:4px;margin-bottom:18px;break-inside:avoid}'+
    '.tasks p{margin:5px 0}.role{font-size:12px;color:var(--accent);font-weight:750}.notes{border:1px solid var(--border);border-radius:7px;margin:18px 0;padding:13px 16px;break-inside:avoid}'+
    '.notes strong{color:var(--muted);font-size:12px}.lines{height:70px;background:repeating-linear-gradient(to bottom,transparent 0,transparent 25px,#dfe5ec 26px,#dfe5ec 27px)}'+
    '.input{font-style:italic;color:var(--muted)}.table-scroll{overflow:auto;margin:15px 0}table{border-collapse:collapse;width:100%;font-size:13px}th,td{border:1px solid var(--border);text-align:left;padding:7px 9px}'+
    'th{background:#eef3f8}.footer{font-size:12px;color:var(--muted);border-top:1px solid var(--border);margin-top:28px;padding-top:18px}'+
    '.finish{background:#f2f7f9;padding:16px 20px;margin:12px 0 20px;border-radius:6px}.actions{margin:12px 0;color:var(--muted)}'+
    '@media(max-width:650px){main{padding:20px 19px;margin:0;border-radius:0}h1{font-size:25px}}'+
    '@page{size:A4;margin:15mm}@media print{html{scroll-behavior:auto}body{background:white;font-size:11pt}main{max-width:none;margin:0;padding:0;box-shadow:none}.actions,nav{display:none}.phase{padding-top:18px}.notes,.tasks li{break-inside:avoid}}';
  const nav=phases.map((p,i)=>'<a href="#phase-'+(i+1)+'">'+esc(p.phase)+'</a>').join("");
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<meta name="robots" content="noindex,nofollow"><title>DL '+String(number).padStart(2,"0")+' · '+esc(lesson.title)+'</title><style>'+css+'</style></head>'+
    '<body><main><p class="eyebrow">KI-Unterricht · '+(course.startsWith("_vorlagen/")?"Vorlage":"BOK")+' · '+grade+'. Klasse</p>'+
    '<h1>DL '+String(number).padStart(2,"0")+' · '+esc(lesson.title)+'</h1>'+
    '<p class="actions"><a href="'+esc(courseUrl)+'" target="_blank" rel="noopener noreferrer">Kursseite und interaktive Aufgaben öffnen</a> · Im Browser drucken / als PDF sichern</p>'+
    '<div class="intro"><p><strong>Lernziel:</strong> '+esc(lesson.goal||"")+'</p><p><strong>Leitfrage:</strong> '+esc(lesson.question||"")+'</p></div>'+
    '<nav aria-label="AVIVA-Phasen">'+nav+'</nav>'+chapters+
    '<aside class="finish"><strong>Ergebnis am Ende:</strong> '+esc(lesson.product||"Erkenntnisse auf der Kursseite sichern.")+'</aside>'+
    '<p class="footer">Ein Arbeitsmaterial für die gesamte Doppellektion. Notebooks, Antworten und Abgabe erfolgen weiterhin auf der Kursseite. Keine Musterlösungen enthalten.</p>'+
    '</main></body></html>\n';
}
function build(course){
  if(!/^(bok|_vorlagen)\/(1|4)-klasse$/.test(course))throw Error("IRN bleibt unverändert: "+course);
  const base=path.join(ROOT,"kurse",course);
  const manifest=JSON.parse(fs.readFileSync(path.join(base,"kursseiten/manifest.json"),"utf8"));
  const lessons=manifest.sections.filter(s=>s.teaching).flatMap(s=>JSON.parse(fs.readFileSync(path.join(base,"kursseiten",s.id,"planung.json"),"utf8")).lessons).sort((a,b)=>a.order-b.order);
  const reserved=new Set(manifest.sections.filter(s=>s.lessonWithoutPlan).map(s=>s.lessonWithoutPlan.number));
  const target=path.join(base,"lehrperson/dokumente");fs.mkdirSync(target,{recursive:true});
  for(const file of fs.readdirSync(target))if(/^(DL\d+_.*\.(docx|html)|.*\.zip)$/.test(file))fs.unlinkSync(path.join(target,file));
  const grade=Number(course.match(/(1|4)-klasse$/)[1]);
  let num=0;const documents=[];
  for(const lesson of lessons){
    do{num++;}while(reserved.has(num));
    const local=path.join(base,"kursseiten",lesson.view,"materialien.md");
    const md=materialForLesson(fs.existsSync(local)?fs.readFileSync(local,"utf8"):"",lesson,lessons.some(other=>other!==lesson&&other.view===lesson.view));
    const file="DL"+String(num).padStart(2,"0")+"_Arbeitsmaterial.html";
    fs.writeFileSync(path.join(target,file),documentHtml(lesson,num,grade,course,md),"utf8");
    documents.push({dl:num,lesson:lesson.title,title:lesson.title,phase:0,phaseName:"Alle AVIVA-Phasen",minutes:90,file,bytes:null});
  }
  fs.writeFileSync(path.join(target,"dokumente.json"),JSON.stringify({version:2,course,generator:"scripts/build_lesson_documents.mjs",format:"html",zip:null,documents},null,2)+"\n");
  fs.writeFileSync(path.join(target,"README.md"),"# Arbeitsmaterialien für Lernende\n\nEin druckfreundliches HTML-Dokument je Doppellektion (alle AVIVA-Phasen gemeinsam).\nDie Aufträge stammen aus der AVIVA-Planung; leere Arbeitstabellen aus dem Materialkoffer werden ergänzt. Kursseite, Lernziel und Leitfrage sind verlinkt. Lehrpersonenschritte und Musterlösungen werden ausgelassen.\n\n**Nicht von Hand bearbeiten.** Erzeugen mit \`make dokumente DOKUMENTE_KURS="+course+"\`.\nIRN behält seine Word-Dateien.\n");
  console.log(course+": "+documents.length+" HTML-Arbeitsmaterialien");
}
const arg=process.argv.includes("--course")?process.argv[process.argv.indexOf("--course")+1]:"alle";
for(const c of(arg==="alle"?["bok/1-klasse","bok/4-klasse","_vorlagen/1-klasse","_vorlagen/4-klasse"]:[arg]))build(c);
