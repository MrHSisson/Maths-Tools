# Audit round 2: current exam pack and specification

Auditor: round2-current. Fresh context. Nothing in the folder was edited except this file; nothing was committed.

## Blockers

None found.

The fixed rule in roadmap 2.10 (reading a full final tableau) holds. Final tableaux were computed from every tied pivot for C-2(b), C-5, C-10, C-12 and L-23, and checked against the printed L-23 tableau (legacy question pack p16, scheme p51). The rule gave the right P, v and probabilities each time. It also held for 19,542 random games with entries 1 to 8, two or three rows and three columns, with no two lines identical. The only failures found, in a wider random run, were games with two identical rows (two columns then share the same single non-zero row). No exam entry has that.

The other part-tableau rules hold too: C-5(c) gives 5/12, C-12(c) gives 2.45, and "v is the smallest of the column expressions" is needed in general. For the C-10 game the three expressions are 23/5, 23/5 and 31/5, so "any column" would be wrong there.

## Discrepancies

| # | Location | What is wrong | Evidence | Suggested correction |
|---|---|---|---|---|
| 1 | catalogues 4.4, last row (part of a final tableau) | It ends "Not zero" as a general statement. A probability that is not shown can be zero. | C-10 game: optimum 3/5, 2/5, 0. A part tableau showing only p1 and p2 gives p3 = 0 from the sum. | "Do not assume zero: work it out from the sum." |
| 2 | roadmap section 4, mixed-strategy bullet ("a legacy style only"); catalogues section 7, closing paragraph | Too strong. A current scheme gives method credit for an equation without a graph, and in three others the graph mark can be implied. | C-14(c), S p16: first M1 is graph **or** an equation from any two gains. Graph mark marked PI in C-2(a)(ii) S p4, C-8(b) S p9, C-19 S p21. Only C-15(b) S p17 has neither. R p23 calls solving all three equations one of two main approaches to C-8(b), less successful. | "Only L-25's scheme spells out the all-crossings route. In the current pack the graph mark may be implied (C-2, C-8, C-19) or replaced by an equation (C-14); C-15 has no such note and its report warns of losing credit." |
| 3 | roadmap 2.6 step 3; catalogues 2.2 "Graphical method" | "Set the two expressions equal and solve" is given without repeating the condition that the 2 × 2 has no stable solution, or saying that a scheme mark depends on stating it. Sections 2.5 and 3 do put stability first, so this is not a blocker. | C-18(c)(i), S p20: the A1F needs the statement that there is no stable solution, so the gains are equal at the optimum. The C-18 question never says the game is unstable. Entries −3 to 3: 280 stable 2 × 2 games have an interior crossing, and in 140 the crossing does not give the value. | Add "only when there is no stable solution; say so (C-18(c)(i) has a mark for it)". |
| 4 | roadmap 2.4 and catalogues 4.2, lists of entries where ties are accepted | C-6(a) is missing. | S p7 credits a reduction to 1 × 1. The only first removals are X1 (by X3, equal under Y2) and Y2 (by Y3, equal against X2). Both are weak. | Add C-6(a) (alternative route). |
| 5 | roadmap section 4; catalogues 6.3 | The C-11(b) demand is not described: both players avoid their play-safe strategies, find the best outcome for one of them (2 marks). It appears only in the 6.2 chain. | Q p10, S p11. | Add it beside C-9(c) and C-12(d). |
| 6 | roadmap 2.9, sum ≤ 1 | The only reason given for ≤ 1 is the slack variable. The exam's answer to "why is this condition necessary" is different and is not in the roadmap. | C-10(a)(i), S p10: the probabilities cannot total more than 1. R p24: marks lost for not referring to the three probabilities. | Add the C-10(a) answers. |
| 7 | exam-record-current C-3(a), "Where we disagree" | "for x ≥ 1 the min of column maxima is 1, not x" is wrong at x = 1, where both are 1. | Recomputed for x = −4 to 3. | "for x ≥ 2". The conclusion does not change. |
| 8 | exam-record-current printed defects; catalogues 9.3 | Scheme tableaux for C-5 and C-12 head the probability columns with capital P1, P2, P3, beside the objective P. The question grids use small p. The matching L-23 slip is listed for the legacy pack. | S p6, S p12, S p13 against Q p5, Q p11. | Add one row; the current count becomes 7. |
| 9 | catalogues 4.1, bounds on the value | "Not printed as a statement" has no pointer to the exam use. | C-14(a)(ii), S p15: strict interval from the two numbers; weak inequalities condoned. | Cite C-14(a)(ii). |
| 10 | exam-record-current, series and level note | One clue is not recorded: the C-15 report calls part (b) the final question on the paper. | R p24. | Add as a clue only. |

## What was checked

- **Pages viewed as images:** `C.pdf` 16 of 16, `Cm.pdf` 24 of 24, `spec.pdf` 2 of 2, `AS.pdf` 1 of 1. The scheme graphs for C-2, C-8, C-14, C-15 and C-19 and the C-15 matrix were zoomed. For the Simplex rule only: `L1.pdf` pp15-16 and `L1m.pdf` pp50-51.
- **Recomputed with an exact solver:** all 19 entries, including both games in C-2, C-1 for three values of k and C-3 for x = −4 to 3. Row minima, column maxima, dominance (strict or weak), value and all optimal vertices for both players. Every stated answer, value, tie and uniqueness claim in the record agrees, apart from row 7.
- **Tableaux:** C-5(b) and C-12(b), initial and all three pivots, agree with the record; the first pivot agrees with the scheme.
- **Record, row by row:** given data, asks, marks, mark codes, objective codes, implied marks, report quotations, page locators, index, totals (19 entries, 129 marks; 95 and 34).
- **Specification:** DF1 to DF5 in both, DF6 A level only. Correct.
- **Printed defects:** all six listed current ones are real as described, except the x = 1 detail in row 7.
- **Summaries:** every citation of a current entry in roadmap, catalogues, coverage and guide, including clause counts, family counts and marks, chains in 6.2, demand counts in 6.3, and current entries in the error tables. Correct apart from the rows above.
- **Rules attacked:** weak dominance, order of removal, value bounds, ends of the graph, middle crossing, upper boundary for C-15(b), first pivot tie, transposes, positive entries in every linear programme.

## What was not checked

- Statements resting on the textbooks or on legacy entries, except L-23 parts (a) to (c). Legacy counts were not recounted.
- cases.md, books-notes.md and exam-record-legacy.md as documents. The correction register, other audit reports and Git history were not opened.
