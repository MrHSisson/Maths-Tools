Strand: Maths

## 2026-12-10 — Game theory, increment 1 (hidden)

- Design brief `specs/game-theory.md`: a family of tools to replace the old Mixed Strategies tool (full rewrite agreed).
- New shared library `src/shared/decision/game.ts` (pure-strategy analysis: row minima, column maxima, maximin, minimax, saddle cells, stability) checked against an independent brute-force reference over 20,000 random matrices.
- New pictures: a pay-off table view with A/B banners, row-minimum and column-maximum helpers, ringed maximin and minimax, and saddle highlighting.
- Two new Decision tools, both `enabled: false`: **Pay-off Matrices** (read a table, build a table, the other player's table) and **Play-Safe and Stability** (play-safe strategies, stable or not, full pure-strategy analysis).
- Glossary terms added: maximin, minimax, stable solution, saddle point.
- Not yet done: Decision spec mapping, Project plan cards, and increments 2–5 (Dominance, Mixed Strategies, Games as LP, Exam Questions).

Agent: Claude Code
Notes: Build Log block "Game theory: Pay-off Matrices, Play-Safe and Stability, Dominance" written 2026-12-12.
