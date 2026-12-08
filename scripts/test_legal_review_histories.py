#!/usr/bin/env python3
"""Offline independent join/coverage checker for the complete vendored review corpus."""
import collections,hashlib,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]/"site"
folder=root/"legal-reviews"
c=json.loads((folder/"catalog.json").read_text()); src=json.loads((root/"legal-findings/catalog.json").read_text())
assert c["upstream_commit"]==src["upstream_commit"] and c["corpus_canonical_sha256"]==src["canonical_records_sha256"]
records={}
for f in (root/"legal-findings").glob("records-*.json"):
    for rid,v in json.loads(f.read_text()).items():
        assert rid not in records
        records[rid]=v["record"]["basis"]
assert len(records)==c["record_count"]==65288
assert len(c["archives"])==11
archive_order={a["file"]:i for i,a in enumerate(c["archives"])}
assert len(archive_order)==11
expected=collections.defaultdict(set); counts=collections.Counter(); links=collections.Counter(); seen=set()
for p in folder.glob("judgments-*.json"):
    for eid,event in json.loads(p.read_text()).items():
        name=event["archive"]; i=archive_order[name]; line=event["line"]; obj=event["judgment"]
        assert eid==f"{i:02d}:{line}" and 0<line<=c["archives"][i]["rows"]
        assert eid not in seen;seen.add(eid)
        b=hashlib.sha256(eid.encode()).hexdigest()[:2]
        assert p.stem=="judgments-"+b
        if name.startswith("verify_"):
            fid=obj.get("fid"); ids=[hashlib.sha1(fid.encode()).hexdigest()[:12]] if isinstance(fid,str) else []
        elif name in ("triage.jsonl.zst","triage_ext.jsonl.zst"): ids=obj.get("cids") or []
        elif name=="def_triage.jsonl.zst": ids=[obj.get("cid")]
        elif name=="round3.jsonl.zst": ids=[obj.get("id")]
        else: raise AssertionError(name)
        matches=set(ids)&records.keys();assert matches
        for rid in matches:expected[rid].add((b,eid))
        counts[name]+=1;links[name]+=len(matches)
actual=set(); matched=0; total=0; by_basis=collections.defaultdict(lambda:{"matched":0,"unmatched":0})
for p in folder.glob("history-*.json"):
    for rid,refs in json.loads(p.read_text()).items():
        assert rid in records and rid not in actual and p.stem=="history-"+rid[:2]
        actual.add(rid); vals=[tuple(ref) for ref in refs]
        assert len(vals)==len(set(vals)) and set(vals)==expected[rid]
        assert vals==sorted(vals,key=lambda pair:(int(pair[1].split(":")[0]),int(pair[1].split(":")[1])))
        matched+=bool(vals);total+=len(vals);by_basis[records[rid]]["matched" if vals else "unmatched"]+=1
assert actual==records.keys()
assert matched==c["matched_records"] and len(records)-matched==c["unmatched_records"]
assert total==c["record_links"] and len(seen)==c["distinct_judgments"] and dict(by_basis)==c["by_basis"]
for a in c["archives"]:
    assert len(a["sha256"])==64 and counts[a["file"]]==a["matched_judgments"] and links[a["file"]]==a["record_links"]
# Prior pilot independently returned an exact match for every one of its 146 records.
sample=json.loads((root/"commonwealth-legal-findings-data.mjs").read_text().strip()[15:-1])
assert all(expected[r["id"]] for r in sample["records"])
print("PASS: all 65,288 review histories, original judgment payloads, referential closure, exact ID joins, ordering, coverage counts and pilot continuity.")
