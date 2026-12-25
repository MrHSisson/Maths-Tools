# DF Game theory: correction register

Status: built and audited once by agents; not finished (second audit and exam chains to come). Not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), and the two exam records). This register is for faults found **in this folder**.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | books-notes.md, printed defects | O14 p445 calls the play-safe outcome of an unstable game its value; this was not listed | **Fixed.** Added as O14-D9 there and in catalogues.md 9.1 |

## Audit round 1

Three fresh auditors: current pack and specification, legacy pack, textbooks. Reports are in agent-audit/. 1 blocker, 33 numbered discrepancies and a list of omissions. Each finding was checked against its source page before it was applied. None was rejected. The changes have not been rechecked.

### Current pack and specification (round1-current)

| ID | What was wrong | Handling |
|---|---|---|
| B1 (blocker) | The rule for reading a final tableau (read every value from the basic columns, a non-basic variable is zero) is wrong for C-5(c) and C-12(c), which print only part of it | **Fixed** in roadmap 2.10 (full tableau and part tableau separated), catalogues 4.4, 6.2, 7, 8.1, roadmap 5, and the current record's summary line |
| D1 | The upper-boundary route was said to be accepted for C-15(b); the scheme does not mention it | **Fixed** in roadmap 2.6 and catalogues 7 |
| D2 | Wrong entries named for reduction to one entry | **Fixed**: C-6(a) and C-17(a) |
| D3 | C-12's question was said to state there is no dominance; only its scheme does | **Fixed** in roadmap 3 |
| D4 | C-3 listed under the unnamed-quantities error | **Fixed**: given its own row |
| D5 | "Column player's" transpose error misnamed | **Fixed** |
| D6 | Report findings missing (C-2(a), C-10(a), C-15(b)) | **Added**; also C-9(c) and C-17(a) |
| D7 | Printed programme of C-5 and two representations missing | **Added** |
| D8 | Play-safe tie list incomplete | **Fixed** in the current record; checked by script |

### Legacy pack (round1-legacy)

| ID | What was wrong | Handling |
|---|---|---|
| D1 | L-6(a) cited as finding an entry for a stable solution; it shows there is none | **Fixed** in roadmap 2.3 and 2.8 |
| D2 | L-16 context | **Fixed** |
| D3 | L-24 listed under poor graphs | **Fixed**; L-3 and L-15 added |
| D4 | Two legacy reports allow ruled lines; there are three | **Fixed** |
| D5 | q1, q2 attributed to L-22 | **Fixed** |
| D6, D7 | L-17 and L-10 in the wrong error rows; L-13 missing | **Fixed** |
| D8 | Demand count 5 should be 6 | **Fixed**, entries now listed |
| D9 | "Two people" when two entries are against a computer | **Fixed** |
| Omissions | Report findings, the L-6 range, L-25(c)(i) with no graph, L-3(d)(i), further printed defects, two report summaries | **Added** |

### Textbooks (round1-books)

| ID | What was wrong | Handling |
|---|---|---|
| 1 | cases.md, H6 Ex6.2 Q4: reduced matrix 3 × 3; it is 2 × 3 | **Fixed** |
| 2 | O14 14.2 strategy has five steps, not six | **Fixed** in catalogues, books-notes, cases |
| 3 | Three-dimensional graphs attributed to H6 | **Removed** from catalogues 2.2 and roadmap 7 |
| 4, 5, 9, 10, 14 | Page citations and one quotation | **Fixed** |
| 6, 15, 16 | C6 column-player method and notation; H6 constant | **Fixed** in books-notes and catalogues 3 |
| 7 | C6 prints no exercise answers either | **Fixed** |
| 8 | Book warnings missing | **Added** |
| 11 | Non-uniqueness | **Reworded** |
| 12 | O30-D4 wording | **Fixed** |
| 13 | Loose style labels | **Noted** under the style table; counts unchanged |

### Found while fixing

| ID | What was wrong | Handling |
|---|---|---|
| F-1 | roadmap 2.9 said linear programming is for games where neither player has two strategies, and that L-23 has the same inequalities as the three-probability form. L-23 has two probabilities (a 2 × 3) and writes v ≤ | **Fixed** in roadmap 2.9 and 3 |
