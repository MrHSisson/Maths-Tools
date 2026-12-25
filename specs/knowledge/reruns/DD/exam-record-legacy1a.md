# DD Linear programming: legacy exam record, set 1, first half

Status: built by one agent, not audited.

Sources: `L1.pdf` (legacy questions, set 1) and `L1m.pdf` (their mark schemes and examiner reports). This file covers every question that starts on `L1.pdf` pages 1-31; the second half is `exam-record-legacy1b.md`. Page numbers are PDF page numbers: `Q p` = `L1.pdf`, `S p` = `L1m.pdf` scheme, `R p` = `L1m.pdf` report. Entry L-n is question n of the pack.

Every entry was solved from the question pages before any scheme page was opened, by an exact-fraction script (vertex enumeration, integer search, Simplex pivots). Judgements are marked (J). Questions are described, not copied. Objective rows are written as in the tableau (negative entry = can still be increased). ∗ marks a pivot where shown.

**Series, year and level:** none is printed on any page of the pack read for this file (J: the pack gives no way to date an entry).

**Scheme conventions:** the pages read carry mark codes (M1, A1, B1, B1ft, E1, B2,1,0, OE, CAO, PI) with no general marking guidance. "Scheme silent" means the page says nothing on that point.

---

## L-1 (10 marks) Draw a region from five inequalities and maximise two objectives

Q p1-2; S p2-3; R p113. Topic DD2 (J).

**Given.** x + y ≤ 60, 2x + y ≤ 80, y ≥ 20, x ≥ 15, y ≥ x. Blank grid, x and y from 0 to 60. No integer condition.

### (a) 5 marks
- **Ask.** Draw the constraints and indicate the feasible region.
- **Steps.** x = 15; y = 20; x + y = 60 through (0, 60), (60, 0); 2x + y = 80 through (10, 60), (40, 0); y = x through (0, 0), (60, 60). Region is a pentagon: (15, 20), (20, 20), (80/3, 80/3), (20, 40), (15, 45).
- **Scheme (S p2).** Lines ruled, within ½ small square both ways. B1: x = 15 and y = 20. B1: x + y = 60 (checked at (10, 50), (40, 20)). B1: 2x + y = 80 (at (15, 50), (30, 20)). B1: y = x (at (10, 10), (30, 30)). B1: region (a pentagon) labelled, only if the first four were earned.
- **Report (R p113).** Very well answered, a significant improvement on earlier papers; "A few students" used very faint, spaced shading that made the small triangle below y = 20 look included.

### (b)(i) 2 marks: maximise P = x + 4y
- **Steps.** Vertex values 95, 195, 100, 180, 400/3 (order (15, 20), (15, 45), (20, 20), (20, 40), (80/3, 80/3)). Maximum 195 at x = 15, y = 45.
- **Scheme (S p3).** B1: (15, 45). B1: P = 195.

### (b)(ii) 3 marks: maximise P = 4x + y
- **Steps.** Vertex values 80, 105, 100, 120, 400/3. Maximum 400/3 at x = y = 80/3 (2x + y = 80 meets y = x), not integers.
- **Scheme (S p3).** B1: sight of a point with both coordinates in 26-27. M1: P in 130-135. A1: P = 400/3, OE.
- **Note (J).** A graph reading is enough for two of the marks; the exact fraction is needed for the last.
- **Report (R p113).** In (b) marks were lost by not stating x and y, and in (ii) by assuming integers although none were required; students were reluctant to use fractions.

## L-2 (8 marks) Balloon packs: six inequalities in three variables

Q p2; S p3-4; R p113. Topic DD1 (J).

**Given.** Gold, silver, bronze packs (x, y, z per hour) holding balloon types A, B, C: gold 2, 3, 6; silver 3, 4, 2; bronze 5, 3, 2. At most 400 of each type per hour; at least 1000 balloons; more A than B; C no more than 40% of the total.

- **Ask.** Six inequalities besides x, y, z ≥ 0, simplified.
- **Steps.** A: 2x + 3y + 5z ≤ 400. B: 3x + 4y + 3z ≤ 400. C: 6x + 2y + 2z ≤ 400, so 3x + y + z ≤ 200. Total (11, 9, 10 per pack): 11x + 9y + 10z ≥ 1000. A > B: x + y < 2z. C share: 6x + 2y + 2z ≤ 0.4(11x + 9y + 10z), so 16x ≤ 16y + 20z, so 4x ≤ 4y + 5z.
- **Check (script).** The system has integer solutions, for example (52, 11, 33) (J: not asked).
- **Scheme (S p3-4).** B1: both the A and B inequalities. B1: 3x + y + z ≤ 200. B1: 11x + 9y + 10z ≥ 1000. M1: their A total > their B total (≥ condoned). A1 CAO: 2z > x + y, OE. M1: C total ≤ 4/10 of the pack total (< condoned; other forms of 4/10 allowed). A1: the collected form. A1 CAO: 4x ≤ 4y + 5z.
- **Printed defect (S p4, viewed at zoom).** The collected form is printed as 16x + 16y + 20z ≤ 0; it should be 16x − 16y − 20z ≤ 0.
- **Report (R p113).** Poorly answered although three-variable questions had been set before: simple inaccuracies, not simplifying, careless use of inequality signs, wrong variables.

## L-3 (13 marks) Simplex, two iterations, three variables

Q p2-3; S p4-7; R p113. Topic DD3, DD4 (J).

**Given.** Maximise P = x − 2y + 3z subject to x + y + z ≤ 16, x − 2y + 2z ≤ 17, 2x − y + 2z ≤ 19, all variables ≥ 0.
- **Printed defect (Q p2, zoom).** In the second constraint the "2" and the "y" are printed on top of each other; S p4 confirms −2y.

### (a) 2 marks: initial tableau
Columns P, x, y, z, three slacks (scheme names r, s, t), value:

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | −1 | 2 | −3 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 0 | 0 | 16 |
| 0 | 1 | −2 | 2∗ | 0 | 1 | 0 | 17 |
| 0 | 2 | −1 | 2 | 0 | 0 | 1 | 19 |

- **Scheme (S p4).** B2,1,0: 2 all correct, 1 for three rows correct.
- **Report (R p113).** "A number of students" scored nothing because they only turned the inequalities into equations.

### (b)(i) 2 marks: identify and justify the z pivot
- **Steps.** Ratios 16/1, 17/2, 19/2; smallest 17/2, so the 2 in the second constraint row.
- **Scheme (S p5).** M1: the three ratios. A1: minimum, third row of the tableau (R3, counting the objective row) as pivot.
- **Report (R p113).** "many students" did not give a fully correct answer despite earlier reports on the same requirement.

### (b)(ii) 3 marks: one iteration

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | 1/2 | −1 | 0 | 0 | 3/2 | 0 | 51/2 |
| 0 | 1/2 | 2 | 0 | 1 | −1/2 | 0 | 15/2 |
| 0 | 1/2 | −1 | 1 | 0 | 1/2 | 0 | 17/2 |
| 0 | 1 | 1∗ | 0 | 0 | −1 | 1 | 2 |

- **Scheme (S p5-6).** M1: row operations. A1: one row other than the pivot row correct. A1: all correct. An alternative with rows left unhalved is printed (rows doubled: 2, 1, −2, 0, 0, 3, 0 | 51 and so on).
- **Report (R p113).** Generally well done.

### (c)(i) 3 marks: one further iteration
- **Steps.** Only y is negative. Ratios 15/4 and 2 (the −1 entry gives no ratio), pivot 1 in the last row.

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | 3/2 | 0 | 0 | 0 | 1/2 | 1 | 55/2 |
| 0 | −3/2 | 0 | 0 | 1 | 3/2 | −2 | 7/2 |
| 0 | 3/2 | 0 | 1 | 0 | −1/2 | 1 | 21/2 |
| 0 | 1 | 1 | 0 | 0 | −1 | 1 | 2 |

- **Scheme (S p6-7).** B1: pivot choice fully described (ratios 15/4, (−17/2), 2/1; fourth row). M1: row operations. A1: all correct. Doubled-row alternative printed.
- **Printed defect (S p6).** The objective row of this tableau is printed twice.
- **Report (R p113).** Pivot choice should be justified in any Simplex question; "many students" neither justified nor stated the pivot.

### (c)(ii) 3 marks: interpret
- **Answer.** Optimal; P = 55/2, x = 0, y = 2, z = 21/2; slacks 7/2, 0, 0.
- **Scheme (S p7).** B1: says optimal and gives P = 55/2 (both needed). B1: x, y, z. B1: s = t = 0, r = 7/2.
- **Report (R p113).** "a significant number" with a correct tableau did not say the optimum had been reached and did not give x, y, z.

## L-4 (16 marks) Bouquets: three variables reduced to two, graph, second objective

Q p3-4; S p7-9; R p113. Topic DD1, DD2 (J).

**Given.** Gold, silver, bronze bouquets (x, y, z): roses 6, 4, 3; carnations 6, 6, 4; dahlias 6, 4, 4. At least 420 roses, at least 480 carnations, at most 720 dahlias.

### (a) 3 marks
- **Ask.** Three inequalities. **Answer.** 6x + 4y + 3z ≥ 420; 6x + 6y + 4z ≥ 480; 6x + 4y + 4z ≤ 720.
- **Scheme (S p7).** B1 each, OE.
- **Report (R p113).** Very good; "most students" had full marks.

### (b)(i) 2 marks
- **Ask.** With y = z, show 6x + 7y ≥ 420, 3x + 5y ≥ 240, 3x + 4y ≤ 360.
- **Steps.** Substitute z = y: 6x + 7y ≥ 420; 6x + 10y ≥ 480; 6x + 8y ≤ 720; halve the last two.
- **Scheme (S p8).** B1: the first, and the substitution must be seen. B1: both others (substituting into simplified versions from (a) condoned).
- **Printed defect (S p8, zoom).** The third line is printed as 6x + 8y ≥ 720 ⇒ 3x + 4y ≥ 360; both signs should be ≤.
- **Report (R p113).** Much better than in previous years; "The majority" showed the substitutions.

### (b)(ii) 6 marks
- **Given.** £4 gold, £2.50 silver, £2.50 bronze; maximise P. Grid x, y from 0 to 120.
- **Ask.** Diagram with feasible region and the direction of the objective line.
- **Steps.** P = 4x + 2.5y + 2.5z = 4x + 5y. Lines 6x + 7y = 420 ((0, 60), (70, 0)); 3x + 5y = 240 ((0, 48), (80, 0)); 3x + 4y = 360 ((0, 90), (120, 0)). Region between the upper of the first two lines and the third, with the axes: (0, 60), (140/3, 20), (80, 0), (120, 0), (0, 90). Objective line gradient −0.8.
- **Scheme (S p8).** Lines ruled, within ½ square both ways. B1, B1, B1: the three lines at the points above. B1: feasible region labelled, only with the three line marks (missing shading on the axes condoned). M1: objective line with gradient −0.8 or −1.25. A1: gradient −0.8.
- **Report (R p113).** Graphs good; the objective line caused most trouble: "A minority" drew it through the origin, and a number of these then shaded against it and spoiled the region.

### (b)(iii) 2 marks
- **Steps.** P at vertices: 300, 860/3, 320, 480, 450. Maximum £480 at x = 120, y = 0.
- **Scheme (S p9).** B1: £480, the £ required. B1: 120 gold, 0 silver, 0 bronze, all three stated.

### (c) 3 marks
- **Given.** Same y = z, profits now £2, £6, £6.
- **Steps.** P = 2x + 12y. At vertices: (0, 60) 720; (140/3, 20) 1000/3; (80, 0) 160; (120, 0) 240; (0, 90) 1080. Maximum £1080 with 0 gold, 90 silver, 90 bronze.
- **Scheme (S p9).** B1: £1080 with £. B2: 0 gold, 90 silver, 90 bronze; otherwise B1 for x = 0, y = 90 (may be implied).
- **Report (R p113), on (b)(iii) and (c).** By far the hardest parts; "Roughly half" solved them but most of those lost marks by omitting the currency or not stating the number of each type.

## L-5 (11 marks) Simplex, two iterations

Q p5; S p9-12; R p113. Topic DD3, DD4 (J).

**Given.** Maximise P = 4x + 3y + z subject to 2x + y + z ≤ 25, x + 2y + z ≤ 40, x + y + 2z ≤ 30, all ≥ 0.

### (a) 2 marks

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | −4 | −3 | −1 | 0 | 0 | 0 | 0 |
| 0 | 2∗ | 1 | 1 | 1 | 0 | 0 | 25 |
| 0 | 1 | 2 | 1 | 0 | 1 | 0 | 40 |
| 0 | 1 | 1 | 2 | 0 | 0 | 1 | 30 |

- **Scheme (S p9).** B2,1,0: all correct; 1 for three rows.
- **Report (R p113).** "A number of students" failed by only writing equations.

### (b) 3 marks: one iteration from the x column
- **Steps.** Ratios 25/2, 40, 30; pivot 2.

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | −1 | 1 | 2 | 0 | 0 | 50 |
| 0 | 1 | 1/2 | 1/2 | 1/2 | 0 | 0 | 25/2 |
| 0 | 0 | 3/2∗ | 1/2 | −1/2 | 1 | 0 | 55/2 |
| 0 | 0 | 1/2 | 3/2 | −1/2 | 0 | 1 | 35/2 |

- **Scheme (S p10).** B1: ratios 12.5, 40, 30 seen and the correct pivot. M1: row operations. A1: all correct. Alternative with unscaled rows printed (S p11).
- **Report (R p113).** "many students" did not justify the pivot.

### (c)(i) 3 marks: one further iteration
- **Steps.** y column: ratios 25, 55/3, 35; pivot 3/2.

| P | x | y | z | r | s | t | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 4/3 | 5/3 | 2/3 | 0 | 205/3 |
| 0 | 1 | 0 | 1/3 | 2/3 | −1/3 | 0 | 10/3 |
| 0 | 0 | 1 | 1/3 | −1/3 | 2/3 | 0 | 55/3 |
| 0 | 0 | 0 | 4/3 | −1/3 | −1/3 | 1 | 25/3 |

- **Scheme (S p10).** B1: their y ratios seen and correct pivot. M1: row operations. A1: all correct. Alternative with integer rows printed (S p12: 3, 0, 0, 4, 5, 2, 0 | 205 and so on).
- **Report (R p113).** Again the pivot was often neither justified nor stated.

### (c)(ii) 3 marks
- **Answer.** Maximum P = 205/3 with x = 10/3, y = 55/3, z = 0; slacks 0, 0, 25/3.
- **Scheme (S p11).** B1: maximum P = 205/3 ("optimal" condoned). B1: x, y, z (follow through on x and y). B1ft: r = 0, s = 0, t = 25/3, all three stated.
- **Report (R p113).** "a significant number" did not say the optimum had been reached or give x, y, z.

## L-6 (10 marks) Draw a region and minimise two objectives

Q p6-7; S p12-13; R p113. Topic DD2 (J).

**Given.** y ≥ 20, x + y ≥ 25, 5x + 2y ≤ 100, y ≤ 4x, y ≥ 2x. Grid x 0 to 20, y 0 to 60.

### (a) 6 marks
- **Steps.** y = 20; x + y = 25 through (0, 25), (10, 15); 5x + 2y = 100 through (4, 40), (16, 10); y = 4x and y = 2x through the origin. Region vertices (5, 20), (10, 20), (100/9, 200/9), (100/13, 400/13).
- **Scheme (S p12-13).** Lines straight and within ½ square at the named points. B1: y = 20. B1: line through (4, 40), (16, 10). B1: line through (0, 25), (10, 15). M1: any line through the origin with positive gradient (±1 square at the origin). A1: lines through (10, 20) and (10, 40) and the origin. B1: all lines correct and region labelled (shading not needed).
- **Report (R p113).** Well answered; "Almost all" had five lines; a minority were inaccurate and a small group did not label the region.

### (b) 4 marks
- **(i) minimise P = x + 2y.** Vertex values 45, 50, 500/9, 900/13; minimum 45 at (5, 20).
- **(ii) minimise P = −x + y.** Values 15, 10, 100/9, 300/13; minimum 10 at (10, 20).
- **Scheme (S p13).** (i) B1: (5, 20). B1: 45. (ii) B1: (10, 20). B1: 10.
- **Report (R p113).** Not answered quite as well, with evidence of objective lines; "A few" did not realise x and y should be integers.
- **Note (J).** The question states no integer condition (Q p6-7); both minima are at integer points anyway, so the report's remark changes no answer.

## L-7 (13 marks) Read and continue a tableau; find an unknown objective coefficient

Q p7; S p14-15; R p114. Topic DD3, DD4 (J).

**Given.** Three variables, three constraints, slacks s, t, u. After one iteration:

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | −2 | 11 | 0 | 3 | 0 | 0 | 6 |
| 0 | 2 | 3 | 1 | 1 | 0 | 0 | 2 |
| 0 | 6∗ | −30 | 0 | −6 | 1 | 0 | 3 |
| 0 | −1 | −9 | 0 | −3 | 0 | 1 | 4 |

### (a)(i) 3 marks
- **Steps.** Only x is negative. Ratios 2/2 = 1 and 3/6 = 1/2; the −1 entry is excluded. Pivot 6.
- **Scheme (S p14).** B1: x column. B1: pivot 6. E1: both quotients compared as the smallest positive one, **and the negative entry must be mentioned as considered and rejected**.
- **Report (R p114).** Column and pivot usually right but explanation often too thin; an arrow to the row was not enough.

### (a)(ii) 4 marks

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 0 | 1 | 1/3 | 0 | 7 |
| 0 | 0 | 13 | 1 | 3 | −1/3 | 0 | 1 |
| 0 | 1 | −5 | 0 | −1 | 1/6 | 0 | 1/2 |
| 0 | 0 | −14 | 0 | −4 | 1/6 | 1 | 9/2 |

- **Scheme (S p14).** M1: row operations. A1: one of rows 1, 2, 4 correct. A1: a second of them. A1: all correct (multiples of rows condoned).
- **Report (R p114).** Usually accurate; "most candidates" obtained the tableau.

### (b)(i) 1 mark
- **Answer.** No negative entry in the objective row. **Scheme (S p14).** E1; their own top row must have no negatives.
- **Report (R p114).** Saying the top row is all positive was wrong.
- **Printed defect (R p114).** The report's sentence says there were no negative values "and therefore the optimal value had not yet been reached"; it means had been reached.

### (b)(ii) 1 mark
- **Answer.** One (s = t = 0, u = 9/2). **Scheme (S p15).** B1.
- **Report (R p114).** Many appeared to guess.

### (c)(i) 2 marks
- **Answer.** P = 7; x = 1/2, y = 0, z = 1.
- **Scheme (S p15).** B1ft: P = 7. B1 CAO: x, y, z (one slip in the final tableau condoned).
- **Report (R p114).** "some neglected" to state y = 0.

### (c)(ii) 2 marks
- **Given.** P = kx − 2y + 3z. **Steps.** k/2 + 0 + 3 = 7, so k = 8. Check: the first-iteration objective row is the original one plus 3 × the z row, which gives −k + 6 = −2 (J).
- **Scheme (S p15).** M1: substitutes their values from (c)(i). A1: k = 8.
- **Report (R p114).** Most scored the method mark even with wrong values.
