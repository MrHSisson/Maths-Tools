# DG Binary operations: correction register

Status: self-checked, audit pending, not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), and the exam record). This register is for faults found **in this folder**.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | cases.md, "Lagrange's theorem" group and the counts table | The row `H7 E7.10` asks to show two groups isomorphic (its code is DG12) but is filed under Lagrange. Counts should be: H7 Lagrange 2, not 3; H7 isomorphism 9, not 8; all books Lagrange 16, isomorphism 29 | Counted correctly in catalogues.md section 1; cases.md unchanged |
| S-2 | exam-record-current.md, C-19 "Given" | The question also states what r², qr and qr² mean (r▲r, q▲r, q▲r²); the record leaves this out | Nothing in the combined files rests on the omission; record unchanged |
| S-3 | books-notes.md, "What may be quoted" | Leaves out the note on H7 p111, which allows associativity to be asserted for ordinary and modular addition and multiplication and for composition of functions | Included in roadmap.md 3.2; books-notes.md unchanged |

## Open points (not faults that can be fixed from the sources)

| ID | Point |
|---|---|
| O-1 | Whether closure is part of "binary operation": O15 p468 says yes; H7 p106, C7 p2 and O31 p941 keep it separate; the specification does not say |
| O-2 | Which of two composed transformations a table does first: C8 p5-6 and O15 p473 the row one; H7 p115 and O31 pp.940, 944 the column one; no exam entry has such a table |
| O-3 | C-10(a)(ii) asks for a group of symmetries that only a rotation group can supply |
| O-4 | The current pack prints no series, year or level |
| O-5 | No legacy pack |

## Audit findings

None yet.
