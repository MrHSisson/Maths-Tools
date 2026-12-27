# DB Networks: coverage

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

## Specification

| File | Pages | Read by |
|---|---|---|
| spec.pdf (7367) | 1 (printed 28) | current exam record; synthesis |
| AS.pdf (7366, version 1.2) | 2 (printed 21-22) | current exam record; synthesis |

DB1-DB5 all covered; wording identical on both.

## Exam packs

Page counts and page reading are as each record states them.

| Pack | Question pages | Scheme and report pages | Read as images | Entries | Marks | Entries with an examiner report |
|---|---:|---:|---|---:|---:|---|
| Current (C, Cm) | 22 | 24 | all | 23 | 133 | 14: C-1 to C-10, C-18 to C-21 |
| Legacy 1 (L1, L1m) | 60 | 96 | all | 60 | 608 | 60 |
| Legacy 2 (L2, L2m) | 50 | 68 | all | 58 | 564 | 48: all except L2-37, 38, 39, 41, 45, 47, 49, 53, 54, 56 |

Records: [current](exam-record-current.md), [legacy 1](exam-record-legacy1.md), [legacy 2](exam-record-legacy2.md). 141 entries in all, each in one family in [catalogues.md](catalogues.md) section 6. 137 are DB entries.

- L1-22 cannot be solved or checked: its diagram is missing from the pack.
- No page of any pack prints a series, year or level, so nothing is dated or split AS/A level.

## Textbooks

| Book | File pages | Read as images | Case rows |
|---|---|---|---:|
| Cambridge chapter | C2.pdf p1-28 | all | 55 |
| Hodder chapter | H2a.pdf, H2b.pdf (printed 22-42) | all | 48 |
| Oxford sections 12.3-12.6 | O12.pdf p1-32 (printed 360-391) | all | 112 |

No book supplied answers. Oxford sections 12.1 and 12.2 and any chapter review pages were not supplied.

Case files: [cases.md](cases.md) (Cambridge and Hodder), [cases-oxford.md](cases-oxford.md). Notes: [books-notes.md](books-notes.md), [books-notes-oxford.md](books-notes-oxford.md).

## Checks at synthesis

- All seven evidence files and audit-criteria.md were read in full.
- Entry counts and marks recounted by script from the three records (23/133, 60/608, 58/564); every entry placed in exactly one family by script; demand rows checked for duplicates and unknown ids.
- Case-file rows counted by script.
- Rules derived in this folder tested by script on random small networks: closed, fixed-end, fixed-start and free-end route inspection against exhaustive search (including 0, 2, 4 and 6 odd nodes); the deletion lower bound on shortest-distance, incomplete and non-shortest complete networks; twice the spanning tree; the four network-change rules; L1-25's simple-graph maximum.
- Pages viewed again by the synthesis: both specification files; all of C.pdf; Cm.pdf p8 and p22-24; all of C2.pdf; all of the Hodder chapter; Oxford printed pp360-361, 368-369, 372-377, 380-387.
- Word counts in catalogues section 3 are from PDF text layers and are approximate.

## Round 1 audit

Four auditors, each with a fresh context. Reports are in [agent-audit/](agent-audit/round1-current.md); each states its own coverage and limits.

| Part | Read as images | Found |
|---|---|---|
| [Current](agent-audit/round1-current.md) | spec.pdf, AS.pdf, C.pdf, Cm.pdf, all pages | 1 blocker, 15 discrepancies |
| [Legacy 1](agent-audit/round1-legacy1.md) | L1.pdf, L1m.pdf, all pages | 2 blockers, 10 discrepancies |
| [Legacy 2](agent-audit/round1-legacy2.md) | L2.pdf, L2m.pdf, all pages | 3 blockers, 14 discrepancies |
| [Textbooks](agent-audit/round1-books.md) | C2.pdf, H2a.pdf, H2b.pdf, O12.pdf, all pages | 1 blocker, 10 discrepancies |

The fixes were applied by one further agent, which opened the source pages for the findings it changed. That agent did not reread any pack or book in full.

## Round 2 audit

A second audit, by agents, of the folder after the round 1 fixes. Each report states its own coverage and limits.

| Part | Report | Found |
|---|---|---|
| Current | [round2-current](agent-audit/round2-current.md) | 1 blocker, 13 discrepancies |
| Legacy 1 | [round2-legacy1](agent-audit/round2-legacy1.md) | 1 blocker, 12 discrepancies |
| Legacy 2 | [round2-legacy2](agent-audit/round2-legacy2.md) | 0 blockers, 17 discrepancies |
| Textbooks | [round2-books](agent-audit/round2-books.md) | 0 blockers, 11 discrepancies |

The fixes were applied by one further agent, which checked each finding against the source pages it needed, or by script. It did not reread any pack or book in full.

## Check of the round 2 changes

One further agent checked every line changed by the round 2 fixes, apart from the reports, and the reader status line: [lines1](agent-audit/lines1.md). It found 2 blockers and 7 discrepancies. Its report lists the pages it viewed as images and those it read from the text layer only.

The fixes were applied by one further agent. It viewed the question pages of every current DB entry, to compare their givens with the current chain rows in catalogues section 6, the scheme pages for C-7 and C-19, and the pages behind the other findings. It did not check the givens in the legacy column beyond the entries named in the findings. These fixes were covered by the final check below.

## Chain check

One agent checked chains.md and styles.md against every page of the six exam files, viewed as images: [round-chains](agent-audit/round-chains.md). It found no blockers and 12 discrepancies. Its report lists what it did not check.

The fixes were applied by one further agent, which opened the question, scheme or report pages behind the source-based findings. These fixes were covered by the final check below.

## Condensed families and chapter ends

- [condensed.md](condensed.md) groups the current chains. A script checked that the 21 current networks questions are each in exactly one family, that titles and marks match chains.md and the current record, that every one-mark part of a current chain is listed once, and that every legacy networks question appears once. The families themselves are judgements.
- [chapter-ends.md](chapter-ends.md) states the textbook pages it was read from.

## Final check

One agent checked the passages changed by the last two rounds of fixes, and all of condensed.md and chapter-ends.md: [final1](agent-audit/final1.md). It found no blockers and 14 discrepancies, and states what it did not read or check. The fixes were applied by one further agent, which opened the source pages behind the findings. These fixes are not rechecked.

## Not read or not done

- The synthesis did not reopen L1.pdf, L1m.pdf, L2.pdf or L2m.pdf, the other Cm.pdf pages, or Oxford pp362-367, 370-371, 378-379, 388-391. Statements about those rest on the records and case files, each made by one reader.
- Transcribed weights and table entries: the auditors compared them with the pages, with the limits each report states. The current-against-legacy contrasts and textbook question styles were not all checked example by example.
- The HTML and text exports and inventories listed in manifest.json were not among the supplied sources and were not used.
- The small fixes made to apply the final check have not been rechecked.
