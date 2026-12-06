# Expanding single brackets (9M6)

**Status:** built (25 slides) and checked; look card approved by Harry 2026-12-06. Not yet published. The 3x(2x + 1) extension is left out until Harry decides. Next step after approval: the look card (`npm run deck -- looks`), then the build.

**Idea:** start with no algebra at all, only a story told in pictures: a bag of sweets (a number we do not know, the same in every bag) and single sweets. Pupils say "how many bags and how many sweets" before any letter appears. The bag becomes the stick (x), a sweet becomes a unit, and the same picture turns into 4(x + 3) and then an area model.

**The look card is built** (`specs/decks/expanding-single-brackets.build.ts`, pictures in `sweets-art.ts`): three grid slides, so the layout is settled before the rest is made.

**Picture first, words second.** Every sweets slide is a drawing, built up one click at a time, with at most one short line of text. The bag is a drawn bag with a "?" on it; a sweet is a small drawn sweet. Nothing is given away until after three positive stories.

## Flow

| # | Part | What the slide shows | Pupils do |
|---|---|---|---|
| 1 | Title, learning objective | "Expanding single brackets" | |
| 2 | **Sweets 1: one day** | One bag (?) and 3 sweets. "Every bag has the same number of sweets. We do not know how many." | Say what they see |
| 3 | **Sweets 2: building up** | **A grid:** a row for each of days 1 to 4, a column of bags (drawn bags) and a column of loose sweets (drawn sweets). A row appears per click, then a Total row (4 bags, 12 sweets). | Predict each row before the click |
| 4 | **Sweets 3: whiteboards** | The same grid, with the Total row left as "___ bags, ___ sweets" to fill in. Positive stories only; some rows are shown and the class says what days further down would be (a bag and 2 sweets for 3 days; 2 bags and a sweet for 3 days; a bag and 5 sweets for 6 days). | Answer on whiteboards, two numbers each |
| 5 | **Sweets 4: can we say a number?** | The same 4 days with the question "how many sweets altogether?" Then the bag opens: 6 in it, then 10 in it. | See that the total changes with the bag, and 4 bags + 12 does not |
| 6 | **Sweets 5: giving away** | The same grid with the columns "Bags bought" and "Sweets given away": a bag each day, 2 sweets crossed out in red. 3 days, then 5 days. Two more stories, picture only. | Say bags bought, sweets given away |
| 7 | **Sweets 6: two stories** | Picture A: bag a day, give 2 away each day. Picture B: bag a day, give 2 away once at the end. Same bags, different sweets given away. | Say which is which and why |
| 8 | **Divider: from sweets to algebra** | | |
| 9 | **The pieces** | Bag becomes the blue stick, a sweet becomes a small square; negative sweets in red. The same blue pieces as the Like Terms Bridge deck, so the class has met them. Written beside: x and 1. | Name each piece |
| 10 | **Same story, new pieces** | The 4 days from slide 3 redrawn with the stick and squares, then collected: 4 sticks and 12 squares, written 4x + 12. | Match each part of the picture to the algebra |
| 11 | **The bracket** | One day's purchase boxed as (x + 3). "4 days" written as 4( ), then 4(x + 3) = 4x + 12, each part joined to its picture by an arrow. | Say what the 4 multiplies |
| 12 | **Discussion: a claim to test** | "4(x + 3) = 4x + 3". Two pictures, which one matches? Pupils decide using the sweets story (bag each day, 3 sweets only once). | Argue from the picture |
| 13 | **With a negative** | 4(x − 3) from the giving-away story. Picture first (four sticks, four lots of 3 red squares), then 4x − 12. | Complete a half-built version |
| 14 | **Area model** | The 4 days turned into a 4 by (x + 3) rectangle (uses the site's Area model slide): top x and 3, side 4, boxes 4x and 12. Click by click. | Fill the boxes |
| 15 | **Deliberate practice** (authored set, ladder below) | Question, then the working one step at a time | Whiteboards |
| 16 | **General practice** | The Expanding Brackets tool, "Expand" tab, levels 1 and 2 | Whiteboards |
| 17 | **Book work** | 12 questions, 3 × 4, fresh numbers, no title | Books |
| 18 | **Extension (optional): the bag is x, and so are the days** | 3x(2x + 1) as a 3x by (2x + 1) area with the x² tile: 6 x² and 3 x. Needs the x² tile introduced first (one slide). | Stretch |
| 19 | Exit ticket | 3 questions, one a negative, one in the "which story" style | |
| 20 | Summary | | |

**Not in this deck:** Depth cards (the tool has no Depth bank; a bank is a separate job), double brackets, an A4 worksheet unless you ask for one (pinned worksheet or book work, not both, so book work).

## What already exists, what is built first

| Need | State |
|---|---|
| Sweets pictures (bag with ?, sweet, crossed-out sweet, tally) | **New.** Drawn as SVG images in a pictures file kept with the build script, the same way the Composite shapes deck does it. |
| Blue stick and unit squares | **Exist** as shapes in the Like Terms Bridge build; reused. |
| Area model slide | **Exists** (`S.areaModel`), including the click-by-click build. |
| Algebra tiles as a slide piece | **Not yet**; shapes are used, as in the Like Terms Bridge deck. |
| Fixed questions with the Expanding Brackets tool's own working | **No builder.** The tool's expansion function is pulled out so a `Q.expand` can use it (pattern: `ratioFromFraction.ts`). This is a small code change, merged before the deck can be pushed. |
| Depth bank | None. Skipped. |
| Preflight (`npm run deck -- preflight expanding-brackets`) | Generator draws on all 9 tab and level combinations; mixed options not lopsided. |

## The ladder for the authored set (slide 15)

Each question changes one thing. The numbers below are examples; they are settled and recomputed in the next step, and checked so none is a number used in the sweets slides (the worked example is 3 sweets and 4 days; the giving-away examples are 2 sweets and 3 and 5 days).

| Rung | Example | Answer | Trap | Wrong method gives |
|---|---|---|---|---|
| 1 One multiplier, positive | 2(x + 5) | 2x + 10 | Only the first term is multiplied | 2x + 5 |
| 2 Bigger multiplier | 6(x + 2) | 6x + 12 | Same | 6x + 2 |
| 3 Coefficient on x | 5(2x + 1) | 10x + 5 | Multiplies the 2x, forgets the 1 | 10x + 1 |
| 4 The number first | 7(9 + x) | 63 + 7x | Order does not matter, but pupils expect x first | 63 + x |
| 5 Negative | 7(x − 2) | 7x − 14 | The minus sign is lost, or the constant is not multiplied | 7x − 2 or 7x + 14 |
| 6 Negative with a coefficient | 5(2x − 3) | 10x − 15 | Same, with a coefficient | 10x − 3 |
| Extension set (separate, after slide 18) | x(x + 6) · 2x(3x + 1) | x² + 6x · 6x² + 2x | x times x written as 2x, or the last term not multiplied | 7x · 6x² + 1 |

Answer form: terms in the order they appear in the bracket, an expanded expression with no brackets, written in the tool's own style. Each working line is one mark: the multiplication of each term, then the result.

## For Harry to decide

1. Pieces: use the **blue stick** from Like Terms Bridge for the bag, or give the bag its own colour all the way through?
2. Letter: say **x** from the start of the algebra, or call the bag **b** first and change to x on slide 11?
3. How many sweets-only slides is right? The plan has 6 (slides 2 to 7); the whiteboard slide (4) is the one to lengthen if the class needs more.
4. Is the extension (3x(2x + 1)) in this lesson, or left for the next?
5. Class pitch for the numbers (upper, middle or lower band)?

## Built (2026-12-06)

- Defaults taken while Harry's answers were open: the bag becomes the **blue stick** (as in Like Terms Bridge), the letter is **x** from the start of the algebra, 3x(2x + 1) is **not** in the deck.
- The practice set and exit ticket are `Q.open` (the Expanding Brackets tool's own working for a single bracket is a diagram, so there is no builder to extract). Every answer is computed in the build script and checked by substituting x = 7; each question has one named wrong answer ("only the first term multiplied").
- Built with `--allow-repeats`: with small numbers a no-repeat rule for numbers cannot hold across a set of expressions (2 to 11 as multipliers and constants). No expression and no pair repeats; the worked numbers are 3 and 4 and are not asked in the set.
- The algebraic area model is drawn from shapes, because the site's Area model piece takes numbers only.

## Split into two lessons (Harry, 2026-12-06)

The first build was too much for one lesson, and the sweets need time. Now two decks from `expanding-single-brackets.build.ts` (lesson 1) and `expanding-single-brackets-2.build.ts` (lesson 2):

| Deck | Slides | Content |
|---|---|---|
| `expanding-single-brackets` (lesson 1) | 17 | Positive sweets stories (one day, the grid, three whiteboard stories, how many altogether), then giving away (two grid slides and the two stories side by side), then the first step into the pieces: the stick, the square and the red square, and the same four days drawn with them (4x and 12). No brackets. |
| `expanding-single-brackets-2` (lesson 2) | 17 | Retrieval (one positive, one giving away), the same four days with pieces again, 4(x + 3), which picture, 4(x − 3), the area model, practice, exit ticket. Dividers (Back to the sweets, The bracket, Practice) are the pick-up points if it runs over two lessons. |


## Lesson 1 additions (fading, the unknown, worksheet)

- **Fading:** five "Answer on your whiteboard" slides after the giving-away stories. The story is in words; click 1 brings up the picture scaffold (bags and sweets, or sticks and squares), click 2 the answer. Two are words only, one is giving away at the end.
- **The unknown:** "What is in the bag?" (open it three ways, the word *unknown*), "A name for the unknown" (x is the number in one bag, 4 bags = 4x), "The colour is not the letter now".
- **Colour:** pieces now match the real algebra tiles (green stick, yellow square, red for negative). The colour slide says the length of the stick is the unknown and the letter names it, not the colour.
- **Reading and drawing pieces:** three read slides (expression after the click), two draw slides (pieces after the click), "Open the bag" (4x + 12 with x = 6 and x = 10), then three "Say it with x" fades (one with the pieces as a scaffold, two words only).
- **Worksheet:** sits after the sweets fading slides, before the algebra. Eight questions, four to an A4 page: three blank grids to fill in, then questions with room to draw, then two people together. No tiles. The algebra section after it is spoken about and whiteboard work only.
- Lesson 1 is now 38 slides; the dividers are the pick-up points if it runs into a second sitting.
