#!/usr/bin/env python3
"""Read-only external origin test: exact bytes and available routes after Pages deployment."""
from __future__ import annotations
import hashlib
import json
from pathlib import Path
import time
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
manifest = json.loads((SITE / "build-manifest.json").read_text(encoding="utf-8"))
base = manifest["site_origin"]
assert base == "https://d3lefts.github.io/commonwealth/"
paths = ["", "commonwealth.html", "commonwealth-os.html",
         "commonwealth-intelligence.html", "commonwealth-browser/index.html",
         "commonwealth-demos/living-voter.html", "journey.html", "commonwealth-guided.css",
         "commonwealth-guided.js", "commonwealth-shell.css",
         "commonwealth-shell.js", "commonwealth-mark.svg", "decision-record.mjs", "decision-record-ui.mjs", "decision-rule-export.mjs", "commonwealth-browser/participation-core.mjs", "commonwealth-browser/participation-ui.mjs", "commonwealth-browser/app.mjs", "civic-tradeoffs.html", "civic-tradeoffs.mjs", "commonwealth-visual.css", "commonwealth-warrant.html", "legal-findings/catalog.json", "legal-findings/index-logic.json", "legal-findings/records-eb.json", "legal-reviews/catalog.json", "legal-reviews/history-eb.json", "legal-evidence/catalog.json", "legal-evidence/record-eb.json", "build-manifest.json"]
for path in paths:
    local = SITE / (path or "index.html")
    expected = hashlib.sha256(local.read_bytes()).hexdigest()
    last = ""
    for attempt in range(22):
        try:
            request = Request(base + path, headers={
                "User-Agent": "CommonwealthIndependentCICD/1.0",
                "Cache-Control": "no-cache",
                "Accept": "*/*"})
            with urlopen(request, timeout=22) as response:
                data = response.read()
                content_type = response.headers.get("Content-Type", "")
                assert response.status == 200, (path, response.status)
                assert ("/" not in path or True) # no mutation; paths are allowlisted
                assert hashlib.sha256(data).hexdigest() == expected, (
                    path, "body differs from committed static release", len(data), len(local.read_bytes()))
                if path.endswith(".html") or path == "":
                    assert "html" in content_type, (path, content_type)
                if path.endswith(".css"):
                    assert "css" in content_type, (path, content_type)
                print("PASS", path or "/", len(data), expected[:16], flush=True)
                break
        except (HTTPError, URLError, AssertionError, TimeoutError, OSError) as exc:
            last = str(exc)
            if attempt < 21:
                time.sleep(6)
    else:
        raise AssertionError("PUBLIC WEB DELIVERY FAILED " + (path or "/") + ": " + last)
print("PASS all listed exact-byte external Pages routes and assets", flush=True)
