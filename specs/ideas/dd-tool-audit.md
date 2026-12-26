# Linear programming (DD): the existing tools against the Knowledge Base

Status: a proposal for Harry. Audit by Claude, December 2026, from the tool code, a handful of generated questions and `specs/knowledge/reruns/DD`. Not independently checked; the tools were not used by hand on screen or printed. It follows `specs/linear-programming-audit.md`, which predates the graphical tool.

## Strengths and weaknesses

| Tool | Strengths | Weaknesses |
|---|---|---|
| Formulating (`/lp-formulate`, live) | Constraint styles can be drilled one at a time; percentages, ratios, blends, either-or; data as a table; common slips and number check | No "area" or other geometric context (C-9); no limitation or assumption part; "as many as possible" objective is off by default although C-6 and C-14 ask it; `Common Slips` and `Number Check` are each defined twice in the options list |
| Graphical (`/lp-graphical`, dev) | Draw, solve, integer and reasoning; sliding line or vertex table; blank axes on paper | No partly drawn graph to finish (C-3, C-12); no explaining a printed line; no range of the objective or unknown coefficient (C-10); no reading inequalities back from a drawn region (C-9, legacy); wording bug "At least 1 wraps"; a generated objective listed `y>1, x≥1, x≥0` together, with a redundant bound |
| Simplex (`/lp-simplex`, live) | The strongest of the three: set up, read, one iteration or full, non-standard starts, practical answers, two layouts, exact fractions | No unknown k in a tableau (C-15); unbounded and infeasible cases are refused by the engine, so cannot be shown; "modify the model" asks (C-18) not there; the old audit's point that minimising is a negated maximise is still true of the generator |
| Exam (`/lp-exam`, dev) | Real parts, mark scheme, model answer and practice links | Three chain types against 17 chains: roughly chains 1, 4/8 and 14; no one-markers; levels are only "2 variables / 3 variables" |
| Roadmap (`/lp-roadmap`, benched) | Ticks by step | Benched until reworked (`docs/BACKBENCH.md`) |
| Games as linear programmes (`/game-lp`) | Covers the DF side | Not linked from the DD exam families (chains 16, 17) |

Not covered by any tool: judging the model (assumption, limitation, why the answer may not happen: C-3, C-9, C-12, C-13, C-16), and spot-the-error (textbooks only).

## Suggested order of work

1. **Fix the three small faults** (duplicate options, "1 wraps", redundant bound).
2. **Judging the model** as one shared part that Formulating, Graphical and the exam pages can all use. It recurs most across the chains and is missing everywhere.
3. **Graphical gaps:** finish a partly drawn graph; explain a printed line; range of the objective; unknown coefficient.
4. **Exam pages** (`/lp-exam-families`): one-markers first (chains 10, 12), then formulating (1 to 3), graphical (4 to 11), then Simplex (13 to 15). Reuse the generators above.
5. **Simplex:** unknown k (C-15), then unbounded and infeasible as recognise-only.
6. Then bring `/lp-graphical` and the exam page out of dev, and rework the roadmap.
