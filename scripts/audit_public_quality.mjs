// Independent accessibility, narrow-screen, privacy and loading baseline.
// Lab observations only; no claim of WCAG conformance or field performance.
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile,writeFile,mkdir} from "node:fs/promises";
import {resolve,join,sep,extname} from "node:path";
import {chromium} from "playwright-core";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const axePath=require.resolve("axe-core/axe.min.js");
const root=resolve(process.argv[2]||"site");
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".json":"application/json",".xml":"application/xml"};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,"http://localhost").pathname).replace(/^\/+/, "")||"index.html";
  const file=resolve(join(root,path));
  if(!file.startsWith(root+sep)){res.writeHead(403).end();return;}
  const bytes=await readFile(file);res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream","X-Content-Type-Options":"nosniff"}).end(bytes);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port+"/";
const routes=["index.html","commonwealth-os.html","commonwealth-intelligence.html","commonwealth-browser/index.html","commonwealth-demos/living-voter.html","journey.html","civic-tradeoffs.html","commonwealth-warrant.html"];
const output={schema:"cw-public-quality/v1",scope:"Chromium lab; automated rules are not WCAG conformance; no participant research or field metrics",axeVersion:null,browserVersion:null,runs:[],errors:[]};
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||"/usr/bin/chromium",args:["--no-sandbox","--disable-dev-shm-usage"]});
 output.browserVersion=browser.version();
 for(const width of [320,390,1280]){
  for(const route of routes){
   const context=await browser.newContext({viewport:{width,height:850},reducedMotion:"reduce",serviceWorkers:"block"});
   const page=await context.newPage();const external=[],faults=[];
   await context.route("**/*",async r=>{const url=r.request().url();if(url.startsWith(origin)||url.startsWith("data:"))await r.continue();else{external.push(url);await r.abort();}});
   page.on("pageerror",e=>faults.push(e.message));
   const response=await page.goto(origin+route,{waitUntil:"load",timeout:30000});
   assert.equal(response.status(),200,route);
   // Capture local load metrics before injecting test code, not as Core Web Vitals.
   const load=await page.evaluate(()=>({navigation:performance.getEntriesByType("navigation").map(n=>({domContentLoaded:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),transferSize:n.transferSize})),resources:performance.getEntriesByType("resource").map(n=>({name:new URL(n.name).pathname,transferSize:n.transferSize,encodedBodySize:n.encodedBodySize}))}));
   const frames=[];
   for(const frame of page.frames()){
    if(!frame.url().startsWith(origin))continue;
    await frame.addScriptTag({path:axePath});
   }
   // Axe includes same-origin child frames when injected above.
   const result=await page.evaluate(async()=>{const result=await axe.run(document,{runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21a","wcag21aa","wcag22aa"]}});return {version:axe.version,violations:result.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),passes:result.passes.map(v=>v.id)};});
   output.axeVersion=result.version;
   for(const frame of page.frames()){
    if(!frame.url().startsWith(origin))continue;
    frames.push(await frame.evaluate(()=>({path:location.pathname,viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,storage:localStorage.length+sessionStorage.length,cookies:document.cookie.length,overflowElements:[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+4&&getComputedStyle(e).position!=="fixed"}).slice(0,15).map(e=>({tag:e.tagName,id:e.id,classes:typeof e.className==="string"?e.className:"",right:Math.round(e.getBoundingClientRect().right)}))})));
   }
   const row={route,width,load,frames,external,faults,...result};output.runs.push(row);
   const issues=result.violations.map(v=>v.id+":"+v.nodes.length).join(", ");
   console.log(width,route,"violations",issues||"none","manual review",result.incomplete.length,"overflow",frames.filter(f=>Math.max(f.documentWidth,f.bodyWidth)>f.viewport+4).map(f=>f.path).join(",")||"none","external",external.length,"faults",faults.length);
   for(const f of frames)if(Math.max(f.documentWidth,f.bodyWidth)>f.viewport+4)console.log("OVERFLOW",JSON.stringify(f));
   for(const v of result.violations)for(const n of v.nodes)console.log("  ",v.id,JSON.stringify(n.target),n.summary?.replace(/\s+/g," ").slice(0,450));
   if(external.length||faults.length||frames.some(f=>f.storage||f.cookies))output.errors.push({route,width,external,faults,storage:frames.filter(f=>f.storage||f.cookies)});
   await context.close();
  }
 }
}finally{
 await mkdir("browser-artifacts",{recursive:true});
 await writeFile("browser-artifacts/public-quality.json",JSON.stringify(output,null,2)+"\n");
 await browser?.close();await new Promise(ok=>server.close(ok));
}
const violations=output.runs.flatMap(r=>r.violations.map(v=>({route:r.route,width:r.width,id:v.id,nodes:v.nodes.length,impact:v.impact})));
const overflows=output.runs.flatMap(r=>r.frames.filter(f=>Math.max(f.documentWidth,f.bodyWidth)>f.viewport+4).map(f=>({route:r.route,width:r.width,frame:f.path})));
console.log("QUALITY SUMMARY",JSON.stringify({runs:output.runs.length,violations:violations.length,affectedNodes:violations.reduce((n,v)=>n+v.nodes,0),overflows,errors:output.errors.length}));
assert.equal(output.runs.length,routes.length*3,"Every route and viewport must be inspected");
assert.deepEqual(output.errors,[],"No third-party calls, script faults, or persistent data on initial routes");
assert.deepEqual(violations,[],"Automated WCAG A/AA findings must be remediated");
assert.deepEqual(overflows,[],"No page-level horizontal overflow at supported viewports");
console.log("AUTOMATED BASELINE CLEAN; manual review still required");
