# DD round 2 audit: Oxford (O14, O30)

Fresh-context auditor. All 36 pages of O14 and all 16 of O30 were viewed as page images. Nothing in the folder was edited except this file.

Verdict on this part: **return for correction, two one-line fixes.** Both are in the catalogues or notes, and both are already stated correctly in roadmap.md. Every numerical result in cases-oxford.md is right.

## Blockers

**B1. The parallel-edge rule has lost its condition.**
- Where: catalogues.md §4, row "Optimum by sliding the objective line; a whole edge optimal if parallel"; and books-notes-oxford.md, O14 "Warnings the book gives", bullet 2 ("parallel to a boundary makes every point of that boundary optimal").
- Source: O14 p436 (last summary bullet) does print it without a condition. The notes repeat it as a sound warning and do not list it among the overstatements not to copy.
- Counterexample from the same book: Ex14.1B Q4 maximises x alone. The boundary x = 0, from (0, 0) to (0, 20000), is parallel to the objective line, and x = 0 there is the worst value. The optimum is (8000, 12000).
- C4 p9 states the condition properly (an edge is optimal when both its ends are).
- roadmap.md §2.4 is right ("a boundary edge that is reached last").
- Correction: in catalogues §4 write "a whole edge is optimal if it is parallel to the objective line **and is the last edge reached**". In the Oxford notes add a defect row (for example O14-D5, p436) to "Read first", and reword the bullet to match. Add the code to the list in catalogues §9.

**B2. Catalogues §2.2 says no exam entry has an equality constraint. This is false.**
- Where: row "Equality constraints, shifted origin, diagnosing infeasibility", standing "Not named; no exam entry". The row also cites H3 Ex3.1 Q8 (a fixed total), so it is not limited to Simplex.
- Against it: M-31 has x + y + z = 500, with a scheme mark for writing it (exam-record-legacy2.md, M-31(a)). The folder's own "three variables reduced to two" feature lists 13 entries that rest on a linking equation or a fixed value. In Oxford, O14 WE4(b), Ex14.1B Q6 and Q7 and Assessment Q6 (11 marks) all use an equality to remove a variable, inside DD1 and DD2.
- As written, a builder could rule out a kind of question that is examined.
- Correction: split the row. "Equality used to remove a variable, then graph: inside DD1/DD2; 13 entries, O14 WE4, Ex14.1B Q6, Q7, Assessment Q6, H3 Ex3.1 Q8." "Equality kept or substituted inside a Simplex solution, shifted origin, diagnosing infeasibility: O30 Ex30.1B Q2, Q11, Q12 …; no exam entry." In books-notes-oxford.md, "Outside or at the edge", say "equality constraints in Simplex".

## Discrepancies

1. **roadmap §2.2, percentages table, row 3.** "Mixtures, O14 WE5" is given as a case where the *total* is weighted. In WE5 (p441) the total is the plain sum x + y and only the *part* is weighted: (0.5x + 0.2y)/(x + y) ≥ 0.3. Ex14.1B Q2 (alcohol) and Q4 (average interest) have the same form. The general rule above the table still gives the right inequality. Suggested: a separate row, "variables are amounts, each only partly the thing counted: plain total, weighted part", own example 0.5x + 0.2y ≥ 0.3(x + y), so y ≤ 2x.
2. **roadmap §2.11, "A lower bound on one variable".** The substitution is cited to C4 Ex4C Q10 and marked "(J) working". O30 Ex30.1B Q2 (p918) prints this method: it tells the student to use X = x − 10, Y = y − 3, Z = z − 8. Add the citation. The answer must also be translated back, and the objective gains a constant (here C = X + 3Y − 2Z + 3).
3. **Free choice of pivot column.** O30 p908 says of its example that either variable could be chosen, before its key point gives the most negative entry. The Oxford notes do not record this, and roadmap §2.9 and catalogues §4 cite only C4 for it. Add O30 p908.
4. **roadmap §2.2, table of wordings.** A group ratio is missing: "at least one adult to every two children" gives z ≤ 2(x + y) (O14 Ex14.1B Q6, p443). So is "at least a third of the total" (O14 WE2, p433: y ≤ 2x and x ≤ 2y); the percentage row covers it in substance.
5. **books-notes-oxford.md, O14 Gaps.** It mentions only WE3's unbounded region. The WE5 region (p442) is unbounded too, and so is Ex14.1A Q2c. The WE5 row in cases-oxford.md does not say so.
6. **O14-N2.** The claim that the optimum is at a vertex is also printed in the running text of p436, before the parallel case. Add p436 to the locators.
7. **catalogues §1, O30 level marking "A level chapter".** Nothing on pp905-920 prints a level. The label comes from the specification, so mark it (J).

## Checked and found right

- **cases-oxford.md, all 59 rows** (26 O14, 33 O30). The givens, asks, conditions, page locators and printed marks were compared with the page. Each optimum was recomputed with exact fractions by a new script (vertex enumeration), with the data typed in from the page images. The folder's answers had already been read by then, so this is an independent calculation but not a blind one. Integer optima and their uniqueness claims were confirmed by full search: WE4, Ex14.1B Q1, Q5, Q6, Q7, the Exploration, Assessment Q6 and Q9, Ex30.1B Q5 and Q8.
- **Simplex rows.** Pivots, θ-values, intermediate values and slacks were rerun for the introductory example, WE1-WE3, all of Ex30.1A and Ex30.1B Q1, Q2, Q4-Q8. The column ties (Ex30.1A Q1a, Ex30.1B Q4) were run both ways. The second optimum in Ex30.1A Q1f and the zero ratios in Ex30.1B Q1a and Q1c are real.
- **Preliminary pivots**, worked by hand: WE4 (both routes, and the tie at −1), Ex30.1B Q9b, Q10, Q11a, Q12a (every first pivot leaves a negative value, so two are needed), Q12b (no negative entry to pivot on) and Q12c (no positive entry in the t column).
- **Printed tableaux** of the introductory example and WE1-WE4, entry by entry: no error.
- **Graphs** on pp434-437, 440-442 and 906: lines, intercepts, objective lines, shading, and the nearby integer points on p441 agree with the text.
- **Printed defects** O14-D1 to D4, N1, N2 and O30-D1 to D5 are all on the page as described.
- **Game theory pages** listed in the notes are correct (pp444-461, the p462 bullets, review Q3-Q6, Assessment Q1, Q2, Q4, Q5, Q7).
- **Style counts** in catalogues §5 for the O14 and O30 columns were re-assigned row by row: 26 and 33, with the same split.
- **Other Oxford citations** in roadmap.md, catalogues.md, coverage.md and guide.md were opened on the page. Apart from the items above, they hold.

## Not checked

- The content of the game theory pages (viewed only to confirm that they belong to DF).
- C4 and H3, except C4 p9 for B1. Exam packs were not opened: M-31 and the 13-entry list are quoted from the folder's own records.
- The Ex30.1B Q3 tableau route and the full tableau routes of Q9a and Q11b were not run; their optima were confirmed by vertex enumeration.
- correction-register.md and the other audit reports were not read.
