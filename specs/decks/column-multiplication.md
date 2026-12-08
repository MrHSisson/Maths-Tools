# Column multiplication (lesson 2 of the multiplication sequence)

**Status: plan drafted, waiting for Harry's yes (2026-12-08). Nothing built.** Follows lesson 1, "Multiplying by partitioning" (`specs/decks/multiplying-by-partitioning.md`, deck id `multiplying-by-partitioning`, merged). Script to write: `specs/decks/column-multiplication.build.ts`, deck id `column-multiplication`, slide prefix `cm`.

**Class / year:** Year 7, top set, no calculators · **Length:** one hour, practice kept light.

**Objective:** pupils can set out and complete short (one digit by two or three digits) and long (two digit by two digit) multiplication in columns, and say where each part of the column method sits in the grid they already know.

**Aim:** column multiplication is the same partitioning written compactly. The lesson keeps showing the link: every digit-by-digit step is a **box** of the grid, and every line of the column method is the **sum of one column of the grid** (see decision 3: the lesson-1 grid has the first number down the side, so the lines are its columns, not its rows).

**Harry's lesson-1 preferences, applied again:** no "lots of" wording; slide headers name the method ("Column method: 23 × 14"); maths only on worked slides, Harry talks through; brackets, spacing and blue / purple for the two key parts; whiteboards before the book work; light practice with some independent work; grids kept small, answers shown as on the other grid slides; no scaffold where a question asks for a method; `assertFreshNumbers` enforced (worked numbers are never asked).

## Decisions for Harry (not assumed)

1. **A new slide piece for column sums?** Recommendation: **no new piece.** The slide's `maths` element can hold a KaTeX `array` (aligned digits, a carry row, the place-holder zero, a rule), and one small helper in the build script reveals it a line per click: each click's element is the same array with every other line hidden (`\phantom`), so the lines cannot drift out of alignment. I have rendered a column sum in KaTeX and it works. If the first look card shows it is clumsy, I stop and build a `columnSum` piece as its own small merge first.
2. **A small addition to the area model for the link slide.** The grid on the link slide needs one line of boxes **highlighted** (blue, then purple) so each column line can point at its boxes. `areaModel` has no highlight today. Recommendation: add an optional `highlight` (a row or column, a colour, a click) to `areaModel`, with a test and docs, as its own small merge **before** the deck content (the grid is reused by later lessons). The alternative is to draw the link slide's grid from shapes, which loses the staged values and the shared look.
3. **Rows or columns?** Lesson 1 puts the first number down the side, so 23 × 14 has 23 split down the side and 14 across the top. The column method multiplies 23 by 4 and then by 10, so its two lines are the grid's **columns** (the 4 column and the 10 column), not its rows. Recommendation: keep the lesson-1 grid and say "column of the grid" (it is the same fact; turning the grid would break lesson 1's convention). Say if you would rather have rows, which means writing the sum 14 × 23 with 14 down the side.
4. **Starter numbers.** 23 × 14 as you suggested. The product was never asked in lesson 1, but each number was seen there (23 × 18, 14 × 253), and `assertFreshNumbers` only checks within one deck, so this is a judgement. Recommendation: keep 23 × 14. If you would rather no number repeats, 29 × 17 = 493 is fully fresh (29 × 7 = 203, 29 × 10 = 290).

## Flow → slides (14)

| # | Slide | What happens | Click order |
|---|---|---|---|
| 1 | Title | "Multiplication" / "Column method" | |
| 2 | Learning objective | Set out short and long multiplication in columns; match each part to the grid; explain the place-holder zero and carrying | |
| 3 | Starter: 23 × 14 | Whiteboards: partition and grid 23 × 14 (retrieval, no scaffold); answer 322 with the grid working | answer on a click |
| 4 | Link: grid and column, 23 × 14 | Grid (small) beside the same sum in columns. Blue column of the grid (the 4) next to line one, 23 × 4 = 92 in blue; purple column (the 10) next to line two, 230 in purple; the two lines added, 322 | boxes, line one, line two, total |
| 5 | Short multiplication: 241 × 3 | One row of the grid (3 down, 200, 40, 1 across) beside the column sum. Each digit times 3 is a box: 600, 120, 3 | digit by digit |
| 6 | Long multiplication: 22 × 13 | Two lines, 22 × 3 = 66 (blue) and 22 × 10 = 220 (purple), added = 286; no carrying yet; grid beside it | lines, total |
| 7 | The place-holder zero: 22 × 10 | Maths only. 22 × 10 is ten lots of 22, so every digit moves up one place and the units column is empty: the 0 holds the place. Shown as "multiplying by the tens": 22 × 13 = 22 × 3 + 22 × 10 | one statement per click |
| 8 | Short multiplication with carrying: 64 × 7 | 7 × 4 = 28 = 20 + 8: write 8, carry the 2 tens. 7 × 6 tens = 42 tens, plus 2 tens = 44 tens. Beside it, the partition 7 × 60 + 7 × 4 = 420 + 28 = 448 with the carried 20 in the same colour | carry as a click |
| 9 | Long multiplication with carrying: 34 × 26 | Line one 34 × 6 = 204 (blue, carry 2), line two 34 × 20 = 680 (purple, with the zero), total 884; grid beside it with its four boxes 600, 180, 80, 24 | lines, total |
| 10 | Whiteboards: short and long | Four questions in the column method, answers with the working | |
| 11 | Book work | Six questions, 3 × 2, no scaffold | answers on demand |
| 12 | Summary | Same partitioning, written compactly; boxes and columns; the zero; carrying is a partition; back to "does the grid or the column say more?" | |

(Slides 5 to 9 are the worked ones: maths only, Harry talks through. If the hour runs long, slide 6 can be skipped: slide 9 carries the long method.)

## Fresh-number table

Worked numbers (never asked in this deck): 23, 14, 241, 3, 22, 13, 64, 7, 34, 26.

| Where | Question | Column lines | Answer | Second route | Trap the working shows |
|---|---|---|---|---|---|
| Whiteboard 1 | 6 × 47 | 7 × 6 = 42 (write 2, carry 4), 4 × 6 = 24 + 4 = 28 | 282 | 6 × 40 + 6 × 7 = 240 + 42 | forgetting the carry (272) |
| Whiteboard 2 | 8 × 365 | 40, 6 × 8 = 48 + 4 = 52, 3 × 8 = 24 + 5 = 29 | 2920 | 2400 + 480 + 40 | two carries in a row |
| Whiteboard 3 | 41 × 32 | 41 × 2 = 82, 41 × 30 = 1230 | 1312 | 40 × 30 + 40 × 2 + 1 × 30 + 1 × 2 = 1200 + 80 + 30 + 2 | the zero left out (82 + 123 = 205) |
| Whiteboard 4 | 52 × 36 | 52 × 6 = 312, 52 × 30 = 1560 | 1872 | 1500 + 300 + 60 + 12 | carry added to the wrong digit |
| Book 1 | 83 × 6 | 18 carry 1, 48 + 1 = 49 | 498 | 480 + 18 | |
| Book 2 | 275 × 4 | 20 c2, 28 + 2 = 30 c3, 8 + 3 = 11 | 1100 | 800 + 280 + 20 | carries across a zero |
| Book 3 | 62 × 15 | 62 × 5 = 310, 62 × 10 = 620 | 930 | 60 × 10 + 60 × 5 + 2 × 10 + 2 × 5 = 600 + 300 + 20 + 10 | |
| Book 4 | 74 × 38 | 74 × 8 = 592, 74 × 30 = 2220 | 2812 | 70 × 38 + 4 × 38 = 2660 + 152 | |
| Book 5 | 96 × 57 | 96 × 7 = 672, 96 × 50 = 4800 | 5472 | 100 × 57 − 4 × 57 = 5700 − 228 | |
| Book 6 (stretch) | 436 × 28 | 436 × 8 = 3488, 436 × 20 = 8720 | 12208 | 436 × 30 − 436 × 2 = 13080 − 872 | a 3 × 2 column sum |

Worked-slide answers, each checked by two routes in the script (`must`): 23 × 14 = 322 (92 + 230; 200 + 80 + 30 + 12), 241 × 3 = 723, 22 × 13 = 286 (66 + 220; 200 + 60 + 20 + 6), 64 × 7 = 448 (28 + 420), 34 × 26 = 884 (204 + 680; 600 + 180 + 80 + 24).

## Process

1. Harry says yes (and answers the four decisions above).
2. If decisions 1 or 2 need code: build it first as its own small chunk (test, docs: `docs/reference/decks.md`, `docs/design/SLIDE_FEATURES.md`), merge, then start the deck from the new `main`.
3. `npm run deck -- looks specs/decks/column-multiplication.build.ts`, read the look card, fix anything cramped.
4. `npm run deck -- pull column-multiplication` if it exists (it should not), `build --replace`, then `verify`, `review` and read every sheet.
5. Patch-notes file, `docs/playbooks/decks.md`, `npm run facts`.
