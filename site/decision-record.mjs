/* Shared decision/evidence representation. All model inputs are fictional.
   No identity, signature, official authority, or actual outcome is inferred. */
import {evaluatePlan,MODEL} from "./civic-tradeoffs-core.mjs";
import {scan} from "./commonwealth-legislative-stress.mjs";
import {evaluate} from "./commonwealth-browser/core.mjs";
import {profiles,syntheticCase,scenarios} from "./commonwealth-browser/fixtures.mjs";
export const SCHEMA="commonwealth-decision-record/v1";
const scope="SYNTHETIC_REFERENCE_MODEL_ONLY";
const stage=(name,status,detail)=>({name,status,detail});
const clone=x=>JSON.parse(JSON.stringify(x));
const int=n=>Number.isSafeInteger(n)&&Math.abs(n)<=1000000000;
const str=(x,min,max)=>typeof x==="string"&&x.trim().length>=min&&x.trim().length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(x);
export function metricPlan(cmd,revision){
 if(!str(cmd.metric,3,100)||!str(cmd.unit,1,40)||!int(cmd.baseline)||!int(cmd.target)||!["AT_LEAST","AT_MOST"].includes(cmd.comparator)||!str(cmd.method,12,400))throw Error("Define a metric, unit, integer baseline and target, direction and measurement method.");
 return {revision,metric:cmd.metric.trim(),unit:cmd.unit.trim(),baseline:cmd.baseline,target:cmd.target,comparator:cmd.comparator,method:cmd.method.trim(),scope:"FICTIONAL_PREDECISION_PLAN"};
}
export function assess(plan,cmd){
 if(!plan||!int(cmd.actual)||!str(cmd.source,12,400)||!str(cmd.lesson,12,400))throw Error("Supply an integer observation, its fictional source and a lesson.");
 return {revision:plan.revision,actual:cmd.actual,change:cmd.actual-plan.baseline,targetMet:plan.comparator==="AT_LEAST"?cmd.actual>=plan.target:cmd.actual<=plan.target,source:cmd.source.trim(),lesson:cmd.lesson.trim(),scope:"FICTIONAL_OBSERVATION_NOT_CAUSAL_EVIDENCE"};
}
export function modelEvidence(kind,input){
 let data,identity,title;
 if(kind==="budget"){
  const p=evaluatePlan(input);
  identity=MODEL.version;title="Budget arithmetic";
  data={input:{scenario:p.scenario,selected:p.selected,levy:p.levy},result:p,limit:"Exact fictional arithmetic only; real fiscal effects and authority are unknown."};
 }else if(kind==="rule"){
  if(!input||!["v1","v2"].includes(input.version))throw Error("Unsupported rule version.");
  identity="fictional-benefit-rule/v1";title="Legislative stress test";
  const witnesses=scan(input.version);
  data={input:{version:input.version},result:{domain:[0,2000],adjacentDecreases:witnesses.length,witnesses},limit:"Finite-domain replay of fictional benefit rule; not legal interpretation or fiscal impact."};
 }else if(kind==="procedure"){
  const profile=profiles.find(p=>p.id===input?.profileId);
  if(!profile||!scenarios.some(([id])=>id===input.scenario))throw Error("Unsupported procedural fixture.");
  identity="fictional-procedure/v1";title="Procedural evidence check";
  const {motion,evidence}=syntheticCase(profile,input.scenario);
  data={input:{profileId:profile.id,scenario:input.scenario},result:evaluate(profile,motion,evidence),limit:"Separate fictional institution and motion; not proof of the receiving proposal's procedure."};
 }else throw Error("Unsupported evidence model.");
 return {schema:SCHEMA,kind:"MODEL_EVIDENCE",scope,model:identity,title,modelKind:kind,...data,authority:"NOT_ESTABLISHED",official:false};
}
export function replayEvidence(record){
 if(!record||record.schema!==SCHEMA||record.kind!=="MODEL_EVIDENCE"||record.scope!==scope||record.official!==false)throw Error("Not a supported fictional model record.");
 const expected=modelEvidence(record.modelKind,record.input);
 // Require the complete canonical output from this implementation, including limits.
 // Never accept a claimed result, scope, or status without replay.
 if(JSON.stringify(expected)!==JSON.stringify(record))throw Error("Model record differs from deterministic replay.");
 return expected;
}
export function decisionRecord(p){
 const plans=p.learningPlans||[],observations=p.observations||[],attachments=p.modelEvidence||[];
 const plan=plans.find(x=>x.revision===p.revision)||null,observation=observations.find(x=>x.revision===p.revision)||null;
 const related=attachments.filter(x=>x.revision===p.revision);
 const outcome=p.response?.decision||null;
 return {schema:SCHEMA,kind:"PROPOSAL",scope:"FICTIONAL_UNAUTHENTICATED",id:p.id,institution:p.institution,title:p.title,revision:p.revision,text:p.text,authority:"NOT_ESTABLISHED",official:false,
  stages:[stage("Propose","RECORDED","Exact text revision "+p.revision),
   stage("Analyze",related.length?"REFERENCE_MODELS_REPLAYED":"NOT_SUPPLIED",related.length+" reference model(s) attached to this revision; no decision-specific legal authority."),
   stage("Deliberate",p.comments.some(c=>c.revision===p.revision)||p.amendments.some(a=>a.fromRevision===p.revision)?"CONTRIBUTIONS_RECORDED":"NOT_SUPPLIED","Comments and amendments are version-specific; no measured consensus."),
   stage("Decide",outcome?"FICTIONAL_RESPONSE_RECORDED":"PENDING",outcome||"No institutional response recorded."),
   stage("Verify","NOT_ESTABLISHED","No authenticated ballot, authority, or procedural certificate for this proposal."),
   stage("Implement",p.stage==="COMPLETED"?"FICTIONAL_MILESTONES_COMPLETE":p.stage==="IMPLEMENTING"?"IN_PROGRESS":p.stage==="DECLINED"?"NOT_APPLICABLE":"PENDING",p.progress+"% documented fictional implementation."),
   stage("Evaluate",observation?"FICTIONAL_OBSERVATION_RECORDED":plan?"PLAN_RECORDED":"NOT_PLANNED",observation?(observation.targetMet?"Target met in example.":"Target missed in example."):"Actual outcomes and causal effects are unknown.")],
  learning:{plan:clone(plan),observation:clone(observation),predecessor:clone(p.predecessor||null)},
  evidence:clone(related),history:{revisions:clone(p.revisions),plans:clone(plans),observations:clone(observations),evidence:clone(attachments)},
  limitations:["Reference evidence is not proof of applicability to this proposal.","Fictional observations do not establish causality.","No real identity, official decision, legal authorization or independent review."]};
}
