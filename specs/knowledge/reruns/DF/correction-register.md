# DF Game theory: correction register

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Two points from a later audit are fixed; a fresh check found no blocker (end of this file). Not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), and the two exam records). This register is for faults found **in this folder**.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | books-notes.md, printed defects | O14 p445 calls the play-safe outcome of an unstable game its value; this was not listed | **Fixed.** Added as O14-D9 there and in catalogues.md 9.1 |

## Audit round 1

Three fresh auditors: current pack and specification, legacy pack, textbooks. Reports are in agent-audit/. 1 blocker, 33 numbered discrepancies and a list of omissions. Each finding was checked against its source page before it was applied. None was rejected. Round 2 then audited the changed folder afresh.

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

## Audit round 2

Three fresh auditors, same three parts (reports agent-audit/round2-*.md). No blocker. 10 discrepancies for the current pack, 13 for the legacy pack, 11 for the textbooks. Each was checked against its source page before it was applied. These changes have not been rechecked.

### Current pack and specification (round2-current)

| No. | What was wrong | Handling |
|---|---|---|
| 1 | "Not zero" read as general for a probability missing from a part tableau | **Fixed** in catalogues 4.4 |
| 2 | The no-graph route was called legacy only | **Fixed** in roadmap 4 and catalogues 7 (C-14(c) takes an equation; graph mark may be implied) |
| 3 | Equating two expressions given without "no stable solution" | **Fixed** in roadmap 2.6 and catalogues 2.2 |
| 4 | C-6(a) missing from the entries where ties are accepted | **Added** |
| 5, 6 | C-11(b) demand and the C-10(a) answers missing | **Added** to roadmap and catalogues 6.3 |
| 7 | C-3 min of column maxima is 1 from x = 2, not x = 1 | **Fixed** in the current record |
| 8 | Capital P headings in the C-5 and C-12 scheme tableaux | **Added** to printed defects (now 7) |
| 9, 10 | C-14(a)(ii) not cited for the bounds; C-15 report clue | **Added** |

### Legacy pack (round2-legacy)

| No. | What was wrong | Handling |
|---|---|---|
| D1-D6 | Printed defects not listed (L-27(b), L-20(b), L-15(c)(i), L-17(d)(i), L-18(c), L-19(b)(i), L-22(a)) | **Added**; the table has 30 rows |
| D7, D10, D11 | Report findings missing or entries missing from error rows | **Added** |
| D8, D9 | Two error rows in roadmap 5 incomplete or mislabelled | **Fixed** |
| D12, D13 | L-8(a) and L-21(b) missing from tie lists; "or probability" unsupported | **Fixed** |

### Textbooks (round2-books)

| No. | What was wrong | Handling |
|---|---|---|
| 1 | Condition missing from the 2 × 2 step | **Fixed** (with current 3) |
| 2 | "Pure strategy" meaning wrong for the pages cited | **Fixed** |
| 3 | H6 writes both matrices until p92 | **Fixed** |
| 4 | O30 Ex30.2B Q1 can be done without DF6 | **Fixed** in cases.md; DF4 rows 51, DF5 63 |
| 5 | DF4 label on rows with nothing to remove | **Kept**; the reading of the label is now stated in catalogues 2.1, with the ten rows (the auditor listed nine; C6 Ex6B Q7 is the tenth) |
| 6 | O14 14.3B Q3 is DF6 work in an unflagged part | **Added** to cases, roadmap 6, catalogues 1, books-notes |
| 7 | Constant-sum games listed as outside the specification | **Fixed** in roadmap 7 |
| 8 | Order of dominance and stability test not recorded | **Added** to roadmap 3, catalogues 9.4, books-notes |
| 9 | O30's second formulation missing from roadmap and catalogues | **Added** |
| 10 | H6 p102 omission | **Added** as H6-D6 |
| 11 | Locators and small wording | **Fixed**, including the O14 p460 label |

## Chain check (round-chains)

One fresh auditor. No blocker, 13 discrepancies. Each was checked against its source page before it was applied (D3 by working the counterexample). None was rejected. These changes have not been rechecked.

| No. | What was wrong | Handling |
|---|---|---|
| D1 | Chain 18(c) listed a step the student has to supply as a given | **Moved** to the chain's requirements |
| D2 | Chains 18 and 19 did not say that every entry is positive | **Added** |
| D3 | "Reduce to 1 × 1" suggested with no condition | **Fixed** in To settle 2 |
| D4 | Two marking differences missing (finding both play-safe strategies with a tie; equating two gains) | **Added** as To settle 6 and 7 |
| D5 | Chain 14's graph mark missing from To settle 4 | **Added** |
| D6 | Chain 13(c)(i) did not say where "no stable solution" comes from | **Added** |
| D7 | Chain 11 did not name the nearest legacy parts | **Added** L-9(a)(i) and L-13(a)(i) |
| D8 | L-22 under a heading that does not fit it | **Given** its own heading |
| D9 | Given values not stated in L-9(b), L-13(b)(ii), L-23(d) | **Added** |
| D10 | L-25(c)(i) left out the graph route | **Fixed** |
| D11 | The tied pivot in L-23(c)(i) not recorded | **Added** |
| D12 | "Show needs the calculation" read as a general rule; a list of parts incomplete | **Fixed** in styles.md |
| D13 | Small omissions (legacy variations, C-13 has no report, C-15(a)(ii), a dependent mark, a CSO mark, L-6(a)(i)) | **Added** |

## Changed-lines check (round-changed)

One fresh auditor, on the lines changed by the round 2 fixes. No blocker, 1 discrepancy. Checked against the pages and applied. This change has not been rechecked.

| No. | What was wrong | Handling |
|---|---|---|
| D1 | "The books remove dominated strategies first": only the Oxford strategy boxes do; C6 and H6 test stability first. This supersedes round 2 textbook item 8 | **Fixed** in roadmap 3, catalogues 9.4 and books-notes |

## Last changed-lines check (agent-audit/round-changed2.md)

One fresh auditor, on the lines changed by the last fixes. No blocker, 1 discrepancy (To settle 2 listed chains 4 and 5 and also needed 6), applied. That one label is not rechecked. Where an entry above says a change has not been rechecked, this check covers the round 4 changes.

## Later audit (handoff applied 29 Dec 2026)

Findings from a later targeted audit. Each was checked against the page or recomputed before it was applied. A fresh agent then checked the changed lines (agent-audit/round-handoff-changed.md): no blocker, 1 discrepancy, applied. The corrections made after it were checked by the fixer only. No current exam answer changed.

| # | Fault | Fix, where, and the check |
|---|---|---|
| D1 | L-2(b): the condition on the final A1 was missing | chains; L1m pp3-4 |
| D2 | The probability total was said to be 1 at the optimum without a condition | roadmap 2.9, catalogues 4.4, books-notes; argued in the text, stability test unchanged |
