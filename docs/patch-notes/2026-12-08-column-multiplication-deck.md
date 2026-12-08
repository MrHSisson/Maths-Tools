Strand: Maths

## 2026-12-08 — Column multiplication deck (lesson 2 of the multiplication sequence)

- New deck `column-multiplication` (13 slides, Year 7 top set, no calculators), built from `specs/decks/column-multiplication.build.ts` (plan: `specs/decks/column-multiplication.md`). It follows "Multiplying by partitioning" and shows the column method as the same partitioning written another way: each worked column sum comes straight after a lesson-1 style partition of the same numbers, in the same blue and purple.
- Order (revised after Harry's review, same day): partitioning 64 × 7, then 64 × 7 in the column showing every step (28 and 420 as rows) and collapsed into one line with a carry; place value of a product (a digit times tens is tens or more, times hundreds is hundreds or more); partitioning 26 × 34 into four pieces, then every piece as a row of the column (24, 80, 180, 600), collapsed into two lines (24 + 80 = 104 = 26 × 4, 180 + 600 = 780 = 26 × 30) and then the compact column with carries and the place-holder 0 one step at a time; whiteboards (47 × 6, 365 × 8, 41 × 62, 52 × 46), book work (83 × 6 to 436 × 29) and a summary. Pieces from the 4 are purple and from the 30 blue, in the partition and in the column. Place-value headings fade to none.
- No new slide piece. A column sum is built in the script from single-digit text elements on a place-value grid (`column` helper), so digits sit exactly in their columns and arrive one click at a time. No grid method and no starter in this lesson, at Harry's direction. Every answer is asserted by two routes in the script and `assertFreshNumbers` passes.
- `npm run deck -- verify column-multiplication` passes (no spills, overlaps or off-slide text at rest, with working open and with answers shown). Pushed to the shared copy; not yet published.

Agent: Claude Code
Notes: Claude Code — column multiplication deck (not yet in the planner Build Log)
