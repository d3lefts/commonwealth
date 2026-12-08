#!/usr/bin/env python3
"""Recover more pinned upstream evidence, without altering original findings or direct review joins."""
import collections, concurrent.futures, hashlib, json, pathlib, re, shutil, subprocess, tempfile, time, urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]; SITE=ROOT/"site"
PIN="d4b263e6bcf15c8686a10246fb8ef3e392c2b04a"
BASE=f"https://raw.githubusercontent.com/lexifina/lean-us-law/{PIN}/"
def get(path):
    for attempt in range(4):
        try:
            with urllib.request.urlopen(BASE+path,timeout=90) as r:return r.read()
        except Exception:
            if attempt==3:raise
            time.sleep(2**attempt)
def gitblob(raw):return hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
def dump(p,x):p.write_text(json.dumps(x,ensure_ascii=False,sort_keys=True,separators=(",",":"))+"\n",encoding="utf-8")
def unpack(raw):
    return [json.loads(l) for l in subprocess.run(["zstd","-dc"],input=raw,stdout=subprocess.PIPE,check=True).stdout.splitlines()]
def sha(s):return hashlib.sha1(s.encode()).hexdigest()[:12]
corpus=json.loads((SITE/"legal-findings/catalog.json").read_text())
review=json.loads((SITE/"legal-reviews/catalog.json").read_text())
assert corpus["upstream_commit"]==review["upstream_commit"]==PIN
records={}; direct={}
for p in (SITE/"legal-findings").glob("records-*.json"):
    records.update({i:v["record"] for i,v in json.loads(p.read_text()).items()})
for p in (SITE/"legal-reviews").glob("history-*.json"):direct.update(json.loads(p.read_text()))
assert len(records)==len(direct)==65288 and records.keys()==direct.keys()
# Pin the actual compressed Git blobs for the two previously omitted archives.
archive_specs={"layout.jsonl.zst":"53e3ae3504540b5f0839a6f6f072f26a7c3ae0f6","pres_status.jsonl.zst":"8209b2cb7bd0aa0aeb9d5da0a74e4fa13c1596eb"}
archive_meta={}; layout={}; status={}; events={}
for name,blob in archive_specs.items():
    raw=get("data/verify/"+name);assert gitblob(raw)==blob,name
    rows=unpack(raw);archive_meta[name]={"blob_sha":blob,"sha256":hashlib.sha256(raw).hexdigest(),"rows":len(rows)}
    for n,j in enumerate(rows,1):
        if name.startswith("layout"):
            rid=j.get("id")
            if rid in records:
                assert j.get("op") not in ("withdraw","set_aside"),(rid,j)
                eid=f"layout:{n}"; events[eid]={"archive":name,"line":n,"judgment":j};layout.setdefault(rid,[]).append(eid)
        else:
            sid=j.get("sid")
            if isinstance(sid,str):
                eid=f"pres:{n}";events[eid]={"archive":name,"line":n,"judgment":j};status.setdefault(sid,[]).append(eid)
# Match the upstream first-seen pattern rule. Recover a candidate only with an exact
# preimage of its published stable ID. No loose similarity, citation-only joins, or guessing old parse IDs.
patterns={}; candidates=collections.defaultdict(list)
triage_names=["triage.jsonl.zst","triage_ext.jsonl.zst"]
for name in triage_names:
    raw=get("data/verify/"+name); meta=next(a for a in review["archives"] if a["file"]==name)
    assert hashlib.sha256(raw).hexdigest()==meta["sha256"]
    for n,j in enumerate(unpack(raw),1):
        key=j.get("key")
        if isinstance(key,list) and len(key)==3 and all(isinstance(x,str) for x in key):
            k=tuple(key)
            if k not in patterns:
                patterns[k]=(name,n,j)
                candidates[(k[0],k[2])].append(k)
inherited={}; ambiguous=[]; inherited_candidates=0
for rid,r in records.items():
    if direct[rid] or not r["source"].startswith("check,"):continue
    citing=r["provision_id"];target=r["target_id"];words=r["words"]
    parts=citing.split("/")
    if len(parts)<4 or parts[1]!="us":continue
    corp=parts[2]; hits=[]
    # A self-target is possible for numbering and parentheses; original target is otherwise retained.
    for t in {target,citing}:
        for key in candidates.get((corp,t),[]):
            name,n,j=patterns[key]
            if j.get("v")!="fault" or rid in (j.get("cids") or []):continue
            kind=key[1]
            if t!=target and kind not in ("unbalanced-parens","duplicate-designation"):continue
            if r["source"]!=("check, on the record alone" if j.get("by")=="record" else "check, judged on a reading of the words"):continue
            if r["explanation"]!=j.get("why",""):continue
            phrase="" if kind=="unbalanced-parens" else words
            pre=f"{kind}|{citing}|{t}"+(f"|{phrase}" if corp in ("usc","cfr") else "")
            if sha(pre)==rid:hits.append((key,name,n,j,pre))
    if len(hits)!=1:
        if hits:ambiguous.append(rid)
        continue
    key,name,n,j,pre=hits[0]; eid=f"pattern:{name}:{n}"
    events[eid]={"archive":name,"line":n,"judgment":j}
    inherited[rid]={"event":eid,"pattern_key":list(key),"candidate_id_preimage":pre,"method":"exact_candidate_hash_and_upstream_first_pattern_verdict"}
# Locate real proof statements from pinned Lean sources, not merely fault declarations.
groups=collections.defaultdict(set)
for rid,r in records.items():
    if r["basis"]=="proved":
        assert r["lean_file"] and r["lean_decl"].endswith(".f_"+rid)
        groups[r["lean_file"]].add(rid)
assert sum(map(len,groups.values()))==26199
pattern=re.compile(r"\bf_([0-9a-f]{12})\b")
def scan(item):
    path,ids=item;raw=get(path); lines=raw.decode().splitlines()
    declarations={}; ok={}; proved={}; counted={}; thms={}
    for n,line in enumerate(lines,1):
        if line.startswith("noncomputable def f_"):
            m=pattern.search(line)
            if m:declarations[m.group(1)]=n
        m=re.match(r"^theorem (ok\d+|proved|counted)\s*:",line)
        if not m:continue
        name=m.group(1);members=set(pattern.findall(line));thms[name]={"line":n,"statement":line}
        if name.startswith("ok"):
            assert ".all Fault.ok = true := by decide +kernel" in line
            for rid in members:
                assert rid not in ok;ok[rid]=name
        elif name=="proved":
            assert ".all (fun f => f.evidence.proves) = true := by decide +kernel" in line
            for rid in members:proved[rid]=name
        else:
            for rid in members:counted[rid]=name
    assert ids<=declarations.keys() and ids<=ok.keys() and ids<=proved.keys(),(path,ids-declarations.keys(),ids-ok.keys(),ids-proved.keys())
    # Store shared theorem statements once per file, and compact per-record references.
    module={"file":path,"blob_sha":gitblob(raw),"sha256":hashlib.sha256(raw).hexdigest(),"theorems":thms}
    out={rid:{"file":path,"declaration_line":declarations[rid],"ok":ok[rid],"proved":proved[rid],**({"counted":counted[rid]} if rid in counted else {})} for rid in ids}
    return module,out
proofs={};modules={}
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
    for i,(module,rs) in enumerate(pool.map(scan,sorted(groups.items())),1):
        modules[module["file"]]=module;proofs.update(rs)
        if i%50==0:print("PROOF FILES",i,"/",len(groups),flush=True)
assert len(proofs)==26199
# Exact ancestor join for presidential status, explicitly context not a defect judgment.
pres_context={}
for rid,r in records.items():
    site=r["provision_id"]
    if site.startswith("/us/pres/"):
        ancestors=[sid for sid in status if site==sid or site.startswith(sid+"/")]
        if ancestors:pres_context[rid]=status[max(ancestors,key=len)]
folder=SITE/"legal-evidence"
if folder.exists():shutil.rmtree(folder)
folder.mkdir()
buckets=collections.defaultdict(dict); event_buckets=collections.defaultdict(dict); module_buckets=collections.defaultdict(dict)
def bucket(x):return hashlib.sha256(x.encode()).hexdigest()[:2]
used=set()
for rid,r in sorted(records.items()):
    item={"layout":layout.get(rid,[]),"presidential_status_context":pres_context.get(rid,[])}
    if rid in inherited:item["inherited"]=inherited[rid];used.add(inherited[rid]["event"])
    if rid in proofs:item["proof"]=proofs[rid]
    used.update(item["layout"]+item["presidential_status_context"])
    buckets[rid[:2]][rid]=item
for eid in sorted(used):event_buckets[bucket(eid)][eid]=events[eid]
for path,m in modules.items():module_buckets[bucket(path)][path]=m
for b,rs in buckets.items():dump(folder/f"record-{b}.json",rs)
for b,rs in event_buckets.items():dump(folder/f"event-{b}.json",rs)
for b,rs in module_buckets.items():dump(folder/f"proof-{b}.json",rs)
# Embed bucket locations in record and event refs to avoid hashing in the browser.
for b,rs in buckets.items():
    for rid,item in rs.items():
        for k in ("layout","presidential_status_context"):item[k]=[[bucket(e),e] for e in item[k]]
        if "inherited" in item:item["inherited"]["bucket"]=bucket(item["inherited"]["event"])
        if "proof" in item:item["proof"]["bucket"]=bucket(item["proof"]["file"])
    dump(folder/f"record-{b}.json",rs)
covered={rid for rid in records if direct[rid] or rid in inherited or rid in layout or rid in proofs}
review_covered={rid for rid in records if direct[rid] or rid in inherited or rid in layout}
catalog={"format":"cw-supplemental-evidence/v1","upstream_commit":PIN,"record_count":len(records),"corpus_canonical_sha256":corpus["canonical_records_sha256"],"direct_history_records":sum(bool(x) for x in direct.values()),"inherited_pattern_records":len(inherited),"ambiguous_pattern_records":len(ambiguous),"layout_records":len(layout),"layout_judgments":sum(map(len,layout.values())),"presidential_status_context_records":len(pres_context),"proof_records":len(proofs),"proof_files":len(modules),"review_or_layout_records":len(review_covered),"review_layout_or_proof_records":len(covered),"remaining_without_these":len(records)-len(covered),"remaining_by_source":dict(collections.Counter(records[r]["source"] for r in records.keys()-covered)),"archives":archive_meta,"assurance":"SOURCE_LOCATED_NOT_REPLAYED; inherited judgments are not individualized reviews; layout may classify rather than adjudicate; presidential status is contextual"}
dump(folder/"catalog.json",catalog)
manifest=json.loads((SITE/"build-manifest.json").read_text())
manifest["files"]={k:v for k,v in manifest["files"].items() if not k.startswith("legal-evidence/")}
for p in sorted(folder.iterdir()):
    name=p.relative_to(SITE).as_posix();h=hashlib.sha256(p.read_bytes()).hexdigest()
    manifest["files"][name]={"source_sha256":h,"published_sha256":h,"source_repository":"lexifina/lean-us-law","source_ref":PIN,"provenance_scope":"Pinned supplemental review and theorem source evidence; no independent kernel replay"}
for name in ("commonwealth-legal-findings.mjs","commonwealth-warrant.html"):
    manifest["files"][name]["published_sha256"]=hashlib.sha256((SITE/name).read_bytes()).hexdigest()
(SITE/"build-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
for name in ("legal-evidence","commonwealth-legal-findings.mjs","commonwealth-warrant.html","build-manifest.json"):
    src=SITE/name;dst=ROOT/name
    if src.is_dir():
        if dst.exists():shutil.rmtree(dst)
        shutil.copytree(src,dst)
    else:shutil.copyfile(src,dst)
print("RESULT",json.dumps(catalog,sort_keys=True),flush=True)
