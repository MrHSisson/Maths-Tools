Strand: Maths

## 2026-12-13 — Game theory: Games as Linear Programmes tool (hidden)

- **New tool `game-lp` (hidden):** Games as Linear Programmes (DF6, A-level) with four tabs: Add a constant (the smallest constant that makes every pay-off non-negative, and the value of the original game from the shifted one), Formulate (the objective and constraints, for A or for B, in 3×3, 3×4 and 4×3 games), Slack equations and tableau (slack variables, the initial tableau built row by row, or counting its rows and columns) and Read a final tableau (the value and the optimal mix, including the other player's mix from the objective row).
- **Shared library:** `gameLp.ts` solves the game's linear programme with the Simplex tool's exact engine; its value and both mixes are checked by an independent certificate on thousands of random tables for A and for B, and against the Mixed Strategies library where a player has two strategies. DF6 in the Decision spec maps to the four tabs.
- **Where each tableau row comes from:** the slack step now shows one constraint turning into an equation with its slack variable, and the tableau is built column heads first, then one row per equation, each step showing the equation, its coefficients in the order of the columns and its right-hand side (a missing unknown has coefficient 0).
- **Pictures:** the game working can now draw a simplex tableau under the pay-off table (the Simplex tool's tableau view), and a question can give one (the final tableau on the Read tab).

- **Live:** the five game tools (Pay-off Matrices, Play-Safe and Stability, Dominance, Mixed Strategies, Games as Linear Programmes) are no longer hidden: they show on the Decision hub and the landing page.

Agent: Claude Code
Notes: Brief `specs/game-lp.md` marked implemented, with an As built section. Not checked on a tablet yet.
