# Tool Spec: Linear Programming — Exam style questions

**Status:** slice 1 (chains F, G1 and S2) built on 2026-12-13 and waiting for Harry's review (see "Slice 1 as built"); the page `/lp-exam` is `enabled: false`. Later slices stay draft until the first is reviewed. Written from the corpus (`specs/corpus/linear-programming-styles.md`, rows L90 onward and the chains section) and the three skill tools (Formulating, Graphical and Simplex). Game theory is out of scope for now (`specs/corpus/game-theory-styles.md`).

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
**AS and A-level**, as the papers are: **Level 1** is the AS-sized chain (two variables, three or four constraints, graphs on the standard grid); **Level 2** is the A-level chain (three variables for F and S1, a tableau of two or three iterations). AS chains (F, G1, G2, G3) show for both courses; the simplex chains (S1, S2, Q, P1) are A-level only, as the specification is.

## The quality bar
A chain ships only when it clears all three, and a Harry review of printed samples (see "Review pack") has passed it.

### Generation
- **Authentic shape.** Part order, command words and mark allocation match the current papers for that chain (the table above), and every part and chain id appears in a corpus row (a corpus test, as `flowCorpus.test.ts`): a part with no corpus row is a bug.
- **Variety, not repetition.** A bank of at least eight situations per chain (not eight different numbers on one story), and constraint kinds that vary: resource use, ratios and "at least twice as many", percentages, lower bounds, a "total at most", a ≥ constraint. Two questions never repeat by content (fingerprints, rule R2); a 30-question sample must not have the same situation twice in a row.
- **Papers' feel.** Numbers of the size and kind the papers use (three-digit limits, prices in pence or pounds, a table of data for a two-product situation); an integer optimum where the paper has one, a fractional optimum and a fractional vertex where the A-level papers do; no degenerate or tied problem unless the chain says so.
- **Independent checks.** The graphical optimum and the simplex optimum of the same case agree; the formulated constraints are re-derived from the story's own numbers and match the model; the (?) working is the skill generator's, so it cannot disagree with the answer.
- **Mark scheme fidelity.** Each line follows the pattern of the current schemes (B1 define, M1 method, A1, E1, R1, with the "condone" notes: a strict inequality, a missing non-negativity), and each part lists its commonest wrong answer from the examiner reports (the misconceptions above).

### View
- **One part at a time** (Show individually | Show all parts), with Back / Show answer / Next fixed at the foot, the picture pinned: the given figure first (a table of data, a graph with one line drawn, a tableau), then the part's answer filling it in (the line, the shaded region, the vertices and objective line, the tableau after the iteration).
- **Marks and mark lines** under each revealed answer, the (?) working under the answer, and a **Practise this** link on every part to the skill tool and options that drill it.
- **Drawn answers are drawn** (rule: an answer that can be drawn goes on the picture): graphs and tableaux are never described in words when they can be shown.
- **The picture is readable at the papers' own scale** (the graph grid the paper gives, axes sized so the whole region shows, the vertices labelled) on phone, tablet and laptop (`docs/playbooks/viewports.md`); the question zone does not move when an answer is revealed.

### Print
- **A paper a teacher can hand out.** Name and date, the chain's total marks and time, question context above the figure, each part with its marks (right-aligned, "(3)") and answer space in proportion to the marks, "(Total n marks)" at the end, as the papers set it.
- **Blank figures the student draws on**: a blank grid with the papers' scale for a graph, a blank tableau with the column headings given (the papers give the headings and leave the rows blank), enough blank rows and a second blank tableau for a second iteration.
- **Mark scheme pages** with the model answers, the completed graph or tableau, the B1 / M1 / A1 / E1 / R1 lines under each part and the common errors; a question and its mark scheme are always the same question (rebuilt from the seed).
- **Layout that never breaks a part** from its figure; a short chain shares a page, a long chain starts on a fresh one.
- **Hand-picked printing only** (the saved-questions basket), as the other Decision tools; no random worksheet.
- **Checked, not assumed**: a print test per chain (structure: marks, blank figures, answer pages) and a look at a rendered PDF page of each chain before it goes live.

### Review pack
A dev-mode page (and a printed sheet) lists three generated questions per chain, question and mark scheme side by side, for Harry to scan before a chain is switched on. Anything he marks as wrong or thin is fixed in the generator, not worked around.

## What the exam set tells the tools
The exam chains are the test of the skill tools: wherever a chain has to bend the tool to match a paper, that is information about the tool. Two mechanisms:
- **Every part names its skill** (tool, sub-tool, options), so a coverage table (part, tool, options, how often) is generated by a test and shows which skills and options the exam set relies on most, and which part has no skill behind it (those are the written-reasoning parts above, and later any skill the chain wants but the tools do not teach).
- **A differences log.** Whenever building a chain shows that the tools do something differently from the papers, it goes in the table below, and (with Harry's approval) becomes a progression on that tool's card in the Project plan. The tools are not changed in the exam build itself.

First entries (checked 2026-12-12 against the current papers and the code):
| Difference | In the papers (current spec) | In the tools | For Harry to decide |
|---|---|---|---|
| Slack variable names | letters: `r, s` for two constraints, `r, s, t` or `s, t, u` for three | always `s₁, s₂, s₃ …` (decided 2026-11-21) | keep `s₁ …` in the tools and use the papers' letters in the exam chains, or add the paper letters as a tool option (a display option, not a Question Option, if it only changes the names) |
| Value column heading | "value" (lowercase) | "Value" | match the paper in the exam chains |
| Tableau columns | `P x y r s value`: no basic-variable column, no row labels, no θ column | the tool has layouts (Cambridge A, Oxford B) and a θ column beside the tableau | check layout A against a paper page when the S2 part is built; the exam tableau should look exactly like the paper |

Later entries are added as the chains are built (graph grid and scale, the wording of "state the optimum", how a tableau iteration is asked).

## Correctness (the tests will check)
- Every part's marks equal its scheme lines; the total marks and the suggested time (about 1.1 minutes a mark) are consistent (as `flowExam.test.ts`).
- The formulation is re-derived independently: the constraints and objective written by the part agree with the case; the graph's vertices come from `lp.vertices` and the optimum from `lp.bestVertices`; the simplex run is the exact engine's, and its optimum is checked against the graphical optimum for the same case (two independent solutions must agree).
- Every part builds with a model answer or an answer picture and a (?) working or an explanation; every written-reasoning part has a model answer and mark lines.
- A measured acceptance rate for each recipe, asserted in tests.
- Generation is seed-replayable (rule R45): all randomness through `Math.random`, no state between calls (`seedReplay.test.ts`).
- Every KaTeX string renders (`generators.test.ts` rules apply to the exam generators too, if the shell exposes them).
- Printing: a paper then a mark scheme through `printExam.ts`; blank axes for a drawn answer, a blank tableau with its headings, answer pages from the same seed.
- Corpus coverage: every chain and part id appears in a corpus row (as `flowCorpus.test.ts`).
- The coverage table (part, tool, options, count) is generated by a test, so a part with no skill behind it is visible.

## Build order (the first slice, then each next)
1. **Slice 1: F, G1, S2** (the `LpCase` composer and the two adapters, the parts for those three chains, the view and print for them, the review pack, the tests above). Review with Harry before anything else is built.
2. **Slice 2:** G2 and S1, with the new written-reasoning parts they need.
3. **Slice 3:** G3 and Q.
4. **Slice 4:** P1 and P2, once the range-of-k skill and the letter-coefficient option exist.
Each slice is committed and pushed on its own, with a patch note.

## Where it lives
A new tool page, **Linear Programming Exam Questions** (`/lp-exam`), listed under the Decision hub's linear programming chapter card, like `/cpa-exam` for Critical Path: a thin page over the shared chains, built on `DecisionShell` with `ExamView`. Reason: a chain crosses formulate, graphical and simplex, so it belongs to none of the three skill tools. Printing is by hand-picked saved questions only (no random worksheet), as for the other Decision tools.

## Decisions (Harry, 2026-12-12)
1. **A separate page**, `/lp-exam` (not a switch inside each skill tool).
2. **AS and A-level**, as in "Levels".
3. **Written-reasoning parts** are stock, self-marked model answers by kind of situation.
4. **First slice:** F, G1 and S2; then G2 and S1; then G3 and Q; then P1 and P2 once the two Project plan progressions are built.
5. **The corpus mapping** is accepted as it stands (a mislabel found later is corrected in the corpus, not here).
6. **Quality is the point.** This set drives what we go back and change in the skill tools, so it has to be genuinely useful in **generation, view and print**. The next three sections are the bar; a chain is not "done" until it meets them.

## Not built / out of scope
- Game theory chains (`specs/corpus/game-theory-styles.md`).
- XS 8, the linear programming and graph theory question; a future whole-paper tool.
- Styles that only the legacy papers ask: a stated first pivot column, equation-form simplex, unbounded problems, the critical-price and unknown-price questions, reduction of three variables to two by a stated equality, tableau-to-vertex questions (corpus rows L96–L100, L120–L123, L132–L133).
- Typed-answer marking, scoring, timers.

## Slice 1 as built (2026-12-13)
Chains `lpF`, `lpG1` and `lpS2` are in `src/shared/decision/lpExam.ts`; the page is `/lp-exam` (`src/tools/Decision/LpExam.tsx`, off until reviewed); the picture is `LpExamCanvas.tsx`. Level 1 is the AS-sized chain (two variables), Level 2 the A-level one (three variables for F and S2). Tests: `lpExam.test.ts` (marks, formulas, the graphical optimum against the exact engine and against a corner search, the minimise answer against a corner search), `lpExamPrint.test.ts`, `lpExamCorpus.test.ts` (coverage table).

**Where it differs from the plan above (for Harry to see in the review):**
- **No shared `LpCase` yet.** Each of the three chains is one self-contained skill (formulate, draw-and-solve, minimise), so each is built straight on its own skill generator. The shared case and its two adapters are needed when a situation flows through several skills (G2, S1, G3), so they arrive in slice 2.
- **F** wraps the "Formulate a problem" generator (`lpProblem`). It keeps strict wording ("more than", "fewer than") and whole-number packs, trays and boxes, because the papers set them (corpus L13, L73, L74, L91); an earlier filter that removed them was wrong. The generator's strict rate (about 57%) is cut to about one question in five, since most papers use ≤ and ≥. It is one four-mark part at both levels (the A-level three-mark "find the inequalities" form is not built).
- **G1** needs exactly three lines (so the paper's four marks for the region fit: a line each and the region). Level 2 is a minimise (a cost) over a region with ≥ lines. About one question in four has one strict limit (a line the optimum is not on): its line is drawn dotted and its mark says so (corpus L74). The blank grid is printed 150 mm tall; the paper's own scale is not matched yet.
- **S2** is built straight on the exact engine with the papers' letters (`r, s`, or `r, s, t`) and a "value" heading, with no basic-variable column and no θ column. One iteration reaches the optimum (as the paper has it), checked by the test.
- Small shared changes the print needed: `ExamData.screenFigureOnly`, `ExamPart.role` values `graph` and `tableau`, a taller `fig` for a graph, and the paper's note under a drawn part now says "Draw your graph on this grid." / "Write your tableau here."

**Differences log, new entries from building:**
| Difference | In the papers | In the tools | For Harry to decide |
|---|---|---|---|
| Strict inequalities and packs in formulations | the papers do set them (L13, L73, L74, L91), less often than ≤ and ≥ | the tool sets `<` in about 57% of questions | decided 2026-12-13: keep both in the exam chain, with strict at about one in five; the tool is unchanged |
| Tableau answers | headings given, rows blank, no row labels | the skill tool shows θ and row labels (layout B) | the exam tableaux match the paper; nothing to change in the tool unless layout A should drop its θ column |
| Graph size on paper | a whole page with the paper's grid | the skill graph is sized for the screen | the print grid should follow the paper's scale (a fixed number of squares per unit) |

**The phone and the question pop-out (2026-12-13, from Harry's review).** The question is its own pop-out card (`ExamQuestionSheet`): the context with one condition to a line, the figure (named Figure 1 for a drawn graph, small, pressable to open larger in a focused view), every part with its marks, and the total. On a phone it opens straight away, with **Show working** at the foot taking the reader through the parts one at a time (`ExamPhone`: no site header, footer or banner); on a tablet or laptop it is the "Whole question" link. The exam pages for Critical Path and Network Flows use the same two components.

**Not yet done:** the in-app review pack page (a printed review pack of three questions per chain is produced for Harry instead; the print basket can also hold several questions), the printed graph at the paper's own scale and a look at the grids on a real printer (only Harry can do that), and the dev-mode listing of the coverage table. A tablet keeps the two-column exam view with a "Whole question" link; the pop-out does not open on its own there.

## What comes next (wrap-up of the first branch, 2026-12-13)
Written when Harry asked to wrap this branch up, merge what is in flight into `main`, and only then deal with a wrap-up of styles. Nothing below is started unless it says so. Items marked **(Harry)** need a decision or a physical check from Harry; items marked **(plan)** are for the Project plan and wait for Harry's approval before they are written there.

### 1. To close this branch (`claude/zen-curie-q5vvjr`)
- [x] `main` merged into the branch (2026-12-13, clean merge); `npm install`, `npm run facts`, type check, lint and build run after the merge.
- [ ] The full test suite on the merged branch (started; the result is in the final message of the session that wrote this).
- [ ] **(Harry)** Review slice 1 on the branch preview (phone, tablet and laptop) and say whether it may be merged with `/lp-exam` still `enabled: false`. The page is hidden, so merging does not change what teachers see; the shared changes below do (items 2 to 4).
- [ ] **(Harry)** Merge order: the planner Handoff note lists other live branches (Codex deck-editor-refresh, held local with release paused; game theory `claude/youthful-newton-o06kjk`). Whichever is finished first merges first; the others merge `main` into themselves and re-run install, build, tests, lint and `npm run facts` (AGENTS.md).
- [ ] After the merge: delete the branch, remove its Handoff block, keep the Build Log block.

### 2. Shared code this branch changed (look at these first in the style wrap-up)
These touch pages other than `/lp-exam`, so they are part of what "uniform exam questions" has to settle:
- `ExamPhone.tsx` (new): every Decision exam question on a phone now opens as the question card, then plain part screens. This covers Critical Path and Network Flows exam questions too.
- `ExamQuestionSheet.tsx` (new): the question pop-out, the `Zoomable` enlarge-on-press figure, `ExamQuestionBody`.
- `ExamView.tsx`: a "Whole question" link added; the intro now splits on new lines.
- `DecisionShell.tsx`: the exam body is skipped on a phone; the phone screen mounts over everything; print: `screenFigureOnly`.
- `printExam.ts`: taller figure for a graph part, role-specific notes, the intro split by line.
- `GxWorking.tsx`: the graph is pinned on top with the working below at full width at every size. **This also changes the Graphical LP skill tool**, not just the exam page.
- `SxWorking.tsx` (`SxBlocksOnly`), `GxWorking.tsx` (`GxGraphOnly`): picture-only canvases for the exam.
- `lpProblem.ts`, `lpSolve.ts`: "boxes" plural, no repeated resource, table heads without a repeated unit (also fixes the Formulating LP tool).
- `lpSimplexGen.ts`: a Non-standard problem's added constraint never repeats another's left-hand side.
- `types.ts`: `ExamData.screenFigureOnly`, `ExamPart.role` `"graph" | "tableau"`.

### 3. The style wrap-up (the next piece of work, after the merges)
The aim is one look for every exam question page, decided once instead of tweaked per tool. Differences found today, each to be settled:
1. **Two question presentations.** Phone: pop-out card first, then plain part screens. Tablet and laptop: the older two-column card layout with a "Whole question" link. Decide one model (the pop-out first on every size, or the two-column layout with the pop-out as a link) and make the three sizes follow it.
2. **Phone type sizes** were tuned only for the exam screens (16 px question, 14 px notes, 13 px mark lines, 40 px controls). Decide whether these become the phone standard for the Decision shell.
3. **Card style.** The pop-out uses the quiet card (`rounded-2xl`, `slate-300`, `shadow-lift`); `ExamView` still uses the older `rounded-xl`, `gray-200` cards and bold small caps heads. Move `ExamView` to the quiet style (CLAUDE.md, Visual direction).
4. **Figure naming.** Only the LP drawn graph is "Figure 1" (and its part says "On Figure 1"). Critical Path and Network Flows say "the diagram" or "the network". Decide one rule: name every figure, or only where a part refers to it; `ExamView` already labels "Figure 1 / Figure 2" when a question has two figures, and the pop-out does not.
5. **Figure size and zoom.** The pop-out figure is small and pressable; the part screens show it at 40% of the screen and also pressable; `ExamView` on a laptop shows it large and not pressable. Settle one size per layout and where zoom exists.
6. **Question wording layout.** The LP intro is one condition to a line; Critical Path and Network Flows intros are one paragraph. Settle which kinds of intro get the stacked layout (any with a list of conditions).
7. **Bottom bar.** The phone exam bar is round icon buttons with a "Show answer" pill; the rest of the Decision shell uses its own fixed bar. Make them one bar, or make the difference deliberate.
8. **Duplicated pieces.** The mark-scheme chip colours (`CODE_TONE`) and the part list markup exist in both `ExamView` and `ExamPhone`/`ExamQuestionSheet`. Pull them into one component.
9. **Print.** LP prints "Figure 1: draw your graph on this grid"; Critical Path and Network Flows have their own notes. Settle the note wording and figure heights once. The printed graph is a 150 mm box, not the paper's own scale **(Harry: say the scale)**.
10. **The graph and working layout** (graph pinned on top, working below) now applies to the Graphical LP skill tool as well. Check it against Harry's wishes for the skill tool.
11. **Developing-tools notice.** `/lp-exam` has no banner; the other exam pages may. Settle one rule.

### 4. Linear Programming exam questions still to build
- **Slice 2:** chain **G2** (a situation with a table, graphed: explain a line, find the maximum from the graph, state an assumption), chain **S1** (formulate, solve by simplex, explain why optimal, change the problem), and the shared **`LpCase`** (one situation passing through several skills) with its two adapters (to the graphical and the simplex tools), plus the written-reasoning parts with stock answers (limitation, assumption, what changed).
- **Slice 3:** chain **G3** (formulate, evaluate a derived quantity, state a limitation, identify the changed constraint from a given graph, read the new optimum) and chain **Q** (quick tableau check, one part).
- **Slice 4:** chains **P1** (optimal tableau with a parameter k) and **P2** (parameter in the objective, range of values) after the letter-coefficient option and the range-of-k skill exist.
- **A-level forms not built:** the three-mark "find the inequalities" form of Formulate, and the A-level graph chain with more than three lines (the chain needs exactly three lines for the paper's four marks).
- **Graph chain:** strict limits are now set on a limit the optimum does not touch; add strict limits on binding lines for an integer-answer question if wanted.
- **Written-reasoning parts:** the library of stock answers and mark lines for the "explain / state a limitation / state an assumption" parts (spec "New parts").
- **Review pack:** an in-app page for it, if the print basket is not enough **(Harry)**; the printed PDF pack exists.
- **Enable the page:** switch `lp-exam` to `enabled: true` and add it to the Decision hub **(Harry)**, with the corpus coverage table in dev mode.

### 5. Smaller fixes and checks noticed
- Real-printer check of the exam papers and the blank grid and tableaux **(Harry)**.
- A real phone and a real tablet check of the pop-out, the "Show working" flow and the figure zoom **(Harry)**; only headless screenshots were seen.
- Tablet does not open the question pop-out on its own.
- The Formulate model answer for a pack variable (objective `11x + 102y` with `y` the number of boxes of six) was read but not checked against its full working text and the mark line for the paper's follow-up ("the real profit might be lower than the model's", corpus L13).
- Strict limits in about one in five Formulate questions: check against more papers **(Harry)**.
- Cross-tool: the Formulating LP tool's own labels and the Graphical LP tool's wording use "grid"; the exam says "Figure 1".

### 6. Project plan (plan: waits for Harry's approval)
Cards to add or tick, from this branch's differences log: the letter-coefficient option and the range-of-k skill (for P1 and P2); "the tools gain a display option for the papers' slack letters" (default taken: exam chains use the papers' letters, tools unchanged); the style wrap-up of section 3 as one card with its eleven items; the review pack page; the enable-the-page step; the tablet pop-out. Tick on the LP exam card: slice 1 built.
