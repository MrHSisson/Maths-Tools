# Multiplying by partitioning (lesson 1 of the multiplication sequence)

**Status: plan agreed in outline; the two slide pieces are built (2026-12-03), deck content not yet.** Harry's decisions: **top set Year 7**; build both the area model and the number line as real slide pieces; lesson 1 only, in this order: unbranded checkpoint, multiplication as repeated addition, partitioning, the breakdown into the grid method, then questions using the grid method. Items marked **?** are still open.

**Lesson:** Multiplication as lots of, partitioned, into the grid · **Class / year:** Year 7, top set · **Length:** one standard hour (timings below are adjustable) · **Tool it uses:** none yet (see "What already exists")

**Objective:** pupils can say what a × b means (a lots of b), split either number and regroup, and connect the four pieces to a 2 × 2 grid and to the area of a rectangle.

**Starting point:** repeated addition; place value (tens and ones). Usual errors: 3 × (30 + 1) = 90 + 1; treating 12 × 3 and 3 × 12 as the same story without asking why.

**Class profile / pitch:** top set, so upper band: bigger numbers are fine and the 2 × 3 grid (13 × 325) can sit in this lesson as the stretch. **?** calculator and how much writing.

**Next lessons (not in this deck):** 13 × 325 (2 × 3 grid) opens lesson 2 if this one runs long, then column method, lattice, comparison.

## Flow → slides

Convention fixed in the lesson: **a × b means a lots of b**, so 12 × 3 is 12 lots of 3 and 3 × 12 is 3 lots of 12.

| # | Min | What happens | Slide type | Click order |
|---|---|---|---|---|
| 1 | 10 | **Stories checkpoint.** Write a story for 12 × 3 and 3 × 12, share in pairs, show two or three contrasting ones. No resolution. | Title, learning objective, then one Blank (own wording, not a copy of the NCETM slide) | prompt, then the two calculations |
| 1b | | Fix "a × b = a lots of b". Number line sketch: 12 jumps of 3 against 3 jumps of 12. Leave "same story or not?" open. | Blank with line/shape/text elements, one jump per click | jumps appear in order |
| 2 | 15 | **Partitioning repeated addition.** 3 lots of 31 = 31 + 31 + 31, each 31 split 30 + 1, regroup to 3 lots of 30 + 3 lots of 1 = 93. | Split discussion (question, then key point) then Blank worked chain, one line per click | chain, one regroup per click |
| 2b | | Name it: 3 × (30 + 1) = 3 × 30 + 3 × 1. Erroneous version 3 × (30 + 1) = 90 + 1; "How many lots of 1 did we take?" | Split discussion (a claim to test) | claim, error, question, answer |
| 2c | | Fading practice: 4 lots of 52 (208), 5 lots of 43 (215), then their own. Full chain, partial chain, own. | Fixed question set, Whiteboard layout; help climbs (completed chain, partial, none) | |
| 3 | 10 | **Partitioning the number of lots.** 21 lots of 12: split the lot size (21 × 10 + 21 × 2), then the count (20 × 10 + 1 × 10, 20 × 2 + 1 × 2). Number line: 20 jumps then one more. | Blank worked chain with steps | four statements built by click, then all four written out in words |
| 4 | 15 | **Building the grid.** "How could we arrange these four pieces so we can see all of them at once?" Build the 2 × 2 (12 across as 10, 2; 21 down as 20, 1). Say what each box means in words before calculating. Boxes 200, 10, 40, 2 = 252. Link to area of a 21 by 12 rectangle. | Blank (or Board, Structure only) with the grid built by click | headings, box meanings in words, then values, then total |
| 4b | | Second example with every box non-trivial: 23 × 14 = 322 | Fixed question set, Whiteboard (grid given as Structure only) | |
| 5 | 5 | **Close.** Return to the stories: a story for 3 × 31 where the 31 splits naturally (3 boxes of 30 pencils and 1 rubber), or exit ticket "Where is '1 lot of 10' in your grid?" | Exit ticket | |

Book work: one take-home piece only (house rule), 3 × 4 book work **or** a pinned worksheet, not both. **?** Which, and does this hour have time for any? Suggest none inside the hour and one set for homework.

## What already exists, against what this needs

| Need | On the site today | Plan |
|---|---|---|
| Grid / area model as a slide piece | **Built 2026-12-03** (`areaModel`, `S.areaModel`). It was listed as not built (`docs/playbooks/core-representations.md`, `decks.md`). A Board (table, Structure only) can draw the 2 × 2 but has no per-box click order. | Done: Filled in / Structure only / Blank, a click each for the top, the side, box meanings, values and total. Merge the code before pushing the deck. |
| Number line with jumps | **Built 2026-12-03** (`numberLine`, `S.numberLine`): jumps one per click, two colours for "20 jumps then one more". | Done. |
| Worked chain by click | Yes: any element can carry `step`. | Use Blank slides with text/maths lines. |
| Fixed questions with matching working | `Q.open` (last resort): no multiplication tool carries partitioned working. `MultiplicationGenerator` exists in `src/tools/Generators` but is not a partition or grid method. | Run `npm run deck -- preflight` on it. The safe route is `Q.open` with authored working, recomputed per the routine. A generator for partition and grid is a later tool, not a blocker. |
| Depth cards | None for this skill. | Skip, as the checklist allows, unless Harry wants a bank. |
| Fresh-numbers rule | Enforced by `assertFreshNumbers`. | Numbers used in modelling (3 × 31, 21 × 12, 12 × 3) cannot be asked later. Hence 4 × 52, 5 × 43 and 23 × 14 for practice. 13 × 325 is held back for lesson 2. |

## Recomputed answers (done by hand and by a second route)

| Item | Working | Answer |
|---|---|---|
| 12 × 3, 3 × 12 | 36 either way | 36 (different stories: 12 lots of 3, 3 lots of 12) |
| 3 × 31 | 3 × 30 + 3 × 1 = 90 + 3 | 93 |
| wrong: 3 × (30 + 1) as 90 + 1 | 1 lot of 1 instead of 3 | 91, differs from 93 |
| 4 × 52 | 4 × 50 + 4 × 2 = 200 + 8 | 208 |
| 5 × 43 | 5 × 40 + 5 × 3 = 200 + 15 | 215 |
| 21 × 12 | 20 × 10 + 20 × 2 + 1 × 10 + 1 × 2 = 200 + 40 + 10 + 2 | 252 |
| 23 × 14 | 20 × 10 + 20 × 4 + 3 × 10 + 3 × 4 = 200 + 80 + 30 + 12 | 322 |
| 13 × 325 (lesson 2) | 10 × 300 + 10 × 20 + 10 × 5 + 3 × 300 + 3 × 20 + 3 × 5 = 3000 + 200 + 50 + 900 + 60 + 15 | 4225 |

## Question plan (the checkpoint before any more are written)

| Rung | Question | Trap | Wrong-method result |
|---|---|---|---|
| 1 | 4 lots of 52 as a full chain given | multiply the tens only | 4 × 50 = 200 (forgets the 2s) |
| 2 | 5 lots of 43, chain partly given | 5 × (40 + 3) = 200 + 3 | 203 vs 215 |
| 3 | own: 6 lots of 38 (228) | 6 × (30 + 8) = 180 + 8 | 188 vs 228 |
| 4 | 23 × 14 grid, Structure only (322) | the 3 × 10 box written as 3, not 30 | 200 + 80 + 3 + 12 = 295 vs 322 |

Only two practice sets are drafted. **?** whether Harry wants more rungs (I would add one with a zero in the ones, 5 × 306, in lesson 2).

## Open questions for Harry

1. **Pictures:** build the area model and number line as real slide pieces first (small merge, reused across the sequence), or use Blank-slide shapes this time?
2. **Class and band:** which class, so the numbers and amount of writing are sized correctly.
3. **Timings:** the hour is full. Is "stop after 21 × 12 and hold 23 × 14 for lesson 2" the planned fallback, or should the deck include 23 × 14?
4. **NCETM slide:** the image is NCETM-branded. The deck should use our own wording and no logo. Is that right?
5. **Take-home:** book work, a worksheet or neither?
6. **One deck or one per lesson?** House rule is one deck per topic, about two lessons. Lesson 1 plus lesson 2 (13 × 325, column method) could be one deck with a section divider at the pick-up point.

## Next steps once these are answered

1. Fix the plan above.
2. Write the first slide of each kind in a build script and run `npm run deck -- looks <script>`; Harry says yes or what to change on those pictures.
3. Build with `npm run deck -- build`, then `verify` and `review`, and look at every sheet.

## Revision 2 (2026-12-03): the deck as scripted, after Harry's answers

No calculators; practice kept light (one short whiteboard set, one guided grid, one independent task); transitions between steps are short. Script: `specs/decks/multiplying-by-partitioning.build.ts` (16 slides). Not built to the shared copy yet: it waits for Harry's yes on the look card and for the slide-piece code to be on `main`.

| # | Slide | Notes |
|---|---|---|
| 1-2 | Title, learning objective | |
| 3 | Stories checkpoint | Own wording, no logo; calculations on a click |
| 4 | What does a × b mean? | a lots of b, then the two examples on clicks |
| 5-6 | Number lines: 12 lots of 3, 3 lots of 12 | One jump per click; both reach 36 |
| 7 | 3 lots of 31 chain | Split, regroup, 90 + 3 = 93 |
| 8 | Discuss: 3 × (30 + 1) = 90 + 1 | Erroneous version |
| 9 | Whiteboards: 4 lots of 52 (line part written), 5 lots of 43, 6 lots of 38 | 208, 215, 228 |
| 10 | Number line: 12 lots is 10 lots and 2 more | 12 jumps of 21, one per click, the last two in a second colour (changed from 21 lots of 12, which needed 21 jumps) |
| 11 | 12 lots of 21 chain | Split each lot (20 + 1), then the lots (10 + 2); four lots-of statements in words |
| 12 | Four pieces: 10 lots of 20, 10 lots of 1, 2 lots of 20, 2 lots of 1 | Prompt on a click |
| 13 | Area model, 12 lots of 21 (side 10, 2; top 20, 1; boxes 200, 10, 40, 2 = 252) | Six clicks: top, side, meanings, values, total, area |
| 14 | Area model, 23 lots of 14, Structure only | 322; the class fills it in on whiteboards |
| 15 | Independent grid work (book work, 3 × 2) | Answers on demand |
| 16 | Summary | Ends by returning to "same story?" |

**Independent task (recomputed by two routes):**

| # | Question | Grid (down × across) | Answer | Trap |
|---|---|---|---|---|
| 1 | 7 × 26 | 7 × (20, 6) | 182 | 7 × 20 + 6 |
| 2 | 24 × 15 | (20, 4) × (10, 5) | 360 | a box left out |
| 3 | 32 × 27 | (30, 2) × (20, 7) | 864 | 30 × 20 written as 60 |
| 4 | 45 × 36 | (40, 5) × (30, 6) | 1620 | carrying when adding the boxes |
| 5 | 18 × 53 | (10, 8) × (50, 3) | 954 | 8 × 50 = 40 |
| 6 | 214 × 16 | (200, 10, 4) × (10, 6) | 3424 | stretch: a 3 × 2 grid |

Held back: 13 × 325 (a 2 × 3 grid) for lesson 2.

## Revision 3 (2026-12-03): Harry's review of the first build

- The stories checkpoint is the supplied picture, as an image.
- "Lots of" is stated once (slide 4) and no longer in titles, boxes or chains: titles and captions are the multiplication ("12 × 21"), and each area-model box shows its multiplication ("20 × 10") then its value.
- 3 × 31 chain is maths only. The discuss slide keeps its left side and its right side is now a fresh error to correct (9 × (40 + 2) = 360 + 2; correct 378) rather than the question already answered.
- Whiteboards on slide 9 ask for the partition, not the answer: 4 × 52 (line part written), 5 × 43, 8 × 247, 6 × 305 (a zero in the tens).
- 12 × 21 number line: ten jumps on the first click, two on the second, with 10 × 21 = 210, 2 × 21 = 42 and the total under it. The chain puts 12 × (20 + 1) and (10 + 2) × 21 on their own lines before combining.
- The grid slides use more of the slide. A set of three grid whiteboards sits before the book work: 11 × 35 (385, partitions written), 25 × 34 (850), 47 × 38 (1786). Book question 5 is 19 × 53 (1007) because 18 appears on the discuss slide.

## Revision 4
- Partition Q1 (4 × 52) has no scaffold. 12 × 21 chain is the four lines as written, with brackets and spacing.
- Grids draw at a natural (smaller) size. Added a place-value slide, a 13 × 325 grid, and method names in every header. 19 slides.

## Revision 5
- 12 × 21 chain: the 10-part blue, the 2-part purple. New "Partitioning: 14 × 253" chain and "Grid method: 14 × 253" (2 × 3) slides. 21 slides.
- Guided grid is now 23 × 18, filled in and staged. Partition Q1 is 7 × 52, no scaffold. First grid whiteboard (11 × 35) has no scaffold.
