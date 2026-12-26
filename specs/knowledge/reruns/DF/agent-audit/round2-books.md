# DF audit, round 2: textbooks (round2-books)

Part: C6 (29 pages), H6 (16), O14 (18), O30 (11), against cases.md, books-notes.md and the statements about the books in roadmap.md, catalogues.md, coverage.md and guide.md. Fresh context. Nothing in the folder was edited except this file. Page numbers are printed pages, except C6 (PDF pages).

## Result

**Blockers: 0. Discrepancies: 11.** Every value, strategy and reduction in the 164 rows of cases.md agrees with my own solutions. Every printed defect the folder claims is real.

## Blockers

None found.

## Discrepancies

1. **roadmap 2.6 step 3: condition missing.** "Two opposing strategies (2 × 2): set the two expressions equal and solve" does not say that the game must have no stable solution. O14 14.3A Q1c (p457; rows 5 −3 / 3 2) is a stable 2 × 2: equating gives p = −1/7, but the answer is A2, B2, value 2. My own rows 3 4 / 1 0 give a crossing at p = 1/2 (value 2), but the optimum is p = 1 (value 3), so a crossing inside 0 to 1 is no safeguard. Section 3 has the right order, so nothing built from the whole page is wrong. *Fix:* start step 3 with "if there is no stable solution".

2. **catalogues 3, "Mixed strategy" row: wrong meaning cited.** It gives "pure strategy = always one choice (O14 p452)". O14 p452 (and p445, O30 p921) defines a "pure-strategy *game*": both players play safe every time. books-notes.md has this right. *Fix:* "pure-strategy game = both players always play safe (O14 pp445, 452; O30 p921)".

3. **books-notes H6, "From Section 2 on only player 1's matrix is written": false.** Section 2 itself prints player 2's matrix (Tables 6.4 and 6.6, pp91-92). The change comes from the margin note part-way down p92. *Fix:* "from p92 on".

4. **cases O30 Ex30.2B Q1 (p931): clauses incomplete.** It is labelled DF3, DF6 (A level) and "B asked separately". The question names no method. Column B3 weakly dominates B2 (1 ≤ 2, −2 ≤ −1, −1 = −1), leaving a 3 × 2 that can be solved by graph from B's side. The same answer follows: value −1/5, A (3/5, 2/5, 0), B (3/5, 0, 2/5). It can therefore be done with DF3-DF5 only. *Fix:* add DF4 and DF5 and say so in the row; add it to the "sit loosely" note under the style table in catalogues 1 (S12), beside C6 MP Q10; recount the DF4 and DF5 row totals in catalogues 2.1.

5. **cases O30 Ex30.2B Q4 (p931): DF4 not used.** Rows −4 12 / 4 7 / 12 4 have no dominance between single strategies. "Basic never" comes from the graph. *Fix:* drop DF4, or say that clause labels record what the instruction invites. Other DF4 rows with no dominance to use: O14 14.2B Q1e, 14.3B Q1c, Q1d; O30 30.2A Q3b, Q3d, 30.2B Q2a, Q2b, Q2c. The count of 50 in catalogues 2.1 rests on this reading, which is not stated.

6. **O14 14.3B Q3 (p461): A level content in the unflagged part of the book, not pointed out.** It asks for the three inequalities of a 3 × 3 game in p1, p2, V, which is DF6 work, and the book does not flag it "Full A Level". roadmap section 6 says Oxford puts linear programming in a separate chapter (O30), and catalogues 1 says the same. Both, and books-notes, mention only the opposite case (flagged questions with AS content). The cases row says DF5, DF6 without the "(A level)" tag that its own header promises; O30 Ex30.2B Q3 also lacks it. *Fix:* add the tag to both rows and one sentence to roadmap 6 and catalogues 1.

7. **roadmap 7 against catalogues 2.2: scope of constant-sum games.** roadmap 7 lists "games that are not zero-sum (C6 pp3-4, p6, pp8-9)" as not in the specification. C6 pp3-4 is the conversion of a constant-sum game to a zero-sum one, which catalogues 2.2 calls in scope under DF1 (J), and roadmap 2.1 teaches it. *Fix:* "games that cannot be converted to zero-sum (C6 Ex6A Q4, Q6)".

8. **roadmap 3 and books-notes "Where the books differ": order of the steps not recorded.** The roadmap tests stability first, then dominance. The printed strategies in O14 (pp450, 458) and O30 (p926) put dominance first, and H6 p98 calls it the first step always. The order can matter: in O14 14.2B Q1b (p451) row A1 weakly dominates A3, so reducing first loses A3, which is also play-safe and a saddle point. *Fix:* add a row to the table, and give this as the reason for the roadmap's order.

9. **roadmap 2.9-2.10 and catalogues 4.4: O30's second formulation missing.** O30 Example 2 (pp924-925) replaces p3 by 1 − p1 − p2. There is then no sum row, the column rows have right-hand sides 1 and 2, and p1 + p2 ≤ 1 must be added (O30-D3). books-notes and cases have it; the readable and lookup layers do not. The roadmap statement "Every column row then has ratio 0" holds only for the form with all the probabilities. *Fix:* one line in each place.

10. **H6 p102: a printed omission not listed.** The general programme gives only p1, p2, p3 ≥ 0. It leaves out v ≥ 0, although p101 says it is needed and Example 6.6 writes v > 0. catalogues 4.4 cites "H6 pp.101-102" for "all ≥ 0". The objective there is also a small p, clashing with the probabilities. *Fix:* add a minor defect code and adjust the citation.

11. **Locators and small wording.**
    - books-notes table, dominance row: the O14 definition is on p448, not p447 (p447 has only an example with a tie). roadmap and catalogues say p448.
    - catalogues 4.3, value to the column player: H6 states it on pp95 and 98, not p97.
    - catalogues 7, extra margin for row minima: H6 p92 only, not pp91-92.
    - books-notes table, probability sum: "with a justification" is given to H6 only. C6 pp17-18 also justifies ≤ 1 (a non-zero right-hand side is needed; no slack at the optimum), as does O30 p923. roadmap 2.9 could cite C6 too.
    - O14 p460: the graph lines are labelled v where the text uses V. Not listed; trivial.

## Defects confirmed on the page

C6-D1 to D7; H6-D1 to D5; O14-D1 to D9; O30-D1 to D5. Worked checks: H6 Table 6.33 has value 2/3; H6 Table 6.38, s3 entries should be 17/5; O14 p445 game has value 13/7; O30 p928 printed pair guarantees −5/4; O30 p930, R16 and R17, s2 should be +1/4 (zoomed); the counterexample rows 0 4 1 / 4 0 1 / 1 1 1 has a saddle point and no dominance; O14 14.3B Q4 has three lines through the optimum.

## What was checked

- All 74 pages viewed as images. C6 p14 and O30 p930 were zoomed.
- Every exercise question and worked example solved by me before I read the folder's answers, except the larger linear programmes and the O30 games. Those were solved by my own exact-fraction script (all optimal strategies listed), run on matrices taken from cases.md that I had compared with the pages. O14 14.2B Q2(c) was tested for every whole number from 0 to 30.
- Simplex tableaux in H6 p103 and O30 pp923-930 recomputed row by row.
- All 164 rows of cases.md: matrix, question asked, answer. Row counts by book, style totals and clause totals recounted and agree.
- books-notes.md in full; every statement resting on the books in roadmap.md, catalogues.md sections 1 to 5, 7, 8.2, 9.1, 9.2, 9.4 and 10, coverage.md and guide.md.
- DF clause list and the AS / A level split: checked from the text layer of spec.pdf and AS.pdf, not from the page images.

## What was not checked

- Exam records, exam chains, examiner reports and every C-n and L-n statement (other auditors).
- C6 initial tableaux of WE6.15-6.17: the constraints and quoted answers were checked, not every slack cell again in this sitting.
- Style groupings (J) were counted, not re-judged row by row.
- No other audit report, the correction register or the first-pass folder was opened.
