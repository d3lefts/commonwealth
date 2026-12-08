#!/usr/bin/env python3
"""Independent, offline exhaustive audit of emitted index and full record fields."""
import collections,hashlib,json,pathlib
root=pathlib.Path(__file__).resolve().parents[1]
folder=root/"site/legal-findings"
c=json.loads((folder/"catalog.json").read_text())
assert c["count"]==65288 and c["source_blob_sha"]=="54ffec785d6c80cf350223372e03fd2cd9a743b1"
assert c["by_family"]=={"reference":33991,"numbering":311,"wording":21777,"logic":1516,"outdated":7693}
assert c["by_basis"]=={"proved":26199,"mechanical":7577,"reading":31512}
keys=["id","kind","basis","citation","provision_id","target_citation","target_id"]
assert c["index_fields"]==keys
records={}; lines={}; proof_count=0
for shard in folder.glob("records-*.json"):
    for rid,item in json.loads(shard.read_text()).items():
        r=item["record"]; i=item["source_line"]
        assert r["id"]==rid and rid[:2]==shard.stem[-2:] and rid not in records and i not in lines
        records[rid]=r; lines[i]=r
        if "proof_reference" in item:
            assert r["basis"]=="proved" and item["proof_reference"]["file"]==r["lean_file"]
            proof_count+=1
assert len(records)==c["count"] and sorted(lines)==list(range(1,c["count"]+1)) and proof_count==32
digest=hashlib.sha256()
for i in sorted(lines):
    digest.update((json.dumps(lines[i],ensure_ascii=False,sort_keys=True,separators=(",",":"))+"\n").encode())
assert digest.hexdigest()==c["canonical_records_sha256"]
assert dict(collections.Counter(r["basis"] for r in records.values()))==c["by_basis"]
seen=set()
for fam,n in c["by_family"].items():
    rows=json.loads((folder/f"index-{fam}.json").read_text())
    assert len(rows)==n
    for row in rows:
        rid=row[0]; r=records[rid]
        assert rid not in seen and r["family"]==fam and row==[r[k] for k in keys]
        seen.add(rid)
assert seen==set(records)
assert len(list(folder.glob("records-*.json")))==c["record_shards"]
print("PASS: all 65,288 records, all index entries, source line permutation, complete family/basis counts, canonical digest and 32 existing theorem references.")
