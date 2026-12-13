Strand: Maths

## 2026-12-13 — Game theory: Mixed Strategies tool (hidden)

- **New tool `game-mixed` (hidden):** Mixed Strategies with three tabs. Solve a 2×2 game (3 levels: a given mix and its expected pay-offs, then the mix, the value or both, then larger numbers and the other player's mix), Solve from the graph (2 levels: 2×3 with lines drawn one at a time, then 3 or 4 strategies with A or B mixing and stable games that need no mixing) and Reduce, then solve (2 levels, with chains of deletions and an optional letter x in the table).
- **Graph of expected pay-offs:** new `MixedGraph` picture, one line per opposing strategy, the boundary in gold, the best point ringed with dashed guides.
- **Shared library:** `gameMixed.ts` with exact fractions, checked on 20,000 random tables against an independent grid search. DF5 in the Decision spec now maps to the three tabs.
- **Old Mixed Strategies tool retired**, with its unused `_matrix` field.
- Glossary: Mixed strategy, Expected pay-off.
- **Question popup shows the pay-off table:** the large question popup of all four game tools now draws the question's table under the words (`GameStageFigure`).

Agent: Claude Code
Notes: Brief `specs/game-mixed.md` marked implemented, with an As built section. Not checked on a tablet yet.
