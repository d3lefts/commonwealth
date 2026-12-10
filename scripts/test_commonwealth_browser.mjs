// Browser acceptance test for the independent Commonwealth *release*, not the NIGHTFALL host.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile, mkdir} from "node:fs/promises";
import {resolve, join, extname, sep} from "node:path";
import {chromium} from "playwright-core";

const root=resolve(process.argv[2] || "/tmp/commonwealth-repository/site");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",
  ".mjs":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",
  ".svg":"image/svg+xml",".json":"application/json",".xml":"application/xml"};
const server=createServer(async(req,res)=>{
  try{
    const u=new URL(req.url,"http://localhost");
    const relative=decodeURIComponent(u.pathname).replace(/^\/+/,"")||"index.html";
    const absolute=resolve(join(root,relative));
    if(absolute!==root&&!absolute.startsWith(root+sep)){res.writeHead(403).end();return;}
    const bytes=await readFile(absolute);
    res.writeHead(200,{"Content-Type":mime[extname(absolute)]||"application/octet-stream",
      "X-Content-Type-Options":"nosniff"}).end(bytes);
  }catch{res.writeHead(404).end("Not Found");}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
let browser;
try{
  browser=await chromium.launch({headless:true,
    executablePath:process.env.CHROME_BIN||"/usr/bin/chromium",
    args:["--no-sandbox","--disable-dev-shm-usage"]});
  const origin="http://127.0.0.1:"+server.address().port+"/";
  await mkdir("browser-artifacts",{recursive:true});
  for(const width of [390,1280]){
    const context=await browser.newContext({viewport:{width,height:850},reducedMotion:"reduce"});
    const page=await context.newPage();
    const errors=[];
    page.on("pageerror",error=>errors.push("JS: "+error.message));
    page.on("response",response=>{
      if(response.url().startsWith(origin)&&response.status()>=400)
        errors.push("HTTP "+response.status()+" "+response.url());
    });
    const journeys=[
      ["index.html","A blueprint for self-governance"],
      ["commonwealth-os.html","Commonwealth"],
      ["commonwealth-intelligence.html","Commonwealth"],
      ["commonwealth-browser/index.html","Commonwealth"],
      ["commonwealth-demos/living-voter.html","Living Voter"],
      ["journey.html","Commonwealth"],
      ["civic-tradeoffs.html","Commonwealth"],
      ["commonwealth-warrant.html","Law and evidence"]
    ];
    for(const [route,title] of journeys){
      const response=await page.goto(origin+route,{waitUntil:"load",timeout:30000});
      assert.equal(response.status(),200,"Unavailable page "+route);
      assert.match(await page.title(),new RegExp(title,"i"),route+" title");
      assert.ok(await page.locator("main").count()>0,"No main element: "+route);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+4),
        route+" overflows "+width+"px screen");
      assert.equal(await page.locator(".cw4-header .cw4-nav a").count(),5,"Unified navigation on "+route);
      if(width===390){await page.locator("#menu-button").click();assert.equal(await page.locator("#site-nav").isVisible(),true);await page.keyboard.press("Escape");assert.equal(await page.locator("#menu-button").getAttribute("aria-expanded"),"false");}
      await page.screenshot({path:"browser-artifacts/route-"+route.replaceAll("/","-").replace(".html","")+"-"+width+".png",fullPage:false});
      await page.waitForTimeout(200);
    }
    await page.goto(origin+"index.html",{waitUntil:"load"});
    assert.match(await page.locator("h1").innerText(),/A blueprint for self-governance/);
    assert.equal(await page.locator(".pub-chart-rows>div").count(),5);
    assert.match(await page.locator(".pub-hero-links").innerText(),/65,288/);
    assert.equal(await page.locator("main iframe").count(),0,"Homepage must not preload entire demos");
    assert.equal(await page.locator('a[href="commonwealth-warrant.html#finding=eb43df64fbc3"]').count(),1);
    assert.ok(await page.evaluate(()=>document.getElementById("legislative-workbench").compareDocumentPosition(document.getElementById("living-voter")) & Node.DOCUMENT_POSITION_FOLLOWING));
    await page.screenshot({path:"browser-artifacts/commonwealth-independent-home-"+width+".png"});
    await page.locator("#pub-query").fill("EB43DF64FBC3");
    await page.locator(".pub-search button").click();
    await page.waitForFunction(()=>document.getElementById("cw-find-count")?.textContent.includes("1 matching imported records"));
    assert.equal(await page.locator(".cw-finding-permalink").getAttribute("href"),"#finding=eb43df64fbc3");
    await page.goto(origin+"commonwealth-warrant.html",{waitUntil:"load"});
    assert.match(await page.locator(".cw2-law-summary").innerText(),/65,288/);
    assert.equal(await page.locator(".cw2-law-search").isVisible(),true);
    assert.equal(await page.locator("#cw-find-query").evaluate(e=>{const r=e.getBoundingClientRect();return r.height>=44&&r.top>=0&&r.bottom<=innerHeight;}),true,"Legal search must be usable on the first viewport");
    await page.screenshot({path:"browser-artifacts/commonwealth-independent-law-"+width+".png"});
    // Stable evidence links are usable without downloading any family index.
    const deepRequests=[];
    const track=req=>deepRequests.push(req.url());
    page.on("request",track);
    await page.goto(origin+"commonwealth-warrant.html#finding=eb43df64fbc3",{waitUntil:"load"});
    await page.locator(".cw-legal-review").waitFor({state:"visible"});
    assert.match(await page.locator("#cw-find-list").innerText(),/49 U.S.C. 1657/);
    assert.match(await page.locator("#cw-find-count").innerText(),/1 linked finding/);
    assert.equal(await page.locator(".cw-finding-permalink").getAttribute("href"),"#finding=eb43df64fbc3");
    assert.equal(deepRequests.some(url=>/legal-findings\/index-/.test(url)),false,"Direct link must not load search indexes");
    await page.evaluate(()=>location.hash="finding=000000000000");
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.includes("not present"));
    await page.evaluate(()=>location.hash="finding=invalid");
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.includes("Invalid finding link"));
    await page.locator("#cw-find-query").fill("EB43DF64FBC3");
    await page.locator("#cw-find-load").click();
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.includes("1 matching imported records"));
    assert.equal(await page.locator(".cw-finding-permalink").getAttribute("href"),"#finding=eb43df64fbc3");
    assert.equal(deepRequests.some(url=>/legal-findings\/index-/.test(url)),false,"Exact-ID search must not load family indexes");
    page.off("request",track);
    // New role-specific first visit, synthetic disagreement and explicit evidence gaps.
    await page.goto(origin+"commonwealth-browser/index.html",{waitUntil:"load"});
    assert.equal(await page.locator("#cwexp").isVisible(),true,"Guided civic entrance hidden");
    await page.locator('[data-cwexp-role="developer"]').click();
    assert.equal(await page.locator('[data-cwexp-panel="developer"]').isVisible(),true);
    assert.match(await page.locator('[data-cwexp-panel="developer"]').innerText(),/no live MCP endpoint/i);
    await page.locator('[data-cwexp-role="representative"]').click();
    assert.equal(await page.locator('[data-cwexp-panel="representative"]').isVisible(),true);
    await page.locator('[data-cwexp-role="resident"]').click();
    await page.locator('[data-cwexp-answer="support"]').click();
    assert.equal(await page.locator("#cwexp-perspectives").isVisible(),true);
    assert.equal((await page.locator("#cwexp-viewpoint-total").innerText()).trim(),"24");
    assert.match(await page.locator("#cwexp-perspectives").innerText(),/not respondents/i);
    await page.locator('[data-cwexp-step="4"]').click();
    assert.match(await page.locator("#cwexp-step-evidence").innerText(),/UNKNOWN/i);
    await page.locator("#cwexp-clear-button").click();
    assert.equal(await page.locator("#cwexp-perspectives").isVisible(),false);
    assert.equal(await page.locator('[data-cwexp-answer="support"]').getAttribute("aria-pressed"),"false");
    await page.locator("#cwexp-reveal-button").click();
    assert.equal(await page.locator("#cwexp-perspectives").isVisible(),true);
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);

    // Synthetic local-only budget: scenario, choices, stress case, exact totals, reset.
    await page.goto(origin+"civic-tradeoffs.html",{waitUntil:"load"});
    assert.equal(await page.locator("#gap-target").innerText(),"$2,400,000");
    assert.equal(await page.locator("#covered-total").innerText(),"$0");
    await page.locator('[data-budget-option="parks"]').check();
    await page.locator('[data-budget-option="parking"]').check();
    await page.locator("#levy-input").evaluate(el=>{el.value="100000";el.dispatchEvent(new Event("input",{bubbles:true}));});
    assert.equal(await page.locator("#covered-total").innerText(),"$910,000");
    assert.equal(await page.locator("#remaining-total").innerText(),"$1,490,000");
    assert.equal(await page.locator("#warrant-covered").innerText(),"$910,000 addressed");
    assert.equal(await page.locator("#warrant-gap").innerText(),"$2,400,000 target");
    assert.match(await page.locator("#warrant-impacts").innerText(),/parks maintenance/i);
    assert.match(await page.locator("#warrant-impacts").innerText(),/parking permit/i);
    assert.match(await page.locator(".lab-warrant-grid").innerText(),/NOT ESTABLISHED/);
    assert.match(await page.locator(".lab-warrant-grid").innerText(),/NOT ASSESSED/);
    await page.locator('input[name="lab-stance"][value="support"]').check();
    assert.equal(await page.locator("#warrant-stance").innerText(),"Support this package");
    assert.match(await page.locator("#lab-stance-status").innerText(),/private hypothetical/i);

    await page.locator('input[name="scenario"][value="stress"]').check();
    assert.equal(await page.locator("#gap-target").innerText(),"$3,200,000");
    assert.equal(await page.locator("#remaining-total").innerText(),"$2,290,000");
    assert.equal(await page.locator("#warrant-stance").innerText(),"Not stated",
      "Editing the budget must invalidate a stale personal stance");
    assert.equal(await page.locator('input[name="lab-stance"]:checked').count(),0);
    await page.locator('input[name="lab-stance"][value="unsure"]').check();
    assert.equal(await page.locator("#warrant-stance").innerText(),"Need more evidence");

    assert.match(await page.locator("#receipt-choices").innerText(),/parking permit/i);
    await page.locator("#reset-plan").click();
    assert.equal(await page.locator("#covered-total").innerText(),"$0");
    assert.equal(await page.locator("[data-budget-option]:checked").count(),0);
    assert.equal(await page.locator("#levy-input").inputValue(),"0");
    assert.equal(await page.locator("#warrant-stance").innerText(),"Not stated");
    assert.equal(await page.locator('input[name="lab-stance"]:checked').count(),0);
    assert.equal(await page.locator("#warrant-covered").innerText(),"$0 addressed");
    assert.equal(await page.locator('a[href="commonwealth-warrant.html#budget-warrant"]').count(),1);
    assert.equal(await page.locator('a[href="commonwealth-demos/living-voter.html#preview-top"]').count(),1);

    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0,
      "Trade-off lab must not persist preferences");

    // Transfer actual model export to the existing participation workflow (no private stance).
    await page.locator('[data-budget-option="parks"]').check();
    await page.locator('input[name="lab-stance"][value="support"]').check();
    const [modelFile]=await Promise.all([page.waitForEvent("download"),page.locator("#cw-budget-model-export").click()]);
    const modelBytes=await readFile(await modelFile.path());
    const exported=JSON.parse(modelBytes.toString("utf8"));
    assert.equal(exported.result.covered,450000);
    assert.equal(JSON.stringify(exported).includes('"stance"'),false);
    await page.goto(origin+"commonwealth-browser/index.html#cwpart-app",{waitUntil:"load"});
    await page.locator("#cwpart-role").selectOption("STEWARD");
    await page.locator("#cw-learning-file").setInputFiles({name:"budget.json",mimeType:"application/json",buffer:modelBytes});
    await page.locator("#cw-learning-relation").fill("Illustrative comparison of service and budget constraints.");
    await page.getByRole("button",{name:"Attach model to this revision",exact:true}).click();
    await page.waitForFunction(()=>document.querySelector(".cw-learning").textContent.includes("REFERENCE MODELS REPLAYED"));
    await page.locator("#cw-learning-metric").fill("Passenger trips");
    await page.locator("#cw-learning-unit").fill("trips");
    await page.locator("#cw-learning-baseline").fill("40");
    await page.locator("#cw-learning-target").fill("100");
    await page.locator("#cw-learning-method").fill("Count trips using fictional weekly service logs.");
    await page.getByRole("button",{name:"Fix predecision learning plan",exact:true}).click();
    assert.match(await page.locator(".cw-learning").innerText(),/Predecision target: Passenger trips/);
    const transition=async target=>{
      await page.locator("#cwpart-target").selectOption(target);
      await page.locator("#cwpart-decision-reason").fill("Fictional documented transition to "+target);
      await page.getByRole("button",{name:"Record simulated institutional response",exact:true}).click();
    };
    await transition("REVIEW");await transition("ACCEPTED");await transition("IMPLEMENTING");
    await page.locator("#cwpart-milestone-percent").fill("100");
    await page.locator("#cwpart-milestone-text").fill("The fictional service trial has finished.");
    await page.getByRole("button",{name:"Record fictional progress milestone",exact:true}).click();
    await transition("COMPLETED");
    await page.locator("#cw-learning-actual").fill("85");
    await page.locator("#cw-learning-source").fill("Fictional end-of-trial log.");
    await page.locator("#cw-learning-lesson").fill("Review the timetable because the target was missed.");
    await page.getByRole("button",{name:"Record outcome and lesson",exact:true}).click();
    assert.match(await page.locator(".cw-learning").innerText(),/target missed/);
    await page.locator("#cw-learning-next-title").fill("Review trial schedule");
    await page.locator("#cw-learning-next-text").fill("Compare two revised timetables in a subsequent fictional shuttle pilot.");
    await page.getByRole("button",{name:"Create linked follow-up",exact:true}).click();
    await page.waitForFunction(()=>document.querySelector(".cw-learning").textContent.includes("Learned from P-UAH-01"));
    await page.getByRole("button",{name:"Inspect predecessor",exact:true}).click();
    assert.match(await page.locator(".cw-learning").innerText(),/Fictional observation: 85/);
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
    await page.screenshot({path:"browser-artifacts/commonwealth-independent-learning-"+width+".png",fullPage:false});

    // Public Warrant never promotes fictional evidence into legal authorization.
    await page.goto(origin+"commonwealth-warrant.html",{waitUntil:"load"});
    assert.equal(await page.locator("#warrant-case-status").innerText(),"ILLUSTRATIVE");
    await page.locator("#cw-find-load").click();
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.includes("65288 matching"));
    assert.match(await page.locator("#cw-find-count").innerText(),/65288 matching imported records/);
    await page.locator("#cw-find-basis").selectOption("proved");
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.includes("26199 matching"));
    assert.match(await page.locator("#cw-find-count").innerText(),/26199 matching imported records/);
    await page.locator("#cw-find-query").fill("eb43df64fbc3");
    await page.locator("#cw-find-load").click();
    await page.waitForFunction(()=>document.getElementById("cw-find-count").textContent.startsWith("1 matching"));
    assert.match(await page.locator("#cw-find-count").innerText(),/1 matching imported records/);
    await page.locator("#cw-find-list summary").click();
    await page.waitForFunction(()=>document.getElementById("cw-find-list").textContent.includes("49 U.S.C. 1657"));
    assert.match(await page.locator("#cw-find-list").innerText(),/49 U.S.C. 1657/);
    assert.equal(await page.locator('#cw-find-list a[href^="https://www.ecfr.gov/"]').count(),1);
    await page.locator(".cw-legal-review").waitFor({state:"visible"});
    assert.match(await page.locator(".cw-legal-review").innerText(),/exact-ID judgment/);
    assert.equal(await page.locator(".cw-legal-review a").first().isVisible(),true);
    assert.match(await page.locator(".cw-legal-review").innerText(),/Structural proof/);
    await page.locator("#cw-find-query").fill("");
    await page.locator("#cw-find-basis").selectOption("");
    assert.equal(await page.locator("#budget-warrant").isVisible(),true);
    assert.equal(await page.locator('#budget-warrant a[href="civic-tradeoffs.html#builder"]').count(),1);

    await page.locator('[data-warrant-layer="evidence"]').click();
    assert.equal(await page.locator('[data-warrant-panel="evidence"]').isVisible(),true);
    assert.match(await page.locator('[data-warrant-panel="evidence"]').innerText(),/SYNTHETIC_UNVERIFIED/);
    await page.locator('[data-warrant-layer="assurance"]').click();
    assert.equal(await page.locator('[data-warrant-panel="assurance"]').isVisible(),true);
    await page.locator("#warrant-change-source").click();
    assert.equal(await page.locator("#warrant-recheck-state").innerText(),"RECHECK_REQUIRED");
    await page.locator("#warrant-change-source").click();
    assert.match(await page.locator("#warrant-recheck-state").innerText(),/illustrative only/i);
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);

    // Four complete civic stages, validation, reset and in-memory-only preference.
    await page.goto(origin+"journey.html",{waitUntil:"load"});
    await page.locator("#cw-next").click();
    assert.equal(await page.locator("#cw-error").isVisible(),true,"No-choice validation missing");
    await page.locator('input[name="cw-stance"][value="oppose"]').check();
    await page.locator("#cw-next").click();
    assert.equal(await page.locator("#cw-compare-heading").isVisible(),true,"Comparison stage not rendered");
    assert.match(await page.locator("#cw-comparison").innerText(),/differs from your selected preference/i);
    await page.locator("#cw-next").click();
    assert.equal(await page.locator("#cw-evidence-heading").isVisible(),true,"Evidence stage not rendered");
    assert.match(await page.locator(".cw-guided-passport").innerText(),/Not assessed/);
    await page.locator("#cw-next").click();
    assert.equal(await page.locator("#cw-outcome-heading").isVisible(),true,"Response stage not rendered");
    assert.equal(await page.locator("#cw-outcome-preference").innerText(),"Oppose");
    assert.equal(await page.locator("#cw-progress").getAttribute("value"),"4");
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0,"No preference may be persisted");
    await page.locator("#cw-next").click();
    assert.equal(await page.locator("#cw-step-heading").isVisible(),true,"Reset must return to step one");
    assert.equal(await page.locator('input[name="cw-stance"]:checked').count(),0,"Reset must discard choice");
    await page.screenshot({path:"browser-artifacts/commonwealth-journey-"+width+".png",fullPage:false});
    await page.goto(origin,{waitUntil:"load"});
    assert.equal(await page.locator('link[href="site.css"],script[src="site.js"]').count(),0,
      "No NIGHTFALL runtime should be loaded");
    assert.equal(await page.locator(".nf-home-route-nav,.nf-journey-rail").count(),0,
      "No research navigation in independent Commonwealth");
    assert.equal(await page.locator("a[href='./']").count()>0,true,"Independent civic home missing");
    if(width===390){
      const menu=page.locator("#menu-button");
      assert.equal(await menu.isVisible(),true,"Mobile menu is unavailable");
      await menu.click();
      assert.equal(await menu.getAttribute("aria-expanded"),"true");
      assert.equal(await page.locator("#site-nav").evaluate(el=>el.classList.contains("open")),true);
      await page.screenshot({path:"browser-artifacts/commonwealth-independent-mobile.png",fullPage:false});
      await menu.click();
      assert.equal(await menu.getAttribute("aria-expanded"),"false");
    }else{
      await page.screenshot({path:"browser-artifacts/commonwealth-independent-desktop.png",fullPage:false});
    }
    assert.deepEqual(errors,[],width+"px browser faults");
    await context.close();
  }
  console.log("PASS: independent Commonwealth root, workbench, Discover, browser and Living Voter at 390/1280px; menu, local resources and no NIGHTFALL chrome");
}finally{
  await browser?.close();
  await new Promise(ok=>server.close(ok));
}
