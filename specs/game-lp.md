# Game theory increment 4 — Games as Linear Programmes (`game-lp`, DF6)

**Status: implemented (2026-12-13; Harry said "go yours" on all five decisions in section 8).**
Part of the family in `specs/game-theory.md`. Conventions are unchanged: A is the row player and maximises, B is the column player, and the matrix shows A's pay-offs. DF6 is A-level only ("Convert and solve higher order games to linear programming problems"). The textbook source is Chapter 6 (key point 6.11 and its exercises) and Chapters 14 and 30; only the method and the question shapes are taken from it, every table below is a fresh number set.

## 1. Maths

For a game too big for the graph (3 or more strategies for both players), the mixer's problem becomes a linear programme.

1. **Add a constant `k`** to every pay-off so all are non-negative (the smallest `k` that does it is `−min` when the table has a negative entry). This keeps the minimum expected pay-off `V` non-negative. The value of the original game is `V − k`.
2. **Probabilities** `p₁ … pₘ` for the mixer's strategies.
3. **Expected pay-off** against each of the other player's strategies `j` is `Σᵢ a′ᵢⱼ pᵢ` (with the shifted entries `a′`).
4. **The LP:** maximise `P = V` subject to `V − Σᵢ a′ᵢⱼ pᵢ ≤ 0` for each `j`, `p₁ + … + pₘ ≤ 1`, and `V, pᵢ ≥ 0`. (The sum is `≤ 1` rather than `= 1` so that one row of the tableau has a non-zero right-hand side; at the optimum it has no slack.)
5. **Initial tableau:** slack variables `r₁ … rₙ` for the `n` column constraints and `s` for the probability constraint. Columns `P, V, p₁…pₘ, r₁…rₙ, s, RHS` and rows `r₁…rₙ, s, P`, so the table has `n + 2` rows and `m + n + 4` columns.
6. **B's problem** is the same on the table seen from B's side: negate and transpose (`negateTranspose`, already in the library), then add a constant, so B is the row player of the transformed game.
7. **Reading a final tableau:** `V` is the shifted value, the original value is `V − k`, the `pᵢ` are read from the basic variables, and (decision 4) the other player's mix is read from the objective row under the slack columns, divided by `V`.

Hand-checked acceptance case 1 (the 2×2 from `game-mixed`): `M = [[3, −1], [−2, 4]]`, value 1, A plays `A₁` with probability 3/5. Add `k = 2`: `M′ = [[5, 1], [0, 6]]`. The LP is maximise `P = V` subject to `V − 5p₁ ≤ 0`, `V − p₁ − 6p₂ ≤ 0`, `p₁ + p₂ ≤ 1`. Initial tableau (columns `P V p₁ p₂ r s t RHS`): `r: [0, 1, −5, 0, 1, 0, 0 | 0]`, `s: [0, 1, −1, −6, 0, 1, 0 | 0]`, `t: [0, 0, 1, 1, 0, 0, 1 | 1]`, `P: [1, −1, 0, 0, 0, 0, 0 | 0]` (4 rows, 8 columns = `n + 2`, `m + n + 4` with the right-hand side included). At the optimum `V = 3`, `p₁ = 3/5`, `p₂ = 2/5` (both constraints give 3), so the value is `3 − 2 = 1`.

## 2. Shared library (built and tested first)

- `gameLp.ts`: `shiftConstant(M)`, `lpOf(M, mixer)` returning the objective, the constraints (in `SxSpec` form), the shifted table and `k`; `initialTableau(...)` with the column names; `solveGameLp(M, mixer)` which runs the existing exact-fraction simplex (`runSpec` in `lpSimplex.ts`) to a final tableau and reads the value, the mix and the other player's mix.
- **Independent check:** the value and the mix agree with `referenceMixed` and the `gameMixed.ts` solver on 2×n and n×2 tables (where they apply), and on 3×3 tables with the grid-free check that every column gives at least `V` and every row at most `V` (the minimax theorem check, exact fractions). A 10,000-table sweep, as for the earlier increments.
- No new picture: the tableau is drawn by the existing simplex tableau view (`SxWorking.tsx`), with the pay-off table (`PayoffView`) above it.

## 3. Tool — Games as Linear Programmes (`game-lp`), tabs

| Tab | Levels | What the student does |
|---|---|---|
| `gtLpShift` **Add a constant** | 2 | L1: the smallest constant that makes every pay-off non-negative, and the new table. L2: also say how the value of the new game relates to the original (the value minus `k`), and that the strategies do not change. |
| `gtLpFormulate` **Formulate** | 2 | L1: the LP for A in a 3×3 game, with the objective and the constraints. L2: B's LP (the player on columns), or a 3×4 / 4×3 table. |
| `gtLpTableau` **Slack equations and tableau** | 2 | L1: add slack variables and write the constraints as equations. L2: the initial tableau; the option "count the table" asks for its number of rows and columns. |
| `gtLpRead` **Read a final tableau** | 2 | L1: from a final tableau, the shifted value, the original value and the optimal mix of the mixer. L2: the other player's mix from the objective row (decision 4), with the original labels. |

Solving to the optimum is not a tab: the working ends with a step saying the tableau is solved by the Simplex tool (`lp-simplex`) or by a package, as the textbook says, and the Read tab supplies the final tableau.

## 4. Question Options (each with an `info`; labels per the shared vocabulary)

`Who Mixes` (A, B or either; Formulate and Tableau, Level 2), `Table Size` (Formulate, Tableau), `Ask for` (Read), `Count the table` (Tableau, Level 2; rows and columns of the tableau), `Players` (display: A and B or named people).

## 5. Pictures

The pay-off table, the shifted table beside it for Add a constant, and the simplex tableau for Tableau and Read. The tableau is as wide as `m + n + 4` columns: 3×3 gives 10 and fits the phone with the existing tableau view's small type; a 4×4 table (12 columns) is offered on Formulate only (no tableau drawn).

## 6. Registry, glossary and docs

`game-lp` in the hub `decision-overview` (`enabled: false`); DF6 in `decisionSpec.ts` maps to the four tabs. Glossary: *linear programme for a game* is not a new term; add *Slack variable* only if the simplex glossary lacks it. Patch note, planner Handoff and Build Log, this brief marked implemented with an As built section.

## 7. Tests

`gameLp.test.ts` (library against the references) and `gameLpSkills.test.ts` (validity and KaTeX, the LaTeX guard, answers agree with the library, the tableau has `n + 2` rows and `m + n + 4` columns, the options).

## 8. Decisions for Harry (recommendations first)

1. **Which constant?** Recommend the **smallest** that makes every pay-off non-negative (`−min`). The answer notes that any larger constant also works.
2. **Which player?** Recommend A at Level 1 and an option **Who Mixes** (A, B or either) at Level 2, as on the Mixed Strategies graph tab.
3. **How far does the tableau go?** Recommend the **initial** tableau only (plus the final one on the Read tab); solving is the Simplex tool's job, as the textbook leaves it to a package.
4. **Read the other player's mix from the objective row?** Recommend **yes at Level 2 of Read** (it is the standard dual reading), flagged for you to check against the A-level specification, since I could not confirm from the book extract that it is examined.
5. **Table sizes.** Recommend 3×3 for the tableau and Read tabs (10 columns, fits the phone) and 3×3, 3×4 and 4×3 on Formulate.

## 9. Deliberately not done

Solving by the simplex steps in this tool (the Simplex tool does that), non-zero-sum games, and any change to the Mixed Strategies tool.

## 10. As built

- Tool `game-lp` (`src/tools/Decision/GameLp.tsx`, hidden, `enabled: false`) with four tabs: Add a constant, Formulate, Slack equations and tableau, Read a final tableau (2 levels each). DF6 in the Decision spec maps to them.
- Library `gameLp.ts` runs the Simplex tool's exact engine (`runSpec`) on the game's linear programme; `certifyGame` in `gameReference.ts` checks the value and both mixes with no shared code (both mixes are probabilities, the mixer earns at least V against every column, the other player holds every row to at most V). `gameLp.test.ts` sweeps 3×3, 3×4 and 4×3 tables for A and for B, and agrees with the Mixed Strategies library where a player has two strategies.
- The objective row is the **first** row of the tableau (the Simplex tool's layout), so the table has `n + 2` rows and `m + n + 4` columns with the objective row on top. The tableau is drawn by the Simplex tool's own tableau view (`SxTabFit`), with no basic-variable column (the Cambridge layout), so the student reads the basic variables from the unit columns.
- **The other player's mix is read directly** from the objective row under `r₁…rₙ`: the entries are already the probabilities (they add up to 1), so no division by V is needed (section 1, item 7, said otherwise). The entry under `s` is V.
- A game whose value is its smallest pay-off has V = 0 once the constant is added and no mix to read, so the generators leave those out; every question has one optimum for each player (every basic variable positive, every non-basic objective entry positive) and small fractions.
- Level 1 of Formulate, Tableau and Read is A on a 3×3 table; Level 2 adds Who Mixes, Table Size (Formulate), Ask for (Tableau: the tableau or its rows and columns; Read: the mix, the value, both or the other player's mix) and named players.
- Not yet eyeballed on a tablet. On a phone the ten-column tableau fits the width at a small size.
