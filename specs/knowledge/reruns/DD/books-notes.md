# DD textbook notes

Status: built by one agent; audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Not independently approved.

Books: C4 (Cambridge ch.4, cited by PDF page 1-29) and H3 (Hodder ch.3, cited by printed page 43-57, which is PDF page 1-15). Oxford (O14, O30) is in books-notes-oxford.md. The worked examples and exercise questions are in cases.md, with defect codes matching those below. Wording here is our own. (J) marks a judgement.

Specification (spec page 29 and AS page 22): DD1 formulate constrained optimisation problems; DD2 solve them by graphical methods; DD3 use the Simplex algorithm to maximise and minimise, including slack variables; DD4 interpret a Simplex tableau. DD1 and DD2 are AS and A level. DD3 and DD4 are A level only.

## Read first: printed errors not to copy

| Code | Where | What is printed | What is right |
|---|---|---|---|
| H3-D1 | H3 pp51-53, WE3.7 | Minimum of 2x+y−3z is −9.5 at (0.5, 0, 3.5) | The problem is unbounded: no minimum. (0,10,22) is feasible and gives −56 |
| H3-D2 | H3 p53, Step 7 | Stop when no variable has a negative objective coefficient and a positive entry elsewhere in its column | A negative objective coefficient with no positive entry means the objective is unbounded, not that the optimum is reached |
| C4-D2 | C4 p5, WE4.4 | Cost 120−x+2y | 120+x+2y |
| C4-D1 | C4 pp5-6, WE4.5 | A constraint with its y missing | 4x+3y ≥ 15.625 |
| C4-D11 | C4 p21 | Three tableaux, one meant to be correct | All three have a wrong sign |
| C4-D12 | C4 p22, Ex4C Q5 | Next pivot for a maximisation | The problem is unbounded |

## Where the books differ

| Point | C4 | H3 |
|---|---|---|
| Names of quantities | Variables, objective function, constraints; non-negativity constraints also called "trivial" | "Control variables", objective function, "constrained optimisation" |
| Graph | Unwanted side shaded (WE4.7 shades the region and says so); "optimum vertex", "objective lines" | Unwanted side shaded; feasible region R; "objective line method" |
| Integer solutions | Check points near the optimum, overlay a grid, or tabulate the best y for each x; warns the answer may be far from the vertex | Check neighbouring integer points; says this does not guarantee optimality |
| Slack names | s, t, u or s1, s2 | s1, s2, s3 |
| Tableau | P, variables, slacks, unnamed right-hand column | P, variables, slacks, "Value", plus an "Equation" column of circled numbers that keep counting up; pivot element circled |
| Row reference | "Row 1" is the objective row | By equation number |
| Pivot column | Any negative; usually the most negative, earliest on a tie | Any negative; the most negative is "conventional"; "ratio test" for the row |
| Basic variable | Column of 0s and a single 1 | p50: appears in only one row (non-basic: in more than one). p53: a single 1 and otherwise zeros |
| Stopping | No negative entry in the objective row | As H3-D2 (wrong for unbounded cases); in WE3.6, all coefficients positive |
| Minimising | Maximise Q = −P, given non-negative variables and a feasible origin | "Sometimes" by maximising −P, still lettered P |
| Restrictions on Simplex | Maximise; ≤ with non-negative right-hand side; variables non-negative | ≤ form and non-negative right-hand side; names two-stage and big-M as the variations for ≥ |
| Second year or A level marking | Simplex section flagged Y2 | Not flagged |

## C4 (Cambridge)

### Sequence
1. Opener and prior knowledge: shading inequalities, simultaneous equations (pp1-2).
2. Section 1, formulating (pp3-8): definition; variables, constraints, objective; a first sketch of a feasible region (WE4.2); text, table, ratio and percentage constraints; eliminating a variable. WE4.1-4.6, Exercise 4A (8 questions, including redundant constraints and an unknown coefficient).
3. Section 2, graphical solutions (pp9-14): objective lines, optimum vertex or edge, vertex testing, integer points, parameters. WE4.7-4.9, Exercise 4B (10 questions).
4. Section 3, Simplex (pp15-24, marked as second year): slack variables, standard form, initial tableau, pivot choice, iteration, basic and non-basic variables, interpreting, stopping, minimising. WE4.10-4.17, one "spot the correct solution" item, Exercise 4C (10 questions).
5. Checklist (pp24-25) and Mixed practice 4 (pp26-29, 14 questions; two are marked as from AQA papers of 2016 and 2015).

### Definitions
- Standard linear programming problem: maximise or minimise a linear objective of non-negative variables under linear inequality constraints (KP4.1 p3). Formulating means defining variables (with units), writing constraints and stating the objective with "maximise" or "minimise".
- Feasible region: where every constraint holds (KP4.2 p3).
- Objective line: a line of constant objective value. Optimum vertex: where the sliding line last touches the region; a whole edge is optimal if both its ends are (KP4.3 p9).
- Slack variables: non-negative variables added to turn inequalities into equations (KP4.4 p15).
- Basic variable: its column is all 0s with a single 1; the others are non-basic (KP4.6 p17). An iteration swaps one of each.

### Notation and Simplex conventions
- Standard form for Simplex (KP4.5 p15): maximise; every non-trivial constraint is (linear expression) ≤ non-negative constant; all variables non-negative; any number of variables.
- Tableau: columns P, the variables, the slacks, then an unnamed right-hand column. The objective row is first and is written P − (objective) = 0, so a maximisation starts with negated coefficients. A ≥ constraint with a zero or negative constant is multiplied by −1 (WE4.11 pp15-16).
- Slacks are s, t, u or s1, s2 (p15).
- Rows are counted including the objective row ("row 3" is the second constraint).
- Pivot column: any column with a negative objective entry; usual choice the most negative, earliest column on a tie (p16). Pivot row: smallest ratio of right-hand value to a positive column entry; ties broken either way (p16). Zero ratios are allowed.
- Iteration: divide the pivot row by the pivot, then add or subtract multiples of the new pivot row from every other row (p16).
- Stop when the objective row has no negative entry (KP4.8 p18).
- Reading: a basic variable takes the right-hand value of its row; non-basic variables are 0; values are never read from the objective row (KP4.7, pp17-18).
- Minimise P by maximising Q = −P (KP4.9 p20), stated as usable when the variables are non-negative and the origin is a vertex of the feasible region.
- Graphs: the unwanted side is shaded so the feasible region is left clear (KP4.2, WE4.2). WE4.7 does the opposite and says so (p9).
- Integer restrictions: check integer points near the optimal vertex, or list the best y for each integer x (pp10-12).

### Warnings the book gives
- Get gradients of constraint lines right (p4).
- Values read off a graph may not be accurate enough; solve the equations (p9).
- The best integer point need not be near the optimal vertex when the objective line is nearly parallel to an edge (p11).
- A wrongly chosen pivot shows up as a negative right-hand value (p17). (J: this detects a wrong row, not a wrong column.)
- Read variable values from the final column, not the objective row (p18).
- Advice: substitute trial values to draw ratio constraints (p4); vertex testing is usually easier, the objective line is better when coefficients change or integers are required (p10); show the ratios and name the pivot (p17); use fractions (p17).

### Points to watch that the book does not state
- A decision variable that appears in only one constraint, with coefficient 1, and not in the objective has a unit column from the start. The basic-variable rule then reads it as basic together with that row's slack (Ex4C Q7 and Q9).
- A negative objective column with no positive entry means the objective is unbounded. The chapter never says this, and Ex4C Q5 is such a tableau.
- Degenerate (zero-ratio) pivots occur (WE4.12, Ex4C Q5) without comment.

### Printed defects

| Code | Where | What is printed | What is right |
|---|---|---|---|
| C4-D1 | p5-6, WE4.5 | The y is missing from the carbohydrate constraint in every line (80x+60 ≥ ..., 4x+3 ≥ 15.625) | 80x+60y ≥ 312.5, so 4x+3y ≥ 15.625 |
| C4-D2 | p5, WE4.4 | Cost simplified to 120−x+2y; "maximise x−2y" | 120+x+2y; maximise −x−2y. The vertex is still (10,20), but the cost is £170, not £150 |
| C4-D3 | p7, Ex4A Q1 | One feasible point asked for among four | Two satisfy x > 3y: (20,4) and (200,60) |
| C4-D4 | p7, Ex4A Q2 | One point outside the region asked for | Two are outside: (3,2) and (2,2) |
| C4-D5 | p7-8, Ex4A Q4 | No length of working day | The constraints need it |
| C4-D6 | p9, KP4.3 | The objective is said to have the form y = mx+c, and a larger c to mean a larger objective | c rises with the objective only if the coefficient of y is positive |
| C4-D7 | p10, WE4.7b | As k grows the gradient of the objective line "decreases" | The gradient −1/k increases; the line gets less steep |
| C4-D8 | p11, WE4.9 | (6,3) called the optimal vertex | It is the best integer point, not a vertex |
| C4-D9 | p18, WE4.15 margin | Zeros created in the x column | The pivot column is z. The margin panel is also cut off at its right edge |
| C4-D10 | p19, WE4.16a | Check written as x+y+x = 10 | x+y+z = 10 |
| C4-D11 | p21, Work it out 4.1 | All three tableaux show +4 for z in the second constraint; headed P | The constraint has −4z; the objective column is for Q = −P |
| C4-D12 | p22, Ex4C Q5 | Next pivot asked for a maximisation | The problem is unbounded (in the x column). A next pivot can still be given: z is also negative and the 3 in that column (ratio 0) is legal |
| C4-D13 | p26, Mixed Q1 | Four points given as the vertices | (5,3) is inside the triangle of the other three |
| C4-D14 | p3, KP4.2 | The end of the box is overprinted by the next heading | Layout only |
| C4-D15 | p10, WE4.7(c) | The figure still shades up to 2x + y = 8, where shading means feasible | The constraint is now 2x + y ≤ 6; the vertices in the text are right |

### Outside the specification
Nothing in the chapter needs a method beyond DD1-DD4 (J). The matrix-equation view of a tableau (p16) is an aside, and the chapter points forward to Simplex in game theory (p20), which is topic DF. There is no two-stage or big-M method. Every Simplex problem can be started from the origin, but Ex4C Q10 as set (with z ≥ 4) is not in standard form until z is eliminated or shifted.

## H3 (Hodder)

### Sequence
1. Opening question and section 1, formulating (p43): one example.
2. Section 2, solving graphically (pp44-46): shading, objective line, vertex values, integer points, minimisation with ≥ constraints. WE3.2-3.4, Activity 3.1, Exercise 3.1 (pp46-48, 10 questions, two (Q6, Q7) marked as from MEI papers).
3. Section 3, Simplex (pp48-53): slack variables, equations beside the tableau, ratio test, pivot column and row, basic variables, second iteration, restrictions, minimising with three variables. WE3.5-3.7.
4. Exercise 3.2 (pp53-54, 5 questions) and Exercise 3.3 (pp54-56, 8 questions); learning outcomes and key points (p57). The learning outcomes repeat the wording of DD1-DD4.

### Definitions and notation
- Linear programming solves logistical problems with linear constraints; the objective function is what is to be maximised or minimised; x and y are control variables (p43).
- Feasible region: where all constraints hold; vertices are its corners (p44).
- Slack variable: the non-negative amount added to make a ≤ constraint an equation; the larger it is, the further the point is from that line (p48).
- Ratio test: divide each right-hand value by the pivot-column entry and take the lowest; only rows with a positive entry count (pp49, 52).
- Objective row written P − (objective) = 0; the start is the origin, P = 0 (pp48-49).
- Each iteration moves to another vertex when there are two control variables (p49).
- Pivot row is divided to make the pivot 1, then added to or subtracted from the other rows (pp49-50).
- Reading a tableau: non-basic variables are zero; basic ones take the right-hand value (pp50, 53).

### Warnings and advice the book gives
- Integer answers: consider neighbouring points inside the region; state the answer in context (p45).
- Show the ratio test working and name the pivot row (margin, p50).
- The most negative column need not give the biggest gain in the end (p49).
- Restrictions: ≤ constraints and non-negative right-hand values; this does not apply to the objective row (p51).
- The pivot-column entry must be positive, otherwise the objective would fall (p52).

### Printed defects

| Code | Where | What is printed | What is right |
|---|---|---|---|
| H3-D1 | pp51-53, WE3.7 | An optimum for an unbounded problem. The tableaux themselves are arithmetically right | No minimum exists: (x, y, z) = (1/2 + t/2, t, 7/2 + 7t/2) is feasible for every t ≥ 0 with value −19/2 − 17t/2 |
| H3-D2 | p53, WE3.7 Step 7 | A stopping rule that ends on an unbounded column | See above |
| H3-D3 | p44 | The maximum is at a vertex unless the objective line has the gradient of a constraint line | It is still attained at a vertex; a whole edge is optimal only if the parallel constraint line is the edge where the objective line leaves the region |
| H3-D4 | p46 Ex3.1 Q1 and p47 Q5 | Non-negativity not stated | Needed in general; these two answers are the same either way |
| H3-D5 | p54, Ex3.2 Q5 | "tempoary" | Spelling only |
| H3-D6 | p56, Ex3.3 Q6 | A full stop stands where a comma is needed after the first time value | Harmless |

The figure for WE3.4 (p46) labels the meeting of y = 3 and y = 3x as C, which is outside the feasible region.

### Outside the specification
The two-stage Simplex and big-M methods are named on p51 and not taught. Nothing else in the chapter goes beyond DD1-DD4 (J).

## Gaps that both books leave (J)
- Neither says how to recognise an unbounded problem from a tableau.
- Neither discusses degenerate (zero-ratio) pivots, although both set them.
- Multiple optima are seen through examples (C4 WE4.7b, Ex4C Q8; H3 Ex3.3 Q5); neither gives the tableau sign of them (a zero objective entry under a non-basic variable).
