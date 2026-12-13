# Column multiplication (lesson 2 of the multiplication sequence)

**Status: rebuilt 2026-12-08 around the multiplicand times each part of the multiplier, 11 slides (the flow table below is an earlier draft); deck id `column-multiplication`.** **Current flow (Harry's reviews, same day):** partition 23 × 34 = 20 × 34 + 3 × 34 = 20 × 30 + 20 × 4 + 3 × 30 + 3 × 4 (never (20 + 3) × (30 + 4)); two slides on why two digits multiplied go straight in the right column (20 × 4, 20 × 30) and a digits-then-zeros table; every piece as a row of the column one click at a time; collapse by regrouping (92 and 690); the compact column; carrying 64 × 7 in two slides of single clicks (420 + the carried 20 = 440). No starter, no grid, no new slide piece. The flow and number tables below are earlier drafts, kept for the fresh-number checks; the script is the truth.

**Class / year:** Year 7, top set, no calculators · **Length:** one hour, practice kept light.

**Objective:** pupils can set out and complete short (one digit by two or three digits) and long (two digit by two digit) multiplication in columns, and say where each part of the column method sits in the partition they already know.

**Aim:** column multiplication is the same partitioning laid out compactly. Each column slide is built from the partition on the slide before it: every digit-by-digit multiplication in the column is one of the multiplications in the partition, and every line of the column is one part of the partition added up. **No grid method in this lesson (Harry, 2026-12-08).** Lesson 1's grid is not revisited.

**Harry's lesson-1 preferences, applied again:** no "lots of" wording; slide headers name the method ("Column method: 23 × 14"); maths only on worked slides, Harry talks through; brackets, spacing and blue / purple for the two key parts; whiteboards before the book work; light practice with some independent work; grids kept small, answers shown as on the other grid slides; no scaffold where a question asks for a method; `assertFreshNumbers` enforced (worked numbers are never asked).

## Decisions for Harry (not assumed)

1. **A new slide piece for column sums?** Recommendation: **no new piece.** The slide's `maths` element can hold a KaTeX `array` (place-value headers, aligned digits, a carry row, the place-holder zero, a rule), and one small helper in the build script reveals it a line per click: each click's element is the same array with every other line hidden (`\phantom`), so the lines cannot drift out of alignment. I have rendered a column sum in KaTeX and it works. If the first look card shows it is clumsy, I stop and build a `columnSum` piece first. With the grid gone, **no change to `areaModel` is needed**, so there is no code merge before the deck.
2. **Starter numbers and wording.** 23 × 14 as you suggested, now as a **partition only** (23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = 322, or by place value), since the grid is out. The product was never asked in lesson 1, but each number was seen there (23 × 18, 14 × 253), and `assertFreshNumbers` only checks within one deck, so this is a judgement. Recommendation: keep 23 × 14. A fully fresh pair is 29 × 17 = 493.

## Flow → slides (14) — revised 2026-12-08 after Harry's steer

**Spine (Harry, 2026-12-08):** the worked example is **45 × 32** (no 1s). Think of the multiplier as a two-part partition: 45 × 32 = 45 × 30 + 45 × 2. Then 45 × 2 is 2 × 5 and 2 × 40: 2 × 5 = 10, so write the 0 and carry the 1; 2 × 40 = 80, so there is a 0 in the ones column that we do not need to think about, and the 8 goes in the tens column (with the carried 1: 9). 45 × 30 is 45 × 3 with the place-holder 0, and the two lines are added to give 1440.

**The idea to be super explicit about (Harry):** a digit times a **tens** number is always a tens number or more (2 × 40 = 80, 3 × 40 = 120), so its ones column is always 0 and we never work it out: the first digit goes in the tens column or higher. A digit times a **hundreds** number is always hundreds or more (2 × 300 = 600). This is what the place-holder 0 and the "where does the digit go" rule both rest on, so it gets its own slide before any carrying, and is repeated on the worked slides.

| # | Slide | What happens | Click order |
|---|---|---|---|
| 1-2 | Title, objective | "Column method"; the same partitioning, laid out in columns; say where each product's digits go | |
| 3 | Starter: 23 × 14 | Whiteboards: partition 23 × 14 (retrieval of lesson 1, no scaffold); 322 | answer on a click |
| 4 | Partitioning: 64 × 7 | Lesson 1's chain: 7 × 64 = 7 × (60 + 4) = (7 × 60) + (7 × 4) = 420 + 28 = 448; blue for the 60 part, purple for the 4 part. Maths only | one line per click |
| 5 | Column method: 64 × 7 (headers **T O**) | **Laying the partition out.** Same blue and purple pieces: 7 × 4 = 28 goes in the column first (write 8, carry the 2 tens), then 7 × 60 = 420 (tens × ones: tens or more, so the 4 goes in the hundreds, the ones digit is 0); 448. The matching part of the partition is lit with each step | each step on a click |
| 6 | Place value of a product | Maths only, small table: ones × ones (2 × 5 = 10), ones × tens (2 × 40 = 80, 3 × 40 = 120: always tens or more, ones digit 0), ones × hundreds (2 × 300 = 600, 4 × 300 = 1200: always hundreds or more). The rule on the last click | row per click, then the rule |
| 7 | Column method: 241 × 3 (headers **H T O**) | Same set-out with a hundreds column: 3 × 1, 3 × 40 = 120, 3 × 200 = 600, each landing where its place value says; its partition (3 × 200) + (3 × 40) + (3 × 1) beside it | digit by digit |
| 8 | Partitioning: 45 × 32 | Lesson 1's chain: 45 × 32 = (45 × 30) + (45 × 2); 45 × 30 = (40 × 30) + (5 × 30); 45 × 2 = (40 × 2) + (5 × 2); then all four pieces together = 1200 + 150 + 80 + 10 = 1440. Blue for the 30 part, purple for the 2 part. Maths only | one line per click |
| 9 | Column method: the 2 part, 45 × 2 (headers **T O**) | **Laying out the purple part.** (5 × 2) + (40 × 2) = 10 + 80 = 90, as a column: 2 × 5 = 10, write 0, carry 1; 2 × 40 = 80, the ones is already 0, so the 8 goes in the tens column, plus the carried 1 = 9 | one step per click, the partition piece lit with it |
| 10 | Column method: the 30 part, 45 × 30 (headers **Th H T O**, fainter) | **Laying out the blue part.** The place-holder 0 holds the ones column (45 × 30 = 45 × 3 × 10); 3 × 5 = 15 (write 5, carry 1), 3 × 40 = 120 (the 2 in the tens column, the 1 in the hundreds): 135, then × 10 = 1350 | one step per click |
| 11 | Column method: 45 × 32 (headers faded off) | The finished column sum: 90 (purple) + 1350 (blue, with its 0) = 1440, beside the four-piece partition so every number in the column can be found in it | line, zero, line, total |
| 12 | Whiteboards | Four questions in the column method, no headers, no scaffold | |
| 13 | Book work | Six questions, 3 × 2, no scaffold | answers on demand |
| 14 | Summary | The same partitioning written two ways; tens × digit is tens or more; the zero is "× 10"; carrying is partitioning | |

**The build-up (Harry):** partitioning is repeated almost as in lesson 1 *before* each column sum (slides 4 then 5, slide 8 then 9 to 11), so the column method arrives as "a new way of displaying the same idea" and never as a new rule. Each column slide lights the piece of the partition it comes from.

**Place-value headers, then fading (Harry):** the column sum starts with place-value column headers (T O, then H T O, then Th H T O in a lighter grey), the headers fade across slides 4 to 10, and they are gone by the finished sum (slide 11) and the whiteboards. They are the first row of the same KaTeX array, so they cost nothing in alignment (this is also why decision 1 needs no new piece).

Slides 4 to 11 are worked (slide 6 is the place-value rule): maths only, Harry talks through (with a "carry" hint in the column only where a carry happens). Units line first in the column; the partition on slide 4 is written tens part first, as Harry wrote it. If the hour runs long, slide 7 (241 × 3) can go.

## Fresh-number table

Worked numbers (never asked in this deck): 23, 14, 45, 32, 241, 3, 64, 7, 2, 30, 40, 60, 4, 5.

| Where | Question | Column lines | Answer | Second route | Trap the working shows |
|---|---|---|---|---|---|
| Whiteboard 1 | 6 × 47 | 7 × 6 = 42 (write 2, carry 4), 4 × 6 = 24 + 4 = 28 | 282 | 6 × 40 + 6 × 7 = 240 + 42 | forgetting the carry (272) |
| Whiteboard 2 | 8 × 365 | 40, 6 × 8 = 48 + 4 = 52, 3 × 8 = 24 + 5 = 29 | 2920 | 2400 + 480 + 40 | two carries in a row |
| Whiteboard 3 | 41 × 62 | 41 × 2 = 82, 41 × 60 = 2460 | 2542 | 2400 + 40 + 60 + 2 = 2542 (by partition: 40 × 60 + 40 × 2 + 1 × 60 + 1 × 2) | the zero left out (82 + 246 = 328) |
| Whiteboard 4 | 52 × 46 | 52 × 6 = 312, 52 × 40 = 2080 | 2392 | 2000 + 300 + 80 + 12 (by partition) | carry added to the wrong digit |
| Book 1 | 83 × 6 | 18 carry 1, 48 + 1 = 49 | 498 | 480 + 18 | |
| Book 2 | 275 × 4 | 20 c2, 28 + 2 = 30 c3, 8 + 3 = 11 | 1100 | 800 + 280 + 20 | carries across a zero |
| Book 3 | 68 × 15 | 68 × 5 = 340, 68 × 10 = 680 | 1020 | 60 × 10 + 60 × 5 + 8 × 10 + 8 × 5 = 600 + 300 + 80 + 40 | |
| Book 4 | 74 × 38 | 74 × 8 = 592, 74 × 30 = 2220 | 2812 | 70 × 38 + 4 × 38 = 2660 + 152 | |
| Book 5 | 96 × 57 | 96 × 7 = 672, 96 × 50 = 4800 | 5472 | 100 × 57 − 4 × 57 = 5700 − 228 | |
| Book 6 (stretch) | 436 × 28 | 436 × 8 = 3488, 436 × 20 = 8720 | 12208 | 436 × 30 − 436 × 2 = 13080 − 872 | a 3 × 2 column sum |

Worked-slide answers, each checked by two routes in the script (`must`): 23 × 14 = 322 (230 + 92; 200 + 80 + 30 + 12), 45 × 32 = 1440 (90 + 1350; 1200 + 150 + 80 + 10), 45 × 2 = 90, 45 × 3 = 135, 241 × 3 = 723, 64 × 7 = 448 (28 + 420).

## Process

1. Harry says yes (and answers the two decisions above).
2. If decision 1 needs a `columnSum` piece: build it first as its own small chunk (test, docs: `docs/reference/decks.md`, `docs/design/SLIDE_FEATURES.md`), merge, then start the deck from the new `main`. Otherwise no code merge is needed.
3. `npm run deck -- looks specs/decks/column-multiplication.build.ts`, read the look card, fix anything cramped.
4. `npm run deck -- pull column-multiplication` if it exists (it should not), `build --replace`, then `verify`, `review` and read every sheet.
5. Patch-notes file, `docs/playbooks/decks.md`, `npm run facts`.
