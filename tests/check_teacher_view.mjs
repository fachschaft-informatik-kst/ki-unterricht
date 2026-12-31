import assert from "node:assert/strict";
import {validatePlan,validateManifest} from "../shared/course-model.js";
import {readFileSync} from "node:fs";
import {answerRows,materialForLesson,questionsFromSource,fieldsInSource,fieldTopic,teacherData,teacherShell,DEFAULT_COURSES,normalizeTeacherCourses,loadTeacherCourses,teacherThemeStylesheet,parseTeacher,parseDocumentDownload,loadDocuments,readTeacherFile,documentUrl} from "../admin-worker/src/teacher.mjs";
const fields=[
  "## DL 1 · Was ist KI?","","| Antwortfeld | Musterantwort |","|---|---|",
  "| "+String.fromCharCode(96)+"regeln_oder_daten"+String.fromCharCode(96)+" | Regelbasiert ist nicht dasselbe wie lernend. |",
  "","## DL 5–8 · Projekt","","| Antwortfeld | Musterantwort |","|---|---|",
  "| "+String.fromCharCode(96)+"names"+String.fromCharCode(96)+" | Mia und Luca |",
  "| "+String.fromCharCode(96)+"comparison"+String.fromCharCode(96)+" | Variante B besser |",
  "| "+String.fromCharCode(96)+"test"+String.fromCharCode(96)+" | 26/32 |",
  "| "+String.fromCharCode(96)+"fremd_zuordnung"+String.fromCharCode(96)+" | Zwei neue Klassen |"
].join("\n");
assert.deepEqual(answerRows(fields,1).map(x=>x.field),["regeln_oder_daten"]);
for(const [dl,key] of [[5,"names"],[6,"comparison"],[7,"test"],[8,"fremd_zuordnung"]])
  assert.deepEqual(answerRows(fields,dl).map(x=>x.field),[key],
    "Project answers need individual DL assignment, not a combined DL 5–8 table");
const materials="## Doppellektion 05\n\nProjektstart\n\n## Doppellektion 06\n\nVergleich\n\n## Doppellektion 07\n\nAbgabe";
for(const [dl,value] of [[5,"Projektstart"],[6,"Vergleich"],[7,"Abgabe"]]){
  const text=materialForLesson(materials,dl);
  assert(text.includes(value));
  assert(![...["Projektstart","Vergleich","Abgabe"]].filter(x=>x!==value).some(x=>text.includes(x)));
}
const sample='<label class="field answer"><span>Worin unterscheiden sich Regeln von Lernen?</span>'+
  '<textarea data-answer="regeln_oder_daten"></textarea></label>'+
  '<select data-answer="dl1_regeln_ampel" aria-label="Ampel – Kategorie"></select>';
const prompts=questionsFromSource(sample);
assert.match(prompts.regeln_oder_daten,/Worin unterscheiden/);
assert.match(prompts.dl1_regeln_ampel,/Ampel/);
const unlabeled=fieldsInSource('<input data-answer="typ_1"><textarea data-journal=\'limits\'></textarea><select data-basis-answer="b_1"></select>');
assert.deepEqual([...unlabeled].sort(),["b_1","limits","typ_1"],"fields without a label must still be jump targets");
assert.equal(questionsFromSource('<input data-answer="typ_1">').typ_1,undefined);
assert.deepEqual([...fieldsInSource('<div hidden aria-hidden="true"><textarea data-answer="typ_1"></textarea></div><input data-answer="ok">')],["ok"],
  "hidden legacy fields are not jump targets");
const studentSamples=[
  '<label class="field answer"><span>Warum ist nicht jedes automatische Programm eine KI?</span><textarea data-basis-answer="regeln_oder_daten"></textarea></label>',
  '<label class="field"><span>Was soll Ihr Modell unterscheiden – und für wen ist das nützlich?</span><textarea data-journal="purpose"></textarea></label>',
  '<select data-basis-answer="dl1_begriffe_ampel" aria-label="Ampel mit festem Zeitplan – Kategorie"></select>'
].join("\n");
const associated=questionsFromSource(studentSamples);
assert.match(associated.regeln_oder_daten,/automatische Programm/);
assert.match(associated.purpose,/Modell unterscheiden/);
assert.match(associated.dl1_begriffe_ampel,/Ampel mit festem Zeitplan/);
assert.equal(Object.keys(associated).length,3,"All student input conventions should yield questions");
assert.match(fieldTopic("basis-neuron-sw_gs"),/Gewicht Sonne/);
assert.match(fieldTopic("basis-sprache-pst_1_anfang"),/Anfangstext/);
assert.match(fieldTopic("sw2_gp"),/Gewicht Prüfung/);
assert(!fieldTopic("basis-neuron-sw_gs").includes("Originalfrage"));
const sources=[
  ["kursseiten/basis-ki/020-einstieg-2.md","regeln_oder_daten"],
  ["kursseiten/einstieg/010-einstieg-1.md","dl1_regeln_automat"],
  ["kursseiten/journal/000-inhalt.md","purpose"],
  ["kursseiten/fremdmodell/030-reproduktion.md","reproduktion"]
];
for(const [source,key] of sources){
  const grade=source.startsWith("kursseiten/basis-")?1:4;
  const page=readFileSync(new URL("../kurse/bok/"+grade+"-klasse/"+source,import.meta.url),"utf8");
  const texts=questionsFromSource(page);
  assert(texts[key]&&texts[key].length>=10,source+": missing actual question for "+key);
}

const markdown=readFileSync(new URL("../shared/portal/admin/teacher.js",import.meta.url),"utf-8");
const css=readFileSync(new URL("../shared/portal/admin/teacher.css",import.meta.url),"utf-8");
for(const klass of ["wer-l","wer-e","wer-t","wer-k","wer-r"]){
  assert(markdown.includes(klass),"Missing class "+klass);
  assert(css.includes(".phase-table tr."+klass+" td"),"Missing row color for "+klass);
}
assert(markdown.includes('aria-current="page"'));
assert(markdown.includes("Doppellektion "));
assert(markdown.includes("entry.question"));
assert(markdown.includes("entry.courseLink"));
assert(!markdown.includes("Der genaue Wortlaut wurde nicht eindeutig erkannt"),
  "The teacher view must not repeatedly show a parsing warning");
assert(markdown.includes('entry.questionSource==="thema"'),
  "Unmatched dynamically generated fields should be labeled as topics");

const shell=teacherShell({course:"bok/4-klasse",kind:"planung"});
assert(shell.includes('id="lessonNav"')&&shell.includes('data-grade="4"'));
assert(shell.includes('class="area-nav"'));
const options=normalizeTeacherCourses({version:1,courses:DEFAULT_COURSES});
assert.deepEqual(options.map(x=>x.slug),["bok/1-klasse","bok/4-klasse","irn/1-klasse","irn/4-klasse"]);
assert.deepEqual(options.map(x=>x.ready),[true,true,true,true]);
for(const kind of ["planung","materialien","musterloesungen"]){
  const html=teacherShell({course:"bok/4-klasse",kind},options);
  assert(html.includes('id="teacherCourseSelect"'),"Course choice missing on "+kind);
  assert(html.includes('value="bok/4-klasse" selected'),"Current course must be selected");
  assert(html.includes('value="bok/1-klasse"'),"Other BOK course must be selectable");
  // IRN-Kurse haben keinen Lehrpersonenbereich und erscheinen nicht in der Kursauswahl.
  assert(!html.includes('value="irn/1-klasse"')&&!html.includes('value="irn/4-klasse"'));
  assert(html.includes('/teacher-theme.css?course=bok%2F4-klasse'),"Theme must load as a stylesheet compatible with strict CSP");
}
assert(teacherShell({course:"bok/1-klasse",kind:"materialien"},options)
  .includes('/teacher-theme.css?course=bok%2F1-klasse'));
for(const course of DEFAULT_COURSES.filter(c=>c.teacherArea!==false))
  assert.match(teacherThemeStylesheet(options,course.slug),
    new RegExp("--accent:"+course.theme.accent+";--soft:#[a-f0-9]{6}"));
assert.deepEqual(options.map(x=>x.teacherArea),[true,true,false,false]);
for(const course of ["irn/1-klasse","irn/4-klasse"]){
  assert.throws(()=>teacherThemeStylesheet(options,course));
  for(const kind of ["planung","materialien","musterloesungen","dokumente"])
    assert.throws(()=>teacherShell({course,kind},options),/keinen Lehrpersonenbereich/);
}
const irnFull=structuredClone(DEFAULT_COURSES);
irnFull[2].teacherFiles.solutions="kurse/irn/1-klasse/lehrperson/musterloesungen.md";
assert.throws(()=>normalizeTeacherCourses({version:1,courses:irnFull}),/ungültig/,
  "Ohne Lehrpersonenbereich nur das Glossar als Lehrpersonendatei");
const subset=normalizeTeacherCourses({version:1,courses:DEFAULT_COURSES.slice(0,2)});
assert.equal(subset.length,2,"A registry may contain any number of valid teacher courses");
const extra={...DEFAULT_COURSES[0],id:"mai-1-klasse",teacher:"MAI",slug:"mai/1-klasse",
  editorKey:"mai-1-klasse",courseRoot:"kurse/mai/1-klasse",
  manifest:"kurse/mai/1-klasse/kursseiten/manifest.json",
  sectionPrefix:"basis-",notebookPrefix:"basis_",source:null,status:"planned",
  teacherFiles:{solutions:"kurse/mai/1-klasse/lehrperson/musterloesungen.md",
    fields:"kurse/mai/1-klasse/lehrperson/musterloesungen-felder.md",
    glossary:"kurse/mai/1-klasse/kursseiten/glossar.json"}};
assert.equal(normalizeTeacherCourses({version:1,courses:[...DEFAULT_COURSES,extra]}).length,5);
assert.deepEqual(parseTeacher("/teacher/mai/1-klasse/planung"),{course:"mai/1-klasse",kind:"planung"});
const malicious=structuredClone(DEFAULT_COURSES);
malicious[0].theme.accent="red; background:url(https://example.org/steal)";
assert.throws(()=>normalizeTeacherCourses({version:1,courses:malicious}),/ungültig/);
const courseMock=async(_token,path)=>{
  assert(path.includes("/contents/shared/course-sites.json?ref=main"));
  return {encoding:"base64",content:Buffer.from(JSON.stringify({version:1,courses:DEFAULT_COURSES})).toString("base64")};
};
assert.deepEqual((await loadTeacherCourses("token",courseMock,"example/repo")).map(x=>x.ready),
  [true,true,true,true],"Course picker must use the source registry");

// IRN courses are independent copies that the teacher reshaped on purpose:
// IRN 4 keeps only «01 Was ist KI?», «02 Lernende Systeme» and «03 Sprachmodelle» (theory pages without plan) plus the glossary;
// IRN 1 keeps only «01 Was ist KI?» and «02 Lernende Systeme» (theory pages without plan).
const irnShape={
  1:{removedAllBut:["basis-start","basis-ki","basis-lernen","basis-neuron","basis-sprachmodelle"],withoutPlan:[1,2,3,4],lessons:4},
  4:{removedAllBut:["start","einstieg","lernarten","sprachmodelle"],withoutPlan:[1,2,3],lessons:3}
};
for(const grade of [1,4]){
  const root="../kurse/irn/"+grade+"-klasse/kursseiten/";
  const template="../kurse/_vorlagen/"+grade+"-klasse/kursseiten/";
  const manifest=JSON.parse(readFileSync(new URL(root+"manifest.json",import.meta.url),"utf8"));
  const reference=JSON.parse(readFileSync(new URL(template+"manifest.json",import.meta.url),"utf8"));
  const shape=irnShape[grade];
  const ids=new Set(manifest.sections.map(s=>s.id));
  const expected=shape.removedAllBut||reference.sections.map(s=>s.id).filter(id=>!shape.removed.includes(id));
  assert(expected.every(id=>ids.has(id)),"IRN keeps the intended sections of its template");
  assert(validateManifest(manifest));
  let lessonCount=0;
  for(const section of manifest.sections.filter(s=>s.teaching)){
    const file=section.id+"/planung.json";
    const source=readFileSync(new URL(root+file,import.meta.url),"utf8");
    // A teacher may alter the local AVIVA plan independently of the template.
    const data=JSON.parse(source);assert(validatePlan(data));
    lessonCount+=data.lessons.length;
  }
  const withoutPlan=manifest.sections.filter(s=>s.lessonWithoutPlan).map(s=>s.lessonWithoutPlan.number);
  assert.deepEqual(withoutPlan,shape.withoutPlan);
  assert.equal(lessonCount+withoutPlan.length,shape.lessons,"IRN "+grade+" double-lesson coverage");
}
const fake={
  "kurse/bok/1-klasse/kursseiten/manifest.json":JSON.stringify({sections:[{id:"basis-test",teaching:true}]}),
  "kurse/bok/1-klasse/kursseiten/basis-test/planung.json":JSON.stringify({lessons:[
    {id:"test-1",order:10,view:"basis-test",title:"Regeln",goal:"Ziel",question:"Leitfrage",phases:[]},
    {id:"test-2",order:20,view:"basis-test",title:"Lernen",goal:"Ziel 2",question:"Leitfrage 2",phases:[]}
  ]}),
  "kurse/bok/1-klasse/kursseiten/basis-test/materialien.md":"## Materialien\n\nMathematikblatt",
  "kurse/bok/1-klasse/lehrperson/musterloesungen.md":"## 1 · Was ist KI?\n\nFachlicher Hinweis",
  "kurse/bok/1-klasse/lehrperson/musterloesungen-felder.md":fields,
  "kurse/bok/1-klasse/kursseiten/basis-test/010-test.md":sample
};
const github=async(_token,path)=>{
  if(path.includes("/git/trees/main?recursive=1"))return {truncated:false,
    tree:[{type:"blob",path:"kurse/bok/1-klasse/kursseiten/basis-test/010-test.md"}]};
  const p=path.split("/contents/")[1]?.split("?")[0];
  assert(p in fake,"Unexpected source: "+path);
  return {encoding:"base64",content:Buffer.from(fake[p]).toString("base64")};
};
const params=["token",github,"example/repository"];
const plan=await teacherData({course:"bok/1-klasse",kind:"planung"},...params,2);
assert.equal(plan.selectedNumber,2);
assert.deepEqual(plan.lessons.map(l=>l.number),[1,2],"DL numbering must be generated from order");
assert.equal(plan.lesson.title,"Lernen");
assert.equal(plan.lessons.length,2);
const kit=await teacherData({course:"bok/1-klasse",kind:"materialien"},...params,1);
assert.match(kit.sections[0].markdown,/Mathematikblatt/);
assert.equal(kit.solutionJson,"/teacher/downloads/musterloesungen.json?course=bok%2F1-klasse");
const solutions=await teacherData({course:"bok/1-klasse",kind:"musterloesungen"},...params,1);
assert.equal(solutions.entries.length,1);
assert.equal(solutions.entries[0].question,"Worin unterscheiden sich Regeln von Lernen?");
assert.equal(solutions.entries[0].questionSource,"original");

assert(solutions.entries[0].courseLink.endsWith("/bok/1-klasse/#feld-"+solutions.entries[0].field),
  "answers with an original question must deep-link to their field");

// Word-Dokumente werden mit einem erfundenen Kurs «WRD» (4. Klasse, mit Lehrpersonenbereich) geprüft.
const wordCourse={...structuredClone(DEFAULT_COURSES[1]),id:"wrd-4-klasse",teacher:"WRD",slug:"wrd/4-klasse",
  editorKey:"wrd-4-klasse",courseRoot:"kurse/wrd/4-klasse",manifest:"kurse/wrd/4-klasse/kursseiten/manifest.json",
  source:"generated",teacherFiles:{solutions:"kurse/wrd/4-klasse/lehrperson/musterloesungen.md",
    fields:"kurse/wrd/4-klasse/lehrperson/musterloesungen-felder.md",
    glossary:"kurse/wrd/4-klasse/kursseiten/glossar.json",
    materialsIntro:"kurse/wrd/4-klasse/lehrperson/materialien.md"}};
const wordOptions=normalizeTeacherCourses({version:1,courses:[...DEFAULT_COURSES,wordCourse]});
// Student Word documents: route, whitelist index and download of large files.
assert.deepEqual(parseTeacher("/teacher/wrd/4-klasse/dokumente"),{course:"wrd/4-klasse",kind:"dokumente"});
assert.equal(parseDocumentDownload("/teacher/dokumente/DL01_1_Ankommen.docx"),"DL01_1_Ankommen.docx");
assert.equal(parseDocumentDownload("/teacher/dokumente/DL01_Arbeitsmaterial.html"),"DL01_Arbeitsmaterial.html");
assert.equal(parseDocumentDownload("/teacher/dokumente/WRD_4-Klasse_Alle_Dokumente.zip"),"WRD_4-Klasse_Alle_Dokumente.zip");
for(const bad of ["/teacher/dokumente/..%2Fmusterloesungen.md","/teacher/dokumente/x.md",
  "/teacher/dokumente/a%2Fb.docx","/teacher/dokumente/.hidden.docx","/teacher/dokumente/%E0.docx"])
  assert.equal(parseDocumentDownload(bad),null,bad);
const shellDocs=teacherShell({course:"wrd/4-klasse",kind:"dokumente"},wordOptions);
assert(shellDocs.includes('href="/teacher/wrd/4-klasse/dokumente" aria-current="page">Alle Dokumente</a>'));
for(const kind of ["planung","materialien","musterloesungen"])
  assert(teacherShell({course:"wrd/4-klasse",kind},wordOptions).includes('href="/teacher/wrd/4-klasse/dokumente"'),
    "Alle Dokumente must be reachable from "+kind);
const wordProfile=wordOptions.find(c=>c.slug==="wrd/4-klasse");
// Synthetischer Word-Kurs (DL 03–10, je fünf AVIVA-Phasen), seit IRN keinen Lehrpersonenbereich mehr hat.
const phaseNames=["Ankommen","Vorwissen_aktivieren","Informieren","Verarbeiten","Auswerten"];
const realIndex=Buffer.from(JSON.stringify({version:1,course:"wrd/4-klasse",
  zip:{file:"WRD_4-Klasse_Alle_Dokumente.zip",bytes:22},
  documents:[3,4,5,6,7,8,9,10].flatMap(dl=>phaseNames.map((name,i)=>({dl,lesson:"DL "+dl,phase:i+1,
    phaseName:name.replace("_"," "),minutes:5,title:"Test",file:`DL${String(dl).padStart(2,"0")}_${i+1}_${name}.docx`,bytes:10})))}));
const docGithub=async(_t,p)=>{
  if(p.includes("/contents/kurse/wrd/4-klasse/lehrperson/dokumente/dokumente.json"))
    return {encoding:"base64",content:realIndex.toString("base64")};
  if(p.includes("/contents/big.zip"))return {encoding:"none",content:"",sha:"a".repeat(40)};
  if(p.endsWith("/git/blobs/"+"a".repeat(40)))return {encoding:"base64",content:Buffer.from("ZIPDATA").toString("base64")};
  throw Object.assign(Error("missing"),{status:404});
};
const index=await loadDocuments("t",wordProfile,docGithub,"r");
assert.equal(index.documents.length,40);
assert.equal(new Set(index.documents.map(d=>d.dl+"-"+d.phase)).size,40,"One document per DL and phase");
assert.equal(index.documents[0].url,documentUrl("wrd/4-klasse","DL03_1_Ankommen.docx"));
assert.equal(index.documents[0].url,"/teacher/dokumente/DL03_1_Ankommen.docx?course=wrd%2F4-klasse");
assert.match(index.zip.url,/^\/teacher\/dokumente\/WRD_4-Klasse_Alle_Dokumente\.zip\?course=wrd%2F4-klasse$/);
const bokIndex=readFileSync(new URL("../kurse/bok/1-klasse/lehrperson/dokumente/dokumente.json",import.meta.url));
const bokGithub=async(_t,p)=>{
  if(p.includes("/contents/kurse/bok/1-klasse/lehrperson/dokumente/dokumente.json"))
    return {encoding:"base64",content:bokIndex.toString("base64")};
  throw Object.assign(Error("missing"),{status:404});
};
const bokProfile=options.find(c=>c.slug==="bok/1-klasse");
const htmlDocuments=await loadDocuments("t",bokProfile,bokGithub,"r");
assert.equal(htmlDocuments.documents.length,8,"One HTML work document per first-year DL");
assert.equal(new Set(htmlDocuments.documents.map(d=>d.dl)).size,8);
assert(htmlDocuments.documents.every(d=>d.phase===0&&d.file.endsWith(".html")));
assert.equal(htmlDocuments.documents[1].url,documentUrl("bok/1-klasse","DL02_Arbeitsmaterial.html"));
assert.equal(htmlDocuments.zip,null,"HTML courses do not require a Word ZIP");
assert.equal(await loadDocuments("t",options.find(c=>c.slug==="bok/4-klasse"),docGithub,"r"),null,
  "Courses without documents show an empty area instead of failing");
assert.equal(new TextDecoder().decode(await readTeacherFile("t","big.zip",docGithub,"r")),"ZIPDATA",
  "Files above 1 MB are read through the Git blob API");
const encoded=value=>({encoding:"base64",content:Buffer.from(value).toString("base64")});
const wordSources={
  "kurse/wrd/4-klasse/kursseiten/manifest.json":JSON.stringify({sections:[{id:"x",teaching:true}]}),
  "kurse/wrd/4-klasse/kursseiten/x/planung.json":JSON.stringify({lessons:[
    {id:"a",order:10,view:"x",title:"A",phases:[]},{id:"b",order:20,view:"x",title:"B",phases:[]},
    {id:"c",order:30,view:"x",title:"C",phases:[]}]}),
  "kurse/wrd/4-klasse/kursseiten/x/materialien.md":"## Doppellektion 03\n\nText",
  "kurse/wrd/4-klasse/lehrperson/materialien.md":"Einleitung"
};
const wordGithub=async(t,p)=>{
  const file=p.split("/contents/")[1]?.split("?")[0];
  return file in wordSources?encoded(wordSources[file]):docGithub(t,p);
};
const kitDocs=await teacherData({course:"wrd/4-klasse",kind:"materialien"},"t",wordGithub,"r",3,wordOptions);
assert.deepEqual(kitDocs.documents.map(d=>d.phase),[1,2,3,4,5],"Materialkoffer receives the documents of its DL");
assert(kitDocs.documents.every(d=>d.dl===3));
const allDocs=await teacherData({course:"wrd/4-klasse",kind:"dokumente"},"t",wordGithub,"r",1,wordOptions);
assert.equal(allDocs.documents.length,40);
assert(allDocs.zip.file.endsWith(".zip"));
console.log("PASS teacher view: DL navigation, color coding, lesson-specific materials, precise questions");
