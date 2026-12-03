Strand: Maths

## 2026-12-03 — Simplex decks: ideas first, working kept

- **Non-standard deck** (`lp-simplex-not-origin`): two new slides, **Why not a negative right-hand side?** (a slack is what is left over, so it cannot be below zero; a negative means a limit is already broken) and **Why an equation has no slack** (3x + 2y = 17: no slack means nothing for the row to read at the start, it says 0 = 17, so pivot in that row first). The equality graph slide now follows the tool's method (first pivot in the row with no slack). 20 slides.
- The deck is framed as the simplex's **two jobs: get onto the region, then climb**. The first pivot is the same move as every other, with a different aim (be allowed, not higher).
- Harry asked for the working back after a first, lighter pass: both pivot choices, the row operations, the step tables, the two-signals slide, the lower-bound algebra and its second slide are all restored. Each restored slide now leads with its idea in the subtitle.
- **Simplex algorithm deck** (`lp-simplex-process`): back to 18 slides, working as before, with idea-led subtitles ("The pivot rewrites every equation from the new corner", "Same question, new table").

Agent: Claude Code
Notes: Decks `lp-simplex-not-origin` and `lp-simplex-process`; no Build Log block yet.
