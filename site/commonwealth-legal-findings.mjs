import dataset from "./commonwealth-legal-findings-data.mjs";
export function searchFindings(query="",family="",basis=""){
 const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return dataset.records.filter(r=>(!family||r.family===family)&&(!basis||r.basis===basis)&&terms.every(t=>[r.id,r.citation,r.provision_id,r.target_citation,r.target_id,r.words,r.explanation,r.kind,r.lean_decl].join(" ").toLowerCase().includes(t)));
}
const labels={proved:"Upstream kernel-checked structural finding",mechanical:"Upstream mechanical finding",reading:"Upstream reviewed reading"};
const sourceBase=dataset.repository+"/blob/"+dataset.upstream_commit+"/";
const evidenceBase=dataset.repository+"/tree/"+dataset.upstream_commit+"/data/verify";
if(typeof document!=="undefined"){
 const root=document.getElementById("legal-findings");
 if(root){
 const q=root.querySelector("#cw-find-query"), family=root.querySelector("#cw-find-family"), basis=root.querySelector("#cw-find-basis"), list=root.querySelector("#cw-find-list"), count=root.querySelector("#cw-find-count"), prev=root.querySelector("#cw-find-prev"), next=root.querySelector("#cw-find-next");
 let page=0;const size=10;
 function node(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
 function link(label,url){const a=node("a",label);a.href=url;return a;}
 function field(box,label,value){const p=node("p","");p.append(node("strong",label+": "),document.createTextNode(value||"Not supplied"));box.append(p);}
 function render(){
 const rows=searchFindings(q.value,family.value,basis.value);page=Math.max(0,Math.min(page,Math.ceil(rows.length/size)-1));
 count.textContent=rows.length+" matching imported records; "+dataset.records.length+" imported of "+dataset.total_upstream.toLocaleString("en-US")+" upstream-reported. "+(rows.length?"Showing "+(page*size+1)+"–"+Math.min(rows.length,(page+1)*size)+".":"");
 list.replaceChildren();prev.disabled=page===0;next.disabled=(page+1)*size>=rows.length;
 for(const r of rows.slice(page*size,(page+1)*size)){
 const article=node("article","");article.className="cw-warrant-view";article.append(node("h3",r.citation+" · "+r.kind),node("p",labels[r.basis]||"Unknown evidence basis"),node("p",r.explanation));
 const details=node("details","");details.append(node("summary","Inspect source, affected provisions and review evidence"));
 field(details,"Record ID",r.id);field(details,"Affected provision",r.provision_id);field(details,"Referenced provision",r.target_citation||r.target_id||"No separate target supplied");if(r.target_id)field(details,"Target ID",r.target_id);field(details,"Source words / structural excerpt",r.words);field(details,"Status in upstream snapshot",r.in_force===true?"In force":r.in_force===false?"Not in force":"Not supplied");field(details,"Upstream review summary",r.source);field(details,"Severity",r.severity);field(details,"Screening note",r.screen_note||"No note supplied; not a completeness guarantee");
 const official=node("p","");official.append(link("Official source (may have changed since snapshot)",r.official_url));details.append(official);
 if(r.lean_file&&r.lean_decl){field(details,"Lean fault data declaration (not itself a theorem)",r.lean_decl);const p=node("p","");p.append(link("Pinned Lean source",sourceBase+r.lean_file));details.append(p);}
 if(r.proof_reference){const proof=r.proof_reference;field(details,"Source-located theorem",proof.theorem);const p=node("p","");p.append(link("Exact theorem source line",sourceBase+proof.file+"#L"+proof.line),document.createTextNode(" · Source located; not independently replayed."));details.append(p);}
 for(const ref of r.source_rows){const p=node("p","");p.append(link("Pinned result row "+ref.line,sourceBase+ref.path+"#L"+ref.line));details.append(p);}
 const review=node("p","");review.append(link("Upstream review evidence archive",evidenceBase),document.createTextNode(" · Individual reviewer judgments not imported; no independent Commonwealth legal review or proof replay."));details.append(review);
 article.append(details);list.append(article);
 }
 }
 for(const el of [q,family,basis])el.addEventListener("input",()=>{page=0;render();});prev.addEventListener("click",()=>{page--;render();});next.addEventListener("click",()=>{page++;render();});render();
 }
}
