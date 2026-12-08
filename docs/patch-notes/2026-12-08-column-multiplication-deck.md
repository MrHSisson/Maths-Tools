Strand: Maths

## 2026-12-08 — Column multiplication deck (lesson 2 of the multiplication sequence)

- New deck `column-multiplication` (13 slides, Year 7 top set, no calculators), built from `specs/decks/column-multiplication.build.ts` (plan: `specs/decks/column-multiplication.md`). It follows "Multiplying by partitioning" and shows the column method as the same partitioning written another way: each worked column sum comes straight after a lesson-1 style partition of the same numbers, in the same blue and purple.
- Order: title, objective, partitioning 64 × 7, column method 64 × 7, place value of a product (a digit times tens is tens or more, a digit times hundreds is hundreds or more), column method 241 × 3, partitioning 45 × 32, then 45 × 32 in the column in three steps (the 2 part, the 30 part with its place-holder 0, the finished sum), whiteboards (47 × 6, 365 × 8, 41 × 62, 52 × 46), book work (six questions, 83 × 6 to 436 × 29) and a summary. Place-value headings fade from H T O to none by the finished sum.
- No new slide piece. A column sum is built in the script from single-digit text elements on a place-value grid (`column` helper), so digits sit exactly in their columns and arrive one click at a time. No grid method and no starter in this lesson, at Harry's direction. Every answer is asserted by two routes in the script and `assertFreshNumbers` passes.
- `npm run deck -- verify column-multiplication` passes (no spills, overlaps or off-slide text at rest, with working open and with answers shown). Pushed to the shared copy; not yet published.

Agent: Claude Code
Notes: Claude Code — column multiplication deck (not yet in the planner Build Log)
