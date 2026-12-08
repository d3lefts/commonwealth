#!/usr/bin/env python3
"""Vendor one immutable CC0 federal export; no upstream code execution."""
import collections, hashlib, json, pathlib, shutil, sys, urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
SITE=ROOT/"site"
PIN="d4b263e6bcf15c8686a10246fb8ef3e392c2b04a"
BLOB="54ffec785d6c80cf350223372e03fd2cd9a743b1"
PATH="results/faults.jsonl"
URL=f"https://raw.githubusercontent.com/lexifina/lean-us-law/{PIN}/{PATH}"
summary=json.loads((SITE/"commonwealth-legal-source.json").read_text())
assert summary["commit"]==PIN
raw=pathlib.Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urllib.request.urlopen(URL,timeout=180).read()
assert hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()==BLOB, "pinned Git blob mismatch"
rows=[json.loads(line) for line in raw.splitlines()]
assert len(rows)==summary["summary"]["faults"]==65288
assert len({r["id"] for r in rows})==len(rows)
for col in ("family","basis"):
    assert dict(collections.Counter(r[col] for r in rows))==summary["summary"]["by_"+col]
sample=json.loads((SITE/"commonwealth-legal-findings-data.mjs").read_text().strip()[15:-1])
extra={r["id"]:r["proof_reference"] for r in sample["records"] if "proof_reference" in r}
assert len(extra)==32 and set(extra)<= {r["id"] for r in rows}
prefix="legal-findings"
folder=SITE/prefix
if folder.exists(): shutil.rmtree(folder)
folder.mkdir()
indexes=collections.defaultdict(list); shards=collections.defaultdict(dict)
keys=["id","kind","basis","citation","provision_id","target_citation","target_id"]
for i,r in enumerate(rows,1):
    rid=r["id"]
    assert len(rid)==12 and all(c in "0123456789abcdef" for c in rid)
    assert all(k in r for k in keys)
    assert not r.get("official_url") or r["official_url"].startswith("https://")
    indexes[r["family"]].append([r[k] for k in keys])
    shards[rid[:2]][rid]={"record":r,"source_line":i,**({"proof_reference":extra[rid]} if rid in extra else {})}
def dump(path,obj):
    path.write_text(json.dumps(obj,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
for family,rs in indexes.items(): dump(folder/f"index-{family}.json",rs)
for bucket,rs in shards.items(): dump(folder/f"records-{bucket}.json",rs)
canonical=hashlib.sha256()
for row in rows:
    canonical.update((json.dumps(row,sort_keys=True,ensure_ascii=False,separators=(",",":"))+"\n").encode())
dump(folder/"catalog.json",{"format":"cw-federal-findings/v2","upstream_commit":PIN,"source_path":PATH,"source_blob_sha":BLOB,"source_sha256":hashlib.sha256(raw).hexdigest(),"canonical_records_sha256":canonical.hexdigest(),"count":len(rows),"by_family":summary["summary"]["by_family"],"by_basis":summary["summary"]["by_basis"],"index_fields":keys,"record_shards":len(shards),"proof_source_locations":len(extra),"license":"CC0-1.0","assurance":"EXTERNAL_REPORTED_NOT_REPLAYED"})
manifest=json.loads((SITE/"build-manifest.json").read_text())
manifest["files"]={k:v for k,v in manifest["files"].items() if not k.startswith(prefix+"/")}
for path in sorted(folder.iterdir()):
    name=path.relative_to(SITE).as_posix()
    digest=hashlib.sha256(path.read_bytes()).hexdigest()
    manifest["files"][name]={"source_sha256":digest,"published_sha256":digest,"source_repository":"lexifina/lean-us-law","source_ref":PIN,"provenance_scope":"Deterministic derivative of pinned CC0 export; external evidence only"}
# All edited and generated site assets mirrored. No external source needed after vendoring.
for name in ("commonwealth-legal-findings.mjs","commonwealth-warrant.html"):
    digest=hashlib.sha256((SITE/name).read_bytes()).hexdigest()
    manifest["files"][name]["published_sha256"]=digest
    manifest["files"][name]["independent_site_edit"]="Full pinned federal findings, lazy local search and detail shards."
(SITE/"build-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
for name in (prefix,"commonwealth-legal-findings.mjs","commonwealth-warrant.html","build-manifest.json"):
    dest=ROOT/name; src=SITE/name
    if src.is_dir():
        if dest.exists(): shutil.rmtree(dest)
        shutil.copytree(src,dest)
    else: shutil.copyfile(src,dest)
print("VENDORED",len(rows),"unique records;",len(shards),"detail shards; index bytes",sum(p.stat().st_size for p in folder.glob("index-*.json")),"source bytes",len(raw),"SHA256",hashlib.sha256(raw).hexdigest(),flush=True)
