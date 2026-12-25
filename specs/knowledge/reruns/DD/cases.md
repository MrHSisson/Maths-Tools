# DD textbook cases

Status: built by one agent, not audited.

Sources: C4 (Cambridge ch.4, PDF pages 1-29), H3 (Hodder ch.3). Oxford (O14, O30) is in cases-oxford.md. Page numbers for C4 are PDF pages; for H3 see the section heading. Every row is one worked example, activity or exercise question; no rows are merged. Textbook questions carry no marks. "Found" is this pass's own solution (by hand and by script with exact fractions); for worked examples it says whether the printed working agrees. Defect codes are listed in books-notes.md. Matrices and tableaux are written row by row, rows separated by " / "; a tableau is objective row first and right-hand value last. Clause numbers are a judgement (J). DD1 and DD2 are AS and A level; DD3 and DD4 (Simplex) are A level only (specification and AS pages).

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
| C4 WE4.7a p10 | DD2 | max x+2y; 2x+y ≤ 8, y ≥ x, x ≥ 0 | Maximum by sliding objective line | Feasible side shaded here, unlike elsewhere | Objective line | Agrees: (0,8), 16 |
| C4 WE4.7b p10-11 | DD2 | max x+ky, 0 < k < 2 | k at which the optimal vertex changes | - | Parameter in the objective | Agrees: k = 0.5; the whole edge is optimal there; (8/3,8/3) for k < 0.5. Gradient wording reversed (C4-D7) |
| C4 WE4.7c p10-11 | DD2 | max 10x+y; first constraint becomes 2x+y ≤ 6 | New optimum | - | Changed constraint and objective | Agrees: (2,2), 22 |
| C4 WE4.8 p11-12 | DD2 | WE4.1 | Solve | Integers required | Vertex testing, then nearby integer points | Agrees: (25/4,25/8), 275/8 = 34.375; integer (6,3), 33 |
| C4 WE4.9 p12-13 | DD2 | WE4.8 | Show the integer optimum is at (6,3) | Integer grid, or largest y for each x | Exhaustive check | Table of x = 0 to 10 agrees at every entry. The question calls (6,3) a vertex (C4-D8) |
| C4 Ex4B Q1 p13 | DD2 | Picture of region ABCD with lines P = 2 and P = 4 | Optimal vertex when minimising (multiple choice) | - | Read from picture | B |
| C4 Ex4B Q2 p13 | DD2 | Optimal vertex (2.4,5.6), max 3x−y | Maximum value | - | Substitution | 1.6 |
| C4 Ex4B Q3 p13 | DD2 | Vertices (0,0), (2,0), (3,4), (2,5), (0,3); max 2x+y | Maximum | - | Vertex testing | 10 at (3,4) |
| C4 Ex4B Q4 p14 | DD2 | 3x+7y ≤ 20, 4x+5y ≤ 20, y ≤ 2, x,y ≥ 0 | Which points are feasible (multiple choice, plural) | - | Two correct options | (0.5,1.5) and (4.5,0.4) |
| C4 Ex4B Q5 p14 | DD2 | Borders x = 2, y = x, x+y = 5, y = 0 | Vertices | No inequality directions given | Region inferred from the borders | (J: the only region using all four) (2,0), (5,0), (5/2,5/2), (2,2) |
| C4 Ex4B Q6 p14 | DD2 | Region of Q5; max ax+3y, a > 0, more than one optimal vertex | Maximum value | - | Reverse problem | a = 3, maximum 15 on the edge (5,0) to (5/2,5/2) |
| C4 Ex4B Q7 p14 | DD2 | max 25x+30y; x/3+y/2 ≤ 24, 2x/3+y/4 ≤ 24 | Solve | x,y ≥ 0 | Fraction coefficients | (24,32), 1560 |
| C4 Ex4B Q8 p14 | DD2 | max 15x+40y; same constraints | Solve | - | Same region, optimum moves to an axis | (0,48), 1920 |
| C4 Ex4B Q9 p14 | DD2 | max x+y; 2x+5y ≤ 10.9, x+8y ≤ 12.5 | Solve | Integers | Integer point differs from the vertex | (5,0), 5 (vertex (5.45,0)) |
| C4 Ex4B Q10 p14-15 | DD2 | max 2x+5y; x+2.4y ≤ 10.9, x+2.6y ≤ 11.1 | Solve | Integers | Two integer optima, one far from the vertex | 21 at (8,1) and (3,3); unrestricted optimum (8.5,1), 22 |

### Section 3: the Simplex algorithm (A level)

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C4 WE4.10 p16 | DD3 | WE4.1 constraints | Rewrite with slack variables | - | First use of slacks | Agrees: 5x+6y+s = 50, 2x+4y+t = 25 |
| C4 WE4.11 p16-17 | DD3 | max 5x−3y+4z; x+y+z ≤ 10, y ≥ 2x, x+3y−z ≥ −6, x,y,z ≥ 0 | Initial tableau | Two constraints must be multiplied into ≤ form | ≥ constraints with zero and negative constants | Agrees: 1 −5 3 −4 0 0 0 0 / 0 1 1 1 1 0 0 10 / 0 2 −1 0 0 1 0 0 / 0 −1 −3 1 0 0 1 6 (columns P x y z s t u) |
| C4 WE4.12 p17-18 | DD3 | Tableau of WE4.11 | Identify a pivot | Most negative column | A zero ratio | Agrees: x column, ratios 10 and 0, pivot 2. z column (pivot 1, ratio 6) is also legal |
| C4 WE4.13 p18 | DD3 | Same | One iteration | Pivot 2 | Row operations written out | Agrees: 1 0 0.5 −4 0 2.5 0 0 / 0 0 1.5 1 1 −0.5 0 10 / 0 1 −0.5 0 0 0.5 0 0 / 0 0 −3.5 1 0 0.5 1 6 |
| C4 WE4.14 p19 (top) | DD4 | Result of WE4.13 | Interpret | - | Basic and non-basic; a constraint at its limit | Agrees: P = 0, x = y = z = 0, s = 10, t = 0, u = 6 (degenerate) |
| C4 WE4.15 p19 (top)-19 | DD3, DD4 | Same | Another iteration and interpret | Pivot z | Second iteration, not yet optimal | Agrees: 1 0 −13.5 0 0 4.5 4 24 / 0 0 5 0 1 −1 −1 4 / 0 1 −0.5 0 0 0.5 0 0 / 0 0 −3.5 1 0 0.5 1 6. Margin names the wrong column (C4-D9) |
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
| C4 Ex4C Q10 p23-24 | DD1, DD3, DD4 | 12 h; specialist 3 points per hour, general 2, sleep 0.1; at least 60% of study on general; sleep at least 4 h | Solve by Simplex | z ≥ 4 is not in standard form | Needs z eliminated (J) before a tableau can be written | With z = 12−x−y: max 2.9x+1.9y+1.2; x+y ≤ 8, 3x−2y ≤ 0. x = 3.2, y = 4.8, z = 4, increase 19.6 (two iterations in either order) |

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
