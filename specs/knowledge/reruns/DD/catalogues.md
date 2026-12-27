# DD Linear programming (including the Simplex algorithm): catalogues

Status: built and audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Fixes from a later Codex audit were checked by a fresh agent, with no blocker left. Not independently approved. No tool, generator or lesson is designed here.

The lookup layer for the folder. The readable account is [roadmap.md](roadmap.md). Mark-by-mark exam chains are in [chains.md](chains.md), and parts that recur across them in [styles.md](styles.md).

**Reading the citations.** `C4` = Cambridge chapter 4 (PDF pages). `H3` = Hodder chapter 3 (printed pages). `O14` = Oxford section 14.1 and `O30` = Oxford section 30.1 (printed pages). `spec` = A level specification (printed pages). `C-n` = [exam-record-current.md](exam-record-current.md); `L-n` = [exam-record-legacy1a.md](exam-record-legacy1a.md) and [exam-record-legacy1b.md](exam-record-legacy1b.md); `M-n` = [exam-record-legacy2.md](exam-record-legacy2.md). (J) marks a judgement or working of our own. "Script" means checked by computer.

## 1. Per-book starting points and sequence

| Book | Starts from | Order | Level marking | Extract |
|---|---|---|---|---|
| C4 (Cambridge ch.4) | Prior knowledge: shading inequalities, simultaneous equations (pp1-2) | Formulating pp3-8, Ex4A; graphical solutions pp9-14, Ex4B; Simplex pp15-24, Ex4C; checklist pp24-25; mixed practice pp26-29 | Simplex section flagged as second year | 29 pages: whole chapter |
| H3 (Hodder ch.3) | An opening question, then one formulation (p43) | Formulating p43; graphical pp44-46, Ex3.1 pp46-48; Simplex pp48-53; Ex3.2 pp53-54, Ex3.3 pp54-56; key points p57 | Not flagged | pp43-57 |
| O14 (Oxford 14.1) | What linear programming is; the three parts of a formulation (p432) | Formulation WE1-2; graphical method and objective line pp434-437; Ex14.1A; strategy, three variables, whole numbers pp439-441; Ex14.1B; summary, review, assessment pp462-466 | One exercise question flagged "Full A Level" (14.1B Q7) | pp431-466; game theory pages belong to DF |
| O30 (Oxford 30.1) | Recap of the graph; slack variables (p906) | Basic solutions beside the graph pp906-907; tableau and iteration pp908-910; Ex30.1A; context strategy pp913-915; minimisation and ≥ pp915-917; Ex30.1B pp918-920 | A level by the specification (J); nothing on pp905-920 prints a level | pp905-920; no summary or review; no exercise answers |

All books go formulating, then graph, then (C4, H3, O30) Simplex. Only O14 and O30 split the two halves into different chapters.

## 2. Scope

### 2.1 Specification clauses

Wording from A level 7367 v1.1 printed p29; AS specification printed p22. Which clause an entry uses is a judgement (J), derived from what its parts ask (script over our feature tags, §6).

| Clause | Wording | AS | Current entries | Legacy entries | All |
|---|---|---|---:|---:|---:|
| DD1 | "Formulate constrained optimisation problems." | yes | 8 | 57 | 65 |
| DD2 | "Solve constrained optimisation problems via graphical methods." | yes | 9 | 53 | 62 |
| DD3 | "Use the Simplex algorithm for optimising (maximising and minimising) an objective function including the use of slack variables." | **no** | 4 | 39 | 43 |
| DD4 | "Interpret a Simplex tableau." | **no** | 6 | 40 | 46 |

An entry can count under several clauses. DF6 (A level, game as a linear programme) is also used by C-5, C-11 and L-51.

### 2.2 Edges of the specification

| Item | Where it appears | Standing (J) |
|---|---|---|
| Integer solutions | C4, H3 and O14 graphical work; O30 Ex30.1B Q5, Q8 after Simplex; 10 exam entries | Not named; inside DD2 through context |
| Parameter or range for a coefficient | C4 WE4.7b, Ex4A Q8, Ex4B Q6, MP4 Q7; C-10, M-4, M-10, M-18, M-19, M-35 | Inside DD2 |
| Unknown coefficient inside a Simplex tableau | C4 MP4 Q12; C-15, L-7, L-9, L-13, L-18, L-22 | Inside DD3 and DD4 (A level) |
| Unbounded Simplex problem | L-19; C4 Ex4C Q5; H3 WE3.7; O30 Ex30.1B Q12c | Inside DD4 |
| Minimisation by Simplex | C-8; C4 WE4.17, Ex4C Q9, MP4 Q14; H3 WE3.7; O30 p915 | Named in DD3 |
| ≥ constraints in Simplex with infeasible origin | O30 p917, WE4, Ex30.1B Q9, Q10, Q11, Q12 | Not named; no exam entry needs it; O30 calls general methods outside its syllabus |
| Two-stage, big-M, artificial variables | Named only, H3 p51 | Not named; no exam entry |
| Equality (a linking equation or a fixed value) used to remove a variable, usually before a graph | L-4, L-8, L-10, L-17, L-20, L-21, L-44, M-1, M-7, M-19, M-22, M-29, M-31; C4 WE4.4, WE4.6, MP4 Q11; H3 Ex3.1 Q8; O14 WE4, Ex14.1B Q6, Q7, Assessment Q6 | Not named; inside DD1 and DD2 through context. **Examined** |
| Equality constraint inside Simplex, shifted origin, diagnosing infeasibility | O30 Ex30.1B Q2, Q11, Q12; C4 Ex4C Q10 (a lower bound on one variable); H3 Ex3.1 Q10(iii) (a graphical case with no feasible point) | Not named; no exam entry |
| Spreadsheet solver | O14 p464 | Outside |

### 2.3 Level of exam entries (J)

| Pack | AS (DD1-DD2 only) | A level |
|---|---:|---:|
| Current-specification (C) | 12 entries, 84 marks | 6 entries, 44 marks |
| Legacy L | 35 entries, 442 marks | 25 entries, 324 marks |
| Legacy M | 24 entries, 365 marks | 15 entries, 185 marks |
| All | 71 entries, 891 marks | 46 entries, 553 marks |

A level: C-2, C-5, C-8, C-11, C-15, C-18; L-3, L-5, L-7, L-9, L-11, L-13, L-16, L-18, L-19, L-22, L-25, L-27, L-29, L-30, L-34, L-36, L-39, L-41, L-43, L-45, L-47, L-51, L-53, L-56, L-58; M-3, M-11, M-13, M-15, M-17, M-21, M-23, M-26, M-28, M-30, M-34, M-36, M-37, M-38, M-39. Some parts of A level entries use AS skills only (C-5(a), C-11(d), C-18(a)). C-16 is mainly DA graph theory; only part (a) is DD.

## 3. Vocabulary and notation

| Term | Meaning | Other names and notation in the sources |
|---|---|---|
| Decision variables | The quantities chosen | "control variables" (H3 p43, O14 p432) |
| Objective function | What is maximised or minimised | P (profit), C (cost) |
| Constraints | The inequalities | listed after "Subject to" |
| Non-negativity constraints | x, y ≥ 0 | "trivial" constraints (C4, O14) |
| Feasible region | Points satisfying every constraint | R; "feasible set" |
| Vertex | Corner of the region | "extreme point" (reports L-32, L-35) |
| Objective line | Line of constant objective value | "ruler method", "profit line" in reports |
| Optimal vertex | Vertex where the best value is reached | "optimum" |
| Slack variable | Amount that makes a ≤ constraint an equation | s, t, u; r, s, t; s to v; s1, s2, s3 |
| Tableau (plural tableaux) | The table of coefficients | "Simplex tableau" |
| Right-hand column | Constants | "value", "RHS", unnamed |
| Pivot column, pivot row, pivot | The entry chosen for an iteration and its column and row | |
| Ratio test | Value ÷ positive pivot-column entry | "θ-value" (O30), "quotient" (reports) |
| Basic, non-basic variable | Column with a single 1 and 0s, one basic variable for each constraint row; the rest (value 0) | "basis" (O30) |
| Iteration | One pivot operation on the whole tableau | |
| Redundant constraint | One that does not change the region | C4 Ex4A, L-15, L-40; C-12 (the teacake line never bounds the region, yet must be drawn) |
| Active constraint | One that holds with equality at the optimum | C-13(c) scheme |
| Objective row | The row holding P | "top row" (schemes), "profit row" (reports L-43, L-53), "cost line" (reports L-56, L-58) |
| Limitation, assumption | What the model leaves out, or takes for granted | asked in context (C-3, C-9, C-12, C-13) |

## 4. Facts and formulas, with where printed

| Fact | Where printed | Variants and conditions |
|---|---|---|
| A linear programme: linear objective, linear inequality constraints, non-negative variables | C4 KP4.1 p3; H3 p43; O14 p432 | |
| Feasible region | C4 KP4.2 p3; H3 p44; O14 p435 | C4, H3, O14 shade the unwanted side; C4 WE4.7 shades the region |
| Optimum by sliding the objective line; a whole edge is optimal if it is parallel to the objective line **and is the last edge reached** | objective line: C4 KP4.3 p9; H3 pp44, 46; O14 p436. Whole edge: C4 p9; O14 p436 | O14 p436 gives the parallel rule without the condition (O14-D5); H3 never states that a whole edge is optimal, and its p44 wording is inexact (H3-D3) |
| Vertex testing | C4 KP4.3 p9, p10; H3 pp44-45; O14 p437 | |
| Gradient of the objective line P = ax + by is −a/b | used in C4 p10 WE4.7 | C4 KP4.3 states a y = mx + c form that needs a positive y coefficient (C4-D6) |
| A vertex stays optimal while the objective there is at least as good as at every neighbouring vertex (J; script) | examples: C-10, C4 WE4.7b, MP4 Q7, M-19(c)(iii) | along an edge without end the objective must not improve, and at a limit that whole ray can be optimal with no second vertex; "gradient between the edge gradients" holds only for some vertices (roadmap §2.6) |
| Integer solutions: test nearby points against every constraint for a candidate, then rule out better ones (best y for each integer x) before declaring it optimal | nearby points: C4 pp10-12; H3 p45; O14 p441. Best y for each x: C4 pp10-12 | H3: nearby points give no guarantee. In M-5(d) the scheme's points miss the optimum (7, 54) (J; script) |
| Slack variable s ≥ 0 | C4 KP4.4 p15; H3 p48; O30 p906 | |
| Standard form | C4 KP4.5 p15; H3 p51; O30 pp907, 915 | maximise; ≤ non-negative constant; variables ≥ 0 |
| Objective row from P − (objective) = 0 | C4 p15; H3 pp48-49; O30 pp907-908 | some schemes put the row last (L-41, L-53, L-58, M-3); a constant term in the objective goes in the value column (C4 p15, Ex4C Q9, MP4 Q8) |
| Pivot column: a negative objective entry, usually the most negative | C4 p16; H3 p49; O30 p910 | any negative column is allowed (C4 p16; H3 p49; O30 p908). Column tie: C4 takes the earlier; H3 p49 either (WE3.5 is a tie); O30 gives no tie rule |
| Pivot row: smallest ratio over positive entries | C4 p16; H3 pp49, 52; O30 pp908-910 | row tie: either |
| Basic variables | C4 KP4.6 p17; H3 pp50, 53; O30 p907 | H3 p50 and p53 define it differently. One per constraint row: if two unit columns share a row only one is basic (C4 Ex4C Q7, Q9) |
| Reading values | C4 KP4.7 pp17-18; H3 pp50, 53 | |
| Optimal when no negative entry in the objective row | C4 KP4.8 p18; O30 p908; H3 p53 | H3's version fails for unbounded cases (H3-D2) |
| Minimise P by maximising −P | C4 KP4.9 p20; O30 p915; H3 p51 (WE3.7) | needs a feasible origin |
| ≥ with zero or negative constant: multiply by −1 | C4 pp15-16; H3 p51 (WE3.7); O30 p915 | otherwise not standard (O30 p917, H3 p51) |
| A percentage "of the total" is of the total the wording names | used in C4 pp5-7, O14 pp441-442 | may cover only some variables, or weight them by what each one contains (roadmap §2.2) |
| Initial tableau read backwards: constraint rows give the inequalities; the objective row gives P = its value − (entries × variables), so signs change back and a non-zero value is a constant in P | asked in C4 p27 (MP4 Q8a); H3 pp54, 56; O30 pp913, 918-919 | exam: L-13, L-22, L-25, L-30, L-36, L-39, L-56, M-26, M-17 |
| Rise in price (or fall in cost) needed for an unmade product: its objective-row entry at the final tableau, **when the smallest ratio in its column is positive, or the column has no positive entry** (J; script) | asked in H3 pp54, 56, not stated | then strictly more than the entry is needed and equal gives a tie. With a smallest ratio of 0 the threshold can be higher than the entry: pivot and continue Simplex (roadmap §2.6). Textbook only |

No formulae booklet is among the sources, so whether one prints any of these was not checked.

Facts that no book states, with our check (J): a zero objective entry under a non-basic variable with a positive minimum ratio gives a second optimum (script); a negative objective column with no positive entry means unbounded (script); identical unit columns make only one of the two variables basic (C4 Ex4C Q7, Q9).

## 5. Textbook question styles (J grouping)

162 rows of [cases.md](cases.md) and [cases-oxford.md](cases-oxford.md), each counted once (script): 42 worked examples and starters, 120 others.

| Style | C4 | H3 | O14 | O30 | All |
|---|---:|---:|---:|---:|---:|
| T1 Formulate only | 10 | 1 | 2 | 0 | 13 |
| T2 Region, points and vertices, no optimum asked | 9 | 0 | 2 | 0 | 11 |
| T3 Graphical optimum, constraints given | 13 | 6 | 6 | 0 | 25 |
| T4 Graphical optimum from a context | 4 | 8 | 15 | 0 | 27 |
| T5 Parameter, reverse or sensitivity | 4 | 0 | 0 | 0 | 4 |
| T6 Slack variables and initial tableau | 4 | 0 | 0 | 0 | 4 |
| T7 Pivot choice or a set number of iterations | 9 | 0 | 0 | 0 | 9 |
| T8 Read or interpret a tableau | 6 | 0 | 0 | 0 | 6 |
| T9 Solve by Simplex, constraints given | 8 | 5 | 0 | 12 | 25 |
| T10 Solve by Simplex from a context | 1 | 10 | 0 | 7 | 18 |
| T11 Non-standard: minimise, ≥, equality, shift, unbounded, infeasible | 3 | 1 | 0 | 14 | 18 |
| T12 Spot the error; software | 1 | 0 | 1 | 0 | 2 |
| **All** | **72** | **31** | **26** | **33** | **162** |

Each row has one primary style, so a style can also occur inside rows counted elsewhere: for example H3 has no T5 row but asks sensitivity questions inside Ex3.1 Q7, Ex3.2 Q5(iii), Ex3.3 Q7(iii) and Q8(iv).

Reading a given tableau (T8) is a primary style in C4 only. H3 (Ex3.2 Q5(i), Ex3.3 Q7(i)) and Oxford (O30 Ex30.1A Q2, Q4; Ex30.1B Q5) also start from a printed tableau, inside solving questions.

## 6. Exam chain families

Each of the 117 entries has one main family (J), counted by script. Marks are whole-entry totals.

| Family | Typical chain (J) | Entries | Marks |
|---|---|---:|---:|
| F1 Formulate only | two forms: variables → objective → inequalities (C-4, C-6, C-14, M-31, which goes on to ask why the problem is not easily graphed, to eliminate a variable and why a staff limit does not fit); or variables given, ask only for a stated number of simplified inequalities, no objective (L-2, L-15, L-24, L-33, L-49, L-60) | 10 | 69 |
| F2 Given region or objective line | four forms: region drawn → write the inequalities → optimum (L-48, L-54); region drawn → one or more optima → write the inequalities (L-32, L-55); problem printed (objective and constraints) with a sketch whose lines are numbered and vertices lettered → match the lines to their equations → solve two given equations for a vertex → solve the problem (the other vertices are given) → added constraint (show its simplified form) and new optimum (M-16); region, named vertices and objective line drawn → choose the optimal vertex (C-7) | 6 | 58 |
| F3 Inequalities given | draw, or finish, the graph and shade → optimise: maximum, minimum or both (often a second objective or a limitation). C-16 is mainly graph theory (10 of its 14 marks): after the graph it justifies the constraints from properties of a graph, asks for the missing integer condition, lists feasible whole-number pairs and draws a graph | 8 | 75 |
| F4 Two-variable context | formulate or justify → draw → objective line or vertices → maximum, minimum or both → follow-up (new objective or condition, a value worked backwards, which inequality does not affect the region (L-40(c)), how many combinations give the maximum (L-37(e)(ii), L-50(c)(ii)), a list of possible objective values (M-27(d)), one plan giving a stated value (M-8(d)(i)), or a limitation or assumption). Two current entries differ. C-9: explain the area expression → formulate → state a limitation → a changed graph is printed → say which constraint changed → largest area from that graph (nothing is drawn). C-12: one line is printed on the grid → explain how it relates to the problem, defining variables → finish the graph and find the maximum profit → state an assumption | 35 | 508 |
| F5 Three variables to two | formulate → use the linking fact → draw → maximum or minimum → the value or the numbers, as asked → (follow-up: a second objective, L-4(c); all the optimal combinations, L-21(b)(iv); a changed time limit, M-7(b)(v); a price worked backwards, M-19(c)(iii); a restriction dropped, M-22(e)) | 11 | 180 |
| F6 Parameter range | triangular region drawn, with its vertices and the optimal vertex stated → (step, not asked: compare that vertex with its two neighbours, or use the edge gradients, which also work here (roadmap §2.6), to get the range of the coefficient) → range of the value of P | 1 | 5 |
| F7 Three variables reduced, no graph | formulate → combine into a double inequality → largest value of one variable → the other two at that value | 1 | 8 |
| S1 Simplex | problem given in words, as inequalities or as a printed initial tableau (formulate; or write the inequalities or objective back: L-25, L-30, L-36, L-39, L-56, M-17, M-26) → (name the slacks or write equations) → tableau (completed where part-filled: M-13, M-15) or equations → (explain the pivot: L-3, L-11, L-29, L-36) → iterate (M-26 also asks which point an iteration stands for) → optimal? → values, slacks (and what they mean: M-34, M-36), which inequality still has slack. M-28 formulates, then continues a printed later tableau. Other endings: suggest a change so that a missing product is made (C-18); comment on the plan (M-13, M-15); from printed later equations, say why the problem is solved, give the solution and how many iterations the other first choice would have needed (M-30). L-45 instead opens by reading a printed optimal tableau, then solves a problem; the scheme intends that tableau to be its final one (its r and s entries are wrong for that), but the question does not link the two parts | 28 | 347 |
| S2 Finish or continue a tableau | tableau printed whole after one or more iterations → (name the slacks and say how many inequalities: M-11) → (choose and explain the pivot: L-7; L-27 gives the column) → one iteration → why optimal → P and the variables, with what is asked about slack: slack values (L-27, M-11), how many inequalities there were (M-23), how many still have slack (L-7, L-27, M-11, M-23); L-7 then recovers an unknown objective coefficient from the final values. M-28, which also continues a printed tableau, is counted in S1 (J) | 4 | 46 |
| S3 Read a tableau | final tableau printed → basic and non-basic → tick the optimal P, x and y from four options | 1 | 1 |
| S4 Unknown k | (write the inequalities back from the printed tableau: L-13, L-22; display the problem in a tableau: L-18; complete a part-filled one: L-9) → iterate with k → sign conditions → substitute → finish; C-15 has no iteration (optimal tableau with k → sign conditions → read a slack); L-9 asks for no range of k: it gives k = 1 (explain why the maximum is reached), then k = 3 (iterate and interpret) | 5 | 62 |
| S5 Unbounded | problem printed → tableau → why no pivot from one column → identify the pivot and explain → one iteration → state x, y and z → why P has no finite maximum → changed objective: new initial tableau and one iteration → its maximum | 1 | 15 |
| S6 Minimisation | minimisation printed, with the new objective P and the slack variables supplied → state one further modification (maximise P) → complete the initial tableau → one iteration → the tableau after one further iteration is printed → say how it shows the optimum → optimal solution of the original problem | 1 | 8 |
| S7 Simplex with graph | M-21: initial and first tableaux printed → one iteration → why not yet optimal → a further tableau printed: read the maximum → sketch of the region printed: match the tableaux to vertices → how to use fewer iterations. M-38: problem printed → solve graphically → one iteration → say which point the new tableau is → slacks at the **final** solution (from the graph, both 0) | 2 | 24 |
| S8 Game as a linear programme | pay-off matrix printed → (why a strategy is never played: C-5, L-51) → constraints in v (C-5 prints the programme; C-11 asks for the formulation; L-51 for three inequalities) → initial tableau (completed in C-5 and C-11; printed in L-51) → one iteration (L-51: then why it is not optimal) → the final tableau, or part of it, is printed (the candidate does no further iterations) → a probability (C-5), or the strategy and the value (C-11; L-51 shows a stated value) → follow-up (a changed strategy, C-11; the other player's strategy by equations, L-51) | 3 | 38 |

Entries by family:

- **F1:** C-4, C-6, C-14, L-2, L-15, L-24, L-33, L-49, L-60, M-31
- **F2:** C-7, L-32, L-48, L-54, L-55, M-16
- **F3:** C-1, C-3, C-16, L-1, L-6, L-14, L-23, L-59
- **F4:** C-9, C-12, C-13, C-17, L-12, L-26, L-28, L-31, L-35, L-37, L-38, L-40, L-42, L-46, L-50, L-52, L-57, M-2, M-4, M-5, M-6, M-8, M-9, M-10, M-12, M-14, M-18, M-24, M-25, M-27, M-29, M-32, M-33, M-35, M-39 (M-39 also asks what the slacks mean, so it counts as A level)
- **F5:** L-4, L-8, L-10, L-17, L-20, L-21, L-44, M-1, M-7, M-19, M-22
- **F6:** C-10
- **F7:** M-20
- **S1:** C-18, L-3, L-5, L-11, L-16, L-25, L-29, L-30, L-34, L-36, L-39, L-41, L-43, L-45, L-47, L-53, L-56, L-58, M-3, M-13, M-15, M-17, M-26, M-28, M-30, M-34, M-36, M-37
- **S2:** L-7, L-27, M-11, M-23
- **S3:** C-2
- **S4:** C-15, L-9, L-13, L-18, L-22
- **S5:** L-19
- **S6:** C-8
- **S7:** M-21, M-38
- **S8:** C-5, C-11, L-51

### Features across families (J tags, script)

| Feature | Entries |
|---|---|
| Objective line named or used (24). Schemes of C-10 (its gradient), C-12, C-13, L-55, M-10, M-12, M-14, M-18, M-19, M-25, M-27, M-29, M-32, M-35 and M-39 also accept one, and the C-16 report credits it | C-3, C-17, L-40, C-7, L-4, L-12, L-17, L-20, L-26, L-31, L-35, L-37, L-38, L-42, L-44, L-46, L-57, L-59, M-2, M-5, M-6, M-7, M-8, M-9 |
| "Show that" or justify a constraint (33; C-16(b) justifies constraints from properties of a graph, a DA part) | M-8, M-10, C-9, C-12, C-16, L-28, L-40, L-4, L-8, L-10, L-17, L-20, L-21, L-31, L-37, L-38, L-42, L-44, L-46, M-4, M-6, M-7, M-9, M-12, M-14, M-16, M-18, M-19, M-20, M-22, M-24, M-29, M-35 |
| Second objective (18; M-10, M-18 and M-19 also re-price the objective and are counted under Parameter) | L-19, M-14, L-32, L-54, L-55, L-1, L-4, L-6, L-14, L-23, L-35, L-37, L-42, M-5, M-8, M-12, M-24, M-32 |
| Minimum asked on a graph (16; none in the current pack) | L-6, L-12, L-26, L-31, L-32, L-54, L-55, L-57, M-1, M-2, M-4, M-14, M-18, M-19, M-25, M-27 |
| Minimum **and** maximum of the same objective (4) | L-31, L-57, M-2, M-27 |
| Integer search beyond the continuous optimum (10) | L-26, L-42, L-46, L-57, M-5, M-6, M-12, M-22, M-24, M-32 |
| Several optima: all, two or a count asked (5); any one accepted in L-26 and L-44 | L-21, L-37, L-42, L-50, M-4 |
| Changed or added condition (13) | C-9, C-13, C-18, L-46, L-52, M-7, M-14, M-16, M-22, M-25, M-29, M-33, M-35 |
| Three variables reduced to two (13) | L-4, L-8, L-10, L-17, L-20, L-21, L-44, M-1, M-7, M-19, M-20, M-22, M-31 |
| Parameter (12; M-35 moves a percentage in a constraint) | M-35, C-10, C-15, L-7, L-9, L-13, L-18, L-22, M-4, M-10, M-18, M-19 |
| Full tableau printed in the question (21); part of one in C-5, C-11, L-9, L-56 (no objective row or P column), M-13, M-15 | M-28, L-51, C-2, C-8, C-15, L-7, L-11, L-13, L-16, L-22, L-25, L-27, L-30, L-36, L-39, L-45, M-11, M-17, M-21, M-23, M-26 |
| Explain the pivot (7) | L-3, L-7, L-11, L-19, L-27, L-29, L-36 |
| Inequalities or objective read back from a printed initial tableau (9) | L-13, L-22, L-25, L-30, L-36, L-39, L-56, M-17, M-26 |
| Which or how many original inequalities have slack (6) | L-7, L-11, L-27, M-11, M-17, M-23 |
| Limitation, assumption, missing condition or practicality of the model (9) | C-3, C-9, C-12, C-13, C-16, M-13, M-15, M-31, M-39 |
| Price, resource or requirement changed or worked backwards (10) | M-4, M-7, M-10, M-14, M-18, M-19, M-25, M-33, M-35, C-9 |
| Explain optimality or why not, asked or credited by the scheme (32) | C-8, C-15, C-18, L-3, L-5, L-7, L-9, L-11, L-13, L-16, L-18, L-22, L-25, L-27, L-29, L-30, L-34, L-36, L-39, L-43, L-45, L-51, M-11, M-17, M-21, M-23, M-26, M-28, M-30, L-56, L-58, M-3 |

Method of the Simplex entries: 43 of the 46 A level entries iterate (not C-2, C-15, M-39).

## 7. Diagrams and representations

| Representation | Forms in the sources |
|---|---|
| Graph, blank grid | candidate draws every line (C-13) |
| Graph, partly completed | one or more lines printed, candidate adds the rest (C-3, C-12, C-16) |
| Graph, region given | read or reverse; lines and vertices are often unlabelled (L-32, L-54), some figures mark one or two points (L-48, L-55), others name them (C-7, M-16, M-21) |
| Axes | equal or unequal scales; reports name unequal scales as a difficulty (L-8, L-12, L-37); C-3's axes start at x = 20 and y = 40, so two constraints are the axes; C-12's axes carry no variable names |
| Shading | unwanted side (C4, H3, O14, C-7) or region (C4 WE4.7) |
| Objective line | drawn and labelled P = value, arrow for direction (O14) |
| Part-filled initial tableau | with blank grids for later tableaux (L-9) |
| Tableau | P first, objective row first (books); objective row last (some schemes); "Equation" or "Row" column; basic-variable column (O30) |
| Equations in place of a tableau | M-30, M-34; M-38's scheme (equations only) and M-37's (equations first, then a tableau) |
| Table of all basic solutions beside the graph | O30 p907 |
| Context data table | resources by product (M-13, M-15, M-28); recipe lists (M-29, M-33) |
| Blank tableau grid | slack headings left for the candidate (C-5, C-11) or printed (C-8) |
| Part of a final tableau | some columns only (C-5(c), C-11(c)) |
| Other graph forms (current pack) | shaded region with no vertex labels (C-9(c)); triangle whose vertices are stated in words (C-10); grid with no axes (C-13, C-17) against scaled blank axes (C-1) |
| Answer by selection | tick box or circle (C-2, C-7) |

## 8. Errors, with sources

Examiner reports (each record entry quotes its report) and book warnings.

| Error | Reports | Books |
|---|---|---|
| Variables undefined, vague or counting the wrong thing | C-4, C-6, C-14, L-2, L-57 | |
| A constraint left out or formed wrongly | C-4, C-6 | |
| Inequalities formed along the wrong direction of the data | L-24, L-60 | |
| Objective or "maximise"/"minimise" missing | C-14, L-12, L-20, L-26, L-50, M-39 | |
| Integer condition missing | C-4, C-9 | |
| Percentage or total constraints wrong | L-8, L-17, L-24, L-33, L-49, L-60, M-1 | |
| Ratio inequality reversed | L-21, L-48 | |
| Inequalities not simplified | L-2, L-10, L-15, L-21, L-24, L-33, L-60, M-1 | |
| Strict or reversed signs, equations or slacks where inequalities are asked | C-15, L-13, L-22, L-25, L-30, L-39, L-56, M-4 | |
| Scale too small for the later parts | M-6, M-8 | |
| Line drawn wrongly or missing; scale misread | C-16, L-8, L-10, L-12, L-20, L-21, L-23, L-28, L-31, L-35, L-37, L-40, L-42, L-44, M-19, M-35, L-6, L-14, L-17, L-26 | C4 p4 (gradients) |
| Wrong region, unclear shading, region not labelled, answer outside the region | M-2, M-6, C-1, C-16, L-1, L-6, L-17, L-21, L-28, L-26, M-8, M-9, M-14, M-25 | |
| No objective line, unlabelled line, wrong gradient, or drawn through the origin and shaded against | M-7, L-4, L-17, L-20, L-31, L-59, L-35, L-37, L-38, L-40, L-46, M-2 | |
| Read from the graph without solving | L-14, L-28 | C4 p9 |
| Wrong vertex, or too few vertices tested | C-7, C-9, C-16, L-31, L-32, L-35, L-48, L-54 | |
| Income maximised for profit, wrong total maximised (x + y where the total was x + 2y) | L-10, L-17, M-7 | |
| Only some of the optimal pairs listed | M-4 | |
| A point written as an expression, (2, 8) as 2x + 8y (not penalised) | M-27 | |
| Non-negativity given in place of the conditions asked for | M-8 | |
| No context, unit or all quantities | L-4, L-8, L-12, L-17, L-20, M-16 | |
| Integers ignored, or assumed when not needed | M-5, L-57, L-1, L-6, L-26, L-31 | C4 p11 |
| Integer points on an optimal edge miscounted (160 for 161; 2, 1 or 40 for 41) | L-37, L-50 | |
| Relying on axis intercepts, or unable to draw a line that does not cross the axes | L-31, L-35 | |
| Could not show the substitution that reduces three variables to two | L-8, L-17, L-21, L-44, M-19 | |
| Graph used and the Simplex parts left out | M-36 | |
| Point on the graph matching a tableau not identified | M-38 | |
| Equations used in place of a tableau did worse | M-37 | |
| Chosen vertex not justified, or slacks poorly explained | M-39 | |
| No systematic method for the minimum of x + y | M-25 | |
| A given expression or inequality not justified | M-9, M-22, L-31, L-38, L-40, L-42, L-46 | |
| Optimal point found but the practical conclusion not stated | M-16 | |
| Slack values not related back to the original inequalities | L-27 | |
| Slack variables missing, no tableau, sign errors | C-5, C-8, L-3, L-5, L-9, L-18, L-19, L-29, L-41, L-43, L-47 | |
| Pivot not justified or not stated | L-3, L-5, L-7, L-11, L-19, L-22, L-27, L-29, L-30, L-34, L-36 | C4 p17, H3 p50 (show the ratios) |
| The ratio given as the pivot (5 instead of the entry 2) | L-22 | |
| Wrong pivot | C-5, L-9, L-13, L-25, L-30, L-34, L-36, L-39, M-3, M-23 | C4 p17 (negative value shows it) |
| "Positive" for "non-negative"; objective row not named | C-8, L-7, L-9, L-16 | |
| Optimum not declared | L-3, L-5, L-9, L-13, L-18, L-25, L-29, L-30 | |
| Zero variables or slacks not stated | L-7, L-9, L-11, L-13, L-18, L-22, L-25, L-29, L-30, L-43, M-28 | C4 p18 (read the final column) |
| Stopped with negatives left | L-53, L-56, L-58, M-3 | |
| Not saying the algorithm maximises, when minimising | C-8 | |
| Maximum given where the minimum was asked | L-55 | |
| Unit costs dropped from the total (x + y for 3x + y) | L-52 | |
| Arithmetic and fraction slips | C-8, L-9, L-30, L-34, L-36, L-39, L-51, L-56, L-58, M-3 | C4 p17, O30 p909 (use fractions) |
| Non-negativity conditions left out of a formulation | C-14 | |
| Stopped at x, y or P without giving the original minimum Q | C-8 | |
| Missing probability in a game given as 0 | C-5 | |
| Expression or changed constraint not explained in context | C-9 | |
| Conditions on k not combined; a slack given the right-hand value | C-15 | |
| No plausible reason or suitable limitation of the model | C-3, C-9 | |

## 9. Printed defects and source conflicts

### Books

Full tables: [books-notes.md](books-notes.md) (C4-D1 to D15, H3-D1 to D6) and [books-notes-oxford.md](books-notes-oxford.md) (O14-D1 to D5, N1, N2; O30-D1 to D5). The ones that change mathematics: H3-D1 and H3-D2 (an unbounded problem given an optimum, and the stopping rule behind it); C4-D1, D2 (wrong constraint and cost); C4-D11, D12 (tableaux with a sign error; a next pivot asked for an unbounded problem).

### Exam packs

| ID | Defect |
|---|---|
| C-9 | (a) scheme calls x/16 and y/36 the area for each plant; they are the totals for x and y plants |
| C-11 | scheme ends p ≥ 1 for p ≥ 0 |
| L-2 | collected inequality printed with two wrong signs |
| L-4 | ≥ printed for ≤ |
| L-24 | simplified total printed x + 3y + 4z for 2x + 3y + 4z |
| L-28 | scheme graph draws y = 3x slightly too shallow (J) |
| L-33 | strict signs on limits that allow equality |
| L-37 | scheme prints 60 for 600 and omits a constraint line; marks for (d) and (e)(i) swapped |
| L-38 | scheme figure draws y = 15 at about 12.5 |
| L-39 | −1/6 for +1/6 in the final objective row |
| L-42 | ambiguous integer wording: scheme £594, stricter reading £588 (J) |
| L-45 | scheme's working for (b) has wrong r and s entries from the first iteration; the tableau printed in (a) matches that final tableau. The question does not say (a) and (b) are the same problem, and (a) can be answered as printed |
| L-49, L-60 | garbled inequality; 2/3 for 2/5 |
| L-53 | objective value 20 for 0 |
| L-54 | region boundary drawn at x = 2.5 beside the label 2 |
| M-1 | cost given in thousands though defined in pounds |
| M-28 | the given tableau prints 1 for 10 in the t column of the objective row, and the scheme carries it into the next tableau |
| M-4 | scheme's price range includes values at which the plan is not the maximum (J) |
| M-5 | scheme misses the best integer point (7, 54) |
| M-6 | machine line drawn as x + y = 15 |
| M-9, M-14, M-29, M-38 | 5x + y for 5x + 3y; 60 for 6000; 4x for 2x; 8/7 for 6/7 |
| M-31 | a constraint left out of the scheme |
| M-23 | printed tableau impossible: the u column holds 1 in two constraint rows; do not reuse it as a model |
| M-25 | (d) does not say how many more red bricks are needed, so it does not fix a single whole-number answer: requirements of 7201 to 7400 also allow other plans, though 7401 to 7500 give only (35, 20), which the scheme credits (J) |
| M-35, M-38 | question prints a strict sign where ≤ is meant; omits x, y ≥ 0 |

Smaller misprints and mark-code slips are noted entry by entry in the records.

### Where sources differ

| Point | Difference |
|---|---|
| Shading | unwanted side (books) against C4 WE4.7 shading the region |
| Column tie | C4 earliest column; H3 p49 either; O30 no rule |
| Objective-row position | first in books; last in some schemes |
| Missing integer condition | C-9 report: mark lost; C-14 scheme: condoned |
| Negative quotient in a pivot explanation | must be rejected explicitly (L-7 scheme); L-11 report asks for it though its scheme does not |
| Column other than the most negative | credited (C-8 report); capped or a mark off where the question named a column or order (L-36, M-37) |
| Most negative column "gives the fewest passes" | advice in the reports on L-41, L-43 and L-47; not true of every problem, so do not teach it as a fact |
| Accepted working | integer row operations not penalised (L-51, L-53, L-56, L-58), and integer working with fractional final answers not penalised (M-3); reports on L-25, L-29 and L-39 say pivot-to-1 with fractions did better, while the L-58 report says those working in integers throughout were "very successful"; L-30 says unusual tableau layouts did worst |

## 10. Limits

- No pack prints a series, year or paper level, so nothing here dates a question or says which paper carries it.
- No scheme pack prints general marking guidance.
- The books print no exercise answers except as noted in the books notes.
- AQA's formulae booklet was not a source.
- Families, styles, tags and levels are judgements; only their counting is mechanical.
