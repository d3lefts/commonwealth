#!/usr/bin/env python3
"""Recover full pinned legal review histories; retain original judgments once."""
import collections, hashlib, json, pathlib, shutil, subprocess, tempfile, urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
SITE=ROOT/"site"
PIN="d4b263e6bcf15c8686a10246fb8ef3e392c2b04a"
# Exact archive hashes observed in the successful pilot replay, run 47969578183.
HASHES={
"verify_const.jsonl.zst":"11672ab196610168f6ffb9e1ca6b51eb2a7d62003291820b625f6016d18f1565",
"verify_usc.jsonl.zst":"cdbfef4317b665d449ec68bd66b6ea8d872bf14bd7faff09585febcb7d66d4af",
"verify_cfr.jsonl.zst":"c28f0524a1e203708671432e7e44660ff79021a8627ba4ada14022703cfa10d7",
"verify_stat.jsonl.zst":"b1fbcb4f12f1ec05b0cd60ecc550fca9f4b054c905e2d3505c75a711da109dcf",
"verify_pres.jsonl.zst":"7f13bd60ae46058148b68ae299dec14d317b668ddbc407c4ce6c3429916f52fa",
"verify_scotus.jsonl.zst":"f1c07817a47df9b10a13402e2cae5621a2b31ee166a8a5d74563301f5600ac9a",
"verify_guid.jsonl.zst":"a3f9b5be72d386ea473e71d3793262cf8e977bd18a09816f36bf91ed6c4fdac1",
"triage.jsonl.zst":"e7d49b4357796d4f3fa18a5685b6ccacf993986f1abfa0e0f6ef4945ee1c6f50",
"triage_ext.jsonl.zst":"1838d3b9b921466c52273d5747cdbb2c2001c475daa340450a3162bda0f7a60a",
"def_triage.jsonl.zst":"4efe314fa2f1aa8547698b17b8a512eba5193e9a345ed42268b2cfee1f0ab7b0",
"round3.jsonl.zst":"e52ca5cc48c9c23845ae2d6d88452c474b989e906362f908a4031dd49277f962"}
def digest(p):
    with p.open("rb") as f: return hashlib.file_digest(f,"sha256").hexdigest()
def dump(p,x):
    p.write_text(json.dumps(x,ensure_ascii=False,separators=(",",":"),sort_keys=True)+"\n",encoding="utf-8")
def keys(name,item):
    if name.startswith("verify_"):
        fid=item.get("fid")
        return [hashlib.sha1(fid.encode()).hexdigest()[:12]] if isinstance(fid,str) else []
    if name.startswith("triage"): return item.get("cids") or []
    if name.startswith("def_triage"): return [item.get("cid")]
    return [item.get("id")]
corpus=json.loads((SITE/"legal-findings/catalog.json").read_text())
assert corpus["upstream_commit"]==PIN and corpus["count"]==65288
records={}
for p in (SITE/"legal-findings").glob("records-*.json"):
    for rid,item in json.loads(p.read_text()).items():
        assert rid not in records
        records[rid]=item["record"]["basis"]
assert len(records)==65288
folder=SITE/"legal-reviews"
if folder.exists(): shutil.rmtree(folder)
folder.mkdir()
events=collections.defaultdict(dict); histories=collections.defaultdict(dict)
for rid in sorted(records): histories[rid[:2]][rid]=[]
archives=[]; associations=0
with tempfile.TemporaryDirectory() as temp:
    temp=pathlib.Path(temp)
    for ai,(name,expected) in enumerate(HASHES.items()):
        path=temp/name
        url=f"https://raw.githubusercontent.com/lexifina/lean-us-law/{PIN}/data/verify/{name}"
        with urllib.request.urlopen(url,timeout=180) as response,path.open("wb") as out:
            shutil.copyfileobj(response,out)
        assert digest(path)==expected,(name,"archive digest mismatch")
        total=matched=links=0
        with subprocess.Popen(["zstd","-dc",str(path)],stdout=subprocess.PIPE,text=True,encoding="utf-8") as proc:
            for lineno,line in enumerate(proc.stdout,1):
                total=lineno; item=json.loads(line)
                ids=sorted(set(k for k in keys(name,item) if isinstance(k,str)) & records.keys())
                if not ids: continue
                eid=f"{ai:02d}:{lineno}"
                bucket=hashlib.sha256(eid.encode()).hexdigest()[:2]
                events[bucket][eid]={"archive":name,"line":lineno,"judgment":item}
                for rid in ids: histories[rid[:2]][rid].append([bucket,eid])
                matched+=1;links+=len(ids)
            assert proc.wait()==0,name
        archives.append({"file":name,"sha256":expected,"rows":total,"matched_judgments":matched,"record_links":links})
        associations+=links
        print("ARCHIVE",name,total,matched,links,flush=True)
    # Independent second-pass audit: SQLite-free direct per-archive rejoin, using original
    # rows and exact record IDs, checking both inclusion and exclusion.
    for ai,a in enumerate(archives):
        name=a["file"]; n=m=l=0
        with subprocess.Popen(["zstd","-dc",str(temp/name)],stdout=subprocess.PIPE,text=True,encoding="utf-8") as proc:
            for n,line in enumerate(proc.stdout,1):
                obj=json.loads(line)
                if ai<7:
                    f=obj.get("fid")
                    candidates={hashlib.new("sha1",f.encode("utf-8")).hexdigest()[:12]} if isinstance(f,str) else set()
                elif ai in (7,8): candidates=set(obj.get("cids") or [])
                elif ai==9: candidates={obj.get("cid")}
                else: candidates={obj.get("id")}
                ids=candidates.intersection(records)
                eid="%02d:%d"%(ai,n); b=hashlib.sha256(eid.encode()).hexdigest()[:2]
                got=events.get(b,{}).get(eid)
                assert bool(got)==bool(ids),(name,n)
                if ids:
                    assert got=={"archive":name,"line":n,"judgment":obj}
                    assert all([b,eid] in histories[rid[:2]][rid] for rid in ids)
                    m+=1;l+=len(ids)
            assert proc.wait()==0
        assert (n,m,l)==(a["rows"],a["matched_judgments"],a["record_links"])
    print("PASS: second pass checked all archive rows, exact joins and exclusions",flush=True)
by_basis=collections.defaultdict(lambda:{"matched":0,"unmatched":0})
for rs in histories.values():
    for rid,refs in rs.items(): by_basis[records[rid]]["matched" if refs else "unmatched"]+=1
matched=sum(x["matched"] for x in by_basis.values())
for b,rs in histories.items(): dump(folder/f"history-{b}.json",rs)
for b in histories: dump(folder/f"judgments-{b}.json",events.get(b,{}))
# Ensure a bucket exists even in a pathological corpus with absent record prefixes.
for b,rs in events.items():
    if b not in histories: dump(folder/f"judgments-{b}.json",rs)
catalog={"format":"cw-legal-review-history/v2","upstream_commit":PIN,"corpus_canonical_sha256":corpus["canonical_records_sha256"],"record_count":len(records),"matched_records":matched,"unmatched_records":len(records)-matched,"distinct_judgments":sum(a["matched_judgments"] for a in archives),"record_links":associations,"by_basis":dict(by_basis),"archives":archives,"join_policy":"exact stable ID only; verify: SHA1(fid) first 12 hex; triage: cids; def_triage: cid; round3: id","scope":"All exact matches in the eleven documented pinned archives; unmatched records do not imply absence of review. No independent legal review or Lean replay."}
dump(folder/"catalog.json",catalog)
manifest=json.loads((SITE/"build-manifest.json").read_text())
manifest["files"]={k:v for k,v in manifest["files"].items() if not k.startswith("legal-reviews/")}
for p in sorted(folder.iterdir()):
    name=p.relative_to(SITE).as_posix(); h=digest(p)
    manifest["files"][name]={"source_sha256":h,"published_sha256":h,"source_repository":"lexifina/lean-us-law","source_ref":PIN,"provenance_scope":"Exact-ID derivative of pinned upstream review archives"}
for name in ("commonwealth-legal-findings.mjs","commonwealth-warrant.html"):
    manifest["files"][name]["published_sha256"]=digest(SITE/name)
    manifest["files"][name]["independent_site_edit"]="Full exact-ID reviewer judgment import; original judgments preserved separately from legal findings."
(SITE/"build-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
for name in ("legal-reviews","commonwealth-legal-findings.mjs","commonwealth-warrant.html","build-manifest.json"):
    src=SITE/name;dst=ROOT/name
    if src.is_dir():
        if dst.exists():shutil.rmtree(dst)
        shutil.copytree(src,dst)
    else:shutil.copyfile(src,dst)
print("RESULT",json.dumps(catalog,sort_keys=True),flush=True)
