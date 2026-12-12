# Tool Spec: Linear Programming — Exam style questions

**Status:** draft, 2026-12-12 (not ready to build: the decisions in "To decide with Harry" come first). Nothing here is built. Written from the corpus (`specs/corpus/linear-programming-styles.md`, rows L90 onward and the chains section) and the three skill tools (Formulating, Graphical and Simplex). Game theory is out of scope for now (`specs/corpus/game-theory-styles.md`).

## Why
The three skill tools drill one skill, or one hard step, each: write a constraint, formulate a problem, draw the region, optimise, set up a tableau, pivot, solve, read a tableau. They are the textbook exercises. The papers set **one situation followed by a chain of lettered parts with marks**, which link those skills together and add a few small things the skill tools do not teach on their own (a limitation, an assumption, what changed, a parameter). This spec adds the **exam layer**: generated chains, each with a model answer and a mark scheme, in the same shape as Network Flows and Critical Path (`ExamView`, `ExamData`, `ExamPart`).

**The split (decided with Harry, 2026-12-10).** Tools build the skills and understanding, and may also isolate one hard step or a building block that is only ever part of a bigger skill (such as rewriting constraints into a tableau). Exam questions link skills and allow slight adaptations. **We do not try to cover every way an exam could ask**: the tools build up to the chain, the chain gives quality practice.

**Current specification first (decided 2026-12-10).** The chains follow the current-specification papers (corpus sources XA and XS). Legacy papers (XAL, XSL) only supply a wording idea or a variant, and no chain is built for a style that only the legacy papers ask.

## The chains
Part marks are the printed marks of the current papers. "Corpus" names the row or chain in the corpus file.

| Code | Chain (parts, marks) | Seen in | Corpus | Build order |
|---|---|---|---|---|
| **F** | **Formulate** a situation: define the variables as the items, state maximise or minimise and the objective, every constraint, non-negativity, integers (3–4 marks: B1 define, M1 first constraint or objective, A1 constraints, A1 the whole problem). A-level form: three variables, "find the inequalities" (3 marks) | XS 2, 3, 7; XA 6(a) | L104, L90–L91 | 1 |
| **G1** | **Draw and solve**: draw the region for given inequalities (4) → solve, with x, y and the objective value (3) = 7 | XS 1 | L20–L24, L95 | 1 |
| **G2** | **A situation with a table, graphed**: explain a given line with the variables defined (3) → find the maximum from the graph, writing the other constraints yourself (6) → state an assumption (1) = 10; or the shorter 8-mark form with nothing drawn | XS 6, 9 | L105, L109, L110 | 2 |
| **S1** | **Formulate, solve, explain, modify**: five inequalities (3) → simplex to the optimum (6) → explain why it is optimal (1) → change the problem because a product comes out zero (1) = 11 | XA 6 | L139, S-5 | 2 |
| **S2** | **Minimise by simplex**: state the modification (1) → the initial tableau (2) → one iteration (2) → explain why it is optimal (1) → the optimum of the original problem, a minimum Q = −P (2) = 8 | XA 3 | L138, S-6 | 2 |
| **G3** | **Formulate, evaluate, change**: explain a derived quantity in the objective (1) → formulate (3) → state a limitation (1) → from a given graph, which constraint changed and what it means (2) → read the new optimum (3) = 10 | XS 4 | L102, L106, L110, G-3 | 3 |
| **Q** | **Quick tableau check**: tick the correct optimal values of P, x and y from a final tableau (1) | XA 1 | L137 | 3 (one part, not a chain) |
| **P1** | **Optimal tableau with a parameter**: the entries involve k; range of k for optimality (3) → the value of the slack variable at the optimum (1) = 4 | XA 5 | L128 | later, needs the letter-coefficient option (Project plan: Set up the tableau) |
| **P2** | **Parameter in the objective, optimal vertex given**: the range of values of the objective at the optimum (5) | XS 5 | L107 | later, needs the range-of-k skill (Project plan: Graphical Linear Programming) |

Not built: XS 8 (linear programming mixed with graph theory) belongs to a future whole-paper tool.

That is **9 chains** (8 chains plus one single-part check) from the 13 current-specification questions outside game theory. F, G1, G2, S1 and S2 are the common core and come first.

## Parts library
Every part is one idea with exam wording, built from a skill generator so the numbers, the working and the (?) steps cannot drift from the skill tools. A recipe is an ordered list of slots, each a pool of part ids (as `flowParts.ts` / `flowExam.ts`): add a part to the library and a slot to a recipe, never write a part inside a chain (rule R40).

**Parts that reuse a skill generator (the skill tool is the "Practise this" target):**
| Part | Built from | Practise this |
|---|---|---|
| Define the variables, objective, constraints, integers | `lpProblem` (the `problem` sub-tool): model and written working | Formulate a problem |
| Draw the region | `lpGraphGen.generateRegion` | Draw the region |
| Find the optimum on a graph (objective line or vertex table) | `lpGraphSolveGen.generateSolve` | Solve a problem (graphical) |
| Initial tableau, one iteration, solve to the optimum, read the values | `lpSimplexGen` and `lpSimplexSolve` | Set up / Solve / Read a tableau |
| Minimise by maximising −C and read the answer back | the `forms` sub-tool | Non-standard problems |

**New parts, each a short written answer with a model answer and mark lines (no skill generator behind them):**
| Part | What the student writes | Notes |
|---|---|---|
| `explainLine` | what a given line on the graph is (which resource, which side is feasible), with the variables defined | one given line, drawn on the part's picture |
| `limitation` | a limitation of the model in the context | a small set of stock answers by kind of situation (area ignored, whole numbers, constant rates, nothing else limits it) |
| `assumption` | an assumption made in solving | likewise: everything made is sold, resources are used up fully |
| `changedConstraint` | which constraint a new graph shows has changed, and what that says about the situation | the model answer names the constraint and its change (a bigger budget, a smaller stock) |
| `explainOptimal` | why the tableau is optimal | the wording matters: **non-negative**, not "positive" |
| `modifyModel` | one change to the problem so that a product that came out as zero is made | a lower bound on that variable |
| `explainDerived` | why a derived quantity in the objective is written as it is | for example an area from a planting density, a cost from unit costs |
| `stateModification` | the one change that lets a minimise problem be solved by simplex | the objective is replaced by its negative |

Every part carries `partId`, a `practise` target and, where the answer is drawn, `onDiagram` with `blankStep` for the print (a blank pair of axes).

## One situation across the parts
This is the main technical point. The three skill generators each have their own internal model (the formulate tool's `Model`, the graphical tool's lines, the simplex tool's `SxSpec`). A chain needs **one** situation that flows through all its parts, so the model a student formulates in (a) is the same one that is drawn in (b) and solved in (c). Proposed: one `LpCase` (story, variables, whole-number constraints, objective, sense, integers) built once by the chain composer, with two adapters:
- `toGraph(case)`: two variables only; checks that every vertex lies on the axes of the picture and the answer is exact;
- `toSimplex(case)`: two or three variables; checks the run fits the tool's niceness budget (`BUDGET` per level).

`composeLpExam` builds a case, builds each slot in order, and retries (bounded) until every part builds. Parts return `null` when the case does not suit them. The adapters are the new code; the skill generators stay as they are.

## Mark scheme
One line per mark, using the current schemes' codes: `B1` (defining variables as the items, a correct statement), `M1` (a method step), `A1` (accuracy), `E1` (explanation), `R1` (reasoned argument), `F` for follow-through. Original wording, following the stable pattern of the current schemes:
- **Formulation (4):** B1 two variables defined as "the number of …" the items; M1 one correct constraint or the objective; A1 the constraints; A1 the whole problem with "maximise" and the objective and **the statement that the variables are integers**. Defining the variables as the resources (the number of eggs, not boxes) loses the first mark.
- **Graphical (7 to 10):** one B1 per correct line drawn; R1 for the feasible region identified; M1 a vertex or an objective line; A1 the optimal point; A1 the value, in context.
- **Simplex:** M1 the initial tableau with slack columns and at least one correct row; A1 fully correct; M1 a correct non-pivot row; A1 all rows; E1 an interpretation in context; R1 "no negative value in the objective row".
- **Minimise:** B1 the objective is made a maximise (the negative); the optimum of the original is stated as **minus** the tableau's P.

## Misconceptions (from the current mark schemes and examiner reports)
Each is shown in the (?) working as the wrong method for the part it belongs to:
- the wrong region chosen as feasible, or a line (the one through the origin) left out;
- variables defined as the resources, the integer statement missing, the objective not stated as "maximise";
- a limitation not written in the context;
- a changed constraint found but its meaning in the situation not given;
- "positive" for "non-negative" in the objective row; P (or x and y) stated but not the minimum Q = −P;
- sign errors and left-out slack columns in the tableau.

## Levels
Proposed: **Level 1** is the AS-sized chain (two variables, three or four constraints, graphs on the standard grid), **Level 2** is the A-level chain (three variables for F and S1, a tableau of two or three iterations). This is a proposal: see "To decide".

## Correctness (the tests will check)
- Every part's marks equal its scheme lines; the total marks and the suggested time (about 1.1 minutes a mark) are consistent (as `flowExam.test.ts`).
- The formulation is re-derived independently: the constraints and objective written by the part agree with the case; the graph's vertices come from `lp.vertices` and the optimum from `lp.bestVertices`; the simplex run is the exact engine's, and its optimum is checked against the graphical optimum for the same case (two independent solutions must agree).
- Every part builds with a model answer or an answer picture and a (?) working or an explanation; every written-reasoning part has a model answer and mark lines.
- A measured acceptance rate for each recipe, asserted in tests.
- Generation is seed-replayable (rule R45): all randomness through `Math.random`, no state between calls (`seedReplay.test.ts`).
- Every KaTeX string renders (`generators.test.ts` rules apply to the exam generators too, if the shell exposes them).
- Printing: a paper then a mark scheme through `printExam.ts`; blank axes for a drawn answer.

## Where it lives
A new tool page, **Linear Programming Exam Questions** (`/lp-exam`), listed under the Decision hub's linear programming chapter card, like `/cpa-exam` for Critical Path: a thin page over the shared chains, built on `DecisionShell` with `ExamView`. Reason: a chain crosses formulate, graphical and simplex, so it belongs to none of the three skill tools. Printing is by hand-picked saved questions only (no random worksheet), as for the other Decision tools.

## To decide with Harry
1. **A separate page `/lp-exam`, or an "Exam style" switch inside each skill tool?** Recommended: the separate page (chains cross tools).
2. **Levels:** AS-sized and A-level-sized as above, or by number of parts?
3. **Written-reasoning parts:** a small stock set of model answers per kind of situation, self-marked, as in Critical Path's "limitation" part. Acceptable? (No typed-answer marking, as elsewhere.)
4. **The first slice:** F, G1 and S2 (the shortest, three reuse a skill generator each), then G2 and S1, then G3, Q, and the parametric chains P1 and P2 once the two Project plan progressions exist.
5. **Spot-check the corpus mapping** (the question-to-row references were made from the text of the PDFs; a short check by Harry before building would catch a mislabel).

## Not built / out of scope
- Game theory chains (`specs/corpus/game-theory-styles.md`).
- XS 8, the linear programming and graph theory question; a future whole-paper tool.
- Styles that only the legacy papers ask: a stated first pivot column, equation-form simplex, unbounded problems, the critical-price and unknown-price questions, reduction of three variables to two by a stated equality, tableau-to-vertex questions (corpus rows L96–L100, L120–L123, L132–L133).
- Typed-answer marking, scoring, timers.
