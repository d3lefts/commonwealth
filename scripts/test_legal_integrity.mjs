import assert from "node:assert/strict";
import fs from "node:fs";
import {simulate,lint,inspect} from "../site/commonwealth-legal-integrity.mjs";
assert.deepEqual(inspect("original").after,[]);
assert.deepEqual(inspect("delete").after,[{kind:"dangling-reference",site:"R1",target:"R2"},{kind:"dangling-reference",site:"R3",target:"R2"}]);
assert.deepEqual(inspect("repair").after,[]);
assert.equal(lint(simulate("delete")).every(x=>x.kind==="unresolved-coverage"),true);
assert.throws(()=>simulate("other"),RangeError);
const duplicate=[{id:"a",designation:"1",refs:[]},{id:"b",designation:"1",refs:[]}];
assert.deepEqual(lint(duplicate,{closed:true}),[{kind:"duplicate-designation",site:"b",target:"1"}]);
assert.equal(inspect("repair").semanticReview,"NOT_PERFORMED");
assert.equal(inspect("repair").legalAuthority,"NOT_ESTABLISHED");
const s=JSON.parse(fs.readFileSync(new URL("../site/commonwealth-legal-source.json",import.meta.url),"utf8"));
assert.equal(s.assurance,"EXTERNAL_REPORTED_NOT_REPLAYED");
for(const group of [s.summary.by_family,s.summary.by_basis])assert.equal(Object.values(group).reduce((a,b)=>a+b,0),s.summary.faults);
assert.equal(s.summary.rows.reduce((a,b)=>a+b.faults,0),s.summary.faults);
console.log("PASS: fictional structural regression and external aggregate consistency; no legal or kernel certification.");

import records from "../site/commonwealth-legal-findings-data.mjs";
import {searchFindings} from "../site/commonwealth-legal-findings.mjs";
assert.equal(records.records.length,146);
assert.equal(new Set(records.records.map(r=>r.id)).size,146);
assert.equal(records.upstream_commit,s.commit);
assert.equal(searchFindings("","","proved").length,32);
assert.equal(searchFindings("","","mechanical").length,7);
assert.equal(searchFindings("","","reading").length,107);
assert.equal(searchFindings("","logic").length,60);
assert.equal(searchFindings("eb43df64fbc3").length,1);
assert.equal(searchFindings("nonexistent unique record").length,0);
for(const r of records.records){
 assert.match(r.id,/^[a-f0-9]{12}$/);
 assert.ok(r.citation&&r.provision_id&&r.source&&r.explanation&&r.lean_file&&r.lean_decl);
 assert.equal(new URL(r.official_url).protocol,"https:");
 assert.ok(r.source_rows.length);
 for(const row of r.source_rows)assert.ok(row.line>0&&row.blob_sha.length===40);
}
console.log("PASS: individual source records, evidence categories, local filtering and provenance fields.");

for(const r of records.records.filter(r=>r.basis==="proved")){const p=r.proof_reference;assert.ok(p&&p.line>0&&p.statement.includes(r.lean_decl.split(".").pop()));assert.equal(p.file,r.lean_file);assert.equal(p.status,"SOURCE_LOCATED_NOT_REPLAYED");}
assert.equal(records.records.filter(r=>r.proof_reference).length,32);
