#!/usr/bin/env python3
"""Recover actual upstream review judgments for the pinned imported records.
Network is intentionally confined to this separate research workflow.
No site, repository, or official-law status is changed by this program.
"""
import hashlib
import json
import pathlib
import subprocess
import tempfile
import urllib.request

root = pathlib.Path(__file__).resolve().parents[1]
data = (root / "site/commonwealth-legal-findings-data.mjs").read_text()
assert data.startswith("export default ") and data.rstrip().endswith(";")
dataset = json.loads(data.strip()[15:-1])
commit = dataset["upstream_commit"]
assert commit == "d4b263e6bcf15c8686a10246fb8ef3e392c2b04a"
records = {r["id"]: r for r in dataset["records"]}
results = {key: [] for key in records}
base = f"https://raw.githubusercontent.com/lexifina/lean-us-law/{commit}/data/verify/"
# Archive names documented by the upstream pinned results/SCHEMA.md.
names = [f"verify_{c}.jsonl.zst" for c in ("const", "usc", "cfr", "stat", "pres", "scotus", "guid")]
names += ["triage.jsonl.zst", "triage_ext.jsonl.zst", "def_triage.jsonl.zst", "round3.jsonl.zst"]
archives = []
with tempfile.TemporaryDirectory() as tmp:
    for name in names:
        path = pathlib.Path(tmp) / name
        req = urllib.request.Request(base + name, headers={"User-Agent": "Commonwealth-research"})
        with urllib.request.urlopen(req, timeout=120) as response, path.open("wb") as dest:
            while chunk := response.read(1024 * 1024):
                dest.write(chunk)
        digest = hashlib.file_digest(path.open("rb"), "sha256").hexdigest()
        matches = 0
        with subprocess.Popen(["zstd", "-dc", str(path)], stdout=subprocess.PIPE, text=True, encoding="utf-8") as proc:
            for lineno, line in enumerate(proc.stdout, 1):
                item = json.loads(line)
                if name.startswith("verify_"):
                    fid = item.get("fid")
                    candidates = [hashlib.sha1(fid.encode()).hexdigest()[:12]] if isinstance(fid, str) else []
                elif name.startswith("triage"):
                    candidates = item.get("cids") or []
                elif name.startswith("def_triage"):
                    candidates = [item.get("cid")]
                else:
                    candidates = [item.get("id")]
                for key in set(c for c in candidates if isinstance(c, str)) & records.keys():
                    results[key].append({"archive": name, "archive_sha256": digest, "line": lineno, "judgment": item})
                    matches += 1
            if proc.wait():
                raise RuntimeError("zstd failed: " + name)
        archives.append({"file": name, "sha256": digest, "matches": matches})
        print("ARCHIVE", name, digest, matches, flush=True)
report = {"format": "cw-review-history/v1", "upstream_commit": commit,
          "join_policy": "exact stable ID only; no inference from citation or prose",
          "archives": archives, "records": results,
          "matched_records": sum(bool(v) for v in results.values()),
          "unmatched_records": [k for k, v in results.items() if not v]}
path = root / "review-history.json"
path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
print("RESULT", report["matched_records"], "of", len(records), "exactly matched", flush=True)
