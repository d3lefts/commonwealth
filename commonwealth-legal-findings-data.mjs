export default {
  "format": "commonwealth-external-findings/v1",
  "upstream_commit": "d4b263e6bcf15c8686a10246fb8ef3e392c2b04a",
  "repository": "https://github.com/lexifina/lean-us-law",
  "license": "CC0-1.0",
  "retrieved_on": "2026-12-07",
  "coverage": "Nonrepresentative initial slices; not the full federal corpus.",
  "review_scope": "Source fields preserve upstream summary of review; individual compressed reviewer judgments not yet retrieved. Lean paths locate declarations, not necessarily theorems. No Commonwealth proof replay or independent legal review.",
  "total_upstream": 65288,
  "records": [
    {
      "id": "6201b903e356",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "10 CFR 1042.105(1)",
      "provision_id": "/us/cfr/t10/s1042.105/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.105#p-1042.105(1)",
      "words": "(1) A grant or loan of Federal financial assistance, including funds made available for:",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Federal financial assistance' defines the term in paragraph (1) by using the defined term 'Federal financial assistance' itself.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_6201b903e356",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "37c6fbb00e23",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "10 CFR 5.105(1)",
      "provision_id": "/us/cfr/t10/s5.105/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-5.105#p-5.105(1)",
      "words": "A grant or loan of Federal financial assistance",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of \"Federal financial assistance\" in paragraph (1) uses the defined term \"Federal financial assistance\" itself.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_37c6fbb00e23",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 2,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "7d7e1737cc11",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "12 CFR 206.2(b)",
      "provision_id": "/us/cfr/t12/s206.2/b",
      "official_url": "https://www.ecfr.gov/current/title-12/section-206.2#p-206.2(b)",
      "words": "Commonly-controlled correspondent means a correspondent that is commonly controlled with the bank",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b) defines 'commonly-controlled correspondent' as a 'correspondent' meeting control criteria, while paragraph (c) defines 'correspondent' to exclude a 'commonly controlled correspondent', creating a circular definition.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_7d7e1737cc11",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 3,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "628cc8edcfd4",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "12 CFR 271.2(b)",
      "provision_id": "/us/cfr/t12/s271.2/b",
      "official_url": "https://www.ecfr.gov/current/title-12/section-271.2#p-271.2(b)",
      "words": "Committee means the Chair of the Committee or the Chair's designee.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Defines 'Committee' in terms of 'the Committee' without defining the underlying body.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_628cc8edcfd4",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 4,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "7fd07bfb0bd3",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "14 CFR 61.1(i)(D)",
      "provision_id": "/us/cfr/t14/s61.1/i/D",
      "official_url": "https://www.ecfr.gov/current/title-14/section-61.1#p-61.1(i)(D)",
      "words": "Instrument training means that time in which instrument training is received from an authorized instructor under actual or simulated instrument conditions.",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Instrument training' uses the defined term 'instrument training' to define itself without specifying what constitutes instrument training.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_7fd07bfb0bd3",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 5,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "529b99cc541b",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "15 CFR 8a.105",
      "provision_id": "/us/cfr/t15/s8a.105",
      "official_url": "https://www.ecfr.gov/current/title-15/section-8a.105",
      "words": "Federal financial assistance means any of the following",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Federal financial assistance' includes 'A grant or loan of Federal financial assistance', using the defined term within its own definition.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_529b99cc541b",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 6,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "5685be1f99f5",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "17 CFR 205.2(j)(3)(ii)",
      "provision_id": "/us/cfr/t17/s205.2/j/3/ii",
      "official_url": "https://www.ecfr.gov/current/title-17/section-205.2#p-205.2(j)(3)(ii)",
      "words": "Is appearing and practicing before the Commission only in consultation with counsel, other than a non-appearing foreign attorney",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a)(2)(ii) excludes a non-appearing foreign attorney from 'appearing and practicing before the Commission', while paragraph (j)(3)(ii) defines a non-appearing foreign attorney as one who 'is appearing and practicing before the Commission'.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_5685be1f99f5",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 7,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "4fb7e0467768",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "17 CFR 43.2(i)(ii)",
      "provision_id": "/us/cfr/t17/s43.2/i/ii",
      "official_url": "https://www.ecfr.gov/current/title-17/section-43.2#p-43.2(i)(ii)",
      "words": "Prime broker means, with respect to a mirror swap and its related trigger swap, a swap dealer acting in the capacity of a prime broker",
      "target_citation": "",
      "target_id": "",
      "explanation": "Defines 'prime broker' by referring to a swap dealer acting in the capacity of a 'prime broker' without defining that capacity.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_4fb7e0467768",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 8,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "040c11adc253",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "18 CFR 1317.105(1)",
      "provision_id": "/us/cfr/t18/s1317.105/1",
      "official_url": "https://www.ecfr.gov/current/title-18/section-1317.105#p-1317.105(1)",
      "words": "(1) A grant or loan of Federal financial assistance, including funds made available for:",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Federal financial assistance' uses the defined term itself ('A grant or loan of Federal financial assistance') in its first enumerated meaning.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_040c11adc253",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 9,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "f0fa450c970a",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "20 CFR 429.202(d)(3)",
      "provision_id": "/us/cfr/t20/s429.202/d/3",
      "official_url": "https://www.ecfr.gov/current/title-20/section-429.202#p-429.202(d)(3)",
      "words": "the time that should be construed as the date of accrual because of a circumstance that prevents the filing of a claim",
      "target_citation": "",
      "target_id": "",
      "explanation": "Defines when a claim accrues as the time that should be construed as the date of accrual, without specifying how to determine that date.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_f0fa450c970a",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 10,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "303fa609195b",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "21 CFR 1000.3(j)(1)(ii)",
      "provision_id": "/us/cfr/t21/s1000.3/j/1/ii",
      "official_url": "https://www.ecfr.gov/current/title-21/section-1000.3#p-1000.3(j)(1)(ii)",
      "words": "Emits (or in the absence of effective shielding or other controls would emit) electronic product radiation",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (j) defines 'electronic product' as one that emits 'electronic product radiation,' while paragraph (k)(2) defines 'electronic product radiation' as waves emitted from an 'electronic product.'",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_303fa609195b",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 11,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "787c5cb2dab8",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "22 CFR 146.105(1)",
      "provision_id": "/us/cfr/t22/s146.105/1",
      "official_url": "https://www.ecfr.gov/current/title-22/section-146.105#p-146.105(1)",
      "words": "A grant or loan of Federal financial assistance",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (1) defines 'Federal financial assistance' in part by using the defined term 'Federal financial assistance' itself.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_787c5cb2dab8",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 12,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "80e9db509a63",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "22 CFR 229.105(1)",
      "provision_id": "/us/cfr/t22/s229.105/1",
      "official_url": "https://www.ecfr.gov/current/title-22/section-229.105#p-229.105(1)",
      "words": "A grant or loan of Federal financial assistance",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Federal financial assistance' uses the defined term 'Federal financial assistance' in paragraph (1) to define itself.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_80e9db509a63",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 13,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "2e8a2f0deb61",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "22 CFR 64.2(f)",
      "provision_id": "/us/cfr/t22/s64.2/f",
      "official_url": "https://www.ecfr.gov/current/title-22/section-64.2#p-64.2(f)",
      "words": "Department of State means the Department of State.",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition is purely tautological, defining \"Department of State\" solely as \"the Department of State\".",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_2e8a2f0deb61",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 14,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "a8512ff89e5c",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "24 CFR part 1000, Appendix B to Part 1000, paragraph (ii)",
      "provision_id": "/us/cfr/t24/p1000/app-Appendix-B-to-Part-1000/ii",
      "official_url": "https://www.ecfr.gov/current/title-24/part-1000/appendix-Appendix%20B%20to%20Part%201000",
      "words": "MINGRANTADJ = MINGRANTADJTEST * (MGHOLD/S MINGRANTADJ)",
      "target_citation": "",
      "target_id": "",
      "explanation": "The formula defines MINGRANTADJ using the sum of MINGRANTADJ in the denominator instead of the sum of MINGRANTADJTEST.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_a8512ff89e5c",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 15,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "8b494167d6c5",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "24 CFR 3.105(1)",
      "provision_id": "/us/cfr/t24/s3.105/1",
      "official_url": "https://www.ecfr.gov/current/title-24/section-3.105#p-3.105(1)",
      "words": "A grant or loan of Federal financial assistance",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of 'Federal financial assistance' uses the defined term 'Federal financial assistance' within paragraph (1) of its own definition.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_8b494167d6c5",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 16,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "047c8ad6b4f5",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "25 CFR 273.106(4)",
      "provision_id": "/us/cfr/t25/s273.106/4",
      "official_url": "https://www.ecfr.gov/current/title-25/section-273.106#p-273.106(4)",
      "words": "System of record means a system of record that contains information that is retrieved by an individual name or other unique identifiers.",
      "target_citation": "",
      "target_id": "",
      "explanation": "The definition of \"System of record\" defines the term by using the defined term itself (\"means a system of record...\").",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_047c8ad6b4f5",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 17,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "cb3b829d8385",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "25 CFR 75.1(f)",
      "provision_id": "/us/cfr/t25/s75.1/f",
      "official_url": "https://www.ecfr.gov/current/title-25/section-75.1#p-75.1(f)",
      "words": "Tribal Enrollment Clerk means the individual working in the Tribal Enrollment Office.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (f) defines 'Tribal Enrollment Clerk' solely by reference to the 'Tribal Enrollment Office', which paragraph (e) defines in terms of the 'Tribal Enrollment Clerk'.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_cb3b829d8385",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 18,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "d9f66191e0b0",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "26 CFR 26.2654-1(a)(1)(ii)(B)",
      "provision_id": "/us/cfr/t26/s26.2654-1/a/1/ii/B",
      "official_url": "https://www.ecfr.gov/current/title-26/section-26.2654-1#p-26.2654-1(a)(1)(ii)(B)",
      "words": "The numerator of the fraction is the value of the separate trust immediately after the contribution.",
      "target_citation": "",
      "target_id": "",
      "explanation": "To find the portion attributable to each separate trust immediately after a contribution, paragraph (a)(2)(ii) defines the numerator as the value of the separate trust immediately after the contribution—the very value being determined (whereas Example 6 uses pre-contribution value plus the contribution).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_d9f66191e0b0",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 19,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "7d2c36416eae",
      "family": "logic",
      "kind": "circular",
      "basis": "reading",
      "citation": "26 CFR 301.6241-2",
      "provision_id": "/us/cfr/t26/s301.6241-2",
      "official_url": "https://www.ecfr.gov/current/title-26/section-301.6241-2",
      "words": "(i) 60 days after the suspension ends, for adjustments or assessments",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a)(1) defines when the suspension of the running of the limitations period ends by stating it is suspended until 60 days or 6 months 'after the suspension ends' (meaning after the Title 11 prohibition ends).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Circular.F0.f_7d2c36416eae",
      "lean_file": "UsLaw/Faults/Cfr/Circular/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 20,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "930bd64de46f",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "43 CFR 3206.14(a)",
      "provision_id": "/us/cfr/t43/s3206.14/a",
      "official_url": "https://www.ecfr.gov/current/title-43/section-3206.14#p-3206.14(a)",
      "words": "If you own an undivided lease interest, your acreage holdings include the total lease acreage:",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a) charges an undivided lease interest holder with the total lease acreage, while paragraph (c) charges a lease interest holder only their proportionate share, with no rule resolving the conflict.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_930bd64de46f",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 700,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "66fd27f38e3b",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "43 CFR 36.2(j)",
      "provision_id": "/us/cfr/t43/s36.2/j",
      "official_url": "https://www.ecfr.gov/current/title-43/section-36.2#p-36.2(j)",
      "words": "Incident to its management of the unit or area means a type of TUS",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (j) defines 'incident to its management' as a type of TUS, while paragraph (p) defines 'TUS' by excluding systems established incident to management of the area.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_66fd27f38e3b",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 701,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "adacf9fc1fff",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "43 CFR 3832.12(a)(2)(ii)",
      "provision_id": "/us/cfr/t43/s3832.12/a/2/ii",
      "official_url": "https://www.ecfr.gov/current/title-43/section-3832.12#p-3832.12(a)(2)(ii)",
      "words": "You must show on a map or sketch the boundaries and position of the individual claim or site by aliquot part within the quarter section",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a)(2)(ii) unconditionally requires maps or sketches to show position by aliquot part within the quarter section, which is impossible on unsurveyed lands acknowledged in paragraphs (a)(1) and (c)(1)(i).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_adacf9fc1fff",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 702,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "1e3096160b06",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "43 CFR 51.27(e)(5)(x)",
      "provision_id": "/us/cfr/t43/s51.27/e/5/x",
      "official_url": "https://www.ecfr.gov/current/title-43/section-51.27#p-51.27(e)(5)(x)",
      "words": "You may take salmon only under authority of a State subsistence salmon permit (permits are issued by ADF&G) except when using a Federal permit",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (e)(5)(x) requires a State permit to take salmon except for a Federal fyke net and lead permit, conflicting with (e)(5)(iv)(C), which allows taking salmon without a permit in Sixmile Lake and Lake Clark by specified methods.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_1e3096160b06",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 703,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "32b58ad7d5f4",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "44 CFR 18.600(c)",
      "provision_id": "/us/cfr/t44/s18.600/c",
      "official_url": "https://www.ecfr.gov/current/title-44/section-18.600#p-18.600(c)",
      "words": "Information that involves intelligence matters shall be reported only to the Select Committee on Intelligence of the Senate, the Permanent Select Committee on Intelligence",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (c) restricts intelligence information exclusively to the Intelligence and Appropriations committees, while paragraph (d) restricts classified information exclusively to Foreign Relations/Affairs or Armed Services and Appropriations; for classified intelligence information, both rules cannot be followed and neither yields.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_32b58ad7d5f4",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 704,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "dac44d6456b3",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "44 CFR 206.377(c)",
      "provision_id": "/us/cfr/t44/s206.377/c",
      "official_url": "https://www.ecfr.gov/current/title-44/section-206.377#p-206.377(c)",
      "words": "beyond the original 10 year term",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b)(1) sets the original loan term at 5 years, contradicting paragraph (c)'s reference to an 'original 10 year term'.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "two figures",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_dac44d6456b3",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 705,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "6f3f8efe88d7",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "44 CFR 61.11(f)",
      "provision_id": "/us/cfr/t44/s61.11/f",
      "official_url": "https://www.ecfr.gov/current/title-44/section-61.11#p-61.11(f)",
      "words": "received after ten (10) calendar days from the date of the application or are not mailed by certified mail within four (4) calendar days",
      "target_citation": "",
      "target_id": "",
      "explanation": "Using 'or' instead of 'and' contradicts both preceding sentences: an application received within 10 days by regular mail, or sent by certified mail within 4 days and received after 10 days, is simultaneously governed by the application date and the receipt date.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_6f3f8efe88d7",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 706,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "d3a9e7b1559b",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "44 CFR 65.14(b)(1)",
      "provision_id": "/us/cfr/t44/s65.14/b/1",
      "official_url": "https://www.ecfr.gov/current/title-44/section-65.14#p-65.14(b)(1)",
      "words": "A community that receives Federal funds for the purpose of designing or constructing, or both, the restoration project must complete restoration or meet the requirements of 44 CFR 61.12 within a specified period, not to exceed a maximum of 10 years",
      "target_citation": "",
      "target_id": "",
      "explanation": "A community receiving Federal funds only for designing (not constructing) is subject to both (b)(1)'s 10-year limit and § 61.12 eligibility and (b)(2)'s 5-year limit and § 61.12 ineligibility.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_d3a9e7b1559b",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 707,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "3353e0d3f786",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1148.10(b)(2)",
      "provision_id": "/us/cfr/t45/s1148.10/b/2",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1148.10#p-1148.10(b)(2)",
      "words": "the basic rate of pay for the employee, plus 16 percent",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b)(2) defines direct costs using \"the basic rate of pay for the employee, plus 16 percent\", whereas paragraph (c)(1)(ii) calculates the direct-cost salary rate as \"basic pay plus 16.1 percent\".",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "two figures",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_3353e0d3f786",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 708,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "9522ef27cd39",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1148.10(c)(1)(ii)",
      "provision_id": "/us/cfr/t45/s1148.10/c/1/ii",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1148.10#p-1148.10(c)(1)(ii)",
      "words": "The salary rate is calculated as the particular employee's basic pay plus 16.1 percent.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b)(2) defines employee salary for direct costs as basic pay plus 16 percent, whereas paragraph (c)(1)(ii) calculates the employee salary rate for search and review fees as basic pay plus 16.1 percent.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "two figures",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_9522ef27cd39",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 709,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "b42d6517bc7f",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1158.600(c)",
      "provision_id": "/us/cfr/t45/s1158.600/c",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1158.600#p-1158.600(c)",
      "words": "Information that involves intelligence matters shall be reported only to the Select Committee on Intelligence of the Senate",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraphs (c) and (d) each require exclusive reporting to different non-appropriations committees, with nothing deciding which rule governs classified intelligence information.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_b42d6517bc7f",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 710,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "77169e06816b",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1182.15(a)(2)",
      "provision_id": "/us/cfr/t45/s1182.15/a/2",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1182.15#p-1182.15(a)(2)",
      "words": "All records, when not under the personal control of the employees authorized to use the records, must be stored in a locked filing cabinet.",
      "target_citation": "",
      "target_id": "",
      "explanation": "The first sentence requires all records to be stored in a locked filing cabinet, conflicting with the third sentence allowing non-harmful records to be maintained in a secured room instead.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_77169e06816b",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 711,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "509012608351",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1304.3(c)",
      "provision_id": "/us/cfr/t45/s1304.3/c",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1304.3#p-1304.3(c)",
      "words": "must schedule the meeting within seven days after the grant recipient receives the suspension notice.",
      "target_citation": "",
      "target_id": "",
      "explanation": "If a notice is received on the day of mailing (e.g., electronic transmission) and the recipient requests a meeting on day 7 after mailing as allowed by (b)(1)(iii), scheduling or holding it within 7 days of receipt can be impossible or conflict with the request window.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_509012608351",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 712,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "ee578a846a6a",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 1326.20(d)(4)",
      "provision_id": "/us/cfr/t45/s1326.20/d/4",
      "official_url": "https://www.ecfr.gov/current/title-45/section-1326.20#p-1326.20(d)(4)",
      "words": "The redesignation shall not be effective until 10 working days after notifying the current agency",
      "target_citation": "",
      "target_id": "",
      "explanation": "The redesignation can take effect after 10 working days if unappealed, even though paragraph (e)(1) gives the agency 20 days to file an appeal.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "two figures",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_ee578a846a6a",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 713,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "19b5660c48b4",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 148.316(b)",
      "provision_id": "/us/cfr/t45/s148.316/b",
      "official_url": "https://www.ecfr.gov/current/title-45/section-148.316#p-148.316(b)",
      "words": "All other narrative in the application must be submitted on 8 1/2 × 11 inches white paper.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b)(2) requires submitting narrative on physical white paper, whereas paragraphs (c) and (e) require submitting the application electronically through grants.gov.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_19b5660c48b4",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 714,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "269110827b8b",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 149.510(c)(1)(iv)(A)(3)",
      "provision_id": "/us/cfr/t45/s149.510/c/1/iv/A/3",
      "official_url": "https://www.ecfr.gov/current/title-45/section-149.510#p-149.510(c)(1)(iv)(A)(3)",
      "words": "no later than 1 business day after the date of preliminary selection of the certified IDR entity",
      "target_citation": "",
      "target_id": "",
      "explanation": "Gives two conflicting deadlines for the same notice: 1 business day after preliminary selection (before the 3-business-day attestation period ends) and 1 business day after that 3-business-day period.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "two figures",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_269110827b8b",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 715,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "3ebfa16336c7",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 149.610(b)(1)(vi)(A)",
      "provision_id": "/us/cfr/t45/s149.610/b/1/vi/A",
      "official_url": "https://www.ecfr.gov/current/title-45/section-149.610#p-149.610(b)(1)(vi)(A)",
      "words": "When a primary item or service is scheduled at least 3 business days before the date the item or service is scheduled to be furnished",
      "target_citation": "45 CFR 149.610(b)(1)(vi)(B)",
      "target_id": "/us/cfr/t45/s149.610/b/1/vi/B",
      "explanation": "An item scheduled \"at least 10 business days\" ahead is also scheduled \"at least 3 business days\" ahead, subjecting it to conflicting deadlines of \"1 business day\" and \"3 business days\" after scheduling.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F7.f_3ebfa16336c7",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F7.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 716,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "3942031dfee4",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 156.155(a)(3)(i)",
      "provision_id": "/us/cfr/t45/s156.155/a/3/i",
      "official_url": "https://www.ecfr.gov/current/title-45/section-156.155#p-156.155(a)(3)(i)",
      "words": "provides no benefits for any plan year (except as provided in paragraphs (a)(4), (b), and (c) of this section)",
      "target_citation": "",
      "target_id": "",
      "explanation": "For plan years beginning in 2027, paragraph (a)(6) permits multi-year plans to provide pre-deductible benefits, whereas paragraph (a)(3)(i) prohibits pre-deductible benefits before 2028 without excepting paragraph (a)(6).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_3942031dfee4",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 717,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "c7757231253f",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 156.515(d)",
      "provision_id": "/us/cfr/t45/s156.515/d",
      "official_url": "https://www.ecfr.gov/current/title-45/section-156.515#p-156.515(d)",
      "words": "Loan recipients must meet the standards of § 156.515 no later than five years following initial drawdown of the Start-up Loan or three years",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (d) omits whether the earlier or later of the two deadlines applies when a recipient receives both loans, and also sets a five- or three-year deadline to meet § 156.515 standards, conflicting with paragraph (c)(3)'s shorter deadlines within § 156.515.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_c7757231253f",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 718,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "72d148cfae19",
      "family": "logic",
      "kind": "contradiction",
      "basis": "reading",
      "citation": "45 CFR 162.1202(d)",
      "provision_id": "/us/cfr/t45/s162.1202/d",
      "official_url": "https://www.ecfr.gov/current/title-45/section-162.1202#p-162.1202(d)",
      "words": "For the period from August 14, 2027 through April 14, 2028, both of the following:",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraphs (c) and (d) overlap on August 14, 2027, simultaneously prescribing only paragraph (b)(2) standards and both (c) and (d)(2) standards.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Contradiction.F5.f_72d148cfae19",
      "lean_file": "UsLaw/Faults/Cfr/Contradiction/F5.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 719,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "9182f644796f",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 1445j(a)(2)(A)(ii)",
      "provision_id": "/us/usc/t7/s1445j/a/2/A/ii",
      "official_url": "https://www.govinfo.gov/link/uscode/7/1445j?type=usc&year=mostrecent&link-type=html",
      "words": "except that not more than 50 percent of the payments may be made in commodities or the certificates in the case of any producer",
      "target_citation": "",
      "target_id": "",
      "explanation": "Subparagraph (A) lists clause (ii) (commodities and certificates alone) as a standalone form of payment separate from clause (iii) (a combination with cash), yet the 50 percent cap inside clause (ii) forbids paying 100 percent in commodities or certificates, making clause (ii) impossible alone.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_9182f644796f",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1400,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "83095f972aef",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 1964(b)(2)",
      "provision_id": "/us/usc/t7/s1964/b/2",
      "official_url": "https://www.govinfo.gov/link/uscode/7/1964?type=usc&year=mostrecent&link-type=html",
      "words": "For loans or portions of loans in excess of the amount of the applicant’s actual loss caused by the disaster, as limited under subsection (a)(1)",
      "target_citation": "",
      "target_id": "",
      "explanation": "Subsection (a)(1) prohibits making any loan under this subchapter that exceeds the actual loss caused by a disaster, leaving no loans or portions of loans in excess of actual loss to which subsection (b)(2) can apply.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_83095f972aef",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1401,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "955c3456e848",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 2702(r)",
      "provision_id": "/us/usc/t7/s2702/r",
      "official_url": "https://www.govinfo.gov/link/uscode/7/2702?type=usc&year=mostrecent&link-type=html",
      "words": "The term “started pullet” means a hen less than twenty weeks of age.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (d) defines “hen” as twenty weeks of age or over, so “a hen less than twenty weeks of age” in paragraph (r) describes a class with no members.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_955c3456e848",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1402,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "786b6ba432d6",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 6204(b)(4)",
      "provision_id": "/us/usc/t7/s6204/b/4",
      "official_url": "https://www.govinfo.gov/link/uscode/7/6204?type=usc&year=mostrecent&link-type=html",
      "words": "Subsequent appointments to the Board shall be for a term of 3 years, except that— as designated by the Secretary",
      "target_citation": "",
      "target_id": "",
      "explanation": "Following the 1993 amendment establishing a 30-month initial term, the unamended staggering exception in (A)–(C) applies to 'Subsequent appointments', conflicting with the general 3-year rule for all 7 members.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_786b6ba432d6",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1403,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "413de12cae90",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 8716(f)(1)(A)",
      "provision_id": "/us/usc/t7/s8716/f/1/A",
      "official_url": "https://www.govinfo.gov/link/uscode/7/8716?type=usc&year=mostrecent&link-type=html",
      "words": "November 14, 2008; or",
      "target_citation": "",
      "target_id": "",
      "explanation": "The 45-day period beginning on October 13, 2008, always ends in late November 2008, which is strictly later than November 14, 2008, rendering the 'until the later of' comparison with November 14, 2008, vacuous.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_413de12cae90",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1404,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "63ce98b7f844",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 9015(c)",
      "provision_id": "/us/usc/t7/s9015/c",
      "official_url": "https://www.govinfo.gov/link/uscode/7/9015?type=usc&year=mostrecent&link-type=html",
      "words": "make a unanimous election under subsection (a) for the 2014 crop year, the 2019 crop year, or the 2026 crop year",
      "target_citation": "",
      "target_id": "",
      "explanation": "Subsection (c) assumes a separate election under subsection (a) for the 2026 crop year (with deemed coverage for 2020–2023 and 2027–2031), but subsection (a) establishes only two election periods (2014–2018 and 2019–2031) with no 2026 election.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_63ce98b7f844",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1405,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "94f15537950f",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "7 U.S.C. 936c(b)(1)",
      "provision_id": "/us/usc/t7/s936c/b/1",
      "official_url": "https://www.govinfo.gov/link/uscode/7/936c?type=usc&year=mostrecent&link-type=html",
      "words": "Except as provided in paragraph (2), the penalty shall be equal to the lesser of—",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (2) covers every refinancing or prepayment under this section, leaving no case where the 'lesser of' rule in paragraph (1) applies.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "never applies",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_94f15537950f",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1406,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "a50f2717e070",
      "family": "logic",
      "kind": "impossibleRule",
      "basis": "reading",
      "citation": "8 U.S.C. 1188(b)(2)(B)",
      "provision_id": "/us/usc/t8/s1188/b/2/B",
      "official_url": "https://www.govinfo.gov/link/uscode/8/1188?type=usc&year=mostrecent&link-type=html",
      "words": "No employer may be denied certification under subparagraph (A) for more than three years for any violation described in such subparagraph.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Subparagraph (A) only authorizes denying certification for violations occurring within the previous two-year period, conflicting with subparagraph (B)'s three-year cap on denials under subparagraph (A).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Usc.ImpossibleRule.F0.f_a50f2717e070",
      "lean_file": "UsLaw/Faults/Usc/ImpossibleRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1407,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "7e2eb65e95e1",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix D to Subpart F of Part 431, paragraph (b)",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-D-to-Subpart-F-of-Part-431/b",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20D%20to%20Subpart%20F%20of%20Part%20431",
      "words": "0> X ≤20",
      "target_citation": "",
      "target_id": "",
      "explanation": "The inequality '0> X ≤20' (and subsequent rows) uses '>' instead of '<', inverting the intended piping length ranges.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_7e2eb65e95e1",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1408,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "12fed534019b",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "10 CFR 1303.107(d)(1)",
      "provision_id": "/us/cfr/t10/s1303.107/d/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1303.107#p-1303.107(d)(1)",
      "words": "because of “usual circumstances” as defined",
      "target_citation": "",
      "target_id": "",
      "explanation": "'usual circumstances' under the heading 'Unusual circumstances' is a typo for 'unusual circumstances', reversing the literal meaning.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_12fed534019b",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1409,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "3a12fa6fb68d",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "10 CFR 429.46(a)(2)(ii)",
      "provision_id": "/us/cfr/t10/s429.46/a/2/ii",
      "official_url": "https://www.ecfr.gov/current/title-10/section-429.46#p-429.46(a)(2)(ii)",
      "words": "shall be greater than or equal to the higher of",
      "target_citation": "",
      "target_id": "",
      "explanation": "Higher-favored efficiency measures use LCL/0.95 and must be less than or equal to the lower value, not greater than or equal to the higher.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_3a12fa6fb68d",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1410,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "79ab6be100c5",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "10 CFR 429.68(a)(2)(ii)",
      "provision_id": "/us/cfr/t10/s429.68/a/2/ii",
      "official_url": "https://www.ecfr.gov/current/title-10/section-429.68#p-429.68(a)(2)(ii)",
      "words": "equal to the high:",
      "target_citation": "",
      "target_id": "",
      "explanation": "'Less than or equal to the high:' is broken grammar and reverses the intended bound ('lower of') for conservative represented values.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_79ab6be100c5",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1411,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "a85d91e4ec28",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "10 CFR 74.43(b)(6)",
      "provision_id": "/us/cfr/t10/s74.43/b/6",
      "official_url": "https://www.ecfr.gov/current/title-10/section-74.43#p-74.43(b)(6)",
      "words": "less than 200 grams of plutonium or uranium-233 or 300 grams or more of uranium-235",
      "target_citation": "",
      "target_id": "",
      "explanation": "'300 grams or more' contradicts the 'less than' exemption threshold, inverting the intended limit for uranium-235 items.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_a85d91e4ec28",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1412,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "75d876e7a4b8",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "14 CFR part 36, Appendix G to Part 36, paragraph (i)(4)",
      "provision_id": "/us/cfr/t14/p36/app-Appendix-G-to-Part-36/i/4",
      "official_url": "https://www.ecfr.gov/current/title-14/part-36/appendix-Appendix%20G%20to%20Part%2036",
      "words": "Delta (3) = K3 log (PR/PT) where PR and PT are the test and reference engine powers respectively",
      "target_citation": "",
      "target_id": "",
      "explanation": "Defines PR and PT as test and reference engine powers respectively (reversing the standard R=reference, T=test notation used in HT/HR and MR/MT), inverting the sign of the power correction.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_75d876e7a4b8",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1413,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "2279c0928e56",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "14 CFR 171.315(a)(3)",
      "provision_id": "/us/cfr/t14/s171.315/a/3",
      "official_url": "https://www.ecfr.gov/current/title-14/section-171.315#p-171.315(a)(3)",
      "words": "to a level not less than",
      "target_citation": "",
      "target_id": "",
      "explanation": "'not less than' reverses the power-reduction fault threshold, triggering shutdown at or above the specified level instead of below it.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_2279c0928e56",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1414,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "f205c9530a01",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "14 CFR 63.42(b)",
      "provision_id": "/us/cfr/t14/s63.42/b",
      "official_url": "https://www.ecfr.gov/current/title-14/section-63.42#p-63.42(b)",
      "words": "will be excepted as evidence",
      "target_citation": "",
      "target_id": "",
      "explanation": "Uses 'excepted' instead of 'accepted', reversing the literal meaning of the sentence.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_f205c9530a01",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1415,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "17aeecf69ae2",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "17 CFR 201.34(b)(4)",
      "provision_id": "/us/cfr/t17/s201.34/b/4",
      "official_url": "https://www.ecfr.gov/current/title-17/section-201.34#p-201.34(b)(4)",
      "words": "with more than 500 employees",
      "target_citation": "",
      "target_id": "",
      "explanation": "Omits 'not' before 'more than 500 employees', inverting eligibility contrary to 5 U.S.C. 504(b)(1)(B) and parallel paragraphs.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_17aeecf69ae2",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1416,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "f7c9a83a36ae",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "18 CFR 367.4116(b)",
      "provision_id": "/us/cfr/t18/s367.4116/b",
      "official_url": "https://www.ecfr.gov/current/title-18/section-367.4116#p-367.4116(b)",
      "words": "Income taxes relating to losses, recorded in this account",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a) directs recording gains in this account, so paragraph (b)'s reference to \"losses, recorded in this account\" is erroneous.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_f7c9a83a36ae",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1417,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "cdfe7b66cfb8",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "19 CFR 210.4(d)(2)(iii)(B)",
      "provision_id": "/us/cfr/t19/s210.4/d/2/iii/B",
      "official_url": "https://www.ecfr.gov/current/title-19/section-210.4#p-210.4(d)(2)(iii)(B)",
      "words": "(B) Such termination is the result of—",
      "target_citation": "",
      "target_id": "",
      "explanation": "Requiring both (A) and (B) literally bars sua sponte monetary sanctions unless the proceeding terminates via withdrawal, settlement, consent, or arbitration.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_cdfe7b66cfb8",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1418,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "53a8bf00839a",
      "family": "logic",
      "kind": "invertedRule",
      "basis": "reading",
      "citation": "2 CFR part 602, Appendix A to Part 602, paragraph (5)(i)",
      "provision_id": "/us/cfr/t2/p602/app-Appendix-A-to-Part-602/5/i",
      "official_url": "https://www.ecfr.gov/current/title-2/part-602/appendix-Appendix%20A%20to%20Part%20602",
      "words": "until the sub-recipient has taken",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (5) addresses the recipient's failure to comply, but (5)(i) erroneously requires remedial action by 'the sub-recipient'.",
      "severity": "high",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.InvertedRule.F0.f_53a8bf00839a",
      "lean_file": "UsLaw/Faults/Cfr/InvertedRule/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/logic.jsonl",
          "line": 1419,
          "blob_sha": "98e831e17e044e13498dc26a6c1d4b7a09a59415"
        }
      ]
    },
    {
      "id": "eb43df64fbc3",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 21.45",
      "provision_id": "/us/cfr/t1/s21.45",
      "official_url": "https://www.ecfr.gov/current/title-1/section-21.45",
      "words": "49 U.S.C. 1657",
      "target_citation": "49 U.S.C. 1657",
      "target_id": "/us/usc/t49/s1657",
      "explanation": "49 U.S.C. 1657 was repealed and recodified to 49 U.S.C. 322 et seq. in 1983.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "authority note",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F176.f_eb43df64fbc3",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F176.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 1,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 1,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F176.lean",
        "line": 259,
        "theorem": "ok0",
        "statement": "theorem ok0 : [f_c1b1b7e4a2ec, f_5e5057f4886f, f_da29bcf33e4f, f_5c9cd637ada2, f_d35316361420, f_d50286a31361, f_a8f1d02d6fda, f_eb43df64fbc3, f_296aef0902ef, f_df83cbb2f731].all Fault.ok = true := by decide +kernel",
        "blob_sha": "19cae3717bf4cb20a86a1635d6d16e21266bf540",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "05bcf1862c95",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 21.52",
      "provision_id": "/us/cfr/t1/s21.52",
      "official_url": "https://www.ecfr.gov/current/title-1/section-21.52",
      "words": "49 U.S.C. 1354",
      "target_citation": "49 U.S.C. 1354",
      "target_id": "/us/usc/t49/s1354",
      "explanation": "49 U.S.C. 1354 was recodified as 49 U.S.C. 40113 in 1994.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "authority note",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F169.f_05bcf1862c95",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F169.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 2,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 2,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F169.lean",
        "line": 241,
        "theorem": "ok7",
        "statement": "theorem ok7 : [f_8f265a9097ae, f_359f7ae41f54, f_fa0b1594dc22, f_38b4917eb366, f_05bcf1862c95, f_4a4f914159b4, f_fc2578583ea7, f_8e67142128c6, f_408d98c5832e, f_477e0eebf598].all Fault.ok = true := by decide +kernel",
        "blob_sha": "338e9f4c2276e1d0a1e3b07dad6082bc6656ad9b",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "22e48de60863",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 21.52",
      "provision_id": "/us/cfr/t1/s21.52",
      "official_url": "https://www.ecfr.gov/current/title-1/section-21.52",
      "words": "49 U.S.C. 1654",
      "target_citation": "49 U.S.C. 1654",
      "target_id": "/us/usc/t49/s1654",
      "explanation": "49 U.S.C. 1654 was recodified in 1994 to 49 U.S.C. 22101 et seq.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "authority note",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F174.f_22e48de60863",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F174.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 3,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 3,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F174.lean",
        "line": 242,
        "theorem": "ok6",
        "statement": "theorem ok6 : [f_947788d4902a, f_04879850bba5, f_aeaf2f58d5b8, f_22e48de60863, f_3321025985da, f_64e400869f6f, f_2acba1921d97, f_951b71bd5070, f_999697434308, f_d97215c553d9].all Fault.ok = true := by decide +kernel",
        "blob_sha": "819de5af36425306708ae88132f41a635adfec29",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "28ae35867ff3",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 601.3",
      "provision_id": "/us/cfr/t1/s601.3",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.3",
      "words": "40 U.S.C. 8702(a)(1)",
      "target_citation": "40 U.S.C. 8702(a)(1)",
      "target_id": "/us/usc/t40/s8702/a/1",
      "explanation": "40 U.S.C. 8702 has paragraphs (1)-(4) directly, with no subsection (a).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F159.f_28ae35867ff3",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F159.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 4,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 10,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F159.lean",
        "line": 261,
        "theorem": "ok7",
        "statement": "theorem ok7 : [f_10eb22436c75, f_28ae35867ff3, f_1335c2824250, f_855f3abead1b, f_182a991d337f, f_331d17f73168, f_17b356926368, f_78ebcf0d0468, f_ce2654feab17, f_b65a0ba7e67a].all Fault.ok = true := by decide +kernel",
        "blob_sha": "b6e50338c305f5dea239dfc04e3ad5317e55d42d",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "7cc73fdb225d",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 601.3",
      "provision_id": "/us/cfr/t1/s601.3",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.3",
      "words": "40 U.S.C. 1508",
      "target_citation": "40 U.S.C. 1508",
      "target_id": "/us/usc/t40/s1508",
      "explanation": "40 U.S.C. 1508 does not exist; typo for 40 CFR part 1508.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F154.f_7cc73fdb225d",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F154.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 5,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 11,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F154.lean",
        "line": 269,
        "theorem": "ok1",
        "statement": "theorem ok1 : [f_b77c86054ed3, f_c286fa8f14d0, f_7a60261d28c6, f_95f05d02e489, f_e8311b147db8, f_d4b10e76b71d, f_4234c8c64bb7, f_ac8826558cd3, f_aa42c56b248e, f_7cc73fdb225d].all Fault.ok = true := by decide +kernel",
        "blob_sha": "b66fad920e3be18c144e68fe665dcecdde13302f",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "514fea03eb3c",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 602.1",
      "provision_id": "/us/cfr/t1/s602.1",
      "official_url": "https://www.ecfr.gov/current/title-1/section-602.1",
      "words": "5 U.S.C. 522a",
      "target_citation": "5 U.S.C. 522a",
      "target_id": "/us/usc/t5/s522a",
      "explanation": "Typo for the Privacy Act, which is 5 U.S.C. 552a, not 522a.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F177.f_514fea03eb3c",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F177.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 6,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 12,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F177.lean",
        "line": 294,
        "theorem": "ok5",
        "statement": "theorem ok5 : [f_9de7ae30b9bc, f_3e31e17313b3, f_7d23e70f69db, f_1d618d10a8cc, f_f0b804a6f2ba, f_ad4413b2f7a1, f_d03e561d40e0, f_0081708f14bc, f_514fea03eb3c, f_52efefe5658e].all Fault.ok = true := by decide +kernel",
        "blob_sha": "9f11803276ad188ff9da7dd0138298994a0d6b25",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "408f957cf724",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "1 CFR 602.14(c)(1)",
      "provision_id": "/us/cfr/t1/s602.14/c/1",
      "official_url": "https://www.ecfr.gov/current/title-1/section-602.14#p-602.14(c)(1)",
      "words": "§ 602.3(f)",
      "target_citation": "1 CFR 602.3(f)",
      "target_id": "/us/cfr/t1/s602.3/f",
      "explanation": "1 CFR 602.3 only has paragraphs (1)-(3), not paragraph (f).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F0.f_408f957cf724",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 7,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 13,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
        "line": 79,
        "theorem": "ok0",
        "statement": "theorem ok0 : [f_408f957cf724].all Fault.ok = true := by decide +kernel",
        "blob_sha": "25086ee82682886aa9d7a29b730769aa55c7e2f1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "76b71564d4cf",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 1021, Appendix B to Part 1021, paragraph (5)(p)(m)",
      "provision_id": "/us/cfr/t10/p1021/app-Appendix-B-to-Part-1021/5/p/m",
      "official_url": "https://www.ecfr.gov/current/title-10/part-1021/appendix-Appendix%20B%20to%20Part%201021",
      "words": "40 CFR 262.34(d)",
      "target_citation": "40 CFR 262.34(d)",
      "target_id": "/us/cfr/t40/s262.34(d)",
      "explanation": "40 CFR 262.34 was removed and reorganized into 40 CFR 262.16 and 262.17.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F87.f_76b71564d4cf",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F87.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 8,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 14,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F87.lean",
        "line": 247,
        "theorem": "ok8",
        "statement": "theorem ok8 : [f_489a492be682, f_028a0605a37e, f_3d37247cdd28, f_6dbf8b9db178, f_0669b58f6b52, f_24c5cbb7d9fb, f_d46961930981, f_b7d56e74f401, f_716b582bdcde, f_76b71564d4cf].all Fault.ok = true := by decide +kernel",
        "blob_sha": "30cfd02fc9fd9b6dd7da6c0ef8ffd60434182f63",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "165d250595bd",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 20, Appendix B to Part 20",
      "provision_id": "/us/cfr/t10/p20/app-Appendix-B-to-Part-20",
      "official_url": "https://www.ecfr.gov/current/title-10/part-20/appendix-Appendix%20B%20to%20Part%2020",
      "words": "§§ 20.1 through 20.601",
      "target_citation": "10 CFR 20.601",
      "target_id": "/us/cfr/t10/s20.601",
      "explanation": "10 CFR 20.601 no longer exists; Part 20 was revised and renumbered starting at § 20.1001.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F57.f_165d250595bd",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 9,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 15,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
        "line": 241,
        "theorem": "ok0",
        "statement": "theorem ok0 : [f_520a3d0e4fe3, f_165d250595bd, f_79ba37911963, f_dc7179e6a2ff, f_9eec8e1e66a8, f_c9a07c746a8e, f_1f36fba4a98e, f_6ee0d8353319, f_ec9e294d5385, f_61b2f494ee79].all Fault.ok = true := by decide +kernel",
        "blob_sha": "86dce390629236b2cdb06f5f52f2ee7480fa237a",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "520a3d0e4fe3",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 20, Appendix B to Part 20",
      "provision_id": "/us/cfr/t10/p20/app-Appendix-B-to-Part-20",
      "official_url": "https://www.ecfr.gov/current/title-10/part-20/appendix-Appendix%20B%20to%20Part%2020",
      "words": "§§ 20.1 through 20.601",
      "target_citation": "10 CFR 20.1",
      "target_id": "/us/cfr/t10/s20.1",
      "explanation": "10 CFR 20.1 no longer exists; Part 20 was revised and renumbered starting at § 20.1001.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F57.f_520a3d0e4fe3",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 10,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 16,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
        "line": 241,
        "theorem": "ok0",
        "statement": "theorem ok0 : [f_520a3d0e4fe3, f_165d250595bd, f_79ba37911963, f_dc7179e6a2ff, f_9eec8e1e66a8, f_c9a07c746a8e, f_1f36fba4a98e, f_6ee0d8353319, f_ec9e294d5385, f_61b2f494ee79].all Fault.ok = true := by decide +kernel",
        "blob_sha": "86dce390629236b2cdb06f5f52f2ee7480fa237a",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "ee2dfdae977a",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 429, Appendix A to Subpart C of Part 429, paragraph (a)",
      "provision_id": "/us/cfr/t10/p429/app-Appendix-A-to-Subpart-C-of-Part-429/a",
      "official_url": "https://www.ecfr.gov/current/title-10/part-429/appendix-Appendix%20A%20to%20Subpart%20C%20of%20Part%20429",
      "words": "§ 429.57(e)(1)(i)",
      "target_citation": "10 CFR 429.57(e)(1)(i)",
      "target_id": "/us/cfr/t10/s429.57/e/1/i",
      "explanation": "Live reference to 10 CFR 429.57(e)(1)(i), which does not exist in section 429.57.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F0.f_ee2dfdae977a",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 11,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 17,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
        "line": 94,
        "theorem": "ok15",
        "statement": "theorem ok15 : [f_ee2dfdae977a].all Fault.ok = true := by decide +kernel",
        "blob_sha": "25086ee82682886aa9d7a29b730769aa55c7e2f1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "a4a20f47b739",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 429, Appendix B to Subpart C of Part 429, paragraph (a)",
      "provision_id": "/us/cfr/t10/p429/app-Appendix-B-to-Subpart-C-of-Part-429/a",
      "official_url": "https://www.ecfr.gov/current/title-10/part-429/appendix-Appendix%20B%20to%20Subpart%20C%20of%20Part%20429",
      "words": "§ 429.57(e)(1)(ii)",
      "target_citation": "10 CFR 429.57(e)(1)(ii)",
      "target_id": "/us/cfr/t10/s429.57/e/1/ii",
      "explanation": "Live reference to 10 CFR 429.57(e)(1)(ii), which does not exist in section 429.57.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F0.f_a4a20f47b739",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 12,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 18,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F0.lean",
        "line": 95,
        "theorem": "ok16",
        "statement": "theorem ok16 : [f_a4a20f47b739].all Fault.ok = true := by decide +kernel",
        "blob_sha": "25086ee82682886aa9d7a29b730769aa55c7e2f1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "12047802489e",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 50, Appendix N to Part 50",
      "provision_id": "/us/cfr/t10/p50/app-Appendix-N-to-Part-50",
      "official_url": "https://www.ecfr.gov/current/title-10/part-50/appendix-Appendix%20N%20to%20Part%2050",
      "words": "§§ 2.715a, 2.716",
      "target_citation": "10 CFR 2.716",
      "target_id": "/us/cfr/t10/s2.716",
      "explanation": "10 CFR 2.716 no longer exists after the 2004 reorganization of Part 2.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F56.f_12047802489e",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 13,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 19,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
        "line": 286,
        "theorem": "ok9",
        "statement": "theorem ok9 : [f_f889d2722159, f_e0192db7f8bb, f_eb5495fde5f8, f_f49257d28861, f_1bfc77186cd7, f_870825e7355b, f_12047802489e, f_f2cf0f92d704, f_89dcb1b81d98, f_1167d9a4ad77].all Fault.ok = true := by decide +kernel",
        "blob_sha": "89dcce86f008bf47efcbc81c125b3567ec285ff1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "870825e7355b",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 50, Appendix N to Part 50",
      "provision_id": "/us/cfr/t10/p50/app-Appendix-N-to-Part-50",
      "official_url": "https://www.ecfr.gov/current/title-10/part-50/appendix-Appendix%20N%20to%20Part%2050",
      "words": "§§ 2.715a, 2.716",
      "target_citation": "10 CFR 2.715a",
      "target_id": "/us/cfr/t10/s2.715a",
      "explanation": "10 CFR 2.715a no longer exists after the 2004 reorganization of Part 2.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F56.f_870825e7355b",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 14,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        },
        {
          "path": "results/mechanical.jsonl",
          "line": 20,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
        "line": 286,
        "theorem": "ok9",
        "statement": "theorem ok9 : [f_f889d2722159, f_e0192db7f8bb, f_eb5495fde5f8, f_f49257d28861, f_1bfc77186cd7, f_870825e7355b, f_12047802489e, f_f2cf0f92d704, f_89dcb1b81d98, f_1167d9a4ad77].all Fault.ok = true := by decide +kernel",
        "blob_sha": "89dcce86f008bf47efcbc81c125b3567ec285ff1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "89dcb1b81d98",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR part 50, Appendix N to Part 50",
      "provision_id": "/us/cfr/t10/p50/app-Appendix-N-to-Part-50",
      "official_url": "https://www.ecfr.gov/current/title-10/part-50/appendix-Appendix%20N%20to%20Part%2050",
      "words": "§ 2.761a",
      "target_citation": "10 CFR 2.761a",
      "target_id": "/us/cfr/t10/s2.761a",
      "explanation": "10 CFR 2.761a no longer exists after the 2004 reorganization of Part 2.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F56.f_89dcb1b81d98",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 15,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
        "line": 286,
        "theorem": "ok9",
        "statement": "theorem ok9 : [f_f889d2722159, f_e0192db7f8bb, f_eb5495fde5f8, f_f49257d28861, f_1bfc77186cd7, f_870825e7355b, f_12047802489e, f_f2cf0f92d704, f_89dcb1b81d98, f_1167d9a4ad77].all Fault.ok = true := by decide +kernel",
        "blob_sha": "89dcce86f008bf47efcbc81c125b3567ec285ff1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "bd9c48ad9a8d",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR 1008.3(b)(2)",
      "provision_id": "/us/cfr/t10/s1008.3/b/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1008.3#p-1008.3(b)(2)",
      "words": "§ 1009.19(a)",
      "target_citation": "10 CFR 1009.19(a)",
      "target_id": "/us/cfr/t10/s1009.19(a)",
      "explanation": "Part 1009 ends at 1009.6; likely typo for 1008.19(a).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F56.f_bd9c48ad9a8d",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 16,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
        "line": 284,
        "theorem": "ok7",
        "statement": "theorem ok7 : [f_197f119cb309, f_792fb026eb8d, f_03821a4fd7c8, f_b05df141547d, f_bd0588743ee4, f_86b1fb220e77, f_38752a2dd826, f_cc7c9ecdef18, f_c98438e8bcee, f_bd9c48ad9a8d].all Fault.ok = true := by decide +kernel",
        "blob_sha": "89dcce86f008bf47efcbc81c125b3567ec285ff1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "26349e47a816",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR 1009.1",
      "provision_id": "/us/cfr/t10/s1009.1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1009.1",
      "words": "31 U.S.C. 483a",
      "target_citation": "31 U.S.C. 483a",
      "target_id": "/us/usc/t31/s483a",
      "explanation": "31 U.S.C. 483a was recodified to 31 U.S.C. 9701 in 1982.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "authority note",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F151.f_26349e47a816",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F151.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 17,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F151.lean",
        "line": 270,
        "theorem": "ok4",
        "statement": "theorem ok4 : [f_cd75a059a571, f_53fb669a3fee, f_13c27a453d8c, f_e4c1b4947953, f_2bc344c44d4c, f_0f096d06905a, f_279dc820fb5a, f_0b0c7eb67596, f_fbe72467109e, f_26349e47a816].all Fault.ok = true := by decide +kernel",
        "blob_sha": "f992c536c5890f607b9c9333c31205f5d786d512",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "28d596956cfe",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR 1015.103(e)(2)",
      "provision_id": "/us/cfr/t10/s1015.103/e/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1015.103#p-1015.103(e)(2)",
      "words": "10 CFR 600.112(f)",
      "target_citation": "10 CFR 600.112(f)",
      "target_id": "/us/cfr/t10/s600.112(f)",
      "explanation": "10 CFR part 600 has been removed.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F57.f_28d596956cfe",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 18,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
        "line": 243,
        "theorem": "ok2",
        "statement": "theorem ok2 : [f_ad7dee11456f, f_c420fbb6cb20, f_8be8c1c38f2b, f_28057b16ca6c, f_abec20e3fc51, f_0d05e43b2d2b, f_e5d5613ae5a1, f_28d596956cfe, f_179014e0af08, f_9ff68d52efe3].all Fault.ok = true := by decide +kernel",
        "blob_sha": "86dce390629236b2cdb06f5f52f2ee7480fa237a",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "59c53bc21115",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR 1015.103(e)(2)",
      "provision_id": "/us/cfr/t10/s1015.103/e/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1015.103#p-1015.103(e)(2)",
      "words": "10 CFR 600.26",
      "target_citation": "10 CFR 600.26",
      "target_id": "/us/cfr/t10/s600.26",
      "explanation": "10 CFR part 600 (including § 600.26) was removed and superseded by 2 CFR part 910.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F57.f_59c53bc21115",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 19,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F57.lean",
        "line": 244,
        "theorem": "ok3",
        "statement": "theorem ok3 : [f_8f76f7d42818, f_2df8cd429f88, f_24940aa13e09, f_59c53bc21115, f_445dba22168f, f_25649fa03ec8, f_9b1082a33aa5, f_ce8cdeed6700, f_9ba977b3fadd, f_7a898b81233f].all Fault.ok = true := by decide +kernel",
        "blob_sha": "86dce390629236b2cdb06f5f52f2ee7480fa237a",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "f3e65866ec5f",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "proved",
      "citation": "10 CFR 1022.16(a)",
      "provision_id": "/us/cfr/t10/s1022.16/a",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1022.16#p-1022.16(a)",
      "words": "10 CFR 1021.343(a)",
      "target_citation": "10 CFR 1021.343(a)",
      "target_id": "/us/cfr/t10/s1021.343(a)",
      "explanation": "10 CFR 1021.343 no longer exists in part 1021.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F56.f_f3e65866ec5f",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/proved.jsonl",
          "line": 20,
          "blob_sha": "b496c8c5cc612f3f1563c15b322a1b1930913980"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DanglingRef/F56.lean",
        "line": 285,
        "theorem": "ok8",
        "statement": "theorem ok8 : [f_6bef103c7214, f_627075e30995, f_594869e52f3c, f_415f68668fa2, f_f3e65866ec5f, f_dce1b3513e15, f_98467c2419e5, f_da73e46c55d0, f_4a45208affb1, f_f16433ede7c3].all Fault.ok = true := by decide +kernel",
        "blob_sha": "89dcce86f008bf47efcbc81c125b3567ec285ff1",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "d5fc7a79f8aa",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 304.7(a)",
      "provision_id": "/us/cfr/t1/s304.7/a",
      "official_url": "https://www.ecfr.gov/current/title-1/section-304.7#p-304.7(a)",
      "words": "3 CFR part 235",
      "target_citation": "/us/cfr/t3/p235",
      "target_id": "/us/cfr/t3/p235",
      "explanation": "3 CFR 235 (1988) is a page number in the 3 CFR compilation, not a part.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F80.f_d5fc7a79f8aa",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F80.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 4,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "970c48f0e1e6",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 457.140",
      "provision_id": "/us/cfr/t1/s457.140",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.140",
      "words": "29 CFR part 1613",
      "target_citation": "/us/cfr/t29/p1613",
      "target_id": "/us/cfr/t29/p1613",
      "explanation": "29 CFR part 1613 was removed and replaced by 29 CFR part 1614.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F77.f_970c48f0e1e6",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F77.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 5,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "f33b9ddfcfe6",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 457.170(b)",
      "provision_id": "/us/cfr/t1/s457.170/b",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.170#p-457.170(b)",
      "words": "29 CFR part 1613",
      "target_citation": "/us/cfr/t29/p1613",
      "target_id": "/us/cfr/t29/p1613",
      "explanation": "29 CFR part 1613 was removed and replaced by 29 CFR part 1614.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F77.f_f33b9ddfcfe6",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F77.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 6,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "c9c06d3ea753",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 500.140",
      "provision_id": "/us/cfr/t1/s500.140",
      "official_url": "https://www.ecfr.gov/current/title-1/section-500.140",
      "words": "29 CFR part 1613",
      "target_citation": "/us/cfr/t29/p1613",
      "target_id": "/us/cfr/t29/p1613",
      "explanation": "29 CFR part 1613 was removed and replaced by 29 CFR part 1614.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F77.f_c9c06d3ea753",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F77.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 7,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "6b217a69974c",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 500.170(b)",
      "provision_id": "/us/cfr/t1/s500.170/b",
      "official_url": "https://www.ecfr.gov/current/title-1/section-500.170#p-500.170(b)",
      "words": "29 CFR part 1613",
      "target_citation": "/us/cfr/t29/p1613",
      "target_id": "/us/cfr/t29/p1613",
      "explanation": "29 CFR part 1613 was removed and replaced by 29 CFR part 1614.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F77.f_6b217a69974c",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F77.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 8,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "e9cfd9bdc62a",
      "family": "reference",
      "kind": "danglingRef",
      "basis": "mechanical",
      "citation": "1 CFR 601.1(a)",
      "provision_id": "/us/cfr/t1/s601.1/a",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.1#p-601.1(a)",
      "words": "40 CFR parts 1501",
      "target_citation": "/us/cfr/t40/p1501",
      "target_id": "/us/cfr/t40/p1501",
      "explanation": "40 CFR part 1501 (CEQ NEPA regulations) was rescinded and no longer exists.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DanglingRef.F86.f_e9cfd9bdc62a",
      "lean_file": "UsLaw/Faults/Cfr/DanglingRef/F86.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/mechanical.jsonl",
          "line": 9,
          "blob_sha": "213b2a12b115db906686680a6c2f3f8e300fa599"
        }
      ]
    },
    {
      "id": "29084eb739f6",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "10 CFR 1703.107(b)(6)(iii)",
      "provision_id": "/us/cfr/t10/s1703.107/b/6/iii",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1703.107#p-1703.107(b)(6)(iii)",
      "words": "(iii) Commercial requests.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b)(6) skips subparagraph (ii), jumping directly from (b)(6)(i) to (b)(6)(iii).",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_29084eb739f6",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 1,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "62244ee076b2",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "10 CFR 821.1",
      "provision_id": "/us/cfr/t10/s821.1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-821.1",
      "words": "(f) then (h)",
      "target_citation": "10 CFR 821.1(g)",
      "target_id": "/us/cfr/t10/s821.1/g",
      "explanation": "Paragraph (g) is skipped between (f) and (h) in 10 CFR 821.1.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_62244ee076b2",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 2,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 129,
        "theorem": "ok0",
        "statement": "theorem ok0 : [f_62244ee076b2].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "372f29684795",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "11 CFR 4.9(a)",
      "provision_id": "/us/cfr/t11/s4.9/a",
      "official_url": "https://www.ecfr.gov/current/title-11/section-4.9#p-4.9(a)",
      "words": "(5) Time limit for compliance.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a) skips directly from subparagraph (3) to subparagraph (5) with no (4).",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_372f29684795",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 3,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "31feb52fbccd",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "12 CFR 225.182",
      "provision_id": "/us/cfr/t12/s225.182",
      "official_url": "https://www.ecfr.gov/current/title-12/section-225.182",
      "words": "(d) then (f)",
      "target_citation": "12 CFR 225.182(e)",
      "target_id": "/us/cfr/t12/s225.182/e",
      "explanation": "Paragraph (e) is skipped between paragraphs (d) and (f) in 12 CFR 225.182.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_31feb52fbccd",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 4,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 130,
        "theorem": "ok1",
        "statement": "theorem ok1 : [f_31feb52fbccd].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "9028fd67b662",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "14 CFR 91.107(a)(3)(iii)(B)(3)",
      "provision_id": "/us/cfr/t14/s91.107/a/3/iii/B/3",
      "official_url": "https://www.ecfr.gov/current/title-14/section-91.107#p-91.107(a)(3)(iii)(B)(3)",
      "words": "(ii) That the seat was manufactured",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a)(3)(iii)(B)(3) lists items (ii), (iii), and (iv) with no item (i).",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_9028fd67b662",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 5,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "7f13b0c63735",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "16 CFR 1500.86(b)",
      "provision_id": "/us/cfr/t16/s1500.86/b",
      "official_url": "https://www.ecfr.gov/current/title-16/section-1500.86#p-1500.86(b)",
      "words": "(b) [Reserved] (9) Boston Billow Nursing",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (9) is an exemption belonging under (a) after (a)(8), but was mistakenly placed after '(b) [Reserved]'.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_7f13b0c63735",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 6,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "3d3f0f9a7664",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "17 CFR 200.13",
      "provision_id": "/us/cfr/t17/s200.13",
      "official_url": "https://www.ecfr.gov/current/title-17/section-200.13",
      "words": "(b) then (d)",
      "target_citation": "17 CFR 200.13(c)",
      "target_id": "/us/cfr/t17/s200.13/c",
      "explanation": "Paragraph (c) is missing between (b) and (d).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_3d3f0f9a7664",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 7,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 131,
        "theorem": "ok2",
        "statement": "theorem ok2 : [f_3d3f0f9a7664].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "7037794a9532",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "20 CFR 408.1235(a)",
      "provision_id": "/us/cfr/t20/s408.1235/a",
      "official_url": "https://www.ecfr.gov/current/title-20/section-408.1235#p-408.1235(a)",
      "words": "(1) then (3)",
      "target_citation": "20 CFR 408.1235(a)(2)",
      "target_id": "/us/cfr/t20/s408.1235/a/2",
      "explanation": "20 CFR 408.1235(a) jumps from paragraph (1) directly to (3) with no (2).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_7037794a9532",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 8,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 132,
        "theorem": "ok3",
        "statement": "theorem ok3 : [f_7037794a9532].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "5ac8330f2c8b",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "20 CFR 658.411(c)",
      "provision_id": "/us/cfr/t20/s658.411/c",
      "official_url": "https://www.ecfr.gov/current/title-20/section-658.411#p-658.411(c)",
      "words": "(2) Any complaints received either",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (c) includes an inline '(2)' without a preceding '(1)'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_5ac8330f2c8b",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 9,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "c1913ec2ef08",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "21 CFR 1114.41(a)(1)(xi)",
      "provision_id": "/us/cfr/t21/s1114.41/a/1/xi",
      "official_url": "https://www.ecfr.gov/current/title-21/section-1114.41#p-1114.41(a)(1)(xi)",
      "words": "(xi) A summary of all consumer",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (a)(1) jumps from (viii) directly to (xi), skipping (ix) and (x).",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_c1913ec2ef08",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 10,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "1c11f7519149",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "23 CFR 658.17",
      "provision_id": "/us/cfr/t23/s658.17",
      "official_url": "https://www.ecfr.gov/current/title-23/section-658.17",
      "words": "(k) then (m)",
      "target_citation": "23 CFR 658.17(l)",
      "target_id": "/us/cfr/t23/s658.17/l",
      "explanation": "Paragraph (l) is omitted between paragraphs (k) and (m) with no reserving text shown.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_1c11f7519149",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 11,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 133,
        "theorem": "ok4",
        "statement": "theorem ok4 : [f_1c11f7519149].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "c68c33049808",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "25 CFR 11.451(c)",
      "provision_id": "/us/cfr/t25/s11.451/c",
      "official_url": "https://www.ecfr.gov/current/title-25/section-11.451#p-11.451(c)",
      "words": "(4) then (6)",
      "target_citation": "25 CFR 11.451(c)(5)",
      "target_id": "/us/cfr/t25/s11.451/c/5",
      "explanation": "25 CFR 11.451(c) jumps from paragraph (4) to (6), omitting (5).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_c68c33049808",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 12,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 134,
        "theorem": "ok5",
        "statement": "theorem ok5 : [f_c68c33049808].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "6100af0e874d",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "26 CFR 1.863-10",
      "provision_id": "/us/cfr/t26/s1.863-10",
      "official_url": "https://www.ecfr.gov/current/title-26/section-1.863-10",
      "words": "(e) then (g)",
      "target_citation": "26 CFR 1.863-10(f)",
      "target_id": "/us/cfr/t26/s1.863-10/f",
      "explanation": "Paragraph (f) is missing between (e) and (g).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_6100af0e874d",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 13,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 135,
        "theorem": "ok6",
        "statement": "theorem ok6 : [f_6100af0e874d].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "825a33a2c2ed",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "26 CFR 48.4042-1(g)",
      "provision_id": "/us/cfr/t26/s48.4042-1/g",
      "official_url": "https://www.ecfr.gov/current/title-26/section-48.4042-1#p-48.4042-1(g)",
      "words": "(19) then (21)",
      "target_citation": "26 CFR 48.4042-1(g)(20)",
      "target_id": "/us/cfr/t26/s48.4042-1/g/20",
      "explanation": "Paragraph (g)(20) is missing between (g)(19) and (g)(21).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_825a33a2c2ed",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 14,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 136,
        "theorem": "ok7",
        "statement": "theorem ok7 : [f_825a33a2c2ed].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "1896cdffd580",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "mechanical",
      "citation": "28 CFR 16.91(h)",
      "provision_id": "/us/cfr/t28/s16.91/h",
      "official_url": "https://www.ecfr.gov/current/title-28/section-16.91#p-16.91(h)",
      "words": "(4) then (6)",
      "target_citation": "28 CFR 16.91(h)(5)",
      "target_id": "/us/cfr/t28/s16.91/h/5",
      "explanation": "Paragraph (h) skips from (4) directly to (6) without a (5) or [Reserved] placeholder.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_1896cdffd580",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 15,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "437252f73777",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "29 CFR 1953.2",
      "provision_id": "/us/cfr/t29/s1953.2",
      "official_url": "https://www.ecfr.gov/current/title-29/section-1953.2",
      "words": "(e) then (g)",
      "target_citation": "29 CFR 1953.2(f)",
      "target_id": "/us/cfr/t29/s1953.2/f",
      "explanation": "Paragraph (f) is missing between (e) and (g) with no reservation.",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_437252f73777",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 16,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 137,
        "theorem": "ok8",
        "statement": "theorem ok8 : [f_437252f73777].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "d7e9779221a0",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "32 CFR 245.31",
      "provision_id": "/us/cfr/t32/s245.31",
      "official_url": "https://www.ecfr.gov/current/title-32/section-245.31",
      "words": "(e) then (g)",
      "target_citation": "32 CFR 245.31(f)",
      "target_id": "/us/cfr/t32/s245.31/f",
      "explanation": "Section skips directly from paragraph (e) to (g) with no (f).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_d7e9779221a0",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 17,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 138,
        "theorem": "ok9",
        "statement": "theorem ok9 : [f_d7e9779221a0].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "8b7998d7cd02",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "32 CFR 283.5(b)",
      "provision_id": "/us/cfr/t32/s283.5/b",
      "official_url": "https://www.ecfr.gov/current/title-32/section-283.5#p-283.5(b)",
      "words": "(1) then (3)",
      "target_citation": "32 CFR 283.5(b)(2)",
      "target_id": "/us/cfr/t32/s283.5/b/2",
      "explanation": "Paragraph (b) skips directly from (1) to (3) with no (2).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_8b7998d7cd02",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 18,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 139,
        "theorem": "ok10",
        "statement": "theorem ok10 : [f_8b7998d7cd02].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "db9da454b108",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "proved",
      "citation": "36 CFR 1258.8",
      "provision_id": "/us/cfr/t36/s1258.8",
      "official_url": "https://www.ecfr.gov/current/title-36/section-1258.8",
      "words": "(b) then (d)",
      "target_citation": "36 CFR 1258.8(c)",
      "target_id": "/us/cfr/t36/s1258.8/c",
      "explanation": "Paragraph (c) is omitted between substantive paragraph (b) and paragraph (d).",
      "severity": "",
      "source": "check, judged on a reading of the words",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F0.f_db9da454b108",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 19,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ],
      "proof_reference": {
        "file": "UsLaw/Faults/Cfr/DesignationGap/F0.lean",
        "line": 140,
        "theorem": "ok11",
        "statement": "theorem ok11 : [f_db9da454b108].all Fault.ok = true := by decide +kernel",
        "blob_sha": "41522f35b6abbdf64c2c10876c666499c06edc83",
        "status": "SOURCE_LOCATED_NOT_REPLAYED"
      }
    },
    {
      "id": "1d36abc3b9a3",
      "family": "numbering",
      "kind": "designationGap",
      "basis": "reading",
      "citation": "40 CFR 1037.560(g)",
      "provision_id": "/us/cfr/t40/s1037.560/g",
      "official_url": "https://www.ecfr.gov/current/title-40/section-1037.560#p-1037.560(g)",
      "words": "(2) Record declared mean",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (g) contains a subparagraph '(2)' with no preceding subparagraph '(1)'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.DesignationGap.F2.f_1d36abc3b9a3",
      "lean_file": "UsLaw/Faults/Cfr/DesignationGap/F2.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/numbering.jsonl",
          "line": 20,
          "blob_sha": "8ec86c2781e4128197a7bc4a675a0fce039e540f"
        }
      ]
    },
    {
      "id": "43529eb48888",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "1 CFR 601.25(b)",
      "provision_id": "/us/cfr/t1/s601.25/b",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.25#p-601.25(b)",
      "words": "prepare, sign, and sign and adopt",
      "target_citation": "",
      "target_id": "",
      "explanation": "The text accidentally duplicates 'sign, and' in 'prepare, sign, and sign and adopt'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_43529eb48888",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 1,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "3855ed4ba36b",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "1 CFR 601.26(c)",
      "provision_id": "/us/cfr/t1/s601.26/c",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.26#p-601.26(c)",
      "words": "in in accordance with",
      "target_citation": "",
      "target_id": "",
      "explanation": "The word 'in' is duplicated in 'in in accordance with'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_3855ed4ba36b",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 2,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "f2a43c29279a",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "1 CFR 601.28",
      "provision_id": "/us/cfr/t1/s601.28",
      "official_url": "https://www.ecfr.gov/current/title-1/section-601.28",
      "words": "otherwise otherwise provided by law",
      "target_citation": "",
      "target_id": "",
      "explanation": "The word 'otherwise' is duplicated in 'unless otherwise otherwise provided'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_f2a43c29279a",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 3,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "f0fcd0a10167",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "1 CFR 602.14(a)",
      "provision_id": "/us/cfr/t1/s602.14/a",
      "official_url": "https://www.ecfr.gov/current/title-1/section-602.14#p-602.14(a)",
      "words": "under § 602.13. If the Requester",
      "target_citation": "",
      "target_id": "",
      "explanation": "The stray period before 'If' breaks the sentence into an unconditional mandate followed by a fragment.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_f0fcd0a10167",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 4,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "fbef146720e9",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix A1 to Subpart F of Part 431, paragraph (c)",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-A1-to-Subpart-F-of-Part-431/c",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20A1%20to%20Subpart%20F%20of%20Part%20431",
      "words": "3.2.34 (Integrated Ventilation and Heating Efficiency (IVHE)), 3.2.29 (Non-standard Ducted Condenser Fan), 3.2.31.2 (Boost2 Heating Operating Level (B2)), 3.2.34 (Power Correction Capacitor)",
      "target_citation": "",
      "target_id": "",
      "explanation": "Subsection 3.2.34 is listed twice for two different terms and appears out of sequence between 3.2.23 and 3.2.29.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_fbef146720e9",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 5,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "06695d6283af",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix B to Subpart G of Part 431",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-B-to-Subpart-G-of-Part-431",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20B%20to%20Subpart%20G%20of%20Part%20431",
      "words": "(incorporated by reference; see § 431.105 rt)",
      "target_citation": "",
      "target_id": "",
      "explanation": "Section 2.3 contains an extraneous 'rt' after the citation '§ 431.105'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_06695d6283af",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 6,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "2e701e993b81",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix B to Subpart G of Part 431",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-B-to-Subpart-G-of-Part-431",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20B%20to%20Subpart%20G%20of%20Part%20431",
      "words": "If the manufacturer or has not provided a temperature",
      "target_citation": "",
      "target_id": "",
      "explanation": "Section 2.5 contains an extraneous word 'or' in 'If the manufacturer or has not provided'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_2e701e993b81",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 7,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "77ae9074c209",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 10.31(g)",
      "provision_id": "/us/cfr/t10/s10.31/g",
      "official_url": "https://www.ecfr.gov/current/title-10/section-10.31#p-10.31(g)",
      "words": "Programs and, nor the Hearing Counsel",
      "target_citation": "",
      "target_id": "",
      "explanation": "Extraneous 'and,' before 'nor' creates an ungrammatical double conjunction.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_77ae9074c209",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 8,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "b2401e658044",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1004.9(a)(6)(iv)(C)",
      "provision_id": "/us/cfr/t10/s1004.9/a/6/iv/C",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1004.9#p-1004.9(a)(6)(iv)(C)",
      "words": "this of this section",
      "target_citation": "",
      "target_id": "",
      "explanation": "Doubled words 'of this of this' appear in the text.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_b2401e658044",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 9,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "68d919bbbe9e",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1016.20(a)(2)",
      "provision_id": "/us/cfr/t10/s1016.20/a/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1016.20#p-1016.20(a)(2)",
      "words": "transmits such Restricted Data containing Restricted Data",
      "target_citation": "",
      "target_id": "",
      "explanation": "'such Restricted Data containing Restricted Data' is an erroneous duplication instead of 'classified matter containing Restricted Data'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_68d919bbbe9e",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 10,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "cf731671bbc1",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1040.84",
      "provision_id": "/us/cfr/t10/s1040.84",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1040.84",
      "words": "§ 1040.86 and of these regulations",
      "target_citation": "",
      "target_id": "",
      "explanation": "Phrase 'in § 1040.86 and of these regulations' has an extraneous 'and' or is missing a second section citation.",
      "severity": "medium",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_cf731671bbc1",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 11,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "fb47c9ac8449",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1045.125(f)",
      "provision_id": "/us/cfr/t10/s1045.125/f",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1045.125#p-1045.125(f)",
      "words": "potentially contains RD, FRD, or TFNI that it is not",
      "target_citation": "",
      "target_id": "",
      "explanation": "Extraneous \"it\" in \"that it is not correctly marked\" breaks the clause grammar.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_fb47c9ac8449",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 12,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "480d1b6b6daf",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1303.109(b)",
      "provision_id": "/us/cfr/t10/s1303.109/b",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1303.109#p-1303.109(b)",
      "words": "plus the cost of duplication over the 100 page exemption.",
      "target_citation": "",
      "target_id": "",
      "explanation": "Paragraph (b) sets the threshold using duplication cost over the 100-page exemption (i.e., chargeable duplication) instead of the cost of the 100 free pages, making non-commercial duplication effectively free unless search costs alone exceed the exemptions by more than $14.00.",
      "severity": "",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_480d1b6b6daf",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 13,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "e233bb5b4108",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 1710.111(d)",
      "provision_id": "/us/cfr/t10/s1710.111/d",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1710.111#p-1710.111(d)",
      "words": "the p]ayment agency may make",
      "target_citation": "",
      "target_id": "",
      "explanation": "'p]ayment' contains an extraneous closing bracket typo.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_e233bb5b4108",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 14,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "a63d01ae8ec6",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 2.804(b)(2)",
      "provision_id": "/us/cfr/t10/s2.804/b/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-2.804#p-2.804(b)(2)",
      "words": "examined will be made available",
      "target_citation": "",
      "target_id": "",
      "explanation": "The phrase 'may be examined will be made available' contains a duplicated/broken verb construction.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_a63d01ae8ec6",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 15,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "8c0e76cc08ca",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 21.21(d)(1)(i)",
      "provision_id": "/us/cfr/t10/s21.21/d/1/i",
      "official_url": "https://www.ecfr.gov/current/title-10/section-21.21#p-21.21(d)(1)(i)",
      "words": "under parts part 30",
      "target_citation": "",
      "target_id": "",
      "explanation": "Text contains the doubled word 'parts part'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_8c0e76cc08ca",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 16,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "334346da0404",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 300.7(f)(1)",
      "provision_id": "/us/cfr/t10/s300.7/f/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-300.7#p-300.7(f)(1)",
      "words": "paragraph (c) for small emitters of this section for small emitters",
      "target_citation": "",
      "target_id": "",
      "explanation": "The phrase \"for small emitters\" is erroneously duplicated.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_334346da0404",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 17,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "d7f721058279",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 37.51(a)",
      "provision_id": "/us/cfr/t10/s37.51/a",
      "official_url": "https://www.ecfr.gov/current/title-10/section-37.51#p-37.51(a)",
      "words": "manufacturer's suggested frequency. If there is no suggested manufacturer's suggested frequency",
      "target_citation": "",
      "target_id": "",
      "explanation": "The word 'suggested' is erroneously doubled in 'no suggested manufacturer's suggested frequency'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_d7f721058279",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 18,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "a6be01de05d3",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 429.104(b)",
      "provision_id": "/us/cfr/t10/s429.104/b",
      "official_url": "https://www.ecfr.gov/current/title-10/section-429.104#p-429.104(b)",
      "words": "less than 65,000 btu/h), when DOE may",
      "target_citation": "",
      "target_id": "",
      "explanation": "The extraneous word 'when' before 'DOE may require' leaves the sentence as an ungrammatical fragment without a main clause.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_a6be01de05d3",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 19,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "fdb1bd78a93b",
      "family": "wording",
      "kind": "extraWord",
      "basis": "reading",
      "citation": "10 CFR 429.28(a)(2)",
      "provision_id": "/us/cfr/t10/s429.28/a/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-429.28#p-429.28(a)(2)",
      "words": "higher of the higher of",
      "target_citation": "",
      "target_id": "",
      "explanation": "The phrase 'the higher of' is erroneously doubled in 'the higher of the higher of:'.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.ExtraWord.F0.f_fdb1bd78a93b",
      "lean_file": "UsLaw/Faults/Cfr/ExtraWord/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/wording.jsonl",
          "line": 20,
          "blob_sha": "4f528c73cf02e90fd8e2571490803b5ee51f943e"
        }
      ]
    },
    {
      "id": "b1ccb5035512",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "1 CFR 457.110(a)",
      "provision_id": "/us/cfr/t1/s457.110/a",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.110#p-457.110(a)",
      "words": "by August 24, 1987",
      "target_citation": "",
      "target_id": "",
      "explanation": "Mandatory compliance deadline of August 24, 1987 has long passed while phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_b1ccb5035512",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 1,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "717889ae82f9",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "1 CFR 457.150(c)",
      "provision_id": "/us/cfr/t1/s457.150/c",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.150#p-457.150(c)",
      "words": "by August 22, 1989",
      "target_citation": "",
      "target_id": "",
      "explanation": "The August 22, 1989 compliance deadline for structural changes has long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_717889ae82f9",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 2,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "dc30fdfe6cae",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "1 CFR 457.150(c)",
      "provision_id": "/us/cfr/t1/s457.150/c",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.150#p-457.150(c)",
      "words": "by October 21, 1986",
      "target_citation": "",
      "target_id": "",
      "explanation": "Mandatory compliance deadline of October 21, 1986 has long passed while phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_dc30fdfe6cae",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 3,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "fbb0018c9aa6",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "1 CFR 457.150(d)",
      "provision_id": "/us/cfr/t1/s457.150/d",
      "official_url": "https://www.ecfr.gov/current/title-1/section-457.150#p-457.150(d)",
      "words": "by February 23, 1987 a",
      "target_citation": "",
      "target_id": "",
      "explanation": "The February 23, 1987 deadline to develop a transition plan has long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_fbb0018c9aa6",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 4,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "fbcd02c227a4",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 430, Appendix M to Subpart B of Part 430",
      "provision_id": "/us/cfr/t10/p430/app-Appendix-M-to-Subpart-B-of-Part-430",
      "official_url": "https://www.ecfr.gov/current/title-10/part-430/appendix-Appendix%20M%20to%20Subpart%20B%20of%20Part%20430",
      "words": "On or after July 5, 2017 and prior to January 1, 2023",
      "target_citation": "",
      "target_id": "",
      "explanation": "The requirement to test under this appendix ended on January 1, 2023, which has passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_fbcd02c227a4",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 5,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "273653034a91",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 430, Appendix Y to Subpart B of Part 430",
      "provision_id": "/us/cfr/t10/p430/app-Appendix-Y-to-Subpart-B-of-Part-430",
      "official_url": "https://www.ecfr.gov/current/title-10/part-430/appendix-Appendix%20Y%20to%20Subpart%20B%20of%20Part%20430",
      "words": "Before October 16, 2024 Use appendix Y",
      "target_citation": "",
      "target_id": "",
      "explanation": "The transition period ending before October 16, 2024 has fully passed as of 2026-12-05, yet remains written as a live instruction.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_273653034a91",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 6,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "4bccb3f01ce3",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix B to Subpart G of Part 431",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-B-to-Subpart-G-of-Part-431",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20B%20to%20Subpart%20G%20of%20Part%20431",
      "words": "Prior to November 6, 2017, manufacturers must make any representations",
      "target_citation": "",
      "target_id": "",
      "explanation": "The pre-November 6, 2017 compliance period has fully passed as of 2026-12-05, yet remains phrased as a live mandatory rule.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_4bccb3f01ce3",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 7,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "0c57050956e5",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 431, Appendix C to Subpart B of Part 431",
      "provision_id": "/us/cfr/t10/p431/app-Appendix-C-to-Subpart-B-of-Part-431",
      "official_url": "https://www.ecfr.gov/current/title-10/part-431/appendix-Appendix%20C%20to%20Subpart%20B%20of%20Part%20431",
      "words": "Expires February 13, 2014",
      "target_citation": "",
      "target_id": "",
      "explanation": "The live certification form lists an OMB control number expiration date of February 13, 2014, which has long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_0c57050956e5",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 8,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "339dbec9a929",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 436, Appendix B to Part 436, paragraph (a)(1)",
      "provision_id": "/us/cfr/t10/p436/app-Appendix-B-to-Part-436/a/1",
      "official_url": "https://www.ecfr.gov/current/title-10/part-436/appendix-Appendix%20B%20to%20Part%20436",
      "words": "on a yearly basis up to 1990",
      "target_citation": "",
      "target_id": "",
      "explanation": "Requires a live yearly workload analysis 'up to 1990', a planning period that has long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_339dbec9a929",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 9,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "5d829a79bec6",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 436, Appendix B to Part 436, paragraph (b)",
      "provision_id": "/us/cfr/t10/p436/app-Appendix-B-to-Part-436/b",
      "official_url": "https://www.ecfr.gov/current/title-10/part-436/appendix-Appendix%20B%20to%20Part%20436",
      "words": "projection of a baseline and goals through 1990",
      "target_citation": "",
      "target_id": "",
      "explanation": "Directs agencies to project baselines and goals through 1990, a period that has long since passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_5d829a79bec6",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 10,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "55771e5c171c",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR part 436, Appendix D to Part 436, paragraph (a)(3)",
      "provision_id": "/us/cfr/t10/p436/app-Appendix-D-to-Part-436/a/3",
      "official_url": "https://www.ecfr.gov/current/title-10/part-436/appendix-Appendix%20D%20to%20Part%20436",
      "words": "overall 10-year plan for the period 1980-1990",
      "target_citation": "",
      "target_id": "",
      "explanation": "The text still mandates developing a 10-year plan for 1980–1990 as a live duty, even though that period has long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_55771e5c171c",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 11,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "a2133acd5c4c",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1041.110(a)",
      "provision_id": "/us/cfr/t10/s1041.110/a",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1041.110#p-1041.110(a)",
      "words": "by April 9, 1987",
      "target_citation": "",
      "target_id": "",
      "explanation": "Mandatory compliance deadline of April 9, 1987 has long passed while phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_a2133acd5c4c",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 12,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "0b8e40dcc971",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1041.150(c)",
      "provision_id": "/us/cfr/t10/s1041.150/c",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1041.150#p-1041.150(c)",
      "words": "made by April 7, 1989",
      "target_citation": "",
      "target_id": "",
      "explanation": "The April 7, 1989 deadline for structural changes has long passed but remains phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_0b8e40dcc971",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 13,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "21a24ddf7460",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1041.150(c)",
      "provision_id": "/us/cfr/t10/s1041.150/c",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1041.150#p-1041.150(c)",
      "words": "section by June 6, 1986",
      "target_citation": "",
      "target_id": "",
      "explanation": "The June 6, 1986 compliance deadline has long passed but remains phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_21a24ddf7460",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 14,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "b4324bc81925",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1041.150(d)",
      "provision_id": "/us/cfr/t10/s1041.150/d",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1041.150#p-1041.150(d)",
      "words": "develop, by October 7, 1986, a transition plan",
      "target_citation": "",
      "target_id": "",
      "explanation": "The October 7, 1986 deadline to develop a transition plan has long passed while remaining phrased as a live duty.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_b4324bc81925",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 15,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "839ee7335a23",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1042.110(c)(1)",
      "provision_id": "/us/cfr/t10/s1042.110/c/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.110#p-1042.110(c)(1)",
      "words": "within one year of February 20, 2001",
      "target_citation": "",
      "target_id": "",
      "explanation": "The deadline of one year from February 20, 2001 (February 20, 2002) for this self-evaluation duty has passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_839ee7335a23",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 16,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "4f50f62ab99c",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1042.110(c)(2)",
      "provision_id": "/us/cfr/t10/s1042.110/c/2",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.110#p-1042.110(c)(2)",
      "words": "within one year of February 20, 2001",
      "target_citation": "",
      "target_id": "",
      "explanation": "The deadline of one year from February 20, 2001 (February 20, 2002) for modifying policies and practices has passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_4f50f62ab99c",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 17,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "99c32426f5e9",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1042.110(c)(3)",
      "provision_id": "/us/cfr/t10/s1042.110/c/3",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.110#p-1042.110(c)(3)",
      "words": "within one year of February 20, 2001",
      "target_citation": "",
      "target_id": "",
      "explanation": "The deadline of one year from February 20, 2001 (February 20, 2002) for taking remedial steps has passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_99c32426f5e9",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 18,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "19963c82b2ab",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1042.415(b)(1)",
      "provision_id": "/us/cfr/t10/s1042.415/b/1",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.415#p-1042.415(b)(1)",
      "words": "no event later than one year from February 20, 2001",
      "target_citation": "",
      "target_id": "",
      "explanation": "The compliance deadlines of one and three years from February 20, 2001 have long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_19963c82b2ab",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 19,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    },
    {
      "id": "606890c29fa1",
      "family": "outdated",
      "kind": "expired",
      "basis": "reading",
      "citation": "10 CFR 1042.450(d)",
      "provision_id": "/us/cfr/t10/s1042.450/d",
      "official_url": "https://www.ecfr.gov/current/title-10/section-1042.450#p-1042.450(d)",
      "words": "no event later than one year from February 20, 2001",
      "target_citation": "",
      "target_id": "",
      "explanation": "The adjustment period deadlines of one and three years from February 20, 2001 have long passed.",
      "severity": "low",
      "source": "reading, confirmed by a second reading",
      "where": "",
      "cause": "",
      "shape": "",
      "in_force": true,
      "lean_decl": "UsLaw.Faults.Cfr.Expired.F0.f_606890c29fa1",
      "lean_file": "UsLaw/Faults/Cfr/Expired/F0.lean",
      "screen_note": "",
      "featured": false,
      "source_rows": [
        {
          "path": "results/by-family/outdated.jsonl",
          "line": 20,
          "blob_sha": "3b37476d16662888cd67ec813e8c667ed272ab01"
        }
      ]
    }
  ]
};
