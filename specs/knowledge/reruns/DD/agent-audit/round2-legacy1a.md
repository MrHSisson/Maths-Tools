# DD round 2 audit: legacy set 1, first half (L-1 to L-28)

Auditor: round2-legacy1a, fresh context. Nothing in the folder was edited except this file. Nothing committed.

**Verdict: 1 blocker (one sentence in roadmap.md), 15 discrepancies.** The record file has no blocker: every answer, tableau and mark split in it was recomputed or compared with its page and holds. The two rewritten rules (percentages; inequalities from a tableau) are mathematically right. Their example lists have gaps and one misfiled case.

## Blockers

**B1. roadmap.md §4, "Explaining a pivot", last sentence.** It says L-19 asks why no pivot comes from the z column, and gives the answer "both z entries are negative".
- The scheme (S p38) gives the mark for: both results are negative **when each value is divided by the z-column entry**.
- The report (R p118) says it was insufficient to say that the z-column values were all negative.
- So the roadmap prints as the answer the wording the examiner refused. An answer key built from this line would be wrong. The record (L-19 (b)(i)) has it right.
- Correction: "L-19 asks why no pivot comes from the z column: dividing each value by its z entry gives a negative ratio both times. Saying only that the z entries are negative was not enough (R p118)." Add the error to roadmap §5 (Pivot) and catalogues §8.

## Discrepancies

### Percentage rule (roadmap §2.2, catalogues §4)

- **D1. Mixtures are in the wrong row.** O14 WE5 (p441) is listed under "variables count packs or products, so the total is weighted". There x and y are litres, and the book uses total production x + y, a plain sum. It is the **part** that is weighted: (0.5x + 0.2y)/(x + y) ≥ 0.3. The general sentence above the table gives the right result; the row label does not. Give mixtures their own row: plain total, weighted part (also O14 Ex14.1B Q2, from cases-oxford.md).
- **D2. A case is missing: a percentage of one other variable.** M-1 (Q p1) has estates fewer than 60% of the hatchbacks: z < 0.6x, so 5z < 3x. None of the four rows fits it, and the row "only some of the variables are in the total" does not cite M-1.
- **D3. "Seen" lists are incomplete.** Every variable counts one item: add L-8 (40% medium) and L-17 (60% slow), three kinds, and M-35 (at least 50%), two kinds. Percentage of a fixed quantity: add M-19 (10% and 50% of 1000 cases, with the third amount written as the remainder).

### Wording table (roadmap §2.2)

- **D4. Entries missing from "Seen".**
  - "at least twice as many": L-21 (type C against type B components).
  - "at least as many": L-20 (y ≥ x).
  - "no more than three times": L-28 (y ≤ 3x), so it is not textbook only.
  - "more of x than of y" (strict): L-2, L-15, L-26. Treatment differs: L-2's scheme condones ≥ on the method mark (S p3); L-26's says the inequalities must be as printed, x < y (S p52), and condones a solid boundary line (S p53).

### Reading back from a tableau, and slacks (roadmap §2.8, catalogues §6)

The reverse rule was checked against all nine listed entries on their question pages: L-13, L-22, L-25, L-30, L-36, L-39, L-56, M-17, M-26. It holds for each. No other question asks for this.

- **D5. The count of "which or how many original inequalities have slack" is wrong: 6, not 4.** M-11(e) (Q p10) and M-23(c) (Q p24) both ask how many still have slack. Add them to the feature row and to roadmap §2.8. M-11(a) also asks for the name of the slack variables, as L-16(a) does.
- **D6. "State the slack values" lists L-30, L-39, M-26 and M-28 only.** The question also asks for them in L-3(c)(ii), L-5(c)(ii), L-13(c)(ii), L-25(c)(ii), L-27(d), L-43(b) and M-11(e). This is a common ending. As written, the list makes it look rare, so the chain writer should not work from it.
- **D7. L-56 is counted under "Full tableau printed (22)".** The question says part of the initial tableau is given: there is no P column and no objective row (Q p59). Full count 21; move L-56 to the "part of one" list. The objective half of the reverse rule cannot be applied to it.

### Families and features (catalogues §6)

- **D8. S4 (unknown k): L-9 does not fit the printed chain.** L-9 never asks for a range of k. It gives k = 1 (explain why the maximum is reached), then k = 3 (iterate and interpret). Only C-15 is named as an exception. Suggested addition: "L-9 has no range: two given values of k".
- **D9. L-19 is tagged "Changed or added condition (13)".** L-19(c) keeps the same inequalities and changes the **objective** (Q p21). It belongs under "Second objective": 17 becomes 18, and 13 becomes 12. The "17 entries" in roadmap §2.6 changes too.

### Errors table (catalogues §8, roadmap §2.3 and §5)

- **D10. Report errors not credited to their entries.**
  - Line drawn wrongly: L-20 (2x + y = 300 and y = x) and L-21 (y = x drawn to the far corner), R p119. Roadmap §2.3 omits both as well.
  - Region not labelled or not clear: L-6 (R p113), L-17 (R p117), L-21 (R p119), L-28 (R p121).
  - Substitution that reduces three variables to two: L-8 (R p114), L-17 (R p117), L-21 (R p119).
  - Ratio inequality the wrong way round: L-21 (R p119); the table has L-48 only.
  - Pivot not explained: L-19 (R p118).
  - Not in the folder: the **ratio** given as the pivot (5 instead of 2), L-22 (R p119).
- **D11. L-22 is listed under "Optimum not declared".** R p119 only says that the statement was part of the interpretation. It does not say students left it out. The record's L-22 (c)(ii) report line has the same overstatement.

### Record file (exam-record-legacy1a.md)

- **D12. L-8 scheme pages.** Index and entry say S p15-18. The L-8 scheme ends on p17; p18 is all L-9.
- **D13. L-24 report line leaves out the errors the catalogue cites it for.** R p120 says the weakest confused A, B, C with x, y, z and others confused rows with columns. Add both. Also omitted: L-17(b)(i), most did not earn the method mark (R p117); L-10(b)(i), a minority did not show where the last two inequalities came from (R p115).
- **D14. L-26(a).** The scheme prints "minimise C =" in brackets (S p52), so the record's "B1: minimise 1.5x + 3y" suggests a requirement the scheme does not show.
- **D15. L-28(c), printed defect not recorded.** In the scheme graph (S p57, zoomed) the line y = 3x reaches y = 20 at about x = 7 and meets x = 2 at about 5.7. The true values are 6⅔ and 6. The recorded vertices are right.

## What held up

- All 28 entries: part marks, part order and totals agree with question and scheme pages. Sum 366; AS 16 entries and 202 marks, A level 12 and 164.
- Every region vertex, objective value and optimum: recomputed by exact vertex enumeration. L-26's two integer optima and L-21's four combinations: confirmed by integer search.
- Every tableau of L-3, 5, 7, 9, 11, 13, 16, 18, 19, 22, 25 and 27: recomputed by exact pivots.
- Second optima: L-13 (0, 0, 3/2) and L-18 (0, 0, 17) are real. No other bounded Simplex entry in this part has one.
- Every printed defect recorded for L-1 to L-28 was seen on its page and is real.
- The rule for a second optimum, the unbounded test and the sign conditions on k hold for every Simplex entry here.
- The four worked percentage inequalities in roadmap §2.2 were re-derived and are correct.

## Checked and not checked

- **Viewed as images:** `L1.pdf` pp1-32; `L1m.pdf` pp1-58 and 113-121 (p57 graph zoomed). To test the rewritten rules: `L1.pdf` pp38, 43, 47, 59; `L2.pdf` pp9, 10, 16, 17, 23-28; `O14.pdf` PDF p11 (printed p441).
- **Text layer only:** `L1.pdf` pp36, 51, 62 and `L2.pdf` pp1, 20, 35 (percentage wording); a search of all the packs for percentages, slacks and requests for inequalities. A question printed only as a picture would be missed by that search.
- **Read in the folder:** roadmap.md, catalogues.md, guide.md, coverage.md and exam-record-legacy1a.md in full; the other records only where a rule pointed to them.
- **Not checked:** statements resting only on L-29 to L-60, the M or C entries, or the books, beyond the points above. The C4 percentage examples (WE4.5, WE4.6) were compared with cases.md only, because their numbers are missing from the text layer. The clause counts in catalogues §2.1 were not recounted. The correction register, earlier audit reports and Git history were not opened.
