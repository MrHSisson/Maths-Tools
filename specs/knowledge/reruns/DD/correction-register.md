# DD Linear programming: correction register

Status: built and audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Fixes from a later Codex audit were checked by a fresh agent, with no blocker left. Not independently approved.

Defects printed **in the sources** are listed elsewhere ([catalogues.md section 9](catalogues.md), [books-notes.md](books-notes.md), [books-notes-oxford.md](books-notes-oxford.md) and the exam records). This register is for faults found **in this folder**.

## Found at synthesis

| ID | Where | What | Handling |
|---|---|---|---|
| S-1 | exam records, L-13(c)(ii), L-18(c), M-13(e), M-15(e) | Each problem has a second optimal solution that neither the scheme nor the record mentioned (for M-13 and M-15, nine whole-number plans each) | **Added** to the four entries as "Also optimal"; checked by vertex enumeration and against the question pages |

## Round 1 audit: blockers

Reports are in [agent-audit/](agent-audit/). Six auditors; repeated findings are merged.

| ID | Raised by | Fault | Checked against | Handling |
|---|---|---|---|---|
| B1 | current B1; legacy1b D3 | roadmap 2.4 said both graphical methods must end with the variables and the objective | `Cm.pdf` pp17, 19; records C-3, C-7, C-13, L-32, L-55 | **Fixed**: give what the question asks |
| B2 | current B2; legacy2 B1 | the limitation, assumption and refinement question type was missing | `Cm.pdf` pp3, 7, 13, 15, 21, 23; records M-13, M-15, M-31, M-39 | **Fixed**: roadmap 2.12, 4, 5; catalogues 3, 6, 8 |
| B3 | legacy1a B1; legacy1b B1; books-a D1 | percentage rule "of the sum of all the variables" was false | `L1.pdf` pp2, 51, 62; records L-2, L-15, L-24, L-49, L-60, M-1, M-16; C4 case rows | **Fixed**: roadmap 2.2 |
| B4 | legacy1a B2 | writing inequalities back from a printed tableau, and related slack asks, were missing | `L2.pdf` pp28, 29; records | **Fixed**: roadmap 2.8, 4; catalogues 4, 6. **Rejected in part**: M-28(a) formulates from a table of hours (`L2.pdf` p29), it does not read a tableau; M-17(a) asks for the objective only |
| B5 | books-a B1 | tableau reading rule had no exception for two unit columns in one row | C4 PDF p23; case rows Ex4C Q7, Q9 | **Fixed**: roadmap 2.10; catalogues 3, 4 |
| B6 | books-a B2 | price, cost and resource change follow-ups were missing | H3 pp47, 48, 54, 56; records M-4, M-5, M-7, M-10, M-14, M-18, M-25, M-33, M-35; `L2.pdf` p34 | **Fixed**: roadmap 2.6; catalogues 4, 5, 6. The auditor had not looked at the exam records: graphical versions are examined, the reading from a final tableau is textbook only |

## Round 1 audit: discrepancies

| Report | Items | Handling |
|---|---|---|
| round1-current | D1-D12 | All applied: DD4 count (current 6); current report errors added to catalogues 8 and roadmap 5; features completed; wording list, vocabulary, representations; C-15 described as a form without iteration; 13 three-variable entries; stopping wording; working-backwards examples; C-1 note corrected to y ≥ 30/7; bare-answer list |
| round1-legacy1a | 1-12 | All applied: L-28 "show that"; L-26 asks one pair; L-7 moved from family S4 to S2 with its own description; error rows corrected for L-3, L-5, L-9, L-17, L-18, L-20, L-22, L-24, L-25, L-26; scale citations; two forms of F1; redundant constraint L-15; part-filled tableau L-9; slack letters. A missing report line added to the L-25 record |
| round1-legacy1b | D1-D23 | All applied: wording rows; answer not always both values; several-optima list; "all positive" note; bare-answer list; error rows and four new ones; features; representations; vocabulary; reports' pivot advice recorded as advice; accepted-working difference; L-47 and L-30 report lines; L-53 and L-58 tagged DD4 |
| round1-legacy2 | D1-D10 | All applied: M-28's printed tableau entry checked (`L2.pdf` p29, `L2m.pdf` p48) and the record corrected; tableau and "show that" lists completed; DD4 count; M-24 removed from the several-optima sentence; method table; S7 chain; report errors from the M records; second-objective and parameter tags; two printed defects added to M-12 and M-16 |
| round1-books-a | D1-D20 | All applied (D1-D3 with blocker B3): H3 page locators checked against the pages; objective-row signs and constant term; lower-bound substitution; unknown constraint coefficient and redundancy; library lists; T8 sentence; two case rows; two book-note slips; two printed defects added (C4-D15, H3-D6) |
| round1-books-b | D1-D11 | All applied (D7 with books-a D13): preliminary-pivot and unbounded lists; sketch-graph parts; printed overstatement on p908 added as O30-D5 (checked on the page); locators; tableau and vertex wording; hint on p464; "simplex method" wording |

## Round 2 audit: blockers

Six fresh-context auditors (round2-current, round2-legacy1a, round2-legacy1b, round2-legacy2, round2-books-a, round2-books-b). Repeated findings are merged. The fixer checked each against its source page before changing anything.

| ID | Raised by | Fault | Checked against | Handling |
|---|---|---|---|---|
| C1 | current B1; books-a B1 | "the optimum stays while the objective gradient lies between the two edge gradients" was false at side vertices and vertical edges | `L2.pdf` p20, `L2m.pdf` p35, `C.pdf` p11, C4 PDF pp10, 13, 27; script on random regions (bounded and unbounded) | **Fixed**: compare with both neighbouring vertices, and the edges running off; roadmap 2.6, 3; catalogues 4, 6 |
| C2 | legacy1a B1 | L-19: the roadmap gave as the answer the wording the report called insufficient | `L1m.pdf` pp38, 118 | **Fixed**: roadmap 4, 5; catalogues 8 |
| C3 | books-b B1 | the parallel-edge rule had lost "and is reached last" | O14 pp436, 443; C4 PDF p9 | **Fixed**: catalogues 4, 9; Oxford notes (new defect O14-D5) |
| C4 | books-b B2; legacy2 B3 | "equality constraints: no exam entry" was false | `L2.pdf` pp6, 20, 31, 33; O14 pp439, 443, 466 | **Fixed**: catalogues 2.2 row split; Oxford notes |
| C5 | legacy2 B1 | S7 chain put M-38's slacks at the new tableau, not the final solution | `L2.pdf` p36, `L2m.pdf` p61 | **Fixed**: catalogues 6 |
| C6 | legacy2 B2 | M-20 chain stopped before part (c) | `L2.pdf` p21, `L2m.pdf` p36 | **Fixed**: catalogues 6 |
| C7 | legacy2 B4 | M-25(d) given without the condition that makes the answer unique | `L2m.pdf` p44; integer search for every requirement | **Fixed**: record note, roadmap 2.6, catalogues 9 (J) |
| C8 | books-a B2 | reading a tableau backwards dropped the constant in P | C4 PDF p27 | **Fixed**: roadmap 2.8; catalogues 4 |
| C9 | legacy1b B1 | F2 chain fitted none of four region-given entries | `L1.pdf` pp35, 51, 57, 58; `L2.pdf` p16; `C.pdf` p7 | **Fixed**: four forms in catalogues 6 |
| C10 | legacy1b B2 | graphical minimisation had no family or feature row | question pages of all 16 entries; search of all records for minimum asks | **Fixed**: catalogues 6 (two feature rows, chains F3-F5); roadmap 2.11 |

## Round 2 audit: discrepancies

| Report | Items | Handling |
|---|---|---|
| round2-current | 1-16 | All applied. **Rejected in part** (item 7, and the same list in other reports): L-10 has no percentage condition (`L1.pdf` p11), so it is not listed. C-3 moved from family F4 to F3 (F3 now 8 entries, 75 marks; F4 35, 508) |
| round2-books-a | D1-D9 and the second note | All applied; blockers are C1 and C8 above. D4: C4 MP4 Q10 retagged T9 and WE4.15 T7 (T7 9, T8 6, T9 25, T10 18). The first note (C4 Ex4B Q7) needed no action |
| round2-books-b | D1-D7 | All applied; blockers are C3 and C4 above. D1 with current item 7; D3 with books-a D3 |
| round2-legacy1a | D1-D15 | All applied (D1-D3 with current item 7; D6 with current item 5); the blocker is C2 above. D11: the same overstatement corrected in the L-22 record |
| round2-legacy1b | D1-D20 | All applied (D5 with current item 5, D6 with legacy1a D7, D9 earlier with C9, D8 with the current-pack round). D7: M-3 added as well, by the same scheme-credit test; blockers are C9 and C10 above |
| round2-legacy2 | 1-29 | All applied (8 with legacy1a D5; parts of 10, 12-14, 19, 22 and 28 in earlier batches); blockers are C4-C7 above. 2: the claimed "x > 10" defect withdrawn. 6: the Line 1 measurement withdrawn and Line 3 recorded instead. 10: M-22 added as L-19 left the list, so the count stays 13 |

## Check of the lines changed by the round 2 fixes

Report: [agent-audit/round-changed.md](agent-audit/round-changed.md). The fixer checked each blocker on its source pages. None was rejected.

| ID | Fault | Checked against | Handling |
|---|---|---|---|
| R-B1 | S8 chain: one iteration only is asked, then a final tableau is printed; L-51 prints the initial tableau too and asks why not optimal | `C.pdf` pp4-6, 12-14; `L1.pdf` pp54-55; `L1m.pdf` pp97-98 | **Fixed**: catalogues 6 |
| R-B2 | S6 chain (C-8): the supplied P and slacks, the one further modification, the printed final tableau and the optimality ask were missing | `C.pdf` pp7-9; `Cm.pdf` p6 | **Fixed**: catalogues 6 |
| R-B3 | S2 chain: all four tableaux are printed whole (no "complete" step); pivot and optimality asks were missing | `L1.pdf` pp7, 29-30; `L2.pdf` pp10, 23-24 | **Fixed**: catalogues 6 |
| R-B4 | F4 chain fitted neither C-9 nor C-12 | `C.pdf` pp9-11, 14-15 | **Fixed**: both named as variants |
| R-B5 | F2 chain: M-16's lines are numbered, not unlabelled, and the problem is printed | `L2.pdf` pp16-17 | **Fixed**: catalogues 6 |
| R-B6 | roadmap 2.8: "reciprocal of the entry under the row's own slack" holds only for a first iteration | C4 PDF pp28-29; script | **Fixed**: the variable that has just left the basis |
| R-D1 to D6 | S1, S4, S5, F5, F6, F3 chain rows lacked givens or asks | the question pages named in the report | **Fixed**: catalogues 6 |
| R-D7 | M-25(d) "unique only if the new line passes through the new vertex" is false | `L2m.pdf` p44; integer search: 7401 to 7500 red bricks also give only (35, 20) | **Fixed**: roadmap 2.6, catalogues 9 |
| R-D8, D10, D11 | equality row short of C4 WE4.4 and MP4 Q11; line-error row short of L-6, L-14, L-17, L-26; "ingredients" for three different resources | C4 PDF pp5, 28; `L1m.pdf` pp113, 117, 120 | **Fixed**: catalogues 2.2, 8, 7 |
| R-D9 | L-39 report line cited R p122 | `L1m.pdf` p123 | **Fixed**: record |
| R-D12, D13, D14 | k > 0 is given in C4 WE4.7b; C-7's vertices are named; what the parameter script covered | C4 PDF pp9-10; `C.pdf` p7 | **Fixed**: roadmap 2.6, catalogues 6, coverage |
| R-F1 | found by the fixer while rechecking every chain row: S1 lacked the pivot explanation (L-3, L-11, L-29, L-36), printed initial tableaux, the M-28 and M-26 forms and slack meanings; S3 lacked its given; S7 (M-21) lacked its printed tableaux and sketch | exam records; `L2.pdf` p22 | **Fixed**: catalogues 6 |

## Exam chain check

Reports: [current](agent-audit/round-chains-current.md), [legacy set 1](agent-audit/round-chains-legacy1.md), [legacy set 2](agent-audit/round-chains-legacy2.md). One blocker, no rejection. The fixer checked the findings against their source pages.

| ID | Fault | Checked against | Handling |
|---|---|---|---|
| X-B1 | catalogues section 6, S2 chain opened with completing a part-filled tableau; all four entries print it whole | `L1.pdf` pp7, 29-30; `L2.pdf` pp10, 23-24 | **Already fixed** by the changed-lines fixes (R-B3); the row was checked again and matches the pages. The "complete" and "printed" steps in the other family rows agree with chains.md |
| X-D1 to D8 | chains 3, 7, 8, 9, 11, 14 and the C-6 note: ask wording, "connected" and "simple", the argument for x + y ≤ 11, what mark A1 needs, two report statements, printed graph, grids without axes | `C.pdf` pp11, 17-22; `Cm.pdf` pp7, 15, 17, 22, 23 | **Fixed**: chains |
| X-D9, D10 | M-20 and M-31 called formulation-only; rows rely on earlier rows | chains.md legacy lines | **Fixed**: chains (wording; a note that rows build on earlier rows) |
| X-D11 to D15 | "To settle": row 4 content and chains; rows for strict signs and the region mark | `Cm.pdf` pp2-5, 7, 9, 12, 14, 16, 19-20, 23 | **Fixed**: chains rows 4, 7, 8 |
| X-D16 to D24 | styles: C-11 part labels, shared lines that fail for a listed example, missing current parts, a missing style, a short legacy list | `C.pdf` pp13, 17, 21 | **Fixed**: styles |
| X-D25 | F3 row did not say C-16 is 10 of 14 marks graph theory | `C.pdf` pp19-20 | **Fixed**: catalogues 6 |
| X-D26 to D29 | F4, F5, S1 and S6 rows lacked exceptions, follow-ups or asks | catalogues section 6 | **Already there** after the changed-lines fixes |
| X-L1 | L-4(c) line lacked y = z | `L1.pdf` p4 | **Fixed**: chains |
| X-L2 | L-45: did not say why the tableau is called wrong | `L1.pdf` p49; `L1m.pdf` p87; re-solved by script | **Fixed**: chains and catalogues S1 |
| X-L3 | L-51 line lacked both printed tableaux and the probability conditions | `L1.pdf` pp54-55 | **Fixed**: chains |
| X-L4, L5 | two shared lines in styles failed for L-45(a)(ii) and L-1(b)(i) | `L1.pdf` pp1, 49 | **Fixed**: styles |
| X-M1 | M-26(b) listed as matching tableaux to a region; it has none | `L2.pdf` p28; `L2m.pdf` p44 | **Fixed**: styles |

## Codex audit

A later audit by another model (2 blockers, 3 discrepancies). Each was checked against the page images and by script before applying; none was rejected. **These fixes have not been rechecked.**

| ID | Fault | Checked against | Handling |
|---|---|---|---|
| DD-B1 | The price-rise rule read the objective-row entry as the threshold even when the product cannot yet enter (a zero ratio) | H3 pp54, 56; `L1.pdf` p45, `L1m.pdf` pp79-80 (L-41); script: with a new product on the second resource, P stays 100/3 up to 4/3 and rises above it | **Applied**: positive-ratio condition, and continue Simplex when the ratio is 0; roadmap 2.6, catalogues 4. Both H3 answers stand (no zero ratio) |
| DD-B2 | The integer method stopped at nearby points | `L2.pdf` pp4-5, `L2m.pdf` p13 (M-5), H3 p45; exhaustive search: (7, 54), £233.50 is the only maximum | **Applied**: nearby points give a candidate and better ones must be ruled out; roadmap 2.5 and 3, catalogues 4, chapter-ends. Also searched exhaustively: the integer answers of L-26, L-46, L-57, M-5(c), M-6, M-12, M-22, M-24, M-32 and the textbook rows C4 WE4.8, Ex4B Q9, Q10, MP4 Q9, H3 WE3.3, Ex3.1 Q4, Q5, Q9, O14 Ex14.1B Q1, Q5 agree (L-42 keeps its recorded wording issue) |
| DD-D1 | A limiting objective coefficient was said always to tie with a neighbouring vertex | H3 p46 WE3.4, by calculation | **Applied**: the optimal edge may be a ray with no second vertex; roadmap 2.6 and 3, catalogues 4 |
| DD-D2 | L-45: part (a) was described as wrong in itself | `L1.pdf` p49, `L1m.pdf` p87; part (b) re-solved by hand | **Applied**: catalogues 9, L-45 record. The chains.md note was already right |
| DD-D3 | The C-11 chain did not record the three-way pivot tie | `C.pdf` pp12-13, `Cm.pdf` pp9-10 | **Applied**: chains 17 |

After the fresh check of the Codex fixes (27 Dec 2026), its optional wording suggestions were applied; these small edits are not rechecked.
