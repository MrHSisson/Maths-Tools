Strand: Maths

## 2026-12-04 — Simplex: Make It Feasible stages, and a clearer first pivot

Branch `claude/zen-dijkstra-u6n644`. Area: `src/shared/decision/lpSimplexGen.ts`, `lpSimplexSolve.ts`, `src/tools/Decision/SimplexAlgorithm.tsx`, `SimplexRoadmap.tsx`, `src/tests/lpSimplex.test.ts`, `simplexPrint.test.ts`.

- **Non-standard problems, Work Through:** the old choices (To The Optimum, First Pivot, Set Up Only) are replaced by **To The Optimum**, **Make It Feasible** (set up the tableau, then the pivot that makes every right-hand side non-negative) and **Make It Feasible, Then One Pivot**. Set Up Only stopped at a tableau that was not a feasible start, so it is gone from this sub-tool.
- **Only where required:** the stages are offered only when the start needs a pivot: a ≥ constraint at Level 2, an equality at Level 3 (either way: split into two inequalities has a ≥ half with a negative right-hand side, kept as a row has no slack variable), and a lower bound at Level 1 only when kept as a constraint (Method). With Substitute, or a minimise alone, the option is not shown. The generator never draws a start that is already feasible for these stages.
- **A clearer first pivot:** the working says why the origin is not feasible, why the pivot must be a negative entry in that row, and tests every negative entry in the row (the right-hand sides each would give, ticked or crossed), noting that more than one can work.
- **Method buttons are worded per level:** Level 1 says Substitute (Y = y − 4) or Keep As A Constraint (−y ≤ −4); Level 3 says Split Into Two Inequalities or Keep As A Row, since an equality is never substituted.
- **Option audit (every option checked against the generator by drawing questions):** Is it practical? Wording offered a situation at Level 1, where none is ever drawn, so it is now Levels 2 and 3 only. Limit Types did nothing unless a situation was ticked, so it now shows only then. Wording and Limit Types did nothing on Solve with One Iteration, so Solve has its own pair (`sxContextS`, `sxHardS`) shown only when working to the optimum; Set up the tableau keeps its own. Old links to Solve's Wording or Limit Types fall back to the default.
- **Deliberately not done:** the Pivot Given option for the first pivot (it went with First Pivot); the dual-simplex ratio rule for choosing among several working columns; the planner, dashboard notes and Build Log (not updated in this session).

Agent: Claude Code
Notes: Build Log block not yet written.
