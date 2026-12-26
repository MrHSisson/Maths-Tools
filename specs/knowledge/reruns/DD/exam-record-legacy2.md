# DD Linear programming: legacy exam record, set 2 (M-1 to M-39)

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

Sources: `L2.pdf` (questions, 37 pages) and `L2m.pdf` (mark schemes and examiner reports, 66 pages). Page numbers below are PDF page numbers: `Q p` = `L2.pdf`, `S p` = `L2m.pdf` scheme, `R p` = `L2m.pdf` report. Every page of both files was viewed as an image. `L2m.pdf` p1 is blank apart from the footer, p2-63 are schemes, p64-66 are reports.

Every entry was solved from the question pages before any scheme page was opened, by exact-fraction scripts (vertex enumeration, integer search, and Simplex following the stated or most negative pivot column). Judgements are marked (J). Questions are described, not copied. In tableaux and working, ∗ marks a pivot and × is multiplication.

**Series, year and level:** neither file prints a series, year, paper code or level beside any question. No entry can be dated from the pack. The reports refer to "A level" or "Advanced level" candidates (R p64-65, at M-6 and M-8) and to "previous specifications" (R p65, M-25).

**Scheme conventions:** `L2m.pdf` prints no general marking guidance and no key to its codes. Codes met: M1, m1, A1, A2, B1, B2, E1, e1, G2, A1F, B1F, B2F, B1ft, A1ft, M1ft, cao, sc. No assessment-objective codes. "Scheme silent" means the page says nothing on that point. Where no statement about a bare answer is recorded, the scheme gives none.

## Index of entries

39 entries, 550 marks (totals as printed on the question pages; each scheme total agrees). All 39 are linear programming; none belongs mainly to spanning trees, route inspection, travelling salesman or shortest path. Level (J): "AS" means no part needs DD3 or DD4 (Simplex, slack variables, tableaux); "A" means at least one does.

| ID | Marks | Q p | S p | R p | What is examined | Level (J) |
|---|---:|---|---|---|---|---|
| M-1 | 13 | 1-2 | 2-4 | 64 | three-variable formulation with percentages; fix one variable and solve graphically | AS |
| M-2 | 15 | 3 | 4-6 | 64 | formulate; graph; minimum and maximum income | AS |
| M-3 | 11 | 3 | 6-8 | 64 | initial tableau; full Simplex, three variables | A |
| M-4 | 18 | 4 | 9-11 | 64 | show inequalities; graph; all minimising integer points; range of a price | AS |
| M-5 | 17 | 4-5 | 11-13 | 64 | five inequalities; graph; objective line; new objective with integer optimum | AS |
| M-6 | 15 | 5 | 13-15 | 64 | show inequalities; graph; objective line; integer optimum | AS |
| M-7 | 17 | 6 | 15-16 | 64 | three variables reduced to two by an equality; graph; changed resource | AS |
| M-8 | 19 | 7-8 | 17-18 | 65 | inequalities; graph; objective line; new objective | AS |
| M-9 | 14 | 8 | 19-20 | 65 | show inequalities; graph; maximise | AS |
| M-10 | 15 | 8-9 | 20-22 | none | explain inequalities; graph; maximise; price that moves the optimum | AS |
| M-11 | 12 | 10 | 22-23 | none | read a tableau; one iteration; slack | A |
| M-12 | 15 | 10-11 | 23-25 | none | show inequalities; graph; two objectives, one with integer search | AS |
| M-13 | 17 | 12 | 25-26 | none | formulate; tableau; two iterations; interpret | A |
| M-14 | 16 | 13-15 | 27-28 | 65 | minimisation by graph; "3 for 2" offer | AS |
| M-15 | 16 | 15-16 | 28-29 | none | formulate; tableau; two iterations; interpret | A |
| M-16 | 15 | 16-17 | 29-31 | 65 | identify lines; vertex; solve; added percentage constraint | AS |
| M-17 | 15 | 17 | 31-32 | 65 | read initial tableau; two iterations; slack | A |
| M-18 | 15 | 18-19 | 32-33 | none | minimisation by graph; price giving two optimal vertices | AS |
| M-19 | 18 | 20 | 34-35 | 65 | transport model in two variables; minimise; whole-number price threshold | AS |
| M-20 | 8 | 21 | 36 | none | three-variable inequalities solved by algebra | AS |
| M-21 | 13 | 21-22 | 37-38 | none | one iteration; match tableaux to vertices; fewer iterations | A |
| M-22 | 18 | 22-23 | 38-40 | 65 | three variables; fix one; graph; free it again | AS |
| M-23 | 10 | 23-24 | 40-41 | 65 | one iteration; optimality; slack | A |
| M-24 | 16 | 24-25 | 41-42 | none | graph; two objectives, one with integer search | AS |
| M-25 | 14 | 26-28 | 43-44 | 65 | minimisation by graph; changed requirement found backwards | AS |
| M-26 | 14 | 28 | 44-45 | none | read inequalities from a tableau; two iterations | A |
| M-27 | 15 | 28-29 | 45-47 | 66 | inequalities; graph; minimum and maximum; all possible costs | AS |
| M-28 | 14 | 29-30 | 47-48 | 66 | formulate; read slacks; one iteration; solution | A |
| M-29 | 15 | 30-31 | 48-49 | none | graph; maximise a different quantity; equality condition | AS |
| M-30 | 9 | 32 | 50 | none | Simplex written as equations | A |
| M-31 | 12 | 32-33 | 50-51 | none | formulate with an equality; eliminate a variable; comment | AS |
| M-32 | 19 | 33 | 51-53 | 66 | formulate; graph; two objectives, one with integer search | AS |
| M-33 | 10 | 34 | 53-54 | none | recipes: formulate; graph; change a resource | AS |
| M-34 | 9 | 34 | 54-55 | none | slacks; one iteration; interpret | A |
| M-35 | 16 | 35 | 55-57 | 66 | formulate; graph; maximise; how far a percentage can rise | AS |
| M-36 | 12 | 35-36 | 57-58 | 66 | two iterations; interpret slacks at each stage | A |
| M-37 | 10 | 36 | 58-60 | 66 | two iterations | A |
| M-38 | 11 | 36 | 60-61 | 66 | graph; one iteration; link to the graph | A |
| M-39 | 12 | 36-37 | 62-63 | 66 | formulate; graph; meaning of slacks; practicality | A |

By level (J): AS 24 entries, A 15 entries. Reports exist for 24 entries; there is **no report** for M-10, M-11, M-12, M-13, M-15, M-18, M-20, M-21, M-24, M-26, M-29, M-30, M-31, M-33 or M-34.

## Where this record disagrees with the schemes (summary)

| ID | Point | Page |
|---|---|---|
| M-4(d) | Scheme gives S from £55 000 to £60 000; if the company really maximises profit only £55 000 works. | S p11 |
| M-5(d) | Scheme's integer points give £232.50 and £231; the true maximum is £233.50 at (7, 54). | S p13 |
| M-6(b) | Scheme's graph draws 3x + 3y = 40 as x + y = 15. | S p14 |
| M-14(a) | Scheme prints the screws inequality with 60 for 6000 and calls the hooks line "nails". | S p27 |
| M-23 | The printed tableau is not a possible Simplex tableau (u column holds 1 in two rows). | Q p23 |
| M-31(a) | Scheme omits the lounge constraint z ≥ 150, so x + y ≤ 350 is missing. | S p50-51 |
| M-38(b) | Scheme's alternative objective equation has 8/7 where 6/7 is correct. | S p61 |
| M-9(a) | Scheme prints 5x + y ≤ 75 for 5x + 3y ≤ 75. | S p19 |

---

## M-1 (13 marks) Restocking three types of car

**Given.** x hatchbacks, y sports cars, z estates. Hatchbacks more than sports cars and estates together; sports cars at most 15% of all cars; at least as many sports cars as estates; estates fewer than 60% of hatchbacks. Costs £8000, £12 000, £14 000. Minimise total cost C (Q p1).

### (a) 7 marks
- **Ask.** Formulate, with all coefficients integers.
- **Answer.** Minimise C = 8000x + 12000y + 14000z subject to x > y + z; 3x + 3z ≥ 17y; y ≥ z; 5z < 3x; x, y, z ≥ 0 integers.
- **Scheme (S p2).** B1: x > y + z. M1: y ≤ 15/100 (x + y + z). A1: 17y ≤ 3x + 3z (integer multiples allowed). B1: y ≥ z. M1: z < 3x/5. A1: 5z < 3x. B1: C = 8x + 12y + 14z. No mark is shown for "minimise", non-negativity or integers.
- **Printed defect (S p2).** C is given as 8x + 12y + 14z, which is in thousands of pounds, although the question defines the cost as £C.

### (b) 6 marks
- **Given.** Six sports cars are bought; a blank grid is printed (Q p2).
- **Ask.** Minimum total cost, by a graphical method.
- **Carries forward.** The inequalities of (a) with y = 6.
- **Steps.** x > z + 6; x + z ≥ 34; z ≤ 6; 5z < 3x. Axes x and z. C = 8000x + 14000z + 72 000. Corners of the region: (34, 0), (28, 6), and unbounded to the right. Cost at (34, 0) is £344 000; at (28, 6) it is £380 000. Answer 34 hatchbacks, 6 sports, 0 estates.
- **Scheme (S p3).** M1: substitutes y = 6 (x + z ≥ 34). A1F: at least two of z ≤ 6, 3x > 5z. G2: "one for each line" (the printed sketch has only x + z = 34 and z = 6; x > z + 6 is listed without a line). M1: considers extreme points (x = 34, z = 0). A1: £344 000, c.a.o.
- **Accepted alternative (S p4).** Algebraic route with no graph: z ≤ 6, x > 6 + z, 102 − 3z ≤ 3x, so x ≥ 28; examine the points from (28, 6) to (34, 0); marks B1, M1, A1, B1, M1, A1.
- **Printed defect (S p4).** The alternative prints "Minimum at (38 × 8) + (6 × 12)"; 34 × 8 is meant (the minimum is 344, in thousands). Its "x > 10" is right (3x > 5z at z = 6) but weaker than x ≥ 28.
- **Report (R p64).** "The majority" formed three-variable inequalities; "many" lacked percentage knowledge; weak simplification to integer coefficients. "Many" substituted y = 6, "very few" solutions were complete.

## M-2 (15 marks) Toy trains and prams

**Given.** x trains, y prams. Wheels 8 and 8 (7200 available); stickers 2 and 3 (2200); at least 300 of each and at least 800 toys; prices £20 and £25. Total income £T, both minimum and maximum wanted (Q p3).

### (a) 5 marks
- **Answer.** 8x + 8y ≤ 7200, 2x + 3y ≤ 2200, x ≥ 300, y ≥ 300, x + y ≥ 800, T = 20x + 25y.
- **Scheme (S p4).** The same list; 1 off for any extra, 1 off for strict inequalities. Three B1 codes are printed.
- **Printed defect (S p4).** Three B1 codes and a total reading "B15" for a 5-mark part.

### (b) 6 marks
- **Ask.** Diagram with feasible region and direction of objective line.
- **Steps.** Lines x + y = 900, 2x + 3y = 2200, x = 300, y = 300, x + y = 800. Pentagon with corners (500, 300), (600, 300), (500, 400), (300, 533⅓), (300, 500). Objective line gradient −4/5.
- **Scheme (S p5).** B1 each: x + y = 900; 2x + 3y = 2200; x = 300 and y = 300; x + y = 800; pentagonal region; objective line.

### (c) 4 marks
- **Steps.** T at corners: (500, 300) 17 500; (300, 500) 18 500; (300, 533⅓) 19 333⅓; (500, 400) 20 000; (600, 300) 19 500. Minimum £17 500, maximum £20 000.
- **Scheme (S p6).** M1: minimum at A (500, 300). M1: £17 500. M1: maximum at B (500, 400). A1: £20 000; c.a.o; method allowed even with a wrong graph. The scheme calls the maximum "I".
- **Report (R p64).** Graphs were pleasing; "some" did not identify the region, "a significant number" drew no objective line. Testing every vertex was accepted if minimum and maximum were clearly indicated.

## M-3 (11 marks) Three-variable Simplex

**Given.** Maximise P = 3x + 5y + 4z subject to 3x + 2y + z ≤ 24, 2x + y + 2z ≤ 20, x, y, z ≥ 0 (Q p3).

### (a) 2 marks
- **Answer.**

| P | x | y | z | s | t | value |
|---|---|---|---|---|---|---|
| 1 | −3 | −5 | −4 | 0 | 0 | 0 |
| 0 | 3 | 2∗ | 1 | 1 | 0 | 24 |
| 0 | 2 | 1 | 2 | 0 | 1 | 20 |

- **Scheme (S p6-7).** B1 B1. The first layout printed has columns x, y, z, r, s, P with the objective row last; the alternative layout is as above.
- **Printed defect (S p7).** The alternative layout shows codes B1 and B2 against a 2-mark total.

### (b) 9 marks
- **Steps.** y column (−5): ratios 24/2 = 12, 20/1 = 20; pivot 2. Then rows (1, 9/2, 0, −3/2, 5/2, 0 | 60), (0, 3/2, 1, 1/2, 1/2, 0 | 12), (0, 1/2, 0, 3/2, −1/2, 1 | 8). z column: ratios 24, 16/3; pivot 3/2. Then (1, 5, 0, 0, 2, 1 | 68), (0, 4/3, 1, 0, 2/3, −1/3 | 28/3), (0, 1/3, 0, 1, −1/3, 2/3 | 16/3). P = 68, x = 0, y = 28/3, z = 16/3. No ties.
- **Scheme (S p6-8).** M1: chooses pivot. m1 A1: makes zeros (or equivalent, c.a.o). M1: second pivot (z). m1 A1: makes zeros. M1: all positive, so optimal. A1F: P = 68 and x = 0, only if all positive. A1F: y = 28/3 and z = 16/3, both as fractions.
- **Accepted alternatives.** Integer row operations (2R2 − R1 and so on) giving a final tableau with P coefficient 2 and value 136, so P = 136/2 (S p6-7); or the unit-pivot layout (S p8).
- **Report (R p64).** "The majority" got the method marks but "many" made fraction slips. Integer working with fractional final answers is not penalised. "Some" chose the wrong pivot column first and then stopped with negatives still in the objective row.

## M-4 (18 marks) Houses and bungalows

**Given.** x houses, y bungalows. 12 to 16 dwellings, at least 4 of each. Plots 450 m² and 600 m²; floor areas 200 m² and 150 m². Land £50 per m², total at most £450 000; building £100 per m² of floor, total at most £300 000 (Q p4).

### (a) 5 marks
- **Ask.** Show 12 ≤ x + y ≤ 16, x ≥ 4, y ≥ 4, 3x + 4y ≤ 60, 4x + 3y ≤ 60.
- **Steps.** Land 22 500x + 30 000y ≤ 450 000; building 20 000x + 15 000y ≤ 300 000.
- **Scheme (S p9).** B1: x + y ≤ 16 and ≥ 12. B1: x ≥ 4, y ≥ 4. M1: method for land or build. A1: 3x + 4y ≤ 60. A1: 4x + 3y ≤ 60.
- **Report (R p64).** Explanations "very imprecise", especially strict or non-strict.

### (b) 5 marks
- **Steps.** Corners of the region: (4, 8), (4, 12), (12, 4), (8, 4). Both money constraints only touch it, at (4, 12) and (12, 4) (J).
- **Scheme (S p10).** B1 each: x + y = 12 and 16; x = 4 and y = 4; 3x + 4y = 60; 4x + 3y = 60; region.
- **Printed defect (S p10).** The legend reads "12 = x + y = 16" (inequality signs lost). The sketch also shows a line x = 12, which is not a given constraint.

### (c) 2 marks
- **Ask.** £10 000 profit per dwelling: the minimum sure profit and all pairs giving it.
- **Answer.** £120 000 at (4, 8), (5, 7), (6, 6), (7, 5), (8, 4).
- **Scheme (S p11).** B1: the five points. B1: £120 000.
- **Report (R p64).** All pairs were required, not some.

### (d) 6 marks
- **Ask.** Both types sell at £S; the company maximises profit and gets £190 000. Largest and smallest S.
- **Steps (this record).** Cost per house £42 500, per bungalow £45 000. Profit x(S − 42 500) + y(S − 45 000). For any S in this range the maximum over the region is at (12, 4) and equals 16S − 690 000, which rises with S, so it equals 190 000 only when S = 55 000.
- **Scheme (S p11).** M1: 190 000 = x(S − 42 500). A1: + y(S − 45 000). B1: uses (4, 8) and (12, 4). B1: S = 60 000 from (4, 8). A1: S = 55 000 from (12, 4). A1 (no text beside it).
- **Disagreement.** 60 000 and 55 000 are the extreme values of S for which **some** feasible point gives £190 000. At S = 60 000 the company could make £270 000 at (12, 4), so it would not be maximising. The wording "maximises" makes S unique (J). Treat the scheme's answer as what was credited.
- **Report (R p64).** "very demanding"; some perfect algebraic solutions.

## M-5 (17 marks) Cardigans and jumpers

**Given.** x cardigans, y jumpers per machinist per week. At least 5 and 20. Wool 3 and 3.5 ounces (210 available); buttons 6 and 2 (180); machine time 30 and 40 minutes, at least 20 hours (Q p4).

### (a) 4 marks
- **Answer.** x ≥ 5, y ≥ 20, 3x + 3.5y ≤ 210, 6x + 2y ≤ 180, 30x + 40y ≥ 1200. These are the five asked for.
- **Scheme (S p11).** B1: x ≥ 5 and y ≥ 20, both. B1: wool. B1: buttons, or equivalent. B1: time.

### (b) 5 marks
- **Steps.** Corners: (5, 26¼), (5, 55 5/7), (14, 48), (23⅓, 20), (13⅓, 20).
- **Scheme (S p12).** B1F scale. B1F: x = 5 and y = 20 lines. B2F: the other three lines (1 off each error). B1F: region correct and labelled.

### (c)(i) 2 marks
- **Answer.** Objective line P = 3x + 2.5y, for example 6x + 5y = 150.
- **Scheme (S p12).** M1: an objective line. A1: a correct one (parallel to 6x + 5y = 150).

### (c)(ii) 2 marks
- **Answer.** x = 14, y = 48, £162. **Scheme (S p12).** M1: (14, 48). A1: £162.

### (d) 4 marks
- **Ask.** Pay becomes £2.50 and £4.00; find the new maximum pay.
- **Steps (this record).** The continuous optimum is (5, 390/7 = 55.71), not integer. A search of all integer points in the region gives the maximum 233.50 at (7, 54) only. Check: wool 210, buttons 150, time 2370 minutes.
- **Scheme (S p13).** M1: line parallel to 5x + 8y = 120. M1: maximum at (5, 55.7), impossible. A1: (5, 55) gives £232.50; impossibility must be mentioned for full marks. A1: (6, 54) gives £231.
- **Disagreement (printed scheme error).** The scheme misses (7, 54), which is feasible and pays £233.50, more than both points it lists.
- **Report (R p64).** "only the better candidates" saw integers were needed; "many" kept 55.7 jumpers. Candidates should show points around the optimum before discarding any outside the region.

## M-6 (15 marks) Standard and luxury doors

**Given.** Machine A 90 minutes for each door, 20 hours a week; machine B 60 and 120 minutes, 25 hours. Profit £10 and £12 (Q p5).

### (a) 3 marks
- **Answer.** x, y ≥ 0; 90x + 90y ≤ 1200 gives 3x + 3y ≤ 40; 60x + 120y ≤ 1500 gives x + 2y ≤ 25.
- **Scheme (S p13).** B1: x, y ≥ 0 ("must be at least 0, real life"). B1: machine A. B1: machine B.
- **Report (R p64).** "a number" called x, y ≥ 0 trivial without relating them to the real situation.

### (b)(i) 5 marks
- **Steps.** Corners (0, 0), (0, 12½), (1⅔, 11⅔), (13⅓, 0).
- **Scheme (S p14).** B1: suitable scale. B2: two lines. B1: region. B1: excluding negatives.
- **Printed defect (S p14).** The sketch draws the machine A line from (0, 15) to (15, 0), which is x + y = 15; it should cross both axes at 13⅓. The point marked P is therefore also misplaced.

### (b)(ii) 3 marks
- **Answer.** Objective line 10x + 12y = constant; V = (1⅔, 11⅔).
- **Scheme (S p14).** M1 A1: objective line. B1: vertex.

### (b)(iii) 1 mark
- **Answer.** The vertex is not integer. **Scheme (S p14).** E1: coordinates of P (1⅔, 11⅔) must be integers.

### (b)(iv) 3 marks
- **Steps.** Integer search: (1, 12) gives £154, the unique maximum.
- **Scheme (S p15).** A1: considering points such as (1, 11) £142, (1, 12) £154. A1 cao: x = 1, y = 12, £154, with (2, 11) £152 and (2, 12) outside. Only two codes are printed for the 3 marks.
- **Report (R p64).** Suitable scale needed (some scales were so small that correct later parts became impossible), and the feasible region should be clearly indicated; (b)(iv) was challenging, with answers outside the region.

## M-7 (17 marks) Screws, nuts and bolts

**Given.** x screws, y nuts, z bolts. Making: 6, 4, 2 minutes, 4 hours a day. Cleaning: 30, 40, 60 seconds, 55 minutes a day (Q p6).

### (a) 3 marks
- **Answer.** 3x + 2y + z ≤ 120; 3x + 4y + 6z ≤ 330.
- **Scheme (S p15).** M1: 6x + 4y + 2z ≤ 240. A1: simplified. A1: cleaning, 3x + 4y + 6z ≤ 330.

### (b)(i) 2 marks
- **Ask.** With bolts equal to nuts, show x + y ≤ 40 and 3x + 10y ≤ 330.
- **Scheme (S p15).** M1: y = z giving 3x + 3y ≤ 120. A1: both results.

### (b)(ii) 4 marks
- **Steps.** Corners (0, 0), (0, 33), (10, 30), (40, 0).
- **Scheme (S p16).** B1 scale, B1 lines, B1 shading, B1 region marked.

### (b)(iii) 3 marks
- **Answer.** Total T = x + 2y (not x + y); objective line, optimal vertex (10, 30).
- **Scheme (S p16).** "Object line shown, T shown". No mark codes are printed beside this part.
- **Report (R p64).** "only the better candidates" used x + 2y; objective lines were often unlabelled.

### (b)(iv) 1 mark
- **Answer.** T = 70. **Scheme (S p16).** B1: x = 10, y = 30; then T = 70.

### (b)(v) 4 marks
- **Given.** Cleaning time 48 minutes.
- **Steps.** 3x + 10y ≤ 288; vertex (16, 24), integer; T = 64.
- **Scheme (S p16).** B1: 3x + 10y ≤ 288. M1 A1: intersection (16, 24). B1: 64.
- **Printed defect (S p16).** This part is labelled (c).
- **Report (R p64).** "a good discriminating request".

## M-8 (19 marks) Insurance policies

**Given.** x pension and y life policies a week. At least 3 of each; 60 and 20 minutes of explanation, 15 hours available; annual premium £600 and £120, total at least £4800; commission £48 and £36 (Q p7).

### (a)(i) 1 mark
- **Answer.** 60x + 20y ≤ 900, so 3x + y ≤ 45. **Scheme (S p17).** B1: using time.

### (a)(ii) 3 marks
- **Answer.** x ≥ 3, y ≥ 3, 5x + y ≥ 40.
- **Scheme (S p17).** B1 + B1: x ≥ 3, y ≥ 3. B1: 600x + 120y ≥ 4800 or simplified.
- **Report (R p65).** "a number" wrote two non-negativity inequalities here.

### (b)(i) 5 marks
- **Steps.** Quadrilateral with corners (3, 25), (3, 36), (14, 3), (7.4, 3).
- **Scheme (S p17).** B1 suitable scales. B1: x = 3, y = 3. B1F: 3x + y = 45. B1F: 5x + y = 40. B1F: correct quadrilateral.
- **Printed defect (S p17).** The sketch is inaccurate: its 5x + y = 40 line meets the x-axis near 9 instead of 8, and the circle marked E sits near y = 30, below the true vertex (3, 36).

### (b)(ii) 2 marks
- **Steps.** 48x + 36y = 576 is 4x + 3y = 48, through (12, 0) and (0, 16). Moving it outwards, the last vertex is (3, 36).
- **Scheme (S p18).** B1: line 4x + 3y = 48. B1: E marked.

### (c)(i) 2 marks
- **Answer.** x = 3, y = 36. **Scheme (S p18).** B1F + B1F, from their quadrilateral.

### (c)(ii) 1 mark
- **Answer.** £1440 × 45 = £64 800. **Scheme (S p18).** B1F.

### (d)(i) 2 marks
- **Given.** Commission becomes £90 and £18; she was paid £1170.
- **Steps.** 5x + y = 65 inside the region: (10, 15), (11, 10), (12, 5) (complete list).
- **Scheme (S p18).** M1: 90x + 18y = 1170, the three pairs listed. A1 cao: any correct pair.

### (d)(ii) 3 marks
- **Steps.** 90x + 18y at corners: (14, 3) £1314; (3, 36) £918; (3, 25) and (7.4, 3) £720.
- **Scheme (S p18).** B1F + B1F: x = 14, y = 3. B1 cao: £1314.
- **Report (R p65).** Later parts answered less well; scales too small "in some" cases; the feasible region must be clearly indicated.

## M-9 (14 marks) Car hire fleet

**Given.** x Alpha cars at £12 500, y Beta at £7500, £187 500 in total; at least 10 cars; yearly running £1000 and £2000, limit £29 000 (Q p8).

### (a) 3 marks
- **Ask.** Show x + y ≥ 10, 5x + 3y ≤ 75, x + 2y ≤ 29.
- **Scheme (S p19).** e1: cost 12 500x + 7500y ≤ 187 500 (note: "Equalities missing"). E1: insurance. E1: demand. "penalise by −1 once".
- **Printed defects (S p19).** The cost result is printed 5x + y ≤ 75; the first code is a lower-case e1.
- **Report (R p65).** The results had to be justified, not copied.

### (b)(i) 5 marks
- **Steps.** Corners (10, 0), (15, 0), (9, 10), (0, 14.5), (0, 10).
- **Scheme (S p19).** B1 suitable scales. B1 × 3 for the inequalities (printed with a corrupted multiplication sign). B1 region.
- **Report (R p65).** "some" did not indicate the region.

### (b)(ii) 3 marks
- **Answer.** Objective line P = 1200x + 1200y (parallel to x + y = constant); vertex (9, 10).
- **Scheme (S p20).** M1 A1: profit line. B1: vertex.

### (b)(iii) 3 marks
- **Answer.** x = 9, y = 10, £22 800.
- **Scheme (S p20).** B1: x, y. M1: 9 × 1200 + 10 × 1200. A1F: £22 800.

## M-10 (15 marks) Necklaces and bracelets

**Given.** Works up to 7 days; one necklace each working day and on some days also a bracelet; at most 10 items a week. x necklaces, y bracelets (Q p8).

### (a) 3 marks
- **Answer.** One necklace per working day gives 0 ≤ x ≤ 7; a bracelet only on a working day gives y ≤ x (so 0 ≤ y ≤ 7); also x + y ≤ 10.
- **Scheme (S p20).** B1: range of x, and likewise y. B1: y ≤ x with reason. B1: x + y ≤ 10.

### (b) 4 marks
- **Steps.** Corners (0, 0), (7, 0), (7, 3), (5, 5).
- **Scheme (S p21).** B1 B1 B1ft: one per boundary line, follow-through on the third. B1: region. The sketch shows y = x, x = 7, x + y = 10.

### (c)(i) 4 marks
- **Steps.** 20x + 10y at corners: 0, 140, 170, 150. So 7 necklaces and 3 bracelets.
- **Scheme (S p21).** M1: vertices or a profit line. A1: vertices. A1: maximum at (7, 3). B1: the sentence giving 3 bracelets.

### (c)(ii) 4 marks
- **Ask.** New bracelet price so that the best plan needs only 5 days; smallest price.
- **Steps.** 20x + By moves the optimum from (7, 3) to (5, 5) when B passes 20. At B = 20 the points (5, 5), (6, 4), (7, 3) all give £200.
- **Scheme (S p22).** M1: wants the maximum of 20x + By at (5, 5). A1: B < 20 gives (7, 3). M1: B ≥ 20 gives (5, 5). A1: at least £20.
- **Alternative (J).** At exactly £20 five days is one optimum among three; a price just above £20 makes it the only one.

## M-11 (12 marks) Read and finish a tableau

**Given.** Tableau, columns P, x, y, z, s, t, u, v, value: (1, −2, 0, 0, 2, 0, 0, 1 | 60), (0, −2, 0, 1, 1, 0, 0, −1 | 15), (0, 1, 0, 0, 2, 1, 0, 2 | 25), (0, 2, 0, 0, −1, 0, 1, 1 | 40), (0, 1, 1, 0, 0, 0, 0, 4 | 30) (Q p10).

### (a) 1 mark
- **Answer.** Slack variables. **Scheme (S p22).** B1.

### (b) 1 mark
- **Answer.** 4. **Scheme (S p22).** B1.

### (c) 5 marks
- **Steps.** x column (−2): ratios 25/1 = 25, 40/2 = 20, 30/1 = 30; pivot 2 in the fourth row. No tie.

| P | x | y | z | s | t | u | v | value |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 1 | 0 | 1 | 2 | 100 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 | 55 |
| 0 | 0 | 0 | 0 | 5/2 | 1 | −1/2 | 3/2 | 5 |
| 0 | 1 | 0 | 0 | −1/2 | 0 | 1/2 | 1/2 | 20 |
| 0 | 0 | 1 | 0 | 1/2 | 0 | −1/2 | 7/2 | 10 |

- **Scheme (S p22).** M1 A1: choice of pivot and making it 1. M1 A1: row operations. A1.

### (d) 3 marks
- **Answer.** No negative entry in the objective row; P = 100 at x = 20, y = 10, z = 55.
- **Scheme (S p23).** B1: no negatives in top row. B1ft: P = 100. B1ft: x, y, z.

### (e) 2 marks
- **Answer.** s = u = v = 0, t = 5; one inequality has slack.
- **Scheme (S p23).** B1: values. B1: one.

## M-12 (15 marks) Two pizza bases

**Given.** x Romano (150 g flour, 50 g butter, 1 egg), y Sardino (300 g, 20 g, 1 egg). 7.5 kg flour, 1 kg butter, 30 eggs (Q p10).

### (a) 3 marks
- **Answer.** x + 2y ≤ 50, 5x + 2y ≤ 100, x + y ≤ 30.
- **Scheme (S p23).** B1 each: flour, butter, eggs.

### (b) 4 marks
- **Steps.** Corners (0, 0), (20, 0), (13⅓, 16⅔), (10, 20), (0, 25).
- **Scheme (S p24).** B1ft (no description beside it), B1ft one per line, B1ft region.
- **Printed defect (S p24).** Three mark codes are printed for this 4-mark part.

### (c) 4 marks
- **Given.** Profit £1 and £1.50.
- **Steps.** At corners: 20, 38⅓, 40, 37.5. Make 10 Romano and 20 Sardino.
- **Scheme (S p24).** M1: vertices or profit lines. A1: the five vertices. A1: maximum at (10, 20). B1: the statement of 20 Sardinos.

### (d) 4 marks
- **Given.** Profit £2 and £1.50.
- **Steps.** Continuous optimum (13⅓, 16⅔) = £51⅔, not integer. Integer search: (13, 17) with £51.50, the unique best.
- **Scheme (S p24-25).** M1: maximum of 2x + 1.5y. A1: reached at (13⅓, 16⅔) but fractions of a pizza are impractical. M1: searches nearby integer points. A1: (13, 17).
- **Printed defect (S p24).** The scheme's labels are shifted: the question's (c) has no label and its (d) is labelled (c) and then (d).

## M-13 (17 marks) Three painkillers

**Given.** Batches x, y, z. Ingredient use (aspirin, bupro, codeine): (1, 1, 3), (2, 1, 6), (1, 1, 2); available 60, 55, 140; profit £15, £10, £10. Table printed with columns by ingredient (Q p12).

### (a) 3 marks
- **Answer.** Maximise P = 15x + 10y + 10z subject to x + 2y + z ≤ 60, x + y + z ≤ 55, 3x + 6y + 2z ≤ 140, x, y, z ≥ 0.
- **Scheme (S p25).** B1: objective. B1: one inequality. B1: the other two.

### (b) 2 marks
- **Answer.** Rows (0, 1, 1, 1, 0, 1, 0 | 55) and (0, 3, 6, 2, 0, 0, 1 | 140) under the two printed rows (columns P, x, y, z, s, t, u).
- **Scheme (S p25).** B1: coefficients of x, y, z. B1: slacks.

### (c) 5 marks
- **Given.** The question directs increasing z (not the most negative column).
- **Steps.** Ratios 60, 55, 70; pivot 1 in the second constraint row.

| P | x | y | z | s | t | u | value |
|---|---|---|---|---|---|---|---|
| 1 | −5 | 0 | 0 | 0 | 10 | 0 | 550 |
| 0 | 0 | 1 | 0 | 1 | −1 | 0 | 5 |
| 0 | 1 | 1 | 1 | 0 | 1 | 0 | 55 |
| 0 | 1 | 4 | 0 | 0 | −2 | 1 | 30 |

- **Scheme (S p26).** M1 A1: pivot. M1 A1: row operations. A1.

### (d) 4 marks
- **Steps.** x column: ratios 55, 30; pivot 1 in the third constraint row. Rows (1, 0, 20, 0, 0, 0, 5 | 700), (0, 0, 1, 0, 1, −1, 0 | 5), (0, 0, −3, 1, 0, 3, −1 | 25), (0, 1, 4, 0, 0, −2, 1 | 30).
- **Scheme (S p26).** M1 A1.
- **Printed defect (S p26).** Only M1 A1 (2 codes) against 4 marks.

### (e) 3 marks
- **Answer.** £700 with 30, 0 and 25 batches; people who want Yourelax get none.
- **Also optimal (added at synthesis, not in the scheme).** x = 140/3, y = 0, z = 0 also gives 700 (t is non-basic with a zero objective entry), so the whole edge to (30, 0, 25) is optimal; nine whole-number plans give £700, (30, 0, 25), (32, 0, 22), ... (46, 0, 1).
- **Scheme (S p26).** B1ft: £700. B1ft: the batches. B1: a reason such as no Yourelax is made.

## M-14 (16 marks) Mixed packs of nails, screws and hooks

**Given.** Pack X: 1000 nails, 1500 screws, 500 hooks, £6. Pack Y: 100 of each, £1. Needs 5000, 6000, 3000 (Q p13).

### (a) 4 marks
- **Answer.** 10x + y ≥ 50 (shown), 15x + y ≥ 60, 5x + y ≥ 30.
- **Scheme (S p27).** B1: nails. A1: screws unsimplified. A1: 15x + y ≥ 60. A1: hooks, 5x + y ≥ 30.
- **Printed defects (S p27).** The screws line reads 1500x + 100y ≥ 60 (should be 6000); the hooks line is headed "enough nails".

### (b) 5 marks
- **Steps.** Region above all three lines; corners (0, 60), (2, 30), (4, 10), (6, 0).
- **Scheme (S p27).** B1 B1 B1: one per line. M1 A1: feasible region.
- **Report (R p65).** "a minority" took the wrong region.

### (c) 4 marks
- **Steps.** C = 6x + y at corners: 60, 42, 34, 36. So 4 X packs and 10 Y packs, £34 (unique integer minimum).
- **Scheme (S p27).** M1: vertex check or lines and gradients. A1 A1: (4, 10), value 34. B1: statement. Special case B2 for the correct answer alone (printed "sc B2 for cao").

### (d) 3 marks
- **Given.** Three identical packs for the price of two.
- **Steps (this record).** Cost = 6(x − floor(x/3)) + (y − floor(y/3)). Integer search: unique minimum £24 at (6, 0).
- **Scheme (S p28).** M1: checks a vertex under the offer. A1 B1: minimum at (6, 0), £24, buy 6 X packs only. Its note says strictly this is a two-thirds price, giving multiples of 3.
- **Note (J).** A flat two-thirds price would not move the optimum from (4, 10); the change comes from the offer only applying to complete threes.

## M-15 (16 marks) Stools, armchairs and settees

**Given.** Components (A, B, C): stool (2, 1, 2), armchair (1, 1, 3), settee (2, 1, 3); available 110, 60, 140; profit £20, £10, £30 (Q p15).

### (a) 3 marks
- **Answer.** Maximise P = 20x + 10y + 30z subject to 2x + y + 2z ≤ 110, x + y + z ≤ 60, 2x + 3y + 3z ≤ 140, x, y, z ≥ 0.
- **Scheme (S p28).** M1: objective. A1: first constraint and non-negativity. A1: other two.

### (b) 2 marks
- **Answer.** Rows (0, 1, 1, 1, 0, 1, 0 | 60) and (0, 2, 3, 3, 0, 0, 1 | 140) under the two printed rows.
- **Scheme (S p28).** M1 A1.

### (c) 5 marks
- **Given.** Increase x (not the most negative column).
- **Steps.** Ratios 55, 60, 70; pivot 2 in the first constraint row. Rows (1, 0, 0, −10, 10, 0, 0 | 1100), (0, 1, 1/2, 1, 1/2, 0, 0 | 55), (0, 0, 1/2, 0, −1/2, 1, 0 | 5), (0, 0, 2, 1, −1, 0, 1 | 30).
- **Scheme (S p29).** M1 A1: pivot made 1. M1: subtracting rows. A1. A1.

### (d) 3 marks
- **Steps.** z column: ratios 55, 30 (the middle row has 0); pivot 1 in the third constraint row. Rows (1, 0, 20, 0, 0, 0, 10 | 1400), (0, 1, −3/2, 0, 3/2, 0, −1 | 25), (0, 0, 1/2, 0, −1/2, 1, 0 | 5), (0, 0, 2, 1, −1, 0, 1 | 30).
- **Scheme (S p29).** M1 A1 A1 (ft noted).
- **Printed defect (S p29).** The circle drawn on this tableau is round a −1 in the s column, not on a pivot.

### (e) 3 marks
- **Answer.** 25 stools, 0 armchairs, 30 settees; impractical, since buyers would want armchairs to match.
- **Also optimal (added at synthesis, not in the scheme).** x = 0, y = 0, z = 140/3 also gives 1400 (s is non-basic with a zero objective entry), so the whole edge to (25, 0, 30) is optimal; nine whole-number plans give £1400, (1, 0, 46), (4, 0, 44), ... (25, 0, 30).
- **Scheme (S p29).** M1ft A1ft B1: numbers and a comment.

## M-16 (15 marks) Two tractors

**Given.** Maximise P = 2x + 3y with x, y ≥ 0, x + 2y ≤ 30, 3x + 2y ≤ 42, x + y ≤ 16; sketch with Lines 1, 2, 3 and vertices O, A, B, C, D (Q p16).

### (a) 2 marks
- **Answer.** From the sketch: Line 1 is 3x + 2y = 42 (steepest), Line 2 is x + 2y = 30, Line 3 is x + y = 16.
- **Printed defect (Q p16).** The sketch is not to scale: C is drawn near (8, 8.5) instead of (10, 6), and Line 3 meets the x axis near 17 instead of 16 (Line 1 meets the y axis close to 21, within reading accuracy).
- **Scheme (S p29).** B1: one. B1: the other two.

### (b) 3 marks
- **Answer.** C = (10, 6).
- **Scheme (S p30).** B1: the pair of equations. A1: either coordinate. A1: (10, 6) (or lines and gradients).

### (c) 4 marks
- **Given.** O (0, 0), A (0, 15), B (2, 14), D (14, 0) (Q p17).
- **Steps.** P: 0, 45, 46, 38, 28. So 2 Xtremes and 14 Yltras, P = 46.
- **Scheme (S p30).** M1: tries the vertices. A1 A1: maximum at (2, 14). A1: 46 with the numbers of each.
- **Report (R p65).** "most" got (a) to (c); the common error was finding (2, 14) without stating the practical conclusion.

### (d)(i) 2 marks
- **Ask.** At most 20% of tractors are Yltras: show 4y ≤ x.
- **Scheme (S p30).** M1: y ≤ 0.2(x + y). A1: 4y ≤ x.

### (d)(ii) 4 marks
- **Steps.** New corners (0, 0), (14, 0), (12, 3); P at (12, 3) = 33. 12 Xtremes, 3 Yltras.
- **Scheme (S p31).** M1: the new line crosses the boundary. A1: at (12, 3). M1: maximum there. A1: the numbers.
- **Report (R p65).** "most found this rather hard".

## M-17 (15 marks) Three-variable tableau

**Given.** Initial tableau, columns P, x, y, z, s, t, u: (1, −3, −2, −2, 0, 0, 0 | 0), (0, 1, 1, 1, 1, 0, 0 | 80), (0, 2, 2, 1, 0, 1, 0 | 150), (0, 2, 3, 3, 0, 0, 1 | 180) (Q p17).

### (a) 1 mark
- **Answer.** P = 3x + 2y + 2z. **Scheme (S p31).** B1.

### (b)(i) 5 marks
- **Steps.** x column: ratios 80, 75, 90; pivot 2 in the second constraint row. Rows (1, 0, 1, −1/2, 0, 3/2, 0 | 225), (0, 0, 0, 1/2, 1, −1/2, 0 | 5), (0, 1, 1, 1/2, 0, 1/2, 0 | 75), (0, 0, 1, 2, 0, −1, 1 | 30).
- **Scheme (S p31).** M1 A1: choice of pivot and making it 1. M1 A1 A1: row operations.

### (b)(ii) 1 mark
- **Answer.** The objective row still has a negative (−1/2). **Scheme (S p31).** B1.

### (c) 4 marks
- **Steps.** z column: ratios 10, 150, 15; pivot 1/2 in the first constraint row. Rows (1, 0, 1, 0, 1, 1, 0 | 230), (0, 0, 0, 1, 2, −1, 0 | 10), (0, 1, 1, 0, −1, 1, 0 | 70), (0, 0, 1, 0, −4, 1, 1 | 10).
- **Scheme (S p32).** M1 A1 A1 A1.

### (d) 2 marks
- **Answer.** P = 230 at (70, 0, 10). **Scheme (S p32).** B1ft B1ft ("ft near misses").

### (e) 2 marks
- **Answer.** u = 10, so 2x + 3y + 3z ≤ 180 has slack.
- **Scheme (S p32).** M1: u ≠ 0 (or test each inequality). A1: the inequality.
- **Report (R p65).** Numbers were kept easy; "a pleasing number" could interpret them.

## M-18 (15 marks) Vitamin tablets

**Given.** Xtravim: 3, 1, 1 mg of vitamins A, B, C, 2p. Yeasty: 1, 4, 1 mg, 5p. Daily minimum 15, 20, 11 mg (Q p18-19).

### (a) 3 marks
- **Answer.** 3x + y ≥ 15 (shown), x + 4y ≥ 20, x + y ≥ 11.
- **Scheme (S p32).** B1 each.

### (b) 4 marks
- **Steps.** Corners (0, 15), (2, 9), (8, 3), (20, 0), region unbounded above.
- **Scheme (S p33).** B1ft B1ft B1ft: one per line. B1: region marked.

### (c)(i) 4 marks
- **Steps.** 2x + 5y at corners: 75, 49, 31, 40. So 8 Xtravim and 3 Yeasty (31p).
- **Scheme (S p33).** M1: vertices (or a cost line). A1. A1: minimum at (8, 3). B1.

### (c)(ii) 4 marks
- **Ask.** Mail-order price p of Xtravim such that the old mixture and Xtravim alone both give the new minimum.
- **Steps.** 8p + 15 = 20p, so p = 1.25 (pence). At that price both cost 25p and other corners cost more.
- **Scheme (S p33).** M1 A1: minimum at two vertices, one with y = 0. M1: cost line parallel to the edge from (8, 3) to (20, 0). A1: 1.25p.

## M-19 (18 marks) Road, rail and sea

**Given.** 1000 cases: x by road, y by rail, the rest by sea. Sea at least 10% and at most 50%, and at most double the road number. Costs £50, £55, £25 (Q p20).

### (a) 3 marks
- **Answer.** Sea = 1000 − x − y; 100 ≤ 1000 − x − y ≤ 500 gives 500 ≤ x + y ≤ 900; 1000 − x − y ≤ 2x gives 3x + y ≥ 1000.
- **Scheme (S p34).** B1 B1 B1.
- **Printed defects (S p34).** One inequality sign prints as a pound sign; the last line has lost the x ("1000 − − y ≤ 2x").
- **Report (R p65).** "many" did not see the sea number; the later inequalities were given so they could continue.

### (b) 5 marks
- **Steps.** Corners A (50, 850), B (250, 250), C (500, 0), D (900, 0).
- **Scheme (S p34).** M1 A1: axes. A1 A1: three lines. A1: region.
- **Report (R p65).** "surprisingly many" did not draw the three lines.

### (c)(i) 1 mark
- **Answer.** 50x + 55y + 25(1000 − x − y) = 25x + 30y + 25 000. **Scheme (S p35).** B1.

### (c)(ii) 4 marks
- **Steps.** T at corners: A 51 750, B 38 750, C 37 500, D 47 500. £37 500: 500 road, 0 rail, 500 sea.
- **Scheme (S p35).** M1: vertex check or cost lines. A1: at C (500, 0). A1: 37 500. B1: 500, 0, 500.

### (c)(iii) 5 marks
- **Ask.** Largest whole-number rail price R at which most cases go by rail.
- **Steps.** T = 25x + (R − 25)y + 25 000. Only A has rail as the majority. A beats B when 600(R − 25) < 5000, R < 33⅓ (and A beats C for R < 38.2). So R = 33.
- **Scheme (S p35).** M1: new cost. A1: simplified. B1: A is the only vertex with y ≥ 500. A1: compare gradient with AB, 25/(R − 25) > 3, R < 33⅓, R = 33.
- **Printed defect (S p35).** Four codes are printed against 5 marks.
- **Report (R p65).** "only a minority" succeeded in (c), including this "discriminating" final part.

## M-20 (8 marks) Three sofas

**Given.** c, d, e sofas; at least 20 of each; 20, 20, 30 hours, 2000 hours a week; at most half are of the third type (Q p21).

### (a) 3 marks
- **Answer.** c, d, e ≥ 20; 2c + 2d + 3e ≤ 200; e ≤ (c + d + e)/2.
- **Scheme (S p36).** B1 B1 B1 ("No need for simplification").

### (b) 2 marks
- **Answer.** The half condition gives e ≤ c + d, so 2e ≤ 2(c + d); the hours give 2(c + d) ≤ 200 − 3e.
- **Scheme (S p36).** M1 A1.
- **Printed defect (S p36).** The note to M1 stops mid-sentence.

### (c) 3 marks
- **Answer.** 2e ≤ 200 − 3e gives e ≤ 40; at e = 40, c + d = 40, so c = d = 20.
- **Scheme (S p36).** B1: e ≤ 40. M1 A1: c = d = 20.

## M-21 (13 marks) Tableaux and vertices

**Given.** Initial T0, columns P, x, y, s, t, u: (1, −1, −2, 0, 0, 0 | 0), (0, −1, 1, 1, 0, 0 | 5), (0, 1, 1, 0, 1, 0 | 15), (0, 1, −3, 0, 0, 1 | 3). T1: (1, 0, −5, 0, 0, 1 | 3), (0, 0, −2, 1, 0, 1 | 8), (0, 0, 4, 0, 1, −1 | 12), (0, 1, −3, 0, 0, 1 | 3) (Q p21).

### (a)(i) 5 marks
- **Steps.** y column: only the second constraint row is positive (ratio 3); pivot 4.

| P | x | y | s | t | u | value |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 5/4 | −1/4 | 18 |
| 0 | 0 | 0 | 1 | 1/2 | 1/2 | 14 |
| 0 | 0 | 1 | 0 | 1/4 | −1/4 | 3 |
| 0 | 1 | 0 | 0 | 3/4 | 1/4 | 12 |

- **Scheme (S p37).** B1: choice of pivot. B1: pivot made 1. M1 A1 A1: row operations.

### (a)(ii) 1 mark
- **Answer.** u has −1/4 in the objective row. **Scheme (S p37).** B1: still a negative in the top row.

### (b)(i) 2 marks
- **Given.** T3: (1, 0, 0, 1/2, 3/2, 0 | 25), (0, 0, 0, 2, 1, 1 | 28), (0, 0, 1, 1/2, 1/2, 0 | 10), (0, 1, 0, −1/2, 1/2, 0 | 5) (Q p22).
- **Answer.** P = 25 at (5, 10). **Scheme (S p38).** B1 B1.

### (b)(ii) 3 marks
- **Given.** Sketch with O, A (on the y-axis), B, C, D (on the x-axis).
- **Answer.** T0 = O (0, 0); T1 = D (3, 0); T2 = C (12, 3); T3 = B (5, 10).
- **Scheme (S p38).** B1: any two. B1: another. B1: another.

### (b)(iii) 2 marks
- **Answer.** Choose the y column first (the most negative entry): O to A (0, 5), then A to B. Two iterations (checked).
- **Scheme (S p38).** M1 A1: start by pivoting in the y column.

## M-22 (18 marks) Hampers

**Given.** x tins (300 g, £4), y pots (100 g, £3), z jars (200 g, £1); at most 11 items and 2200 g (Q p22).

### (a) 2 marks
- **Answer.** x + y + z ≤ 11; 3x + y + 2z ≤ 22. **Scheme (S p38).** B1 B1 (or each in grams; the printed "× 100" has a corrupted sign).

### (b) 1 mark
- **Answer.** P = 4x + 3y + z. **Scheme (S p38).** B1.

### (c) 3 marks
- **Ask.** With exactly one jar, show the problem is P = 4x + 3y + 1 with x + y ≤ 10 and one more inequality.
- **Answer.** z = 1; the other is 3x + y ≤ 20.
- **Scheme (S p39).** B1: both the profit and x + y ≤ 10 justified. M1 A1: 3x + y ≤ 20.
- **Report (R p65).** A mark was often lost by not justifying the two given expressions.

### (d) 8 marks
- **Steps.** Corners (0, 0), (6⅔, 0), (5, 5), (0, 10). P: 1, 27⅔, 36, 31. Five tins and five pots, £36.
- **Scheme (S p39).** M A1 A1 A1ft: axes and general, each line, region (the first code is printed without a number). M1: three vertices or lines 4x + 3y = C. A1: (5, 5). B1: £36. B1: 5 and 5.

### (e) 4 marks
- **Steps (this record).** Integer search over x, y, z: unique maximum £38 at (5, 6, 0). The continuous optimum is (5.5, 5.5, 0) at £38.50, not integer.
- **Scheme (S p40).** M1: try z = 0. A1: x + y ≤ 11, 3x + y ≤ 22. M1: maximise 4x + 3y. A1: x = 5, y = 6, £38.
- **Report (R p65).** Performance "very mixed"; the last part discriminated.

## M-23 (10 marks) One more iteration with four slacks

**Given.** Columns P, x, y, z, s, t, u, v: (1, 0, 0, −4, 2, 1, 0, 0 | 43), (0, 1, 0, −4, 1, −1, 0, 0 | 17), (0, 0, 1, 2, 0, 2, 0, 0 | 26), (0, 0, 0, 4, −1, 1, 1, 0 | 36), (0, 0, 0, 1, 1, 2, 1, 1 | 10) (Q p23).

### (a) 5 marks
- **Steps.** z column: ratios 26/2 = 13, 36/4 = 9, 10/1 = 10; pivot 4 in the third constraint row.

| P | x | y | z | s | t | u | v | value |
|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 1 | 2 | 1 | 0 | 79 |
| 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 53 |
| 0 | 0 | 1 | 0 | 1/2 | 3/2 | −1/2 | 0 | 8 |
| 0 | 0 | 0 | 1 | −1/4 | 1/4 | 1/4 | 0 | 9 |
| 0 | 0 | 0 | 0 | 5/4 | 7/4 | 3/4 | 1 | 1 |

- **Scheme (S p40).** M1 A1: choice of pivot and reducing it to 1. M1: zeros elsewhere. A1 A1.
- **Printed defect (Q p23, checked at zoom; script).** The u column has 1 in both the third and the fourth constraint rows, so u is not basic in one row: z = s = t = 0 would give u = 36 and v = −26. With 0 for the last row's u entry the tableau would be valid. The pivot, P = 79, (53, 8, 9) and v = 1 are unaffected (that row's new u entry would be −1/4, not 3/4). Do not reuse it as a model.
- **Report (R p65).** The common mistake was the wrong pivot; "Some" did not compare the three ratios and take the lowest.

### (b) 3 marks
- **Answer.** No negative in the objective row; P = 79 at x = 53, y = 8, z = 9.
- **Scheme (S p41).** B1. B1ft: 79. B1: values.

### (c) 2 marks
- **Answer.** Four inequalities; one (the v one) has slack.
- **Scheme (S p41).** B1 B1.

## M-24 (16 marks) Two loaves

**Given.** x cottage (500 g flour, 50 g butter), y farmhouse (300 g, 150 g); 4.5 kg flour, 1.5 kg butter; at most 12 loaves (Q p24).

### (a)(i) 3 marks
- **Answer.** 5x + 3y ≤ 45 (shown); x + 3y ≤ 30.
- **Scheme (S p41).** B1: 500x + 300y ≤ 4500. M1: 50x + 150y ≤ 1500. A1: x + 3y ≤ 30.

### (a)(ii) 1 mark
- **Answer.** x + y ≤ 12. **Scheme (S p41).** B1.

### (b) 4 marks
- **Steps.** Corners (0, 0), (9, 0), (4.5, 7.5), (3, 9), (0, 10).
- **Scheme (S p42).** B1 for each line and B1 for the region.

### (c) 4 marks
- **Steps.** 30x + 60y: 0, 270, 585, 630, 600. Three cottage, nine farmhouse (£6.30).
- **Scheme (S p42).** M1: vertices (or lines, gradients). A1ft A1ft: maximum at (3, 9) ("ft first A1 A1 on sensible regions"). A1: statement.

### (d) 4 marks
- **Given.** Cottage profit becomes 90p.
- **Steps.** Continuous optimum (4.5, 7.5) = 855p, not integer. Integer maximum 840p at **two** points, (4, 8) and (6, 5).
- **Scheme (S p42).** M1/A1: maximum at (4.5, 7.5). M1 A1: nearby integer points give 840p at (4, 8) (and at (6, 5)).

## M-25 (14 marks) Mixed boxes of bricks

**Given.** Need 6000 red, 9000 blue, 12 000 green. Xtra box: 100, 200, 300; Ybuild box: 200, 100, 100. Axes supplied on a separate page (Q p26-28).

### (a) 3 marks
- **Answer.** x + 2y ≥ 60, 2x + y ≥ 90, 3x + y ≥ 120.
- **Scheme (S p43).** M1. A1: any one. A1: other two. Simplification not necessary.

### (b) 4 marks
- **Steps.** Corners (0, 120), (30, 30), (40, 10), (60, 0).
- **Scheme (S p43).** M1 A1 A1 A1: one line, other two, region.
- **Report (R p65).** "many" labelled the wrong region as feasible.

### (c) 4 marks
- **Steps.** x + y at corners: 120, 60, 50, 60. Minimum 50 boxes (at (40, 10)).
- **Scheme (S p43).** M1 A1: objective lines drawn or vertex calculations, full method needed. B1: (40, 10). B1: 50.
- **Report (R p65).** "very few" gave a systematic method for minimising x + y.

### (d) 3 marks
- **Ask.** More red bricks are needed and the minimum is now 55 boxes: how many of each.
- **Steps.** The red line moves out to meet 2x + y = 90 where x + y = 55: (35, 20). That corresponds to 7500 red bricks.
- **Scheme (S p44).** M1: any sensible method. A1 A1: 35 Xtra, 20 Ybuild.
- **Note (J; script).** (35, 20) is the only answer if the boxes may be fractional, or if the new red line is taken to pass exactly through the new vertex (7500 red bricks). With whole boxes the minimum is also 55 for any red requirement from 7201 to 7400 bricks, and then other plans work too: (36, 19), and up to 7300 also (37, 18). The question does not say how many more bricks are needed.

## M-26 (14 marks) Read a tableau, two iterations

**Given.** Columns P, x, y, s, t, u: (1, −2, −3, 0, 0, 0 | 0), (0, 1, 2, 1, 0, 0 | 20), (0, 1, 1, 0, 1, 0 | 11), (0, 4, 1, 0, 0, 1 | 23) (Q p28).

### (a) 3 marks
- **Answer.** x + 2y ≤ 20, x + y ≤ 11, 4x + y ≤ 23; P = 2x + 3y.
- **Scheme (S p44).** M1 A1: inequalities. B1: objective (with the third).

### (b) 6 marks
- **Steps.** Increase y: ratios 10, 11, 23; pivot 2. Rows (1, −1/2, 0, 3/2, 0, 0 | 30), (0, 1/2, 1, 1/2, 0, 0 | 10), (0, 1/2, 0, −1/2, 1, 0 | 1), (0, 7/2, 0, −1/2, 0, 1 | 13). Point (0, 10); x still has −1/2.
- **Scheme (S p44).** M1: pivot at 2. M1 M1 A1: pivot made 1, entries made 0, c.a.o. A1ft: the point. B1: still a negative in the top row.

### (c) 5 marks
- **Steps.** x column: ratios 20, 2, 26/7; pivot 1/2 in the second constraint row. Rows (1, 0, 0, 1, 1, 0 | 31), (0, 0, 1, 1, −1, 0 | 9), (0, 1, 0, −1, 2, 0 | 2), (0, 0, 0, 3, −7, 1 | 6). P = 31 at (2, 9); s = t = 0, u = 6.
- **Scheme (S p45).** M1 A1 A1ft: tableau. B1: maximum 31 at (2, 9). B1: slack values.

## M-27 (15 marks) Two kinds of fish

**Given.** At least 2 of the first kind; at least as many of the second as the first; between 6 and 10 fish (Q p28).

### (a) 3 marks
- **Answer.** x ≥ 2, y ≥ x, 6 ≤ x + y ≤ 10.
- **Scheme (S p45).** M1: 2 ≤ x ≤ y. A1 A1: 6 ≤ x + y ≤ 10.

### (b) 6 marks
- **Steps.** Corners (2, 4), (3, 3), (5, 5), (2, 8).
- **Scheme (S p46).** M1: axes. A1 × 4: four lines, followed through from sensible answers. A1: region.

### (c) 4 marks
- **Given.** £2 and £4 each.
- **Steps.** (2, 4) £20, (3, 3) £18, (5, 5) £30, (2, 8) £36. Minimum £18, maximum £36.
- **Scheme (S p46-47).** B1: C = 2x + 4y. M1: cost line or vertices. A1: the four values. B1: both £18 and £36.

### (d) 2 marks
- **Answer.** £18, £20, £22, ..., £36 (every even number; confirmed by listing all 14 integer points).
- **Scheme (S p47).** M1: integers from 18 to 36. A1: only the even ones, listed.
- **Report (R p66).** "very well done on the whole"; "sometimes after a lot of wasteful effort". Writing a point (2, 8) as 2x + 8y was common, not penalised.

## M-28 (14 marks) Three items, three stages

**Given.** Hours per item at stages 1 to 3: X (1, 1, 0), Y (12, 2, 3), Z (4, 1, 2); available 100, 40, 30. Profit £10, £40, £40 (Q p29).

### (a) 3 marks
- **Answer.** x + 12y + 4z ≤ 100, x + 2y + z ≤ 40, 3y + 2z ≤ 30. **Scheme (S p47).** M1 A1 A1.

### (b) 1 mark
- **Answer.** P = 10x + 40y + 40z. **Scheme (S p47).** B1.

### (c)(i) 2 marks
- **Given.** Columns P, x, y, z, s, t, u: (1, 0, −20, −30, 0, 1, 0 | 400), (0, 0, 10, 3, 1, −1, 0 | 60), (0, 1, 2, 1, 0, 1, 0 | 40), (0, 0, 3, 2, 0, 0, 1 | 30).
- **Answer.** s = 60, t = 0, u = 30. **Scheme (S p47).** M1 A1.
- **Printed defect (Q p29).** The t entry of the objective row is printed 1; it should be 10 (from P = 10x + 40y + 40z, adding 10 times the x pivot row). The values asked for are unaffected.
- **Report (R p66).** The most common error: reading s and u but not seeing t = 0.

### (c)(ii) 1 mark
- **Answer.** Negative entries remain in the objective row. **Scheme (S p47).** B1.

### (c)(iii) 4 marks
- **Given.** Pivot in the z column. Ratios 20, 40, 15; pivot 2 in the last row.
- **Answer.** Rows (1, 0, 25, 0, 0, 10, 15 | 850), (0, 0, 11/2, 0, 1, −1, −3/2 | 15), (0, 1, 1/2, 0, 0, 1, −1/2 | 25), (0, 0, 3/2, 1, 0, 0, 1/2 | 15).
- **Scheme (S p48).** M1 M1 A1 A1: pivot and rows. Its printed table carries the question's wrong entry on (objective row t = 1 for 10).

### (c)(iv) 3 marks
- **Answer.** £850 with 25, 0 and 15 items (s = 15, t = u = 0).
- **Scheme (S p48).** B1: £850. B1 B1: (25, 0, 15). Slack values are not asked for by the scheme.
- **Report (R p66).** Attempts were very good, including the row arithmetic.

## M-29 (15 marks) Jam and jelly

**Given.** Jam recipe (2 jars): 0.5 kg strawberries, 1 kg sugar, 1 lemon. Jelly recipe (10 jars): 6 kg, 7 kg, 2 lemons. Stock 45 kg, 60 kg, 40 (Q p30).

### (a) 3 marks
- **Answer.** ½x + 6y ≤ 45 (explained as strawberries), x + 7y ≤ 60, x + 2y ≤ 40.
- **Scheme (S p48).** B1: explanation. B1 B1: the two others.
- **Printed defect (S p48).** The explanation says "sugar" where strawberries are meant.

### (b) 4 marks
- **Steps.** Corners (0, 0), (40, 0), (32, 4), (18, 6), (0, 7.5).
- **Scheme (S p49).** B1 each line, B1 region.

### (c) 4 marks
- **Ask.** Most jars that might be needed.
- **Steps.** Jars 2x + 10y: 80, 104, 96, 75. Maximum 104 at (32, 4).
- **Scheme (S p49).** M1 A1: vertices (or a sliding line). M1: jars = 2x + 10y. A1: 104.
- **Printed defect (S p49).** The sliding line is given as J = 4x + 10y; it should be 2x + 10y.

### (d) 4 marks
- **Given.** Equal numbers of jars of jam and jelly.
- **Steps.** 2x = 10y, x = 5y; the line leaves the region at (25, 5) on x + 7y = 60: 50 jars of each.
- **Scheme (S p49).** M1: 2x = 10y. M1: y = 0.2x. M1: leaves at (25, 5). A1: 50 of each.

## M-30 (9 marks) Simplex written as equations

**Given.** Maximise 9x + 10y subject to x + y ≤ 20, 3x + 2y ≤ 48, x, y ≥ 0 (Q p32).

### (a) 2 marks
- **Answer.** x + y + s = 20, 3x + 2y + t = 48. **Scheme (S p50).** M1 A1.

### (b) 3 marks
- **Steps.** Increase x: ratios 20, 16; second equation. x = 16 − (2/3)y − (1/3)t; P = 144 + 4y − 3t; (1/3)y + s − (1/3)t = 4; x + (2/3)y + (1/3)t = 16.
- **Scheme (S p50).** M1/A2: bring in x, giving the lines above.

### (c) 4 marks
- **Given.** After two further iterations: P = 200 − 10s − x, x + y + s = 20, x − 2s + t = 8.
- **Answer.** (i) Raising x or s from zero lowers P. (ii) x = 0, y = 20, P = 200 (s = 0, t = 8). (iii) One iteration if y is increased first (checked).
- **Scheme (S p50).** B1: negative coefficients of s and x in the objective. B1 B1: P = 200 at (0, 20). B1: one iteration.

## M-31 (12 marks) Hotel ground floor

**Given.** Restaurant, bar and lounge share 500 m². Profit per night £0.75 and £1 per m² (restaurant, bar). Refurbishing £1250, £1000, £800 per m², total £500 000. Lounge at least 150 m² (Q p32-33).

### (a) 6 + 1 + 3 marks
- **Ask.** Three-variable formulation (6); why it is not easily solved graphically (1); eliminate the lounge variable (3). No solving.
- **Answer.** x, y, z = areas of restaurant, bar, lounge in m². Maximise 0.75x + y subject to x + y + z = 500, 1250x + 1000y + 800z ≤ 500 000, z ≥ 150, x, y ≥ 0. Three variables would need a three-dimensional picture. With z = 500 − x − y: 9x + 4y ≤ 2000 and x + y ≤ 350, x, y ≥ 0.
- **Scheme (S p50-51).** M1 A1: variable definitions. B1: maximise 0.75x + y. B1: x + y + z = 500 ("≤" accepted). A1: 1250x + 1000y + 800z ≤ 500 000, reducing to 450x + 200y ≤ 100 000. Codes are printed for only 5 of the 10 marks of (a), 7 of the question's 12.
- **Printed defects (S p51).** z ≥ 150 and x + y ≤ 350 do not appear; no answer is given for the graphical explanation; the substitution is printed as "9500 − x − y" (should be 500 − x − y).

### (b) 2 marks
- **Ask.** How a staff-number limit differs from the other constraints, and why it cannot be modelled.
- **Scheme (S p51).** B1 ("integer"): staff come in whole numbers. B1: for instance half a person in each of two rooms becomes two people.
- **Printed defect (S p51).** Labelled (d). The question's total of 12 is printed beside it.
- **Note (J).** The staff number is a step function of area (rounded up), so it is not linear; the question's "proportional to the floor area" ignores the rounding that the scheme relies on.

## M-32 (19 marks) Pans and crockery

**Given.** Crockery sets at least twice pan sets; at most 28 sets; weights 1 and 2 kg, at most 50 kg (Q p33).

### (a) 4 marks
- **Answer.** x pans, y crockery: y ≥ 2x, x + y ≤ 28, x + 2y ≤ 50.
- **Scheme (S p51).** M1: variables. A1 A1 A1.

### (b) 5 marks
- **Steps.** Corners (0, 0), (0, 25), (6, 22), (9⅓, 18⅔).
- **Scheme (S p52).** M1 A1: axes and shading. A1 A1 A1: lines.

### (c) 5 marks
- **Given.** £2 and £3.
- **Steps.** 2x + 3y: 75, 78, 74⅔. Six pan sets, 22 crockery sets, £78.
- **Scheme (S p52).** B1 M1: P = 2x + 3y, profit line or vertex method. A1: the middle vertex B. A1: x = 6, y = 22. B1: £78.

### (d) 5 marks
- **Given.** Pan profit £4.
- **Steps.** Continuous optimum (9⅓, 18⅔); integer optimum (9, 19), £93, unique.
- **Scheme (S p53).** B1: P = 4x + 3y. M1 A1: C = (9⅓, 18⅔). M1 A1: best integer solution (9, 19).
- **Report (R p66).** "the most disappointing responses"; attempts sketchy.

## M-33 (10 marks) Pancakes and Yorkshire puddings

**Given.** 1 kg flour, 2.4 l milk, 15 eggs. 8 pancakes use 100 g, 300 ml, 2 eggs; 6 puddings use 100 g, 200 ml, 1 egg. As many items as possible (Q p34).

### (a) 3 marks
- **Answer.** With x, y batches: maximise N = 8x + 6y subject to x + y ≤ 10, 3x + 2y ≤ 24, 2x + y ≤ 15, x, y ≥ 0.
- **Accepted alternative (J).** Variables as numbers of items (X = 8x, Y = 6y) give the same optimum (32, 36).
- **Scheme (S p53).** B1: objective. B2: constraints (1 off each error).
- **Printed defect (S p53).** The egg inequality sign prints as a pound sign.

### (b) 6 marks
- **Steps.** Corners (0, 10) 60, (4, 6) 68, (6, 3) 66, (7.5, 0) 60. Four pancake batches and six pudding batches, 68 items.
- **Scheme (S p54).** M1: clear axes. A2: constraint lines (1 off each error or omission). B1: shading. M1: valid method for a vertex. A1: 68 items, c.a.o. (the two batch numbers are shown with these two codes).
- **Note.** The scheme sketch shades the feasible region itself (S p54).

### (c) 1 mark
- **Answer.** No change: the optimum uses 2 × 4 + 6 = 14 eggs. **Scheme (S p54).** B1 c.a.o.

## M-34 (9 marks) One iteration and interpretation

**Given.** Maximise P = x + y subject to 4x + 5y ≤ 20, 3x + 2y ≤ 12, x, y ≥ 0 (Q p34).

### (a) 2 marks
- **Answer.** 4x + 5y + s = 20, 3x + 2y + t = 12. **Scheme (S p54).** M1 A1.

### (b) 4 marks
- **Steps.** Increase x: ratios 5, 4; second equation. P = 4 + (1/3)y − (1/3)t; (7/3)y + s − (4/3)t = 4; x + (2/3)y + (1/3)t = 4.
- **Scheme (S p55).** M1: determining the pivot. A1 A1 A1: the three equations. A tableau is not printed.

### (c) 3 marks
- **Answer.** P = 4 at (4, 0); s = 4, so 4 units of the first resource are unused; t = 0, so the second is fully used. Not optimal yet (the optimum is 32/7 at (20/7, 12/7)).
- **Scheme (S p55).** B1ft: P = 4 at (4, 0). B1: s = 4, slack in the first. B1: t = 0, second tight (follow through).

## M-35 (16 marks) Language courses

**Given.** x French (1 tutorial hour), y German (2 hours); 250 hours; at least 50% German; at most 150 students (Q p35).

### (a) 3 marks
- **Answer.** German at least half means y ≥ x; x + y ≤ 150; x + 2y ≤ 250.
- **Scheme (S p55).** B1: the equivalence. B1 B1.
- **Printed defect (Q p35).** The condition to be explained prints as "x, < y": a stray comma and a strict sign where ≤ is meant.

### (b) 5 marks
- **Steps.** Corners (0, 0), (75, 75), (50, 100), (0, 125).
- **Scheme (S p56).** M1 A1: shading and so on. A1 A1 A1: lines.
- **Report (R p66).** "many" drew only two of the three lines.

### (c) 5 marks
- **Given.** £1000 French, £1500 German.
- **Steps.** 187 500, 200 000, 187 500. 50 French, 100 German, £200 000.
- **Scheme (S p56).** B1: objective (may be implied). M1 A1: profit line or vertex check. B1: (50, 100). B1: £200 000.

### (d) 3 marks
- **Ask.** Highest German proportion that keeps that income.
- **Steps.** (50, 100) stays feasible up to 100/150 = 66⅔%.
- **Scheme (S p57).** M1: replace y = x by y = kx; no effect until (50, 100) falls below the line. A1: 66⅔% there. A1: can increase to 66⅔%. Correct answer with no working is allowed marks.
- **Report (R p66).** The last part discriminated.

## M-36 (12 marks) Two iterations and slack meanings

**Given.** Maximise P = 300x + 200y subject to 3x + y ≤ 3000 (resource 1), 6x + 5y ≤ 12 000 (resource 2), x, y ≥ 0 (Q p35).

### (a) 2 marks, (b) 6 marks, (c) 2 marks
- **Answer (a).** 3x + y + s = 3000, 6x + 5y + t = 12 000.
- **Steps (b), most negative column.** x (−300): ratios 1000, 2000; pivot 3. Rows (1, 0, −100, 100, 0 | 300 000), (0, 1, 1/3, 1/3, 0 | 1000), (0, 0, 3, −2, 1 | 6000). y: ratios 3000, 2000; pivot 3. Rows (1, 0, 0, 100/3, 100/3 | 500 000), (0, 1, 0, 5/9, −1/9 | 1000/3), (0, 0, 1, −2/3, 1/3 | 2000).
- **Also valid.** y first: ratios 3000, 2400; pivot 5: (1, −60, 0, 0, 40 | 480 000), (0, 9/5, 0, 1, −1/5 | 600), (0, 6/5, 1, 0, 1/5 | 2400); then x with pivot 9/5 gives the same final tableau.
- **Answer (c).** x = 333⅓, y = 2000.
- **Scheme (S p57-58).** Marked together as 10: B2: slacks and initial tableau. M1: pivot choice. A2: pivot (1 off each error). M1. A2. M1: answer. A1: clearly stated. Both pivot orders are printed; the solution need not be tabular. Objective row decimals 33.33 are printed for 100/3.

### (d) 2 marks
- **Answer.** Unused resource 1: 3000, then 0, 0 (x first) or 600, 0 (y first). Unused resource 2: 12 000, then 6000, 0 or 0, 0.
- **Scheme (S p58).** B1 B1: these sequences; the initial values are not needed explicitly.
- **Report (R p66).** "The vast majority" solved graphically and omitted (a), (b) and (d).

## M-37 (10 marks) Two iterations, y first

**Given.** Maximise 9x + 10y subject to x + y ≤ 20, 4x + 5y ≤ 94, x, y ≥ 0 (Q p36).

### (a) 2 marks
- **Answer.** x + y + s = 20, 4x + 5y + t = 94. **Scheme (S p58).** M1 A1.

### (b)(i) 3 marks and (b)(ii) 5 marks
- **Steps.** y: ratios 20, 18.8; pivot 5. Rows (1, −1, 0, 0, 2 | 188), (0, 1/5, 0, 1, −1/5 | 6/5), (0, 4/5, 1, 0, 1/5 | 94/5). x: ratios 6, 23.5; pivot 1/5. Rows (1, 0, 0, 5, 1 | 194), (0, 1, 0, 5, −1 | 6), (0, 0, 1, −4, 1 | 14). P = 194 at (6, 14).
- **Scheme (S p59-60).** Marked as 8: M1: first pivot. A2 (1 off each error). M1: second pivot. A2. B1 B1: P = 194 at (6, 14). Equations and tableau forms are both printed. Starting with x instead is allowed with one mark off.
- **Printed defect (S p59).** One line of the alternative prints T for t.
- **Report (R p66).** Those using the simplex tableau generally did better than those using what the report calls the simplex method (read here as equations, J); it calls the tableau approach preferable and this a recurrent theme.

## M-38 (11 marks) Graph, one iteration, link

**Given.** Maximise P = x + 2y subject to 3x + 17y ≤ 170, 7x + 8y ≤ 175 (no x, y ≥ 0 printed in (a)) (Q p36).

### (a) 5 marks
- **Steps.** With x, y ≥ 0 (J): corners (0, 0) 0, (25, 0) 25, (17, 7) 31, (0, 10) 20. Maximum 31 at (17, 7).
- **Scheme (S p60).** B1: scales and labels. B1 B1: lines. B1: shading. B1: solution.
- **Printed defect (Q p36).** Non-negativity is missing from the printed problem; without it the graphical region is unbounded below and to the left, although the maximum is still at (17, 7).

### (b) 5 marks
- **Steps.** From x = y = 0. y column (most negative): ratios 10, 175/8; pivot 17. P − (11/17)x + (2/17)s = 20; (3/17)x + y + (1/17)s = 10; (95/17)x − (8/17)s + t = 95. Point (0, 10).
- **Also valid.** x first: ratios 170/3, 25; pivot 7. P − (6/7)y + (1/7)t = 25; (95/7)y + s − (3/7)t = 95; x + (8/7)y + (1/7)t = 25. Point (25, 0).
- **Scheme (S p61).** M1: scaling. A1: pivoting on 17y. A2 (1 off each error). B1: (0, 10). Or M1, A1 (pivoting 7x), A2, B1: (25, 0).
- **Printed defect (S p61).** The alternative objective equation has 8/7 where 6/7 is correct.
- **Report (R p66).** (a) very well done; "Far fewer" managed the iteration; "Few" could identify the point.

### (c) 1 mark
- **Answer.** Both slacks are 0. **Scheme (S p61).** B1.

## M-39 (12 marks) Chairs and tables

**Given.** £10 000 for materials, £20 a chair and £100 a table; 1950 craftsman hours, 4 and 15; prices £80 and £350; maximise income (Q p36).

### (a) 3 marks
- **Answer.** Maximise 80c + 350t subject to 20c + 100t ≤ 10 000, 4c + 15t ≤ 1950, c, t ≥ 0 integers.
- **Scheme (S p62).** B1: "Max 80c + 350t". B1: materials. B1: hours (c, t ≥ 0 listed; integers not mentioned).
- **Printed defect (Q p36).** The material cost of a chair is printed "20 of materials", without the £.
- **Report (R p66).** "maximise" was often omitted.

### (b) 6 marks
- **Steps.** Corners (0, 0), (487.5, 0), (450, 10), (0, 100). Income 39 000, 39 500, 35 000. 450 chairs and 10 tables, £39 500.
- **Scheme (S p62).** B1: axes labelled and scaled. B1: finance line. B1: hours line. B1: shading. M1: method for optimising (as indicated or by income lines). A1: 450 and 10.
- **Report (R p66).** Often no justification for choosing (450, 10).

### (c) 2 marks
- **Answer.** The slacks are the unspent money and unused craftsman hours; both 0.
- **Scheme (S p63).** B1: both zero. B1 (no text beside it).
- **Report (R p66).** Good explanations were rare.

### (d) 1 mark
- **Answer.** 45 chairs to each table is unlikely to sell.
- **Scheme (S p63).** B1: too many chairs per table, or a reasonable alternative such as lack of tables.

## Not read

Nothing: all 37 question pages and all 66 scheme and report pages were viewed. Printed sketch graphs in the schemes are small and low-resolution; their lines were compared with the equations at viewing size, with closer zooms only at M-6, M-8, M-22, M-38 and where a symbol was in doubt.
