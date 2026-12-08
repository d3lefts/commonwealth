// Original Commonwealth implementation. Fictional closed corpus, no live law.
export const base = Object.freeze([
 Object.freeze({id:"R1",designation:"1",text:"Eligibility is defined in section 2.",refs:Object.freeze(["R2"])}),
 Object.freeze({id:"R2",designation:"2",text:"An applicant may request assistance.",refs:Object.freeze([])}),
 Object.freeze({id:"R3",designation:"3",text:"An appeal follows section 2.",refs:Object.freeze(["R2"])})
]);
export function simulate(choice){
 if(!["original","delete","repair"].includes(choice)) throw new RangeError("Unknown amendment");
 if(choice==="original")return base.map(r=>({...r,refs:[...r.refs]}));
 const rows=base.filter(r=>r.id!=="R2").map(r=>({...r,refs:[...r.refs]}));
 if(choice==="repair"){
  rows.push({id:"R4",designation:"2",text:"An applicant may request assistance under the replacement procedure.",refs:[]});
  for(const r of rows.filter(r=>r.id==="R1"||r.id==="R3")){r.refs=["R4"];}
 }
 return rows;
}
// Absence is a defect only in this explicitly closed fixture. No semantic interpretation.
export function lint(rows,{closed=false}={}){
 const ids=new Set(), designations=new Set(),out=[];
 for(const row of rows){
  if(ids.has(row.id))out.push({kind:"duplicate-id",site:row.id,target:row.id});
  if(designations.has(row.designation))out.push({kind:"duplicate-designation",site:row.id,target:row.designation});
  ids.add(row.id);designations.add(row.designation);
 }
 for(const row of rows)for(const target of row.refs)if(!ids.has(target))out.push({kind:closed?"dangling-reference":"unresolved-coverage",site:row.id,target});
 return out;
}
export function inspect(choice){
 const before=lint(simulate("original"),{closed:true}), after=lint(simulate(choice),{closed:true});
 const key=x=>JSON.stringify(x);
 return {format:"cw-legislative-integrity/v1",fixture:"fictional-closed-register-v1",choice,before,after,newFindings:after.filter(x=>!before.some(y=>key(x)===key(y))),resolvedFindings:before.filter(x=>!after.some(y=>key(x)===key(y))),basis:"LOCAL_DETERMINISTIC_CHECK",legalAuthority:"NOT_ESTABLISHED",semanticReview:"NOT_PERFORMED",scope:"Only ID, designation and reference existence in the fictional closed register. No real law or Lean proof."};
}
if(typeof document!=="undefined"){
 const root=document.getElementById("legal-integrity");
 if(root){
  const choice=root.querySelector("#cw-lint-choice"), out=root.querySelector("#cw-lint-output"), text=root.querySelector("#cw-lint-register");
  function render(){const r=inspect(choice.value);text.textContent=simulate(choice.value).map(x=>x.id+" | section "+x.designation+" | "+x.text+" | target: "+(x.refs.join(", ")||"none")).join("\n");out.textContent=r.after.length?r.after.map(x=>x.kind+": "+x.site+" → "+x.target).join("; "):"No structural findings in this limited fixture. Semantic review not performed.";root.querySelector("#cw-lint-receipt").textContent=JSON.stringify(r,null,2);}
  choice.addEventListener("change",render);render();
 }
}
