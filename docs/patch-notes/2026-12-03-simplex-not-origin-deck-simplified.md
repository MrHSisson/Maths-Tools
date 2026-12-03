Strand: Maths

## 2026-12-03 — Non-standard simplex deck: the ideas, not the detail

- Two new slides on the questions students ask: **Why not a negative right-hand side?** (a slack is what is left over, so it cannot be below zero; a negative means a limit is already broken and the point is outside the region) and **Why an equation has no slack** (using 3x + 2y = 17: no slack means nothing for the row to read at the start, it says 0 = 17, so pivot in that row first).
- The equality slide now follows the tool's method (a row with no slack, first pivot in that row) instead of "write it as two limits".
- Cut the nitty-gritty: the row-operation block, the step tables on "Then carry on" and "The answer", the second pivot option, the algebra expansion of the lower bound, the separate "two signals" slide and the second lower-bound slide. Checklist and Watch out slides are shorter and match.
- The deck now frames the simplex as two jobs: get onto the region, then climb. The first pivot is the same move as every other, with a different aim (be allowed, not higher).
- **The simplex algorithm deck** (`lp-simplex-process`) lightened the same way: the row-operation blocks are gone, "Read the new corner" is folded into "Moving there", and "How far? The ratios again" and "Moving again" are one "Round two: do it again" slide. 18 slides down to 16.
- Both decks: 18 and 16 slides; deck checks and layout pass at every state.

Agent: Claude Code
Notes: Deck `lp-simplex-not-origin`; no Build Log block yet.
