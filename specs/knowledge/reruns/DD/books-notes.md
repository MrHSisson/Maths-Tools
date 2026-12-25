# DD textbook notes

Status: built by one agent, not audited.

Books: C4 (Cambridge ch.4, cited by PDF page 1-29) and H3 (Hodder ch.3). Oxford (O14, O30) is in books-notes-oxford.md. The worked examples and exercise questions are in cases.md, with defect codes matching those below. Wording here is our own. (J) marks a judgement.

Specification (spec page 29 and AS page 22): DD1 formulate constrained optimisation problems; DD2 solve them by graphical methods; DD3 use the Simplex algorithm to maximise and minimise, including slack variables; DD4 interpret a Simplex tableau. DD1 and DD2 are AS and A level. DD3 and DD4 are A level only.

## C4 (Cambridge)

### Sequence
1. Opener and prior knowledge: shading inequalities, simultaneous equations (pp1-2).
2. Section 1, formulating (pp3-9): definition; variables, constraints, objective; a first sketch of a feasible region (WE4.2); text, table, ratio and percentage constraints; eliminating a variable. WE4.1-4.6, Exercise 4A (8 questions, including redundant constraints and an unknown coefficient).
3. Section 2, graphical solutions (pp10-15): objective lines, optimum vertex or edge, vertex testing, integer points, parameters. WE4.7-4.9, Exercise 4B (10 questions).
4. Section 3, Simplex (pp16-24, marked as second year): slack variables, standard form, initial tableau, pivot choice, iteration, basic and non-basic variables, interpreting, stopping, minimising. WE4.10-4.17, one "spot the correct solution" item, Exercise 4C (10 questions).
5. Checklist (pp24-25) and Mixed practice 4 (pp26-29, 14 questions; two are marked as from AQA papers of 2016 and 2015).

### Definitions
- Standard linear programming problem: maximise or minimise a linear objective of non-negative variables under linear inequality constraints (KP4.1 p3). Formulating means defining variables (with units), writing constraints and stating the objective with "maximise" or "minimise".
- Feasible region: where every constraint holds (KP4.2 p3).
- Objective line: a line of constant objective value. Optimum vertex: where the sliding line last touches the region; a whole edge is optimal if both its ends are (KP4.3 p10).
- Slack variables: non-negative variables added to turn inequalities into equations (KP4.4 p16).
- Basic variable: its column is all 0s with a single 1; the others are non-basic (KP4.6 p18). An iteration swaps one of each.

### Notation and Simplex conventions
- Standard form for Simplex (KP4.5 p16): maximise; every non-trivial constraint is (linear expression) ≤ non-negative constant; all variables non-negative; any number of variables.
- Tableau: columns P, the variables, the slacks, then an unnamed right-hand column. The objective row is first and is written P − (objective) = 0, so a maximisation starts with negated coefficients. A ≥ constraint with a zero or negative constant is multiplied by −1 (WE4.11 p17).
- Slacks are s, t, u or s1, s2 (p16).
- Rows are counted including the objective row ("row 3" is the second constraint).
- Pivot column: any column with a negative objective entry; usual choice the most negative, earliest column on a tie (p17). Pivot row: smallest ratio of right-hand value to a positive column entry; ties broken either way (p17). Zero ratios are allowed.
- Iteration: divide the pivot row by the pivot, then add or subtract multiples of the new pivot row from every other row (p17).
- Stop when the objective row has no negative entry (KP4.8 p19).
- Reading: a basic variable takes the right-hand value of its row; non-basic variables are 0; values are never read from the objective row (KP4.7, p18-19).
- Minimise P by maximising Q = −P (KP4.9 p20), stated as usable when the variables are non-negative and the origin is a vertex of the feasible region.
- Graphs: the unwanted side is shaded so the feasible region is left clear (KP4.2, WE4.2). WE4.7 does the opposite and says so (p10).
- Integer restrictions: check integer points near the optimal vertex, or list the best y for each integer x (pp11-13).

### Warnings the book gives
- Get gradients of constraint lines right (p4).
- Values read off a graph may not be accurate enough; solve the equations (p10).
- The best integer point need not be near the optimal vertex when the objective line is nearly parallel to an edge (p12).
- A wrongly chosen pivot shows up as a negative right-hand value (p18). (J: this detects a wrong row, not a wrong column.)
- Read variable values from the final column, not the objective row (p19).
- Advice: substitute trial values to draw ratio constraints (p4); vertex testing is usually easier, the objective line is better when coefficients change or integers are required (p11); show the ratios and name the pivot (p18); use fractions (p18).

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
| C4-D6 | p10, KP4.3 | The objective is said to have the form y = mx+c, and a larger c to mean a larger objective | c rises with the objective only if the coefficient of y is positive |
| C4-D7 | p11, WE4.7b | As k grows the gradient of the objective line "decreases" | The gradient −1/k increases; the line gets less steep |
| C4-D8 | p12, WE4.9 | (6,3) called the optimal vertex | It is the best integer point, not a vertex |
| C4-D9 | p18-19, WE4.15 margin | Zeros created in the x column | The pivot column is z. The margin panel is also cut off at its right edge |
| C4-D10 | p19, WE4.16a | Check written as x+y+x = 10 | x+y+z = 10 |
| C4-D11 | p21, Work it out 4.1 | All three tableaux show +4 for z in the second constraint; headed P | The constraint has −4z; the objective column is for Q = −P |
| C4-D12 | p22, Ex4C Q5 | Next pivot asked for a maximisation | The problem is unbounded |
| C4-D13 | p26, Mixed Q1 | Four points given as the vertices | (5,3) is inside the triangle of the other three |
| C4-D14 | p3, KP4.2 | The end of the box is overprinted by the next heading | Layout only |

### Outside the specification
Nothing in the chapter needs a method beyond DD1-DD4 (J). The matrix-equation view of a tableau (p17) is an aside, and the chapter points forward to Simplex in game theory (p20), which is topic DF. There is no two-stage or big-M method: every Simplex problem starts with the origin feasible.
