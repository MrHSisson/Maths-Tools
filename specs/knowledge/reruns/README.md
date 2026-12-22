# Further Maths Knowledge Base reruns

Working under [the reruns brief](../../../docs/reference/claude-kb-reruns.md). Claude researches, writes and self-checks each topic. These are self-checks, not independent approvals. Historical records in each topic folder are kept as history; the guide named under "Current guide" here is the one to use.

Branch: `claude/lucid-newton-iazkac`. Base: main d32ec1aa plus the corrected Mechanics records from `codex/mechanics-1b-corrections` (cbd7216f). Private sources stay in Drive and outside Git.

## Queue and status

| Topic | Current guide | Status | Last saved unit | Next |
|---|---|---|---|---|
| MC | not yet written (history: [MC folder](../mechanics/MC-work-energy-and-power/README.md)) | In progress | Unit 0: base branch, access, structure and maths checks (below) | Unit 1: rebuild the K-set from the sources, not from MC-K1 to K5. Read the AQA clauses MC1–7, then Cambridge 1 and 5, Hodder 5 and 8 and Oxford 7.1 and 7.2 by section, and list each distinct decision. Compare with MC-K1 to K5, then keep, split, merge or add steps. Record the result at the top of [MC/guide.md](MC/guide.md). Then write the sections in order |
| MA, MB, MD, ME | history only | Not started | none | after MC |
| DA to DG | history only | Not started | none | after Mechanics |

## MC progress record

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
