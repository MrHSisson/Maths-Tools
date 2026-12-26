# Linear programming (DD): the existing tools against the Knowledge Base

Status: a proposal for Harry. Audit by Claude, December 2026, from the tool code, a handful of generated questions and `specs/knowledge/reruns/DD`. Not independently checked; the tools were not used by hand on screen or printed. It follows `specs/linear-programming-audit.md`, which predates the graphical tool.

## Strengths and weaknesses

| Tool | Strengths | Weaknesses |
|---|---|---|
| Formulating (`/lp-formulate`, live) | Constraint styles can be drilled one at a time; percentages, ratios, blends, either-or; data as a table; common slips and number check | No "area" or other geometric context (C-9); no limitation or assumption part; "as many as possible" objective is off by default although C-6 and C-14 ask it |
| Graphical (`/lp-graphical`, dev) | Draw, solve, integer and reasoning; sliding line or vertex table; blank axes on paper | No partly drawn graph to finish (C-3, C-12); no explaining a printed line; no range of the objective or unknown coefficient (C-10); no reading inequalities back from a drawn region (C-9, legacy) |
| Simplex (`/lp-simplex`, live) | The strongest of the three: set up, read, one iteration or full, non-standard starts, practical answers, two layouts, exact fractions | No unknown k in a tableau (C-15); unbounded and infeasible cases are refused by the engine, so cannot be shown; "modify the model" asks (C-18) not there; the old audit's point that minimising is a negated maximise is still true of the generator |
| Exam (`/lp-exam`, dev) | Real parts, mark scheme, model answer and practice links | Three chain types against 17 chains: roughly chains 1, 4/8 and 14; no one-markers; levels are only "2 variables / 3 variables" |
| Roadmap (`/lp-roadmap`, benched) | Ticks by step | Benched until reworked (`docs/BACKBENCH.md`) |
| Games as linear programmes (`/game-lp`) | Covers the DF side | Not linked from the DD exam families (chains 16, 17) |

Not covered by any tool: judging the model (assumption, limitation, why the answer may not happen: C-3, C-9, C-12, C-13, C-16), and spot-the-error (textbooks only).

## Suggested order of work

1. ~~Fix the three small faults~~ Done, 26 Dec 2026: duplicate options and "1 wraps". x ≥ 0 and y ≥ 0 stay listed beside other bounds on purpose: non-negativity is worth remembering (Harry).
2. **Judging the model** as one shared part that Formulating, Graphical and the exam pages can all use. It recurs most across the chains and is missing everywhere.
3. **Graphical gaps:** finish a partly drawn graph; explain a printed line; range of the objective; unknown coefficient.
4. **Exam pages** (`/lp-exam-families`): one-markers first (chains 10, 12), then formulating (1 to 3), graphical (4 to 11), then Simplex (13 to 15). Reuse the generators above.
5. **Simplex:** unknown k (C-15), then unbounded and infeasible as recognise-only.
6. Then bring `/lp-graphical` and the exam page out of dev, and rework the roadmap.

## For when each gap is worked through

Chain numbers are from `specs/knowledge/reruns/DD/condensed.md`; C numbers are entries in that folder's exam record. Read the entry and its scheme before building.

| Gap | What the question asks | Current questions | Also read |
|---|---|---|---|
| Judge the model | why a profit may be inaccurate; a limitation; an assumption; a missing constraint; why the numbers may not happen | C-3, C-9, C-12, C-13, C-16 (1 mark each) | `roadmap.md` section 2.12 |
| Area context | form an expression from an area, formulate, give a limitation, change a constraint | C-9 (chain 3) | |
| Finish a drawn graph | some lines printed; add the rest, then find an integer optimum | C-3, C-12, C-16 (chains 5, 6, 9) | `catalogues.md` section 7 |
| Explain a printed line | say which constraint a drawn line shows | C-12 (chain 6) | |
| Range of the objective | the values the objective can take, or a coefficient can take, when one vertex is optimal | C-10 (chain 11) | `roadmap.md` section 2.6 |
| Read a region back | the inequalities, or the changed constraint, from a shaded figure | C-9(c), legacy L-32, L-48, L-54, L-55 | |
| Unknown k in a tableau | the values of k for which the tableau is optimal | C-15 (chain 13) | `roadmap.md` section 2.11 |
| Modify the model | suggest a new constraint so a missing product is made | C-18 (chain 15) | `roadmap.md` section 2.12 |
| Unbounded, infeasible | recognise only; no current question | legacy L-19 | `roadmap.md` section 2.11 |
| Minimising by Simplex | the generator negates a maximise, so costs look unnatural | C-8 (chain 14) | `specs/linear-programming-audit.md` section 3 |
| One-markers in the exam pages | circle the optimal vertex; read a tableau | C-7, C-2 (chains 10, 12) | |
