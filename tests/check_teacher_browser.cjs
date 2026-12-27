/* Browser regression of the authenticated teacher portal with mocked private API. */
const assert=require("node:assert/strict");
const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,"..");
(async()=>{
  const {teacherShell,teacherThemeStylesheet,normalizeTeacherCourses,DEFAULT_COURSES,documentUrl}=
    await import("../admin-worker/src/teacher.mjs");
  // Eingefrorene Testkopie der früheren IRN-4-Pläne, Materialkoffer und Word-Verzeichnisse;
  // sie wird unten als erfundener Kurs «WRD» geladen (IRN hat keinen Lehrpersonenbereich mehr).
  const IRN_FIXTURE=path.join(ROOT,"tests/fixtures/irn4-teacher");
  const documentDir=path.join(IRN_FIXTURE,"lehrperson/dokumente");
  const documentIndex=JSON.parse(fs.readFileSync(path.join(documentDir,"dokumente.json"),"utf8"));
  const irnDocuments=documentIndex.documents.map(d=>({...d,url:documentUrl("wrd/4-klasse",d.file)}));
  const irnZip={...documentIndex.zip,url:documentUrl("wrd/4-klasse",documentIndex.zip.file)};
  const courseRoot=course=>course==="wrd/4-klasse"?IRN_FIXTURE:path.join(ROOT,"kurse",course);
  const documentsOf=course=>JSON.parse(fs.readFileSync(path.join(courseRoot(course),
    "lehrperson/dokumente/dokumente.json"),"utf8")).documents.map(d=>({...d,url:documentUrl(course,d.file)}));
  // IRN hat keinen Lehrpersonenbereich mehr. Der erfundene Kurs «WRD» (4. Klasse) nutzt die
  // eingefrorene Testkopie und hält die Word-Ansicht pro AVIVA-Phase abgedeckt.
  const wordCourse={...structuredClone(DEFAULT_COURSES[1]),id:"wrd-4-klasse",teacher:"WRD",slug:"wrd/4-klasse",
    editorKey:"wrd-4-klasse",courseRoot:"kurse/wrd/4-klasse",manifest:"kurse/wrd/4-klasse/kursseiten/manifest.json",
    source:"generated",theme:{accent:DEFAULT_COURSES.find(c=>c.slug==="irn/4-klasse").theme.accent},
    teacherFiles:{solutions:"kurse/wrd/4-klasse/lehrperson/musterloesungen.md",
      fields:"kurse/wrd/4-klasse/lehrperson/musterloesungen-felder.md",
      glossary:"kurse/wrd/4-klasse/kursseiten/glossar.json",
      materialsIntro:"kurse/wrd/4-klasse/lehrperson/materialien.md"}};
  const teacherCourses=normalizeTeacherCourses({version:1,courses:[...DEFAULT_COURSES,wordCourse]});
  const irnTheme=wordCourse.theme.accent;
  const materialLessons=fs.readdirSync(path.join(ROOT,"kurse/bok/4-klasse/kursseiten"))
    .map(view=>path.join(ROOT,"kurse/bok/4-klasse/kursseiten",view,"planung.json"))
    .filter(file=>fs.existsSync(file))
    .flatMap(file=>JSON.parse(fs.readFileSync(file,"utf8")).lessons)
    .sort((a,b)=>a.order-b.order);
  // IRN 4 führt «Was ist KI?» als Theorieseite ohne Plan; die Doppellektionen 2–10 behalten ihre Nummern.
  const irnManifest=JSON.parse(fs.readFileSync(path.join(IRN_FIXTURE,"kursseiten/manifest.json"),"utf8"));
  const irnLessons=irnManifest.sections.filter(s=>s.teaching)
    .flatMap(s=>JSON.parse(fs.readFileSync(path.join(IRN_FIXTURE,"kursseiten",s.id,"planung.json"),"utf8")).lessons)
    .sort((a,b)=>a.order-b.order);
  // First double lesson with a plan (DL 01 is reserved for the theory page without plan).
  const reservedIrn=new Set(irnManifest.sections.filter(s=>s.lessonWithoutPlan).map(s=>s.lessonWithoutPlan.number));
  let irnStart=1;while(reservedIrn.has(irnStart))irnStart++;
  let realIrnMaterials=false;
  const wordLinkRequests=[];
  const materialFor=(number,course="bok/4-klasse")=>{
    const lesson=course==="wrd/4-klasse"?irnLessons[number-irnStart]:materialLessons[number-1];
    const source=fs.readFileSync(path.join(courseRoot(course),"kursseiten",lesson.view,"materialien.md"),"utf8");
    const marker="<!-- lesson:"+lesson.id+" -->";
    return source.includes(marker)?source.split(marker)[1].split("<!-- lesson:")[0]:source;
  };
  const lessons=Array.from({length:10},(_,i)=>({
    id:"dl-"+(i+1),number:i+1,title:["Was ist KI?","Lernarten","Ein Neuron",
      "Neuronale Netze","Projektstart","Modellvergleich","Projektabschluss",
      "Fremdmodell prüfen","Sprachmodelle","Gesellschaft"][i],view:"projekt"
  }));
  const fakeLesson=n=>({...lessons[n-1],goal:"Lernziel für DL "+n,
    question:"Leitfrage DL "+n,product:"Lernprodukt "+n,
    phases:[{phase:"Ankommen",titel:"Start",minutes:20,schritte:[
      {wer:"Lehrperson",text:"Input der Lehrperson",min:5},
      {wer:"Einzeln",text:"Einzelarbeit",min:5},
      {wer:"Tandem",text:"Gruppenarbeit",min:5},
      {wer:"Klasse gemeinsam",text:"Plenum",min:5},
      {wer:"Ergebnis",text:"Sicherung"}]}]});
  const server=http.createServer((req,res)=>{
    const url=new URL(req.url,"http://127.0.0.1");
    const route=/^\/teacher\/(bok|irn|wrd)\/(1|4)-klasse\/(planung|materialien|musterloesungen|dokumente)$/.exec(url.pathname);
    const studentDocument=/^\/teacher\/dokumente\/([A-Za-z0-9_.-]+\.(?:docx|zip))$/.exec(url.pathname);
    if(studentDocument&&url.searchParams.get("course")==="wrd/4-klasse"){
      res.writeHead(200,{"Content-Type":"application/octet-stream",
        "Content-Disposition":'attachment; filename="'+studentDocument[1]+'"'});
      res.end("DOCUMENT-BYTES");return;
    }
    if(route){
      const course=route[1]+"/"+route[2]+"-klasse";
      if(!teacherCourses.some(c=>c.slug===course&&c.teacherArea)){res.writeHead(404).end();return;}
      const html=teacherShell({course,kind:route[3]},teacherCourses);
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}).end(html);return;
    }
    if(url.pathname==="/api/teacher/dokument-link"){
      wordLinkRequests.push(url.searchParams.get("course")+"|"+url.searchParams.get("file"));
      const link="https://teacher-editor.example/teacher/dokumente/"+url.searchParams.get("file")+"?ticket=x";
      res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({url:link,word:"ms-word:ofe|u|"+link}));
      return;
    }
    if(url.pathname==="/api/teacher"){
      const number=Number(url.searchParams.get("dl")||1);
      const kind=url.searchParams.get("kind");
      const base={kind,course:url.searchParams.get("course"),lessons,selectedNumber:number,
        selectedTitle:lessons[number-1]?.title||""};
      const irn=base.course==="wrd/4-klasse";
      if(irn&&realIrnMaterials&&reservedIrn.has(number)&&kind!=="dokumente"){
        res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({...base,withoutPlan:true,
          lesson:null,documents:[],zip:null,intro:"",sections:[],notes:[],entries:[]}));return;
      }
      const data=kind==="planung"?{...base,lesson:fakeLesson(number),
          documents:documentsOf(base.course).filter(d=>d.dl===number)}:
        kind==="dokumente"?{...base,documents:documentsOf(base.course),zip:irn?irnZip:null}:
        kind==="materialien"?{...base,intro:"",
          documents:irn&&!realIrnMaterials?[]:
            documentsOf(base.course).filter(d=>d.dl===number),zip:irn?irnZip:null,
          sections:[{title:"DL "+number,
          markdown:base.course==="bok/4-klasse"||realIrnMaterials&&base.course==="wrd/4-klasse"&&number>=irnStart?
            materialFor(number,base.course):"## Doppellektion "+number+"\n\nMaterial für DL "+number+
            "\n\n[Studio](studio/) · [Notebook](../lab/index.html?path=portal/basis_neuron.ipynb)"+
            " · [Lösung](materialien/downloads/Arbeitsblatt_Perzeptron_Lsg.md)"}]}:
        {...base,entries:[{field:"sample_"+number,question:"Welche Beobachtung gehört zu DL "+number+"?",
          questionFound:number!==8,questionSource:number===8?"thema":"original",answer:"Die Musterlösung zu DL "+number,
          courseLink:"https://example.org/course#lesson"+number}],
          notes:[{title:"Fachlicher Hinweis DL "+number,markdown:"**Fachlicher Hintergrund**"}]};
      res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify(data));return;
    }
    if(url.pathname==="/teacher-theme.css"){
      const course=url.searchParams.get("course");
      res.writeHead(200,{"Content-Type":"text/css"}).end(
        teacherThemeStylesheet(teacherCourses,course));
      return;
    }
    const files={"/teacher.js":"shared/portal/admin/teacher.js","/teacher.css":"shared/portal/admin/teacher.css",
      "/markdown-it.min.js":"shared/portal/admin/markdown-it.min.js"};
    if(files[url.pathname]){
      const file=path.join(ROOT,files[url.pathname]);
      res.writeHead(200,{"Content-Type":url.pathname.endsWith(".css")?"text/css":"text/javascript"});
      fs.createReadStream(file).pipe(res);return;
    }
    res.writeHead(404).end();
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin="http://127.0.0.1:"+server.address().port;
  let browser;
  try{
    browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
    const page=await browser.newPage({viewport:{width:1300,height:900}});
    await page.route("https://fachschaft-informatik-kst.github.io/ki-unterricht/bok/4-klasse/grafiken/dl01_*.jpg",
      route=>route.fulfill({contentType:"image/jpeg",body:fs.readFileSync(path.join(
        ROOT,"kurse/bok/4-klasse/assets/grafiken",new URL(route.request().url()).pathname.split("/").pop()))}));
    await page.goto(origin+"/teacher/bok/4-klasse/planung?dl=3");
    await page.locator(".lesson-heading h2").waitFor();
    assert.match(await page.locator(".lesson-heading h2").innerText(),/DL 03 · Ein Neuron/);
    assert.equal(await page.locator("#teacherCourseSelect").inputValue(),"bok/4-klasse");
    assert.equal(await page.locator("#teacherCourseSelect option").count(),3);
    assert.equal(await page.locator('#teacherCourseSelect option:disabled').count(),0);
    // IRN-Kurse haben keinen Lehrpersonenbereich und fehlen in der Auswahl.
    assert.doesNotMatch(await page.locator("#teacherCourseSelect").innerText(),/IRN/);
    assert.match(await page.locator(".course-picker-note").innerText(),/in Vorbereitung/);
    assert.match(await page.locator(".course-context").innerText(),/BOK · 4. Klasse/);

    assert.equal(await page.locator("#lessonNav a").count(),10);
    assert.equal(await page.locator("#lessonNav a[aria-current=page]").count(),1);
    assert.match(await page.locator("#lessonNav a[aria-current=page]").innerText(),/Ein Neuron/);
    for(const kind of ["wer-l","wer-e","wer-t","wer-k","wer-r"]){
      const row=page.locator(".phase-table tr."+kind);
      assert.equal(await row.count(),1,"Missing role row "+kind);
      const bg=await row.locator("td").first().evaluate(el=>getComputedStyle(el).backgroundColor);
      assert.notEqual(bg,"rgb(255, 255, 255)","Colored role must be visible: "+kind);
      assert.notEqual(bg,"rgba(0, 0, 0, 0)");
    }
    assert.equal(await page.locator(".role-legend span").count(),5);
    const planDoc=page.locator(".phase-table th.phase .phase-doc-link");
    assert.equal(await planDoc.count(),0,"BOK AVIVA has no per-phase Word downloads");
    const lessonHtml=page.locator(".aviva-content .intro-note a[href$='course=bok%2F4-klasse']");
    assert.equal(await lessonHtml.count(),1,"AVIVA provides one HTML handout for the entire DL");
    assert.match(await lessonHtml.getAttribute("href"),/DL03_Arbeitsmaterial\.html/);
    await page.locator("#lessonNav a[data-dl='6']").click();
    await page.locator(".lesson-heading h2").filter({hasText:"DL 06"}).waitFor();
    assert.match(page.url(),/dl=6/);
    assert.match(await page.locator("#lessonNav a[aria-current=page]").innerText(),/Modellvergleich/);
    await page.locator('.area-nav a[href*="/materialien"]').click();
    await page.locator(".lesson-heading h2").filter({hasText:"DL 06"}).waitFor();
    assert.match(await page.locator(".materials-content").innerText(),/A und B vergleichen/);
    assert.equal(await page.locator(".material-phase").count(),5);
    await page.locator('.area-nav a[href*="/musterloesungen"]').click();
    await page.locator(".lesson-heading h2").filter({hasText:"DL 06"}).waitFor();
    assert.match(await page.locator(".solution-question").innerText(),/Welche Beobachtung gehört zu DL 6/);
    assert.match(await page.locator(".sample-answer").innerText(),/Musterlösung zu DL 6/);
    assert.equal(await page.locator(".solution-meta code").innerText(),"sample_6");
    await page.locator("#lessonNav a[data-dl='8']").click();
    await page.locator(".lesson-heading h2").filter({hasText:"DL 08"}).waitFor();
    assert.match(await page.locator(".solution-question").innerText(),/DL 8/);
    assert.match(await page.locator(".solution-meta span").innerText(),/Thema \/ Teilaufgabe/i);
    assert.equal(await page.locator(".question-source a").count(),1);
    assert.equal(await page.locator(".question-hint").count(),0);
    assert.doesNotMatch(await page.locator("#teacherContent").innerText(),/Der genaue Wortlaut wurde nicht eindeutig erkannt/);

    await page.goto(origin+"/teacher/bok/4-klasse/materialien?dl=1");
    for(let number=1;number<=10;number++){
      if(number!==1)await page.locator("#lessonNav a[data-dl='"+number+"']").click();
      await page.waitForFunction(n=>document.querySelector(".lesson-heading h2")?.textContent.includes(
        "DL "+String(n).padStart(2,"0")),number);
      assert.equal(await page.locator(".material-phase").count(),5,"Five AVIVA cards for DL "+number);
      assert.equal(await page.locator(".material-phase-nav a").count(),5);
      const htmlBar=page.locator(".material-documents .material-phase-download");
      assert.equal(await htmlBar.count(),1,"BOK4 material kit offers one HTML document per DL");
      assert.match(await htmlBar.first().getAttribute("href"),new RegExp("DL"+String(number).padStart(2,"0")+"_Arbeitsmaterial\\.html"));
      assert.deepEqual(await page.locator(".material-phase-label").allTextContents(),
        materialLessons[number-1].phases.map(p=>p.phase+" · "+p.minutes+" Min."));
      // A valid lesson may refer to its worksheet instead of embedding a second table.
      assert.equal(await page.locator(".materials-workshop").count(),1);
      if(number===1){
        assert.match(await page.locator(".materials-workshop").innerText(),/Fünf Wenn-dann-Regeln/);
        assert.equal(await page.locator(".material-gallery img").count(),2);
        await page.waitForFunction(()=>[...document.querySelectorAll(".material-gallery img")]
          .every(image=>image.complete&&image.naturalWidth>0));
        assert.equal(await page.locator('a[href$="dl01_intelligenz_regeln.pdf"]').count(),0);
        await page.setViewportSize({width:390,height:844});
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,
          "Material cards must not overflow on mobile");
        await page.emulateMedia({media:"print"});
        assert.equal(await page.locator(".material-phase-nav").isVisible(),false);
        assert.equal(await page.locator(".material-phase").first().isVisible(),true);
        await page.emulateMedia({media:"screen"});
        await page.setViewportSize({width:1300,height:900});
      }
    }

    await page.goto(origin+"/teacher/bok/4-klasse/musterloesungen?dl=8");
    await page.locator(".lesson-heading h2").waitFor();

    // Switching courses must retain the material area, but start at DL 01
    // because DL numbers refer to different content in another course.
    await page.locator("#teacherCourseSelect").selectOption("bok/1-klasse");
    await page.waitForURL("**/teacher/bok/1-klasse/musterloesungen?dl=1");
    await page.locator(".lesson-heading h2").filter({hasText:"DL 01"}).waitFor();
    assert.equal(await page.locator("#teacherCourseSelect").inputValue(),"bok/1-klasse");
    assert.match(await page.locator(".course-context").innerText(),/BOK · 1. Klasse/);
    assert.equal(await page.locator("#lessonNav a[aria-current=page]").count(),1);
    const accent=await page.locator("body").evaluate(el=>getComputedStyle(el).getPropertyValue("--accent").trim());
    assert.equal(accent,"#3653a3","Selected course should have the registry accent");
    await page.locator("#teacherCourseSelect").selectOption("wrd/4-klasse");
    await page.waitForURL("**/teacher/wrd/4-klasse/musterloesungen?dl=1");
    await page.locator(".lesson-heading h2").filter({hasText:"DL 01"}).waitFor();
    assert.equal(await page.locator("#teacherCourseSelect").inputValue(),"wrd/4-klasse");
    assert.match(await page.locator(".course-context").innerText(),/WRD · 4. Klasse/);
    const irnAccent=await page.locator("body").evaluate(el=>getComputedStyle(el).getPropertyValue("--accent").trim());
    assert.equal(irnAccent,irnTheme);
    await page.locator('.area-nav a[href*="/materialien"]').click();
    await page.locator(".materials-content").waitFor();
    const site="https://fachschaft-informatik-kst.github.io/ki-unterricht/";
    assert.equal(await page.locator(".material-phase").count(),0,
      "Legacy material without phase headings must remain readable");
    assert.equal(await page.getByRole("link",{name:"Studio",exact:true}).getAttribute("href"),site+"wrd/4-klasse/studio/");
    const notebook=new URL(await page.getByRole("link",{name:"Notebook",exact:true}).getAttribute("href"));
    assert.equal(notebook.searchParams.get("path"),"portal/wrd/4-klasse/basis_neuron.ipynb");
    const solution=await page.getByRole("link",{name:"Lösung",exact:true}).getAttribute("href");
    assert.equal(new URL(solution,page.url()).searchParams.get("course"),"wrd/4-klasse");

    realIrnMaterials=true;
    await page.reload();
    // DL 01 (theory page without plan) keeps its place in the navigation and opens empty.
    await page.locator("#lessonNav a[data-dl='1']").click();
    await page.waitForFunction(()=>document.querySelector(".lesson-heading h2")?.textContent.includes("DL 01"));
    assert.match(await page.locator("#teacherContent").innerText(),/nichts hinterlegt/);
    assert.equal(await page.locator(".material-phase").count(),0);
    for(let number=irnStart;number<=10;number++){
      await page.locator("#lessonNav a[data-dl='"+number+"']").click();
      await page.waitForFunction(n=>document.querySelector(".lesson-heading h2")?.textContent.includes(
        "DL "+String(n).padStart(2,"0")),number);
      assert.equal(await page.locator(".material-phase").count(),5,"IRN4 phase cards for DL "+number);
      assert.deepEqual(await page.locator(".material-phase-label").allTextContents(),
        irnLessons[number-irnStart].phases.map(p=>p.phase+" · "+p.minutes+" Min."));
      const downloads=page.locator(".material-phase .material-phase-heading .material-phase-download");
      assert.equal(await downloads.count(),5,"Every IRN4 phase needs its Word document in DL "+number);
      for(let phase=1;phase<=5;phase++){
        const href=decodeURIComponent(await downloads.nth(phase-1).getAttribute("href"));
        assert(href.startsWith("/teacher/dokumente/DL"+String(number).padStart(2,"0")+"_"+phase+"_"),href);
        assert(href.endsWith(".docx?course=wrd/4-klasse"),href);
      }
      if(number===irnStart){
        // The download sits in the top-right corner of its phase card.
        const card=await page.locator(".material-phase").first().boundingBox();
        const link=await downloads.first().boundingBox();
        const title=await page.locator(".material-phase-heading h3").first().boundingBox();
        assert(link.x+link.width>card.x+card.width-60,"Download must be right-aligned in the phase");
        assert(link.y<title.y+title.height,"Download must be at the top of the phase");
        assert(await downloads.first().isVisible());
        assert.equal(await page.locator(".material-phase-index").first().evaluate(
          el=>getComputedStyle(el).backgroundColor),
          "rgb("+irnTheme.slice(1).match(/../g).map(value=>parseInt(value,16)).join(", ")+")");
      }
    }
    // First-year BOK material has no phase sections: one top-right HTML document for the whole DL.
    await page.goto(origin+"/teacher/bok/1-klasse/materialien?dl=3");
    await page.locator(".material-documents").waitFor();
    const bar=page.locator(".material-documents .material-phase-download");
    assert.equal(await bar.count(),1,"One handout for all five AVIVA phases");
    assert.match(await bar.first().innerText(),/Arbeitsblatt/);
    const section=await page.locator(".materials-content").boundingBox();
    const barBox=await page.locator(".material-documents").boundingBox();
    assert(barBox.x+barBox.width>section.x+section.width-60&&barBox.y<section.y+80,
      "Document bar must sit in the top-right corner of the material section");
    assert.match(decodeURIComponent(await bar.first().getAttribute("href")),
      /^\/teacher\/dokumente\/DL03_Arbeitsmaterial\.html\?course=bok\/1-klasse$/);

    // «Alle Dokumente»: overview of every generated file and one ZIP download.
    await page.goto(origin+"/teacher/wrd/4-klasse/materialien?dl="+irnStart);
    await page.locator(".material-phase-download").first().waitFor();
    await page.setViewportSize({width:1300,height:900});
    assert.equal(await page.locator(".area-nav a").count(),4);
    await page.locator('.area-nav a[href*="/dokumente"]').click();
    await page.locator(".zip-download").waitFor();
    assert.match(await page.locator(".area-nav a[aria-current=page]").innerText(),/Alle Dokumente/);
    // Every DL appears, also those without documents (DL 01 has none in IRN).
    assert.equal(await page.locator(".document-group").count(),10);
    assert.equal(await page.locator(".document-group-empty").count(),10-new Set(irnDocuments.map(d=>d.dl)).size);
    assert.equal(await page.locator(".document-list a").count(),irnDocuments.length);
    assert.equal(irnDocuments.length,5*(11-irnStart));
    assert.match(await page.locator(".zip-download").innerText(),/Alle Dokumente als ZIP herunterladen/);
    const zipBox=await page.locator(".zip-download").boundingBox();
    assert(zipBox.y<500,"ZIP download must be visible without scrolling");
    const [zipDownload]=await Promise.all([page.waitForEvent("download"),page.locator(".zip-download").click()]);
    assert.equal(zipDownload.suggestedFilename(),documentIndex.zip.file);
    const [docDownload]=await Promise.all([page.waitForEvent("download"),
      page.locator("#dokumente-dl-3 .document-list a").first().click()]);
    assert.equal(docDownload.suggestedFilename(),"DL03_1_Ankommen.docx");
    for(let i=0;i<20&&!wordLinkRequests.includes("wrd/4-klasse|DL03_1_Ankommen.docx");i++)
      await new Promise(resolve=>setTimeout(resolve,100));
    assert(wordLinkRequests.includes("wrd/4-klasse|DL03_1_Ankommen.docx"),
      "A document click must request the signed Word link");
    assert.equal(wordLinkRequests.filter(r=>r.endsWith(".zip")).length,0,"The ZIP is only downloaded");
    assert.match(await page.locator("#dokumente-dl-3 .document-list a").first().getAttribute("title"),/in Word öffnen/);
    await page.locator("#lessonNav a[data-dl='7']").click();
    await page.locator("#dokumente-dl-7.is-selected").waitFor();
    await page.waitForFunction(()=>Math.abs(document.getElementById("dokumente-dl-7").getBoundingClientRect().top)<80);
    await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,
      "Document overview must not overflow on mobile");
    await page.locator("#teacherCourseSelect").selectOption("bok/4-klasse");
    await page.waitForURL("**/teacher/bok/4-klasse/dokumente?dl=1");
    await page.locator(".lesson-heading h2").filter({hasText:"Arbeitsmaterial pro Doppellektion"}).waitFor();
    assert.equal(await page.locator(".document-group").count(),10,"One BOK4 HTML document for each DL");
    assert.equal(await page.locator(".document-group a.document-group-link[href$='course=bok%2F4-klasse']").count(),10);
    // The fixture may still use the legacy index without solutions; when listed, links must be separate.
    await page.goto(origin+"/teacher/wrd/4-klasse/materialien?dl="+irnStart);
    await page.locator(".material-phase-download").first().waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,
      "Phase download must not overflow on mobile");
    assert.equal(await page.locator(".lesson-link").count(),10);
    assert(await page.locator(".lesson-sidebar").isVisible(),"Mobile DL navigation must remain visible");
    // Render the actual BOK worksheets with Chromium's print media, not the teacher portal.
    // Check A4, no web navigation and no horizontal overflow; page counts are advisory.
    const printPage=await browser.newPage({viewport:{width:673,height:1010}});
    await printPage.emulateMedia({media:"print"});
    const pageCounts=[];
    for(const grade of [1,4]){
      const dir=path.join(ROOT,"kurse","bok",grade+"-klasse","lehrperson","dokumente");
      for(const file of fs.readdirSync(dir).filter(f=>f.endsWith("_Arbeitsmaterial.html"))){
        await printPage.setContent(fs.readFileSync(path.join(dir,file),"utf8"));
        assert.equal(await printPage.locator("a, nav, script").count(),0,file+" must be print-first");
        assert(await printPage.locator(".exercise").count()>0,file+" must have exercises");
        assert.equal(await printPage.locator(".context").count(),await printPage.locator(".exercise").count(),file+" must include lesson context");
        await printPage.waitForFunction(()=>[...document.querySelectorAll("figure img")].every(img=>img.complete&&img.naturalWidth>0),null,{timeout:5000});
        assert(await printPage.locator("figure img").evaluateAll(images=>images.every(img=>img.src.startsWith("data:image/svg+xml")&&img.getBoundingClientRect().width>0)),file+" must embed the original course images offline");

        assert(await printPage.locator(".answer .line").count()>0,file+" must provide writing space");
        assert(await printPage.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),
          file+" must fit the A4 text width");
        const pdf=await printPage.pdf({preferCSSPageSize:true,displayHeaderFooter:false});
        const pages=(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length;
        assert(pages>0,file+" must print at least one page");
        const mediaBox=/\/MediaBox\s*\[0\s+0\s+([\d.]+)\s+([\d.]+)\]/.exec(pdf.toString("latin1"));
        assert(mediaBox&&Math.abs(Number(mediaBox[1])-595)<2&&Math.abs(Number(mediaBox[2])-842)<2,
          file+" must print in A4 portrait format");
        pageCounts.push(grade+"-"+file.slice(2,4)+": "+pages);
      }
    }
    await printPage.close();
    console.log("PASS BOK worksheet A4 print rendering: "+pageCounts.join(", "));
    console.log("PASS teacher browser: course switch, DL navigation, AVIVA role colors, kit and precise solutions");
  }finally{
    if(browser)await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(err=>{console.error(err);process.exitCode=1;});
