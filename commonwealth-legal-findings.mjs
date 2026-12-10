// Static same-origin index and detail shards; no upstream network calls.
const PIN="d4b263e6bcf15c8686a10246fb8ef3e392c2b04a";
const sourceBase="https://github.com/lexifina/lean-us-law/blob/"+PIN+"/";
const evidenceBase="https://github.com/lexifina/lean-us-law/tree/"+PIN+"/data/verify";
const families=["reference","numbering","wording","logic","outdated"];
const labels={proved:"Upstream kernel-checked structural finding",mechanical:"Upstream mechanical finding",reading:"Upstream reviewed reading"};
export function normalizeQuery(value){
 return String(value??"").toLowerCase()
  .replace(/\bu\.?\s*s\.?\s*c\.?/g,"usc")
  .replace(/\bc\.?\s*f\.?\s*r\.?/g,"cfr")
  .replace(/§+|\bsections?\b/g," ")
  .replace(/\s+/g," ").trim();
}
export function searchFindings(rows,query="",basis=""){
 const normalized=normalizeQuery(query),terms=normalized.split(" ").filter(Boolean);
 const result=rows.filter(r=>(!basis||r[2]===basis)&&terms.every(t=>normalizeQuery(r.join(" ")).includes(t)));
 // Exact affected citation first, exact referenced citation second, then retain source order.
 if(!normalized)return result;
 const rank=r=>normalizeQuery(r[3])===normalized?2:normalizeQuery(r[5])===normalized?1:0;
 return result.sort((a,b)=>rank(b)-rank(a));
}
const cache=new Map();
function get(path,folder="legal-findings"){const key=folder+"/"+path;if(!cache.has(key))cache.set(key,fetch(new URL("./"+key,import.meta.url)).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json()}).catch(e=>{cache.delete(key);throw e}));return cache.get(key);}
if(typeof document!=="undefined"){
 const root=document.getElementById("legal-findings");
 if(root){
 const q=root.querySelector("#cw-find-query"),family=root.querySelector("#cw-find-family"),basis=root.querySelector("#cw-find-basis"),list=root.querySelector("#cw-find-list"),count=root.querySelector("#cw-find-count"),prev=root.querySelector("#cw-find-prev"),next=root.querySelector("#cw-find-next"),load=root.querySelector("#cw-find-load");
 let page=0,sequence=0;const size=10;
 function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
 function link(label,url){const a=node("a",label);if(typeof url==="string"&&url.startsWith("https://"))a.href=url;return a;}
 function field(box,label,value){const p=node("p","");p.append(node("strong",label+": "),document.createTextNode(value||"Not supplied"));box.append(p);}
 async function detail(box,id){
  const item=(await get("records-"+id.slice(0,2)+".json"))[id];if(!item||item.record.id!==id)throw Error("Missing source record");
  const r=item.record;
  field(box,"Record ID",r.id);field(box,"Affected provision",r.provision_id);field(box,"Referenced provision",r.target_citation||r.target_id);if(r.target_id)field(box,"Target ID",r.target_id);
  field(box,"Source words / structural excerpt",r.words);field(box,"Upstream explanation",r.explanation);field(box,"Status in upstream snapshot",r.in_force===true?"In force":r.in_force===false?"Not in force":"Not supplied");field(box,"Upstream review summary",r.source);field(box,"Severity",r.severity);field(box,"Screening note",r.screen_note||"No note supplied; not a completeness guarantee");
  if(r.official_url){const p=node("p","");p.append(link("Official source (may have changed since snapshot)",r.official_url));box.append(p);}
  if(r.lean_file&&r.lean_decl){field(box,"Lean fault data declaration (not itself a theorem)",r.lean_decl);const p=node("p","");p.append(link("Pinned Lean source",sourceBase+r.lean_file));box.append(p);}
  if(item.proof_reference){const proof=item.proof_reference;const p=node("p","");p.append(link("Exact theorem source line: "+proof.theorem,sourceBase+proof.file+"#L"+proof.line),document.createTextNode(" · Source located; not independently replayed."));box.append(p);}
  const p=node("p","");p.append(link("Pinned result row "+item.source_line,sourceBase+"results/faults.jsonl#L"+item.source_line));box.append(p);
  const review=node("section","");review.className="cw-legal-review";review.append(node("h4","Upstream review history"));
  const refs=(await get("history-"+id.slice(0,2)+".json","legal-reviews"))[id];
  if(!Array.isArray(refs))throw Error("Missing review index");
  if(!refs.length)review.append(node("p","No exact-ID judgment in the imported archives. This does not establish that no review occurred."));
  else{
   review.append(node("p",refs.length+" exact-ID judgment"+(refs.length===1?"":"s")+" from the pinned upstream archives."));
   const buckets=await Promise.all([...new Set(refs.map(x=>x[0]))].map(async b=>[b,await get("judgments-"+b+".json","legal-reviews")]));
   const lookup=new Map(buckets);
   for(const [b,eid] of refs){
    const entry=lookup.get(b)?.[eid];if(!entry)throw Error("Missing review judgment");
    const j=entry.judgment, a=node("article","");
    const stage=entry.archive.startsWith("verify_")?"Verification":entry.archive.startsWith("triage")?"Triage":entry.archive.startsWith("def_triage")?"Definition triage":"Round 3";
    a.append(node("h5",stage+" · "+entry.archive+" · line "+entry.line));
    for(const [key,label] of [["v","Verdict"],["op","Action"],["why","Reviewer rationale"],["reason","Reason"],["why0","Original rationale"],["q","Reviewed text"],["type0","Original classification"],["t","Classification"],["kind","Finding kind"],["sev","Severity"],["by","Review method"]]){
     if(j[key]!==undefined&&j[key]!==null&&j[key]!=="")field(a,label,typeof j[key]==="string"?j[key]:JSON.stringify(j[key]));
    }
    const raw=node("details","");raw.append(node("summary","Original upstream judgment (all fields)"));
    const pre=node("pre",JSON.stringify(j,null,2));pre.style.whiteSpace="pre-wrap";pre.style.overflowWrap="anywhere";raw.append(pre);a.append(raw);
    const p=node("p","");p.append(link("Pinned compressed source archive",sourceBase+"data/verify/"+entry.archive));a.append(p);review.append(a);
   }
  }
  const extra=(await get("record-"+id.slice(0,2)+".json","legal-evidence"))[id];
  if(!extra)throw Error("Missing supplemental evidence record");
  async function showSupplement(ref,heading){
   const e=(await get("event-"+ref[0]+".json","legal-evidence"))[ref[1]];
   if(!e)throw Error("Missing supplemental judgment");
   const a=node("article","");a.append(node("h5",heading+" · "+e.archive+" · line "+e.line));
   const j=e.judgment;
   for(const k of ["v","op","kind","why","reason","by"])if(j[k]!==undefined&&j[k]!=="")field(a,k,String(j[k]));
   const raw=node("details","");raw.append(node("summary","Original upstream evidence (all fields)"));
   const pre=node("pre",JSON.stringify(j,null,2));pre.style.whiteSpace="pre-wrap";pre.style.overflowWrap="anywhere";raw.append(pre);a.append(raw);
   const p=node("p","");p.append(link("Pinned archive",sourceBase+"data/verify/"+e.archive));a.append(p);review.append(a);
  }
  if(extra.inherited){
   const i=extra.inherited;await showSupplement([i.bucket,i.event],"Inherited pattern judgment (not an individual review)");
   field(review,"Exact pattern key",JSON.stringify(i.pattern_key));field(review,"Candidate ID preimage",i.candidate_id_preimage);
  }
  for(const ref of extra.layout)await showSupplement(ref,"Layout / classification decision");
  for(const ref of extra.presidential_status_context)await showSupplement(ref,"Presidential status context (not a finding judgment)");
  if(extra.proof){
   const p=extra.proof,m=(await get("proof-"+p.bucket+".json","legal-evidence"))[p.file];
   if(!m)throw Error("Missing proof source");
   const a=node("article","");a.append(node("h5","Structural proof (upstream source located; not independently replayed)"));
   for(const [label,k] of [["Fault declaration","declaration_line"],["Evidence checks","ok"],["Evidence is of a proving kind","proved"],["Count correspondence","counted"]]){
    if(p[k]===undefined)continue;const t=k==="declaration_line"?{line:p[k]}:m.theorems[p[k]];
    const q=node("p","");q.append(link(label+(k==="declaration_line"?"":": "+p[k]),sourceBase+p.file+"#L"+t.line));a.append(q);
    if(t.statement){const d=node("details","");d.append(node("summary","Exact theorem statement"));const pre=node("pre",t.statement);pre.style.whiteSpace="pre-wrap";pre.style.overflowWrap="anywhere";d.append(pre);a.append(d);}
   }
   field(a,"Pinned Lean source Git blob",m.blob_sha);review.append(a);
  }
  const note=node("p","");note.append(link("Upstream review evidence archive",evidenceBase),document.createTextNode(" · Imported judgments are upstream evidence, not independent Commonwealth legal review or proof replay. Archive order and source line numbers are retained; no reviewer identity or date is inferred."));review.append(note);box.append(review);
 }
 function appendResult(id,citation,kind,evidence,open=false){
  const article=node("article","");article.className="cw-warrant-view";
  article.append(node("h3",citation+" · "+kind),node("p",labels[evidence]||"Unknown evidence basis"));
  const details=node("details",""),body=node("div","");
  details.append(node("summary","Inspect source, affected provisions and review evidence"),body);
  let loaded=false;
  details.addEventListener("toggle",async()=>{if(!details.open||loaded)return;loaded=true;body.textContent="Loading record…";try{body.replaceChildren();await detail(body,id);}catch(e){body.textContent="Record unavailable; close and reopen to retry.";loaded=false;}});
  const permalink=node("a","Link directly to this finding");permalink.setAttribute("aria-label","Direct link to "+citation+", finding "+id);permalink.href="#finding="+id;permalink.className="cw-finding-permalink";
  const p=node("p","");p.append(permalink);article.append(details,p);list.append(article);
  if(open)details.open=true;
 }
 function currentFinding(){return /^#finding=([a-f0-9]{12})$/i.exec(location.hash)?.[1].toLowerCase()||null;}
 function clearFindingHash(){if(location.hash.startsWith("#finding="))history.replaceState(null,"","#legal-findings");}
 async function openFinding(){
  const id=currentFinding();if(!id)return;const seq=++sequence;
  q.value=id;family.value="";basis.value="";page=0;prev.disabled=next.disabled=true;list.replaceChildren();list.setAttribute("aria-busy","true");
  count.textContent="Loading linked finding…";
  try{
   const item=(await get("records-"+id.slice(0,2)+".json"))[id];
   if(seq!==sequence)return;
   if(!item||item.record.id!==id){count.textContent="Finding not present in this pinned snapshot. Search by citation or ID.";return;}
   const r=item.record;count.textContent="1 linked finding in the pinned snapshot; 65,288 total.";
   appendResult(id,r.citation,r.kind,r.basis,true);
  }catch(e){if(seq===sequence)count.textContent="Finding unavailable. Select Search records to retry.";}finally{if(seq===sequence)list.setAttribute("aria-busy","false");}
 }
 async function render(){
  const seq=++sequence;const query=q.value.trim(),familyValue=family.value,basisValue=basis.value;count.textContent="Searching the pinned records…";prev.disabled=next.disabled=true;list.replaceChildren();list.setAttribute("aria-busy","true");
  try{
   let rows;
   if(/^[a-f0-9]{12}$/i.test(query)){
    const id=query.toLowerCase(),item=(await get("records-"+id.slice(0,2)+".json"))[id],r=item?.record;
    rows=r&&r.id===id&&(!familyValue||r.family===familyValue)&&(!basisValue||r.basis===basisValue)?[[r.id,r.kind,r.basis,r.citation,r.provision_id,r.target_citation,r.target_id]]:[];
   }else{
    const selected=familyValue?[familyValue]:families;
    const arrays=await Promise.all(selected.map(f=>get("index-"+f+".json")));
    rows=searchFindings(arrays.flat(),query,basisValue);
   }
   if(seq!==sequence)return;
   page=Math.max(0,Math.min(page,Math.ceil(rows.length/size)-1));
   count.textContent=rows.length+" matching imported records; 65,288 total. "+(rows.length?"Showing "+(page*size+1)+"–"+Math.min(rows.length,(page+1)*size)+".":"");
   list.replaceChildren();prev.disabled=page===0;next.disabled=(page+1)*size>=rows.length;
   for(const r of rows.slice(page*size,(page+1)*size)) appendResult(r[0],r[3],r[1],r[2]);
   if(!rows.length)list.append(node("p","No matching finding. Try a shorter citation, clear the filters, or search for an exact record ID. This is not a search of all U.S. law."));
  }catch(e){if(seq===sequence){count.textContent="Records unavailable. Select Search records to retry.";list.replaceChildren();}}finally{if(seq===sequence)list.setAttribute("aria-busy","false");}
 }
 function startSearch(){clearFindingHash();page=0;render();}
 load.addEventListener("click",startSearch);
 for(const el of [family,basis])el.addEventListener("change",startSearch);
 q.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();startSearch();}});
 prev.addEventListener("click",()=>{page--;render();});next.addEventListener("click",()=>{page++;render();});
 function routeFinding(){if(currentFinding()){openFinding();root.scrollIntoView({block:"start"});}else if(location.hash.startsWith("#finding=")){++sequence;list.replaceChildren();list.setAttribute("aria-busy","false");prev.disabled=next.disabled=true;count.textContent="Invalid finding link. Search by citation or ID.";root.scrollIntoView({block:"start"});}}
 window.addEventListener("hashchange",routeFinding);
 const params=new URLSearchParams(location.search);
 if(location.hash.startsWith("#finding=")){routeFinding();}
 else if(params.has("q")||params.has("basis")||params.has("family")){
  q.value=(params.get("q")||"").slice(0,500);
  const wantedBasis=params.get("basis")||"",wantedFamily=params.get("family")||"";
  if(Object.hasOwn(labels,wantedBasis))basis.value=wantedBasis;
  if(families.includes(wantedFamily))family.value=wantedFamily;
  render();
 }
 }
}
