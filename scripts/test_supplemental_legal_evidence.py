#!/usr/bin/env python3
"""Independent offline verification of supplemental evidence joins and theorem membership."""
import collections,hashlib,json,pathlib,re
site=pathlib.Path(__file__).resolve().parents[1]/"site"; folder=site/"legal-evidence"
c=json.loads((folder/"catalog.json").read_text()); source=json.loads((site/"legal-findings/catalog.json").read_text())
assert c["upstream_commit"]==source["upstream_commit"] and c["corpus_canonical_sha256"]==source["canonical_records_sha256"]
def load(glob):
    out={}
    for p in folder.glob(glob):
        d=json.loads(p.read_text());assert not (out.keys()&d.keys());out.update(d)
    return out
records={}; direct={}
for p in (site/"legal-findings").glob("records-*.json"):records.update({k:v["record"] for k,v in json.loads(p.read_text()).items()})
for p in (site/"legal-reviews").glob("history-*.json"):direct.update(json.loads(p.read_text()))
supp=load("record-*.json");events=load("event-*.json");modules=load("proof-*.json")
assert supp.keys()==records.keys()==direct.keys() and len(supp)==65288
def bucket(x):return hashlib.sha256(x.encode()).hexdigest()[:2]
def ev(ref):
    b,e=ref;assert bucket(e)==b;return events[e]
n=collections.Counter();covered=set();reviewed=set()
for rid,item in supp.items():
    r=records[rid]; base=bool(direct[rid])
    if base:n["direct_history_records"]+=1
    if item["layout"]:
        n["layout_records"]+=1;n["layout_judgments"]+=len(item["layout"])
        for ref in item["layout"]:
            e=ev(ref);assert e["archive"]=="layout.jsonl.zst" and e["judgment"]["id"]==rid and e["judgment"].get("op") not in ("withdraw","set_aside")
    if item["presidential_status_context"]:
        n["presidential_status_context_records"]+=1
        for ref in item["presidential_status_context"]:
            e=ev(ref);sid=e["judgment"]["sid"];assert e["archive"]=="pres_status.jsonl.zst" and (r["provision_id"]==sid or r["provision_id"].startswith(sid+"/"))
    if "inherited" in item:
        n["inherited_pattern_records"]+=1
        p=item["inherited"];e=ev([p["bucket"],p["event"]]);j=e["judgment"]
        assert not base and rid not in j.get("cids",[]) and j["v"]=="fault" and j["key"]==p["pattern_key"]
        assert j["why"]==r["explanation"]
        assert r["source"]==("check, on the record alone" if j.get("by")=="record" else "check, judged on a reading of the words")
        pre=p["candidate_id_preimage"];assert hashlib.sha1(pre.encode()).hexdigest()[:12]==rid
        corp,kind,target=p["pattern_key"];assert r["provision_id"].split("/")[2]==corp
        assert target==r["target_id"] or (kind in ("unbalanced-parens","duplicate-designation") and target==r["provision_id"])
        assert pre==f"{kind}|{r['provision_id']}|{target}"+(("|"+("" if kind=="unbalanced-parens" else r["words"])) if corp in ("usc","cfr") else "")
    if r["basis"]=="proved":
        n["proof_records"]+=1;p=item["proof"];m=modules[p["file"]]
        assert p["file"]==r["lean_file"] and p["bucket"]==bucket(p["file"]) and p["declaration_line"]>0
        assert len(m["sha256"])==64 and len(m["blob_sha"])==40
        for key,suffix in (("ok",".all Fault.ok = true := by decide +kernel"),("proved",".all (fun f => f.evidence.proves) = true := by decide +kernel")):
            t=m["theorems"][p[key]]
            assert t["line"]>p["declaration_line"] and suffix in t["statement"] and rid in re.findall(r"\bf_([0-9a-f]{12})\b",t["statement"])
    else:assert "proof" not in item
    if base or item["layout"] or "inherited" in item:reviewed.add(rid)
    if rid in reviewed or "proof" in item:covered.add(rid)
assert n["proof_records"]==26199 and len(modules)==c["proof_files"]
for k,v in n.items():assert c[k]==v,(k,c[k],v)
assert len(covered)==c["review_layout_or_proof_records"] and len(reviewed)==c["review_or_layout_records"] and len(records)-len(covered)==c["remaining_without_these"]
print("PASS supplemental joins, exact candidate preimages, proof membership, and complete evidence coverage accounting",flush=True)

for rid in sorted(records.keys()-covered):
    print("UNRESOLVED",json.dumps(records[rid],ensure_ascii=False,sort_keys=True),flush=True)
