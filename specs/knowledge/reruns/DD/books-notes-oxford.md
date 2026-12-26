# DD textbook notes (Oxford)

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

## Books

| Code | What | Printed pages | Viewed |
|---|---|---|---|
| O14 | Oxford chapter 14, "Linear programming and game theory 1": section 14.1 and the linear programming items at the end of the chapter | 431-466 | All 36 pages as images |
| O30 | Oxford section 30.1, "Simplex algorithm" (chapter 30) | 905-920 | All 16 pages as images. The file stops at p920: no chapter summary, review or assessment is in it |

Game theory inside O14 belongs to DF and is not reviewed here: 14.2 pp444-451, 14.3 pp452-461, the game bullets of the p462 summary, review Q3-Q6 p463, Assessment Q1, Q2, Q4, Q5 p465 and Q7 p466. The chapter openers (p431, p905) name it.

Specification (A-level specification, section DD): DD1 formulate constrained optimisation problems; DD2 solve them graphically; DD3 use the Simplex algorithm to maximise and minimise, including slack variables; DD4 interpret a Simplex tableau. The AS specification has DD1 and DD2 only, so DD3 and DD4 (all of O30) are A level only.

Neither file prints answers to any exercise, review or assessment question.

## Read first: printed errors and overstatements not to copy

| Code | Where | What is printed | What is right |
|---|---|---|---|
| O14-D1 | WE1 p433 | "There is 1000 kg of oat mix" before the second stock constraint | It is the fruit mix (oat mix is 3000 kg). The inequality itself is right |
| O14-D2 | WE1 p433, final "Subject to" list | 4x+3y 15000, with no inequality sign | 4x+3y ≤ 15000 (as printed correctly on p432 and p434) |
| O14-D5 | p436, last summary point | If the objective line is parallel to a boundary of the feasible region, all points on that boundary give the optimal value | Only if that boundary is where the sliding line last touches the region. In Ex14.1B Q4 (maximise x) the edge x = 0 is parallel to the objective line and is the worst |
| O30-D1 | p909, second iteration | "θ-value ... for t = 250/(1/2)" | That row's basic variable is now y (t left the basis in the first iteration); the value 500 is right |
| O30-D2 | p908 | A negative number in the objective row means that variable must be increased to reach the optimum | It only means increasing it raises P from the present vertex. The variable can end at zero: in the book's own WE1, z starts with −1 and is 0 at the optimum (J) |
| O30-D5 | p908 | With objective entries −6 and −8 it is clear that increasing y has a greater effect on P than increasing x | Only per unit. Here entering y gives P = 2000 (y = 250) and entering x gives P = 2250 (x = 375): the most negative entry need not give the biggest gain in one iteration |
| O30-D3 | p907 | The non-zero variables of a row of the vertex table form the basis | A basic variable can be zero (degenerate case): this happens in Ex30.1B Q1a and Q1c (J) |

## Where the two Oxford files differ, or need joining up

- O14 solves by graph; O30 returns to the graph for its introductory example (pp906-907), where it ties each vertex to a pair of zero variables, and in Ex30.1B Q12b and Q12c, which may be explained by a sketch graph.
- O14 Ex14.1A Q4 (75 ha, graphical, the land limit never binds, optimum about (38.3, 33.0)) has the same crop data as O30 WE2 (65 ha, Simplex, land binds, optimum (22.5, 42.5)). Keep the two apart.
- p431 says chapter 30 leads on to "the simplex method"; the name used inside O30 is mainly "simplex algorithm", with "simplex method" in exercise wording and in places in the text (pp906, 917).

## O14

### Sequence

1. What LP is, then the three parts of a formulation: decision variables, constraints, objective function (p432).
2. Formulation examples: maximise with resource and sales limits (WE1); minimise with proportion rules (WE2).
3. Graphical method on WE1 (pp434-436): shade out, feasible region, objective line, slide it, solve the two boundary equations.
4. Summary steps (p436); minimisation with close vertices, each evaluated (WE3 p437).
5. Exercise 14.1A (formulate; graph; two contexts).
6. Five-step strategy (p439); three variables cut to two, whole-number answers (WE4); blending with percentages (WE5); Exercise 14.1B.
7. Summary, review, spreadsheet Exploration, Assessment (pp462-466).

### Definitions and notation

- Linear programming (LP) formulation; decision variables, also called control variables; constraints; objective function (p432). Non-negativity constraints are called trivial (p432) or the usual non-negativity constraints (p434).
- Layout of a formulation: "Maximise" or "Minimise" with P or C, then "Subject to" and the list.
- Feasible region: the set of (x, y) satisfying all the constraints; it is the unshaded region, boundaries included (p435).
- Shading convention: **shade out** what is not wanted (p434). Boundary dotted for < or >, continuous for ≤ or ≥ (p435).
- Objective line: a line joining all points at which the objective function takes a stated value (p436). Graphs label it P = value or C = value, and arrows show the direction of movement.
- Optimum: move the line, keeping its gradient, to the last position that still meets the region; "vertex" is the word for a corner.

### Warnings the book gives

- If it is not obvious which vertex, find the coordinates of the likely ones and compare values (p436, p437).
- A boundary parallel to the objective line is wholly optimal **only if it is the last one the line reaches** (p436 leaves this condition out, O14-D5). No example works this case graphically.
- Whole-number problems: the LP vertex may not be usable; try nearby lattice points and check each against every constraint, since the graph may not show it (p441).
- Three variables can sometimes be cut to two using an extra relation (p439).

### Printed defects

- O14-D1, O14-D2, O14-D5 above.
- O14-D3, p436: "As long it crosses" (a word missing).
- O14-D4, p464: "When it published" (a word missing).
- O14-N1, Exploration p464: the task never tells the solver that shop numbers are whole, and its suggested set-up then returns about 2.02, 6.65 and 3.33 shops (it ends by asking for the three cells to be interpreted appropriately, which is the only hint). The whole-number optimum is (2, 7, 3).
- O14-N2, p462 summary (also p906 in O30): "the optimal solution corresponds to a vertex" is too short. p436 allows a whole edge, and WE4's whole-number optimum (15, 14) is not a vertex. The running text of p436 also says the last point of contact is a vertex, before the parallel case is mentioned.

No mathematical error was found in any printed working or graph of WE1-WE5 apart from D1 and D2.

### Gaps (J)

- No infeasible problem; the unbounded regions of WE3, WE5 and Ex14.1A Q2c get no remark.
- No worked graphical case with several optima, although Ex14.1B Q7 has them.
- Nothing on how the optimum changes when an objective or constraint coefficient changes, or on comparing gradients.
- The nearby-points search for whole numbers is shown as a choice of "obvious" points with no stated guarantee.
- No written method for drawing a boundary line or for choosing which side to shade.

### Outside the specification (J)

- Spreadsheet solver task and the history note (p464).
- Ex14.1B Q7 is marked "Full A Level" by the book, although it needs only DD1 and DD2 (three variables cut to two).

## O30

### Sequence

1. Recap of the graphical method; why an algebraic method is needed; slack variables (p906).
2. Table of all basic solutions beside the graph, including two infeasible ones; basic variable, basic solution, basic feasible solution; standard form (p907).
3. The tableau; optimality test; changing the basis; pivot column, θ-values, pivot row, pivot; row operations (pp908-910).
4. Seven-step algorithm (p910); three-variable WE1; Exercise 30.1A.
5. Seven-point problem strategy (p913); context example with slack interpretation (WE2).
6. Conditions for the standard algorithm; minimisation; ≥ constraints (WE3, p915-916).
7. Origin not feasible: preliminary pivot (p917, WE4); Exercise 30.1B (pp918-920).

### Definitions and notation

- Slack variable: the difference between the two sides of an inequality; letters s, t, u.
- Standard form: variables on the left, a non-negative number on the right; the objective is written the same way, and its right side may be negative.
- Basic variables form the basis; a variable enters or leaves the basis; moving to another vertex is changing the basis.
- θ-value: Value divided by a **positive** entry of the pivot column.
- Pivot column, pivot row, pivot; simplex tableau (plural tableaux).

### Tableau sign conventions

- Columns: basic variable (optional, p908 margin), P, decision variables, slack variables, Value, Row (some tableaux drop the first column).
- Objective row first, written from P − (objective) = 0, so the entries start as the **negatives** of the profit coefficients.
- Maximisation only. To minimise C, maximise P = −C and give C = −P at the end.
- Optimal when the objective row has **no negative** entry.
- Entering variable: the most negative entry (p908 first says either variable could be chosen). Leaving: the smallest θ; a tie is settled at random (p910).
- Divide the pivot row by the pivot, then combine it into every other row, the objective row included.
- Rows are numbered on through the tableaux (R1-R3, then R4-R6, ...), each with its operation, for example R4 = R1 + 8×R6.
- Exact fractions, not decimals (p909); mixed numbers are used in the printed tableaux.

### Conditions and warnings the book gives

- Standard algorithm needs: maximise; every non-trivial constraint ≤; variables ≥ 0; the origin a vertex of the feasible region (p915).
- A ≥ constraint is multiplied by −1; if the right side is then non-negative, carry on as usual.
- If the origin is not feasible, proper methods are "beyond the scope of this syllabus" (p917). The book's device is a first pivot on a negative coefficient in the row with the negative value, and it says this works only sometimes.
- Allow for any dividing-down of a constraint when reading what a slack means (p915).

### Printed defects

- O30-D1, D2, D3, D5 above.
- O30-D4, p907 and p910: punctuation slips ("x = 300, y = 100 P = 2600"; a stray comma and full stop at the end of the θ formulae).
- All printed tableaux of the introductory example and WE1-WE4 were recomputed and agree.

### Gaps (J)

- A tie for the pivot **column** is not addressed (it occurs in Ex30.1A Q1a, Ex30.1B Q4 and after the first pivot of WE4).
- No test in a tableau for several optima (Ex30.1A Q1f has them), unboundedness or infeasibility (met only in Ex30.1B Q12), and nothing on degeneracy.
- The preliminary pivot has no rule for choosing the row or column when there are several, no check that other rows stay non-negative, and is shown only for one negative row; Ex30.1B Q9b, Q10, Q12 meet harder cases.
- Why a non-negative objective row proves optimality is not shown (the final row is never rewritten as P = value minus multiples of the non-basic variables). This bears on DD4.
- Slack interpretation is shown once, for the one non-zero slack; zero slacks (resource used up) are not discussed.
- Whole-number answers after Simplex appear only in exercises (Ex30.1B Q5, Q8).

### Outside or at the edge of the specification (J)

- The preliminary pivot for an infeasible origin (p917, WE4, Ex30.1B Q9, Q10, Q11, Q12): the book itself places the general methods outside the syllabus.
- Shifting variables to move the origin (Ex30.1B Q2); equality constraints inside Simplex (Ex30.1B Q11; removing a variable by an equality before drawing a graph is ordinary DD1-DD2 work and is examined); diagnosing infeasible and unbounded working (Ex30.1B Q12).

### Limits to note

- Whether examiners accept the preliminary pivot, expect a particular tie choice or a particular tableau layout cannot be told from these books; check the mark schemes.
- Exercises carry no marks and no answers, so every "Found" entry in cases-oxford.md rests on this pass's own solution.

## What Oxford does not cover well (J)

- Reading a given tableau for meaning (optimal or not, values, which constraints bind, effect of a small change): only Ex30.1A Q2, Q4 and Ex30.1B Q5 go from tableau back to the problem, with no worked example.
- Cambridge and Hodder are reviewed separately; no comparison with them is made here.
