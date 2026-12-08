Strand: Maths

## 2026-12-08 — Column multiplication deck (lesson 2 of the multiplication sequence)

- New deck `column-multiplication` (14 slides, Year 7 top set, no calculators), built from `specs/decks/column-multiplication.build.ts` (plan: `specs/decks/column-multiplication.md`). It follows "Multiplying by partitioning" and shows the column method as the same partitioning written another way: each worked column sum comes straight after a lesson-1 style partition of the same numbers, in the same blue and purple.
- Order (third version, after Harry's second review): partitioning 23 × 34 as (20 × 34) + (3 × 34), then each product split, then the four pieces; two "Digits first" slides (20 × 4 and 20 × 30) showing why two digits multiplied can go straight in the right column (20 = 2 × 10, so the digit product is shifted one column per ten), and a table of the four pieces (digits, zeros, column); 23 × 34 in the column one click at a time (the digit product lands in its column, then the zeros fill in), collapsed by regrouping (12 + 80 = 92 = 23 × 4 and 90 + 600 = 690 = 23 × 30), then the compact column with carry and place-holder 0 step by step; then 64 × 7 carrying in two slides of single clicks (4 × 7 = 28 = 20 + 8, write the 8, carry the 20; then 60 × 7 = 420, 420 + 20 = 440 shown as a small addition, 44 tens); whiteboards, book work, summary. The earlier digit-by-column place-value slide was dropped.
- No new slide piece. A column sum is built in the script from single-digit text elements on a place-value grid (`column` helper), so digits sit exactly in their columns and arrive one click at a time. No grid method and no starter in this lesson, at Harry's direction. Every answer is asserted by two routes in the script and `assertFreshNumbers` passes.
- `npm run deck -- verify column-multiplication` passes (no spills, overlaps or off-slide text at rest, with working open and with answers shown). Pushed to the shared copy; not yet published.

Agent: Claude Code
Notes: Claude Code — column multiplication deck (not yet in the planner Build Log)
