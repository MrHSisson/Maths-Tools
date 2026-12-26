# DD textbook cases

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

Sources: C4 (Cambridge ch.4, PDF pages 1-29), H3 (Hodder ch.3). Oxford (O14, O30) is in cases-oxford.md. Page numbers for C4 are PDF pages; for H3 they are printed page numbers (printed pp43-57 = PDF pages 1-15). Every row is one worked example, activity or exercise question, or one lettered part of it where the parts are split (so C4 has 72 rows for 62 items); no rows are merged. Textbook questions carry no marks. "Found" is this pass's own solution (by hand and by script with exact fractions); for worked examples it says whether the printed working agrees. Defect codes are listed in books-notes.md. Matrices and tableaux are written row by row, rows separated by " / "; a tableau is objective row first and right-hand value last. Clause numbers are a judgement (J). DD1 and DD2 are AS and A level; DD3 and DD4 (Simplex) are A level only (specification and AS pages).

## C4 (Cambridge)

### Before you start

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 before-you-start Q1 p1-2 | DD2 | 2x+y ≤ 8, y ≥ x, x ≥ 0 | Shade the solution set | GCSE recall | Same region reused in WE4.7 | Triangle (0,0), (0,8), (8/3,8/3). No answer printed here |
| C4 before-you-start Q2 p2 | DD2 | 2x+y = 8, y = x | Solve | GCSE recall | Vertex finding | x = y = 8/3 |

### Section 1: formulating constrained optimisation problems

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 WE4.1 p3 | DD1 | Ferry: standard car 5 m, 2 t, £3; large car 6 m, 4 t, £5; limits 50 m and 25 t | a variables; b objective; c constraints | Integer numbers of cars | Two resource limits plus integrality | Agrees: max P = 3x+5y; 5x+6y ≤ 50, 2x+4y ≤ 25, x,y ≥ 0, integers |
| C4 WE4.2 p3-4 | DD2 | Constraints of WE4.1 | Sketch the feasible region | Unwanted side shaded | Graph only, no optimising | Agrees: vertices (0,0), (10,0), (25/4,25/8), (0,25/4) |
| C4 WE4.3 p4-5 | DD1 | Two lunch deals, £4 (1 roll, 1 fruit, 1 water) and £3 (1 sandwich, 2 fruit); 100 fruit, 50 water, filling for 30 rolls or 50 sandwiches | Formulate | Integers | "Either/or" resource written as x/30 + y/50 ≤ 1 | Agrees: max 4x+3y; x+2y ≤ 100, x ≤ 50, 5x+3y ≤ 150. Not asked: optimum (0,50), 150; the fruit and water limits are redundant |
| C4 WE4.4 p5 | DD1 | 40 m²; vegetables at least 10 m²; flowers at least twice the vegetables; rest turfed; £4, £5, £3 per m² | Formulate | Minimise cost; third quantity eliminated | Minimisation; ratio constraint | Constraints agree (x ≥ 10, y ≥ 2x, x+y ≤ 40). Objective is 120+x+2y, printed 120−x+2y (C4-D2). Not asked: optimum (10,20), cost £170 |
| C4 WE4.5 p5-6 | DD1 | 2500 calories a day with percentage bands; two kinds of vegetable portion | Formulate the minimum number of portions | Integers | Percentage constraints | x ≤ 6.25 agrees. The carbohydrate constraint is 80x+60y ≥ 312.5 (4x+3y ≥ 15.625); the y is missing in print (C4-D1). Not asked: integer minimum 4 portions at (4,0) |
| C4 WE4.6a p6-7 | DD1 | 20 hours; specialist 5 points per hour, general 1, sleep 0.2; at least 60% of study on general; sleep at least 2 h | Formulate | Three variables | Percentage of a sum of variables | Agrees: max 5x+y+0.2z; x+y+z ≤ 20, 3x−2y ≤ 0, z ≥ 2, x,y ≥ 0 |
| C4 WE4.6b p6-7 | DD1 | As a, all non-study time slept | Reformulate in two variables | z = 20−x−y | Eliminating a variable by an equality | Agrees: max 4.8x+0.8y+4; 3x−2y ≤ 0, x+y ≤ 18. Not asked: optimum (7.2,10.8), 47.2 |
| C4 Ex4A Q1 p7 | DD1 | Coffee x litres, tea y litres; coffee more than three times tea | Which point is feasible (multiple choice) | Strict inequality x > 3y | Ratio wording | Both (20,4) and (200,60) satisfy it (C4-D3) |
| C4 Ex4A Q2 p7 | DD2 | x+y ≤ 4, x−y ≥ 1, x,y ≥ 0 | Which point is not in the region (multiple choice) | - | Point testing | Both (3,2) and (2,2) are outside (C4-D4) |
| C4 Ex4A Q3 p7 | DD2 | x ≥ 10, y ≥ 2x, x+y ≤ 40, x,y ≥ 0 | Graph the region | - | The WE4.4 region | Triangle (10,20), (10,30), (40/3,80/3) |
| C4 Ex4A Q4 p7-8 | DD1 | Mixing and finishing, one item at a time: X 20 and 30 min, Y 40 and 15 min; profit £25 and £30; maximise daily profit | a variables; b formulate | - | Time limits from single machines | The length of the working day is not given, so the right-hand sides cannot be written (C4-D5). With T minutes: 20x+40y ≤ T, 30x+15y ≤ T, max 25x+30y, x,y ≥ 0 integers. If T = 1440 (J) optimum (40,16), £1480 |
| C4 Ex4A Q5 p8 | DD1 | Table of five dry ingredients per litre for two energy drinks, with stocks 500, 270, 400, 1000, 250 g | Formulate; maximise total volume | - | Table input, five constraints | max x+y; 20x+30y ≤ 500, 15x+12y ≤ 270, 25x ≤ 400, 5x+24y ≤ 1000, 10x+6y ≤ 250, x,y ≥ 0 |
| C4 Ex4A Q6 p8 | DD2 | Q5 | Exact vertices of the region | - | Exact fractions | (0,0), (16,0), (16,5/2), (10,10), (0,50/3). Not asked: maximum 20 litres at (10,10) |
| C4 Ex4A Q7 p8 | DD2 | Q5 | a which constraints are redundant; b show algebraically | - | Redundancy proof | 5x+24y ≤ 1000 and 10x+6y ≤ 250. From 20x+30y ≤ 500: 5x+24y ≤ 400−11x ≤ 400. From 15x+12y ≤ 270: 10x+6y = (2/3)(15x+12y)−2y ≤ 180 |
| C4 Ex4A Q8 p8 | DD2 | 2x+3y ≤ 12, kx−5y ≤ 2, x ≤ 5, x,y ≥ 0, k > 0 | a when is the second redundant; b vertices in terms of k | Unknown coefficient | Three cases for b | a: 0 < k ≤ 2/5. b: k ≤ 2/5: (0,0), (5,0), (5,2/3), (0,4). 2/5 < k ≤ 16/15: (0,0), (2/k,0), (5,k−2/5), (5,2/3), (0,4). k > 16/15: (0,0), (2/k,0), (66/(10+3k), (12k−4)/(10+3k)), (0,4) |

### Section 2: graphical solutions

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 WE4.7a p9 | DD2 | max x+2y; 2x+y ≤ 8, y ≥ x, x ≥ 0 | Maximum by sliding objective line | Feasible side shaded here, unlike elsewhere | Objective line | Agrees: (0,8), 16 |
| C4 WE4.7b p10 | DD2 | max x+ky, 0 < k < 2 | k at which the optimal vertex changes | - | Parameter in the objective | Agrees: k = 0.5; the whole edge is optimal there; (8/3,8/3) for k < 0.5. Gradient wording reversed (C4-D7) |
| C4 WE4.7c p10 | DD2 | max 10x+y; first constraint becomes 2x+y ≤ 6 | New optimum | - | Changed constraint and objective | Agrees: (2,2), 22 |
| C4 WE4.8 p10-11 | DD2 | WE4.1 | Solve | Integers required | Vertex testing, then nearby integer points | Agrees: (25/4,25/8), 275/8 = 34.375; integer (6,3), 33 |
| C4 WE4.9 p11-12 | DD2 | WE4.8 | Show the integer optimum is at (6,3) | Integer grid, or largest y for each x | Exhaustive check | Table of x = 0 to 10 agrees at every entry. The question calls (6,3) a vertex (C4-D8) |
| C4 Ex4B Q1 p12 | DD2 | Picture of region ABCD with lines P = 2 and P = 4 | Optimal vertex when minimising (multiple choice) | - | Read from picture | B |
| C4 Ex4B Q2 p12 | DD2 | Optimal vertex (2.4,5.6), max 3x−y | Maximum value | - | Substitution | 1.6 |
| C4 Ex4B Q3 p12 | DD2 | Vertices (0,0), (2,0), (3,4), (2,5), (0,3); max 2x+y | Maximum | - | Vertex testing | 10 at (3,4) |
| C4 Ex4B Q4 p13 | DD2 | 3x+7y ≤ 20, 4x+5y ≤ 20, y ≤ 2, x,y ≥ 0 | Which points are feasible (multiple choice, plural) | - | Two correct options | (0.5,1.5) and (4.5,0.4) |
| C4 Ex4B Q5 p13 | DD2 | Borders x = 2, y = x, x+y = 5, y = 0 | Vertices | No inequality directions given | Region inferred from the borders | (J: the only region using all four) (2,0), (5,0), (5/2,5/2), (2,2) |
| C4 Ex4B Q6 p13 | DD2 | Region of Q5; max ax+3y, a > 0, more than one optimal vertex | Maximum value | - | Reverse problem | a = 3, maximum 15 on the edge (5,0) to (5/2,5/2) |
| C4 Ex4B Q7 p13 | DD2 | max 25x+30y; x/3+y/2 ≤ 24, 2x/3+y/4 ≤ 24 | Solve | x,y ≥ 0 | Fraction coefficients | (24,32), 1560 |
| C4 Ex4B Q8 p13 | DD2 | max 15x+40y; same constraints | Solve | - | Same region, optimum moves to an axis | (0,48), 1920 |
| C4 Ex4B Q9 p13 | DD2 | max x+y; 2x+5y ≤ 10.9, x+8y ≤ 12.5 | Solve | Integers | Integer point differs from the vertex | (5,0), 5 (vertex (5.45,0)) |
| C4 Ex4B Q10 p13-14 | DD2 | max 2x+5y; x+2.4y ≤ 10.9, x+2.6y ≤ 11.1 | Solve | Integers | Two integer optima, one far from the vertex | 21 at (8,1) and (3,3); unrestricted optimum (8.5,1), 22 |

### Section 3: the Simplex algorithm (A level)

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 WE4.10 p15 | DD3 | WE4.1 constraints | Rewrite with slack variables | - | First use of slacks | Agrees: 5x+6y+s = 50, 2x+4y+t = 25 |
| C4 WE4.11 p15-16 | DD3 | max 5x−3y+4z; x+y+z ≤ 10, y ≥ 2x, x+3y−z ≥ −6, x,y,z ≥ 0 | Initial tableau | Two constraints must be multiplied into ≤ form | ≥ constraints with zero and negative constants | Agrees: 1 −5 3 −4 0 0 0 0 / 0 1 1 1 1 0 0 10 / 0 2 −1 0 0 1 0 0 / 0 −1 −3 1 0 0 1 6 (columns P x y z s t u) |
| C4 WE4.12 p16-17 | DD3 | Tableau of WE4.11 | Identify a pivot | Most negative column | A zero ratio | Agrees: x column, ratios 10 and 0, pivot 2. z column (pivot 1, ratio 6) is also legal |
| C4 WE4.13 p17 | DD3 | Same | One iteration | Pivot 2 | Row operations written out | Agrees: 1 0 0.5 −4 0 2.5 0 0 / 0 0 1.5 1 1 −0.5 0 10 / 0 1 −0.5 0 0 0.5 0 0 / 0 0 −3.5 1 0 0.5 1 6 |
| C4 WE4.14 p18 | DD4 | Result of WE4.13 | Interpret | - | Basic and non-basic; a constraint at its limit | Agrees: P = 0, x = y = z = 0, s = 10, t = 0, u = 6 (degenerate) |
| C4 WE4.15 p18 | DD3, DD4 | Same | Another iteration and interpret | Pivot z | Second iteration, not yet optimal | Agrees: 1 0 −13.5 0 0 4.5 4 24 / 0 0 5 0 1 −1 −1 4 / 0 1 −0.5 0 0 0.5 0 0 / 0 0 −3.5 1 0 0.5 1 6. Margin names the wrong column (C4-D9) |
| C4 WE4.16a p19-20 | DD3, DD4 | Same | Solve to the optimum | - | Only one possible last pivot | Agrees: pivot 5 in y; P = 34.8, x = 0.4, y = 0.8, z = 8.8, slacks 0. A check line is misprinted (C4-D10) |
| C4 WE4.16b p19-20 | DD3 | Same | Effect of a different first pivot column | - | All legal pivot paths compared | Agrees: the three paths (x,z,y), (z,x,y), (z,y,x) all reach the same tableau in three iterations. The z-then-y tableau (P = 33) is correct |
| C4 WE4.17 p20-21 | DD3, DD4 | min 2x+5y−6z; x+y+z ≤ 8, 2x−y+z ≤ 4 | Solve by Simplex | Q = −P | Minimisation | Agrees: pivots z (row 3) then y (row 2); Q = 26, P = −26, x = 0, y = 2, z = 6, slacks 0 |
| C4 WIO4.1 p21 | DD3 | min 4x−y+7z; 2x+y+z ≤ 8, x−y−4z ≤ 5; three offered initial tableaux | Pick the correct one and name the errors in the others | - | Sign handling of a minimisation | All three show +4 for z in the second constraint, so none matches (C4-D11). Solution 1 has the right objective row for maximising −P (J: intended answer). Correct rows: 1 4 −1 7 0 0 0 / 0 2 1 1 1 0 8 / 0 1 −1 −4 0 1 5 |
| C4 Ex4C Q1 p22 | DD3 | max 7x+2y−z; 5x+3y+z ≤ 15, 4x+5y−3z ≤ 20 | Initial tableau | - | Negative objective coefficient | 1 −7 −2 1 0 0 0 / 0 5 3 1 1 0 15 / 0 4 5 −3 0 1 20. Not asked: optimum 21 at (3,0,0) |
| C4 Ex4C Q2 p22 | DD3 | 1 2 −3 1 1 0 0 0 / 0 1 0 1 1 1 0 12 / 0 1 2 −3 3 0 1 6 (P w x y z s t) | Next pivot element | - | A zero in the pivot column | The 2 in column x, row 3 |
| C4 Ex4C Q3 p22 | DD4 | 1 6 3 0 0 1 4 / 0 1 2 0 1 −2 2 / 0 1 −1 1 0 1 4 (P x y z s t) | Optimal? Explain | - | Optimality test | Yes: no negative entry in the objective row. P = 4, z = 4, s = 2, x = y = t = 0 |
| C4 Ex4C Q4 p22 | DD4 | 1 −20 6 0 0 4 16 / 0 2 3 0 1 3 22 / 0 −6 1 1 0 1 4 (P x y z s t) | Read the values | - | Non-optimal tableau | P = 16, z = 4, s = 22, x = y = t = 0 |
| C4 Ex4C Q5 p22 | DD3 | 1 2 −3 1 −1 0 0 0 / 0 1 0 1 1 1 0 12 / 0 1 −1 −3 3 0 1 0 (P w x y z s1 s2) | Next pivot element | - | Most negative column has no positive entry | The problem is unbounded (C4-D12). (J: intended answer the 3 in column z, row 3, ratio 0) |
| C4 Ex4C Q6 p22-23 | DD3 | 1 4 −3 2 0 0 0 0 / 0 1 2 1 1 0 0 15 / 0 1 5 −3 0 1 0 6 / 0 0 −1 1 0 0 1 4 (P x y z s t u) | One iteration on the 5 in column y, row 3 | Pivot given | Fractions | 1 23/5 0 1/5 0 3/5 0 18/5 / 0 3/5 0 11/5 1 −2/5 0 63/5 / 0 1/5 1 −3/5 0 1/5 0 6/5 / 0 1/5 0 2/5 0 1/5 1 26/5 (optimal) |
| C4 Ex4C Q7 p23 | DD3, DD4 | max −x+z; 20x−3z ≤ 10, −6x+y+z ≤ 4 | Solve by Simplex | - | y has no objective coefficient and already has a unit column; x becomes profitable only after the first pivot | Pivots z (row 3) then 2 in x (row 2). P = 59, x = 11, y = 0, z = 70, slacks 0 |
| C4 Ex4C Q8a p23 | DD3 | max x+y; x+y ≤ 5, 2x+3y ≤ 12 (tableau given) | Simplex, first pivot from x | - | One iteration | P = 5, x = 5, y = 0, t = 2 |
| C4 Ex4C Q8b p23 | DD3 | Same | First pivot from y | - | Two iterations (pivots 3 then 1/3) | P = 5, x = 3, y = 2, slacks 0 |
| C4 Ex4C Q8c p23 | DD4, DD2 | Both results | Interpret against the original problem | - | Multiple optima | Every point of the segment from (5,0) to (3,2) is optimal: the objective is parallel to x+y = 5 |
| C4 Ex4C Q9 p23 | DD3, DD4 | min −x+z+2; constraints of Q7 | Solve by Simplex | Q = −P; constant term | Constant in the objective; non-unique optimum | min 3/2 at x = 1/2, z = 0, with y any value from 0 to 7 (t = 7−y). The columns of y and t are identical unit columns, so reading both as basic (KP4.6) would wrongly give y = t = 7 |
| C4 Ex4C Q10 p23-24 | DD1, DD3, DD4 | 12 h; specialist 3 points per hour, general 2, sleep 0.1; at least 60% of study on general; sleep at least 4 h | Solve by Simplex | z ≥ 4 is not in standard form | Needs z eliminated or shifted (J) to reach standard form | With z = 12−x−y: max 2.9x+1.9y+1.2; x+y ≤ 8, 3x−2y ≤ 0. x = 3.2, y = 4.8, z = 4, increase 19.6 (two iterations in either order) |

### Mixed practice 4

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 MP4 Q1 p26 | DD2 | Vertices (0,0), (5,3), (7,4), (2,8); max x+3y | Optimal vertex (multiple choice) | - | Vertex testing | (2,8), 26. (5,3) cannot be a vertex (C4-D13) |
| C4 MP4 Q2 p26 | DD3 | 1 −3 2 0 0 0 / 0 4 1 1 0 12 / 0 2 3 0 1 12 (P x y s t) | Initial pivot value (multiple choice) | - | Ratio test | 4 (ratios 3 and 6) |
| C4 MP4 Q3 p26 | DD1 | x,y ≥ 0; total at most 100; x no more than three times y | Write inequalities | - | Ratio wording | x ≥ 0, y ≥ 0, x+y ≤ 100, x ≤ 3y |
| C4 MP4 Q4a p26 | DD2 | Vertices (0,0), (3,0), (4.1,1.7), (2.8,3.8), (0,2.4) | max x+y | - | Vertex testing | 6.6 at (2.8,3.8) |
| C4 MP4 Q4b p26 | DD2 | Same | min −x+2y | - | Minimum, negative value | −3 at (3,0) |
| C4 MP4 Q5 p26 | DD3 | 2x+3.4y ≤ 7, 4x−6.1y ≥ −12.3 | Rewrite with slacks s, t | - | ≥ with negative constant | 2x+3.4y+s = 7; −4x+6.1y+t = 12.3 |
| C4 MP4 Q6 p26-27 | DD4 | 1 0 5 −10 0 2 0 200 / 0 0 1.5 3 1 −0.5 0 10 / 0 1 0.5 −2 0 0.5 0 50 / 0 0 2.5 −1 0 0.5 1 50 (P x y z s t u) | What can be said about max P without more work | - | Inference from one tableau | P is at least 200 and can be increased (z negative with a positive entry and ratio 10/3 > 0). Full working: 700/3 |
| C4 MP4 Q7 p27 | DD2 | Vertices (0,0), (0,2.4), (2.8,2.8), (4,1.6); max kx+y | k for which (4,1.6) is optimal | - | Parameter range | k ≥ 1 |
| C4 MP4 Q8a p27 | DD4 | 1 0 2 −3 0 0 0 23 / 0 1 2 1 1 0 0 12 / 0 3 4 5 0 1 0 25 / 0 −2 0 1 0 0 1 34 (P x y z s t u) | Recover the formulation | - | Non-zero objective value in the initial tableau; x coefficient 0 | max P = 23−2y+3z; x+2y+z ≤ 12, 3x+4y+5z ≤ 25, −2x+z ≤ 34, x,y,z ≥ 0 |
| C4 MP4 Q8b p27 | DD3 | Same | First pivot | - | - | 5 in z, row 3 (ratios 12, 5, 34) |
| C4 MP4 Q8c p27 | DD3 | Same | One iteration | - | - | 1 9/5 22/5 0 0 3/5 0 38 / 0 2/5 6/5 0 1 −1/5 0 7 / 0 3/5 4/5 1 0 1/5 0 5 / 0 −13/5 −4/5 0 0 −1/5 1 29 |
| C4 MP4 Q8d p27 | DD4 | Result of c | Interpret | - | Optimal after one iteration | P = 38, x = y = 0, z = 5, s = 7, t = 0, u = 29 |
| C4 MP4 Q9 p27 | DD1, DD2 | Flour for 12 loaves or 30 buns; 120 min; loaf 15 min, tray of 6 buns 20 min; 40p and 10p | a formulate; b numbers; c profit; d why profit may be less | x loaves, y trays, integers | Either/or resource; batch variable | max 40x+60y (pence); 5x+12y ≤ 60, 3x+4y ≤ 24. Unrestricted (3,3.75), 345p; integer optimum 4 loaves and 3 trays, £3.40. d: not everything may sell (J) |
| C4 MP4 Q10 p27-28 (marked AQA 2016) | DD3, DD4 | max 2x−3y+4z; x+2y+z ≤ 20, x−y+3z ≤ 24, 3x−2y+2z ≤ 30 | a tableau; b(i) pivot in z and why; b(ii), (iii) two iterations; c interpret with slacks | First column fixed | Full past-paper chain | Pivot 3 in the second constraint row, then 7/3 in x. P = 36, x = 6, y = 0, z = 6, s = 8, t = u = 0 |
| C4 MP4 Q11 p28 (marked AQA 2015) | DD1, DD2 | Three chicken foods from wheat, maize, barley; at least 75 t of one; profits £50, £100, £150 | a four inequalities; b show reduced set when that food is half the total; c graph; d profit in x, y; e optimum | Reduction from three to two variables | Full past-paper chain | 2x+2y+3z ≤ 650, 2x+5y+2z ≤ 700, 4x+y+2z ≤ 720, z ≥ 75; with z = x+y the printed set follows. P = 200x+250y. x = 70, y = 60, z = 130, £29 000 |
| C4 MP4 Q12 p28-29 | DD3, DD4 | One iteration done, objective row 1 4+k 0 4−k 1/3 0 0 4 and three constraint rows (P x y z s t u); k > 0; not optimal | a first pivot value; b optimum in terms of k; c k if max is 8 | Reverse and parametric | Recovering an earlier pivot | a: 6 (the y column, first constraint). b: k > 4; pivot 1/2 in z; P = 4k−12, x = y = 0, z = 4, s = 0, t = 2, u = 4. c: k = 5 |
| C4 MP4 Q13 p29 | DD2 | max 2.7x+3.2y; x+3y ≤ 12, x+2y ≤ 10, y ≤ 3 | Solve | x,y ≥ 0 | Optimum at an intercept | (10,0), 27 |
| C4 MP4 Q14 p29 | DD3 | min x−4y+3z; x+2y+z ≤ 12, 3x+4y−5z ≤ 6, −x+z ≤ 14 | Solve by Simplex | Q = −P | Two iterations with fractions | Pivots 4 in y then 7/2 in z. min −78/7 at x = 0, y = 33/7, z = 18/7, u = 80/7 |

## H3 (Hodder)

Variables x, y, z and slacks s1, s2, ... are as printed. "Columns" names the tableau order where it is not obvious.

### Sections 1 and 2: formulating and graphical solution

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H3 WE3.1 p43 | DD1 | Two cakes at £1; sugar 2 and 3 (12 units), flour 6 and 5 (30 units) | Formulate | Money to be maximised | First example | Agrees: max x+y; 2x+3y ≤ 12, 6x+5y ≤ 30, x,y ≥ 0 |
| H3 WE3.2 p45 (figures p44) | DD2 | The WE3.1 programme | Optimal solution | Objective line, then vertex check | Fraction vertex | Agrees: (15/4,3/2), 21/4; other vertices give 4 and 5 |
| H3 WE3.3 p45 | DD2 | Same | Integer optimum | Neighbouring integer points | Ties | Value 5 agrees, at (3,2), (4,1) and (5,0) (the third is in a margin note) |
| H3 WE3.4 p46 | DD2 | min 2x+y; 3x+4y ≥ 24, y ≤ 3x, x ≥ 0, y ≥ 3 | Draw the region; objective line method | Minimisation; unbounded region | ≥ constraints | Agrees: vertex A = (8/5,24/5). The point labelled C on the figure is not a corner of the region |
| H3 Activity 3.1 p46 | DD2 | WE3.4 | Optimal solution, non-integers allowed | - | Completes WE3.4 | (8/5,24/5), P = 8 |
| H3 Ex3.1 Q1 p46 | DD2 | max x+2y; 4x+5y ≤ 45, 4x+11y ≤ 44, x+y ≤ 6 | Solve | Non-negativity not stated (assumed) | One redundant constraint | (22/7,20/7), 62/7 |
| H3 Ex3.1 Q2 p46 | DD2 | Wheat x, beet y hectares: 10x+3y ≤ 52, 2x+3y ≤ 18, y ≤ 4; profit 7x+8y | Best x, y and value | Non-integer allowed | Fraction vertex | (17/4,19/6), 661/12 |
| H3 Ex3.1 Q3 p46 | DD1, DD2 | Robot walks 1.5 m/s (1 unit per metre) or runs 4 m/s (3 units); 9000 units; half an hour | Greatest distance | Formulation not given | Time and power limits from context | x walk, y run (metres): x/1.5+y/4 ≤ 1800, x+3y ≤ 9000; 4200 m at (1800,2400) |
| H3 Ex3.1 Q4 p46-47 | DD1, DD2 | Luxury and standard houses: total ≤ 30, ≥ 5 and ≥ 10, 300 and 150 m² of 6500; £14 000 and £9000 | Numbers to build | Integers | Integer point is not the rounded-down vertex | 13 luxury, 17 standard, £335 000 (unrestricted vertex (40/3,50/3), £336 667) |
| H3 Ex3.1 Q5 p47 | DD2 | max x+y; 3x+4y ≤ 12, 2x+y ≤ 4, x,y integer | Solve | Non-negativity not stated | Two optima | z = 3 at (0,3) and (1,2); unrestricted (4/5,12/5), 16/5 |
| H3 Ex3.1 Q6 p47 (MEI) | DD1, DD2 | £4 million split x (players) and y (support): x ≥ 2, y ≥ 0.6, y ≥ x/4; satisfaction 0.8x+0.2y | (i) four inequalities; (ii) graph; (iii) most on players; (iv) score of (2.5,1.5); (v) draw score 2.3 and explain; (vi) same score for less total and more on players | Six parts | Trade-off along a level line | (i) x+y ≤ 4, x ≥ 2, y ≥ 0.6, y ≥ x/4; (iii) £3.2m; (iv) 2.3; (v) spendings with equal satisfaction; (vi) (46/17,23/34): £21/34m (about £0.618m) less in total, £7/34m (about £0.206m) more on players |
| H3 Ex3.1 Q7 p47 (MEI) | DD1, DD2 | Products X, Y use 15/5, 10/7, 8/12 of resources A, B, C with 600, 560, 768 | (i) formulate max total output; (ii) graphical solve; (iii) B up 16: show output up 1; (iv) B up a further 16: show no more | - | Sensitivity | (i) max x+y; 15x+5y ≤ 600, 10x+7y ≤ 560, 8x+12y ≤ 768; (ii) (21,50), 71; (iii) (24,48), 72, where all three lines meet; (iv) still 72, B no longer binds |
| H3 Ex3.1 Q8 p47-48 | DD1, DD2 | 20 000 t blend sold at £20; deep coal £10, opencast £5; limits on chlorine, sulphur, ash, water | Amounts for maximum profit; which constraint is critical and which redundant | Total fixed | Equality constraint; percentage limits | Deep x: water gives x ≥ 40000/7, ash x ≤ 8000 (chlorine x ≤ 14000 and sulphur x ≤ 10000 are redundant). x = 5714 2/7, opencast 14 285 5/7, profit £271 429 (1 900 000/7). Water is critical |
| H3 Ex3.1 Q9 p48 | DD1, DD2 | Table £20 and 10 h, profit £15; chair £8 and 6 h, profit £7; £480 and 300 h | Numbers; why it may not be practical | Integers | Practicality comment | 12 tables, 30 chairs, £390. Comment: chairs may not sell without matching tables (J) |
| H3 Ex3.1 Q10 p48 | DD1, DD2 | Jackets cost £10 and £30, sell £20 and £50; at least 200; £2700; 20 cm and 10 cm of 40 m | (i) formulate; (ii) graph; (iii) effect of requiring 10% more | ≥ constraint | Change makes the region empty | (i) max 10x+20y; x+y ≥ 200, x+3y ≤ 270, 2x+y ≤ 400; (ii) (186,28), £2420; (iii) no feasible solution with x+y ≥ 220 |

### Section 3: the Simplex algorithm (A level)

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H3 WE3.5 p48-50 | DD3, DD4 | WE3.1 programme | Apply Simplex (first iteration) | Pivot column y chosen, although x ties | Built from equations, then tableau | Agrees: 1 −1/3 0 1/3 0 4 / 0 2/3 1 1/3 0 4 / 0 8/3 0 −5/3 1 10; P = 4 at (0,4) |
| H3 WE3.6 p50-51 | DD3, DD4 | Result of WE3.5 | Second iteration | Pivot x | Link to vertex B | Agrees: ratios 6 and 15/4; 1 0 0 1/8 1/8 21/4 / 0 0 1 3/4 −1/4 3/2 / 0 1 0 −5/8 3/8 15/4 |
| H3 WE3.7 p51-53 | DD3, DD4 | min 2x+y−3z; x−4y+z ≤ 4, 3x+2y−z ≥ −2, x,y,z ≥ 0 | Solve by Simplex | Negated objective; ≥ with negative constant | Full eight-step solution | **Printed answer is wrong (H3-D1): the problem is unbounded.** Tables 3.5-3.9 are arithmetically correct (pivots 1 in z, then 4 in x), but the last tableau has −17/2 in column y with no positive entry. For example (0,10,22) is feasible and gives −56, below the printed minimum −9.5 |
| H3 Ex3.2 Q1 p53 | DD3 | max 9x+10y+6z; 2x+3y+4z ≤ 3, 6x+6y+2z ≤ 8 | Solve | - | Two iterations or more by path | 37/3 at x = 1, y = 1/3, z = 0 (y-first: pivots 3 then 2) |
| H3 Ex3.2 Q2 p53 | DD3 | max 3w+2x; w+x+y+z ≤ 150, 2w+x+3y+4z ≤ 200 | Solve | - | Four variables, two with no objective coefficient | 350 at w = 50, x = 100 |
| H3 Ex3.2 Q3 p53 | DD3 | Q2 with w ≥ x written x−w ≤ 0 | Solve | - | Zero right-hand value | 1000/3 at w = x = 200/3, first slack 50/3 |
| H3 Ex3.2 Q4 p53-54 (MEI adapted) | DD1, DD3, DD4 | Three soft toys; furry 11 m², woolly 24 m², 30 eyes; profits £3, £5, £2; model given | (i) explain the model and why the eye constraint is not halved; (ii) why integrality of eyes adds no difficulty; (iii) solve and state spare resources | - | Modelling explanations | (i) unhalved, the slack is the number of spare eyes (J); (ii) whole toys use whole, even numbers of eyes (J); (iii) 6 aardvarks, 8 bears, 0 cats, £58, 2 eyes spare |
| H3 Ex3.2 Q5 p54 (MEI adapted) | DD3, DD4 | Three books; printing 10 000 min, packing 7500 min, storage 2 000 000 cm³; tableau given | (i) explain tableau; (ii) solve and interpret; (iii) price rise needed for the two unmade books | - | Reduced costs as price changes | (ii) 5000 mathematics books, £30 000; 2500 packing minutes and 500 000 cm³ spare (z first: pivots 5/2 then 4/5); (iii) novel more than £1.50, biography more than £0.50 |
| H3 Ex3.3 Q1 p54 (MEI adapted) | DD1, DD3 | Three products; water 3, 2, 5 of 60; labour 5, 6, 2 of 50 | (i) formulate max total tonnage; (ii) Simplex, first pivot on product C | Column fixed | - | max a+b+c; pivot 5 then 26/5 in b; 15 t at a = 0, b = 5, c = 10 |
| H3 Ex3.3 Q2 p54-55 (MEI) | DD1, DD3 | 40 acres, four crops £50, £40, £40, £30; A+B not more than C+D; model given with a+b ≤ 20 | (i) define variables, derive a+b ≤ 20, why all land is used; (ii) solve | - | Constraint rewritten using the total | (ii) £1800 at a = 20, c = 20. All land is used because every crop adds profit (J) |
| H3 Ex3.3 Q3 p55 | DD1-DD4 | Table: products X, Y use £400/£200 finance (2000), 8/8 h (48), 1/3 m³ (15); profit £320, £240 | (i) formulate; (ii) objective; (iii) graphical; (iv) Simplex and match each tableau to a point | - | Graph and tableau linked | 4 t of X, 2 t of Y, £1760, storage slack 5. x first: (0,0), (5,0), (4,2); y first: (0,0), (0,5), (3/2,9/2), (4,2) |
| H3 Ex3.3 Q4 p55 | DD1, DD3 | Moped, car, lorry: 20, 40, 30 mph and 60, 40, 20 mpg; 3 h; 2.5 gal; moped ≤ 55 miles; car plus lorry ≤ 55 miles | Optimal solution and interpretation | Three variables, four constraints | Formulation from prose | m/20+c/40+l/30 ≤ 3, m/60+c/40+l/20 ≤ 2.5, m ≤ 55, c+l ≤ 55. 87.5 miles: moped 32.5, car 55, lorry 0; all the time used, 7/12 gal spare |
| H3 Ex3.3 Q5 p55-56 (MEI adapted) | DD1, DD3, DD4 | Three products; time 2, 5, 3 ≤ 30; cost 4, 1, 2 ≤ 24; profit £180, £90, £110 | (i) formulate; (ii) Simplex, first pivot on the first product; show the tableau gives 5 and 4; then a z-first route gives 1.5 and 9; (iii) how to implement; (iv) why different solutions | - | Multiple optima | £1260 at both (5,4,0) and (3/2,0,9): the objective is 10 × time row + 40 × cost row, so the whole edge is optimal (zero objective entry under z after pivots 4 then 9/2). Choosing z second after x also reaches (3/2,0,9). (iii) make 3 first products over two weeks (J) |
| H3 Ex3.3 Q6 p56 (MEI) | DD1, DD3, DD4 | Wardrobes, drawer units, desks: wood 5, 3, 2 (200); hours 4.5, 5.2, 3.8 (200); storage 1, 0.75, 0.5 (50); price £80, £65, £50 | (i) formulate; (ii) Simplex; (iii) interpret | - | Decimal coefficients | £3380: 36 wardrobes, 0 drawer units, 10 desks; 9 m³ storage spare (pivots 5 in w then 2 in the desk column) |
| H3 Ex3.3 Q7 p56 | DD1, DD3, DD4 | Chemicals X, Y, Z sell 40p, cost 30p, 30p, 20p; additives A, B, C with 10, 12, 8 kg; tableau given | (i) explain tableau; (ii) solve; (iii) cost fall needed for the unmade product | Profit per litre in pence | Reduced cost | £290: Y 1500 L, Z 700 L, X 0; 2500 g of B spare (pivots 10 in z then 2 in y). (iii) X's cost must fall by more than 16.5p per litre |
| H3 Ex3.3 Q8 p56 (MEI) | DD1, DD3, DD4 | Paint £1.45 and £0.95 per m²; 350 m²; budget £400; lower half in the dearer; model max x+y given | (i) purpose of y−x ≤ 0; (ii) meaning of x+y ≥ 350 and why omitted; (iii) Simplex, first pivot the 1 in column y; (iv) budget £450; (v) why that is not best for the decorator | First pivot fixed (ratio 0) | Degenerate pivot; model critique | (iii) x = y = 500/3, total 333 1/3 m², short of 350; (iv) x = y = 187.5, 375 m²; (v) only 350 m² is needed: x = 235, y = 115 uses more of the dearer paint |
