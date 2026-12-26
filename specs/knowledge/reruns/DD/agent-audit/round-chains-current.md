# DD chain check: the 17 current chains, "To settle", styles.md, catalogues section 6

Auditor: round-chains-current. Nothing committed, no other file edited.

**Verdict.** The 17 current chains have no blocker: parts, order, part marks, totals, numbers and tableaux all match the pages. One blocker is in catalogues.md section 6 (family S2). Everything else is a discrepancy.

## Blocker

| No. | Where | What is wrong | Page or working | Correction |
|---|---|---|---|---|
| B1 | catalogues.md section 6, row S2 | The typical chain opens with "complete (where it is printed part-filled; M-11 and M-23 print it whole)". No S2 entry prints a part-filled tableau or asks for one to be completed. All four print a whole tableau reached after one or more iterations. A question built from this row would open with an ask that none of them has. It also clashes with the same section's feature row "Full tableau printed", which lists all four, and with chains.md, which has them right | L-7 (L1 p7), L-27 (L1 p29-30), M-11 (L2 p10), M-23 (L2 p23-24) | Rename "Continue a printed tableau". Chain: whole tableau printed after one or more iterations → (choose and explain the pivot: L-7, L-27; or name the slack variables and count the inequalities: M-11) → one iteration → why it is optimal → values → slacks or how many inequalities have slack. Keep the L-7 ending. Then check every other family row for "complete" and "printed" wording |

B1 is graded a blocker because it describes the shape of a question. It is one table cell, and chains.md does not repeat it.

## Discrepancies: chains.md

| No. | Where | What is wrong | Page or working | Correction |
|---|---|---|---|---|
| D1 | Chain 7(c), ask | Says "Explain the effect on the answer to (a)". The page asks the student to explain whether or not there is an effect. The chain's wording suggests there is one, and the answer is that there is none | C p18; Cm p15. Without the minimums (200, 500) still wins: £900 000 against £833 333 and £800 000 | "Explain whether or not this affects the answer to (a)". The scheme's A1 is no effect on the **maximum profit** |
| D2 | Chain 9(b)(i) and (b)(ii) | The scheme says the answer must refer explicitly to "connected" in (i) and to "simple" in (ii). The rows leave this out. DA chain 27 has it | Cm p17 | Add "must use the word connected" and "must use the word simple", with the reasons (no vertex of degree 0; at most one edge to each of the other six) |
| D3 | Chain 9(b)(iii) | "A complete argument" does not say what the argument is | Cm p17 | Add: if both were 6, no vertex could have degree 1, so one of them is at most 5 |
| D4 | Chain 14(c)(ii), A1 | "Q = −1986 (with x = 426, y = 94)" reads as if x and y are needed. The scheme's A1 is for the value of Q only | Cm p7; report p23 | "A1: Q = −1986. The scheme does not ask for x and y" |
| D5 | Chain 3, own requirements | "Most who lost the last mark of (b)(i) left out whole numbers". The report says most students left the condition out and did not gain the mark | Cm p23 | "Most students left out whole numbers and lost the last mark" |
| D6 | Chain 2, C-6 note | "Some used variables for eggs". The report calls this the most common reason for losing marks | Cm p22 | "The most common loss was using variables for eggs" |
| D7 | Chain 11, set-up | Does not say a graph is printed. The page prints the three lines on a grid with the region labelled, as well as the vertices | C p11 | Add it |
| D8 | Chains 7 and 8, set-up | "A blank grid" leaves out that neither grid has axes or scales, so the student must choose them. Chain 4's blank grid has axes marked 0 to 30 | C p17, p21; C p1 | "A blank grid with no axes or scales" |
| D9 | Chain 1, legacy variations | Calls M-20 and M-31 "formulation-only". By chains.md's own entries, M-20 goes on to deduce a largest value and M-31 to explain and to remove a variable | chains.md legacy entries (pages not opened for this) | "Formulation, with no graph or Simplex" |
| D10 | Rows in general | The builder's rule was that every row carries every given. Here later rows rely on the set-up or an earlier row: 9(c)(ii) needs the eight edges from (c)(i), 16(b)(ii) needs the problem in (b)(i), 14(b) needs the constraints in the set-up. Nothing is missing from any chain as a whole | Compare DF chains 18 and 19 and DA chain 27, which repeat them | Repeat the givens, or say at the top that rows build on the set-up and earlier rows |

## Discrepancies: "To settle"

Rows 1, 2, 3, 5 and 6 are real and correctly described.

| No. | Where | What is wrong | Page or working | Correction |
|---|---|---|---|---|
| D11 | Row 4, chains column | Lists chains 1, 2, 4 but the text uses C-9, which is chain 3 | chains.md | Add 3 |
| D12 | Row 4, content | C-1 is not a clash: its three constraints already force x ≥ 5 and y > 0. In C-9, y ≥ 50 and y ≤ x do the same, and the scheme only tolerates x ≥ 0. The real difference is missed: C-17 needs x ≥ 0 inside a B1 (may be implied) although y ≥ 10 and y ≤ x already force it, and C-18(a) gives a separate B1 for all three non-negativity conditions | Cm p7, p19, p20 | Add C-17 and C-18 (chains 8 and 15); say C-1 and C-9 do not need it |
| D13 | Row 4, suggested choice | "Expect it in formulations" would take a mark from a C-9 answer that the scheme allows | Cm p7 | "Expect it unless the other constraints already force it" |
| D14 | Missing row | Strict signs. C-6 accepts them for the first constraint mark only; C-14 accepts them for the second as well. These are the two questions in chain 2, with the same asks. C-4 accepts them on the first only, C-9 on both, C-10 in the final range, and C-15 refuses them in the final range | Cm p4, p5, p7, p9, p16 | Add a row. The chain rows already show it correctly |
| D15 | Missing row | Region mark. C-1 and C-16 need the correct region; C-3, C-12, C-13 and C-17 credit the student's own region | Cm p2, p3, p12, p14, p17, p19 | Add a row, or note it in row 3 |

## Discrepancies: styles.md

All 85 printed marks agree with the exam records. The current ones were also checked against the pages. Two "C-11 [3]" cells give no part label.

| No. | Where | What is wrong | Correction |
|---|---|---|---|
| D16 | Set up the initial tableau; One iteration | "C-11 [3]" has no part, so it cannot be traced | "C-11 (a)(i) on the page, (b)(i) in the scheme [3]", and (a)(ii) / (b)(ii) for the iteration |
| D17 | Formulate from words, "Shared" | Says "maximise" or "minimise" goes with the objective, but C-18(a) in the same list asks for inequalities only | Limit the shared line to whole formulations |
| D18 | Formulate from words, current list | Leaves out the formulation marks inside C-12(a), C-13(a) and C-17 | Add "also inside" |
| D19 | Draw the lines, "Differences" | "Blank grid (C-1)" leaves out C-13 and C-17, which have no axes at all | Add them |
| D20 | Find the best point, "Shared" | "Then answer in context" is not true of C-1, C-7 or C-16(a)(ii), which have no context | "In context where there is one" |
| D21 | Change the problem, "Shared" | "Say what a change does to the answer" does not fit C-9(c)(i) (say which limit changed and why) or C-18(b)(iii) (suggest a change) | "Work with a changed problem" |
| D22 | Read the answer, current list | Leaves out the last mark of C-18(b)(i), which reads the final tableau in context | Add "also inside C-18(b)(i)" |
| D23 | Missing style | Explaining where an expression, line or constraint comes from recurs in C-9(a) [1], C-12(a)(i) [3] and C-16(b)(i) to (iii) [1, 1, 2]. Legacy "show that" parts are common. No style covers it | Add "Explain or justify part of the model" |
| D24 | Last section, three quantities cut to two | Lists 5 entries; chains.md has 11 (also L-17, L-20, L-21, M-1, M-19, M-22). The "examples only" note covers lists labelled "Legacy", and this one is not | Say the lists are examples, or complete them |

## Discrepancies: catalogues section 6 against chains.md

Placement agrees. All 117 entries have one family and one place in chains.md, with no gaps or repeats. L-59 is the only legacy entry placed under a current chain. Entry totals add to 128 current and 1316 legacy. The two files group some Simplex entries differently (S4 and S7 are split between stated and printed problems), which is a choice and not an error.

| No. | Row | What is wrong | Correction |
|---|---|---|---|
| D25 | F3 | C-16 is here, but the row does not say that 10 of its 14 marks are graph theory | Add it |
| D26 | F4 | C-9 is here, but the student draws nothing: the graph is printed and the student explains an expression, formulates, comments and reads. C-12 prints one line | Name both as exceptions |
| D27 | F5 | Follow-ups named are M-7, M-19 and M-22. L-4(c) (new profits) and L-21(b)(iv) (all combinations) also have one | Add them |
| D28 | S1 | C-18(b)(iii), suggest a new limit, is not in the chain, although the feature table lists it | Add it |
| D29 | S6 | Leaves out C-8(c)(i), how you know the optimum is reached, which has its own mark | Add it before "minimum" |

## What was checked

- **Pages viewed as images:** C.pdf p1-22 and Cm.pdf p1-24, all of them. Also L1.pdf p7, p29, p30 and L2.pdf p10, p23, p24, to test family S2.
- **Recomputed by script:** every vertex and best point in C-1, C-3, C-9 (before and after the change), C-12, C-13 (with and without the minimums), C-16 and C-17; both iterations of C-8 and of C-18; the first iteration of C-5 and C-11. The final mixed strategies of C-5 and C-11 give equal pay-offs in every column (13/3 and 2.45). By hand: the ranges in C-10 and C-15 and the degree list in C-16. All agree with the chains.
- **Marks:** every award in chains 1 to 17 read against its scheme row; totals 84 (AS) and 44 (A level only).
- **Cross-references:** DA chain 27 and DF chains 18 and 19 are the same questions.

## What was not checked

- Legacy question and scheme pages other than the six listed. Legacy marks in styles.md, legacy pointers in the current chains and the legacy part of section 6 were compared with the exam records and chains.md's own entries only.
- The mark-by-mark content of the "Legacy-only styles" section.
- The AS or A level judgements against the specification pages.
- C-10 to C-13, C-17 and C-18 have no examiner report in the pack, so nothing could be checked there.
