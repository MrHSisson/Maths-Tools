# DF chain check (round-chains)

Fresh auditor. Nothing in the folder was edited and nothing committed. No other audit report was opened.

**Verdict: accept. 0 blockers, 13 discrepancies (D1 to D4 are worth fixing first).**

## Blockers

None. Every part, order, matrix, given problem, mark total and answer in chains.md agrees with the pages.

## Discrepancies

| No. | Where | What is wrong | Source or working | Suggested correction |
|---:|---|---|---|---|
| D1 | chains.md, chain 18, row (c) | "(p1 + p2 + p3 = 1 at the optimum)" sits in the "what is given" cell. The question does not print it. It is the step the student has to supply | C.pdf p5: only two rows of the final tableau are given. Cm.pdf p23: a common wrong answer was 0 | Take it out of the givens. Put it in the chain's requirements as the reasoning needed |
| D2 | chains.md, chains 18 and 19 (requirements) | Neither says that every matrix entry is positive. The programme has no constant added and no condition on v, so a new matrix with negative entries could have a negative value and the tableau would fail. Catalogues 4.4 and roadmap ("Adding a constant") have the fact; the chains do not | C-5 entries 1 to 8, C-12 entries 1 to 6 | Add "every entry is positive, so no constant is needed (J)" to both |
| D3 | chains.md, To settle 2 | "Reduce to 1 × 1" is offered with no condition. Dominance does not always take a stable game that far; catalogues 4.2 gives a counterexample | Rows (0, 4, 1), (4, 0, 1), (1, 1, 1): stable with value 1. Neither of the first two rows is dominated by a single row. C-13, C-6 and C-17 all do reduce to 1 × 1 (reworked) | "Reduce to 1 × 1 when dominance allows it; otherwise use row minima and column maxima" |
| D4 | chains.md, To settle | Two real differences are missing. (i) Finding both play-safe strategies in a 3 × 3 with a tie: C-18(a) gives 3 marks with the M1 for minima or maxima; C-11(a) gives 4 with a method mark for each. Item 3 covers only the tie. (ii) Equating two gains: C-18(c)(i) wants a statement that the optimum is there because there is no stable solution; C-1(b) gives the mark for equating and solving | Cm.pdf p11 and p19; p3 and p20 | Add both. Suggest showing minima and maxima (C-11), and writing the statement (C-18) |
| D5 | chains.md, To settle 4 | C-14(c) (chain 14) also has a graph mark: two gains plotted, or an equation from any two gains. It is not listed | Cm.pdf p16 | Add chain 14. "Draw all the lines" still meets it |
| D6 | chains.md, chain 13, row (c)(i) | The scheme's A1F rests on there being no stable solution. The question never says so; it follows from (a). The row does not say where it comes from | C.pdf p15; Cm.pdf pp19-20: −1 and 0 | Add "from (a), −1 ≠ 0, so there is no stable solution" |
| D7 | chains.md, chain 11, Legacy variations | "None asks this in one part with no lead-in" hides the nearest parts. L-9(a)(i) and L-13(a)(i) open with the row player's optimal mixed strategy and no lead-in (7 marks each), on a 2 × 3 with nothing to remove | L1.pdf p6, p8 | Name both and say they have no dominated row |
| D8 | chains.md, legacy group for L-22 | It is under "A mixed strategy, the value, then the column player's strategy". L-22 has no row player's strategy ("not required") and does not ask for the value. Its shape is: no stable solution, a dominated row, then the column player's strategy from a given value | L1.pdf p15 | Give it its own heading, or widen this one |
| D9 | chains.md, L-9(b), L-13(b)(ii), L-23(d) | The value is printed as a given in these asks (7/13, −0.5, 18/5) but the lines do not say so | L1.pdf p6, p9, p16 | Add "given the value …" to each |
| D10 | chains.md, L-25(c)(i) | The three middle marks are described only as solving three pairs. The scheme prints a graph first and the three equations as "or"; the report says both routes worked | L1m.pdf p55, p65 | "M1, A1, A1: a graph, or solving the three pairs" |
| D11 | chains.md, L-23(c)(i) | The top-row and all-correct marks are starred "or equivalent". The three constraint rows tie at ratio 0 and this scheme pivots on the second of them (the t row), where C-5 and C-12 pivot on the first. The report also says whole-number working was not penalised | L1m.pdf p51, p64 | Add this to L-23. It is the only printed sign here that another tied pivot is accepted (J) |
| D12 | styles.md, "State or show the value" | "'Show' needs the calculation" is a general marking rule. L-9(a)(ii) says it; L-13(a)(ii) asks for correct expressions and p; L-19(b)(ii) has no such note. The lists also leave out parts where the value is joined to another ask: L-2(b), L-7(b)(i), L-14(a)(ii), L-20(b), L-23(c)(iii), L-27(b) | L1m.pdf p21, p31, p44; pp4, 15, 33, 47, 51, 57 | Tie the sentence to L-9. Add a row "Legacy, joined to another ask" |
| D13 | Small omissions | Chains 4 and 5, Legacy variations: L-1(a) also shows a stable solution and both play-safe strategies (4 marks). Chain 9 says "None", but L-12(b) and (c), L-17(b) and (c) and L-18(a) and (b) are close to its (a) and (b). Chain 15(a)(ii): the report says A2 is also dominated by A3 and A4 once B3 has gone. L-4(c)(ii): the third M is dependent, as noted for L-2 and L-3. L-17(d)(ii): the B1 is CSO. styles.md "Unknown entries": L-6(a)(i) [1] is missing | L1.pdf pp1, 8, 11-12; Cm.pdf p24; L1m.pdf pp9, 42 | Add when next editing |

## What was confirmed

- **Current chains.** All 19 entries appear once. Parts, order and marks match the paper and scheme (129 marks; 95 AS, 34 A level only). Every matrix and linear programme was read entry by entry. Every answer was reworked: row minima and column maxima, dominance, expected gains, best points, values, C-12's final strategy (2.45 against each column), C-14 (sin² θ = 2/7, 32.3°).
- **Mark descriptions.** Each code agrees with its scheme row, including alternatives, follow-through, "may be implied" and condoned items. No added condition was found in a mark cell.
- **Printed slips.** The ones chains.md records are real: C-1(b) typical solution (three slips), C-10's "≤ 0", C-12(a)'s "≥ 1", C-12's part labels. C-3's "−1 or x" fails for x = −5, as stated.
- **Report statements** in the chains match the reports. The "no examiner report" notes (C-11, C-12, C-14, C-18, C-19) are right; C-13 has none either and chain 4 does not say so.
- **Level labels (J)** agree with the specification: DF1 to DF5 are in the AS list, DF6 is not.
- **Legacy.** All 27 entries appear once, with 323 marks. Matrices, asks, marks and answers match. The code-count notes are right: L-16(c)(ii) three codes for 2 marks, L-19(c) more codes than marks, L-23(d) five for 6, L-24(b) nine for 8, L-25(a) one for 2.
- **To settle.** All five items are real differences between current schemes.
- **styles.md.** Every bracketed mark matches chains.md (script). Parts with no row: C-6(c), L-6(a)(i), L-13(b)(i). Only L-6(a)(i) belongs in an existing table.
- **catalogues.md section 6.** The families hold every entry once and their counts and marks are right (19, 129; 27, 323). All 46 lines of 6.2 have the same parts, order and marks as chains.md. The demand counts in 6.3 were recounted and agree, except the last row ("explain in words"), which was read but not recounted. The families group differently from styles.md (C-9 is under dominance in one and play-safe in the other). Both are labelled J and do not conflict.
- **Rules across chains.** None in chains.md. One in styles.md (D12).

## Coverage

- **Viewed as images, every page:** C.pdf (16), Cm.pdf (24), L1.pdf (18), L1m.pdf (65).
- **Read in full:** chains.md, styles.md, catalogues.md section 6. Parts of catalogues sections 2, 4 and 9 were read for comparison only.
- **Specification:** DF clauses were read from the text layer of spec.pdf and AS.pdf, not as images.
- **By script:** part totals, legacy totals, styles marks, catalogue 6.2 part marks.
- **Not checked:** the textbooks, cases.md, books-notes.md, roadmap.md, guide.md, coverage.md, the exam records themselves, and the reader page for these files.
