/** A4-Arbeitsblätter für Lernende; Aufgabenquellen liegen kurslokal in lehrperson/arbeitsblaetter.json.
 * Die Unterrichtsplanung bestimmt DL-Reihenfolge und Titel, nicht die Darstellung des Arbeitsblatts.
 * BOK und Vorlagen: HTML je Doppellektion. IRN: weiterhin Word.
 */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
import {documentHtml,solutionHtml} from "../shared/portal/admin/worksheet-renderer.mjs";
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
    if(lesson.id==="04")fs.writeFileSync(path.join(base,"assets","arbeitsblatt-neuron-xor.html"),html,"utf8");
    const solutionFile="DL"+String(num).padStart(2,"0")+"_Musterloesung.html";
    generated.push({file:solutionFile,html:solutionHtml(lesson,num,grade,worksheets[lesson.id],solutions[lesson.id],file=>fs.readFileSync(path.join(base,"assets/grafiken",file),"utf8"))});
    documents.push({dl:num,lesson:lesson.title,title:lesson.title,phase:0,phaseName:"Arbeitsblatt",minutes:90,file,solutionFile,bytes:null});
  }
  const target=path.join(base,"lehrperson/dokumente");fs.mkdirSync(target,{recursive:true});
  for(const file of fs.readdirSync(target))if(/^(DL\d+_.*\.(docx|html)|.*\.zip)$/.test(file))fs.unlinkSync(path.join(target,file));
  for(const {file,html} of generated)fs.writeFileSync(path.join(target,file),html,"utf8");
  fs.writeFileSync(path.join(target,"dokumente.json"),JSON.stringify({version:2,course,generator:"scripts/build_lesson_documents.mjs",format:"html",zip:null,documents},null,2)+"\n");
  fs.writeFileSync(path.join(target,"README.md"),"# Arbeitsblätter für Lernende\n\nEin druckfertiges A4-Arbeitsblatt und eine separate Musterlösung je Doppellektion, als Begleitung zur geöffneten Kursseite. Fachliche Aufgaben, Kurztheorie, Formeln, Kursgrafiken, Arbeitstabellen und Schreibflächen stehen in lehrperson/arbeitsblaetter.json (nach stabiler Lektions-ID). Titel und Reihenfolge stammen aus der aktuellen Planung. Die SVG-Grafiken aus assets/grafiken werden mit deutschen Beschriftungen als eigenständige Bilder eingebettet; die Arbeitsblätter lassen sich ohne Netzwerk drucken. Die zugehörigen Musterlösungen stehen in lehrperson/arbeitsblatt-loesungen.json in derselben Aufgabennummerierung. Tabelleneinträge stehen in optionalen Lösungsobjekten (text, tables; nur leere Zellen ausfüllen). Bei Änderungen bitte Aufgaben und Musterlösungen gemeinsam abgleichen.\n\n**Generierte HTML-Dateien nicht von Hand bearbeiten.** Neu erzeugen mit `node scripts/build_lesson_documents.mjs --course "+course+"` oder `make dokumente DOKUMENTE_KURS="+course+"`.\nIRN behält seine Word-Dateien.\n");
  console.log(course+": "+documents.length+" A4-Arbeitsblätter");
}
const arg=process.argv.includes("--course")?process.argv[process.argv.indexOf("--course")+1]:"alle";
for(const c of(arg==="alle"?["bok/1-klasse","bok/4-klasse","_vorlagen/1-klasse","_vorlagen/4-klasse"]:[arg]))build(c);
