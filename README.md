# Commonwealth — dedicated civic platform

**Independent product repository:** `d3lefts/commonwealth`

**Live release target:** https://d3lefts.github.io/commonwealth/

This repository contains Commonwealth's standalone public static source and
all of its release and verification code. No NIGHTFALL checkout, shared
stylesheet, navigation script, backend, credentials, or runtime fetch is
required to build, test, deploy, or restore Commonwealth.

## Editing and releasing

The published source lives in `site/`, containing the civic gateway, workbench,
Discover, historical browser application, and synthetic Living Voter demo.
Edit `site/` and stage the same static bytes at the repository root for
compatibility with either supported GitHub Pages publishing mode. Root and site
are compared **byte for byte** by the verifier. Both modes use the exact
`https://d3lefts.github.io/commonwealth/` canonical URL.

Changes to site assets or release scripts trigger independent CI:
- Static dependency closure, provenance SHA-256 and both Pages layouts;
- Mobile and desktop journey replay using Chromium and locally served assets;
- GitHub Pages upload and publication from `site/`;
- External HTTP verification against the exact committed file hashes.

A failed verifier stops publication. Review and merge changes through this
repository's pull requests; the CI check runs on pull requests without
deploying. An authorized person can roll back through this repository's
commit history and re-run the workflow, without modifying NIGHTFALL.

## Scientific lineage and limitations

The original source of this snapshot was commit
`240f590a1d44f6a910754ea87c43507eebcb6ae8` in
`d3lefts/d3lefts`; file-level provenance is in
`site/build-manifest.json`. That research repository is historical
provenance, **not a current build dependency or controlling authority**.

All data and participants in the demonstration are synthetic or illustrative.
The project is not an authorized election service, official ballot, live legal
precedent platform, consented government pilot, or production identity store.
Nothing in this release certifies actual governmental legitimacy.

For a later custom-domain launch, canonical/sitemap/manifest revisions,
GitHub Pages settings, TLS and redirects require separately verified approval.

## Role-based first-visit experience

The standalone civic site now links to a role-specific, local-only demonstration at `commonwealth-browser/index.html#cwexp`: resident sample preference, invented viewpoint groups, representative accountability path and conceptual read-only developer access. This is independent of the existing `journey.html` four-stage tour. No actual public opinion sample, government authority, operational MCP endpoint or personal preference collection is represented. New experience assets and root/site mirrors are SHA-256 pinned in the independent release manifest; browser CI exercises all roles, preference reset, the evidence gap and both viewport sizes.

## Civic Trade-off Lab (fictional, local-only)

Open [the Civic Trade-off Lab](https://d3lefts.github.io/commonwealth/civic-tradeoffs.html) from the Commonwealth homepage. The original implementation borrows *interaction concepts* from the City of DeLand's [Amendment 3 civic budget explainer](https://amendment-3.delandfl.gov/): a guided explanation, live funding-gap progress, budget levers, visible assumptions, and a shareable summary. No DeLand copy, municipal datasets, imagery, proprietary source code, or visual brand assets are reused.

The Harborview budget is an **invented educational fixture**. Two scenarios ($2.4M and $3.2M gaps), nine illustrative choices, and a stepped general-revenue lever use exact integer-dollar arithmetic in `civic-tradeoffs-core.mjs`. `civic-tradeoffs.mjs` draws the interactive UI with no network calls, persistence, official submissions or voter survey capture. Copy and JSON download require explicit clicks; the receipt preserves model version, assumptions, and selections without claiming legal or fiscal certification. The evidence vocabulary links back to The Warrant.

Audit a full Cartesian product of the two gap scenarios, all 512 choice subsets, and all 16 lever steps (16,384 cases) with `node scripts/test_civic_tradeoffs.mjs`. CI also executes the page at 390px and 1280px, checking live recomputation, stress scenario, reset, overflow, and absence of preference storage. All published assets are mirrored under `site/` and the root, and pinned in `site/build-manifest.json`.

**Promotion boundary:** A passed arithmetic/browser check certifies only the deterministic fictional exercise, not its viability as public policy. Any real-jurisdiction data integration, fiscal model, feedback submission or sharing of sensitive political preferences requires a separately reviewed source/consent/authority design.

## Naming and connected civic-decision trail

**The Warrant** is the sole current public evidence-record family name. The public decision Warrant states authority, evidence, and assurance. A *technical-check Warrant* has a narrower deterministic-check scope; a *process Warrant* would concern procedural legitimacy and institutional approvals. None is a judicial warrant, legal authorization, binding election, or fiscal certification. Legacy source identifiers containing `passport` are retained only for compatibility, never as public product names.

The <a href="https://d3lefts.github.io/commonwealth/civic-tradeoffs.html#builder">Civic Trade-off Lab</a> now joins three visible stages without sharing personal state across pages:

1. **Costs:** a local plan with exact-integer budget arithmetic and qualitative trade-off prompts.
2. **Living Voter:** a completely optional in-memory stance on that exact fictional package; modifying any cost assumption clears the stance instead of misrepresenting agreement with a changed plan.
3. **The Warrant:** a live illustrative `CW-W-HARBORVIEW-001` record with typed limitations. It separates `NOT_ESTABLISHED` authority, `SYNTHETIC_UNVERIFIED` model source, `REPLAYABLE_MODEL_ARITHMETIC` costs, `NOT_ASSESSED` equity/legal effects, `NO_COMPARABLE_RECORDED_VOTE` representation and `ARITHMETIC_REPLAY_SCOPE_ONLY` assurance.

Copy and JSON export carry the model and (only if explicitly provided) the hypothetical stance. There is no network request or browser storage and no direct sync with the separate Living Voter demo. Cross-links lead back to the fictional demonstration and to the Warrant's public evidence vocabulary; they do not transfer real or simulated personal answers. The existing participatory workbench uses a **different** synthetic budget model.

The independent model test replays **16,384** plan configurations and independently checks Warrant cost arithmetic and evidence statuses. Browser CI tests stance resets, source links and accessible phone/desktop layouts. The static audit rejects obsolete public-facing Proof Passport terminology. All site assets and root mirrors remain pinned by the release SHA-256 manifest.

Real fiscal imports, data custody, resident participation, policy predictions, ballot functions, and institutional Warrants require explicit jurisdiction, consent, verified sources, privacy/security testing and human approval.

## Legislative stress test (fictional)

[Explore the rule amendment example](https://d3lefts.github.io/commonwealth/commonwealth-warrant.html#legislative-stress). Inspired by Alan Yahya's Lexifina research on executable, versioned law, Commonwealth adds an original dated benefit-rule fixture and exact finite-domain counterexample search under The Warrant. Read [the research transfer contract](research/legislative-stress-test.md). Replay with `node scripts/test_legislative_stress.mjs`. No real law, tax calculation, legal review or policy recommendation is claimed.

### Formal semantics and executable agreement

`lean/LegislativeStress.lean` specifies the original and amended fictional benefit rules, proves the unique original cliff, global natural-number monotonicity of the amendment, general phaseout bounds/clamp equivalence/plateau, and dated-rule selection within the two supported common years. The release gate compiles the proofs with warnings treated as errors, audits the 14 theorem axiom reports against the standard Lean axiom allowlist, and compares values emitted by the same Lean definitions against the actual site module (4,002 income rows and 1,848 calendar tuples). Run `lean --run lean/LegislativeStress.lean > /tmp/cw-lean.txt` then `node scripts/test_legislative_lean_bridge.mjs /tmp/cw-lean.txt` with the pinned toolchain. This is finite-domain implementation agreement, not a proof of arbitrary JavaScript execution, legal interpretation, fiscal effects or institutional authority. Independent non-author review remains separate. The first successful kernel and cross-language replay receipt is [CI job 139000596752](https://github.com/d3lefts/commonwealth/actions/runs/45553699274/job/139000596752), on [the exact formal source](https://github.com/d3lefts/commonwealth/blob/d3959dc9a66fc570c51e5edba2a7d93fc34da035/lean/LegislativeStress.lean). The site identifies the scoped formal verification and retains synthetic/legal-authority boundaries.

## Legislative integrity and external formal-law research

The Warrant now has a proposed legal-integrity section with an original closed-register amendment simulation and a CC0 Lexifina federal-law summary pinned to an upstream commit. See [transfer and audit plan](research/legal-integrity-integration.md). The reported upstream findings are not Commonwealth proof receipts. The example's checker is JavaScript, not Lean or legal review. Replay with `node scripts/test_legal_integrity.mjs`.

## Formalized Law (2026-12-07)

The former public Warrant name is retired. The site uses plain **Formalized Law**, legal evidence and technical checks. Historical filenames, DOM anchors and machine identifiers are deliberately retained for existing links and integrations. Earlier sections document the historical terminology, not a current product name.

The initial local explorer vendors 146 distinct findings from a pinned Lexifina CC0 snapshot, including 32 upstream-proved, 7 mechanical and 107 reading-based records. Each retains the official source URL, citation, provision and target IDs, source words, upstream explanation, review summary, screening note, and Lean declaration/file. The explorer distinguishes Lean data declarations from proof claims. It does not claim independent proof replay, current-law validation, or full upstream coverage. The compressed detailed reviewer judgments are not included in this initial import. See the research transfer document.

## Complete federal findings import

Run `python3 scripts/import_full_legal_corpus.py [optional-pinned-export.jsonl]` on the integration branch to vendor the entire immutable CC0 export. The importer validates the upstream Git blob hash, all 65,288 unique records and exact family/basis totals, preserves original record fields, and retains the 32 source-located theorem references from the pilot. The static browser fetches only same-origin compact family indexes on search and a record shard when opened. Once the generated files are committed, offline build and release require no external corpus access. `python3 scripts/test_full_legal_corpus.py` independently audits every detail record/index pair and the canonical source digest. Detailed reviewer judgments and independent Lean replay are separate tasks.

## Complete federal review-history import

`python3 scripts/recover_legal_review_histories.py` downloads eleven immutable upstream compressed archives, checks their previously observed SHA-256 values, streams every row, and joins exact stable IDs to the entire 65,288-record corpus. Original matched judgments are stored once, with archive name and line; per-record references are sharded separately. Unmatched records retain explicit empty histories. A second pass audits all original archive rows including exclusions, and `python3 scripts/test_legal_review_histories.py` checks every vendored join offline. The browser loads review evidence only when opening a finding. No inferred reviewer identity, dates, legal certification or independent Lean replay.

## Supplemental upstream evidence

The supplemental recovery imports exact-ID layout decisions and separately labelled presidential status context, reconstructs inherited triage verdicts only when the original candidate hash, exact three-part pattern, first-seen verdict, source and rationale agree, and locates the upstream Fault.ok and evidence.proves theorem statements for every upstream-proved record. It does not guess parser-remapped candidate identities or claim independent Lean replay. Run `python3 scripts/recover_supplemental_legal_evidence.py` and `python3 scripts/test_supplemental_legal_evidence.py` for the pinned import and offline link audit. Coverage and remaining gaps are recorded in the generated catalog.

## Decision lifecycle and institutional learning

The existing participation workspace now exposes a shared, revision-scoped decision record. A steward in the static fictional exercise can attach a model exported from the budget, legislative stress-test or procedural checker; admission recomputes the entire model record and rejects edited outputs. Reference models remain contextual examples, not evidence of legal applicability, authorized ballots or actual impacts.

Before a simulated response, fix one numerical success criterion for the current text revision. An amendment retains historical plans and attachments but carries neither forward as applicable to its new text. Once documented implementation reaches 100% and the proposal is marked complete, record a fictional observation against the original baseline and target, with a source and lesson. A successor draft may explicitly reference the evaluated predecessor. No preferences, comments, or evidence are copied into the successor. The exported public-facing case includes the structured decision record; individual preference values and comment bodies remain excluded.

The exact verification scope is deterministic, client-side synthetic state transitions, model replay, metric comparisons and data separation. It is not causal inference, proof of actual institutional procedure, real legal authorization, persistent public record custody or independent review. The optional localhost server is unchanged: new learning commands are enabled only in the static in-memory mode. Run `node scripts/test_decision_learning.mjs`; browser CI also transfers a real budget export and exercises the full sequence at mobile and desktop widths.
