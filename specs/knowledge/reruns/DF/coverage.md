# DF Game theory: coverage

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved. "Read" means viewed as page images. Source files are private and not in Git.

## Specification

| Source | Pages | What was taken |
|---|---|---|
| A-level Further Mathematics 7367, v1.1 (`spec.pdf`) | printed pp.30-31 | DF1-DF6 |
| AS Further Mathematics 7366, v1.2 (`AS.pdf`) | printed p.23 | DF1-DF5 (the DF list ends there) |

## Exam packs

| Pack | Pages | Read | Entries | Marks | Entries with a report |
|---|---:|---|---:|---:|---:|
| Current questions `C.pdf` / schemes and reports `Cm.pdf` | 16 / 24 | all (`Cm.pdf` p1 carries no content) | 19 | 129 | 13 |
| Legacy questions `L1.pdf` / schemes and reports `L1m.pdf` | 18 / 65 | all (`L1m.pdf` p1 carries no content) | 27 | 323 | 27 |

- No report: C-11 to C-14, C-18 and C-19.
- Both records state that every game was solved from the question page before any scheme page was opened.
- Neither pack prints a series, year or level.
- The source index was described to the builders as listing 19 current and 27 legacy entries; the records count 19 and 27.

## Textbooks

| Extract | Pages | Read | Rows |
|---|---:|---|---:|
| C6 Cambridge ch.6 | 29 | all | 56 |
| H6 Hodder ch.6 (pp.90-105) | 16 | all | 36 |
| O14 Oxford 14.2-14.3 (pp.444-461) | 18 | all | 47 |
| O30 Oxford 30.2 (pp.921-931) | 11 | all | 25 |
| **All** | 74 | | **164** |

None of the four extracts prints answers to its exercises, so exercise results in `cases.md` are the builder's own.

## Checks at synthesis

- All 200 source pages were viewed as images by the synthesis agent, mostly as two-page contact sheets.
- Settled from the pages: what counts as dominance (books against exam schemes); the constant added before Simplex; whose pay-offs a matrix shows.
- Recounted by script: textbook rows by book and question style, each row once (164); entries, marks and AS / A level split (19, 129; 27, 323); clause counts; family membership (each entry exactly once); chain marks in catalogues 6.2 against the record totals.
- The demand counts in catalogues 6.3 are counts of hand-made entry lists.
- Tested by script on small games: maximin ≤ value ≤ minimax; a saddle point exists exactly when the two are equal; removing strictly dominated strategies never removes one that an optimal mix uses; removing weakly dominated strategies keeps the value but can lose optimal strategies and saddle points; adding a constant shifts the value and keeps the strategies; in an unstable game where one player has two strategies that player's optimum is strictly between 0 and 1 (entries −2 to 2, two to four opposing strategies); in larger unstable games the value can equal the minimax; "take the middle crossing" can fail; dominance need not reduce a stable game.
- Every dominance relation used by the exam schemes was tested entry by entry for strict or weak.
- One further textbook defect was found (O14 p445) and added.

## Audit round 1

- Three fresh agents. Current: every page of `C.pdf`, `Cm.pdf`, `spec.pdf` and `AS.pdf`, 19 entries solved again. Legacy: every page of `L1.pdf` and `L1m.pdf`, 27 entries. Textbooks: all 74 pages and 164 rows.
- Result: 1 blocker (reading a part of a final Simplex tableau) and discrepancies; all applied (correction-register.md).
- The fixer re-opened only the pages the findings rest on.

## Audit round 2

- Three fresh agents. Current: every page of `C.pdf`, `Cm.pdf`, `spec.pdf` and `AS.pdf`, 19 entries solved again. Legacy: every page of `L1.pdf` and `L1m.pdf`, 27 entries. Textbooks: all 74 pages and 164 rows (the specification split was checked from the text layer only).
- Result: no blocker; discrepancies all applied (correction-register.md).
- The fixer re-opened only the pages the findings rest on.

## Exam chains

- chains.md holds 19 current chains (129 marks; 1 to 15 AS, 16 to 19 A level only) and the 27 legacy entries as legacy-only styles (323 marks). styles.md gathers the parts that recur.

## Chain check

- One fresh agent. Every page of `C.pdf`, `Cm.pdf`, `L1.pdf` and `L1m.pdf`; chains.md, styles.md and catalogues section 6 read in full; the specification clauses from the text layer only.
- Result: no blocker; 13 discrepancies, all applied (correction-register.md).
- Not checked: the textbooks, the other files and the reader page. In catalogues 6.3 the last demand row was read but not recounted.

## Changed-lines check

- One fresh agent, on the lines changed by the round 2 fixes; only the pages those lines rest on were re-opened.
- Result: no blocker; 1 discrepancy, applied.

## Not checked

- The fixes made after the chain check and the changed-lines check were rechecked: no blocker, one column label (corrected; that one label is not rechecked).
- The fixer re-opened only the pages those findings rest on.
- The synthesis agent did not re-solve all 46 exam entries or 164 textbook rows; it relied on the records' scripted solutions and checked the rows its rules rest on.
- Page locators in roadmap.md and catalogues.md were not re-opened one by one.
- Clause codes, levels, families, question styles and demand tags are judgements.
- Whether an exam formula booklet supplies any DF result: none is among the sources.
