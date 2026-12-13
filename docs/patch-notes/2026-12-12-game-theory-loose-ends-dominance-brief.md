Strand: Maths

## 2026-12-12 — Game theory: Dominance tool (hidden) and loose ends

- Pay-off Matrices (hidden): a *Win, draw, lose points* situation was tried and removed again (it repeated the shared-total skill). Kept as a deck discussion slide, recorded as a progression on the Game theory card.
- DF1–DF3 in the Decision spec now point to the two new tools; DF5 stays on the old Mixed Strategies tool until increment 3.
- `specs/game-theory.md` records what was built differently from the brief (section 9a).
- New draft brief `specs/game-dominance.md` for increment 2 (Dominance, DF4), with four open decisions for Harry. Nothing built for it yet.
- Tabs merged and levels cut: the two shipped tools now have four tabs (Read a table, 3 levels; Build a table, 2, with the other player's table as a question type; Play-safe strategies, 2; Stable or not, 3). The Dominance brief has three tabs (Find dominated lines, 2; Reduce a game, 2; Range of values, 3), with stability allowed and mixed strategies left to increment 3.
- **Dominance built (hidden):** new tool `game-dominance` with three tabs, Find dominated lines (2 levels), Reduce a game (2 levels, with the stability check) and Range of values (3 levels, a letter in the table, strict and weak, intervals and unions). New shared library `gameDominance.ts` with exact rational arithmetic, checked against an independent point-by-point reference on 20,000 random matrices and 6,000 random tables with a letter. The pay-off picture gained struck-out lines, the dominated/dominating marks and cells with a letter in them. DF4 is mapped to the three tabs.
- **Number lines in the Range working:** each position's inequality, the combined range and (for two dominating lines) the joined range are drawn on number lines on one shared scale, with open circles for strict and filled for weak. The answer line sits on a green card. New `NumberLines` picture in `src/shared/decision/representations/`.
- **LaTeX in the working of all three game tools:** strategy names (`$A_2$`), the letters A, B and x, minus signs and numbers in every caption and working line are written as LaTeX (`mathify` in `gameSteps.ts`), and the question, context and answer use the lighter form (`mathProblem`). The phone solution view renders captions as maths too. Guard tests in `gameSkills` and `gameDominanceSkills`.

- **Pay-off table: row minimum and column maximum:** fixed the column maxima sitting one column to the right of their columns (the label spanned two columns), shortened the labels to "Row min" and "Col max", and moved the helper row and column outside the grid (no borders, plain numbers, set a little apart) and marked the maximin and minimax as a bold coloured number on a soft tint (no "← max" or "↑ min" text), so the table no longer changes size between steps.

Agent: Claude Code
Notes: Build Log block "Game theory: Pay-off Matrices, Play-Safe and Stability, Dominance" written 2026-12-12.
