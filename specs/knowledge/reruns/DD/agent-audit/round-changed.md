# DD: check of the lines changed by the round 2 fixes

Auditor: round-changed, fresh context. Range: `960e7255` to `8ad31bd0`, agent-audit/ left out. Nothing in the folder was edited except this file. Citations as in the exam records (Q, S, R = question, scheme, report page); C4 by PDF page, H3, O14 and O30 by printed page.

**Result: 6 blockers, 14 discrepancies.** Nine of the ten round 2 blocker fixes hold (C1 to C8 and C10). C9 holds for three of its four forms (see B5). Five of the six blockers are chain rows in catalogues section 6 that lack a printed given or an ask, the same fault that round 2 graded as a blocker in C5, C6 and C9. The sixth is a new rule that is true only for a first iteration.

## Blockers

| # | Where | What is wrong | Source | Suggested correction |
|---|---|---|---|---|
| B1 | catalogues 6, S8 (changed line) | "tableau → iterate → strategy → value" leaves out a given that all three entries print. Only **one** iteration is asked; the question then prints the final tableau, or part of it, and the strategy and value are read from that. L-51 also prints the initial tableau and asks why the iterated one is not optimal | C-5(c) Q p6; C-11(c) Q p13; L-51(c) Q pp54-55, S pp97-98 | "... → tableau (completed; printed in L-51) → one iteration (→ why not optimal, L-51) → **final tableau, or part of it, printed** → read a probability or the strategy → value ..." |
| B2 | catalogues 6, S6 (row unchanged; in scope as "every chain row") | C-8's chain leaves out: P and the slack equations are supplied and (a) asks for one **further** modification; only one iteration is asked, then the final tableau is **printed**; (c)(i) asks how you can tell it is optimal before the original minimum is found | C-8 Q pp7-9, S p6 | "new objective and slacks given → one further modification (maximise P) → tableau → one iteration → final tableau printed → why optimal → minimum of the original objective" |
| B3 | catalogues 6, S2 (changed line) | "complete (where it is printed part-filled; M-11 and M-23 print it whole)". All **four** entries print the tableau whole, so no S2 entry has a "complete" step. Two asks are missing: choose and explain the pivot (L-7, L-27) and why the new tableau is optimal (all four). Part-filled tableaux belong to L-9 (S4), M-13 and M-15 (S1) | L-7 Q p7; L-27 Q p30; M-11 Q p10; M-23 Q p23 | "tableau printed after some iterations → (name the slacks, how many inequalities: M-11) → (choose and explain the pivot: L-7, L-27) → one iteration → why optimal → P and the variables → slacks, or how many inequalities have slack; L-7 then recovers k" |
| B4 | catalogues 6, F4 (changed line) | "formulate or justify → draw → ..." does not fit two current entries. C-9: explain the area expression → formulate → limitation → a **changed graph is printed** → which constraint changed → optimum from that graph; nothing is drawn. C-12: one line is **printed** and must be interpreted, then the maximum and an assumption. The row names neither. The facts are in roadmap 2.6 and catalogues 7, but not in the chain | C-9 Q pp9-10; C-12 Q pp14-15 | Add both as named variants, as was done for F2 |
| B5 | catalogues 6, F2, the M-16 form (fix C9) | "sketch with unlabelled lines → identify them". The lines **are** labelled (Line 1, 2, 3) and the whole problem (objective and constraints) is printed above the sketch, so (a) is matching, not finding equations from a picture. (b) prints the two equations to solve for C, and (c) prints the other vertices | M-16 Q pp16-17 | "problem printed, with a sketch whose lines are numbered → match equations to lines → solve two given equations for a vertex → solve the problem (other vertices given) → added constraint and new optimum" |
| B6 | roadmap 2.8, "Working back one iteration" (new line) | "the reciprocal of the entry that the pivot row now has under its own slack variable" is true only when the pivot was the **first** iteration. After later iterations it failed in 569 of 1954 random cases. C4's question says one iteration has been done; the rule does not | C4 MP4 Q12 p28; script | "the reciprocal of the entry the pivot row now has under the variable that has just **left** the basis; after the first iteration that is the row's own slack". In that form it held in all 4954 cases |

B1 to B4 are the firmest. B5 and B6 are graded blockers because a question built from the words as they stand would have a different task (B5) or a wrong answer (B6); the worked numbers beside them are right.

## Discrepancies

| # | Where | What is wrong | Source | Suggested correction |
|---|---|---|---|---|
| D1 | catalogues 6, S1 | Leaves out: suggest a modification so that a missing product is made, C-18(b)(iii), a **current** entry; comment on the solution, M-13(e) and M-15(e); complete a part-filled tableau, M-13 and M-15; M-30's printed later equations, then why optimal and how many iterations by the other route | C-18 Q p22; M-13 Q p12; M-15 Q pp15-16; M-30 Q p32 | Name them as endings or variants |
| D2 | catalogues 6, S4 | Only L-13 and L-22 write inequalities from a printed tableau. L-18 displays the problem in a tableau; L-9 completes a part-filled one | L-9 Q p10; L-18 Q p20 | "(write inequalities back: L-13, L-22; display: L-18; complete: L-9)" |
| D3 | catalogues 6, S5 | L-19 also asks for the pivot with an explanation, and for x, y and z after the iteration | L-19 Q p20, S pp38-39 | Add both |
| D4 | catalogues 6, F5 | Follow-up list omits L-4(c) (second objective) and L-21(b)(iv) (all the optimal combinations) | L-4 Q p4; L-21 Q p24 | Add them |
| D5 | catalogues 6, F6 | C-10 gives the vertices and the optimal vertex in words, and asks only for the range of the **value**; the range of the coefficient is a step | C-10 Q p11 | State the givens and mark the step |
| D6 | catalogues 6, F3 | C-16's graph-theory parts (b) and (c) are not mentioned in the chain (a features row has them) | C-16 Q pp18-20 | Add a short note |
| D7 | roadmap 2.6, M-25(d); catalogues 9 | "unique **only if** the new line passes through the new vertex" is false: any red requirement from 7401 to 7499 also gives only (35, 20). Passing through the vertex is sufficient, not necessary. The record's own ranges (7201-7400, up to 7300) are right | integer search; `L2m.pdf` p44 | "is sure to be unique if ..." |
| D8 | catalogues 2.2, equality row (fix C4) | The list omits C4 MP4 Q11 (exactly half the production is one product, so z = x + y) and C4 WE4.4 (the third area is 40 − x − y) | C4 pp5, 28 | Add both |
| D9 | exam-record-legacy1b, L-39 report line | "(R p122)" at the end of the added sentence; L-39's report is on R p123 | `L1m.pdf` p123 | Change to p123, or drop it |
| D10 | catalogues 8, "Line drawn wrongly or missing" | Omits L-6 (a minority inaccurate), L-14, L-17 (careless lines) and L-26 (many could not draw the lines) | R pp113, 117, 120 | Add them |
| D11 | catalogues 7, "ingredients by product (M-13, M-15, M-28)" | M-15's table is components and M-28's is hours per stage | M-15 Q p15; M-28 Q p29 | "resources by product" |
| D12 | roadmap 2.6, parameter examples | For C4 WE4.7b the range 0 < k ≤ 1/2 is cut off at 0 by the question, not by a neighbour (the neighbour rule alone gives −1 ≤ k ≤ 1/2) | C4 pp9-10; script | Add "(k > 0 is given)" |
| D13 | catalogues 6, F2 | C-7 "choose the vertex": the vertices are named on the figure and the objective line is printed; worth saying the vertices are named | C-7 Q p8 | Optional |
| D14 | coverage, Round 2 | "tested by script on random regions" is right, but the test covers the neighbour rule only. The gradient short cut's stated scope is now tested too (below) | script | Optional note |

## The ten blocker fixes

| Fix | Verdict | How it was attacked |
|---|---|---|
| C1 parameter rule | **Holds** | Neighbour rule against full optimality: 374 048 tests on random regions (1134 of them unbounded, with vertical edges, side vertices and both signs of the objective): 0 mismatches. Gradient short cut: 0 mismatches in 19 760 tests inside its stated scope; 28 097 of 47 952 wrong at side vertices and 4192 of 19 760 at the opposite kind of vertex, so the stated limits are needed. C-10, C4 WE4.7b, Ex4B Q6, MP4 Q7 and M-19(c)(iii) recomputed: all right |
| C2 L-19 | **Holds** | S p38 and R p118 say what the roadmap now says |
| C3 parallel edge | **Holds** | O14 p436 lacks the condition; in O14 Ex14.1B Q4 the edge x = 0 is parallel and worst |
| C4 equality row | **Holds**, list short by two | All 13 exam entries and the H3 and O14 rows confirmed on the page; see D8 |
| C5 S7, M-38 | **Holds** | Q p36, S p61 |
| C6 F7, M-20 | **Holds** | Q p21, S p36 |
| C7 M-25(d) | **Holds in the record**; "only if" too strong | see D7 |
| C8 reading a tableau back | **Holds** | C4 p27: P = 23 − 2y + 3z |
| C9 F2 | **Holds for C-7, L-32, L-48, L-54, L-55; not for M-16** | see B5 |
| C10 minimisation rows | **Holds** | The 16 and the 4 match the question pages |

## Chain rows: givens and asks

- Right as they stand: F1, F7, S3, S7, and the L-32, L-48, L-54, L-55 and C-7 forms of F2.
- Lacking a given or an ask: S8, S6, S2, F4, F2 (M-16) as blockers; S1, S4, S5, F5, F6, F3 as discrepancies.

## Other changed claims confirmed

- Family entry and mark totals recounted by script: all 15 rows match, 117 entries, 1444 marks. Every feature row with a printed count matches its list.
- Textbook style table adds up by row and column (72, 31, 26, 33; 162).
- Wording and percentage tables, with all the own examples.
- Second optima of L-13, L-18, M-13 and M-15 (vertex enumeration). C4 Ex4C Q10 (3.2, 4.8, 4; 19.6), MP4 Q12 (k = 5). M-23's impossible tableau. "Most negative can take more iterations" (157 of 3000 random problems).
- Schemes that accept an objective line: M-10 S p21, M-12 S p24, M-14 S p27, M-18 S p33, M-25 S p43, M-27 S p46, M-29 S p49, M-32 S p52, M-39 S p62. Optimality credited: L-3 S p7, L-13 S p28, L-22 S p47, M-3 S pp7-8. M-14 bare-answer note S p27.
- Printed defects: C-9 S p7; L-28 S p57; L-38 S p74; M-1 S p4; M-16 Q p16; M-23 Q p23.
- Pivot-column treatment: L-36 S p70; M-36 S pp57-58; M-37 S p59; M-38 S p61. M-31 codes, 5 marks of 10 and 7 of 12 (S pp50-51).
- Report claims for L-1 to L-60 and for the M entries, against R pp113-125 and R pp64-66, apart from D9 and D10.
- Column and row ties, book by book: C4 p16; H3 p49; O30 pp908, 910. No level is printed on O30 pp905-920.

## What was checked and what was not

- **Viewed as page images:** `C.pdf` all 22; `Cm.pdf` all 24; `L1.pdf` all 62; `L2.pdf` all 37; `L1m.pdf` pp3-12, 15, 17, 21, 27, 28, 34, 35, 37-39, 45, 47, 48, 52, 53, 56, 57, 70-74, 79, 80, 83, 86, 87, 89, 90, 97, 98, 101, 102, 104-110, 113-125; `L2m.pdf` pp3-8, 21-28, 33-36, 43-66; C4 pp4-13, 15-18, 20-24, 26-29; H3 all 15; O14 pp433-444, 461, 462, 465, 466; O30 all 16.
- **Text layer only:** C4 p19.
- **Not viewed:** the other pages of `L1m.pdf` and `L2m.pdf`; C4 pp1-3, 14, 25; the other O14 pages; the specification and AS pages. So the full list of codes in the legacy2 conventions line was compared with the text layer only (it matches), and the P column in L-43 and L-53 was seen only on the pages listed.
- **Not recounted:** which textbook row has which style, because cases.md and cases-oxford.md carry no style tags. Only the arithmetic of the table was checked.
- **Not checked:** lines the fix did not change, apart from the section 6 chain rows; chains.md, styles.md and any links to them.
