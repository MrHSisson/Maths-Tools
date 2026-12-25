# DD Linear programming: legacy exam record, set 1, second half (L-29 to L-60)

Status: built by one agent, not audited.

Sources: `L1.pdf` (legacy questions, set 1, 62 pages) and `L1m.pdf` (their mark schemes and examiner reports, 125 pages). Page numbers are PDF page numbers: `Q p` = `L1.pdf`, `S p` = `L1m.pdf` scheme pages, `R p` = `L1m.pdf` report pages.

**Numbering.** Ids follow the pack's own printed question numbers. 28 questions start on Q p1-31 (printed numbers 1 to 28; they belong to `exam-record-legacy1a.md`). This file holds the 32 questions that start on Q p32-62: L-29 (Q p32) to L-60 (Q p62).

Every entry was solved from the question pages before its scheme pages were opened, by exact-fraction scripts (vertex listing, integer search, Simplex with every tied pivot). Judgements are marked (J). Questions are described, not copied.

**Series, year and level:** none is printed on any question, scheme or report page viewed, and a text search of both files finds none. No entry can be dated from the pack.

**Scheme conventions:** no general marking guidance or key to the codes (M1, m1, A1, B1, E1, ft, CAO, CSO, OE, PI) was seen on the scheme pages viewed. Where an entry says "scheme silent", the page says nothing on that point.

**Reading the awards.** "M1: ..." gives what the scheme puts beside that mark, in other words. "Bare answer" notes are inferences (J) unless the scheme states a rule.

<!--INDEX-->

---

## L-29 (13 marks) Three variables, two constraints: tableau and two iterations

Q p32; S p58-60; R p121. Topic (J): DD3, DD4; A level.

**Given.** Maximise P = 5x + 8y + 7z subject to 3x + 2y + z ≤ 12, 2x + 4y + 5z ≤ 16, x, y, z ≥ 0.

### (a) 3 marks
- **Ask.** Write the initial Simplex tableau.
- **Steps.** Columns P, x, y, z, s, t, value. Rows: (1, −5, −8, −7, 0, 0 | 0); (0, 3, 2, 1, 1, 0 | 12); (0, 2, 4, 5, 0, 1 | 16).
- **Scheme (S p58).** M1 labelled "SCA" (the letters are not expanded), then A2 with one mark lost for each error. The scheme's table circles the 4 that becomes the pivot.
- **Report (R p121).** "most candidates" formed the initial tableau; "a few" left out slack variables and scored no marks.

### (b)(i) 1 mark
- **Ask.** With the first pivot in the y column, explain why it is 4.
- **Answer.** Ratios 12/2 = 6 and 16/4 = 4; 4 is the smaller.
- **Scheme (S p58).** E1: the two divisions and the comparison 4 < 6.
- **Report (R p121).** Explanations were "often poor"; a comparison of the two quotients was expected.

### (b)(ii) 6 marks
- **Ask.** Perform two iterations.
- **Steps.** Iteration 1, pivot 4 (y column, second constraint row): (1, −1, 0, 3, 0, 2 | 32); (0, 2, 0, −3/2, 1, −1/2 | 4); (0, 1/2, 1, 5/4, 0, 1/4 | 4). Iteration 2, only x is negative; ratios 4/2 = 2 and 4/(1/2) = 8, so pivot 2: (1, 0, 0, 9/4, 1/2, 7/4 | 34); (0, 1, 0, −3/4, 1/2, −1/4 | 2); (0, 0, 1, 13/8, −1/4, 3/8 | 3). No ties; no other route once y is first.
- **Scheme (S p59).** M1: 4 used as pivot, perhaps dividing its row by 4. A1: top row. A1: the row the scheme calls the second row (it may be left unscaled, 0 2 4 5 0 1 16). M1: pivot 2 from the x column identified and used. m1: row operations. A1: second tableau correct, rows may be scaled up.
- **Carries forward.** Final tableau to (iii) and (iv).
- **Report (R p121).** The scheme layout for this part shows the preferred layout; those who reduced the pivot to 1 and worked in fractions were "usually more successful".

### (b)(iii) 2 marks
- **Ask.** State P, x, y, z after the second iteration.
- **Answer.** P = 34, x = 2, y = 3, z = 0.
- **Scheme (S p59).** B1ft: P = 34. B1: x, y and z all correct.
- **Report (R p121).** "most candidates" found P; "Several" omitted z = 0.

### (b)(iv) 1 mark
- **Ask.** Has the maximum been reached? Give a reason.
- **Answer.** Yes: no negative entry in the objective row.
- **Scheme (S p60).** E1ft: yes with that reason; "no" if their top row has negatives.
- **Report (R p121).** "many" saw the objective row was non-negative but "sometimes failed" to say the maximum had been reached.

## L-30 (14 marks) Read constraints from an initial tableau, then solve

Q p32-33; S p60-61; R p121. Topic (J): DD3, DD4; A level.

**Given.** Maximise P = 3x + 5y. Initial tableau with columns P, x, y, s, t, u, value: (1, −3, −5, 0, 0, 0 | 0); (0, 1, 2, 1, 0, 0 | 36); (0, 1, 1, 0, 1, 0 | 20); (0, 4, 1, 0, 0, 1 | 39).

### (a) 2 marks
- **Ask.** The three inequalities besides x, y ≥ 0.
- **Answer.** x + 2y ≤ 36, x + y ≤ 20, 4x + y ≤ 39.
- **Scheme (S p60).** M1: one correct, or all with strict signs. A1: all correct.
- **Report (R p121).** "some" had the wrong sign; "others" put slack variables into an equation or inequality.

### (b)(i) 4 marks
- **Ask.** One iteration, pivot from the y column.
- **Steps.** Ratios 36/2 = 18, 20/1 = 20, 39/1 = 39; pivot 2. Result: (1, −1/2, 0, 5/2, 0, 0 | 90); (0, 1/2, 1, 1/2, 0, 0 | 18); (0, 1/2, 0, −1/2, 1, 0 | 2); (0, 7/2, 0, −1/2, 0, 1 | 21).
- **Scheme (S p60).** M1: 2 chosen as pivot (perhaps that row halved). m1: row operations. A1: one row correct. A1: all rows correct; multiples of rows condoned.

### (b)(ii) 1 mark
- **Ask.** Why not yet optimal.
- **Answer.** The x entry in the objective row is negative (−1/2).
- **Scheme (S p60).** E1.
- **Report (R p121).** "most" answered (b) well apart from "a few" numerical slips; "A small number" seemed unprepared for Simplex.

### (c)(i) 4 marks
- **Ask.** One further iteration.
- **Steps.** x column ratios 36, 4, 6; pivot 1/2 (second constraint row). Result: (1, 0, 0, 2, 1, 0 | 92); (0, 0, 1, 1, −1, 0 | 16); (0, 1, 0, −1, 2, 0 | 4); (0, 0, 0, 3, −7, 1 | 7).
- **Scheme (S p61).** M1: new pivot in x column, third row (perhaps doubling it). m1: row operations. M1 (printed as M, not A): one row correct. A1: all rows correct.
- **Report (R p121).** "quite a few" chose the wrong pivot and scored nothing for row operations; stating the pivot value each time is advised.

### (c)(ii) 3 marks
- **Ask.** Interpret the final tableau and give the slack values.
- **Answer.** Optimal: P = 92 at x = 4, y = 16; s = 0, t = 0, u = 7.
- **Scheme (S p61).** E1: optimum reached (or "not", consistent with a wrong tableau of theirs). B1ft: the values P, x, y, s, t, u, follow-through on 3 values. B1: CSO, the final tableau must be correct.
- **Report (R p121, printed there as "part (c)(iii)", which does not exist).** "most candidates" failed to say P had reached its maximum; "others" omitted slack values; "very few" got full marks.

## L-31 (16 marks) Party packs: show the constraints, graph, minimum and maximum income

Q p33-34; S p62-64; R p122. Topic (J): DD1, DD2; AS.

**Given.** x excellent and y luxury packs. Balloons per pack 5 and 10 (1500 available); sweets 32 and 8 (4000 available); at least 50 of each and at least 140 in total. Prices 80p and £1.20. Grid 0 to 200 on both axes.

### (a) 4 marks
- **Ask.** Show the constraints are x + 2y ≤ 300, 4x + y ≤ 500, x ≥ 50, y ≥ 50, x + y ≥ 140.
- **Steps.** 5x + 10y ≤ 1500 divided by 5; 32x + 8y ≤ 4000 divided by 8; the last three straight from the wording.
- **Scheme (S p62).** E1: balloon inequality and its simplification. E1: sweet inequality 32x + 8y ≤ 4000. E1: both "at least 50" inequalities tied to the words. E1: the total of at least 140.
- **Report (R p122).** The last three were "often not clearly and precisely enough explained": restating x ≥ 50 is not an explanation.

### (b)(i) 8 marks
- **Ask.** Graph with feasible region and an objective line, for both minimum and maximum income.
- **Steps.** Draw x = 50, y = 50, x + y = 140, 4x + y = 500, x + 2y = 300. Region vertices (50, 90), (50, 125), (100, 100), (112.5, 50), (90, 50). Objective line 2x + 3y = k, gradient −2/3.
- **Scheme (S p63).** B1: x = 50 and y = 50. B1: x + y = 140. M1: a negative gradient for either sloping constraint. A1: 4x + y = 500. A1: x + 2y = 300. B1: feasible region. M1 A1: objective line (the scheme figure draws it from (0, 40) to (60, 0)).
- **Report (R p122).** Responses were "quite variable"; the scale caused trouble, "particularly dealing with 140"; "About half" drew no objective line and "many" of the rest had a wrong gradient.

### (b)(ii) 2 marks
- **Ask.** Maximum income and the packs.
- **Answer.** £200 with 100 of each.
- **Scheme (S p64).** M1: an extreme point of their region considered. A1: (100, 100) and £200.

### (b)(iii) 2 marks
- **Ask.** Minimum income and the packs.
- **Answer.** £132 with 90 excellent, 50 luxury.
- **Scheme (S p64).** M1: an extreme minimum point of their region. A1: (90, 50) and £132.
- **Report (R p122, (b)(iii)).** "Most" who answered knew to test a vertex but "often did not consider enough" or had no objective line; "A few" did not see integer coordinates were needed. (All vertices are integers except (112.5, 50), which is not optimal for either.)
- **Printed note.** The scheme's figure marks its axes at 40, 100, 140, 200, unlike the question grid (50, 100, 150, 200) (S p63; Q p34).

## L-32 (12 marks) Given feasible region: three optima and the inequalities

Q p35; S p64-65; R p122. Topic (J): DD2 (and DD1 for (b)); AS.

**Given.** A drawn region, hatched on the outside of five lines: vertical x = 20, horizontal y = 10, the line through (0, 100) and (100, 0), the line through (0, 40) rising with gradient 1, and the line through (20, 120) and (80, 0). Vertices (20, 10), (20, 60), (30, 70), (60, 40), (75, 10). No equations are printed.

### (a)(i) 2 marks
- **Ask.** Maximum of 2x + 3y. **Answer.** 270 at (30, 70).
- **Scheme (S p64).** M1: an extreme point. A1: 270.

### (a)(ii) 2 marks
- **Ask.** Maximum of 3x + 2y. **Answer.** 260 at (60, 40).
- **Scheme (S p64).** M1: an extreme point. A1: 260.

### (a)(iii) 2 marks
- **Ask.** Minimum of −2x + y. **Answer.** −140 at (75, 10).
- **Scheme (S p64).** M1: x = 75. A1: −140.
- **Bare answer (J).** Right values with no point stated would normally imply the method; scheme silent.

### (b) 6 marks
- **Ask.** The five inequalities.
- **Answer.** x ≥ 20, y ≥ 10, x + y ≤ 100, 2x + y ≤ 160, y ≤ x + 40.
- **Scheme (S p65).** B1: x ≥ 20 and y ≥ 10 together. B1: x + y ≤ 100. M1: gradient −2; A1: 2x + y ≤ 160. M1: a positive gradient; A1: y ≤ x + 40. Equivalents accepted.
- **Report (R p122).** (a): candidates used extreme points but "many failed" to find the right vertices; "only the best scripts" found (75, 10). (b): a pleasing number scored full marks; 2x + y ≤ 160 was the hardest (the report prints it with a strict sign, "<").

## L-33 (8 marks) Widgets: formulate six constraints

Q p36; S p66; R p122. Topic (J): DD1; AS.

**Given.** x plain, y bland, z ordinary widgets per day. Minutes on machines A, B, C: plain 5, 12, 24; bland 4, 8, 12; ordinary 3, 10, 18. Machine time per day 3, 4 and 9 hours. More plain than bland, more bland than ordinary, at least 40% plain.

- **Ask (8 marks).** Six inequalities besides non-negativity, with simplified integer coefficients.
- **Steps.** A: 5x + 4y + 3z ≤ 180. B: 12x + 8y + 10z ≤ 240, so 6x + 4y + 5z ≤ 120. C: 24x + 12y + 18z ≤ 540, so 4x + 2y + 3z ≤ 90. x > y. y > z. x ≥ 0.4(x + y + z), so 3x ≥ 2y + 2z.
- **Scheme (S p66).** B1 each for the A, B, C limits (equivalents accepted), x > y and y > z (five marks). M1: plain set against 40% of their total (the note reads "≥ 40% (their total)", the sign printing as a raised 3). A1: the 40% inequality with x + y + z. A1: 3x ≥ 2y + 2z.
- **Printed defects (S p66).** The three time limits are printed with "<" where availability allows equality (≤); the first two use the letter j for y; the unsimplified 40% line uses ">" but the final line uses ≥. I disagree with the strict signs on the time limits.
- **Alternative (J).** With whole numbers, x > y may be written x ≥ y + 1, and y ≥ z + 1; the scheme shows only the strict forms.
- **Report (R p122).** "The majority" found the five straightforward inequalities; the percentage one was challenging (percentages, using x + y + z as the total, then the algebra).

## L-34 (13 marks) Three variables: tableau, two iterations, optimality

Q p36; S p66-67; R p122. Topic (J): DD3, DD4; A level.

**Given.** Maximise P = 3x + 2y + 4z subject to x + 4y + 2z ≤ 8, 2x + 7y + 3z ≤ 21, x, y, z ≥ 0.

### (a) 3 marks
- **Ask.** Initial tableau.
- **Steps.** (1, −3, −2, −4, 0, 0 | 0); (0, 1, 4, 2, 1, 0 | 8); (0, 2, 7, 3, 0, 1 | 21).
- **Scheme (S p66).** M1: slack variables introduced. A2: one mark lost per error. Scheme names the slacks r, s.

### (b) 3 marks
- **Ask.** One iteration, pivot from the z column.
- **Steps.** Ratios 8/2 = 4, 21/3 = 7; pivot 2. Result: (1, −1, 6, 0, 2, 0 | 16); (0, 1/2, 2, 1, 1/2, 0 | 4); (0, 1/2, 1, 0, −3/2, 1 | 9).
- **Scheme (S p67).** M1: correct z-column pivot, perhaps row halved. M1: row operations. A1: correct.

### (c)(i) 5 marks
- **Ask.** One further iteration.
- **Steps.** Only x is negative; ratios 8 and 18; pivot 1/2 (first constraint row). Result: (1, 0, 10, 2, 3, 0 | 24); (0, 1, 4, 2, 1, 0 | 8); (0, 0, −1, −1, −2, 1 | 5).
- **Scheme (S p67).** M1: x column used. A1: correct pivot. M1: row operations. A1: top row. A1: third row.

### (c)(ii) 2 marks
- **Ask.** Optimal or not, with reason.
- **Answer.** Optimal (no negative in the objective row). P = 24, x = 8, y = z = 0, slacks 0 and 5; not asked.
- **Scheme (S p67).** B1ft: yes, optimal. E1: no negatives in the top row.
- **Report (R p122).** "Practically everyone" seemed familiar with Simplex and "most" scored high marks; "A few weaker candidates" did not know how to pick a pivot in a given column; stating the pivot value is advised.

## L-35 (16 marks) Palms and conifers: formulate, graph, two profit structures

Q p37-38; S p68-69; R p122. Topic (J): DD1, DD2; AS.

**Given.** x palms, y conifers. 10 to 80 palms, 5 to 40 conifers, at most 100 trees. Water 20 and 60 litres a day, 3000 available. Profit £2 and £1. Printed grid with x 0 to 100 and y 0 to 50, turned sideways on the page (Q p37), on the page before the question text.

### (a) 5 marks
- **Ask.** Formulate.
- **Answer.** Maximise P = 2x + y subject to 10 ≤ x ≤ 80, 5 ≤ y ≤ 40, x + y ≤ 100, x + 3y ≤ 150.
- **Scheme (S p68).** B1: the x bounds (one lost for strict signs or other letters). B1: the y bounds. B1: x + y ≤ 100 with 20x + 60y ≤ 3000 (equivalents accepted). B1: maximise 2x + y, may appear in (b) or (c).
- **Printed defect (S p68).** Four B1 awards are listed but the part total is 5.
- **Report (R p122).** This part was well answered.

### (b) 7 marks
- **Ask.** Diagram with feasible region and the direction of the objective line.
- **Steps.** x = 10, x = 80, y = 5, y = 40, x + y = 100, x + 3y = 150. Region vertices (10, 5), (10, 40), (30, 40), (75, 25), (80, 20), (80, 5). Objective line 2x + y = k.
- **Scheme (S p68).** B1: the four lines parallel to the axes. M1 A1: the line of negative gradient through (0, 50). M1 A1: the line of negative gradient through (100, 0). B1: feasible region, within 1 square. B1: objective line.
- **Printed note.** The scheme's small figure is drawn roughly (the marked point near (80, 20) sits below 20).
- **Report (R p122).** The two sloping lines were "too difficult for many"; do not rely on axis intercepts, since the scale may not allow it; "Many" drew no objective line.

### (c) 2 marks
- **Ask.** Maximum profit.
- **Answer.** £180 at (80, 20).
- **Scheme (S p69).** M1: an extreme point of their region. A1: £180.
- **Report (R p122, (c) and (d)).** Extreme points were still considered but "many failed" to find the right vertices.

### (d) 2 marks
- **Ask.** New profits £1 per palm and £4 per conifer: maximum and numbers.
- **Answer.** £190 with 30 palms, 40 conifers.
- **Scheme (S p69).** M1: P = x + 4y, maximum at (30, 40). A1: £190 using (30, 40), within a square.

## L-36 (14 marks) Initial tableau given: constraints and two iterations

Q p38-39; S p69-71; R p122. Topic (J): DD3, DD4; A level.

**Given.** Maximise P = 4x + 9y. Tableau columns P, x, y, r, s, t, value: (1, −4, −9, 0, 0, 0 | 0); (0, 3, 7, 1, 0, 0 | 33); (0, 1, 2, 0, 1, 0 | 10); (0, 2, 7, 0, 0, 1 | 26).

### (a) 2 marks
- **Ask.** The three inequalities.
- **Answer.** 3x + 7y ≤ 33, x + 2y ≤ 10, 2x + 7y ≤ 26.
- **Scheme (S p69).** M1: one correct, or all with "<". A1: all correct.

### (b)(i) 2 marks
- **Ask.** With the first pivot in the x column, explain why it is 1.
- **Scheme (S p69).** E1: compare 33/3, 10/1, 26/2. E1: smallest positive value gives pivot 1.

### (b)(ii) 7 marks
- **Ask.** Two iterations.
- **Steps.** Pivot 1 (second constraint row): (1, 0, −1, 0, 4, 0 | 40); (0, 0, 1, 1, −3, 0 | 3); (0, 1, 2, 0, 1, 0 | 10); (0, 0, 3, 0, −2, 1 | 6). y ratios 3, 5, 2; pivot 3: (1, 0, 0, 0, 10/3, 1/3 | 42); (0, 0, 0, 1, −7/3, −1/3 | 1); (0, 1, 0, 0, 7/3, −2/3 | 6); (0, 0, 1, 0, −2/3, 1/3 | 2).
- **Scheme (S p70).** M1: row operations. A1: one row other than the pivot row. A1: all correct. M1: next pivot, the 3 in the y column. m1: row operations. A1: one row other than the pivot row. A1: all correct, multiples of rows condoned. At most 6 if a y pivot was used first.

### (b)(iii) 3 marks
- **Ask.** How optimality is known; final P, x, y.
- **Answer.** No negative in the objective row; P = 42, x = 6, y = 2 (r = 1, s = t = 0, not asked).
- **Scheme (S p71).** E1: no negative in the top row. B1ft: P = 42 (follow-through only if the three method marks were scored and an optimum reached). B1ft: x = 6, y = 2.
- **Report (R p122, whole question).** "A small number" seemed unprepared for Simplex; "most" scored high marks apart from "a few" numerical slips; stating the pivot value at each stage is advised.

## L-37 (16 marks) Pizzas: formulate, graph, two profit structures, count of optima

Q p39-41; S p71-73; R p123. Topic (J): DD1, DD2; AS.

**Given.** x large, y medium. At least 40 of each; at least 120 and at most 400 in total; 4 and 2 minutes each, four workers for five hours a day; profit £3 and £1. Grid x 0 to 450, y 0 to 650, turned sideways, unequal scales.

### (a) 1 mark
- **Ask.** Show 2x + y ≤ 600.
- **Steps.** 4x + 2y ≤ 4 × 5 × 60 = 1200.
- **Scheme (S p71).** B1: 4x + 2y ≤ 5 × 4 × 60; "=" condoned.

### (b) 3 marks
- **Answer.** Maximise P = 3x + y; x ≥ 40, y ≥ 40, 120 ≤ x + y ≤ 400, 2x + y ≤ 600.
- **Scheme (S p71).** B1: both lower bounds. B1: both total bounds. B1: P = 3x + y.

### (c) 5 marks
- **Steps.** Region vertices (40, 80), (40, 360), (200, 200), (280, 40), (80, 40).
- **Scheme (S p72).** B1: x ≥ 40, y ≥ 40. B1: 120 ≤ x + y ≤ 400. B1: the time line. B1: correct region. B1: correct objective line.
- **Printed defects (S p72).** The time constraint is printed "2x + y ≤ 60" for 600. The scheme's figure shows no line x + y = 120, and its x + y = 400 line meets the y axis above 400. A correct region must be cut by x + y ≥ 120.

### (d) question says 2 marks; scheme awards 3
- **Ask.** Maximum daily profit.
- **Answer.** £880 at (280, 40).
- **Scheme (S p72).** M1: extreme points. A1: x = 280, y = 40. B1: £880. Special case: (280, 20) scores 1 of 3.
- **Printed defect.** The question shows (2) for (d) and (3) for (e)(i) (Q p40); the scheme gives 3 and 2 (S p72-73). Both total 16.

### (e)(i) question says 3 marks; scheme awards 2
- **Ask.** New maximum when each pizza earns £2.
- **Answer.** £800, attained all along x + y = 400 from (40, 360) to (200, 200).
- **Scheme (S p73).** M1: maximum along (200, 200) to (40, 360). A1: £800.

### (e)(ii) 2 marks
- **Ask.** How many different combinations give the new maximum.
- **Answer.** 161 (x = 40 to 200, whole numbers).
- **Scheme (S p73).** B1 beside the heading "number of combinations". B1: 161, shown as 200 − 40 + 1.
- **Report (R p123).** "All candidates" scored something; (a), (b) well answered; "Many" could not handle the different axis scales and "a large number" had no correct objective line; "very few" got (e) right; the popular wrong answer to (e)(ii) was 160.

## L-38 (13 marks) Chocolate boxes: show one constraint, formulate, graph

Q p41-42; S p73-74; R p123. Topic (J): DD1, DD2; AS.

**Given.** x executive, y luxury boxes each hour. At least 15 of each and 35 in total; dark 20 and 10 per box, milky 12 and 18; 600 of each available; profit £1.50 and £1.

### (a) 1 mark
- **Ask.** Show 2x + 3y ≤ 100. **Steps.** 12x + 18y ≤ 600, divide by 6.
- **Scheme (S p73).** B1.

### (b) 4 marks
- **Answer.** Maximise P = 1.5x + y; x ≥ 15, y ≥ 15, x + y ≥ 35, 2x + y ≤ 60, 2x + 3y ≤ 100.
- **Scheme (S p73).** B1: the two lower bounds. B1: x + y ≥ 35. B1: 20x + 10y ≤ 600 or equivalent. B1: 1.5x + y.

### (c) 6 marks
- **Steps.** Region vertices (15, 20), (15, 23⅓), (20, 20), (22.5, 15), (20, 15).
- **Scheme (S p74).** B1: x = 15 and y = 15. B1 each for the other three lines. B1: feasible region. B1: objective line. (The raised 3 in "x ³ 15" on S p74 is a printing fault for ≥.)

### (d) 2 marks
- **Ask.** Maximum hourly profit.
- **Answer.** £50 at (20, 20).
- **Scheme (S p74).** M1: one of their extreme points considered. A1: P = 50; the point is not asked for.
- **Report (R p123).** "Only the best" argued (a) convincingly; (b) and (c) well answered; "a significant number" drew no objective line.

## L-39 (12 marks) Initial tableau given: constraints, two iterations, slack values

Q p43; S p74-76; R p123. Topic (J): DD3, DD4; A level.

**Given.** Maximise P = 3x + 2y. Tableau columns p, x, y, r, s, t, value: (1, −3, −2, 0, 0, 0 | 0); (0, 4, 5, 1, 0, 0 | 36); (0, 2, 1, 0, 1, 0 | 12); (0, 5, 2, 0, 0, 1 | 35).

### (a) 2 marks
- **Answer.** 4x + 5y ≤ 36, 2x + y ≤ 12, 5x + 2y ≤ 35.
- **Scheme (S p74).** M1: labelled "SCA at LHS and RHS" (not expanded). A1: all correct with correct inequality signs. (Each ≤ prints as "£".)

### (b)(i) 7 marks
- **Ask.** Two iterations, first pivot from x, and a comment on optimality.
- **Steps.** x ratios 9, 6, 7; pivot 2 (second constraint row): (1, 0, −1/2, 0, 3/2, 0 | 18); (0, 0, 3, 1, −2, 0 | 12); (0, 1, 1/2, 0, 1/2, 0 | 6); (0, 0, −1/2, 0, −5/2, 1 | 5). y ratios 4, 12; pivot 3: (1, 0, 0, **1/6**, 7/6, 0 | 20); (0, 0, 1, 1/3, −2/3, 0 | 4); (0, 1, 0, −1/6, 5/6, 0 | 4); (0, 0, 0, 1/6, −17/6, 1 | 7).
- **Scheme (S p75-76).** M1: pivot identified, perhaps row halved. m1: row operations. A1: first tableau. M1: next pivot, the 3 in y. m1: row operations. A1: second tableau. B1: optimal as no negatives in the top row.
- **Printed defect, checked at zoom (S p76).** The scheme's final top row prints −1/6 under r. The correct entry is +1/6; as printed it contradicts the scheme's own "no negative numbers in top row".

### (b)(ii) 2 marks
- **Answer.** P = 20, x = 4, y = 4.
- **Scheme (S p76).** B1ft: P = 20. B1ft: follow-through only if no negatives in their top row (x = 4, y = 4 are printed under (iii)).

### (b)(iii) 1 mark
- **Answer.** r = 0, s = 0, t = 7.
- **Scheme (S p76).** B1ft.
- **Report (R p123).** (a): inequalities were "often" given as equations with slacks; "Quite a few" used <, > or ≥. (b): well understood apart from "a few" slips; those using fractions and row operations did best; this tableau form is said to be likely in future; values in (ii) and (iii) got full credit provided no negatives remained in the top row.

## L-40 (14 marks) Sunbeds: justify constraints, graph, redundant constraint, points objective

Q p43-44; S p77-79; R p123. Topic (J): DD1, DD2; AS.

**Given.** x wooden, y plastic. At least 30 wooden and 60 plastic, at most 200; costs £40 and £12 with £3600; areas 2 and 3 m², at least 300 m²; at least 50% more plastic than wooden.

### (a) 4 marks
- **Ask.** Give a reason for each of x ≥ 30, y ≥ 60, x + y ≤ 200, 2x + 3y ≥ 300, 10x + 3y ≤ 900, 2y ≥ 3x.
- **Scheme (S p77).** B1: the two minimums and the total together. B1: area. B1: 40x + 12y ≤ 3600 reduced to 10x + 3y ≤ 900. B1: y at least 150% of x, marked "(strict)".

### (b) 6 marks
- **Steps.** Region vertices (30, 80), (30, 170), (300/7, 1100/7), (1800/29, 2700/29), (600/13, 900/13).
- **Scheme (S p78).** B1: x = 30, y = 60. B1 for each of the four other lines. B1: region.

### (c) 1 mark
- **Answer.** y ≥ 60 (the region already lies above it).
- **Scheme (S p78).** B1.

### (d) 3 marks
- **Ask.** Points 4 per wooden, 5 per plastic: maximum and numbers.
- **Answer.** 970 with 30 wooden, 170 plastic.
- **Scheme (S p79).** M1: extreme point(s) considered. A1: x = 30, y = 170. B1: 970.
- **Report (R p123).** "only the best" argued (a) convincingly; (b) reasonably well; "Many" failed to draw the ratio line (the report prints it as y = 2/3x; the line is y = 3x/2, a printed defect) and this caused errors in (c); "Many" had no correct objective line; (d) was usually well answered by those who persevered.
