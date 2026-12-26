# DD Linear programming: current exam record and specification

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

Sources: `spec.pdf` (A level Further Mathematics 7367, version 1.1, 19 October 2017, printed page 29), `AS.pdf` (AS page, printed page 22; no code or version is visible on it), `C.pdf` (questions, 22 pages), `Cm.pdf` (mark schemes and examiner reports, 24 pages). Page numbers below are PDF page numbers unless marked as printed: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report. All pages of all four files were viewed as images. `Cm.pdf` p1 is blank apart from the footer, p2-21 are schemes, p22-24 are reports.

Every entry was solved from the question pages before any scheme page was opened, by an exact-fraction script (vertex enumeration, integer search, and Simplex with every tied pivot). Judgements are marked (J). Questions are described, not copied.

**Series, year and level:** neither `C.pdf` nor `Cm.pdf` prints a series, year or paper level on any page. No entry can be dated, or assigned to an AS or A level paper, from the pack itself. Two weak clues, not dates (J): S p2-15 (C-1 to C-13) prints assessment-objective codes as `1.1b` and S p16-21 (C-14 to C-18) as `AO1.1b`; the C-16 report speaks of "the new specification" (R p24).

**Scheme conventions:** `Cm.pdf` prints no general marking guidance and no key to its codes (M1, A1, B1, B1F, A1F, E1, R1, PI, CAO, OE, ACF, AWRT, NB). Where an entry says "scheme silent", the page says nothing on that point.

## Specification (spec p1; AS p1)

The section is headed "3.5.4 DD: Linear programming" on both pages (spec p1, printed p29; AS p1, printed p22). Simplex is named in DD3 and DD4 only, not in the heading.

| Clause | Specification wording | AS | A level | Page |
|---|---|---|---|---|
| DD1 | "Formulate constrained optimisation problems." | yes | yes | spec p1; AS p1 |
| DD2 | "Solve constrained optimisation problems via graphical methods." | yes | yes | spec p1; AS p1 |
| DD3 | "Use the Simplex algorithm for optimising (maximising and minimising) an objective function including the use of slack variables." | **no** | yes | spec p1 |
| DD4 | "Interpret a Simplex tableau." | **no** | yes | spec p1 |

Notes on the wording:
- The AS page goes from DD2 straight to DE1, so everything Simplex is A level only (AS p1).
- DD3 names minimising as well as maximising, and slack variables. Neither page names surplus or artificial variables, two-stage or big-M methods, integer solutions, or "objective line" (spec p1; AS p1).
- DF6 (A level only, not on the DD pages) turns a game into a linear programme; C-5 and C-11 are questions of that kind.

## Index of entries

18 entries in `C.pdf`, 128 marks (totals added from the part marks; every scheme total agrees). Topic, clauses and level are judgements (J) from what each part asks against the clauses; the pack prints none of them. "AS" means no part needs DD3, DD4 or DF6; "A" means at least one does.

| ID | Marks | Q p | S p | R p | What is examined | Topic and clauses (J) | Level (J) |
|---|---:|---|---|---|---|---|---|
| C-1 | 7 | 1 | 2 | 22 | draw feasible region; maximise | DD2 | AS |
| C-2 | 1 | 2 | 2 | 22 | read optimum from a tableau | DD4 | A |
| C-3 | 6 | 3-4 | 2-3 | 22 | add a line and region to a graph; integer optimum; limitation | DD2 | AS |
| C-4 | 4 | 4 | 4 | 22 | formulate from a context | DD1 | AS |
| C-5 | 6 | 4-6 | 4-5 | 22 | game: dominance, initial tableau, one iteration, missing probability | DF with DD3, DD4 | A |
| C-6 | 4 | 6 | 5 | 22 | formulate from a context | DD1 | AS |
| C-7 | 1 | 7 | 6 | 22 | pick the optimal vertex from an objective line | DD2 | AS |
| C-8 | 8 | 7-9 | 6-7 | 22-23 | minimisation by Simplex; optimality; original objective | DD3, DD4 | A |
| C-9 | 10 | 9-11 | 7-8 | 23 | explain an expression; formulate; limitation; changed constraint; optimum from graph | DD1, DD2 | AS |
| C-10 | 5 | 11 | 9 | none | range of P when a vertex stays optimal | DD2 | AS |
| C-11 | 14 | 12-14 | 9-11 | none | game as LP; initial tableau; one iteration; read final tableau; exploit opponent | DF with DD3, DD4 | A |
| C-12 | 10 | 14-15 | 11-13 | none | identify a drawn constraint; complete the graphical solution; assumption | DD1, DD2 | AS |
| C-13 | 11 | 16-18 | 14-15 | none | full graphical solution on blank grid; limitation; remove constraints | DD1, DD2 | AS |
| C-14 | 4 | 18 | 16 | 23 | formulate from a context | DD1 | AS |
| C-15 | 4 | 18 | 16 | 24 | optimality condition with unknown k; value of a slack | DD4 | A |
| C-16 | 14 | 18-20 | 17-18 | 24 | feasible region and maximum; degrees of a graph | part (a) DD2 (4 marks); (b)-(c) graph theory, DA (10 marks) | AS |
| C-17 | 8 | 20-21 | 19-20 | none | full graphical solution from a context | DD1, DD2 | AS |
| C-18 | 11 | 22 | 20-21 | none | three-variable formulation; Simplex; optimality; modify the model | DD1, DD3, DD4 | A |

By level (J): 12 entries (84 marks) AS; 6 entries (44 marks) A (C-2, C-5, C-8, C-11, C-15, C-18). Parts of an A entry may use only AS skills (C-5(a), C-11(d), C-18(a)). No entry belongs mainly to spanning trees, route inspection, travelling salesman or shortest path. C-5 and C-11 are mainly game theory (DF); C-16 is mainly graph theory (DA) by marks.

Report coverage: reports exist for C-1 to C-9 and C-14 to C-16 (R p22-24). There is **no report** for C-10 to C-13, C-17 or C-18.

---

## C-1 (7 marks) Draw the feasible region and maximise

**Given.** Maximise P = 3x + 2y subject to x + y ≤ 20, 3x + y ≥ 30, 2y ≥ x. No x ≥ 0 or y ≥ 0 is written. Blank grid, both axes 0 to 30 (Q p1).

### (a) 4 marks
- **Ask.** Draw the feasible region R.
- **Steps.** Line x + y = 20 through (0, 20) and (20, 0). Line 3x + y = 30 through (0, 30) and (10, 0). Line 2y = x through (0, 0) and (30, 15). R is below the first, on or above the second, on or above the third: a triangle with vertices (5, 15), (40/3, 20/3), (60/7, 30/7).
- **Scheme (S p2).** B1 (1.1b): x + y = 20. B1 (1.1b): 3x + y = 30. B1 (1.1b): 2y = x. R1 (2.2a): fully correct region, identified. The printed figure shades the unwanted side and writes R in the triangle.
- **Report (R p22).** "just under three-quarters" got all four; "The vast majority" drew all three lines, then "some students" chose the wrong region.
- **Note (J).** The missing non-negativity conditions do not matter: the three constraints already force x ≥ 5 and y ≥ 30/7.

### (b) 3 marks
- **Ask.** Solve: state x, y and P.
- **Steps.** P at the vertices: (5, 15) 45; (40/3, 20/3) 160/3; (60/7, 30/7) 240/7. Maximum at x = 40/3, y = 20/3, P = 160/3. An objective line of gradient −3/2 pushed outwards leaves at the same vertex (J). No integer condition.
- **Scheme (S p2).** M1 (3.1a): coordinates of at least one vertex; PI by correct x and y. A1 (2.2a): (40/3, 20/3) as optimal vertex (AWRT 13.3, 6.7). A1 (1.1b): P = 160/3 (AWRT 53.3).
- **Working expected.** Vertex coordinates and P at them; the typical solution lists all three vertices and evaluates two.
- **Bare answer (J).** Correct x, y and P with no working imply M1, so could take all 3.
- **Report (R p22).** "just under half" got all 3; "the vast majority" at least 1.

## C-2 (1 mark) Read the optimum from a tableau

**Given.** A final tableau, columns P, x, y, r, s, value (Q p2):

| P | x | y | r | s | value |
|---|---|---|---|---|---|
| 1 | 2/3 | 0 | 5/3 | 0 | 25 |
| 0 | 5/3 | 0 | −1/3 | 1 | 7 |
| 0 | 1/3 | 1 | 1/3 | 0 | 5 |

- **Ask.** Tick the box with the optimal P, x, y. Options: (1, 2/3, 0); (1, 5/3, 1); (25, 0, 5); (25, 7, 5).
- **Answer.** P = 25, x = 0, y = 5 (third box). y and s are basic (y = 5, s = 7); x and r are non-basic, so zero.
- **Scheme (S p2).** B1 (2.5): third box.
- **Report (R p22).** "Over three-quarters" got the mark.

## C-3 (6 marks) Two-loaf bakery: complete the graph, integer optimum

**Given.** x malt loaves, y rye loaves. Maximise P = 2x + 3y (pounds) subject to x + 2y ≤ 150, 3x + 2y ≤ 210, x ≥ 20, y ≥ 40, x and y integers. Grid with x from 20 to 80 and y from 40 to 80 (so x = 20 and y = 40 are the axes), with 3x + 2y = 210 already drawn, from (20, 75) to (43⅓, 40) (Q p3-4).

### (a)(i) 1 mark
- **Ask.** Draw x + 2y = 150. **Answer.** Through (20, 65) and (70, 40).
- **Scheme (S p2).** B1 (1.1b).

### (a)(ii) 1 mark
- **Ask.** Identify the feasible region. **Answer.** Below both lines, inside the axes: vertices (20, 40), (20, 65), (30, 60), (43⅓, 40).
- **Scheme (S p3).** B1F (1.1b): their correct region.
- **Report (R p22).** "The vast majority" got the marks in (a)(i) and (a)(ii).

### (b)(i) 2 marks
- **Ask.** Number of each loaf to make.
- **Steps.** P at the vertices: (20, 40) 160; (20, 65) 235; (30, 60) 240; (43⅓, 40) 206⅔. So 30 malt and 60 rye. The vertex is already integer.
- **Scheme (S p3).** M1 (1.1a): an objective line, or at least two vertices of their region tested; PI by correct answer. A1 (1.1b): optimal vertex and both numbers.
- **Report (R p22).** "over three-quarters" correct; the most common method was an objective line.

### (b)(ii) 1 mark
- **Answer.** £240. **Scheme (S p3).** B1F (3.2a): their maximum from their numbers; missing units condoned.
- **Report (R p22).** "Over 90%" got it.

### (b)(iii) 1 mark
- **Ask.** Why the profit may not be accurate.
- **Scheme (S p3).** B1 (2.2b): the figure assumes every loaf made is sold; if not, profit is lower.
- **Accepted alternatives.** Scheme silent on other reasons (for example changing costs or prices).
- **Report (R p22).** "Just under half" gave a plausible reason.

## C-4 (4 marks) Formulate: two kinds of cake

**Given.** At most 200 cakes sold in total; at least twice as many blueberry as chocolate; profit 20p per blueberry and 15p per chocolate cake; aim to maximise profit (Q p4).

- **Ask.** Formulate as a linear programming problem.
- **Answer.** x = number of blueberry, y = number of chocolate. Maximise 20x + 15y (pence) subject to x + y ≤ 200, x ≥ 2y, x ≥ 0, y ≥ 0, x and y integers.
- **Scheme (S p4).** B1 (3.1b): two variables defined as the **number of** each cake. M1 (1.1a): one of x + y ≤ 200, x ≥ 2y, or the objective 20x + 15y (OE); strict inequality condoned. A1 (1.1b): both inequalities. A1 (2.5): complete formulation with "maximise", a correct objective and all constraints fully correct.
- **Accepted alternatives.** OE objective, for example 0.2x + 0.15y in pounds (J).
- **Report (R p22).** "Around a quarter" got all 4; the common losses were incomplete variable definitions, a missing or wrong inequality, or no statement that the variables are integers.

## C-5 (6 marks) Game: dominance, tableau, one iteration (DF with Simplex)

**Given.** Zero-sum game, row player's matrix, rows J1: 2, 7, 6. J2: 5, 5, 1. J3: 4, 3, 8. J4: 1, 6, 4 (columns S1, S2, S3). LP printed: maximise P = v subject to 2p1 + 5p2 + 4p3 ≥ v, 7p1 + 5p2 + 3p3 ≥ v, 6p1 + p2 + 8p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0 (Q p4-5).

### (a) 1 mark
- **Ask.** Why J4 is never played. **Answer.** J1 is better in every column (2 > 1, 7 > 6, 6 > 4).
- **Scheme (S p4).** B1 (2.4): J4 dominated by J1, OE.
- **Report (R p22).** "The vast majority" got it, with J1 named and "dominates" or "is dominated by" used.

### (b)(i) 2 marks
- **Ask.** Complete the initial tableau in a grid headed P, v, p1, p2, p3, four blank headings, value; five rows (Q p5).
- **Answer.** Slack variables named here s1 to s4 (the scheme uses r, s, t, u).

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | −1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −7 | −5 | −3 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | −6 | −1 | −8 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Scheme (S p4).** M1 (3.1a): four slack headings and at least two correct rows. A1 (1.1b): all rows.
- **Report (R p22).** "just over half" succeeded; "The vast majority" used four slack variables; most mistakes were signs, often in the slack entries.

### (b)(ii) 2 marks
- **Ask.** One iteration.
- **Steps.** Only v has a negative objective entry. Ratios: 0/1 in each of the first three constraint rows (a three-way tie at 0); the sum row has 0 in v. So any of those three rows may be the pivot row, and each gives a correct tableau with value 0.
- **Pivot on the first constraint row (the scheme's tableau):**

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | −5 | 0 | 1 | −1 | 1 | 0 | 0 | 0 |
| 0 | 0 | −4 | 4 | −4 | −1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Pivot on the second constraint row (also valid):** rows (1, 0, −7, −5, −3, 0, 1, 0, 0 | 0), (0, 0, 5, 0, −1, 1, −1, 0, 0 | 0), (0, 1, −7, −5, −3, 0, 1, 0, 0 | 0), (0, 0, 1, 4, −5, 0, −1, 1, 0 | 0), (0, 0, 1, 1, 1, 0, 0, 0, 1 | 1).
- **Pivot on the third constraint row (also valid):** rows (1, 0, −6, −1, −8, 0, 0, 1, 0 | 0), (0, 0, 4, −4, 4, 1, 0, −1, 0 | 0), (0, 0, −1, −4, 5, 0, 1, −1, 0 | 0), (0, 1, −6, −1, −8, 0, 0, 1, 0 | 0), (0, 0, 1, 1, 1, 0, 0, 0, 1 | 1).
- **Scheme (S p5).** M1 (3.1a): at least one non-pivot row correct. A1 (1.1b): all rows. It prints only the first-row pivot and says nothing about the other two.
- **Report (R p22).** "less than half" got both; the most common mistake was pivoting on the probability-sum row (which has 0 in the v column).

### (c) 1 mark
- **Given.** Part of the final tableau: p1 = 1/12, p2 = 1/2 (Q p6).
- **Answer.** p3 = 1 − 1/12 − 1/2 = 5/12.
- **Scheme (S p5).** B1 (2.2a): 5/12.
- **Report (R p22).** "the vast majority" correct; a common wrong answer was 0.
- **Check (script, not asked).** Every tie choice reaches the optimum after four iterations, value 13/3, p = (1/12, 1/2, 5/12).

## C-6 (4 marks) Formulate: two kinds of egg box

**Given.** A Town box holds 10 chicken and 2 duck eggs; a Country box 4 chicken and 8 duck. 253 chicken and 151 duck eggs available; pack as many boxes as possible (Q p6).

- **Ask.** Formulate as a linear programming problem, defining variables.
- **Answer.** x = number of Town boxes, y = number of Country boxes. Maximise P = x + y subject to 10x + 4y ≤ 253, 2x + 8y ≤ 151, x, y ≥ 0, integers.
- **Scheme (S p5).** B1 (3.1b): both variables as **number of** boxes. M1 (1.1a): one correct non-trivial constraint; strict condoned. A1 (1.1b): both. A1 (2.5): complete, with maximising x + y and all constraints fully correct.
- **Report (R p22).** "over half" got 3 or more; the most common loss was variables for numbers of eggs instead of boxes; others made an error in, or left out, an inequality.
- **Note (script, not asked).** Integer maximum 33, at (19, 14) or (20, 13); the real optimum is (355/18, 251/18).

## C-7 (1 mark) Optimal vertex from an objective line

**Given.** A maximising problem drawn: feasible region with vertices A (0, 0), B (0, 175), C (75, 125), D (150, 0), the unwanted side shaded; boundary lines from (0, 175) through C, and from (0, 250) through C to D; an objective line from (0, 50) to (125, 0) (Q p7).
- **Ask.** Circle the optimal vertex: A, B, C or D.
- **Answer.** B. The objective line's gradient is −2/5, less steep than BC (−2/3) and CD (−5/3), so the last vertex it touches moving outwards is B.
- **Scheme (S p6).** B1 (1.1b): B.
- **Report (R p22).** "Just over two-thirds" correct; the most common wrong choice was C.

## C-8 (8 marks) A minimisation solved by Simplex

**Given.** Minimise Q = −4x − 3y subject to x + y ≤ 520, 2x − 3y ≤ 570, x ≥ 0, y ≥ 0 (Q p7).

### (a) 1 mark
- **Given.** The new objective P = 4x + 3y and slacks r, s are introduced (Q p8).
- **Ask.** State one further change needed to use the Simplex algorithm.
- **Answer.** The problem becomes: maximise P (in place of minimising Q).
- **Scheme (S p6).** B1 (1.1b): states P must be maximised.
- **Report (R p22).** "very few students" noted that the algorithm is used on maximising problems.

### (b)(i) 2 marks
- **Answer.** Initial tableau (Q p8 gives the headings):

| P | x | y | r | s | value |
|---|---|---|---|---|---|
| 1 | −4 | −3 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 520 |
| 0 | 2 | −3 | 0 | 1 | 570 |

- **Scheme (S p6).** M1 (3.1a): at least one correct row. A1 (1.1b): fully correct.
- **Report (R p23).** "over 90%" got at least one mark, "over 80%" both; mistakes were mixed-up entries or missing slack entries.

### (b)(ii) 2 marks
- **Ask.** One iteration.
- **Steps (most negative entry).** Column x. Ratios 520/1 = 520 and 570/2 = 285, so pivot on the 2 in the s row:

| P | x | y | r | s | value |
|---|---|---|---|---|---|
| 1 | 0 | −9 | 0 | 2 | 1140 |
| 0 | 0 | 5/2 | 1 | −1/2 | 235 |
| 0 | 1 | −3/2 | 0 | 1/2 | 285 |

- **Also valid.** Column y (also negative): only the r row has a positive entry, pivot 1. Rows (1, −1, 0, 3, 0 | 1560), (0, 1, 1, 1, 0 | 520), (0, 5, 0, 3, 1 | 2130).
- **Scheme (S p6).** M1 (1.1a): at least one correct row other than the pivot row. A1 (1.1b): fully correct. Prints the x-column tableau only.
- **Report (R p23).** "Just over half" got both. The report states that using the y column, with its different pivot row, "also received both marks, if done correctly". Common errors were arithmetic.

### (c)(i) 1 mark
- **Given.** The tableau after one further iteration (Q p8): rows (1, 0, 0, 18/5, 1/5 | 1986), (0, 0, 1, 2/5, −1/5 | 94), (0, 1, 0, 3/5, 1/5 | 426).
- **Ask.** How the student can tell it is optimal. **Answer.** No entry in the objective row is negative.
- **Scheme (S p7).** B1 (2.4): the objective row has only non-negative values.
- **Report (R p23).** "just over half" got it; the most common mistake was saying the row is positive, not non-negative.

### (c)(ii) 2 marks
- **Ask.** The optimal solution of the original problem. **Answer.** x = 426, y = 94, Q = −1986.
- **Scheme (S p7).** M1 (3.1a): correct optimal P, or correct x and y; PI by correct Q. A1 (3.2a): correct Q.
- **Report (R p23).** "Over 60%" got both; marks were lost by stopping at x and y or at P.

## C-9 (10 marks) Planting area: explain, formulate, limitation, changed constraint

**Given.** Garlic cloves: 16 per m², 15p each. Leek seedlings: 36 per m², 10p each. £15 to spend; at least 50 seedlings; at least as many cloves as seedlings. x cloves, y seedlings (Q p9).

### (a) 1 mark
- **Ask.** Why the area is x/16 + y/36. **Answer.** Each clove takes 1/16 m² and each seedling 1/36 m²; x and y of them give the two terms.
- **Scheme (S p7).** B1 (1.1b): explains how each term relates to the area planted.
- **Printed defect (S p7).** The typical solution calls x/16 the area for each garlic clove, and y/36 the area for each seedling; they are the areas for all x cloves and all y seedlings.
- **Report (R p23).** Found hard by "most students": answers lacked detail, or read 16x as cloves per square metre.

### (b)(i) 3 marks
- **Answer.** Maximise x/16 + y/36 subject to 15x + 10y ≤ 1500 (that is 3x + 2y ≤ 300), y ≥ 50, x ≥ y, x and y integers.
- **Scheme (S p7).** M1 (3.3): at least one correct non-trivial constraint; strict condoned. A1 (1.1b): three correct constraints; strict condoned. A1 (2.5): complete, all constraints correct and "maximise" used; x ≥ 0 condoned.
- **Report (R p23).** "the majority" got 2 of 3; "most students" left out that x and y are integers "and did not gain the final A1 mark". Compare C-14, where the scheme condones a missing integer condition.

### (b)(ii) 1 mark
- **Ask.** A limitation of the model.
- **Scheme (S p7).** B1 (3.5b): a limitation in context **with reference to area**: the model takes no account of the size of the garden.
- **Report (R p23).** "most students" gave no suitable limitation.

### (c)(i) 2 marks
- **Given.** One constraint is changed; a graph shows the new region (shaded outside), bounded by y = 50, y = x and a line from (0, 200) to (133⅓, 0); vertices (50, 50), (80, 80), (100, 50) (Q p10).
- **Ask.** Identify the changed constraint and say how the situation may have changed.
- **Steps.** The sloping line is now 3x + 2y = 400, so the money constraint changed: for example £20 to spend, or both prices down to three-quarters (11.25p and 7.5p) (J for the second).
- **Scheme (S p8).** E1 (3.5a): the money constraint has changed. B1 (2.2b): a change in the finances (more money, or lower costs) or its effect (more plants can be bought).
- **Report (R p23).** "most students" identified the constraint; "fewer students" explained its meaning.

### (c)(ii) 3 marks
- **Ask.** Largest possible total area, using the graph.
- **Steps.** Areas at the vertices: (50, 50) 325/72 ≈ 4.51; (80, 80) 65/9 ≈ 7.22; (100, 50) 275/36 ≈ 7.64. Largest 7.64 m², at 100 cloves and 50 seedlings (integers).
- **Scheme (S p8).** M1 (3.4): identifies a vertex (PI). A1 (1.1b): correct optimal vertex. A1 (1.1b): area, AWRT 7.6 from correct working; missing units condoned.
- **Report (R p23).** "Many students" succeeded; errors were choosing a non-optimal vertex; the best answers tabulated every vertex with its area, which avoids keeping an objective line's gradient.

## C-10 (5 marks) Range of P when the optimum stays at one vertex

**Given.** Maximise P = ax + y, a a constant. Triangle with vertices (1, 6), (5, 11), (13, 9) drawn on a grid; P is maximised at (5, 11) (Q p11).
- **Ask.** The range of possible values of P.
- **Steps.** P(5, 11) = 5a + 11 must be at least P(1, 6) = a + 6, so a ≥ −5/4; and at least P(13, 9) = 13a + 9, so a ≤ 1/4. So 19/4 ≤ P ≤ 49/4 (4.75 to 12.25).
- **Other method.** Compare the objective gradient −a with the edge gradients 5/4 and −1/4: −1/4 ≤ −a ≤ 5/4.
- **Scheme (S p9).** M1 (3.1a): gradient of one constraint line, or P at two vertices. A1 (1.1b): gradient of the objective line, or correct P at all three vertices. M1 (3.1a): correct size of at least one critical value of a or of P. A1 (1.1b): both critical values. A1 (1.1b): correct range for P; strict inequalities condoned.
- **Note (J).** At each end value of a a whole edge is optimal; (5, 11) is still a maximum, so the ends belong to the range.
- **Report.** None.

## C-11 (14 marks) Game as a linear programme and Simplex (DF with Simplex)

**Given.** Zero-sum game with no stable solution. Row player's matrix, rows A1: 3, 1, 4. A2: 2, 3, 2. A3: 6, 2, 1 (columns R1, R2, R3). p1, p2, p3 and value v defined (Q p12). No strategy is dominated.

### (a) 4 marks
- **Answer.** Maximise P = v subject to 3p1 + 2p2 + 6p3 ≥ v, p1 + 3p2 + 2p3 ≥ v, 4p1 + 2p2 + p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0.
- **Scheme (S p9).** M1 (3.1a): at least one correct expression in p1, p2, p3. A1 (1.1b): all three inequalities with v. B1 (1.1b): the condition on the sum of the probabilities. A1 (1.1b): full formulation with the words "maximise" and "subject to" and the non-negativity conditions.
- **Printed defect (S p9).** The typical solution ends p1, p2, p3 ≥ 1; it should be ≥ 0.

### (b)(i) 3 marks (printed on the question page as "(a)(i)")
- **Answer** (initial tableau):

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | −1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −1 | −3 | −2 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | −4 | −2 | −1 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Scheme (S p10).** M1 (3.1a): four slack variables in the headings. A1 (1.1b): two correct rows. A1 (1.1b): all rows. (It prints the headings S1 to S4 and P1 to P3 with capitals.)

### (b)(ii) 3 marks
- **Ask.** One iteration.
- **Steps.** Pivot column v; the three constraint rows with a 1 there all have ratio 0, so any of them may be the pivot row.
- **First constraint row (the scheme's tableau):**

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 2 | −1 | 4 | −1 | 1 | 0 | 0 | 0 |
| 0 | 0 | −1 | 0 | 5 | −1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Second constraint row (also valid):** rows (1, 0, −1, −3, −2, 0, 1, 0, 0 | 0), (0, 0, −2, 1, −4, 1, −1, 0, 0 | 0), (0, 1, −1, −3, −2, 0, 1, 0, 0 | 0), (0, 0, −3, 1, 1, 0, −1, 1, 0 | 0), (0, 0, 1, 1, 1, 0, 0, 0, 1 | 1).
- **Third constraint row (also valid):** rows (1, 0, −4, −2, −1, 0, 0, 1, 0 | 0), (0, 0, 1, 0, −5, 1, 0, −1, 0 | 0), (0, 0, 3, −1, −1, 0, 1, −1, 0 | 0), (0, 1, −4, −2, −1, 0, 0, 1, 0 | 0), (0, 0, 1, 1, 1, 0, 0, 0, 1 | 1).
- **Scheme (S p10).** M1 (3.1a): at least one non-pivot row correct. A1 (1.1b): at least three rows. A1 (1.1b): all rows. Silent on the other two pivot rows.

### (c)(i) 1 mark
- **Given.** Part of the final tableau: p1 = 0.25, p2 = 0.70, p3 = 0.05 (Q p13).
- **Scheme (S p11).** B1 (3.2a): that mixed strategy.

### (c)(ii) 1 mark
- **Steps.** Expected gain against each of R1, R2, R3 is 2.45, so the value is 2.45.
- **Scheme (S p11).** B1 (2.2a): 3 × 0.25 + 2 × 0.70 + 6 × 0.05 = 2.45.
- **Check (script).** Every tie choice reaches the optimum after four iterations, with value 49/20 and the same probabilities.

### (d) 2 marks
- **Ask.** The column player now always plays R2: how should the strategy change, and what is the best expected pay-off.
- **Answer.** Always play A2 (the largest entry in column R2); pay-off 3.
- **Scheme (S p11).** E1 (2.4): play A2 each time. E1 (3.2a): maximum expected pay-off 3.
- **Report.** None for any part.

## C-12 (10 marks) Bakery boxes: finish a graphical solution

**Given.** Daily 900 rolls, 600 teacakes, 450 croissants. Standard box: 12 rolls, 6 teacakes, 3 croissants, profit £2.50. Luxury box: 6, 6, 9, profit £2.00. A grid 0-160 by 0-180 with unlabelled axes shows one line from (0, 150) to (75, 0) (Q p14-15).

### (a)(i) 3 marks
- **Ask.** How the drawn line relates to the problem, defining variables.
- **Steps.** With x standard and y luxury boxes, the line is 2x + y = 150, the boundary of 12x + 6y ≤ 900 (rolls). The intercepts fix which axis is which (J).
- **Scheme (S p11).** B1 (3.3): two variables, at least one defined as "number of". B1 (1.1b): equation of the line or the rolls inequality (ACF). E1 (2.4): says clearly that the line is the boundary of the rolls constraint.

### (a)(ii) 6 marks
- **Ask.** Use the graph to find the maximum profit.
- **Steps.** Add x + y = 100 (teacakes, 6x + 6y ≤ 600) and x + 3y = 150 (croissants, 3x + 9y ≤ 450). Vertices (0, 0), (75, 0), (60, 30), (0, 50); the teacake line never bounds the region. P = 2.5x + 2y: 187.5, 210, 100. Maximum £210 at 60 standard and 30 luxury.
- **Scheme (S p12).** M1 (3.3): at least one non-trivial inequality from teacakes or croissants (PI; may be in (a)(i)). A1 (1.1b): correct lines for both, variables used consistently. A1F (1.1b): their feasible region (PI). M1 (1.1a): objective line or a vertex of their region (PI). A1 (1.1b): (60, 30) (PI). A1 (3.4): £210. The printed graph shows all three lines and FR.

### (b) 1 mark
- **Ask.** An assumption made in (a)(ii).
- **Scheme (S p13).** B1 (3.5b): a plausible assumption showing a limitation (demand, capacity, resources), for example that every box made is sold.
- **Report.** None for any part.

## C-13 (11 marks) Full graphical solution on a blank grid

**Given.** Brake kit: 5 hours, cost £500, profit £2000. Clutch kit: 3 hours, cost £200, profit £1000. Each month 2500 hours and £200 000 for costs; at least 100 of each kit (Q p16). A blank squared grid: no axes or scales (Q p17).

### (a) 8 marks
- **Ask.** Use a graphical method to find how many of each kit maximise monthly profit, showing how.
- **Steps.** x brake, y clutch. 5x + 3y ≤ 2500; 500x + 200y ≤ 200 000 (5x + 2y ≤ 2000); x ≥ 100; y ≥ 100. Maximise P = 2000x + 1000y (the cost is only a limit; the profit column is not reduced by it). Vertices (100, 100), (360, 100), (200, 500), (100, 666⅔): P = 300 000, 820 000, 900 000, 866 667. So 200 brake and 500 clutch kits (profit £900 000).
- **Scheme (S p14).** B1 (3.3): two variables, at least one defined as "number of". M1 (3.4): an inequality for time or cost (equalities condoned). A1 (1.1b): both correct. M1 (3.1b): two inequalities for the minimum of 100 (PI by graph). A1 (1.1b): lines x = 100 and y = 100 plotted. B1 (1.1b): lines 5x + 3y = 2500 and 5x + 2y = 2000 plotted. B1 (2.2a): their feasible region, labelled or shaded. R1 (3.2a): states an objective function or draws an objective line and gives the solution clearly in context (CAO; missing "each month" condoned).
- **Working expected.** Variables, inequalities, scaled axes, four lines, marked region, objective function or line, answer in words. The printed graph (S p15) runs x to 500 and y to 1000.
- **Bare answer (J).** 200 and 500 alone would earn little or nothing: the marks sit on the model and the graph.

### (b) 1 mark
- **Ask.** Why the company may not be able to make these numbers.
- **Scheme (S p15).** E1 (3.5b): a plausible reason in context, for example fewer than 2500 hours because workers are ill.

### (c) 2 marks
- **Ask.** For one month the minimum of 100 of each is dropped: does the answer change?
- **Answer.** No. At (200, 500) both are well above 100, so neither minimum is active; the new corner points (0, 833⅓) and (400, 0) give less (833 333 and 800 000).
- **Scheme (S p15).** M1 (2.4): neither minimum is active at the solution. A1 (2.2a): removing them has no effect on the maximum profit.
- **Report.** None for any part.

## C-14 (4 marks) Formulate: two kinds of cake

**Given.** Apple cake: 3 eggs, 100 g flour. Banana cake: 2 eggs, 150 g flour. 36 eggs, 1500 g flour; make as many cakes as possible (Q p18).

- **Ask.** Formulate, defining variables.
- **Answer.** x = number of apple cakes, y = number of banana cakes. Maximise P = x + y subject to 3x + 2y ≤ 36, 100x + 150y ≤ 1500, x, y ≥ 0, integers.
- **Scheme (S p16).** B1 (AO3.1b): both as **number of** cakes. M1 (AO1.1a): one correct non-trivial constraint (strict condoned). A1 (AO1.1b): both. A1 (AO2.5): complete, maximising x + y, all constraints fully correct; a missing integer condition is condoned.
- **Report (R p23).** "Many students" scored well; losses were no objective or no "maximise", or no non-negativity; a missing integer condition was condoned, though students should be encouraged to state it; "a significant number" scored zero by using variables for eggs and flour.
- **Note (script, not asked).** Integer maximum 13, at (10, 3) or (9, 4).

## C-15 (4 marks) An optimal tableau containing k

**Given.** A tableau stated to be optimal, columns P, x, y, z, r, s, value (Q p18):

| P | x | y | z | r | s | value |
|---|---|---|---|---|---|---|
| 1 | k² + k − 6 | 0 | 0 | k − 1 | 1 | 20 |
| 0 | 0 | 0 | 1 | 1.5 | 0 | 6 |
| 0 | 0 | 1 | 0 | 0 | 0.5 | 86 |

### (a) 3 marks
- **Ask.** The range of values of k.
- **Steps.** Optimal means no negative entry in the objective row: k² + k − 6 ≥ 0 gives k ≤ −3 or k ≥ 2; k − 1 ≥ 0 gives k ≥ 1. Together k ≥ 2.
- **Scheme (S p16).** M1 (AO3.1a): at least one correct inequality from the objective row (strict condoned). A1 (AO1.1b): both critical values of the quadratic (equals signs allowed). A1 (AO2.2a): both conditions together, k ≥ 2; strict not condoned.
- **Report (R p24).** "most students" used non-negativity and solved the quadratic; "a significant number" stopped there without using k ≥ 1; some used equals, reversed or strict signs.

### (b) 1 mark
- **Ask.** The value of s at the optimum. **Answer.** s = 0 (non-basic).
- **Scheme (S p16).** B1 (AO1.1b).
- **Report (R p24).** "the majority" correct; a common wrong answer was 20.

## C-16 (14 marks) Feasible region, then degrees of a graph (DD part (a); DA parts (b)-(c))

**Given.** 1 ≤ x ≤ 6, 1 ≤ y ≤ 6, y ≥ x, x + y ≤ 11. Figure 1 (grid 0-20) already shows x = 1, x = 6, y = 1, y = 6 and x + y = 11 (Q p18-19).

### (a)(i) 2 marks
- **Ask.** Complete Figure 1 to show the feasible region.
- **Steps.** Draw y = x. Region vertices (1, 1), (1, 6), (5, 6), (5.5, 5.5).
- **Scheme (S p17).** M1 (AO1.1a): draws y = x. A1 (AO1.1b): correct region labelled or shaded.
- **Report (R p24).** "The majority" scored 2; errors were the wrong region or no line y = x.

### (a)(ii) 2 marks
- **Ask.** Maximum of 5x + 4y.
- **Steps.** (5, 6) gives 49; (5.5, 5.5) gives 49.5. Maximum 49.5 (no integer condition at this stage).
- **Scheme (S p17).** M1 (AO1.1a): value at (5, 6) or (5.5, 5.5). A1 (AO1.1b): 49.5.
- **Report (R p24).** "Less than half" scored 2; mostly the wrong vertex; the best answers drew an objective line.

### (b) 5 marks
- **Given.** A simple connected graph with seven vertices of degrees 1, 2, 3, v, w, x, y (Q p19).
- **(i) 1 mark, why x ≥ 1 and y ≥ 1.** Connected, so no vertex has degree 0. Scheme (S p17): B1 (AO1.2), must say "connected". Report: "Nearly three quarters".
- **(ii) 1 mark, why x ≤ 6 and y ≤ 6.** Simple, so a vertex joins each of the other six at most once. Scheme (S p17): B1 (AO1.2), must say "simple". Report: "less than half".
- **(iii) 2 marks, why x + y ≤ 11.** If x = y = 6, two vertices each join all the others, so every other vertex has degree at least 2, but one has degree 1. So one of x, y is at most 5. Scheme (S p17): E1 (AO2.4) x and y cannot both be 6; R1 (AO2.1) completes the argument. Report: "Only 6%" scored both.
- **(iv) 1 mark, one more constraint.** x and y are integers. Scheme (S p17): B1 (AO3.5b). Report: "10%" scored it; errors were adding two inequalities or repeating one.

### (c)(i) 3 marks
- **Given.** G also has eight edges; the inequalities of (a)(i) apply; v + w = 4.
- **Ask.** All feasible values of x and y.
- **Steps.** Degree sum 16, so x + y = 16 − 6 − 4 = 6. With y ≥ x and integers: (1, 5), (2, 4), (3, 3). A search over all 8-edge graphs confirms each occurs (script).
- **Scheme (S p18).** M1 (AO2.2a): degree sum = 2 × 8 used to find x + y. M1 (AO2.2b): two correct pairs. A1 (AO1.1b): all three and no others (pairs as coordinates condoned).
- **Report (R p24).** "Only a third" scored any marks; most did not use the degree sum.

### (c)(ii) 2 marks
- **Given.** G is also semi-Eulerian. Figure 2 has seven unjoined points (Q p20).
- **Steps.** Exactly two odd degrees. 1 and 3 are odd, so v, w, x, y are even: v = w = 2 and (x, y) = (2, 4). Degrees 1, 2, 2, 2, 2, 3, 4.
- **Valid alternatives.** There are 11 different graphs (up to relabelling) with these properties (script); any one is correct. The scheme's drawing: the degree-4 vertex joins four others, which form two triangles with it in the drawing (one of them through the degree-3 vertex), and the degree-3 vertex carries a two-edge tail ending at the degree-1 vertex.
- **Scheme (S p18).** M1 (AO3.1): a connected graph with exactly 8 edges, or the degrees 1, 2, 2, 2, 2, 3, 4 listed or labelled. A1 (AO3.2a): a correct graph with those degrees; several answers, check by counting degrees.
- **Report (R p24).** "More than half" scored at least one; losses were mostly too few or too many edges.

## C-17 (8 marks) Full graphical solution from a context

**Given.** Pine table: 6 hours, £30 materials, £40 profit. Oak table: 10 hours, £70, £75. Each month 360 hours and £2100; at least 10 oak and at least as many pine as oak. A blank grid is on the next page (Q p20-21).

- **Ask.** By a graphical method, how many of each to make for greatest profit, showing how (one part, 8 marks).
- **Steps.** x pine, y oak. 6x + 10y ≤ 360; 30x + 70y ≤ 2100; y ≥ 10; x ≥ y. Maximise 40x + 75y. Vertices (10, 10), (43⅓, 10), (35, 15), (21, 21): 1150, 2483⅓, 2525, 2415. So 35 pine and 15 oak, £2525 (integers).
- **Scheme (S p19).** B1 (AO3.3): two variables, at least one as "number of". B1 (AO3.1b): cost inequality (PI). B1 (AO1.1b): labour inequality (PI). B1 (AO1.1b): the three wholesaler-group inequalities y ≤ x, y ≥ 10, x ≥ 0 (PI). B1 (AO1.1b): both lines plotted, 6x + 10y = 360 through (0, 36) and (60, 0) and 30x + 70y = 2100 through (0, 30) and (70, 0). B1 (AO1.1b): their y = x and y = 10 plotted accurately. B1 (AO2.2a): their region identified and labelled. A1 CAO (AO3.2a): optimal vertex used and the answer stated in context (objective line gradient −8/15; 35 pine, 15 oak; profit £2525 in brackets).
- **Note on the scheme figure (S p20).** A sketch marked "Not to scale", with the lines labelled, an objective line, and F marking the region.
- **Report.** None.

## C-18 (11 marks) Three variables: formulate and solve by Simplex

**Given.** Monitor: 3 hours, £40 components, £80 profit. Hard drive: 2 hours, £20, £35. Keyboard: 1 hour, £5, £15. 360 hours and £2500 a month. x, y, z of each (Q p22).

### (a) 3 marks
- **Answer.** 3x + 2y + z ≤ 360; 40x + 20y + 5z ≤ 2500 (8x + 4y + z ≤ 500); x ≥ 0; y ≥ 0; z ≥ 0.
- **Scheme (S p20).** B1 (AO3.1b): one non-trivial inequality. B1 (AO3.1b): the second. B1 (AO1.2): all three trivial ones.

### (b)(i) 6 marks
- **Ask.** How many of each to repair and sell. **The question names no method.**
- **Steps.** Maximise P = 80x + 35y + 15z.

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | −80 | −35 | −15 | 0 | 0 | 0 |
| 0 | 3 | 2 | 1 | 1 | 0 | 360 |
| 0 | 40 | 20 | 5 | 0 | 1 | 2500 |

Column x; ratios 120 and 62.5; pivot 40:

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 5 | −5 | 0 | 2 | 5000 |
| 0 | 0 | 1/2 | 5/8 | 1 | −3/40 | 345/2 |
| 0 | 1 | 1/2 | 1/8 | 0 | 1/40 | 125/2 |

Column z; ratios 276 and 500; pivot 5/8:

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 9 | 0 | 8 | 7/5 | 6380 |
| 0 | 0 | 4/5 | 1 | 8/5 | −3/25 | 276 |
| 0 | 1 | 2/5 | 0 | −1/5 | 1/25 | 28 |

So 28 monitors, 0 hard drives, 276 keyboards; profit £6380 (integers, so no rounding).
- **Valid alternatives (script).** Starting with column y or column z (not the most negative) reaches the same final objective row in two or three iterations (orders: y, x, z; y, z, x; z, x; z, y, x). Dividing the cost row by 5 first gives the same solution with t-column entries five times larger. A vertex calculation also gives (28, 0, 276).
- **Scheme (S p21).** M1 (AO3.1a): their inequalities as a tableau with two slack variables. A1 (AO1.1b): a correct pivot from their tableau. M1 (AO1.1a): their two non-pivot rows updated correctly. A1F (AO1.1b): the correct pivot in their new tableau. M1 (AO1.1a): their two non-pivot rows again. E1 (AO3.2a): their final tableau read correctly in context, provided the objective row is non-negative. The printed tableaux are the ones above, in decimals, with slacks s and t.
- **Bare answer (J).** Five of the six marks are for tableau work, so the numbers alone would get at most the last mark, and that one asks for a final tableau.

### (b)(ii) 1 mark
- **Answer.** No entry in the objective row is negative.
- **Scheme (S p21).** R1 (AO2.4): no further Simplex steps needed, because the objective row is non-negative.

### (b)(iii) 1 mark
- **Ask.** The shop receives none of one type: suggest a change to the problem.
- **Answer.** Add a minimum for hard drives, for example y ≥ 10.
- **Scheme (S p21).** E1 (AO3.4): a new inequality forcing at least some hard drives.
- **Check (script, not asked).** With y ≥ 10 the optimum is (24, 10, 268), profit £6290.
- **Report.** None for any part.
