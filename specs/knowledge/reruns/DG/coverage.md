# DG Binary operations: coverage

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved. "Read" means viewed as page images. Source files are private and not in Git.

## Specification

| Source | Pages | What was taken |
|---|---|---|
| A-level Further Mathematics 7367, v1.1 (`spec.pdf`) | printed pp.31-32 | DG1-DG12 |
| AS Further Mathematics 7366, v1.2 (`AS.pdf`) | printed pp.23-24 | DG1-DG6 (the DG list ends there) |

## Exam pack

| Pack | Pages | Read | Entries | Marks | Entries with a report |
|---|---:|---|---:|---:|---:|
| Current questions `C.pdf` / schemes and reports `Cm.pdf` | 17 / 28 | all (`Cm.pdf` p1 carries no content) | 26 | 135 | 17 |

- **No legacy questions or mark schemes exist among the sources for DG.** Legacy examining of this topic is therefore unknown, not absent.
- No report: C-14 to C-19 and C-24 to C-26.
- The record states that every entry was solved from the question page before the scheme was opened.
- The pack prints no series, year or level.

## Textbooks

| Extract | Pages | Read | Rows |
|---|---|---|---:|
| C7 Cambridge ch.7 (binary operations) | 12 | all | 38 |
| C8 Cambridge ch.8 (groups) | 16 | all | 42 |
| H7 Hodder ch.7 | 16 (pp.106-121) | all | 64 |
| O15 Oxford ch.15 | 16 (pp.467-482) | all | 51 |
| O31 Oxford ch.31 | 22 (pp.939-960) | all | 63 |
| **All** | 82 | | **258** |

No extract prints answers to its exercises, so exercise results in `cases.md` are the builder's own.

## Checks at synthesis

- All 131 source pages were viewed as images by the synthesis agent, some as reduced copies or contact sheets.
- Settled from the pages: closure in the definition of a binary operation; table reading order; AS status of inverses; finite order for isomorphism.
- Recounted by script: textbook rows by group, book and code (258); entries, marks and AS / A level split (26, 135; 15 and 11); clause counts; family membership (each entry exactly once); demand-tag totals against their own lists; chain marks against the record; every exam entry ID cited exists.
- Tested by script on small cases: identity and inverses under addition and multiplication mod n and under a + b + c (mod n), n from 2 to 39; the inverse formula for a + b + kab; that a commutative table need not be associative; that a table with a two-sided identity can have a one-sided inverse; the subgroup count of the square's symmetry group (10, of which 7 are powers of one element); that a − b (mod 3) gives a Latin table that is not associative; the generator condition in cyclic groups.

## Round 1 audit (two agents)

- Exam part: all specification and exam pages viewed; all 26 entries re-solved and checked against schemes and reports. No blocker; 9 discrepancies.
- Textbook part: all 82 textbook pages and 4 specification pages viewed; all 258 rows re-derived by hand, some tables by script. No blocker; 15 discrepancies.
- The findings were applied and are listed in [correction-register.md](correction-register.md). When applying them, the clause lists in catalogues.md 2.1 and the row counts were compared again by script.

## Round 2 audit (fresh agents) and its fixes

- Exam part: all specification and exam pages viewed again; all 26 entries recomputed. No blocker; 8 discrepancies.
- Textbook part: all 82 textbook pages viewed again; all 258 rows compared. No blocker; 7 discrepancies and 3 notes.
- The fixer re-opened only the pages needed to check the findings, not every page, and recorded the outcome in [correction-register.md](correction-register.md).

## Chains, styles and chain check

- [chains.md](chains.md) and [styles.md](styles.md) were written after the audits by one agent, who viewed all 17 question pages and `Cm.pdf` p2-28 as images. Part marks and totals were compared by script with the question pages and the exam record (26 entries, 70 parts, 135 marks).
- A fresh agent then checked every chain against all 17 question pages, `Cm.pdf` p1-28 and the four specification pages. No blocker; 13 discrepancies ([report](agent-audit/round-chains.md)).
- The fixer re-opened only the pages those findings rest on.

## Changed-lines check

A fresh agent checked the lines changed by the round 2 and chain-check fixes against their pages, testing rules by script. No blocker; 4 discrepancies ([report](agent-audit/round-changed.md)), all applied.

## Not checked

- The four small fixes made after the changed-lines check have not been rechecked.
- The fixes for the later Codex audit (three blockers, five discrepancies) have not been rechecked by a fresh agent.
- The changed-lines check covered only the lines changed by the round 2 and chain-check fixes, and the pages they rest on.
- Proof rows in `cases.md` were checked by argument, not written out in full. Finite tables were transcribed from page images, so a transcription slip cannot be ruled out in every case.
- The locators in catalogues.md section 3 were not checked one by one, and not every single page locator elsewhere was re-opened.
- Demand tags, clause codes, levels and family groupings are judgements. The audit checked family membership, the chain table and demand tags; textbook rows' clause codes were not separately judged.
- Whether an exam formula sheet supplies any DG result: no such sheet is among the sources.
- Exam packs other than this one, including any legacy papers: not available.
- The chain check did not cover the textbooks, `cases.md`, `books-notes.md`, the solutions in the exam record, or most of `roadmap.md` and `catalogues.md`.
