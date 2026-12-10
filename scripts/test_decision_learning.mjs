import assert from "node:assert/strict";
import {seededBoard,transact,validateBoard,publicDossier} from "../site/commonwealth-browser/participation-core.mjs";
import {modelEvidence,replayEvidence,decisionRecord,assess} from "../site/decision-record.mjs";
const clone=x=>JSON.parse(JSON.stringify(x));
let b=seededBoard(),id="P-UAH-01",revision=1;
const command=(type,extra={})=>({type,id,institution:"UAH",revision,role:"DEMO_STEWARD",...extra});
const apply=(type,extra={})=>{const before=JSON.stringify(b);const r=transact(b,command(type,extra));assert.equal(r.ok,true,r.reason);assert.equal(JSON.stringify(b),before,"Input must remain unchanged");b=r.board;validateBoard(b);return b.proposals.find(p=>p.id===id);};
const reject=(type,extra={})=>{const before=JSON.stringify(b),r=transact(b,command(type,extra));assert.equal(r.ok,false,r.reason);assert.equal(r.board,b);assert.equal(JSON.stringify(b),before);};
const proposal=()=>b.proposals.find(p=>p.id===id);
const budget=modelEvidence("budget",{scenario:"baseline",selected:["parks","parking"],levy:100000});
assert.equal(budget.result.covered,910000);
const original=modelEvidence("rule",{version:"v1"}),amended=modelEvidence("rule",{version:"v2"});
assert.equal(original.result.adjacentDecreases,1);assert.equal(amended.result.adjacentDecreases,0);
assert.equal(original.result.witnesses[0].change,-99);
for(const profileId of ["firefighters","student","municipal"])for(const scenario of ["valid","stale-rule","changed-motion","outsider","duplicate","missing-review","no-quorum","cross-tenant"]){
 const e=modelEvidence("procedure",{profileId,scenario});assert.deepEqual(replayEvidence(clone(e)),e);
 assert.equal(e.result.proceduralOutcome,scenario==="valid"?"SUPPORTED_IN_SIMULATION":scenario==="missing-review"?"INDETERMINATE":"REJECTED_IN_SIMULATION");
 assert.equal(e.official,false);
}
for(const e of [budget,original,amended]){assert.deepEqual(replayEvidence(clone(e)),e);const tamper=clone(e);tamper.authority="AUTHORIZED";assert.throws(()=>replayEvidence(tamper));const privateData={...e,stance:"support"};assert.throws(()=>replayEvidence(privateData));}
const tamper=clone(budget);tamper.result.covered++;
const relation="An illustrative arithmetic comparison, not the actual proposed allocation.";
reject("ATTACH_MODEL",{record:tamper,relation});reject("ATTACH_MODEL",{record:budget,relation,revision:99});reject("ATTACH_MODEL",{record:budget,relation,institution:"HOA"});reject("ATTACH_MODEL",{record:budget,relation,role:"VISITOR"});
apply("ATTACH_MODEL",{record:budget,relation});reject("ATTACH_MODEL",{record:budget,relation});
const plan={metric:"Passenger trips",unit:"trips",baseline:40,target:100,comparator:"AT_LEAST",method:"Count trips on fictional weekly service logs."};
reject("PLAN_LEARNING",{...plan,baseline:NaN});apply("PLAN_LEARNING",plan);reject("PLAN_LEARNING",plan);
apply("ADVISE",{choice:"SUPPORT"});
apply("AMEND",{text:"Evaluate the proposed campus route during a four-week fictional trial.",reason:"Specify a fixed evaluation period."});
apply("REVIEW_AMEND",{amendmentId:"A-1",decision:"ACCEPT",reason:"The measurement period should be explicitly stated."});revision=2;
assert.equal(decisionRecord(proposal()).learning.plan,null);assert.equal(decisionRecord(proposal()).evidence.length,0);assert.equal(decisionRecord(proposal()).history.evidence.length,1);
reject("PLAN_LEARNING",{...plan,revision:1});apply("ATTACH_MODEL",{record:amended,relation});apply("PLAN_LEARNING",plan);
apply("COMMENT",{text:"A private fictional comment body not included in exports.",stance:"QUESTION"});
apply("AMEND",{text:"Evaluate the trial with a different fictional service timetable.",reason:"Alternative not accepted before decision."});
reject("OBSERVE_OUTCOME",{actual:110,source:"Fictional end-of-trial log.",lesson:"Consider the observed shortfall."});
apply("STAGE",{target:"REVIEW",reason:"The example proposal is ready for review."});apply("STAGE",{target:"ACCEPTED",reason:"Fictional acceptance of the current text."});
reject("REVIEW_AMEND",{amendmentId:"A-2",decision:"ACCEPT",reason:"This would alter the decided proposal."});reject("PLAN_LEARNING",plan);reject("ATTACH_MODEL",{record:original,relation});
apply("STAGE",{target:"IMPLEMENTING",reason:"Begin the fictional implementation trial."});reject("STAGE",{target:"COMPLETED",reason:"No documented completion yet."});
apply("MILESTONE",{percent:100,text:"Fictional service logs show the trial completed."});apply("STAGE",{target:"COMPLETED",reason:"The fictional pilot period has concluded."});
apply("OBSERVE_OUTCOME",{actual:85,source:"Fictional end-of-trial log.",lesson:"Review scheduling because the target was missed."});reject("OBSERVE_OUTCOME",{actual:110,source:"Fictional replacement log.",lesson:"Do not overwrite the observation."});
const record=decisionRecord(proposal());assert.equal(record.learning.observation.targetMet,false);assert.equal(record.learning.observation.change,45);assert.equal(record.authority,"NOT_ESTABLISHED");assert.equal(record.stages.find(s=>s.name==="Verify").status,"NOT_ESTABLISHED");
const dossier=JSON.stringify(publicDossier(proposal()));assert.ok(!dossier.includes("A private fictional comment body"));assert.ok(!dossier.includes('"positions"'));
apply("FOLLOWUP",{title:"Review trial schedule",text:"Compare two revised timetables in a subsequent fictional shuttle pilot."});
const child=b.proposals[0];assert.deepEqual(child.predecessor,{id,revision:2});assert.equal(child.positions.length,0);assert.equal(decisionRecord(child).learning.plan,null);assert.equal(decisionRecord(child).evidence.length,0);
assert.equal(decisionRecord(proposal()).learning.observation.actual,85);
const invalid=clone(b);invalid.proposals.find(p=>p.id===id).modelEvidence[0].record.result.covered++;
assert.throws(()=>validateBoard(invalid),"Stored reference model tampering must be detected");
for(const comparator of ["AT_LEAST","AT_MOST"])for(const baseline of [-1,0,1])for(const target of [-1,0,1])for(const actual of [-1,0,1]){
 const o=assess({revision:1,baseline,target,comparator},{actual,source:"Fictional source log",lesson:"Fictional learning note"});assert.equal(o.change,actual-baseline);assert.equal(o.targetMet,comparator==="AT_LEAST"?actual>=target:actual<=target);
}
console.log("PASS: model replay and tamper rejection, exact revision isolation, locked predecision metrics, completion gates, outcome comparison, linked successor, privacy and 54 signed metric cases.");
