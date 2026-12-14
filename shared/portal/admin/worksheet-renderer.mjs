function esc(value){return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function tableWidthsValid(table){
  return table.widths===undefined||(Array.isArray(table.widths)&&table.widths.length===table.head.length&&
    table.widths.every(w=>Number.isInteger(w)&&w>0&&w<=100)&&table.widths.reduce((sum,w)=>sum+w,0)===100);
}
function renderTable(table,answers){
  if(!table)return "";
  if(!Array.isArray(table.head)||!table.head.length||!table.rows?.length||table.rows.some(row=>row.length!==table.head.length)||!tableWidthsValid(table))
    throw Error("Ungültige Arbeitstabelle");
  const cols=table.widths?'<colgroup>'+table.widths.map(w=>'<col style="width:'+w+'%">').join("")+'</colgroup>':"";
  return '<table>'+cols+'<thead><tr>'+table.head.map(x=>'<th scope="col">'+esc(x)+'</th>').join("")+
    '</tr></thead><tbody>'+table.rows.map((row,r)=>'<tr>'+row.map((x,c)=>'<td'+(x===""?' class="blank"':'')+'>'+(x===""&&answers?.[r]?.[c]?'<span class="solution-value">'+esc(answers[r][c])+'</span>':esc(x))+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
}
// Only translate wording in the worksheet copy; course artwork and layout remain unchanged.
function germanGraphic(svg){
  const words=text=>text.replace(/\bLabels\b/g,"Klassen").replace(/\bLabel\b/g,"Klasse")
    .replace(/\bMobileNet\b/g,"Merkmalsnetz")
    .replace(/\bOpacity\b/g,"Undurchsichtig").replace(/\bScale\b/g,"Reichweite")
    .replace(/\bDamage\b/g,"Schaden").replace(/\bWMD\b/g,"Alle drei")
    .replace(/\bJob\b/g,"Arbeit");
  return svg.replace(/(<(?:text|title|desc)\b[^>]*>)([\s\S]*?)(<\/(?:text|title|desc)>)/g,(_,start,text,end)=>start+words(text)+end);
}
function renderMathFormulas(formulas,labels=[],legend=[]){
  if(!formulas?.length)return "";
  const math=value=>esc(value).replace(/_\{([^{}]+)\}/g,"<sub>$1</sub>");
  const rows=formulas.map((x,i)=>labels[i]?'<div style="display:flex;align-items:baseline;flex-wrap:wrap;gap:0 3mm;margin:0.6mm 0"><strong style="flex:0 0 49mm;font:600 10pt/1.4 Calibri,Arial,sans-serif;color:var(--accent)">'+esc(labels[i])+'</strong><span>'+math(x)+'</span></div>':'<div>'+math(x)+'</div>').join("");
  const definitions=legend.length?'<div style="margin-top:2mm;padding-top:1.5mm;border-top:.5pt solid var(--line);font:10pt/1.4 Calibri,Arial,sans-serif"><strong>Zeichen und Bedeutung</strong><dl style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,57mm),1fr));gap:0.8mm 4mm;margin:1mm 0 0">'+legend.map(entry=>{const [symbol,...description]=entry.split(" | ");return '<div style="display:flex;align-items:baseline;gap:2mm"><dt style="flex:0 0 19mm;font-family:Cambria Math,Georgia,serif;font-weight:600">'+math(symbol)+'</dt><dd style="margin:0">'+esc(description.join(" | "))+'</dd></div>';}).join("")+'</dl></div>':"";
  return '<div class="formulas" style="font-family:Cambria Math,Georgia,serif;font-size:12pt;font-weight:normal;line-height:1.7">'+rows+definitions+'</div>';
}
// Worked drawings add an overlay to the original SVG only in the teacher copy.
function solutionGraphic(svg,file){
  const label=(x,y,text,size=11)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" font-size="'+size+'" font-weight="600" fill="#174a91">'+esc(text)+'</text>';
  const cross=(x,y)=>'<path d="M'+(x-5)+' '+(y-5)+'l10 10m0 -10l-10 10" stroke="#b91c1c" stroke-width="3" fill="none"/>';
  const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="#2563eb"/>';
  let overlay="";
  if(file==="or_xor_trennraetsel.svg"){
    overlay='<g transform="translate(260 0)"><path d="M42 28H108L220 140V174H154L42 62Z" fill="#2563eb" fill-opacity=".10"/><path d="M42 62L154 174" stroke="#16805b" stroke-width="2.5" fill="none"/><path d="M108 28L220 140" stroke="#9a6700" stroke-width="2.5" stroke-dasharray="6 3" fill="none"/>'+label(44,82,"OR: Ja ↗",10)+label(147,32,"NAND: Ja ↙",10)+label(107,109,"Ja-Streifen",10)+'</g>';
  }else if(file==="netz_zwei_grenzen_arbeitsblatt.svg"){
    overlay='<path d="M381 165L451 165M501 157L573 134" stroke="#174a91" stroke-width="4" fill="none"/><g><rect x="292" y="211" width="374" height="24" fill="#fff"/><g fill="#174a91" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="600"><text x="355" y="229">Eingabeschicht</text><text x="477" y="229">Zwischenschicht</text><text x="602" y="229">Ausgabeschicht</text></g></g>';
  }else if(file==="or_nand_zeichengitter.svg"){
    overlay='<g transform="translate(0 17)"><path d="M48 170L118 240" stroke="#16805b" stroke-width="2.5" fill="none"/>'+cross(60,228)+dot(60,136)+dot(152,228)+dot(152,136)+label(68,177,"(0; 0,5)",10)+label(111,220,"(0,5; 0)",10)+label(173,65,"Ja ↗")+'</g><g transform="translate(300 17)"><path d="M48 78L210 240" stroke="#16805b" stroke-width="2.5" fill="none"/>'+dot(60,228)+dot(60,136)+dot(152,228)+cross(152,136)+label(65,85,"(0; 1,5)",10)+label(202,220,"(1,5; 0)",10)+label(80,207,"Ja ↙")+'</g>';
  }else if(file==="xor_gitter.svg"){
    overlay='<g><path d="M40 118L168 246" stroke="#16805b" stroke-width="2.5" fill="none"/><path d="M120 38L248 166" stroke="#9a6700" stroke-width="2.5" stroke-dasharray="6 3" fill="none"/>'+label(43,110,"OR: Ja ↗")+label(153,114,"NAND: Ja ↙")+'</g>';
  }
  return overlay?svg.replace(/<\/svg>\s*$/,'<g id="musterloesung">'+overlay+'</g></svg>'):svg;
}
function renderContext(context,readGraphic,preserveGraphic=false,withSolution=false){
  if(!context||!context.title||!context.text)throw Error("Fachlicher Kontext fehlt");
  const formulas=context.formulas?.length?'<div class="formulas">'+context.formulas.map(x=>'<div>'+esc(x)+'</div>').join("")+'</div>':"";
  const flow=context.flow?.length?'<div class="flow">'+context.flow.map((x,i)=>(i?'<span class="arrow" aria-hidden="true">→</span>':'')+'<span class="step">'+esc(x)+'</span>').join("")+'</div>':"";
  let figure="";
  if(context.figure){
    const {file,caption}=context.figure;
    if(!/^[a-z0-9_]+\.svg$/.test(file)||!caption)throw Error("Ungültige Kursgrafik: "+file);
    const original=readGraphic(file).trim();
    const baseSvg=preserveGraphic?original:germanGraphic(original);
    const svg=withSolution?solutionGraphic(baseSvg,file):baseSvg;
    if(!svg.startsWith("<svg")||/<(?:script|foreignObject)\b/i.test(svg))throw Error("Ungültige SVG-Grafik: "+file);
    figure='<figure><img src="data:image/svg+xml;charset=utf-8,'+esc(encodeURIComponent(svg))+'" alt="'+esc(caption)+'"><figcaption>'+esc(caption)+'</figcaption></figure>';
  }
  return '<aside class="context"><h3>'+esc(context.title)+'</h3><p>'+esc(context.text)+'</p>'+
    (context.mathLegend?.length?formulas+renderMathFormulas(context.mathFormulas,context.mathLabels,context.mathLegend)+(context.explanation?'<p class="explanation" style="margin-top:1.5mm">'+esc(context.explanation)+'</p>':""):(context.explanation?'<p class="explanation">'+esc(context.explanation)+'</p>':"")+formulas+renderMathFormulas(context.mathFormulas,context.mathLabels))+flow+figure+'</aside>';
}
function renderSubtasks(subtasks,answers=[]){
  return (subtasks??[]).map((part,k)=>'<div style="break-inside:avoid;page-break-inside:avoid;margin-top:3mm"><h3 style="font-size:11pt;margin:0">'+esc(part.title)+'</h3>'+renderTable(part.table,answers[k])+'</div>').join("");
}
function renderTask(task,i,readGraphic,preserveGraphic=false,solution){
  const answer=typeof solution==="string"?{text:solution}:solution;
  const tables=task.table?[task.table]:(task.subtasks??[]).map(p=>p.table);
  if(answer?.tables){
    if(answer.tables.length!==tables.length||answer.tables.some((rows,k)=>rows.length!==tables[k].rows.length||rows.some((row,r)=>row.length!==tables[k].head.length||row.some((value,c)=>tables[k].rows[r][c]!==""&&value!==""))))
      throw Error("Lösungszellen passen nicht zur Tabelle: "+task.title);
  }
  if(!task.title||!task.prompt||!Number.isInteger(task.lines??0)||(task.lines??0)<0||(task.lines??0)>8)
    throw Error("Ungültiger Auftrag: "+task.title);
  const checks=task.checks?.length?'<ul class="checks">'+task.checks.map(x=>'<li><span class="checkbox" aria-hidden="true">'+(answer?'✓':'')+'</span>'+esc(x)+'</li>').join("")+'</ul>':"";
  const lines=answer?((answer.text||task.checks?.length)?'<div class="answer solution-answer" style="min-height:'+((task.lines??0)*7)+'mm">'+(task.checks?.length?'<p class="solution-value">Sollzustand der Kontrollliste (keine Bestätigung einer tatsächlichen Abgabe).</p>':'')+(answer.text?'<p class="solution-value">'+esc(answer.text)+'</p>':'')+'</div>':''):task.lines?'<div class="answer" aria-label="Platz für handschriftliche Antworten">'+Array.from({length:task.lines},()=>'<div class="line"></div>').join("")+'</div>':"";
  return '<section class="exercise"><h2><span class="number">'+(i+1)+'.</span> '+esc(task.title)+'</h2>'+renderContext(task.context,readGraphic,preserveGraphic,!!answer)+'<p class="task"><strong>Auftrag:</strong> '+esc(task.prompt)+'</p>'+renderTable(task.table,answer?.tables?.[0])+renderSubtasks(task.subtasks,answer?.tables)+checks+lines+'</section>';
}
const CSS="*{box-sizing:border-box}\n:root{--accent:#076959;--ink:#182b31;--muted:#55656a;--line:#cbd5d4;--soft:#edf5f1}\nhtml{background:#f5f4ee;color:var(--ink)}\nbody{margin:0;font:11pt/1.4 Calibri,Arial,Helvetica,sans-serif}\nmain{width:210mm;max-width:100%;margin:12px auto 24px;padding:14mm 16mm;background:#fff;box-shadow:0 2px 14px #0001}\nheader{margin-bottom:5mm;border-bottom:1pt solid var(--accent);padding-bottom:3mm}\n.meta{display:flex;justify-content:space-between;gap:3mm;border-bottom:.6pt solid var(--line);padding-bottom:2mm;font-size:9pt;color:var(--muted);font-weight:600}\nh1{color:var(--accent);font-size:21pt;line-height:1.16;letter-spacing:-.2pt;margin:4mm 0}\n.identity{display:grid;grid-template-columns:2fr 1fr;gap:9mm;font-size:10pt;margin-bottom:3mm}\n.identity>div{display:flex;align-items:baseline;gap:2mm}\n.identity span{border-bottom:.65pt solid #777;flex:1;height:4mm}\n.hint{font-size:9.5pt;line-height:1.35;color:var(--muted);margin:0}\n.exercise{margin:0 0 5mm;padding:3mm 4mm;border:.6pt solid var(--line);border-radius:2mm;break-inside:avoid;page-break-inside:avoid}\nh2{color:var(--accent);font-size:13pt;line-height:1.25;margin:0 0 2mm;break-after:avoid;page-break-after:avoid}\n.number{font-weight:700}\n.exercise p{margin:0 0 2mm;orphans:3;widows:3;overflow-wrap:break-word}\n.context{border-left:2pt solid var(--accent);background:var(--soft);padding:2mm 3mm;margin:0 0 3mm;break-inside:avoid;font-size:10pt}\n.context h3{font-size:10pt;color:var(--accent);margin:0 0 1mm;font-weight:700}\n.context p:last-child{margin-bottom:0}\n.formulas{margin:1.5mm 0 0;padding:1.5mm 2mm;background:#fff;border:.5pt solid var(--line);font-size:10.5pt;font-weight:700;line-height:1.5;overflow-wrap:anywhere}\n.flow{display:flex;align-items:center;gap:1.5mm;margin:2mm 0 0;font-size:9.5pt}\n.step{flex:1;text-align:center;border:.65pt solid var(--line);background:#fff;border-radius:1mm;padding:1.5mm;overflow-wrap:anywhere}\n.arrow{color:var(--accent);font-weight:bold}\nfigure{margin:2mm 0 0;text-align:center;break-inside:avoid}\nfigure img{display:block;width:100%;height:auto;max-height:68mm;object-fit:contain;margin:0 auto}\nfigcaption{font-size:8.5pt;color:var(--muted);line-height:1.25;margin-top:1mm;text-align:left}\ntable{width:100%;border-collapse:collapse;table-layout:fixed;margin:2mm 0 2mm;font-size:10pt}\nth,td{border:.65pt solid #849492;text-align:left;vertical-align:top;padding:1.7mm 2mm;overflow-wrap:break-word}\nth{font-weight:700;background:var(--soft);color:var(--ink)}td{height:8mm}td.blank{height:11mm}\nthead{display:table-header-group}tr{break-inside:avoid;page-break-inside:avoid}\n.answer{margin:1mm 0 0;break-inside:avoid}\n.solution-value{color:#174a91;font-weight:600;white-space:pre-wrap;overflow-wrap:anywhere}\n.solution-answer{border-bottom:.5pt solid #9ca8a7;padding:1mm 0}\n.solution-answer p:last-child{margin-bottom:0}\n.line{height:7mm;border-bottom:.5pt solid #9ca8a7}\n.checks{list-style:none;margin:2mm 0 1mm;padding:0;font-size:10pt}\n.checks li{display:flex;gap:2mm;margin:1.5mm 0;break-inside:avoid}\n.checkbox{flex:0 0 3mm;width:3mm;height:3mm;border:.65pt solid #444;margin-top:.6mm}\n@page{size:A4;margin:14mm 15mm}\n@media print{html,body{background:#fff;color:#111}main{width:auto;max-width:none;padding:0;margin:0;box-shadow:none}.exercise{break-inside:avoid;page-break-inside:avoid;border-radius:0}.context{background:#fff}.formulas,.step{background:#fff}h1,h2,h3{break-after:avoid}table{break-inside:avoid}figure img{max-height:68mm}th{background:#fff}}\n@media screen and (max-width:650px){main{padding:8mm 5mm;margin:0 auto}.meta{flex-wrap:wrap}.identity{gap:4mm}h1{font-size:17pt}table{font-size:9pt}th,td{padding:1mm}.exercise{padding:2mm}.flow{flex-wrap:wrap}}";

function documentHtml(lesson,number,grade,tasks,readGraphic,solutions){
  if(!Array.isArray(tasks)||!tasks.length)throw Error("Arbeitsblatt fehlt: "+lesson.id);
  const title="DL "+String(number).padStart(2,"0")+" · "+(solutions?"Musterlösung · ":"")+lesson.title;
  const accent=grade===1?":root{--accent:#3653a3;--soft:#edf1fb}":"";
  return '<!doctype html>\n<html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+esc(title)+'</title><style>'+CSS+accent+'</style></head><body><main>'+
    '<header><div class="meta"><span>Informatik · Künstliche Intelligenz · '+grade+'. Klasse</span><span>'+(solutions?"Musterlösung ":"Arbeitsblatt ")+String(number).padStart(2,"0")+'</span></div>'+
    '<h1>'+esc(lesson.title)+'</h1><div class="identity"><div>Name: <span></span></div><div>Datum: <span></span></div></div>'+
    '</header>'+
    tasks.map((task,i)=>renderTask(task,i,readGraphic,lesson.id==="04",solutions?.[i])).join("\n")+'</main></body></html>\n';
}
function solutionHtml(lesson,number,grade,tasks,solutions,readGraphic){
  if(!Array.isArray(solutions)||solutions.length!==tasks.length)throw Error("Musterlösung fehlt: "+lesson.id);
  validateWorksheetSource({[lesson.id]:solutions},true);
  return documentHtml(lesson,number,grade,tasks,readGraphic,solutions);
}

export {documentHtml,solutionHtml};
export function validateWorksheetSource(data,solutions=false){
  if(!data||typeof data!=="object"||Array.isArray(data)||!Object.keys(data).length)throw Error("Arbeitsblatt-Datei ungültig.");
  const str=(v,optional=false)=>typeof v==="string"&&(optional||v.trim().length>0)&&v.length<=20000;
  const strings=(v,optional=false)=>Array.isArray(v)&&v.every(x=>str(x,optional));
  for(const [id,tasks] of Object.entries(data)){
    if(!/^[a-z0-9-]+$/.test(id)||!Array.isArray(tasks)||!tasks.length||tasks.length>40)throw Error("Ungültige Arbeitsblatt-Lektion: "+id);
    if(solutions){
      if(!tasks.every(x=>str(x)||(x&&typeof x==="object"&&!Array.isArray(x)&&str(x.text,true)&&Array.isArray(x.tables)&&x.tables.length&&x.tables.every(rows=>Array.isArray(rows)&&rows.length&&rows.every(row=>strings(row,true)&&row.length))&&(x.text.trim()||x.tables.some(rows=>rows.some(row=>row.some(v=>v.trim())))))))throw Error("Musterlösungen fehlen: "+id);
      continue;
    }
    for(const t of tasks){
      const c=t?.context;
      if(!str(t?.title)||!str(t?.prompt)||!c||!str(c.title)||!str(c.text)||!str(c.explanation)||!Number.isInteger(t.lines??0)||(t.lines??0)<0||(t.lines??0)>8)throw Error("Ungültiger Auftrag: "+id);
      for(const key of ["formulas","mathFormulas","mathLabels","mathLegend","flow"])if(c[key]!==undefined&&!strings(c[key]))throw Error("Ungültige Erklärung: "+id);
      if(c.mathLabels!==undefined&&(!c.mathFormulas||c.mathLabels.length!==c.mathFormulas.length))throw Error("Formelbeschriftungen passen nicht: "+id);
      if(c.mathLegend!==undefined&&(!c.mathFormulas||c.mathLegend.some(x=>!x.includes(" | ")||!x.split(" | ").every(y=>y.trim()))))throw Error("Symbollegende ungültig: "+id);
      if(t.checks!==undefined&&!strings(t.checks))throw Error("Ungültige Kontrollliste: "+id);
      if(c.figure&&(!/^[a-z0-9_]+\.svg$/.test(c.figure.file)||!str(c.figure.caption)))throw Error("Ungültige Kursgrafik: "+id);
      const validTable=table=>table&&strings(table.head)&&table.head.length&&Array.isArray(table.rows)&&table.rows.length&&table.rows.every(row=>strings(row,true)&&row.length===table.head.length)&&tableWidthsValid(table);
      if(t.table&&!validTable(t.table))throw Error("Ungültige Tabelle: "+id);
      if(t.subtasks!==undefined&&(t.table||!Array.isArray(t.subtasks)||!t.subtasks.length||t.subtasks.length>12||t.subtasks.some(part=>!str(part?.title)||!validTable(part.table))))throw Error("Ungültige Unteraufgaben: "+id);
    }
  }
  return data;
}
