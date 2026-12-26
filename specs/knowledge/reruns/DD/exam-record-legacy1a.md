# DD Linear programming: legacy exam record, set 1, first half

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

Sources: `L1.pdf` (legacy questions, set 1) and `L1m.pdf` (their mark schemes and examiner reports). This file covers every question that starts on `L1.pdf` pages 1-31; the second half is `exam-record-legacy1b.md`. Page numbers are PDF page numbers: `Q p` = `L1.pdf`, `S p` = `L1m.pdf` scheme, `R p` = `L1m.pdf` report. Entry L-n is question n of the pack.

Every entry was solved from the question pages before any scheme page was opened, by an exact-fraction script (vertex enumeration, integer search, Simplex pivots). Judgements are marked (J). Questions are described, not copied. Objective rows are written as in the tableau (negative entry = can still be increased). ∗ marks a pivot where shown.

**Series, year and level:** none is printed on any page of the pack read for this file (J: the pack gives no way to date an entry).

**Scheme conventions:** the pages read carry mark codes (M1, A1, B1, B1ft, E1, B2,1,0, OE, CAO, CSO, PI, ISW, SC, AG) with no general marking guidance. "Scheme silent" means the page says nothing on that point.

## Index of entries

28 entries, 366 marks (header totals; each agrees with the pack total and the scheme total). Topic, clauses and level are judgements (J); the pack prints none. "AS" means no part needs DD3 or DD4; "A" means at least one does: 16 entries (202 marks) AS, 12 entries (164 marks) A. No entry belongs mainly to another Decision topic (spanning trees, route inspection, travelling salesman, shortest path). Every entry has a report comment (R p113-121).

| ID | Marks | Q p | S p | R p | What is examined | Clauses (J) | Level (J) |
|---|---:|---|---|---|---|---|---|
| L-1 | 10 | 1-2 | 2-3 | 113 | draw region; two maxima | DD2 | AS |
| L-2 | 8 | 2 | 3-4 | 113 | formulate three variables | DD1 | AS |
| L-3 | 13 | 2-3 | 4-7 | 113 | Simplex, two iterations; interpret | DD3, DD4 | A |
| L-4 | 16 | 3-4 | 7-9 | 113 | formulate, reduce, graph, second objective | DD1, DD2 | AS |
| L-5 | 11 | 5 | 9-12 | 113 | Simplex, two iterations; interpret | DD3, DD4 | A |
| L-6 | 10 | 6-7 | 12-13 | 113 | draw region; two minima | DD2 | AS |
| L-7 | 13 | 7 | 14-15 | 114 | continue tableau; find objective coefficient k | DD3, DD4 | A |
| L-8 | 14 | 8-9 | 15-17 | 114 | formulate, reduce, graph, maximum total | DD1, DD2 | AS |
| L-9 | 14 | 10 | 17-19 | 115 | Simplex with k in the objective | DD3, DD4 | A |
| L-10 | 13 | 11-12 | 19-22 | 115 | formulate, reduce, graph, maximum total | DD1, DD2 | AS |
| L-11 | 15 | 12-13 | 22-24 | 115-116 | Simplex, two iterations; slack inequality | DD3, DD4 | A |
| L-12 | 12 | 13-14 | 24-25 | 116 | formulate and solve a minimisation graphically | DD1, DD2 | AS |
| L-13 | 15 | 14-15 | 25-28 | 116 | Simplex with k: range of k | DD3, DD4 | A |
| L-14 | 10 | 15-17 | 29-30 | 117 | draw region; two maxima | DD2 | AS |
| L-15 | 8 | 17 | 30 | 117 | formulate three variables | DD1 | AS |
| L-16 | 14 | 17-18 | 31-32 | 117 | Simplex, two iterations; name slacks | DD3, DD4 | A |
| L-17 | 17 | 18-20 | 33-35 | 117 | formulate, reduce, profit graph | DD1, DD2 | AS |
| L-18 | 15 | 20 | 35-37 | 118 | Simplex with k in a constraint | DD3, DD4 | A |
| L-19 | 15 | 20-21 | 38-39 | 118 | unbounded problem; changed objective | DD3, DD4 | A |
| L-20 | 18 | 21-22 | 40-42 | 119 | formulate, fix one variable, graph | DD1, DD2 | AS |
| L-21 | 21 | 23-24 | 43-46 | 119 | formulate, reduce, parallel objective, all integer optima | DD1, DD2 | AS |
| L-22 | 14 | 25 | 46-47 | 119 | Simplex with k: range of k | DD3, DD4 | A |
| L-23 | 9 | 25-26 | 48-49 | 120 | draw region; two maxima | DD2 | AS |
| L-24 | 8 | 27 | 49 | 120 | formulate three variables | DD1 | AS |
| L-25 | 14 | 27-28 | 50-51 | 120 | Simplex, two iterations; interpret | DD3, DD4 | A |
| L-26 | 15 | 28-29 | 52-54 | 120 | formulate, graph, two integer optima | DD1, DD2 | AS |
| L-27 | 11 | 29-30 | 54-55 | 121 | finish a four-constraint tableau; slacks | DD3, DD4 | A |
| L-28 | 13 | 30-32 | 56-57 | 121 | formulate, graph, largest width | DD1, DD2 | AS |

**Read for this file:** `L1.pdf` p1-32 (p32 only to finish L-28 and see where the next question starts), `L1m.pdf` p1-58 (p1 blank apart from the footer; p58 only to see that the scheme for question 29 starts) and p113-121, all as images, with zooms where a symbol was in doubt. Not read for this file: `L1.pdf` p33-62, `L1m.pdf` p59-112 and p122-125.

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

## L-8 (14 marks) Pillows: formulate, reduce to two variables, maximise a total

Q p8-9; S p15-17; R p114. Topic DD1, DD2 (J).

**Given.** Soft, medium, firm pillows (x, y, z): at least 100 soft and 200 medium; at least 400 in all; £4, £3, £4 each with at most £1800 spent; at least 40% medium.

### (a) 3 marks: five inequalities
- **Answer.** x ≥ 100; y ≥ 200; x + y + z ≥ 400; 4x + 3y + 4z ≤ 1800; y ≥ 0.4(x + y + z), that is 3y ≥ 2x + 2z.
- **Scheme (S p15).** B1: x ≥ 100, y ≥ 200 and the total, OE. B1: cost. B1: the percentage, OE.
- **Report (R p114).** Most got the first two marks; percentages beat a surprising number.

### (b)(i) 3 marks
- **Ask.** With twice as many soft as firm, show 3x + 2y ≥ 800, 2x + y ≤ 600, y ≥ x.
- **Steps.** z = x/2. Total: 1.5x + y ≥ 400. Cost: 6x + 3y ≤ 1800. Share: 3y ≥ 3x.
- **Scheme (S p16).** M1: one inequality correctly substituted and fully simplified, with evidence (z replaced or the inequality multiplied). A1: the second the same way. A1: the third.
- **Report (R p114).** Substituting z = 0.5x was too hard for all but the strongest.

### (b)(ii) 5 marks
- **Steps.** Grid x 0 to 300, y 0 to 500. Lines x = 100, y = 200, y = x, 2x + y = 600, 3x + 2y = 800. Region vertices (100, 250), (100, 400), (200, 200), (400/3, 200).
- **Scheme (S p16-17).** Lines straight, within ½ square. B1: x = 100 and y = 200. B1: y = x through (100, 100), (200, 200). B1: 2x + y = 600 through (100, 400), (200, 200). B1: 3x + 2y = 800 through (100, 250), (200, 100). B1: all lines correct and region labelled.
- **Report (R p114).** Many could not draw y = x with unequal axis scales; a surprising number left out x = 100 and y = 200.

### (b)(iii) 2 marks: maximum total
- **Steps.** Total = x + y + z = 1.5x + y. At vertices: 400, 550, 500, 400. Maximum 550 at (100, 400).
- **Scheme (S p17).** M1: maximise y + 1.5x (may be implied by an objective line of gradient −1.5). A1: 550.

### (b)(iv) 1 mark
- **Answer.** 100 soft, 400 medium, 50 firm. **Scheme (S p17).** B1.
- **Report (R p114), on (iii) and (iv).** Only the strongest found the objective and the three numbers; some did not answer in context.

## L-9 (14 marks) Simplex with an unknown coefficient k

Q p10; S p17-19; R p115. Topic DD3, DD4 (J). Blank tableau grids are printed.

**Given.** Maximise P = kx + 6y + 5z subject to 2x + y + 4z ≤ 11, x + 3y + 6z ≤ 18, all ≥ 0.

### (a) 2 marks
- **Answer.** Rows (0, 2, 1, 4, 1, 0 | 11) and (0, 1, 3∗, 6, 0, 1 | 18) under the printed objective row (1, −k, −6, −5, 0, 0 | 0).
- **Scheme (S p17-18).** B1: second row; B1: third row (the 1s in the s and t columns may be swapped).
- **Report (R p115).** Some left the s and t columns all zero.

### (b) 4 marks: pivot in the y column
- **Steps.** Ratios 11 and 6; pivot 3.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 2 − k | 0 | 7 | 0 | 2 | 36 |
| 0 | 5/3 | 0 | 2 | 1 | −1/3 | 5 |
| 0 | 1/3 | 1 | 2 | 0 | 1/3 | 6 |

- **Scheme (S p18).** B1: pivot 3, identified or used. M1: row operations giving 0 in the pivot column (even from a wrong pivot). A1: first or second row. A1: all (multiples condoned). The B1 and M1 can be earned without slack variables.
- **Report (R p115).** Pivot usually found; careless arithmetic cost a few.

### (c)(i) 2 marks: k = 1
- **Answer.** The objective row (1, 1, 0, 7, 0, 2 | 36) has no negative entry, so maximum P = 36.
- **Scheme (S p18).** E1: no negative values in the top row ("all positive values" scores nothing). B1ft: 36.
- **Report (R p115).** "Many students" forgot to state the maximum; many confused positive with non-negative.

### (c)(ii) 6 marks: k = 3, iterate and interpret
- **Steps.** x entry is −1. Ratios 3 and 18; pivot 5/3.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 41/5 | 3/5 | 9/5 | 39 |
| 0 | 1 | 0 | 6/5 | 3/5 | −1/5 | 3 |
| 0 | 0 | 1 | 8/5 | −1/5 | 2/5 | 5 |

Optimal: P = 39, x = 3, y = 5, z = 0, s = t = 0.
- **Scheme (S p18-19).** M1: pivot 5/3 from the x column used in row operations (follow through their pivot only with slacks present). A1ft: first or last row (one slip from (b) allowed, correct pivot required). A1: all. E1: says optimum reached (needs the M1 and no negatives in the top row). B1ft: 39. B1 cso: x = 3, y = 5, z = 0 (s = t = 0), from a correct final tableau.
- **Report (R p115).** Quite a few chose the wrong pivot and scored nothing further; few said the maximum was now reached; some left out z = 0.

## L-10 (13 marks) Hampers: formulate, reduce, maximise a total

Q p11-12; S p19-22; R p115. Topic DD1, DD2 (J).

**Given.** Basic, standard, luxury hampers (x, y, z): tins 6, 9, 9; packets 9, 6, 9; bottles 6, 12, 18. 600 tins and 600 packets available; at least 480 bottles must be used.

### (a) 4 marks
- **Answer.** 2x + 3y + 3z ≤ 200; 3x + 2y + 3z ≤ 200; x + 2y + 3z ≥ 80.
- **Scheme (S p19-20).** M1: any one correct, simplified or not (strict condoned). A1 CAO for each of the three simplified.
- **Report (R p115).** Commonest errors: not simplifying, and not seeing that one inequality goes the other way. In (b)(i) a minority did not show clearly where the last two inequalities came from.

### (b)(i) 2 marks
- **Ask.** With y = z, show x + 3y ≤ 100, 3x + 5y ≤ 200, x + 5y ≥ 80.
- **Scheme (S p20).** M1: correct substitution into one. A1: all three, each linked to the original inequality.

### (b)(ii) 4 marks
- **Steps.** Grid x 0 to 120, y 0 to 50. x + 3y = 100 through (10, 30), (40, 20); 3x + 5y = 200 through (0, 40), (50, 10); x + 5y = 80 through (0, 16), (80, 0). Region vertices (0, 16), (0, 100/3), (25, 25), (60, 4).
- **Scheme (S p21).** Lines straight, within ½ square. B1 for each of the three lines. B1: all correct and region labelled.
- **Report (R p115).** Much improved, apart from misreading the x scale for the intercept of 3x + 5y = 200, and some poor drawing.

### (b)(iii) 2 marks
- **Steps.** Total = x + y + z = x + 2y. At vertices 32, 200/3, 75, 68. Maximum 75.
- **Scheme (S p21).** M1: maximise x + 2y (may be implied; otherwise a correct objective line). A1: 75. The scheme says 75 with no working gets 2 of 2.
- **Report (R p115).** Far more maximised x + y than x + 2y.

### (b)(iv) 1 mark
- **Answer.** 25 basic, 25 standard, 25 luxury.
- **Scheme (S p22).** B1F. "25 of each type" accepted only if (b)(iii) is fully correct; x = 25 = y = z scores B0.
- **Report (R p115).** Many of those nearly right halved y.

## L-11 (15 marks) Simplex, two iterations, one constraint with a negative coefficient

Q p12-13; S p22-24; R p115-116. Topic DD3, DD4 (J).

**Given.** Maximise P = 3x + 2y + z subject to −x + y + z ≤ 4, 2x + y + 4z ≤ 10, 4x + 2y + 3z ≤ 21. Initial tableau printed:

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | −3 | −2 | −1 | 0 | 0 | 0 | 0 |
| 0 | −1 | 1 | 1 | 1 | 0 | 0 | 4 |
| 0 | 2∗ | 1 | 4 | 0 | 1 | 0 | 10 |
| 0 | 4 | 2 | 3 | 0 | 0 | 1 | 21 |

### (a)(i) 2 marks
- **Steps.** x column: −1 excluded; 10/2 = 5, 21/4 = 5¼; pivot 2.
- **Scheme (S p22).** E1: both 5 and 5¼ seen with "smallest positive ratio". B1: pivot 2.
- **Printed defect (S p22, zoom).** The first quotient is printed as 4/−1 followed by "− 4" instead of "= −4".
- **Report (R p115).** Explanation often inadequate; the report wants some indication why the negative quotient was rejected. The scheme's marking note does not require it (compare L-7, where it does).

### (a)(ii) 5 marks

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | −1/2 | 5 | 0 | 3/2 | 0 | 15 |
| 0 | 0 | 3/2∗ | 3 | 1 | 1/2 | 0 | 9 |
| 0 | 1 | 1/2 | 2 | 0 | 1/2 | 0 | 5 |
| 0 | 0 | 0 | −5 | 0 | −2 | 1 | 1 |

Not optimal: the y entry is negative.
- **Scheme (S p22-23).** M1: row operations (even wrong pivot). A1: row 1, 2 or 4. A1: a second of them. A1: all (multiples condoned). E1: negative value in the top row (their row must have one).

### (b)(i) 4 marks
- **Steps.** y ratios 6 and 10; pivot 3/2.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 6 | 1/3 | 5/3 | 0 | 18 |
| 0 | 0 | 1 | 2 | 2/3 | 1/3 | 0 | 6 |
| 0 | 1 | 0 | 1 | −1/3 | 1/3 | 0 | 2 |
| 0 | 0 | 0 | −5 | 0 | −2 | 1 | 1 |

- **Scheme (S p23).** M1: pivot their 3/2 in the y column (may be implied). A1: row 1, 3 or 4. A1: a second. A1: all.

### (b)(ii) 4 marks
- **Ask.** Interpret and write the original inequality that still has slack.
- **Answer.** Maximum P = 18 at x = 2, y = 6, z = 0; s = t = 0, u = 1; so 4x + 2y + 3z ≤ 21 has slack.
- **Scheme (S p23-24).** E1: optimum reached (no negatives in top row). B1ft: P = 18. B1ft: x, y, z and s, t, u (at most 2 slips in the tableau). B1: the inequality 4x + 2y + 3z ≤ 21 (tableau must show u as the only non-zero slack).
- **Report (R p116).** Some omitted z = 0; "Several candidates" gave the value of u instead of writing the inequality.

## L-12 (12 marks) Builder's packs: two-variable minimisation

Q p13-14; S p24-25; R p116. Topic DD1, DD2 (J).

**Given.** DIY pack (x): 200 nails, 200 screws, 100 plugs, £2.50. Trade pack (y): 1000 nails, 1500 screws, 2500 plugs, £15. Need at least 5000 nails, 6000 screws, 4000 plugs.

### (a) 4 marks: formulate
- **Answer.** Minimise C = 2.5x + 15y subject to x + 5y ≥ 25, 2x + 15y ≥ 60, x + 25y ≥ 40, x, y ≥ 0 and integers.
- **Scheme (S p24).** B1 for each inequality, OE (ISW). B1: C = 2.5x + 15y (250x + 1500y condoned, no other multiple). No mark is shown for "minimise", non-negativity or integers.
- **Report (R p116).** "The great majority" got 3 or 4, the lost mark almost always the omitted objective.

### (b)(i) 6 marks
- **Steps.** Grid x 0 to 30, y 0 to 5. Lines through (0, 5), (25, 0); (0, 4), (30, 0); (15, 1), (30, 0.4). Region above all three, vertices (0, 5), (15, 2), (180/7, 4/7), (40, 0). Objective gradient −1/6.
- **Scheme (S p24-25).** All points within ½ square. B1 for each line. B1: all correct and region labelled. M1: objective line of gradient −1/6 or −6. A1: −1/6.
- **Report (R p116).** Many lost graph marks: the unequal scales (especially on x) and careless drawing.

### (b)(ii) 1 mark and (b)(iii) 1 mark
- **Steps.** C at vertices: 75, 67.5, 510/7, 100. Minimum at x = 15, y = 2 (integers), cost £67.50.
- **Scheme (S p25).** B1: 15 DIY and 2 trade. B1: £67.50 (6750p or £67.5 condoned).
- **Report (R p116).** A few did not answer in context; a smaller number omitted the currency unit.

## L-13 (15 marks) Simplex with unknown k: range of k, then k = 20

Q p14-15; S p25-28; R p116. Topic DD3, DD4 (J).

**Given.** Maximise P = 2x + 6y + kz. Initial tableau printed: objective (1, −2, −6, −k, 0, 0, 0 | 0); rows (0, 5, 3, 10, 1, 0, 0 | 15), (0, 7, 6, 4, 0, 1, 0 | 28), (0, 4, 3, 6, 0, 0, 1 | 12).

### (a) 2 marks
- **Answer.** 5x + 3y + 10z ≤ 15; 7x + 6y + 4z ≤ 28; 4x + 3y + 6z ≤ 12.
- **Scheme (S p25).** M1: two correct, or all three sides correct with <. A1: all.
- **Report (R p116).** Quite a large number wrote equations with slack variables.

### (b)(i) 4 marks
- **Steps.** y ratios 5, 14/3, 4; pivot 3 (bottom row).

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 6 | 0 | 12 − k | 0 | 0 | 2 | 24 |
| 0 | 1 | 0 | 4 | 1 | 0 | −1 | 3 |
| 0 | −1 | 0 | −8 | 0 | 1 | −2 | 4 |
| 0 | 4/3 | 1 | 2 | 0 | 0 | 1/3 | 4 |

- **Scheme (S p26).** B1: pivot 3 identified or used. M1: row operations (even wrong pivot). A1: one of rows 1 to 3. A1: all (multiples condoned).

### (b)(ii) 2 marks
- **Answer.** 12 − k < 0, so k > 12.
- **Scheme (S p26).** M1: their 12 − k < 0. A1: k > 12. Special case B1 for k ≥ 13.
- **Report (R p116).** Errors in handling the inequality were common.

### (c)(i) 4 marks: k = 20
- **Steps.** z entry −8. Ratios 3/4 and 4/2 = 2 (the −8 row excluded); pivot 4.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 8 | 0 | 0 | 2 | 0 | 0 | 30 |
| 0 | 1/4 | 0 | 1 | 1/4 | 0 | −1/4 | 3/4 |
| 0 | 1 | 0 | 0 | 2 | 1 | −4 | 10 |
| 0 | 5/6 | 1 | 0 | −1/2 | 0 | 5/6 | 5/2 |

- **Scheme (S p27).** M1: pivot 4 identified or used. A1: one of rows 1, 3, 4. A1: a second. A1: all (multiples condoned).
- **Report (R p116).** "A large number" chose −8 as pivot and scored nothing more.

### (c)(ii) 3 marks
- **Answer.** Maximum P = 30 with x = 0, y = 5/2, z = 3/4; s = 0, t = 10, u = 0.
- **Also optimal (added at synthesis, not in the scheme).** x = 0, y = 0, z = 3/2 also gives P = 30 (s = 0, t = 22, u = 3): u is non-basic with a zero objective entry, so the whole edge to (0, 5/2, 3/4) is optimal (checked by vertex enumeration).
- **Scheme (S p28).** E1: maximum now reached (no negatives in their top row). B1ft: P, x, y, z (needs 2 marks in (c)(i)). B1 cao: s, t, u (up to 2 slips in the tableau condoned).
- **Report (R p116).** Very few said the maximum was reached; some left out x = 0; many slack values wrong.

## L-14 (10 marks) Draw a region and maximise two objectives

Q p15-17; S p29-30; R p117. Topic DD2 (J).

**Given.** x, y ≥ 0, x + 4y ≤ 36, 4x + y ≤ 68, y ≤ 2x, y ≥ x/4. Grid x 0 to 20, y 0 to 10 (printed sideways on Q p16).

### (a) 6 marks
- **Steps.** y = 2x through (0, 0), (4, 8); y = x/4 through (0, 0), (16, 4); 4x + y = 68 through (15, 8), (17, 0); x + 4y = 36 through (4, 8), (12, 6). Region vertices (0, 0), (4, 8), (236/15, 76/15), (16, 4).
- **Scheme (S p29).** M1: a line y = mx correct to 1 square at the origin. A1: through (0, 0), (4, 8). A1: through (0, 0), (16, 4). B1: the line through (15, 8), (17, 0). B1: the line through (4, 8), (12, 6). B1: region labelled, only with the previous five.

### (b)(i) 2 marks: P = x + 5y
- **Steps.** Vertex values 0, 44, 616/15, 36. Maximum 44 at (4, 8).
- **Scheme (S p29).** B1: (4, 8), coordinates stated explicitly. B1: 44.

### (b)(ii) 2 marks: P = 5x + y
- **Steps.** Vertex values 0, 28, 1256/15 (about 83.7), 84. Maximum 84 at (16, 4); the neighbouring vertex is only just lower.
- **Scheme (S p30).** B1: (16, 4). B1: 84.
- **Report (R p117), on (b).** Poorly answered at all abilities, many with no attempt; students read points off a sliding ruler without seeing the optimal points are integer points; coordinates and values often not both given or not matched.

## L-15 (8 marks) Novelty boxes: six inequalities

Q p17; S p30; R p117. Topic DD1 (J).

**Given.** Red, blue, green boxes (x, y, z) of toys A, B, C: red 2, 3, 4; blue 3, 1, 3; green 4, 5, 2. At most 360 A, 300 B, 400 C; more A than B; A and B together at least C; at least 40% of all toys C.

- **Answer.** 2x + 3y + 4z ≤ 360; 3x + y + 5z ≤ 300; 4x + 3y + 2z ≤ 400; 2y > x + z; x + y + 7z ≥ 0; 2x + y ≥ 12z.
- **Note (J).** x + y + 7z ≥ 0 is automatically true when x, y, z ≥ 0, so that condition of the story restricts nothing; the scheme still asks for it.
- **Scheme (S p30).** B2,1,0: the three availability limits. M1: their A > their B; A1: 2y > x + z, OE. M1: their A + B ≥ their C; A1: x + y + 7z ≥ 0, OE. M1: their C ≥ 40% of their total; A1: 2x + y ≥ 12z, OE.
- **Report (R p117).** Full marks very rare, mainly because students did not simplify.

## L-16 (14 marks) Simplex, two iterations, with naming and an equation

Q p17-18; S p31-32; R p117. Topic DD3, DD4 (J).

**Given.** Maximise P = 2x + 4y + 3z. Initial tableau printed: objective (1, −2, −4, −3, 0, 0, 0 | 0); rows (0, 2, 2, 1, 1, 0, 0 | 14), (0, −1, 1, 2, 0, 1, 0 | 6), (0, 4, 4, 3, 0, 0, 1 | 29).

### (a) 1 + 1 marks
- (i) Name of s, t, u: slack variables. **Scheme (S p31).** E1, the correct word required.
- (ii) Equation with x, y, z, s: 2x + 2y + z + s = 14. **Scheme (S p31).** B1, exactly this.
- **Report (R p117).** Quite a few could not recall the word, or wrote an inequality for (ii).

### (b)(i) 4 marks
- **Steps.** y ratios 7, 6, 29/4; pivot 1.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | −6 | 0 | 5 | 0 | 4 | 0 | 24 |
| 0 | 4∗ | 0 | −3 | 1 | −2 | 0 | 2 |
| 0 | −1 | 1 | 2 | 0 | 1 | 0 | 6 |
| 0 | 8 | 0 | −5 | 0 | −4 | 1 | 5 |

- **Scheme (S p31).** B1: pivot 1 identified, or seen used. M1: row operations (even wrong pivot). A1: row 1, 2 or 4. A1: all.

### (b)(ii) 1 mark
- **Answer.** The objective row still has a negative entry. **Scheme (S p31).** E1, only if true of their tableau.
- **Report (R p117).** "there are negative values" scored nothing unless the objective row was named.

### (c)(i) 4 marks
- **Steps.** x ratios 1/2 and 5/8; pivot 4.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 1/2 | 3/2 | 1 | 0 | 27 |
| 0 | 1 | 0 | −3/4 | 1/4 | −1/2 | 0 | 1/2 |
| 0 | 0 | 1 | 5/4 | 1/4 | 1/2 | 0 | 13/2 |
| 0 | 0 | 0 | 1 | −2 | 0 | 1 | 1 |

- **Scheme (S p32).** M1: pivot 4. A1: row 1, 3 or 4 (one slip followed through). A1: another. A1: all.

### (c)(ii) 3 marks
- **Answer.** Optimal: P = 27, x = 1/2, y = 13/2, z = 0.
- **Scheme (S p32).** E1: optimum now reached, or maximum indicated (no negatives in top row). B1ft: P. B1 CAO: x, y, z (final tableau allowed one slip).
- **Report (R p117).** Only those with a correct final tableau earned the x, y, z mark.

## L-17 (17 marks) Squash balls: six inequalities, reduction, profit graph

Q p18-20; S p33-35; R p117. Topic DD1, DD2 (J).

**Given.** Slow, medium, fast balls (x, y, z): at least 190, 50, 50; at least 300 in all; £2.50, £2, £2 each, at most £1000; at least 60% slow.

### (a) 4 marks
- **Answer.** x ≥ 190, y ≥ 50, z ≥ 50; x + y + z ≥ 300; 2.5x + 2y + 2z ≤ 1000; x ≥ 0.6(x + y + z), that is 2x ≥ 3y + 3z.
- **Scheme (S p33).** B1: the three minimums. B1: total. B1: cost. B1: percentage. Strict signs penalised on the first two instances only.
- **Report (R p117).** The total caused more trouble than expected; the percentage was beyond most, some working back from the next part. In (b)(i) most did not earn the method mark, often after failing with the percentage.

### (b)(i) 2 marks
- **Ask.** With y = z, show x ≥ 190, y ≥ 50, x + 2y ≥ 300, 5x + 8y ≤ 2000, y ≤ x/3.
- **Scheme (S p33).** M1: at least one clear line showing the substitution. A1: all correct (answer given).
- **Printed defect (S p33, zoom).** The example of substitution reads x + y = y ≥ 300; it means x + y + y ≥ 300.

### (b)(ii) 7 marks
- **Given.** Sold at £3, £2.25, £2.25; maximise profit. Grid x 0 to 450, y 0 to 300, printed sideways.
- **Steps.** Profit per ball 0.50, 0.25, 0.25, so P = 0.5x + 0.5y. Lines x = 190, y = 50, x + 2y = 300 through (0, 150), (300, 0), 5x + 8y = 2000 through (0, 250), (400, 0), y = x/3 through (300, 100). Region vertices (190, 55), (190, 190/3), (6000/23, 2000/23), (320, 50), (200, 50). Objective gradient −1.
- **Scheme (S p34).** Within ½ square. B1: x = 190 and y = 50. B1: x + 2y = 300. B1: 5x + 8y = 2000. M1: a line y = mx through the origin. A1: through (300, 100). B1: region labelled, all lines correct. B1: a correct objective line.
- **Report (R p117).** "most" scored at least 5 but seldom more; the objective line was usually missing, or was an income line instead of a profit line.

### (b)(iii) 4 marks
- **Steps.** P at vertices: 122.5, 380/3, 4000/23, 185, 125. Maximum £185 at x = 320, y = 50: 320 slow, 50 medium, 50 fast.
- **Scheme (S p35).** M1: the profit expression in x, y, z or in x, y (may be implied). B1: max at (320, 50). A1: £185. B1: the three numbers. The scheme states the marks with no working: £185 alone 3 of 4; the three numbers alone 2 of 4; both 4 of 4.
- **Report (R p117).** Zero was the most common mark; income used instead of profit; those who found the point often did not give all three numbers, or gave 25 each of medium and fast.

## L-18 (15 marks) Simplex with an unknown coefficient k in a constraint

Q p20; S p35-37; R p118. Topic DD3, DD4 (J).

**Given.** Maximise P = 6x + 5y + 3z subject to x + 2y + kz ≤ 8, 2x + 10y + z ≤ 17, all ≥ 0.

### (a) 3 marks

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | −6 | −5 | −3 | 0 | 0 | 0 |
| 0 | 1∗ | 2 | k | 1 | 0 | 8 |
| 0 | 2 | 10 | 1 | 0 | 1 | 17 |

- **Scheme (S p35).** M1: two slack variables used correctly. A1: one row. A1: all. May be earned in (b)(i).
- **Report (R p118).** "some failed" to include slack variables and scored nothing; some wrote equations instead, and got full credit if the initial tableau appeared as the first step of (b).

### (b)(i) 4 marks
- **Steps.** x ratios 8 and 17/2; pivot 1.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 7 | 6k − 3 | 6 | 0 | 48 |
| 0 | 1 | 2 | k | 1 | 0 | 8 |
| 0 | 0 | 6 | 1 − 2k | −2 | 1 | 1 |

- **Scheme (S p36).** B1: pivot 1 (may be implied by the second row unchanged). M1: row operations (even wrong pivot). A1: first or third row. A1: all.

### (b)(ii) 2 marks
- **Answer.** 6k − 3 < 0, so k < 1/2.
- **Scheme (S p36).** M1: their 6k − 3 < 0. A1: k < 1/2.
- **Report (R p118).** Many more got this than when a similar question was set before.

### (c) 6 marks: k = −1
- **Steps.** z entry −9; the only positive z entry is 3 (bottom row), ratio 1/3.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 25 | 0 | 0 | 3 | 51 |
| 0 | 1 | 4 | 0 | 1/3 | 1/3 | 25/3 |
| 0 | 0 | 2 | 1 | −2/3 | 1/3 | 1/3 |

Optimal: P = 51, x = 25/3, y = 0, z = 1/3 (s = t = 0).
- **Also optimal (added at synthesis, not in the scheme).** x = 0, y = 0, z = 17 also gives P = 51 (s = 25, t = 0): s is non-basic with a zero objective entry, so the whole edge to (25/3, 0, 1/3) is optimal (checked by vertex enumeration).
- **Scheme (S p37).** M1: correct new pivot from their tableau with row operations. A1: two rows (usually pivot row and one other; multiples allowed). A1: all (follow through one slip from (b)(i)). E1: maximum now achieved (no negatives in top row). B1ft: P = 51. B1: x, y, z all three (one slip condoned; 8.33 or better accepted).
- **Report (R p118).** Some left out y = 0 or z; many did not say the optimum had been reached.

## L-19 (15 marks) Simplex on an unbounded problem, then a changed objective

Q p20-21; S p38-39; R p118. Topic DD3, DD4 (J).

**Given.** Maximise P = 4x − 5y + 6z subject to 6x + 7y − 4z ≤ 30, 2x + 4y − 5z ≤ 8, all ≥ 0.

### (a) 3 marks

| P | x | y | z | r | s | value |
|---|---|---|---|---|---|---|
| 1 | −4 | 5 | −6 | 0 | 0 | 0 |
| 0 | 6 | 7 | −4 | 1 | 0 | 30 |
| 0 | 2∗ | 4 | −5 | 0 | 1 | 8 |

- **Scheme (S p38).** B1 for each row; B0 if no slack variables.
- **Report (R p118).** A few left out slacks; others put a negative entry in the P column.

### (b)(i) 1 mark: why no z pivot
- **Answer.** Both z entries in the constraint rows are negative, so both ratios are negative.
- **Scheme (S p38).** E1: both negative when each value is divided by the z entry.
- **Report (R p118).** Saying only that the z-column entries were all negative was judged insufficient.

### (b)(ii) 2 marks
- **Steps.** x column (objective entry negative): 30/6 = 5, 8/2 = 4, 4 < 5; pivot 2.
- **Scheme (S p38).** E1: both calculations and the comparison. B1: pivot 2.
- **Report (R p118).** Far too many only circled the pivot.

### (b)(iii) 3 marks

| P | x | y | z | r | s | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 13 | −16 | 0 | 2 | 16 |
| 0 | 0 | −5 | 11 | 1 | −3 | 6 |
| 0 | 1 | 2 | −5/2 | 0 | 1/2 | 4 |

- **Scheme (S p38).** M1: row operations with the pivot row kept or halved. A1: first or second row. A1: all (the pivot row may stay as 0, 2, 4, −5, 0, 1, 8).

### (b)(iv) 2 marks
- **Answer.** x = 4, y = 0, z = 0. **Scheme (S p39).** B1: x = 4. B1: y = 0, z = 0.
- **Report (R p118).** y and z were often wrong.

### (b)(v) 1 mark: why P has no finite maximum
- **Answer.** z can be increased without limit and P increases with it.
- **Scheme (S p39).** E1 for that statement.
- **Note (J).** The reason comes from the original constraints (z has a negative coefficient in both and a positive one in P). The tableau after one iteration does not show it by itself: its z column has a positive entry, 11, so a further iteration is possible.
- **Report (R p118).** "most candidates" talked about the objective row and did not answer.

### (c) 2 + 1 marks: Q = 4x − 5y − 20z
- **Steps.** Only the objective row changes: (1, −4, 5, 20, 0, 0 | 0); after the same pivot (1, 0, 13, 10, 0, 2 | 16). No negative entries, so maximum Q = 16.
- **Scheme (S p39).** B1ft: new initial tableau. B1: revised top row exactly as above. B1: Q = 16.
- **Report (R p118).** A good source of marks, though a surprising number gave −16.

## L-20 (18 marks) Farm animals: three variables, fix one, graph

Q p21-22; S p40-42; R p119. Topic DD1, DD2 (J).

**Given.** x goats, y pigs, z sheep: at least 110 animals; at least as many pigs as goats; pigs plus sheep at most 150; £16, £8, £24 each with £3120 to spend; profit £70, £30, £50 each.

### (a) 5 marks
- **Answer.** Maximise P = 70x + 30y + 50z subject to x + y + z ≥ 110, y ≥ x, y + z ≤ 150, 2x + y + 3z ≤ 390, x, y, z ≥ 0.
- **Scheme (S p40).** B1 for each of the four inequalities (cost may be left unsimplified, ISW) and B1 for P. At most 1 lost for strict signs and at most 1 for using g, p, s.
- **Report (R p119).** "most candidates" got at least 4; leaving out the profit was the main loss.

### (b)(i) 2 marks
- **Ask.** With 30 sheep, show y ≥ x, 2x + y ≤ 300, x + y ≥ 80, y ≤ 120.
- **Scheme (S p40).** M1: z = 30 substituted into at least one. A1: into all three.
- **Note.** The scheme also writes P = 70x + 30y + 1500 as a given answer although this part of the question prints no P (Q p21, S p40).

### (b)(ii) 8 marks
- **Steps.** Grid x 0 to 130, y 0 to 150. Lines y = 120, x + y = 80, y = x, 2x + y = 300. Region vertices (0, 80), (0, 120), (90, 120), (100, 100), (40, 40). Objective line gradient −7/3.
- **Scheme (S p41).** B1: y = 120. B1: x + y = 80. B1: y = x through (40, 40), (100, 100). M1: 2x + y = 300 with negative gradient and one correct point for 80 ≤ x ≤ 120. A1: correct at (100, 100), (90, 120). B1: correct region labelled. M1: objective gradient −7/3 or −3/7. A1: −7/3.
- **Report (R p119).** A surprising number could not draw 2x + y = 300 or even y = x; −3/7 was about as common as −7/3; a small number only drew an arrow for the direction.

### (b)(iii) 3 marks
- **Steps.** P = 70x + 30y + 1500. At (90, 120): 11400. At (100, 100): 11500 (the other vertices give less). £11500 with 100 goats, 100 pigs, 30 sheep.
- **Scheme (S p42).** M1: considers (90, 120) and/or (100, 100). A1: 11500. A1 CAO: the three numbers.
- **Report (R p119).** A significant number chose the wrong one of the two points, or did not give all three numbers and the profit.
- **Printed defect (R p119).** The report calls this part (c); the question has no part (c).

## L-21 (21 marks) Widgets: four constraints, reduce, parallel objective, all integer optima

Q p23-24; S p43-46; R p119. Topic DD1, DD2 (J).

**Given.** Basic, standard, luxury widgets (x, y, z): components A 6, 4, 2; B 6, 3, 9; C 12, 18, 6. Available 240, 300, 900; at least twice as many C as B must be used.

### (a) 8 marks
- **Answer.** 3x + 2y + z ≤ 120; 2x + y + 3z ≤ 100; 2x + 3y + z ≤ 150; y ≥ z.
- **Scheme (S p43).** For each of the four: M1 for the unsimplified inequality, A1 for the simplified (CAO; the last CSO). Working must be in x, y, z; equations can score only M marks; strict signs lose 1 once.
- **Report (R p119).** Stronger students got the first three; the average ones did not simplify; very few got near the fourth.

### (b)(i) 3 marks
- **Ask.** With z = x, show 2x + y ≤ 60, 5x + y ≤ 100, x + y ≤ 50, y ≥ x.
- **Scheme (S p44).** M1: correct unsimplified substitution into the A or C inequality, seen. A1: both of those correct and simplified. A1: substitution into all four.
- **Report (R p119).** Only a minority attempted it.

### (b)(ii) 5 marks
- **Steps.** Grid x 0 to 40, y 0 to 60. Region vertices (0, 0), (0, 50), (10, 40), (40/3, 100/3), (50/3, 50/3).
- **Scheme (S p45).** Within ½ square. B1: line through (0, 50), (25, 25). B1: through (10, 50), (20, 0). B1: through (0, 60), (30, 0). B1: through (0, 0), (25, 25). B1: all correct and region labelled.
- **Report (R p119).** Comparatively good, except that many drew y = x from (0, 0) to the far corner (40, 60); many did not label the region.

### (b)(iii) 2 marks
- **Steps.** Total = x + y + z = 2x + y. At vertices 0, 50, 60, 60, 50. Maximum 60; the objective is parallel to 2x + y = 60.
- **Scheme (S p45).** M1: N = 2x + y, stated or implied. A1 CSO: 60; a special case gives 2 of 2 for an unsupported 60.

### (b)(iv) 3 marks: all combinations
- **Steps.** Integer points on the edge from (10, 40) to (40/3, 100/3): x = 10, 11, 12, 13. (basic, standard, luxury) = (10, 40, 10), (11, 38, 11), (12, 36, 12), (13, 34, 13).
- **Scheme (S p46).** B1: any one (may be earned in (iii)). B1: three. B1: all four and no extras.
- **Report (R p119), on (iii) and (iv).** Most omitted them; answers ignored x = z and almost none related to the context.

## L-22 (14 marks) Simplex with unknown k, two constraints

Q p25; S p46-47; R p119. Topic DD3, DD4 (J).

**Given.** Maximise P = 4x + y + kz. Tableau printed: objective (1, −4, −1, −k, 0, 0 | 0); rows (0, 1, 2, 3, 1, 0 | 7), (0, 2, 1, 4, 0, 1 | 10).

### (a) 1 mark
- **Answer.** x + 2y + 3z ≤ 7; 2x + y + 4z ≤ 10. **Scheme (S p46).** B1, exactly these.
- **Report (R p119).** Several had wrong signs or left s and t in.

### (b)(i) 4 marks
- **Steps.** x ratios 7 and 5; pivot 2.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 1 | 8 − k | 0 | 2 | 20 |
| 0 | 0 | 3/2 | 1∗ | 1 | −1/2 | 2 |
| 0 | 1 | 1/2 | 2 | 0 | 1/2 | 5 |

- **Scheme (S p46).** B1: pivot 2 ringed, indicated or stated (implying it is not enough). M1: row operations (even wrong pivot, one slip). A1: top or second row. A1: all (multiples condoned).
- **Report (R p119).** Many lost the mark for not indicating the pivot.

### (b)(ii) 2 marks
- **Answer.** 8 − k < 0, so k > 8.
- **Scheme (S p47).** M1: their expression in k < 0. A1: k > 8. Special case B1 for k ≥ 9.
- **Report (R p119).** "most were unable" to see this.

### (c)(i) 4 marks: k = 10
- **Steps.** z entry −2; ratios 2 and 5/2; pivot 1.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 4 | 0 | 2 | 1 | 24 |
| 0 | 0 | 3/2 | 1 | 1 | −1/2 | 2 |
| 0 | 1 | −5/2 | 0 | −2 | 3/2 | 1 |

- **Scheme (S p47).** B1ft: new pivot in the z column, second row of the tableau. M1: row operations with their correct pivot (one slip). A1: one non-pivot row. A1: all.

### (c)(ii) 3 marks
- **Answer.** Optimal: P = 24, x = 1, y = 0, z = 2 (s = t = 0).
- **Scheme (S p47).** B1ft: P = 24 (no negatives in top row). E1: optimum now reached. B1ft: x, y, z (follow through only with at most 2 slips).
- **Report (R p119).** Some left out y = 0 or z. The report names the statement that the optimum was reached as part of the interpretation; it does not say students left it out.

## L-23 (9 marks) Draw a region and maximise two objectives

Q p25-26; S p48-49; R p120. Topic DD2 (J).

**Given.** x + y ≤ 30, 2x + y ≤ 40, y ≥ 5, x ≥ 4, y ≥ x/2. Grid x to about 32, y to about 42.

### (a) 5 marks
- **Steps.** Region vertices (4, 5), (10, 5), (16, 8), (10, 20), (4, 26).
- **Scheme (S p48).** B1: y = 5 and x = 4. B1: x + y = 30. B1: 2x + y = 40. B1: y = x/2. B1 CAO: feasible region.
- **Report (R p120).** A large number could not draw y = x/2 (y = 2x, or a gradient −1/2 line not through the origin).

### (b)(i) 2 marks and (ii) 2 marks
- **(i) F = 3x + y.** Vertex values 17, 35, 56, 50, 38; maximum 56 at (16, 8).
- **(ii) F = x + 3y.** Values 19, 25, 40, 70, 82; maximum 82 at (4, 26).
- **Scheme (S p48-49).** Each M1 A1, for an extreme point within ½ square of their region and the value.
- **Report (R p120).** Many assumed (10, 20) was involved, often in both; a significant minority gave coordinates without F.

## L-24 (8 marks) Hinges: five inequalities

Q p27; S p49; R p120. Topic DD1 (J).

**Given.** Basic, standard, luxury hinges (x, y, z): A 2, 4, 3; B 3, 2, 4; C 1, 3, 5. Available 360, 270, 450; at least 720 components used in total; at least 40% of components used are type A.

- **Answer.** 2x + 4y + 3z ≤ 360; 3x + 2y + 4z ≤ 270; x + 3y + 5z ≤ 450; 2x + 3y + 4z ≥ 240; 2y ≥ 2x + 9z.
- **Scheme (S p49).** M1: any correct left side in an inequality. A2,1,0: the three availabilities. M1: 6x + 9y + 12z ≥ 720. A1: simplified. M1 A1: 2x + 4y + 3z ≥ (2/5)(6x + 9y + 12z), three parts correct. A1: 2y ≥ 2x + 9z, OE (further correct simplification allowed).
- **Printed defect (S p49, zoom).** The simplified total is printed as x + 3y + 4z ≥ 240; it should be 2x + 3y + 4z ≥ 240.
- **Report (R p120).** A number got the first three and many the fourth; the last, simplified, only a few of the best. The weakest could not tell A, B, C from x, y, z, and others confused rows with columns.

## L-25 (14 marks) Simplex, two iterations

Q p27-28; S p50-51; R p120. Topic DD3, DD4 (J).

**Given.** Maximise P = 2x + 3y + 5z. Tableau printed: objective (1, −2, −3, −5, 0, 0, 0 | 0); rows (0, 1, 0, 1, 1, 0, 0 | 9), (0, 2, 1, 4, 0, 1, 0 | 40), (0, 4, 2, 3, 0, 0, 1 | 33).

### (a) 2 marks
- **Answer.** x + z ≤ 9; 2x + y + 4z ≤ 40; 4x + 2y + 3z ≤ 33.
- **Scheme (S p50).** M1: one correct, or all with <. A1: all.

### (b)(i) 4 marks
- **Steps.** z ratios 9, 10, 11; pivot 1.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 3 | −3 | 0 | 5 | 0 | 0 | 45 |
| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 9 |
| 0 | −2 | 1 | 0 | −4 | 1 | 0 | 4 |
| 0 | 1 | 2∗ | 0 | −3 | 0 | 1 | 6 |

- **Scheme (S p50).** M1: pivot 1 (may be implied). A1: one non-pivot row. A1: another. A1: all.
- **Report (R p120), on (a).** Some brought in the slacks, wrote equations, or used < instead of ≤.
- **Report (R p120).** Some pivoted in the x column despite the instruction.

### (b)(ii) 1 mark
- **Answer.** The −3 in the objective row. **Scheme (S p50).** E1.

### (c)(i) 4 marks
- **Steps.** y ratios 4 and 3; pivot 2.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | 9/2 | 0 | 0 | 1/2 | 0 | 3/2 | 54 |
| 0 | 1 | 0 | 1 | 1 | 0 | 0 | 9 |
| 0 | −5/2 | 0 | 0 | −5/2 | 1 | −1/2 | 1 |
| 0 | 1/2 | 1 | 0 | −3/2 | 0 | 1/2 | 3 |

- **Scheme (S p51).** M1: pivot 2 in the y column. A1: one non-pivot row. A1: another. A1: all.
- **Report (R p120).** Reducing the pivot to 1 and using fractions went better; forming negative multiples of rows led to wrong pivots or wrong conclusions.

### (c)(ii) 3 marks
- **Answer.** Optimal: P = 54, x = 0, y = 3, z = 9; s = 0, t = 1, u = 0.
- **Scheme (S p51).** E1ft: optimum now reached (follow through if their top row still has negatives). B1ft: P, x, y, z. B1: s, t, u, all correct with a correct final tableau.
- **Report (R p120).** "most candidates" did not say the maximum had been reached; others gave the slack values but not x, y and z.

## L-26 (15 marks) Locks: minimise cost, two integer optima

Q p28-29; S p52-54; R p120. Topic DD1, DD2 (J).

**Given.** x standard and y large locks: at most 100 and 80; at least 60 in all; more large than standard; 2 and 8 screws each, at least 320 screws; costs £1.50 and £3.

### (a) 5 marks
- **Answer.** Minimise C = 1.5x + 3y subject to x ≤ 100, y ≤ 80, x + y ≥ 60, x < y, 2x + 8y ≥ 320.
- **Scheme (S p52).** "All inequalities must be as below": B1: x ≤ 100 and y ≤ 80. B1: x + y ≥ 60. B1: x < y. B1: 2x + 8y ≥ 320, OE. B1: 1.5x + 3y, with "minimise C =" printed in brackets.
- **Report (R p120).** Done quite well, but a considerable number did not state the function to be minimised.

### (b) 6 marks
- **Steps.** Grid 0 to 100 each way. x = 100, y = 80, x + y = 60, y = x (dashed for the strict sign), x + 4y = 160. Objective gradient −0.5.
- **Scheme (S p53).** Within ½ square from (0, 0) to (80, 80). B1: x = 100 and y = 80. B1, B1, B1: the other three lines. B1 CAO: region, needs the four line marks (solid y = x condoned). B1: an objective line of gradient −0.5.
- **Report (R p120).** Many who wrote the inequalities could not draw the lines.

### (c) 4 marks
- **Steps.** Continuous minimum where x + y = 60 meets x + 4y = 160: (80/3, 100/3), cost 140, not integers. Integer points nearby (with y > x): (26, 34) and (28, 33) both cost £141 (script search: no others).
- **Scheme (S p54).** M1: considers an extreme point of their region. A1: x = 26⅔, y = 33⅓ (may be implied). M1: tries an integer pair with 26 ≤ x ≤ 28, 32 ≤ y ≤ 34. A1: £141 at (26, 34) or at (28, 33).
- **Report (R p120).** "very few" got all 4: points considered were not stated, simultaneous equations went wrong, and most who found the vertex did not look for integer points.
- **Printed defect (R p120).** The report says "integral coefficients" where it means integer coordinates.
- **Note (J).** The question does not say the values must be integers (Q p29); this follows from the context.

## L-27 (11 marks) Finish a four-constraint tableau and read it

Q p29-30; S p54-55; R p121. Topic DD3, DD4 (J).

**Given.** Three variables, slacks s, t, u, v; after several iterations:

| P | x | y | z | s | t | u | v | value |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | −12 | 0 | 5 | −3 | 0 | 0 | 37 |
| 0 | 1 | −8 | 0 | 1 | 2 | 0 | 0 | 16 |
| 0 | 0 | 4∗ | 0 | 0 | 3 | 0 | 1 | 20 |
| 0 | 0 | 2 | 0 | −3 | 2 | 1 | 0 | 14 |
| 0 | 0 | 1 | 1 | 2 | 5 | 0 | 0 | 8 |

### (a)(i) 2 marks
- **Steps.** y ratios 20/4 = 5, 14/2 = 7, 8/1 = 8 (the −8 excluded); pivot 4.
- **Scheme (S p54).** B1: 4. E1: all three quotients and a comment about the smallest positive one.
- **Report (R p121).** Vague statements; three divisions were expected.
- **Note (J).** The objective row also has −3 in the t column; the question fixes the y column.

### (a)(ii) 4 marks

| P | x | y | z | s | t | u | v | value |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 5 | 6 | 0 | 3 | 97 |
| 0 | 1 | 0 | 0 | 1 | 8 | 0 | 2 | 56 |
| 0 | 0 | 1 | 0 | 0 | 3/4 | 0 | 1/4 | 5 |
| 0 | 0 | 0 | 0 | −3 | 1/2 | 1 | −1/2 | 4 |
| 0 | 0 | 0 | 1 | 2 | 17/4 | 0 | −1/4 | 3 |

- **Scheme (S p55).** Four B1 marks for the tableau (the pivot row may be left undivided; multiples allowed). Special cases: a method mark for row operations with a wrong pivot; at most two B1 follow-through if the pivot row is wrong after dividing by 4.

### (b) 1 mark
- **Answer.** No negative entry in the objective row. **Scheme (S p55).** E1, row operations must have been attempted.

### (c) 2 marks
- **Answer.** P = 97; x = 56, y = 5, z = 3. **Scheme (S p55).** B1ft: P. B1ft: x, y, z.

### (d) 2 marks
- **Answer.** s = t = v = 0, u = 4; one original inequality has slack.
- **Scheme (S p55).** B1ft: the four values. E1ft: only one has slack (follow through if more than one non-zero slack).
- **Report (R p121).** Many could not relate slack values to the inequalities.
- **Printed defect (R p121).** The report says many failed to give v = 4; in the scheme (S p55) and by calculation it is u = 4 and v = 0.

## L-28 (13 marks) Swimming pool: inequalities from words, graph, maximum width

Q p30-32; S p56-57; R p121. Topic DD1, DD2 (J).

**Given.** Width x m, length y m: width at least 2, length at least 5; length at least twice and at most three times the width; £1000 per metre of width, £500 per metre of length, £9000 available.

### (a) 1 mark
- **Answer.** 1000x + 500y ≤ 9000 gives 2x + y ≤ 18. **Scheme (S p56).** B1.

### (b) 3 marks
- **Answer.** x ≥ 2, y ≥ 5, y ≥ 2x, y ≤ 3x.
- **Scheme (S p56).** B1: x ≥ 2 and y ≥ 5. B1: y ≥ 2x. B1: y ≤ 3x. Lose 1 for strict signs, 1 for using w and l.
- **Printed defect (S p56).** The line about w and l is garbled in print.

### (c) 6 marks
- **Steps.** Grid x 0 to 11, y 0 to 21. Region vertices (2, 5), (2, 6), (18/5, 54/5), (9/2, 9), (5/2, 5).
- **Scheme (S p57).** B1: x = 2 and y = 5. B1: 2x + y = 18. M1: a line y = mx. A1: y = 2x. A1: y = 3x. B1: feasible region.
- **Printed defect (S p57, zoom; J).** The scheme graph draws y = 3x too shallow (about y = 2.9x): it reaches y = 20 near x = 7 instead of 6⅔, and meets x = 2 below y = 6. The recorded vertices are right.
- **Report (R p121).** y = 2x and y = 3x were beyond a significant number.

### (d) 3 marks
- **Steps.** Largest x is where y = 2x meets 2x + y = 18: width 4.5 m, length 9 m.
- **Scheme (S p57).** M1: considers a vertex of their region. A1: x = 4.5. A1: y = 9.
- **Report (R p121).** Many drew profit lines; a surprising number did not find the intersection exactly.
