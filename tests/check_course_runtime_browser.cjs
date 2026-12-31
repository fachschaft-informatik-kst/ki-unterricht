/* Real Python startup must work on every course-scoped notebook route. */
const assert=require("node:assert/strict");
const {spawn}=require("node:child_process");
const path=require("node:path");
const {chromium}=require("playwright");
const fs=require("node:fs");
// A published theory section does not necessarily contain a notebook launcher (e.g. IRN 1).
// Keep the BOK runtime coverage mandatory; include other courses when the lesson has a launcher.
const hasNotebookPage=c=>{
  const manifest=path.resolve(__dirname,"..",c.manifest);
  const section=c.grade===1?"basis-neuron":"perzeptron";
  if(!JSON.parse(fs.readFileSync(manifest,"utf8")).sections.some(s=>s.id===section)){
    assert(!["basis","projekt"].includes(c.source),c.slug+": missing neuron section");
    return false;
  }
  const folder=path.join(path.dirname(manifest),section);
  const hasLauncher=fs.readdirSync(folder).filter(name=>name.endsWith(".md")).some(name=>
    /\bdata-notebook\s*=|\bdata-lab\s*=/.test(fs.readFileSync(path.join(folder,name),"utf8")));
  assert(hasLauncher||!["basis","projekt"].includes(c.source),c.slug+": missing neuron notebook launcher");
  return hasLauncher;
};
const courses=require("../shared/course-sites.json").courses.filter(c=>c.status==="published"&&hasNotebookPage(c)&&(!process.argv[2]||c.slug===process.argv[2]));
assert(courses.length,"No published courses selected");
const site=process.env.PORTAL_SITE||path.resolve(__dirname,"../dist");
const base="http://127.0.0.1:8774";
const repeats=Number(process.env.KI_RUNTIME_REPEATS||1);
assert(Number.isInteger(repeats)&&repeats>0,"KI_RUNTIME_REPEATS must be a positive integer");

(async()=>{
  const server=spawn("python",["-m","http.server","8774","--bind","127.0.0.1","--directory",site],{stdio:"ignore"});
  let browser;
  try{
    let ready=false;
    for(let attempt=0;attempt<50;attempt++){
      try{
        if((await fetch(base+"/kurse.html")).ok){ready=true;break;}
      }catch(error){
        if(error.cause?.code!=="ECONNREFUSED")throw error;
      }
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    assert(ready,"Course test server did not start");
    browser=await chromium.launch({headless:true});
    for(let run=1;run<=repeats;run++)for(const course of courses){
      const context=await browser.newContext();
      try{
        const page=await context.newPage();
        const errors=[];
        const diagnostics=[];
        const pending=new Map();
        const started=Date.now();
        const record=message=>diagnostics.push({ms:Date.now()-started,...message});
        page.on("console",message=>{
          if(["error","warning"].includes(message.type()))record({console:message.type(),text:message.text()});
        });
        page.on("request",request=>pending.set(request,Date.now()));
        page.on("requestfinished",request=>pending.delete(request));
        page.on("requestfailed",request=>{
          pending.delete(request);
          record({request:request.url(),error:request.failure()?.errorText});
        });
        page.on("response",response=>{
          if(response.status()>=400)record({request:response.url(),status:response.status()});
        });
        await page.exposeFunction("recordNotebookStage",data=>record({bridge:data}));
        await page.addInitScript(()=>{
          window.addEventListener("message",event=>{
            if(event.origin!==location.origin||event.data?.channel!=="ki-portal-v1")return;
            const {type,phase,ready,error}=event.data;
            if(type==="milestone"||type==="ready")window.recordNotebookStage({type,phase,ready,error});
          });
        });
        page.on("pageerror",error=>errors.push(error.message));
        const basic=course.grade===1;
        const section=basic?"basis-neuron":"perzeptron";
        const name="perzeptron_und_neuronale_netze.ipynb";
        const frame=basic?"#basis-lab-frame":"#project-frame";
        const loader=basic?"#basis-lab-loading":"#project-lab-loading";
        await page.goto(base+"/"+course.slug+"/#"+section);
        await page.locator("#"+section+" .ki-notebook-launch").first().click();
        await page.waitForFunction(selector=>{
          const loading=document.querySelector(selector);
          return loading?.dataset.state==="ready"&&loading.hidden;
        },loader,{timeout:180000}).catch(async error=>{
          console.error(course.slug+": "+await page.locator(loader).innerText());
          console.error(await page.frameLocator(frame).locator("body").innerText());
          console.error(errors);
          console.error(JSON.stringify({diagnostics,pending:[...pending].map(([request,time])=>({
            url:request.url(),ms:Date.now()-time
          }))},null,2));
          throw error;
        });
        const url=new URL(await page.locator(frame).getAttribute("src"),page.url());
        assert.equal(url.searchParams.get("path"),"portal/"+course.slug+"/"+name);
        await page.frameLocator(frame).locator(".jupyter-widgets").first().waitFor({state:"visible",timeout:20000});
        assert.equal(await page.frameLocator(frame).locator(".jp-OutputArea-error").count(),0);
        const kernel=await page.locator(frame).getAttribute("data-kernel-id");
        assert(kernel,"The live kernel must have an identity");
        const editAndRun=async source=>{
          const cells=page.frameLocator(frame).locator(".jp-CodeCell");
          const cell=cells.nth(await cells.count()-1);
          const editor=cell.locator(".cm-content");
          await editor.click();await editor.press("ControlOrMeta+A");
          await page.keyboard.insertText(source);
          await page.keyboard.press("Shift+Enter");
          return cell;
        };
        const initialCell=await editAndRun("ki_cache_test_value = 7319\nprint('cache value created')");
        await initialCell.getByText("cache value created",{exact:true}).waitFor({timeout:20000});
        const second=basic?"mehrschichtige_netze.ipynb":"xor_einzelne_neuronen.ipynb";
        const launch=nb=>page.locator(`.ki-notebook-block[data-notebook$="/${nb}"] .ki-notebook-launch`).first().evaluate(el=>el.click());
        await launch(second);
        await page.waitForFunction(([selector,notebook])=>{
          const el=document.querySelector(selector);
          return el?.getAttribute("src")?.includes(notebook);
        },[frame,second],{timeout:5000});
        await page.waitForFunction(selector=>{
          const el=document.querySelector(selector);
          return el?.dataset.state==="ready"&&el.hidden;
        },loader,{timeout:180000});
        const start=Date.now();
        await launch(name);
        await page.waitForFunction(([selector,notebook,loading])=>
          document.querySelector(selector)?.getAttribute("src")?.includes(notebook)&&document.querySelector(loading)?.hidden,
          [frame,name,loader],{timeout:1000});
        const reopenMs=Date.now()-start;
        assert(reopenMs<1000,"A cached real notebook must reopen within one second");
        assert.equal(await page.locator(frame).getAttribute("data-kernel-id"),kernel,"Switching must retain the original Python kernel");
        const retainedCell=await editAndRun("print('retained Python value:', ki_cache_test_value)");
        await retainedCell.getByText("retained Python value: 7319",{exact:true}).waitFor({timeout:20000});
        assert.equal(await retainedCell.locator(".jp-OutputArea-error").count(),0);
        assert.deepEqual(errors,[]);
        console.log("PASS "+course.slug+" ("+run+"/"+repeats+", "+(Date.now()-started)+" ms): real Python/widgets and cached kernel/variable; reopen "+reopenMs+" ms");
      }finally{await context.close();}
    }
  }finally{
    await browser?.close();
    server.kill();
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
