# Corpus: Linear Programming (chapter DD) — running list of question styles

**Status:** first fill, 2026-11-21, from the textbook chapter Harry sent (Chapter 4 "Linear programming": sections 1 to 3, Exercises 4A to 4C, Work it out 4.1, Mixed practice 4). Past papers added 2026-12-07 (see the last section). Add rows whenever a source shows a style; do not delete rows.

**Purpose.** Same as the Further Mechanics list (`specs/corpus/mechanics-mc-question-styles.md`): record each *style* (the shape of a question, never its wording or numbers) so that sub-tools can be formed from the styles and every worked example and exercise question has a home. See `specs/linear-programming.md` section 9 for what the textbook settled.

**Rules.** Shapes only. One row per style. `Home` is a sub-tool key (`formulate`, `region`, `optimise`, `setup`, `pivot`, `interpret`) or `UNHOMED` while none covers it; when several UNHOMED rows share a skill, propose a sub-tool.

**Correction, 2026-11-21.** Section 1 of the chapter and Mixed practice 11 carry no A-level marker, so three-variable formulation (L08) and the 2015 chain (L12, L33) are AS content. Only section 3 and the Y2-marked Mixed practice questions are A2.

**Sources.**
- **T4**: the Cambridge textbook (A-Level Further Mathematics for AQA Discrete Student Book, Year 1 & 2), chapter 4 Linear programming (WE = worked example, Ex = exercise question, MP = Mixed practice question). Y2 marks A-level only content (section 3 and the Y2 MP questions); sections 1 and 2 are AS and A-level.
- **AQA**: two Mixed practice questions are marked as AQA past-paper questions (2015, 2016): shapes recorded below as chain patterns for the later exam-style pass.

## Formulate (DD1)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L01 | Choose variables for a worded two-variable problem (state what each letter means, with units when appropriate), then write the objective and say maximise or minimise | T4 WE4.1a,b; Ex4A 4a | DD1 | AS | formulate |
| L02 | Write every constraint from a context where each item uses a fixed amount of a limited resource (length and mass; fruit and water; mixing and finishing time), plus non-negativity and (when items are whole) "integers" | T4 WE4.1c, WE4.3; Ex4A 4b | DD1 | AS | formulate |
| L03 | A resource constraint given only as "enough for A or for B" (a ratio of capacities), turned into a single inequality by assuming a number of units | T4 WE4.3 (the filling) | DD1 | AS | formulate |
| L04 | Constraints given in a table of quantities used per unit and amounts available (five ingredients, two products) | T4 Ex4A 5 | DD1 | AS | formulate |
| L05 | "At least" and "at least twice as" relations between two quantities (one of them a lower bound, one a ratio) | T4 WE4.4 | DD1 | AS | formulate |
| L06 | A remainder variable eliminated by substitution (the third use of the total is the total minus the other two), so the objective is written in two variables with a constant | T4 WE4.4 (turf cost); WE4.6b (sleep time) | DD1 | AS | formulate |
| L07 | Percentage constraints on shares of a total (a range of percent of calories; a minimum percent of study time), turned into linear inequalities | T4 WE4.5, WE4.6 | DD1 | AS | formulate |
| L08 | Three-variable formulation, then the same problem reduced to two variables by using up all the time | T4 WE4.6a,b | DD1 | AS | formulate |
| L09 | Choose which of four points is feasible given a word constraint ("more than three times") | T4 Ex4A 1 | DD1 | AS | formulate |
| L10 | Decide which of four points is NOT in a feasible region given its inequalities | T4 Ex4A 2 | DD2 | AS | region |
| L11 | Write constraints on two variables as inequalities from a short wordy list ("non-negative", "at most", "no more than three times") | T4 MP3 | DD1 | AS | formulate |
| L12 | A problem with a unit change (tonnes against kilograms), several ingredients, a "must make at least" and an extra condition ("exactly half is …") that turns a three-variable set into two variables; show the constraints become the given list | AQA 2015 in T4 MP11a,b | DD1 | AS | formulate |
| L13 | Whole-number packs (loaves and trays of six buns): define variables so the objective is linear in the pack count, then solve and say why the real profit might be lower than the model's | T4 MP9 | DD1, DD2 | AS | formulate, optimise |
| L14 | A problem set up in a recognisable earlier worked context and re-run with changed numbers (the study-and-sleep problem, solved by simplex) | T4 Ex4C 10 | DD1, DD3 | A2 | formulate, setup |

## Draw the region and optimise (DD2)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L20 | Draw the feasible region for a list of constraints by shading out the unwanted regions; the feasible region is the unshaded part; plot each line from two points (including a vertical or horizontal line and a line given by a ratio) | T4 WE4.2; Ex4A 3 | DD2 | AS | region |
| L21 | Plot a region for two constraints on a grid with the feasible region shaded (not shaded out): the same skill drawn the other way round | T4 WE4.7a | DD2 | AS | region |
| L22 | Find the exact vertices of the feasible region by solving adjacent boundary lines (fractions or exact decimals), from the list of borders | T4 WE4.8; Ex4B 5; Ex4A 6 | DD2 | AS | region |
| L23 | Optimise by testing every vertex, written in a table of vertex and objective value | T4 WE4.8; Ex4B 2, 3; MP1, MP4a | DD2 | AS | optimise |
| L24 | Optimise by a sliding objective line (two dashed lines at two objective values, arrow of increasing objective), either to find the optimal vertex or to read it off a given diagram | T4 WE4.7a; Ex4B 1 (minimise, diagram given) | DD2 | AS | optimise |
| L25 | Minimising objective on a given region (smallest value at a vertex); an objective with a negative coefficient | T4 Ex4B 1; MP4b | DD2 | AS | optimise |
| L26 | Optimal vertex is given; compute the optimal value of the objective at it | T4 Ex4B 2 | DD2 | AS | optimise |
| L27 | Solve a problem with fractional constraint coefficients (and one with decimal coefficients) | T4 Ex4B 7, 8; MP13 | DD2 | AS | optimise |
| L28 | Integer solution: the optimum at a non-integer vertex; check nearby lattice points, either by a grid of integer points on the region or by listing the greatest feasible y for each integer x and the objective value, to identify the true integer optimum | T4 WE4.8, WE4.9; Ex4B 9, 10 | DD2 | AS | optimise |
| L29 | The trap: with an objective gradient close to a boundary's gradient the best integer point is not next to the optimal vertex | T4 Common error after WE4.8 | DD2 | AS | optimise (built into level 3) |
| L30 | The objective's coefficient is a parameter k: for what range of k does the optimal vertex change; the value of k where an edge becomes optimal (more than one optimal vertex) | T4 WE4.7b; Ex4B 6; MP7 | DD2 | AS | UNHOMED (propose a later `range` sub-tool, or an extension of `optimise`) |
| L31 | A constraint or the objective is changed and the problem is re-solved (new vertices, new optimum) | T4 WE4.7c | DD2 | AS | optimise |
| L32 | Redundant constraints: name them from a formulation and explain algebraically why they do not matter; for what values of a parameter a constraint is redundant; find the vertices in terms of that parameter | T4 Ex4A 7, 8 | DD2 | AS | UNHOMED (propose a `region` extension or a later `redundant` sub-tool) |
| L33 | Full AQA-style chain: write four constraints, show the changed set, draw them on given axes and label the region R, write the objective in two variables, find the best point by an objective line, state the profit and the amount of each product | AQA 2015 in T4 MP11 | DD2 | AS | exam-style pass (later) |

## Simplex (DD3, DD4; A-level only)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L40 | Rewrite ≤ constraints as equations with slack variables (non-negative); sometimes with decimal coefficients and with a ≥ constraint that must first be turned into ≤ | T4 WE4.10; MP5 | DD3 | A2 | setup |
| L41 | Write the objective in the form P − (linear function) = 0 (sign flip of every coefficient); rewrite each constraint with a non-negative RHS, flipping a ≥ to ≤ where needed; add slack variables | T4 WE4.11 | DD3 | A2 | setup |
| L42 | Write the initial tableau (columns: objective variable P, the variables, the slack variables, the right-hand side, unlabelled; objective row first); also its matrix equation | T4 WE4.11; Ex4C 1 | DD3 | A2 | NOT IN THE GENERATOR (Harry, 2026-11-22: the matrix form is another way of writing the same tableau, not a question type for a generator) |
| L43 | Minimising: replace the objective with Q = −P, build and solve the tableau, then give the minimum as −(max Q); sometimes with a constant in the objective | T4 WE4.17; Ex4C 9; MP14 | DD3 | A2 | setup, pivot |
| L44 | Spot the correct initial tableau among three candidates and name the errors in the others (sign error in the objective row; wrong sign handling when minimising) | T4 Work it out 4.1 | DD3 | A2 | setup (an error-spotting presentation) |
| L45 | Choose the pivot: most negative objective-row entry for the column, ratio test over positive entries in that column, state the pivot (and show the ratios) | T4 WE4.12; Ex4C 2, 5; MP2, MP8b | DD3 | A2 | pivot |
| L46 | Carry out one iteration given the pivot: divide the pivot row, then replace each other row by a multiple of the new pivot row (written as "row n ± k × NPR") | T4 WE4.13; Ex4C 6; MP8c | DD3 | A2 | pivot |
| L47 | Solve a full problem to optimality (two or three iterations), giving the values of all variables, slack and the optimum; includes a tableau that must be built first | T4 WE4.15, WE4.16; Ex4C 7, 9, 10; MP10, MP14 | DD3 | A2 | pivot |
| L48 | Same problem with a different first pivot column: investigate whether the final tableau changes (it does not) | T4 WE4.16b; Ex4C 8 | DD3 | A2 | pivot (as an option on the run) |
| L49 | A given tableau with a zero in the RHS of a constraint row (zero ratio) | T4 WE4.12; Ex4C 5 | DD3 | A2 | pivot (a Level 2 hazard) |
| L50 | Read off the values of every variable (basic variables from the column of 0s and a single 1 across to the final column; non-basic are 0), and the objective value | T4 WE4.14; Ex4C 4 | DD4 | A2 | interpret |
| L51 | Say what a zero slack value means (the constraint is at its limit, binding) and which constraints are binding | T4 WE4.14, WE4.15, WE4.17; Ex4C 8c; MP10c | DD4 | A2 | interpret |
| L52 | Is this tableau optimal for a maximise problem? (no negative entry in the objective row), with an explanation | T4 Key point 4.8; Ex4C 3 | DD4 | A2 | interpret |
| L53 | From a tableau, deduce without further work something about the maximum (that the objective row has a negative entry so it is not optimal, and what the pivot column would say about boundedness) | T4 MP6 | DD4 | A2 | interpret | <!-- Harry 2026-11-22: a note for the exam-style pass, not built as a generator question -->
| L54 | Reverse: from an initial tableau write the linear programming formulation it represents (with the objective) | T4 MP8a | DD3 | A2 | setup (a reverse direction) |
| L55 | A tableau containing a parameter k after one iteration: find the pivot used, the optimal solution in terms of k, and k from the optimal value | T4 MP12 | DD4 | A2 | UNHOMED (a parametric tableau; propose to leave to the exam-style pass) | <!-- Harry 2026-11-22: a note for the exam-style pass, not built as a generator question -->
| L56 | The simplex output of a worded problem interpreted in the original context (hours of study, sleep) | T4 Ex4C 10; Ex4C 8c | DD4 | A2 | interpret |
| L57 | Full AQA-style chain: display the problem in a tableau, identify and justify the pivot, two iterations, interpret and state the slack values | AQA 2016 in T4 MP10 | DD3, DD4 | A2 | exam-style pass (later) |

## Notes for the later exam-style pass

- Both AQA questions in the chapter are multi-part chains: formulate or tableau → iterate → interpret, with the working asked for at each stage; 2015 is a graph chain (constraints, change of constraint, draw, objective, optimum); 2016 is a three-variable simplex chain.
- The textbook itself names these error patterns (use them as misconceptions in working): graph gradients wrong when plotting a line; taking an approximate vertex off a graph; assuming the integer optimum is next to the optimal vertex; wrong pivot element (shows as a negative RHS); reading values from the objective row instead of the final column; sign errors when writing the objective row; forgetting to negate when minimising.
- Past papers 7366 and 7367 Paper 3D and legacy D1 and D2 to be added.

## Second textbook: Oxford, Further Mathematics (AS & A-Level), Chapter 14 "Linear programming and game theory 1" (T14), section 14.1 only (2026-11-21)

The game theory half is ignored. T14 = worked examples 1 to 5 and Exercises 14.1A, 14.1B. Rows added; the first-textbook rows are unchanged.

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L60 | Per-item amounts given as decimals (kg per kg, hours per chair) with a stock or hours available; tidied to whole numbers by a multiplier; two or three variables | T14 Ex1, Ex4 | DD1 | AS | constraint L2 (Decimal Amounts) |
| L61 | Upper limits on sales or demand for each item ("can sell at most …"), and a minimum order for each ("at least … litres of each") | T14 Ex1, Ex5 | DD1 | AS | constraint L1 (bounds) |
| L62 | "Each must get at least a third of the whole" for each variable: a pair of share constraints of the total | T14 Ex2 | DD1 | AS | constraint L2 (fractions, pair) |
| L63 | "At least one A to every k B" where A is one or several variables, and "at least one X to every Y" (a fraction below 1) | T14 Ex1B 6 | DD1 | AS | constraint L1 (multiples, m below 1) |
| L64 | Blend: each source has known percentages of components; the mix must have at least p% of one component (share of the whole mix) | T14 Ex5 | DD1 | AS | constraint L2 (Blends) |
| L65 | Average or concentration over the mix: investments with interest rates, overall at least 8%; drinks with alcohol percentages, at least 20% alcohol | T14 Ex1B 2, 4 | DD1 | AS | constraint L2 (Blends) |
| L66 | Amount of a component in the mix at most or at least a quantity (at most 30 ml of alcohol; at least 100 ml of liquid in all) | T14 Ex1B 2 | DD1 | AS | constraint L2 (Decimal Amounts) and L1 (total) |
| L67 | A fixed total with an equality (each packet contains exactly 60 chews; 50 places filled), and a bound on each type ("no more than 30 of each type") | T14 Ex1B 6, 7 | DD1 | AS | constraint L1 (exactly, each); problem L2 |
| L68 | Per-packet scaling: stock of an ingredient shared over N packets so the per-packet amount is stock ÷ N, with grams and kilograms | T14 Ex1B 7 | DD1 | AS | problem L2 (units) |
| L69 | Capacity of vehicles against people carried (a car carries 5, a minibus 12, 80 to carry), and a limit on drivers capping the number of vehicles | T14 Ex1B 1 | DD1 | AS | problem L1 or L2 (resource ≥, total bound) |
| L70 | Variables are running times at rates per hour ("process 4 tonnes of paper per hour") with a consignment to process: a requirement ≥ | T14 Ex2 | DD1 | AS | constraint L1 (resource ≥), a context with time variables |
| L71 | Objective: cost minimised; profit in pence per item written in pounds; a single-variable objective ("investment in bonds as great as possible") | T14 Ex1, Ex1B 4 | DD1 | AS | problem |
| L72 | "Half of the sales are type C" turns three variables into two (`z = x + y`), the objective and all constraints rewritten by substitution; also "50 places, rewrite to minimise C = 8x + 3y + 600" | T14 Ex4b, Ex1B 6b | DD1 | AS | problem L2 (confirms L06, L08, L12) |
| L73 | A fixed total of land or money is split between two uses, with "no more than 25 in all" and "more than 15 of either type" | T14 Ex1B 5, 4 | DD1 | AS | constraint L1; problem L1 |
| L74 | Strict wording ("more than", "fewer than") and the dotted-boundary convention for < and > | T14 note; T4 Ex4A 1 | DD1, DD2 | AS | constraint (strict operators throughout, decided 2026-11-21, no option); graphical (dotted line) |
| L75 | Graphical: given a formulation (with lower bounds like x ≥ 10), draw the feasible region and one position of the objective line, then find the optimum; check the integer points near the vertex satisfy every constraint (not obvious from the graph) | T14 Ex1A 2, Ex1B 5, Ex4 | DD2 | AS | graphical `region`, `optimise`, `integer` |
| L76 | Graphical edge case: objective line parallel to a boundary, so every point on the boundary is optimal | T14 summary | DD2 | AS | graphical (`range`, later) |

## Second textbook, Oxford chapter 30 "Linear programming and game theory 2" (T30), simplex and games (2026-11-21)

Read in full (34 pages): section 30.1 (the simplex algorithm), Exercises 30.1A and 30.1B, worked Examples 1 to 4, section 30.2 (games as linear programmes), the summary, the review and the Assessment. Shapes only. New styles are rows L77 onward; styles already in L40 to L57 that T30 repeats are noted. The plan built from it is `specs/linear-programming-simplex.md`.

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L77 | Start from a feasible vertex that is not the origin: a ≥ constraint written as ≤ gives a negative right-hand side, so **pivot on a negative coefficient in that row** to reach the first basic feasible solution, then run the algorithm | T30 Ex 4, summary, review 3 | DD3 | A2 | solve, setup (Starting Form: a ≥ constraint) |
| L78 | Lower bounds on the variables (x ≥ 10 …): substitute X = x − 10 so the origin is feasible, solve, and translate the answer back | T30 Ex30.1B 2 | DD3 | A2 | solve (Starting Form: a lower bound) |
| L79 | An equality constraint: use it to eliminate a variable and restate as a smaller problem, or replace it by two inequalities and solve; compare | T30 Ex30.1B 11 | DD3 | A2 | solve (Starting Form: an equality) |
| L80 | A table of decimal amounts per unit (juices as proportions, sauces in kg) with the stock available and the profit per unit: formulate, **simplify to integer coefficients**, set up the tableau, solve, and state the amount of each raw material left over | T30 Ex30.1B 6, 7; Assessment 4 | DD1, DD3, DD4 | A2 | setup, solve, interpret (Context: a table) |
| L81 | A four-variable, four-constraint table (boxes of vegetables) solved by simplex; then explain why the optimum is **not a solution of the original problem** (a fraction of a box) and use it to reach a practical plan | T30 Ex30.1B 8, 5d, 5e | DD3, DD4 | A2 | interpret (is it practical?), solve (Level 3 size) |
| L82 | Given the tableau after one or two iterations (or the final one), state the values of **every** variable including the slacks and P, and explain the significance of each slack in the story | T30 Assessment 4c, 4d; Ex30.1A 2, 4 | DD4 | A2 | interpret |
| L83 | From an initial tableau write down the original formulation (objective and constraints as inequalities) and explain the meaning of s and t | T30 Ex30.1A 2a, 4a; Ex30.1B 5a, 5b | DD3, DD4 | A2 | setup (the reverse), interpret |
| L84 | Error analysis: a miscopied number makes the problem infeasible, another makes it unbounded; show how the tableau breaks down (no admissible pivot row, or negative values that cannot be cleared) and explain with a sketch graph | T30 Ex30.1B 12 | DD3 | A2 | UNHOMED (outside the AQA wording; exam-style pass, if at all) |
| L85 | Short explanation parts, each with its own mark: "state and explain why this value is the pivot"; "explain how you know the solution is not optimal"; "write down the solution illustrated by this tableau and say whether it is optimal" | T30 Assessment 1c, 1e, 4c | DD3, DD4 | A2 | pivot, interpret (stock wording, section 3.3 of the plan) |
| L86 | Name the slack variables and rewrite the objective as an equation involving them (the objective row in terms of s and t) | T30 Assessment 1a | DD3 | A2 | setup |
| L87 | A zero-sum game as a linear programme: add a constant so every payoff is non-negative, P = v, one constraint per opposing strategy (v ≤ the expected payoff), the probabilities' sum as a ≤ 1 constraint with a slack, solve by simplex, subtract the constant back; B's strategy by equalising; or replace p₃ by 1 − p₁ − p₂ for a smaller tableau | T30 section 30.2, Exs 1 to 4; Ex30.2A, 2B; Assessment 7, 8 | DF6 | A2 | game theory chapter (planned later; reuses setup, pivot, solve) |

Notes for the plan: the Assessment's mark allocations ([2] display in a tableau, [2] state and explain a pivot, [4] one iteration, [1] explain not optimal, [5] find the optimum; [4] define variables and formulate, [6] the tableau after one iteration, [3] state the solution and whether optimal, [2] the significance of the slacks) are the structure of the model answer. The book's slack letters are s, t, u with two variables and **r, s, t** with three. Its tableaux use mixed numbers throughout and always exact fractions.


## Past papers: the Exampro collections (added 2026-12-07)

Every question on linear programming from the four Exampro collections Harry sent, read in full (114 questions): question text, mark schemes and examiner reports where the collection has them. **Shapes only**: no wording, numbers or mark-scheme text from the papers is copied here. The legacy collections carry no mark scheme in the PDFs sent, so legacy part marks below are the printed mark per part.

**Sources.**
- **XA**: A-level, current specification (Paper 3D style), 6 questions. Mark schemes and examiner reports included.
- **XAL**: A-level, legacy specification (D1 and D2 style), 40 questions. Questions only.
- **XS**: AS, current specification, 9 questions. Mark schemes and examiner reports included.
- **XSL**: AS, legacy specification (D1 style), 59 questions. Questions only.
- A number after a source is the question number in its collection (`XAL 12` = question 12). Letters are parts.

**How the rows below relate to the first fill.** A style that is already a row above is **not** repeated: it is listed under "Seen again" with its new sources, so the old rows stay the single home of each style. Only a style with no row yet gets a new ID (L90 onward). IDs are shared with the textbook rows (the first free ID is L90).

### New rows: formulate and graphical (AS, DD1 and DD2)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L90 | **Three-variable formulation with a stated count of inequalities** ("find six inequalities, in addition to the three non-negativity ones, simplifying each"): a table of what each of three products (named in a series: gold, silver, bronze; basic, standard, luxury) uses of three or four resources, an amount available for each, plus extra rules of the kinds below; every inequality simplified to integer coefficients | XSL 2, 3a, 5a, 6a, 9, 10a, 11a, 12a, 14, 19, 25a, 28, 35, 37a, 50a | DD1 | AS | formulate (three variables) |
| L91 | The extra rules of L90 are drawn from a short list: a resource used **at least** a stated amount (a ≥ among ≤ constraints); a **total** of items at least or at most a number; "**more** of one type than another" (a strict comparison between two variables, three or more in a row: a > b > c); "**no more than p%** (or at least p%) of the total are one type" (a share of a sum of the variables, then cleared of fractions); "at least twice as many …" | XSL 2, 3, 5, 9, 10, 12, 14, 19, 28, 35, 37; XS 2 | DD1 | AS | formulate (extra rules; builds on L05 and L07) |
| L92 | **Reduce to two variables by a stated equality** ("one day he makes the same number of silver as bronze"; "twice as many soft as firm"; "the same number of luxury as basic"; "just one jar of peaches in each"): substitute into every inequality **and** the objective, simplifying | XSL 3b, 5b, 6b, 12b, 25b, 41b, 51c | DD1, DD2 | AS | formulate (a reduction step; extends L06 and L08) |
| L93 | **"Show that" the reduced (or a single) inequality**: the answer is given, the working that reaches it is what earns the mark; also "show that one of the constraints leads to …", and "state, giving a reason in each case, why the situation can be modelled by these six inequalities" | XSL 3b, 5b, 6b, 12b, 17a, 21a, 22a, 23a, 24a, 26a, 38a, 40a, 41b, 43a, 45a, 46a, 48a, 49a, 52a | DD1 | AS | formulate (a "show that" mode; the given inequality is a check on the student's own) |
| L94 | The **same graphical chain** run on a chosen reduced problem: draw the lines and the feasible region with the direction of the objective line; read the optimum off the diagram; **state the number of each of the three types** (the third variable recovered from the stated equality); then change the profits ("on another day …", "a new pricing structure") and find the new maximum | XSL 3, 5, 6, 12, 21e, 24e, 25, 39d, 51d | DD2 | AS | region, optimise (the exam chain; see "Chains" below) |
| L95 | **Same region, two or three objectives in separate parts**, each with the point stated: a maximum for each of two objectives that swap their coefficients, a minimum with a negative coefficient (−x + y), and a minimum and a maximum of the same function ("minimum and maximum daily income") | XSL 1b, 4b, 8b, 13b, 33, 36, 17b, 18a, 27b, 31b, 32a | DD2 | AS | optimise (extends L24 and L25; a many-objective option) |
| L96 | **Write the inequalities from a drawn region** ("find the five (or six) inequalities that define the feasible region"): read each boundary line from the picture, including which side is feasible | XSL 18b, 27a, 31a, 32b; 47a (state the equations of the lines, then solve two of them for a vertex) | DD2 | AS | region (the reverse of drawing; extends L10; UNHOMED until a sub-tool takes it) |
| L97 | **Several optimal points**: a new objective whose line is parallel to a boundary, so the optimum is an edge; "find all possible combinations of widgets", "write down the number of different combinations", "state the two different combinations" (integer points on the edge) | XSL 12b(iv), 21e(ii), 24e, 29c(ii) | DD2 | AS | optimise (counts the integer points on an optimal edge; builds on L76) |
| L98 | **Integer points matter**: a scale-up the exam gives ("on a day he works exactly seven hours; only whole boxes are sold"), the best integer point is not the optimum vertex, and the two best combinations tie; also "the minimum profit the company is **sure** to make" (the smallest value over the whole region), and "list all the possible total costs" (every integer point) | XSL 24e, 38c, 54c, 54d | DD2 | AS | optimise (integer; builds on L28 and L29) |
| L99 | **A common unknown price S**: every item sells at the same unknown price; given the maximum total profit, find the **largest and smallest** possible S (S times the number of items is the objective, the bounds come from the item count over the region) | XSL 38d | DD2 | AS | UNHOMED (parametric objective; an extension of L30) |
| L100 | **Critical price**: change one profit (leave the other) so that the optimum moves to a different vertex ("so that he need only work five days"; "the largest whole-number cost for rail so that most go by rail"); the answer is the objective gradient at which two vertices tie | XSL 44c(ii), 49c(iii), 59d (the proportion that can rise to without reducing the maximum income) | DD2 | AS | optimise (parametric objective; extends L30 and L31) |
| L101 | **A mismatch of units inside the formulation**: minutes against hours, seconds against minutes, grams against kilograms; the student converts before writing the inequality | XSL 19, 29, 39, 41, 42, 45, 46, 52, 58 | DD1 | AS | formulate (units; extends L12 and L68) |
| L102 | **Variables that are not the items**: the width and length of a pool, the proportion of cases sent by road, rail and sea (the third is "the rest" as 1000 − x − y), the quantity of a recipe that makes 2 jars or 10 jars, an area given by a density (the area is 1/16 of an x), a plant per m², a cost built up from several unit costs (T = 25x + 30y + 25000), an income per hour from a count and a rate | XSL 16, 44, 49, 55, 56a; XS 4a, 4b(i) | DD1 | AS | formulate (setting up a derived objective or constraint; extends L06) |
| L103 | **A constraint written for a "limited" number that is not an amount**: staff proportional to floor area; an equality (total area is all used) which means the three-variable problem cannot be drawn; **explain why**, then eliminate the variable that the equality fixes | XSL 56 | DD1 | AS | formulate (explain the limitation; an item of the "limitations" family of L110) |
| L104 | **Formulate with the integer statement as a mark**: define the variables as the **products** (number of boxes, not eggs; number of cakes, not eggs and flour), state maximise or minimise and the objective, every constraint, the non-negativity conditions **and that the variables are integers** | XS 2, 3, 4b(i), 7 | DD1 | AS | formulate (the four-mark formulation: B1 define, M1 first, A1 constraints, A1 whole problem; builds on L01 and L02) |
| L105 | **Explain what a given line on a graph means**, with the variables defined ("how the line relates to the problem"), then use the other constraints to complete the graph and find the maximum profit; the student must write the remaining constraints themselves | XS 6a | DD1, DD2 | AS | region, optimise (a part-drawn graph; extends L24) |
| L106 | **A given graph for a changed problem**: "identify which constraint has changed and say how the situation has changed" (the budget grew, a cost fell), then read the optimum from the new graph; best solutions tabulate every vertex with its objective value | XS 4c | DD2 | AS | optimise (extends L31; the reading-a-change part is new) |
| L107 | **A triangular region given by its vertices, the objective P = ax + y with a parameter**, P is maximised at a stated vertex: find the range of values of a (gradient comparisons) and hence the range of P | XS 5 | DD2 | AS | optimise (extends L30; the P range is new) |
| L108 | **A graph-theory link**: inequalities on the degrees of a simple connected graph (x ≥ 1, y ≥ 1, ≤ 6, x + y ≤ 11), draw the region, optimise, then use the degree sum and a graph's edge count to list the feasible points and draw a semi-Eulerian graph | XS 8 | DD2 | AS | UNHOMED (a cross-topic question; probably out of scope for Linear programming, noted for the whole-paper tool) |
| L109 | **Graphical solve in one go (eight marks)**: define the variables, write the cost, the time and the order constraints, plot them, show the feasible region, use an objective line (or a vertex), state the solution in the context | XS 9, 6a(ii) | DD1, DD2 | AS | formulate, region, optimise (an exam chain in one question; see "Chains") |
| L110 | **State a limitation or an assumption** of the model, in the context: the model ignores the garden area; the real number of items must be whole; "all the boxes are sold"; the paper says the model "cannot easily be solved graphically" with three variables | XS 4b(ii), 6b; XSL 56; XAL 28e, 29e, 40d | DD1, DD2 | AS | formulate (a short written part; a stock set of answers) |

### New rows: simplex (A-level, DD3 and DD4)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L120 | **The first pivot column is stated by the question** ("by choosing the first pivot from the y-column", "by increasing x", "starting by increasing z"): the column is not the most negative, the ratio test still decides the row; a later part may ask how many iterations the other column would have needed | XAL 1b, 2b, 4b, 6b, 7b, 8b, 10b, 11b, 14b, 15b, 16b, 17b, 24b, 29c, 30b, 33b, 35b, 36b, 38b; 35c(iii) | DD3 | A2 | pivot (a chosen column; builds on L48) |
| L121 | **Explain why the pivot is this value**: the smallest non-negative ratio of the right-hand side to the entry, in the stated column (the sign trap: a negative entry is not allowed; a zero entry too); also "explain why the initial pivot has value 1 / is 4" for a column stated in the question | XAL 1b(i), 3a(i), 5a(i), 12a(i), 13b(i), 16b(i) | DD3 | A2 | pivot (an explanation, one mark; extends L45 and L85) |
| L122 | **A column with no positive entry**: explain why a pivot cannot be chosen from it; the student identifies the other pivot; later, from a tableau, explain why P has **no finite maximum** (unbounded); then the objective is changed so that it is bounded | XAL 9b | DD3, DD4 | A2 | UNHOMED (unbounded; the text of L84 is the related textbook row) |
| L123 | **Iterate in equation form**: slack variables introduced as equalities (s and t), the objective written as P = constant − a·s − b·x, one iteration "by increasing x", then "these equations show the solution is reached" (every coefficient of a non-basic variable is ≤ 0); no tableau | XAL 35, 36, 37, 38 | DD3 | A2 | UNHOMED (a legacy method; the current specification uses tableaux, noted only so a legacy question is never mis-tagged) |
| L124 | **Name and meaning of the slack variables** ("what name is given to s, t and u?"); write the equation that involves x, y, z and one slack; "how many original inequalities still have slack at the optimum" (the number of non-zero slack values); "state which original inequality still has slack" | XAL 7a, 27a, 27b, 3b(ii), 12d, 27e, 30e, 32c | DD3, DD4 | A2 | setup, interpret (a one-mark vocabulary part; extends L51 and L86) |
| L125 | **The initial tableau is given; write the inequalities it represents** (including a tableau whose objective entry has −k), or write the constraints and the objective from a mid-stage tableau | XAL 6a, 10a, 11a, 14a, 16a, 17a, 24a, 33a | DD3 | A2 | setup (the reverse; extends L54 and L83) |
| L126 | **A parameter k in the objective** (initial tableau with −k): complete the tableau; one iteration with a chosen pivot; the range of k for which the optimum is **not yet** reached; with a stated k (1, then 3) decide whether it is optimal and, if not, iterate again and interpret; or find k from a final tableau | XAL 3c(ii), 4, 6b(ii), 8b(ii), 10b(ii), 6c | DD3, DD4 | A2 | pivot or UNHOMED (a parametric tableau; extends L55) |
| L127 | **A parameter k in a constraint** (k z in one row, k could be negative): display, one iteration choosing a column, the range of k for which the optimum has not yet been reached, then a stated k (negative) and a further iteration | XAL 8 | DD3 | A2 | UNHOMED (parametric tableau; extends L55) |
| L128 | **Optimal tableau with k in the objective row**: the entries (a quadratic in k, then k − 1, then a constant) are the **non-negativity conditions** for optimality; find the range of k (solve the quadratic, then combine with the linear inequality); state the value of the slack variable that goes with the optimal P | XA 5 | DD4 | A2 | UNHOMED (a parametric optimality test) |
| L129 | **Display a problem with a negative coefficient** in the objective or a constraint (P = x − 2y + 3z; 6x + 7y − 4z ≤ 30), slack variables, the right-hand side of the objective row is 0 | XAL 1a, 9a, 19a | DD3 | A2 | setup (negative coefficients; the sign trap of L41) |
| L130 | **Solve to optimality in exact fractions** (two to three iterations, the last two marks for the answer, nine to ten marks of working), given a worded or abstract problem; "giving your answers as exact fractions" | XAL 13, 16, 17, 18, 19, 20b, 21, 23, 24, 25, 26 | DD3, DD4 | A2 | solve (fractions; L47) |
| L131 | **A mid-way tableau with four slack variables** (s, t, u, v) and a basic variable in each of four rows: pivot the next column, state the row, one iteration, **explain why the new tableau solves the problem** (the objective row has no negative entry), state the maximum P and x, y, z, the slack values, how many inequalities still have slack | XAL 12, 27, 32; 34c (slack values and one iteration on a stated variable, then the complete solution) | DD3, DD4 | A2 | pivot, interpret (a Level 3 size; extends L85) |
| L132 | **A tableau for two variables tied to a sketch**: given T0 and T1, apply one iteration to give T2, say why not optimal, give the point each of T0 to T3 represents on a sketch of the feasible region (O, A, B, C, D), and explain how fewer iterations would have worked (a different first column) | XAL 31; 33b (what point does the new tableau represent), 39b | DD3, DD4 | A2 | interpret (the tableau-to-vertex link; a single exam chain) |
| L133 | **Same problem, graphical then simplex**: solve graphically, then apply one iteration of simplex from x = y = 0, identify the point on the graph that the iteration reaches, and give the slack variables in the final solution | XAL 39 | DD3 | A2 | interpret (links tableau to the graph; extends L132) |
| L134 | **Interpret the slack at every stage** of a solution ("interpret the values of the slack variables at each stage"): which resource is left over, where the iteration is on the graph; "state what those slack variables would have represented and their values at the solution" | XAL 37d, 36c, 40c | DD4 | A2 | interpret (extends L51 and L82) |
| L135 | **The full simplex chain with a table of data (three products, three resources)**: state the LP (objective and inequalities) [3]; complete the initial tableau, two rows given [2]; one iteration by increasing a stated variable [5]; second iteration [3 to 4]; state the maximum profit and the batches of each, then comment on the solution (a batch made of zero, a fractional batch, not everyone happy) [3] | XAL 28, 29 | DD3, DD4 | A2 | exam-style (the full chain; see "Chains") |
| L136 | **A tableau with the objective as an equation**: express P in terms of x, y, z from a tableau; the initial tableau also supplies the inequalities | XAL 30a | DD3 | A2 | setup (L86, the reverse) |
| L137 | **Tick-box reading of a final tableau**: four options give P, x and y; the wrong ones read P as the entry 1, take x from the objective row, or take a non-basic variable's value from the right-hand column | XA 1 | DD4 | A2 | interpret (a one-mark multiple choice; extends L50) |
| L138 | **Minimise problem, stated modification**: "state one further modification so that it can be solved by simplex" (maximise −Q or P = 4x + 3y, i.e. the objective is the negative), complete the initial tableau, one iteration, explain why the final tableau is optimal, **state the optimum of the original** (the minimum Q is −P) | XA 3 | DD3, DD4 | A2 | setup, solve (a minimise route; extends L43) |
| L139 | **Formulate, solve, explain and modify**: five inequalities from a worded context (two non-trivial, three trivial); simplex to the optimum (six marks), interpret in the context; "explain how you know you had reached the optimum"; "suggest how the problem could be changed" when the solution makes one product zero (add a lower bound) | XA 6 | DD1, DD3, DD4 | A2 | exam-style (needs a "model critique" part; see "Chains") |
| L140 | **Zero-sum game as an LP, current specification (no constant added)**: explain why a strategy should never be played (dominated; every payoff no more than another row), define the probabilities and v, formulate (maximise P = v, one ≥ per opposing strategy, the probabilities sum ≤ 1, non-negativity), the initial tableau (**four slack variables**; v and the p's in the columns; a row for each ≥ rewritten with v − payoff ≤ 0), one iteration (**the pivot trap**: the sum row has a 1 in the v column, so the ratio is on the right-hand zero rows), read p₁ and p₂ from a part-final tableau and **find p₃ as 1 − p₁ − p₂**, the value of the game from the strategy, then **the opponent plays one column always**: the best response is a single row; the expected payoff | XA 2, 4 | DF6 | A2 | game theory chapter (L87; the first row to carry the pivot trap and the "p₃ = 1 − p₁ − p₂" read) |
| L141 | **Legacy zero-sum game with simplex**: strategy that is dominated (one mark), the three inequalities v ≤ a·p₁ + b·p₂ (two variables because the third strategy is dominated), the initial tableau is given, one iteration, explain not optimal, show the value from a final tableau and the optimal mixed strategy, then **the opponent's optimal strategy by equalising** (assuming the stated value) | XAL 22 | DF6 | A2 | game theory chapter (L87) |

### Seen again: styles that are already rows (not repeated)

| Row | Where it appears again |
|---|---|
| L01, L02 (choose variables; constraints from a use of resources) | XS 2, 3, 7, 9; XSL 5a, 7a, 11a, 15a, 20a, 21b, 22b, 29a, 33a, 36a, 40a, 57a, 58a |
| L04 (constraints in a table) | XS 6; XSL 2, 3, 6, 9, 12, 14, 19, 28 (rows of a table), XAL 28, 29, 34 |
| L07 (a percentage of the total) | XSL 2, 9, 10, 14, 19, 28, 35, 37 (percent of a sum of three variables) |
| L20, L24 (draw the region; objective line) | XS 1a, 6, 9; XSL 1, 3, 4, 5, 6, 7, 8, 9 onward (every graphical part) |
| L22, L23 (vertices; test every vertex) | XS 4c(ii) (the tabulate-every-vertex route the examiner praised) |
| L26 (a stated optimum, compute) | XSL 47c (the four given vertices; solve completely) |
| L28, L29 (integer solutions) | XS 2, 3, 4b, 7 (the integer statement); XSL 38c, 54, 24e |
| L40, L41, L42 (slack, objective row, initial tableau) | XA 3b, 6b, 2b; XAL 1a, 2a, 8a, 9a, 13a, 15a, 18a, 19a, 21a, 23a, 25a, 26a, 28b, 29b |
| L43 (minimise) | XA 3 (see L138) |
| L45, L46 (choose the pivot; one iteration) | XAL 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 14, 15, 24, 30, 33; XA 3b, 6b |
| L47 (solve to the end) | XAL 13, 16 to 21, 23 to 26, 28 to 30, 33, 34, 37, 38 |
| L50, L51, L52 (read the values, slack, is it optimal) | XAL 1c, 2c, 3b, 3c, 5b, 7b, 7c, 10c, 11c, 12b, 12c, 14c, 15c, 16b, 17b, 20a, 27d, 30b, 30d, 32b; XA 3c, 6b(ii) ("the objective row is non-negative"), 1 |
| L55 (a parameter k) | see L126, L127, L128 |
| L57 (a full AQA chain) | XAL 1, 2, 5, 7, 11, 14; XA 3, 6 |
| L83 (reverse) | see L125 |

### Chains for the later exam-style pass (shapes with mark allocations)

Each chain is a sequence of parts, taken from the papers; part marks are the printed marks, so a chain's total is the paper's total. These are the sequences an Exam-style Simplex or Linear programming recipe should draw on (parts from the shared library, recipes in `flowExam.ts` style, never a part written inside a chain).

| Chain | Parts (marks) | Seen in |
|---|---|---|
| **S-1: Legacy three-variable simplex** (the most common A-level shape, 11 to 15 marks) | display in a tableau [2 to 3] → identify the first pivot (column stated) and explain it [2] → iterate [3 to 4] → one further iteration [3 to 4] → interpret the final tableau and state the slacks [3] | XAL 1, 2, 5, 7, 11, 14, 15 |
| **S-2: The same with a parameter** | display with k [2 to 3] → iterate with a chosen column [4] → the range of k for which the optimum is not reached [2] → with a stated k, iterate and interpret [4 to 6] | XAL 4, 6, 8, 10; XA 5 (optimal-tableau form) |
| **S-3: Given a mid-way tableau** | state the pivot column, the pivot and why [2 to 3] → iterate [4 to 5] → explain why optimal [1] → how many inequalities have slack [1] → state the maximum and the values [2] → a parameter from the objective [2] | XAL 3, 12, 27, 32 |
| **S-4: Solve with a table of data and comment** | state as an LP [3] → complete the initial tableau [2] → iterate (a stated column) [5] → iterate [3 to 4] → state the plan and comment on it [3] | XAL 28, 29 |
| **S-5: Current-specification formulate, solve and reflect** | five inequalities [3] → simplex [6] → explain optimum [1] → modify the problem [1] | XA 6 |
| **S-6: Current-specification minimise** | state the modification [1] → initial tableau [2] → iteration [2] → explain optimal [1] → the optimum of the original [2] | XA 3 |
| **S-7: Current-specification game chain** | explain dominance [1] → define and formulate [4] → initial tableau [2 or 3] → one iteration [2 or 3] → read a part-final tableau [1 to 2] → value of the game [1] → opponent's fixed play [2] | XA 2, 4 |
| **G-1: AS formulate and solve (three variables)** | N inequalities from a table [3 to 8] → a stated equality reduces to two variables, show that [2] → draw the region and the objective line [5 to 7] → maximum and the numbers of each type [2 to 4] → a changed objective, re-solve [3 to 4] | XSL 3, 5, 6, 12, 25 |
| **G-2: AS formulate and solve (two variables)** | show that one inequality leads [1 to 2] → formulate [3 to 4] → draw with the objective line [4 to 5] → the maximum [1 to 2] → a new pricing structure [2 to 3] | XSL 21, 22, 24, 26, 33, 42, 43, 52, 57 |
| **G-3: AS formulate, solve and evaluate** | formulate [4] → draw with a part-drawn graph [3] → read the optimum [2 to 3] → state a limitation or an assumption [1] | XS 4, 6, 9 |
| **G-4: AS draw and read** | draw the feasible region [5] → maximum of a first objective [2] → maximum of a second objective [3] | XSL 1, 4, 8, 13, 18, 27, 31, 32 |

### Mark-scheme and examiner-report patterns (misconceptions for the working)

From the current-specification mark schemes and examiner reports (XA, XS); use them as the wrong-method set in a worked solution.

- **Region**: the wrong region is picked as feasible; some students did not draw one of the lines (the line through the origin).
- **Formulation (XS 2, 3, 7)**: variables defined as the resources (the number of eggs) instead of the items (the number of boxes or cakes); the **integer statement** is missing; the objective is missing or not stated as "maximise"; one inequality has a wrong constant.
- **A limitation (XS 4b(ii))**: the limitation is not written in the context (the model has no garden area).
- **Reading a change (XS 4c)**: the constraint that changed is found but its meaning in the situation is not (budget grew); the best solution lists every vertex with its value.
- **Pivot row (XA 2b(ii))**: the row for "the probabilities sum to at most 1" is used as the pivot row.
- **Tableau entries**: sign errors, especially in the slack columns; entries are mixed; slack columns are left out.
- **Optimal test (XA 3c(i))**: "the objective row is positive" instead of "non-negative".
- **The original objective (XA 3c(ii))**: the value of P (or x and y) is stated, but not the **minimum Q = −P**.
- **A game read (XA 2c)**: p₃ is stated as 0 when it is 1 − p₁ − p₂.
- **A parameter (XA 5a)**: the quadratic gives two intervals, but the linear inequality (k ≥ 1) that rules one out is not used; a strict inequality or an equals sign is used.
- **A slack value (XA 5b)**: s = 20 (the right-hand side of the objective row) instead of 0.
- **Examiner praise (XS 4c(ii), XS 1)**: tabulating every vertex with its objective value avoids the gradient mistakes of an objective line.

### Coverage and the gaps (what the first fill did not hold)

- **No row yet (UNHOMED): L96 (inequalities from a picture), L99 and L100 (a parametric objective: the unknown price, the critical price), L103 (a limitation of the model), L108 (graph theory), L122 (unbounded), L123 (equation form), L126 to L128 (a parameter in a tableau), L132 and L133 (a tableau and its vertex), L140 and L141 (game theory).**
- **The Simplex tool already has**: set up, solve, interpret, pivot, Non-standard problems (lower bounds, minimise, ≥, equalities) and Is it practical? (L77 to L81). The new rows ask for **a stated first pivot column (L120)**, **parametric k (L126 to L128)** and **the vertex link (L132, L133)**, none of which the tool offers yet.
- **Legacy only**: L123 (equation form) is the one style the current specification no longer asks; the two current-specification A-level styles that are new are the game chains (L140) and the parametric optimality test (L128).
- **Counts**: 6 XA, 40 XAL, 9 XS and 59 XSL questions; every simplex question in XAL and XA is on tableaux except XAL 35 to 38 (equation form).
