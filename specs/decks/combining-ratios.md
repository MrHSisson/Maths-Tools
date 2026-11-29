# Deck plan: Combining ratios

**Status:** built in the repo copy (2026-11-28): `src/decks/data/combining-ratios.json`, 26 slides, from `specs/decks/combining-ratios.build.ts` (questions and their checks: `specs/decks/combining-ratios-sets.ts`, `src/tests/combiningRatiosSets.test.ts`). NOT yet on the shared deck service: it needs the ratio-table change (arrows that skip rows) merged first, and Harry's yes to the look. As built (revised after Harry's review, 2026-11-28): every question is about things (counters, fruit, pets, songs, books), not bare letters; three ratios are the stretch question of each set and worksheet (no section of their own); the two book-work grids became **textbook-style worksheets** (a book sheet: ONE numbered question of twelve lettered parts, written as full sentences ("In a fruit bowl, the ratio between apples and pears is ..."), two columns reading across (a b / c d / e f), on one A4 page; pinned) with ONE slide each, the answer key shown on a click (a separate slide of answers was tried and dropped: it doubled the answers); questions asking for only some of the parts (A : C from A : B and B : C) are in every set and worksheet, with a discussion and a board of their own; Depth cards after each worksheet; order mixed in from the first set. Not done: the tablet and phone look, printing, the real class.
**Deck id:** `combining-ratios` · **Tool:** `ratio-manipulation` (new tab `combiningRatios`, `specs/ratio-manipulation-combining.md`) · **Representation:** the ratio table, three columns wide (four for three ratios), given rows first, then scaled rows with arrows

**Class:** Year 9 middle band, 45-minute lessons, **no calculators** (numbers are times-table facts; the common-multiples listing slide carries Section 3).

**The one idea:** to join A : B and B : C, make the shared part (B) the same number in both ratios, then write them as one. Everything in the lesson is that sentence, a little harder each time.

**Starting point (assumed, say if wrong):** pupils can simplify ratios and write equivalent ratios by scaling (the Manipulating Ratios deck), and can find a common multiple of two numbers (the Multiples deck, `multiples-systematic-listing`). The usual errors: stacking the ratios (`5 : 2 : 4 : 5`), adding the gap instead of multiplying, scaling each ratio by its own shared part.

---

## Slide plan

Built for Year 9's 45-minute lessons: Sections 1 and 2 are likely one lesson and Section 3 the next, with the divider before Section 3 as the pick-up point. Each divider is a pick-up point; the slide after it is a four-question recap. Sets are sized for that: five or six fixed questions plus the stretch question, and book work of 12 in 3 × 4. **Two book works** (one after Section 2, one after Section 3), the second harder, replace the A4 worksheet.

| Section | Slides | Picture | Question slides (brief) |
|---|---|---|---|
| Opening | Title · Learning objective | | |
| 1. Joining ratios (the shared part matches) | Divider · discussion: "red : blue = 2 : 3 and blue : green = 3 : 5. Is there a ratio of red : blue : green?" · Key definition: the **shared part** is the letter that is in both ratios (the link), and the rule **"give the answer in simplest form"** · board: the two rows go in, B is 3 in both, the answer row appears · fixed set · generator | ratio table, three wide (Structure only, built by click) | Fixed set (Level 1): the linking part already matches; tests joining without repeating B. Generator: Level 1. |
| 2. Scaling one ratio | Divider · discussion: "2 : 3 and 6 : 5: the B's are different. Can we still join them?" · board: `5 : 2` and `4 : 5`, the arrow `× 2` from row 1 to row 3 · "Which ratio do we scale, and why?" (the one whose shared part is smaller) · fixed set · generator · book work (3 × 4) | ratio table with an arrow that skips a row | Fixed set (Level 2): tests spotting the ratio to scale and the factor; larger part sometimes in the first ratio, sometimes the second. Generator: Level 2. |
| 3. Scaling both | Divider · discussion: "5 and 3: no whole number takes one to the other" · common multiples of 5 and 3, listed (a link to the Multiples deck) · board: `2 : 5` and `3 : 4`, two arrows (`× 3` from row 1, `× 5` from row 2), the two B's turn the same colour · "Why 15?" · fixed set · generator · book work 2 (3 × 4) | the same table, two arrows (left and right gutter) | Fixed set (Level 3): both ratios need scaling; tests the multiple, not just "multiply by the other one". Generator: Level 3. |
| Language and wording | Context wording ("red : blue" instead of A : B) appears from Section 1; a short "reading the wording" slide before the Level 3 set (which letter is the shared one?) | | |
| End | Summary · Depth cards (at the end of Sections 2 and 3; never three Depth slides in a row, R44) | | |

**Order is dispersed through the practice, not taught as a section** (decided with Harry). From the first fixed set, ratios are given in mixed orders (`B : A`, the shared letter first or last in both, answers asked as `B : C : A`) and no slide ever states a position rule ("the shared part is last in the first ratio"). Pupils find the shared part as **the letter that appears in both ratios**, and the ratio table does the rest: its columns are the answer's letters in the order asked (`A : C : B` gives `A | C | B`), and each given goes under its own letters, so a ratio written `B : A = 2 : 5` is entered as `A = 5`, `B = 2` and the answer row reads straight off. The first worked board is in natural order (there is nothing yet to compare); the boards after it are not. A Depth card or two on order (the numbers must follow their letters, e.g. "is `6 : 15 : 20` the same as `B : C : A`?") goes at the end of Sections 2 and 3.

**Three ratios are a stretch, not a section** (decided with Harry). The last question of each authored set and each book work has three ratios, in either shape: one letter shared by all three (for example `B : A = 2 : 3`, `C : B = 5 : 4`, `B : D = 12 : 7`, where the 2 and the 4 are both scaled up to 12) or a chain (`A : B`, `B : C`, `C : D`, for example `2 : 3`, `6 : 5`, `1 : 4`). The three-ratio picture is the same table with a fourth column. Generator slides stay at two ratios (the tool's "Ratios" option can be set to Three by a teacher).

Q-slide layouts: the fixed sets use **Workspace right** (the table builds on the right as the steps unfold); generator slides use the same. Book work and worksheet slides carry no title (`docs/design/LESSON_STYLE.md`).

---

## What already exists, and what must be built first

| Need | Exists? | Built as |
|---|---|---|
| Ratio table slide element | Yes (`ratioTable`: `table`, `fill` as a board, `staged`) | **Extend:** an arrow from any row to a later row (`from` / `to`), three or four columns, empty cells. The same change goes in the shared component (`specs/ratio-manipulation-combining.md`, 3.2b). Its own chunk, on `main` before the deck is pushed. |
| A generator for the practice slides | No | The Combining Ratios tab (tool spec). Chunk 2. |
| A fixed-question builder with the tool's working | No (`Q.ratioSimplify`, `Q.ratioFraction` exist) | `Q.ratioCombine(id, level, spec)` made with the tab's generator code, answer checked from the parts. Built with the tab. |
| A Depth bank for the tab | No | Three items per Question Option and level, from the misconceptions in the tool spec. Chunk 3. |
| Multiples (common multiples) | Yes (a separate deck) | Referenced only. |
| Lesson thread, dividers, Key definition, discussion layout | Yes | Used as is. |

**Order of work (small merges, `AGENTS.md`):** (1) the table change in the shared component and the deck element; (2) the Combining Ratios tab behind Developing-tools mode with `Q.ratioCombine`; (3) the Depth bank; (4) the deck, built after the look card is approved (`npm run deck -- looks`).

---

## Question ladders (to agree with Harry before any question is written)

The routine in `docs/design/DECK_BUILD_CHECKLIST.md` applies: plan the ladder and the traps with Harry, recompute every answer by a second route, show him a table, then build. At least five distinct questions per fixed set (R42), each slide with a one- or two-sentence brief (R43). Authored questions have no levels; difficulty is the order.

| Set | Rungs, easiest first | Traps to build in |
|---|---|---|
| 1. Joining | shared part matches; a given written unsimplified (`4 : 6`) whose answer needs `÷ 2`; another whose answer is already simplest; shared part 1; the second ratio written the other way (`B : A`); shared letter first in both ratios; shared letter last in both; answer asked in a different order (`B : C : A`); a context; **stretch: three ratios (chain), all shared values equal** | stacking (`5 : 2 : 2 : 9`); putting a given under the wrong letter |
| 2. Scale one | factor 2 on the first ratio; an unsimplified middle ratio (`8 : 6`) so the joined ratio simplifies; factor 2 on the second; factor 3 with a ratio written the other way; factor 4 with the shared letter last in both; the shared part 1 scaled to 5 (a `1 : 5`); a different answer order; a context; **stretch: three ratios, the largest shared value already there, one or two scaled (either shape; e.g. the chain `2 : 3`, `6 : 10`, `5 : 3`, which joins to `4 : 6 : 10 : 6` and simplifies to `2 : 3 : 5 : 3`)** | adding the gap; scaling the wrong ratio; joining in the order the ratios are listed |
| 3. Scale both (givens always in simplest form) | 5 and 3; 3 and 4 with the shared letter first in both; 4 and 5; 2 and 9 with a ratio the other way; 7 and 3 with a different answer order; a context; **stretch: three ratios, all scaled (a chain such as `2 : 3`, `4 : 5`, `3 : 7`; or shared values 2, 3, 5 with parts at most 6)** | scaling each by its own shared part; stopping when two match without checking the third |

Numbers already used by the worked examples and discussions are not asked about again (the build script asserts it). Candidates (so not asked about): `2 : 3` and `3 : 5` (Section 1 discussion), 5 : 2 and 4 : 5 (Section 2 board), 2 : 5 and 3 : 4 (Section 3 board).

---

## What I need from Harry (the lesson plan template, `docs/design/templates/LESSON_PLAN_TEMPLATE.md`)

Settled with Harry: Year 9 middle band, 45-minute lessons, no calculators; two book works of 3 × 4; three ratios (chain or sharing a letter) as the last question of authored sets and book works; order mixed into the practice; Level 1 is just combining; the common-factor case is left out; givens may be unsimplified early on (Levels 1 and 2) but every answer is in simplest form, with a `÷ n` row in the table when needed.

Still to agree before the ladders are written:
1. **"Early on"** means Levels 1 and 2 (open question 1 in `specs/ratio-manipulation-combining.md` §7).
2. The remaining open questions there (stretch size, the three-arrow picture).
