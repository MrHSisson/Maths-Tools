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

**Spine (Harry, 2026-12-08):** the worked example is **45 × 32** (no 1s). Think of the multiplier as a two-part partition: 45 × 32 = 45 × 30 + 45 × 2. Then 45 × 2 is 2 × 5 and 2 × 40: 2 × 5 = 10, so write the 0 and carry the 1; 2 × 40 = 80, so there is a 0 in the ones column that we do not need to think about, and the 8 goes in the tens column (with the carried 1: 9). 45 × 30 is 45 × 3 with the place-holder 0, and the two lines are added to give 1440.

**The idea to be super explicit about (Harry):** a digit times a **tens** number is always a tens number or more (2 × 40 = 80, 3 × 40 = 120), so its ones column is always 0 and we never work it out: the first digit goes in the tens column or higher. A digit times a **hundreds** number is always hundreds or more (2 × 300 = 600). This is what the place-holder 0 and the "where does the digit go" rule both rest on, so it gets its own slide before any carrying, and is repeated on the worked slides.

| # | Slide | What happens | Click order |
|---|---|---|---|
| 1-2 | Title, objective | "Column method"; set out short and long multiplication, say where each product's digits go, explain the zero and carrying | |
| 3 | Starter: 23 × 14 | Whiteboards: partition and grid (retrieval, no scaffold); 322 | answer on a click |
| 4 | Short multiplication: 64 × 7 (headers **T O**) | The first column sum, one line. 7 × 4 = 28: ones × ones, but 28 is 2 tens and 8 ones, so write 8 and carry the 2 tens. 7 × 60 = 420: a digit times tens is tens or more, so the ones digit is 0 and the 4 goes in the hundreds. Beside it the partition 7 × 60 + 7 × 4 = 420 + 28 = 448 | each step on a click |
| 5 | Place value of a product | Maths only, small table: ones × ones (2 × 5 = 10), ones × tens (2 × 40 = 80, 3 × 40 = 120: always tens or more, ones digit 0), ones × hundreds (2 × 300 = 600, 4 × 300 = 1200: always hundreds or more). The rule on the last click | row per click, then the rule |
| 6 | Short multiplication: 241 × 3 (headers **H T O**) | Same set-out with a hundreds column: 3 × 1 = 3, 3 × 40 = 120, 3 × 200 = 600, each landing where its place value says; the grid row beside it (600, 120, 3) | digit by digit |
| 7 | Partitioning: 45 × 32 | Maths only: 45 × 32 = (45 × 30) + (45 × 2), blue for the 30 part, purple for the 2 part | one line per click |
| 8 | The 2 part: 45 × 2 (headers **T O**) | (2 × 5) + (2 × 40) = 10 + 80 = 90. In the column: 2 × 5 = 10, write 0, carry 1; 2 × 40 = 80, the ones is already 0, so the 8 goes in the tens column, plus the carried 1 = 9 | one step per click |
| 9 | The 30 part: 45 × 30 (headers **Th H T O**, fainter) | 45 × 30 = 45 × 3 × 10: the place-holder 0 holds the ones column; 3 × 5 = 15 (write 5, carry 1), 3 × 40 = 120 (the 2 in the tens column, the 1 in the hundreds) → 135, then × 10 = 1350 | one step per click |
| 10 | Column method: 45 × 32 (headers faded off) | The finished column sum: 90 (purple), 1350 (blue, with its 0), added = 1440; the grid beside it with its two columns (30 and 2) highlighted to match the lines | line, zero, line, total |
| 11 | Link back: 23 × 14 (no headers) | The starter's grid beside its column sum: each digit step is a box, each line a grid column | together |
| 12 | Whiteboards | Four questions in columns, no headers, no scaffold | |
| 13 | Book work | Six questions, 3 × 2, no scaffold | answers on demand |
| 14 | Summary | The partition, the place-value rule (tens × digit is tens or more), the zero is "× 10", carrying is partitioning, boxes and columns | |

**Place-value headers, then fading (Harry):** the column sum starts with place-value column headers (T O, then H T O, then Th H T O in a lighter grey), the headers fade across slides 4 to 10, and they are gone by the link slide and the whiteboards. They are the first row of the same KaTeX array, so they cost nothing in alignment (this is also why decision 1 needs no new piece).

Slides 4 to 11 are worked (slide 5 is the place-value rule): maths only, Harry talks through (with a "carry" hint in the column only where a carry happens). Units line first in the column; the partition on slide 4 is written tens part first, as Harry wrote it. If the hour runs long, slide 11 can go.

## Fresh-number table

Worked numbers (never asked in this deck): 23, 14, 45, 32, 241, 3, 64, 7, 2, 30, 40.

| Where | Question | Column lines | Answer | Second route | Trap the working shows |
|---|---|---|---|---|---|
| Whiteboard 1 | 6 × 47 | 7 × 6 = 42 (write 2, carry 4), 4 × 6 = 24 + 4 = 28 | 282 | 6 × 40 + 6 × 7 = 240 + 42 | forgetting the carry (272) |
| Whiteboard 2 | 8 × 365 | 40, 6 × 8 = 48 + 4 = 52, 3 × 8 = 24 + 5 = 29 | 2920 | 2400 + 480 + 40 | two carries in a row |
| Whiteboard 3 | 41 × 62 | 41 × 2 = 82, 41 × 60 = 2460 | 2542 | 2400 + 40 + 60 + 2 = 2542 (grid: 40 × 60 + 40 × 2 + 1 × 60 + 1 × 2) | the zero left out (82 + 246 = 328) |
| Whiteboard 4 | 52 × 46 | 52 × 6 = 312, 52 × 40 = 2080 | 2392 | 2000 + 300 + 80 + 12 (grid) | carry added to the wrong digit |
| Book 1 | 83 × 6 | 18 carry 1, 48 + 1 = 49 | 498 | 480 + 18 | |
| Book 2 | 275 × 4 | 20 c2, 28 + 2 = 30 c3, 8 + 3 = 11 | 1100 | 800 + 280 + 20 | carries across a zero |
| Book 3 | 68 × 15 | 68 × 5 = 340, 68 × 10 = 680 | 1020 | 60 × 10 + 60 × 5 + 8 × 10 + 8 × 5 = 600 + 300 + 80 + 40 | |
| Book 4 | 74 × 38 | 74 × 8 = 592, 74 × 30 = 2220 | 2812 | 70 × 38 + 4 × 38 = 2660 + 152 | |
| Book 5 | 96 × 57 | 96 × 7 = 672, 96 × 50 = 4800 | 5472 | 100 × 57 − 4 × 57 = 5700 − 228 | |
| Book 6 (stretch) | 436 × 28 | 436 × 8 = 3488, 436 × 20 = 8720 | 12208 | 436 × 30 − 436 × 2 = 13080 − 872 | a 3 × 2 column sum |

Worked-slide answers, each checked by two routes in the script (`must`): 23 × 14 = 322 (92 + 230; 200 + 80 + 30 + 12), 45 × 32 = 1440 (90 + 1350; 1200 + 150 + 80 + 10), 45 × 2 = 90, 45 × 3 = 135, 241 × 3 = 723, 64 × 7 = 448 (28 + 420).

## Process

1. Harry says yes (and answers the four decisions above).
2. If decisions 1 or 2 need code: build it first as its own small chunk (test, docs: `docs/reference/decks.md`, `docs/design/SLIDE_FEATURES.md`), merge, then start the deck from the new `main`.
3. `npm run deck -- looks specs/decks/column-multiplication.build.ts`, read the look card, fix anything cramped.
4. `npm run deck -- pull column-multiplication` if it exists (it should not), `build --replace`, then `verify`, `review` and read every sheet.
5. Patch-notes file, `docs/playbooks/decks.md`, `npm run facts`.
