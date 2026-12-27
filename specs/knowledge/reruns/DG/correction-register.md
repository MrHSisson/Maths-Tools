# DG Binary operations: correction register

Status: two audit rounds, a chain check and a changed-lines check found no blocker (its four small fixes were not rechecked). A later Codex audit found three blockers and five discrepancies; a fresh agent checked those fixes with no blocker left. Not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), and the exam record). This register is for faults found **in this folder**.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | cases.md, Lagrange and isomorphism tables and counts | Row `H7 E7.10` (show two groups isomorphic) was filed under Lagrange | **Fixed.** Row moved; H7 Lagrange 2 (all books 16), H7 isomorphism 9 (all books 29). Note in catalogues.md section 1 removed |
| S-2 | exam-record-current.md, C-19 "Given" | What r², qr and qr² mean was left out | **Fixed** |
| S-3 | books-notes.md, "What may be quoted" | The H7 p111 note on asserting associativity was left out | **Fixed**, also in the H7 warnings and catalogues.md 8.2 |

## Found while applying the fixes

| ID | Where | What | Handling |
|---|---|---|---|
| F-1 | exam-record-current.md (asterisk operations), cases.md (one tilde row), roadmap.md and catalogues.md (`<g>`) | The reader showed these symbols as formatting, so operations such as a∗0 = a lost their sign | **Fixed.** Asterisk operations now use ∗; the others are escaped |

## Round 1 audit: current exam pack and specification

No blocker. Nine discrepancies ([report](agent-audit/round1-current.md)); each was checked against the source page.

| No. | Finding | Handling |
|---|---|---|
| 1 | Clause tags incomplete | Fixed. DG1 added to C-8, C-10, C-12, C-16, C-21, C-25; DG3, DG5, DG6 added to C-26; DG2 also added to C-16 (same family: catalogues 6.3 already listed it). DG1 rule now stated |
| 2 | C-16(d) is not a printed defect; C-13(b) is a convention | Fixed. Both removed from the defect lists and kept as notes |
| 3 | C-26(c) scheme does not ask for the matching to preserve the operation | Fixed in roadmap 2.14 and catalogues 9.3 |
| 4 | Commutativity of modular multiplication missing from "may be quoted" | Fixed (roadmap 3.2) |
| 5 | An A level bullet sat in an AS section | Fixed (roadmap 2.7, and the group-table bullet in 2.5) |
| 6 | Command words incomplete | Fixed. One detail rejected: C-10(c) does say "comment on the validity" |
| 7 | Defining relations missing from the forms of operation | Fixed (catalogues 7) |
| 8 | C-9 report remark attributed wrongly | Fixed (catalogues 8.1, roadmap 5) |
| 9 | C-21(b)(i) loose wording and C-4(b) b = 0 missing from the lists | Fixed |

## Round 1 audit: textbooks

No blocker. Discrepancies 1 to 15 ([report](agent-audit/round1-books.md)); each was accepted after checking the source page.

| No. | Finding | Handling |
|---|---|---|
| 1-4 | Four printed errors not recorded (O15 p472; O31 pp.954, 956; H7 p117; H7 p121) | Recorded as O15-D7, O31-D12, H7-D7, H7-D8; roadmap 2.10 and 2.12 now say what infinite groups need |
| 5 | Row counts differed between cases.md and catalogues.md | Fixed with S-1 |
| 6 | H7 p111 note missing in places | Fixed with S-3 |
| 7 | O15's order of topics misstated | Fixed (books-notes) |
| 8 | Repeated entries in two rows, not one | Fixed (books-notes) |
| 9 | C7 inverse badge is also on p1 | Fixed |
| 10 | C8 page locators | Fixed: p7, or pp.6-7 |
| 11 | H7-D4 is not a printed defect | Removed from the defect lists; the code is left unused |
| 12 | Warnings from O15 and O31 missing | Added (books-notes, catalogues 8.2) |
| 13 | C8 p12 prints O for 0 | Recorded as C8-D10 |
| 14 | H7 p106 cited for something it does not say | Fixed (roadmap 2.1) |
| 15 | H7 E7.10 tables are in matching order | Added to H7-D3 |

## Round 2 audit: current exam pack and specification

No blocker. Eight discrepancies ([report](agent-audit/round2-current.md)); all accepted.

| No. | Finding | Handling |
|---|---|---|
| 1 | "Says nothing about how many subgroups" too absolute | Fixed: prime order is the exception (roadmap 2.11) |
| 2 | Reducing powers: only the base | Fixed (roadmap 2.2) |
| 3 | No method for an unknown modulus (C-13(b)) | Added (roadmap 2.6 and 3.1) |
| 4 | Partly filled table: given rule missing | Added first (roadmap 3.1) |
| 5 | No method row for generators | Added (roadmap 3.1) |
| 6 | C-26(c) scheme fault missing from the defect lists | Added to the record and catalogues 9.2 |
| 7 | C-24 listed among proofs | Removed (record) |
| 8 | Incomplete example lists | Fixed (catalogues 7 and 8.1; roadmap 2.4, 2.14, 5) |

## Round 2 audit: textbooks

No blocker. Seven discrepancies and three notes ([report](agent-audit/round2-books.md)).

| No. | Finding | Handling |
|---|---|---|
| 1 | O31 p947: a wrong printed reason | Recorded as O31-D13; row in cases.md changed |
| 2 | ⊕ written as + (C7 WE7.3) | Fixed |
| 3 | × written as x | Fixed in the C7, C8 and H7 rows; "2x2" and "3x3" also changed in all books |
| 4 | ^ used for both powers and the book's operation | The operation is now ∧ in those rows and in catalogues 7 |
| 5 | Powers: base only | Fixed (same as current finding 2) |
| 6 | C7 row and column warning misworded | Fixed (books-notes) |
| 7 | H7 p108 cited for table layout | p115 cited (books-notes, roadmap 2.5) |
| Note | C8 page locators | Fixed: p11 and p14 |
| Note | Small printed slips | Added to books-notes for C8 WE8.10, O15 Assessment Q2 and Q10, O31 p950 and p953. **Rejected** for C8 WE8.7a: it cites WE8.6 for the set, which WE8.6 does introduce as a subgroup of WE8.5; its own note cites WE8.5 for the table |
| Note | C8-D5 may refer to the cyclic group in Q4(b) | Added as (J); the verdict "false as printed" is unchanged |

## Chain check: chains.md and styles.md

No blocker. Thirteen discrepancies ([report](agent-audit/round-chains.md)); each was checked against the source page and accepted.

| No. | Finding | Handling |
|---|---|---|
| 1 | C-8(a) listed as needing only AS skills | Fixed (catalogues 2.3 and the exam record) |
| 2 | C-4 "group" wording for an AS version | Warning added (chain 6, catalogues 2.3). No other AS question uses the word |
| 3 | C-21 scheme misprint described wrongly | Fixed (chain 25) |
| 4 | To settle no. 1 left out the 3-mark tables | Added; suggestion limited to small tables |
| 5 | To settle no. 2 left out the command words | Added; suggestion now follows the wording |
| 6 | To settle no. 5 left out C-11(b) | Added |
| 7 | No item on marks for showing a generator | Added as no. 11 |
| 8 | C-21 report on notation and the last two marks | Added (chain 25, to settle no. 7) |
| 9 | "Other current forms. None" not consistent | Cross-references added and the meaning of "None" stated |
| 10 | C-8(c)(i) order read as a given | Fixed (chain 20) |
| 11 | Generator style: C-12(b)(i) and C-26(c) | Fixed (styles) |
| 12 | Not associative may be shown in letters | Fixed (styles) |
| 13 | C-26(a) inverse mark not mentioned | Added (styles) |

## Changed-lines check

| No. | Finding | Handling |
|---|---|---|
| 1 | Unknown-modulus method assumed only a constant is left over | Condition stated (roadmap 2.6 and method table) |
| 2 | "Never the exponent" too strong on its own | Now "reduce only the base by the modulus" |
| 3 | Powers reach the identity only in a group | "In a group" added |
| 4 | Chains 25 and 26 did not point to chain 21 (b)(ii) | Cross-reference added |

Not changed: chain 18 does not list the values in the three wrong tables, so its distractors cannot be copied from the chain (see the question page).

## Open points (not faults that can be fixed from the sources)

| ID | Point |
|---|---|
| O-1 | Whether closure is part of "binary operation": O15 p468 says yes; H7 p106, C7 p2 and O31 p941 keep it separate; the specification does not say |
| O-2 | Which of two composed transformations a table does first: C8 p5-6 and O15 p473 the row one; H7 p115 and O31 pp.940, 944 the column one; no exam entry has such a table |
| O-3 | C-10(a)(ii) asks for a group of symmetries that only a rotation group can supply |
| O-4 | The current pack prints no series, year or level |
| O-5 | No legacy pack |
| O-6 | The C-26(c) scheme gives full marks without saying the matching preserves the operation; the C-21 scheme and report look for more |

## Codex audit

Report: `specs/knowledge/audits/DG-codex.md` at commit 14f8d682. Each finding was checked against the source page or by calculation. **A fresh agent checked these fixes and found no blocker.**

### Blockers

| ID | Finding | Handling |
|---|---|---|
| DG-B1 | Unknown modulus: the rule required the modulus to divide every coefficient | **Applied** (roadmap 2.6 and method table). The test is now on the value of x∗e − x for every permitted x. Counterexample checked: x² + y² (mod 2) on {0, 1}. C-13 still gives 11 and k = 7 or 9. Same kind of claim: the associativity proof and method row now allow congruence, not only identical expressions |
| DG-B2 | Generator search and subgroup finding did not end for infinite groups | **Applied**: period may not exist, integer powers defined, listing and Lagrange steps restricted to finite groups (roadmap 2.9 to 2.12 and 3.1; catalogues 3 and 4; books-notes C8-D3; styles) |
| DG-B3 | 2n symmetries stated for any polygon | **Applied**: "regular" added (roadmap 2.13; catalogues 3; chapter-ends, which repeated Hodder's key point). C8 p13 Ex8B Q4 checked |

### Discrepancies

| ID | Finding | Handling |
|---|---|---|
| DG-D1 | A special case (third input 0) listed as proving associativity | **Applied**: C7 Ex7A Q6(b) removed from that style (catalogues 5). C7 p6 checked |
| DG-D2 | O15 Ex15.1B Q7 listed as a table task | **Applied**: now Q4-Q6 (catalogues 5). O15 p473 checked |
| DG-D3 | C8-D5 called false; the reference is ambiguous | **Applied** (books-notes, catalogues 9.1, cases, guide). C8 p13 checked. This replaces the "false as printed" verdict in the round 2 note above |
| DG-D4 | C8-D7 said the element list needs b of period 5 | **Applied** (books-notes, cases). Checked by calculation: with b of period 15, a is b^5 or b^10 and a^i b^j still gives all 15 powers once |
| DG-D5 | {e} called proper without saying G is non-trivial | **Applied** (roadmap 2.10; catalogues 4 and 9.3; books-notes). C8 p5 and O31 p946 checked |

Rejected: none. Already fixed: none. Unresolved: none.

Outside this folder: the DG status line in `api/_knowledgeTopics.ts` was not changed here and does not yet mention the Codex audit.

After the fresh check of the Codex fixes (27 Dec 2026), its optional wording suggestions were applied; these small edits are not rechecked.
