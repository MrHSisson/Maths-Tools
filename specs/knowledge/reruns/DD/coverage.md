# DD Linear programming: coverage

Status: built and audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved. "Read" means viewed as page images. Source files are private and not in Git.

## Last check

The lines changed after the chain checks were checked once more against the pages: no blocker, six harmless wording points. Those six are fixed and have not been rechecked.

## Specification

| Source | Pages | What was taken |
|---|---|---|
| A-level Further Mathematics 7367, v1.1, 19 October 2017 (`spec.pdf`) | printed p29 | DD1-DD4 |
| AS page (`AS.pdf`; no code or version visible) | printed p22 | DD1, DD2 (the next heading is DE1) |

## Exam packs

| Pack | Pages | Read by the record builders | Entries | Marks | Entries with a report |
|---|---:|---|---:|---:|---:|
| Current questions `C.pdf` / schemes and reports `Cm.pdf` | 22 / 24 | all (`Cm.pdf` p1 carries no content) | 18 | 128 | 12 |
| Legacy `L1.pdf` / `L1m.pdf` | 62 / 125 | all, in two halves | 60 | 766 | 60 |
| Legacy `L2.pdf` / `L2m.pdf` | 37 / 66 | all (`L2m.pdf` p1 carries no content) | 39 | 550 | 24 |
| **All** | | | **117** | **1444** | **96** |

- No report: C-10, C-11, C-12, C-13, C-17, C-18; M-10, M-11, M-12, M-13, M-15, M-18, M-20, M-21, M-24, M-26, M-29, M-30, M-31, M-33, M-34.
- The records state that questions were solved from the question pages before the scheme pages were opened.
- No pack prints a series, year or level.

## Textbooks

| Extract | Pages | Rows | Note |
|---|---:|---:|---|
| C4 Cambridge ch.4 | 29 | 72 | the notes file does not itself state which pages were viewed |
| H3 Hodder ch.3 (printed pp43-57) | 15 | 31 | the same |
| O14 Oxford 14.1 and end of chapter (pp431-466) | 36 | 26 | all pages stated as viewed; game theory pages (DF) listed, not reviewed |
| O30 Oxford 30.1 (pp905-920) | 16 | 33 | all pages stated as viewed |
| **All** | **96** | **162** | |

No extract prints exercise answers except where the books notes say so, so exercise results in the case files are the builders' own.

## Checks at synthesis

- All eight evidence files were read in full.
- Recounted by script: the exam index tables against every entry heading (117 entries, 1444 marks; AS 71 entries, 891 marks; A level 46, 553); textbook rows by book and style, each row once (162); chain-family membership, each entry exactly once; clause and feature counts. Tags and families are hand-made judgements; only the counting is mechanical.
- Tested by script: on random small problems (two or three variables, two or three constraints) that the most negative column with a positive-entry ratio test reaches the vertex-enumeration maximum; that a zero objective entry under a non-basic variable with a positive minimum ratio gives another optimum; that with no such zero the optimum is unique; that a column with no positive entry means unbounded; that a wrong pivot row gives a negative value. Forty of the exam problems were also run from their initial tableaux with every admissible pivot (to eight iterations) and their vertices enumerated: apart from L-13, L-18, M-13 and M-15, none of the bounded ones has a second optimum.
- Source pages re-opened by the synthesis agent: spec p29; AS p22; C4 PDF pp15-18, 20, 21; H3 pp48-53; O30 pp909-911, 915-917; selected scheme, report and question pages behind pivot choice, column-choice credit and the second optima (`Cm.pdf` p23, `C.pdf` p22, `L1.pdf` pp14 and 20, `L1m.pdf` p70, `L2.pdf` pp12, 15 and 36, `L2m.pdf` pp59-60).

## Round 1 audit

Six fresh-context agents, each with its own report in agent-audit/.

| Report | Source pages viewed as images | Files checked |
|---|---|---|
| round1-current | `C.pdf` and `Cm.pdf` all; spec and AS pages | current record; current and specification statements in the combined files |
| round1-legacy1a | `L1.pdf` pp1-32; `L1m.pdf` pp1-58, 113-121 | L-1 to L-28 |
| round1-legacy1b | `L1.pdf` pp30-62; `L1m.pdf` pp58-112, 121-125 | L-29 to L-60 |
| round1-legacy2 | `L2.pdf` and `L2m.pdf` all | M-1 to M-39; counts over all 117 entries |
| round1-books-a | C4 and H3 all | cases, books notes; C4 and H3 statements elsewhere |
| round1-books-b | O14 and O30 all | cases-oxford, books-notes-oxford; Oxford statements elsewhere |

- Exam entries were solved independently by the auditors of their parts; see each report for what it did not check. The style (T1-T12) of each C4 and H3 row was not re-assigned one by one.
- The fixer then applied the findings, opening source pages only where a finding needed checking.
- The random-problem script tests above were not repeated by any auditor.

## Round 2 audit

Six more fresh-context agents, each with its own report in agent-audit/.

| Report | Source pages viewed as images, as each report states | Files checked |
|---|---|---|
| round2-current | `C.pdf`, `Cm.pdf`, spec and AS pages all; a few legacy and C4 pages | current record; current statements in the combined files |
| round2-legacy1a | `L1.pdf` pp1-32; `L1m.pdf` pp1-58, 113-121; a few other pages | L-1 to L-28 |
| round2-legacy1b | `L1.pdf` pp30-62; `L1m.pdf` pp58-112, 121-125 | L-29 to L-60 |
| round2-legacy2 | `L2.pdf` and `L2m.pdf` all | M-1 to M-39 |
| round2-books-a | C4 and H3 all | 72 C4 and 31 H3 rows, books notes; C4 and H3 statements elsewhere |
| round2-books-b | O14 and O30 all (59 rows) | cases-oxford, books-notes-oxford; Oxford statements elsewhere |

- They raised 10 distinct blockers, including one false rule (an objective coefficient as a parameter). All are in [correction-register.md](correction-register.md) with the discrepancies.
- The replacement parameter rule was tested by script on random regions, bounded and unbounded, with vertical edges and side vertices. That test covered the neighbour rule; the stated scope of the gradient short cut was tested in round-changed.
- The fixer opened source pages only where a finding needed checking.

## Check of the lines changed by the round 2 fixes

One fresh-context agent, [agent-audit/round-changed.md](agent-audit/round-changed.md): 6 blockers and 14 discrepancies, all applied. It lists the source pages it viewed and did not view.

- The fixer re-opened the question pages behind B1 to B5 and the chain-row discrepancies (and the C-8 scheme, C4 PDF pp28-29, the L-51 scheme, report pages `L1m.pdf` pp113, 117, 120, 123), and compared every chain row in catalogues section 6 again with the asks in the exam records. It did not re-open every question page of every family.
- The rule for working back one iteration was tested by script on random problems (36 847 pivots, no failure); the old wording failed in 7009 of 17 977 later iterations.

## Not checked

- The synthesis agent did not view the other source pages and did not re-solve the 117 exam entries or 162 textbook rows; it relied on the records.
- Page locators in roadmap.md and catalogues.md were not re-opened one by one.
- The six small wording fixes made after the last check (see Last check) are not rechecked.
- No formulae booklet was among the sources.

## Chain check

Three fresh-context agents, each with its own report in agent-audit/.

| Report | Source pages viewed as images, as each report states | Files checked |
|---|---|---|
| round-chains-current | `C.pdf` and `Cm.pdf` all; `L1.pdf` pp7, 29-30; `L2.pdf` pp10, 23-24 | the 17 current chains, "To settle", styles, catalogues section 6 |
| round-chains-legacy1 | `L1.pdf` all; `L1m.pdf` pp72-73, 86-87, 103 | the L-1 to L-60 lines and references |
| round-chains-legacy2 | `L2.pdf` all; `L2m.pdf` pp44-45 | the M-1 to M-39 lines and references |

- Not checked by them: legacy scheme awards and report remarks beyond those pages (the legacy lines give no awards); the AS or A level judgements against the specification pages.
- The fixer checked the findings on their source pages before applying them; see [correction-register.md](correction-register.md).
