# Column multiplication (lesson 2 of the multiplication sequence)

**Status: plan revised for Harry's two-part partition spine, waiting for Harry's yes (2026-12-08). Nothing built.** Follows lesson 1, "Multiplying by partitioning" (`specs/decks/multiplying-by-partitioning.md`, deck id `multiplying-by-partitioning`, merged). Script to write: `specs/decks/column-multiplication.build.ts`, deck id `column-multiplication`, slide prefix `cm`.

**Class / year:** Year 7, top set, no calculators · **Length:** one hour, practice kept light.

**Objective:** pupils can set out and complete short (one digit by two or three digits) and long (two digit by two digit) multiplication in columns, and say where each part of the column method sits in the grid they already know.

**Aim:** column multiplication is the same partitioning written compactly. The lesson keeps showing the link: every digit-by-digit step is a **box** of the grid, and every line of the column method is the **sum of one column of the grid** (see decision 3: the lesson-1 grid has the first number down the side, so the lines are its columns, not its rows).

**Harry's lesson-1 preferences, applied again:** no "lots of" wording; slide headers name the method ("Column method: 23 × 14"); maths only on worked slides, Harry talks through; brackets, spacing and blue / purple for the two key parts; whiteboards before the book work; light practice with some independent work; grids kept small, answers shown as on the other grid slides; no scaffold where a question asks for a method; `assertFreshNumbers` enforced (worked numbers are never asked).

## Decisions for Harry (not assumed)

1. **A new slide piece for column sums?** Recommendation: **no new piece.** The slide's `maths` element can hold a KaTeX `array` (aligned digits, a carry row, the place-holder zero, a rule), and one small helper in the build script reveals it a line per click: each click's element is the same array with every other line hidden (`\phantom`), so the lines cannot drift out of alignment. I have rendered a column sum in KaTeX and it works. If the first look card shows it is clumsy, I stop and build a `columnSum` piece as its own small merge first.
2. **A small addition to the area model for the link slide.** The grid on the link slide needs one line of boxes **highlighted** (blue, then purple) so each column line can point at its boxes. `areaModel` has no highlight today. Recommendation: add an optional `highlight` (a row or column, a colour, a click) to `areaModel`, with a test and docs, as its own small merge **before** the deck content (the grid is reused by later lessons). The alternative is to draw the link slide's grid from shapes, which loses the staged values and the shared look.
3. **Rows or columns?** Lesson 1 puts the first number down the side, so 23 × 14 has 23 split down the side and 14 across the top. The column method multiplies 23 by 4 and then by 10, so its two lines are the grid's **columns** (the 4 column and the 10 column), not its rows. Recommendation: keep the lesson-1 grid and say "column of the grid" (it is the same fact; turning the grid would break lesson 1's convention). Say if you would rather have rows, which means writing the sum 14 × 23 with 14 down the side.
4. **Starter numbers.** 23 × 14 as you suggested. The product was never asked in lesson 1, but each number was seen there (23 × 18, 14 × 253), and `assertFreshNumbers` only checks within one deck, so this is a judgement. Recommendation: keep 23 × 14. If you would rather no number repeats, 29 × 17 = 493 is fully fresh (29 × 7 = 203, 29 × 10 = 290).

## Flow → slides (13) — revised 2026-12-08 after Harry's steer

**Spine (Harry):** think of the multiplier as a **two-part partition**. 36 × 21 = 36 × 20 + 36 × 1. 36 × 20 is 36 × 2, then × 10 (the place-holder zero). That builds the column method, and the two lines are added.

| # | Slide | What happens | Click order |
|---|---|---|---|
| 1-2 | Title, objective | "Column method"; set out short and long multiplication, explain the zero, carry | |
| 3 | Starter: 23 × 14 | Whiteboards: partition and grid (retrieval, no scaffold); 322 | answer on a click |
| 4 | Partitioning: 36 × 21 | Maths only: 36 × 21 = (36 × 20) + (36 × 1), blue for the 20 part, purple for the 1 part | one line per click |
| 5 | Multiplying by the tens: 36 × 20 | 36 × 20 = 36 × 2 × 10 = 72 × 10 = 720: the 0 holds the units place. 36 × 1 = 36 | one line per click |
| 6 | Column method: 36 × 21 | Built from slide 5: 36 × 1 = 36 (purple), then the 0 placed and 36 × 2 = 72 beside it, 720 (blue), added = 756. Grid beside it: the two columns (20 and 1) highlighted to match the lines | line, zero, line, total |
| 7 | Link back: 23 × 14 | The starter's grid beside its column sum: each box is a digit step, each line a grid column | columns and lines together |
| 8 | Short multiplication: 241 × 3 | One digit multiplier: a single line, each digit step a box (600, 120, 3) | digit by digit |
| 9 | Carrying is partitioning: 64 × 7 | 7 × 4 = 28 = 20 + 8: write 8, carry the 2 tens; 42 tens + 2 tens = 44 tens; beside it 7 × 60 + 7 × 4 = 420 + 28 = 448 | carry on a click |
| 10 | Column method with carrying: 34 × 26 | Line 34 × 6 = 204 (carry 2), line 34 × 20 = 680 (zero, carry), total 884; grid boxes 600, 180, 80, 24 | lines, total |
| 11 | Whiteboards | Four questions in columns | |
| 12 | Book work | Six questions, 3 × 2, no scaffold | answers on demand |
| 13 | Summary | Two-part partition, the zero is "× 10", carrying is partitioning, boxes and columns | |

Slides 4 to 10 are worked: maths only, Harry talks through. Units line first in the column (the usual order); the partition on slide 4 is written tens part first, as Harry wrote it.

## Fresh-number table

Worked numbers (never asked in this deck): 23, 14, 36, 21, 241, 3, 64, 7, 34, 26.

| Where | Question | Column lines | Answer | Second route | Trap the working shows |
|---|---|---|---|---|---|
| Whiteboard 1 | 6 × 47 | 7 × 6 = 42 (write 2, carry 4), 4 × 6 = 24 + 4 = 28 | 282 | 6 × 40 + 6 × 7 = 240 + 42 | forgetting the carry (272) |
| Whiteboard 2 | 8 × 365 | 40, 6 × 8 = 48 + 4 = 52, 3 × 8 = 24 + 5 = 29 | 2920 | 2400 + 480 + 40 | two carries in a row |
| Whiteboard 3 | 41 × 32 | 41 × 2 = 82, 41 × 30 = 1230 | 1312 | 40 × 30 + 40 × 2 + 1 × 30 + 1 × 2 = 1200 + 80 + 30 + 2 | the zero left out (82 + 123 = 205) |
| Whiteboard 4 | 52 × 46 | 52 × 6 = 312, 52 × 40 = 2080 | 2392 | 2000 + 300 + 80 + 12 (grid) | carry added to the wrong digit |
| Book 1 | 83 × 6 | 18 carry 1, 48 + 1 = 49 | 498 | 480 + 18 | |
| Book 2 | 275 × 4 | 20 c2, 28 + 2 = 30 c3, 8 + 3 = 11 | 1100 | 800 + 280 + 20 | carries across a zero |
| Book 3 | 62 × 15 | 62 × 5 = 310, 62 × 10 = 620 | 930 | 60 × 10 + 60 × 5 + 2 × 10 + 2 × 5 = 600 + 300 + 20 + 10 | |
| Book 4 | 74 × 38 | 74 × 8 = 592, 74 × 30 = 2220 | 2812 | 70 × 38 + 4 × 38 = 2660 + 152 | |
| Book 5 | 96 × 57 | 96 × 7 = 672, 96 × 50 = 4800 | 5472 | 100 × 57 − 4 × 57 = 5700 − 228 | |
| Book 6 (stretch) | 436 × 28 | 436 × 8 = 3488, 436 × 20 = 8720 | 12208 | 436 × 30 − 436 × 2 = 13080 − 872 | a 3 × 2 column sum |

Worked-slide answers, each checked by two routes in the script (`must`): 23 × 14 = 322 (92 + 230; 200 + 80 + 30 + 12), 36 × 21 = 756 (720 + 36; 600 + 120 + 30 + 6), 241 × 3 = 723, 64 × 7 = 448 (28 + 420), 34 × 26 = 884 (204 + 680; 600 + 180 + 80 + 24).

## Process

1. Harry says yes (and answers the four decisions above).
2. If decisions 1 or 2 need code: build it first as its own small chunk (test, docs: `docs/reference/decks.md`, `docs/design/SLIDE_FEATURES.md`), merge, then start the deck from the new `main`.
3. `npm run deck -- looks specs/decks/column-multiplication.build.ts`, read the look card, fix anything cramped.
4. `npm run deck -- pull column-multiplication` if it exists (it should not), `build --replace`, then `verify`, `review` and read every sheet.
5. Patch-notes file, `docs/playbooks/decks.md`, `npm run facts`.
