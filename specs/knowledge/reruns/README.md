# Further Maths Knowledge Base reruns

Working under [the reruns brief](brief.md). Claude researches, writes and self-checks each topic. These are self-checks, not independent approvals. Historical records in each topic folder are kept as history; the guide named under "Current guide" here is the one to use.

Branch: `claude/lucid-newton-iazkac`. Base: main d32ec1aa plus the corrected Mechanics records from `codex/mechanics-1b-corrections` (cbd7216f). Private sources stay in Drive and outside Git.

## Queue and status

| Topic | Current guide | Status | Last saved unit | Next |
|---|---|---|---|---|
| MC | [MC/guide.md](MC/guide.md) → [roadmap](MC/roadmap.md) and [catalogues](MC/catalogues.md) (self-checked, corrected after audit; no independent approval, no generator-readiness claim) | Corrected after Codex audit (58f2ac82). Agent audit, Sonnet round (22 Dec 2026): three fresh-context agents found 4 blockers (resistance laws, the mgh condition, unindexed Hodder and Oxford worked examples, Hodder 5 A-level panels), all fixed; the rest are discrepancies listed in MC/correction-register.md §I. Opus round (§J): exam record 0 blockers; formulas 4 blockers, all fixed; structure 1 borderline blocker (F8 wording), fixed. MC is agent-audited on Sonnet and Opus, all blockers fixed, no independent approval. Second Codex audit (c98264c8) returned it again; its maths, source-slip and textbook-order findings are corrected on 22 Dec and the remaining rows are listed in [MC/correction-register.md](MC/correction-register.md) §H. Rebuilt as roadmap and catalogues | Roadmap, catalogues (starting points, vocabulary, formulas, question styles, 138 exam entries in 16 chain families, 84 error rows from the reports, printed defects), exam record with regenerated page locators, correction register ([correction-register.md](MC/correction-register.md)) | MA sweep and rebuild in the same shape, then MB. Open: 123 entries and the exercises not independently re-solved; legacy credit codes incomplete |
| MA | [MA/guide.md](MA/guide.md) → [roadmap](MA/roadmap.md), [catalogues](MA/catalogues.md) and [case tables](MA/cases.md) (rebuilt overview first; self-checked and agent-audited; no independent approval, no generator-readiness claim) | Rebuilt 22 Dec 2026. Sonnet agent round: 1 blocker (fixed), 31 discrepancies. Opus round on the same pre-fix files: no new blocker; its further discrepancies fixed (MA/correction-register.md §E). Pre-merge pass, 23 Dec 2026: marking and method rules rechecked against every scheme and report, 12 corrections (§F) | Every source page viewed; 87 textbook questions and 47 exam parts in [cases.md](MA/cases.md); exam record for 33 entries (138 marks, 26 reports); changes in [MA/correction-register.md](MA/correction-register.md) | Next: MB. MA open items: textbook answers not in supplied files (own derivations) |
| MB | [MB/guide.md](MB/guide.md) → [roadmap](MB/roadmap.md), [catalogues](MB/catalogues.md) and [case tables](MB/cases.md) (rebuilt overview first; self-checked and audited by Sonnet and Opus agents; no independent approval, no generator-readiness claim) | Complete, 22 Dec 2026. Sonnet round: 1 blocker (fixed), 45 discrepancies (fixed). Opus round: 0 blockers, 41 discrepancies (5 fixed, 36 logged, MB/correction-register.md §E) | 390 textbook rows in [cases.md](MB/cases.md); exam records for 111 entries (269 parts, 827 marks: current 34 / 84 / 216, legacy 77 / 185 / 611); changes in [MB/correction-register.md](MB/correction-register.md) | Nothing outstanding for MB. Oxford printed p251 is not in the supplied file. |
| MD | [MD/guide.md](MD/guide.md) → [roadmap](MD/roadmap.md), [catalogues](MD/catalogues.md) and [case tables](MD/cases.md) (rebuilt overview first; self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved, no generator-readiness claim) | Audited and fixed, 22–23 Dec 2026. Sonnet round (full): 1 blocker (fixed), 23 discrepancies (fixed, one point kept with its reason, MD/correction-register.md §F). Opus round (focused): 2 blockers (fixed), 13 discrepancies as reported, some overlapping (§G). Second Opus round (the remaining pages): no blockers, 12 discrepancies, fixed (§H) | 496 textbook rows in [cases.md](MD/cases.md); exam records for 90 entries (243 parts, 714 marks: current 28 / 62 / 148, legacy 62 / 181 / 566); changes in [MD/correction-register.md](MD/correction-register.md) | ME next. MD open: textbook answers have no publisher check; paper identities and levels unconfirmed |
| ME | [ME/guide.md](ME/guide.md) → [roadmap](ME/roadmap.md), [catalogues](ME/catalogues.md) and [case tables](ME/cases.md) (rebuilt overview first; self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved, no generator-readiness claim) | Audited and fixed, 23 Dec 2026. Sonnet round (full): 1 blocker (fixed), 26 discrepancies (fixed). Opus round (focused): 2 blockers (fixed), 7 discrepancies (fixed). Second Opus round (the remaining pages): 2 blockers (fixed), 27 discrepancies (fixed), ME/correction-register.md | 570 textbook rows in [cases.md](ME/cases.md); exam records for 108 entries (290 parts, 969 marks: current 16 / 30 / 85, legacy 92 / 260 / 884); changes in [ME/correction-register.md](ME/correction-register.md) | DA next. ME open: Oxford print pp 800–801 are not in the supplied file; textbook answers have no publisher check |
| DA to DG | history only | Not started | none | after Mechanics |

## MC progress record

This section is the log of the first MC version. Codex's audit then returned that version for correction; the current state and every correction are in [MC/correction-register.md](MC/correction-register.md). Where the two differ, use the register.

Checked in this run (done against original print, 22 Dec 2026):

- Access: all six MC exam PDFs (current question and scheme and report, L1, L2 with schemes) were downloaded and read as text and images. Hodder Exercises 5.2, 5.3, 8.2 and 8.4 were rendered. Remaining Hodder, Cambridge 1 and 5, Oxford 7.1 and 7.2 exercise PDFs are still to be opened (Drive ids are in the MC private index).
- All 138 exam entries: question page, printed total and printed part split match the index. All 54 current mark-scheme pages match. Legacy scheme pages match except L2-20(b)(i) (printed subtotal 3 against 4) and L2-24 (defective scheme).
- All 54 current credit strings match the printed scheme, and each string's length equals the printed total.
- Mathematics re-derived symbolically: K3 store change, Q16, Q18, Q19, Q21, Q25, Q28, Q29, K5 root signs, Q2, Q3 and Q4. All hold.
- H8 8.4 Q9 prints "at most 8/3 mg". The derivation gives "at least". It stays excluded.
- Hodder lookup rows H8 8.4 Q1–12 and H5 5.3 Q1–15 agree with their method tags.

Not yet checked in this run: the rest of the 267 exercise rows, all 109 S definitions, the 52 report observations, repeat families, chain reasoning text, the 84 legacy entries' credit tokens, and the 22 manifest files never compared.

Inherited and not re-read: everything else in the MC folder.

## Mechanics corrections checked

The 58 findings F-MA, F-MB, F-MD and F-ME were reviewed in print on 22 Dec for the items listed in the recheck file. Use their corrected statements. Do not use the superseded 84d00f19 text.
