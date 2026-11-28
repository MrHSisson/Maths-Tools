# Tool Spec: Ratio Manipulation — Combining Ratios (new tab)

**Status:** implemented (2026-11-28), as specified, with these changes: (00) a fourth option group, **Parts Asked For** (All The Parts, the default; Some Of The Parts, which can be ticked together with it): the answer may be only some of the letters (A : C from A : B and B : C), taken from the joined ratio and simplified on its own (6 : 15 : 20 gives A : C = 6 : 20 = 3 : 10); the table puts the asked letters first, then the ones left out, with a last row for the asked parts (and a `÷ n` arrow) and only questions that need every given ratio are drawn; a context question starts with a short line saying what the things are ("Fruit in a bowl."); (0) the three Ratios choices are not mutually exclusive (Harry), and two given ratios are never the same pair of numbers (`1 : 7` and `1 : 7`, or `3 : 4` and `4 : 3`: the generator draws again); (1) the unsimplified givens at Levels 1 and 2 are drawn three ways: none (about two in three), one ratio, or **every ratio by the same factor** (about one in six each), because with only one unsimplified ratio a Level 1 answer can never need simplifying (the other ratio's end is coprime to the shared part); (2) the table's matching cells and answer row use the new `marks` and `emphasis` fields of the ratio table, and an arrow in an outer lane is tied back to the table by thin lines; (3) a Level 3 chain's third ratio may need no scaling (it can already match the new C); (4) `Q.ratioCombine` takes `{ short: true }`, which leaves "in its simplest form" off the last line for book work whose instruction says it once; (5) the Depth bank has twelve items (`cr-*`, `src/tools/Proportion/RatioManipulationDepth.ts`) and eight new misconception tags (`combine-*`). Tests: `src/tests/ratioCombining.test.ts` (a brute-force second route to every answer, every level and option setting), `ratioCombiningDepth.test.ts`, `ratioTableSpans.test.ts` and `combiningRatiosSets.test.ts`.

A delta to `specs/ratio-manipulation.md`: it adds one sub-tool (a sixth tab) to the existing Ratio Manipulation tool. Nothing else about the tool changes.

**Why it exists:** the lesson comes first (`specs/decks/combining-ratios.md`). A deck's practice slides use the tool's own generator, fixed-question builder (`Q.ratioCombine`) and Depth bank (`docs/design/DECK_BUILD_CHECKLIST.md`, "The process"), so the deck needs this tab. The tab is also useful on its own as a Whiteboard / Worked Example / Worksheet.

---

## 1. Overview

| Field | Value |
|---|---|
| Tool name | Ratio Manipulation (existing; `ratio-manipulation`, `/ratio-manipulation`) |
| New sub-tool | `combiningRatios` · tab label **Combining Ratios** |
| Placement | After Equivalent Ratios (it needs scaling) and before Fraction to Ratio. `toolTabRows` goes from `[3, 2]` to `[3, 3]`. |
| Kind | worded (the ratios sit on lines of their own, like Ratio to Fraction) |
| Defaults | standard |

**Pedagogical intent:** given A : B and B : C, a student can write A : B : C by making the shared part (B) the same number in both ratios, then joining them. Levels follow the order the lesson teaches it: nothing to scale, scale one ratio, scale both. A student who reaches Level 3 knows *why* the shared part is the link, not a memorised "multiply by the other one". Using the combined ratio (sharing a total, finding an amount) is **out of scope for now**.

---

## 2. Sub-tool

| Key | Tab label | Kind | Instruction line |
|---|---|---|---|
| `combiningRatios` | Combining Ratios | worded | — |

Question layout (the ratios on lines of their own, then the ask):

```
A : B = 5 : 2
B : C = 4 : 5
Write A : B : C in its simplest form.
```

Every question ends "in its simplest form" (so the wording never gives away whether the joined ratio needs simplifying).

With a context: `red : blue = 5 : 2`, `blue : green = 4 : 5`, "Write red : blue : green." Three ratios add a third line and a fourth letter or colour.

---

## 3. Sub-tool detail

### 3.1 Question options (QO)

- **multiSelect** `ratios` — "Ratios" (`balanced: true`; several can be ticked, so a set can mix two ratios, chains and ratios sharing a letter; the default is Two only): `two` — "Two" — defaultActive: true · `chain` — "Three in a Chain" (`A : B`, `B : C`, `C : D`) — false · `star` — "Three Sharing a Letter" (one letter in all three, e.g. `B : A`, `C : B`, `B : D`) — false.
- **multiSelect** `wording` — "Wording" (`balanced: true`; one drawn per question): `letters` — "Letters" — defaultActive: true · `context` — "Context" — false.
- **multiSelect** `order` — "Order" (`exclusive: true`): `anyOrder` — "Any Order" — **defaultActive: true** (the shared letter can be anywhere: each ratio may be written either way round, and the answer may be asked in any order of the letters, e.g. `A : C : B`; a question that comes out in the natural order is allowed, but no more than about one in four) · `lastFirst` — "Last and First" (the plain version: each ratio's last letter is the next one's first, so the ratios are written `A : B`, `B : C` (`C : D`), or for "Three Sharing a Letter" `A : B`, `B : C`, `B : D`; and the answer is in natural order `A : B : C (: D)`).
- **There is no separate "answer order" or "either way round" option** (decided with Harry): "Any Order" is the one control and the default, so the deck's practice mixes order from the first set; "Last and First" is the plain version for a teacher who wants it. The student always finds the shared part as **the letter in all the ratios**, never by its position.
- All three groups are independent of level (the level sets how much scaling is needed; these set how many ratios, how they are worded and how they are ordered), so no per-level differences. Each changes the question, so none is `displayOnly`.
- **Order never changes the scaling.** Each level's scaling constraints (3.2) hold unchanged under either setting.
- **Phase 2 (not in the first build):** `method` — "Method" (`displayOnly`, `workedExampleOnly`): "Ratio Table" · "Multiples of the Shared Part".

### 3.2 Levels

**Two ratios** share one letter (B in `A : B` and `B : C`). **Three ratios** come in two shapes: a **chain** (`A : B`, `B : C`, `C : D`: B links the first two, C the last two) and **three sharing a letter** (B in `B : A`, `C : B` and `B : D`). Answers have four letters. Every join is made at the lowest common multiple of the shared values. **Every answer is in simplest form** (decided with Harry): when the joined ratio has a common factor, the working ends with a simplifying step (a `÷ n` row in the table) and the answer is the simplified ratio. **Givens may be written not in simplest form at Levels 1 and 2** ("early on": both parts of a ratio multiplied by 2–4, parts still at most 12, e.g. `4 : 6` or `6 : 10`); **Level 3 givens are always in simplest form**, so scaling is its one new load and its answer is always already simplest (a prime dividing every part would have to divide both parts of a given ratio). The method is one rule: scale so the shared values match, join, simplify. Simplifying a given first is also fine and reaches the same answer.

**No calculators (Year 9 middle band, decided with Harry).** Every scaling is a times-table fact: a factor of at most 12 times a part of at most 12, so the numbers in the table never need a calculator. The caps in each level below keep to this, and a three-ratio Level 3 question (a stretch) is capped lower still.

**Level 1 — just combining (nothing to scale)**
- Parameters: shared value `s` 1–12 (2–12 for three ratios); the other part of each ratio 1–12, different from `s`. A given is written in simplest form about two times in three; otherwise both its parts are multiplied by 2–4 (`2 : 3` as `4 : 6`) and the shared values still match as written.
- Parameters, chain: `A : B = a : s`, `B : C = s : t`, `C : D = t : d` with `s ≠ t`, `s` and `t` 2–12.
- Constraints: every shared value already matches as written, so the answer is the ratios joined, then simplified if the joined ratio has a common factor (`4 : 6` and `6 : 10` join to `4 : 6 : 10`, answer `2 : 3 : 5`; `4 : 6` and `6 : 5` join to `4 : 6 : 5`, which is already simplest, so the answer is not changed).
- Exclusions: a repeated set of ratios in the same worksheet.
- Misconceptions targeted: repeating the shared part (`5 : 2 : 2 : 9`); joining in the order the ratios are listed rather than by letter; writing the ratios side by side; leaving the answer unsimplified, or simplifying only some of its parts (`4 : 6 : 10` as `2 : 3 : 10`).

**Level 2 — scale one or two ratios to a common value**
- Parameters, two ratios: the shared values are `s` and `s·k` (`s` 1–6, `k` 2–5, `s·k` ≤ 24); the ratio with the smaller value is scaled by `k`; the larger can sit in either ratio. Three ratios: the largest shared value `M` (≤ 24) is a multiple of the others and is **already in a given ratio**; **one or two** ratios are scaled to it (balanced between one and two scaled), e.g. shared values 3, 6, 6 (scale one) or 2, 4, 12 (scale two, `× 6` and `× 3`). Other parts 1–10, coprime to their own shared value.
- Parameters, chain: **the middle ratio `B : C = b : c` is the reference and is not scaled; one or both end ratios are scaled to it** (`A : B = a : β` with β a proper factor of `b`, and/or `C : D = γ : d` with γ a proper factor of `c`; at least one end scaled, the other already matching or scaled). `b` and `c` 2–12; the middle ratio may be written unsimplified (`6 : 10`), the ends are scaled to it, and the joined ratio is then simplified. Example: `2 : 3`, `6 : 5`, `1 : 4` (scale `2 : 3` by 2 and `1 : 4` by 5).
- Constraints: the common value is one that a given ratio already has, so no one needs the lowest common multiple of anything; the answer's numbers are whole.
- Exclusions: all shared values equal (Level 1); a set where no given value is a multiple of the rest (Level 3); `k = 1`.
- Misconceptions targeted: scaling nothing and joining (`5 : 2 : 4 : 5`); **adding** the gap instead of multiplying (`2 → 4` read as `+ 2`, so `7 : 4 : 5`); scaling the wrong ratio; at three ratios, scaling only one of the two that need it, or scaling the 2 up to the 4 and stopping (the 12 is still waiting). Numbers are chosen so each gives a visibly different answer.

**Level 3 — scale all of them ("multiply all")**
- Parameters, two ratios: shared values `p` and `q`, 2–7, **coprime**, neither a multiple of the other; the common value is `p·q` (at most 42). Three sharing a letter: three shared values 2–7, **pairwise coprime**, product at most 42 (e.g. 2, 3, 5), other parts 1–6. Two ratios: other parts 1–10, coprime to their own shared value.
- Parameters, chain: joining `A : B` and `B : C` needs both scaled (coprime shared values `p`, `q`, 2–7, neither a multiple of the other); the result then has a new C, so `C : D` is scaled to match it, which may be a one-sided scale (`C` in `C : D` a factor of the new C) as in `2 : 3`, `4 : 5`, `3 : 7` → `8 : 12 : 15 : 35`. The numbers cascade, so parts stay at most 6 and every part of the answer at most 100 (checked by the generator).
- Constraints: every ratio is scaled; the common value is the product (equal to the lowest common multiple because the values are coprime).
- Exclusions: a shared value of 1; equal values; values sharing a factor (4 and 6; settled with Harry, so "multiply all" always gives the simplest answer); a given not in simplest form.
- Misconceptions targeted: scaling both by the same number; scaling each ratio by *its own* shared value (`2 : 5 → × 5`, `3 : 4 → × 3`, giving 25 and 12, which do not match); stopping once two match without checking the third.

### 3.2b Picture spec — the ratio table, three columns wide (all levels)

- **What's drawn:** the shared ratio table (`src/shared/ratioTable.ts`, `rStepBuild`; core representation "ratio table"), headed with the answer's letters (**A**, **B**, **C**, or a context's names such as red / blue / green; three ratios add a fourth column), built a row per step, with scaling arrows. One continuous bordered table, as `docs/reference/pictures.md` describes.
- **Row order (decided with Harry):** the **given ratios are the first rows**, then the **scaled rows**, then the answer.

  Level 2 (`A : B = 5 : 2`, `B : C = 4 : 5`):

  | A | B | C | |
  |---|---|---|---|
  | 5 | 2 | | given A : B |
  | | 4 | 5 | given B : C |
  | 10 | 4 | | A : B scaled: arrow `× 2` from row 1 |
  | **10** | **4** | **5** | the answer row, shown last |

  Level 3 (`A : B = 2 : 5`, `B : C = 3 : 4`): given A : B, given B : C, A : B scaled (`× 3`, `6 : 15`), B : C scaled (`× 5`, `15 : 20`), answer `6 : 15 : 20`. The two B cells in the scaled rows highlight when they match. Level 1: just the given rows and the answer row.
- **The simplified row:** when the joined ratio has a common factor, one more row follows the answer row, with a `÷ n` arrow in the gutter beside it, and that row is the answer. A ratio that needs no simplifying ends at the joined row. The table can therefore have up to seven rows (three givens, two scaled, the joined row, the simplified row).
- **Columns follow the order the question asks for (decided with Harry).** The headers are the answer's letters, left to right, in the order asked: `A : B : C` gives `A | B | C`, `A : C : B` gives `A | C | B`, `B : C : A` gives `B | C | A`. Each given ratio is entered under its own letters, so a given written `B : A = 2 : 5` goes in as `A = 5`, `B = 2` and the headers do the flipping. The shared letter can therefore fall in any column (first, middle or last), so the scaled rows and arrows are drawn the same way whichever column it is. The answer row reads straight off the table, left to right, so there is no separate "write them in the order asked" step. (Trade-off, deliberate: the table does the reordering for the pupil, so the skill practised is placing each given under the right letter, not rearranging a finished answer. A Depth card can still ask "is `6 : 15 : 20` the same as `B : C : A`?".)
- **Blank cells:** a given or scaled ratio has blank cells for the parts it does not mention; only the answer row fills every cell.
- **Scaling arrows:** whole-number `×n` only. Each arrow runs from a given row to **its own scaled row, skipping the rows between** (row 1 → row 3, row 2 → row 4). At two ratios the first ratio's arrow is in the left gutter and the second's in the right (the component already has per-arrow sides), so they never cross. Three ratios need up to three arrows (rows 1–3 to rows 4–6): see the check below. In a chain the last arrow's factor is worked out *after* the earlier scaling (the new C), so the working builds the table in that order.
- **Shared-code change needed (the first chunk, on its own):** the component draws each arrow between *consecutive* rows (`operations[i]` joins row `i` and `i + 1`). This needs an arrow from any row to any later row: an optional `from` / `to` row on each operation (defaulting to consecutive, so every existing tool is unchanged), a test, the documented `rStep` / `rStepBuild` option, a note in `docs/reference/pictures.md`, and `npm run smoke:shell`. **The deck's `ratioTable` element needs the same option** (`decks.md` documents it as "one factor between each pair of rows"), so it is one change in two places; it must be on `main` before a deck that uses it is pushed (`AGENTS.md`, "Deck data format").
- **Check before building (do not assume):** (1) an empty cell draws without a "?" or a stray border outside a board's Structure-only mode; (2) `rStepBuild`'s captions read naturally ("Multiply every part by 3" already exists for three or more columns); (3) three columns, and four for three ratios, with up to seven rows, fit the phone width at the standard size; (4) up to three arrows that skip rows can be drawn without crossing, using both gutters and, if needed, two lanes on one side. If not, the three-ratio picture is simplified (for example the scaled rows sit directly under their givens at three ratios only) and Harry is asked before that is built.
- **Print:** the worksheet shows the question only; the answers page shows `A : B : C` as the other tabs write ratios.

### 3.3 Worked example script

Level 2, question: `A : B = 5 : 2`, `B : C = 4 : 5`. Write A : B : C.

1. `tStep("B is in both ratios: 2 in the first, 4 in the second. It must be the same number in both.")`
2. `rStepBuild("Write both ratios", ["A","B","C"], …)`: rows 1–2 appear together.
3. The scaled row `10 : 4` appears with the arrow `× 2` from row 1 ("2 × 2 = 4, so multiply every part by 2"); the second ratio already has B = 4.
4. `mStep("Now B is 4 in both, so join them:", "A : B : C = 10 : 4 : 5")`.
5. `mStep("Answer:", "10 : 4 : 5")`.

Under "Any Order" the table is headed in the order the answer asks for, step 1 names the shared letter ("B is in both ratios"), and each given goes into its row under its own letters (`B : A = 2 : 5` becomes `A = 5`, `B = 2`). The answer row then reads straight off; there is no extra step.

Simplifying (Levels 1 and 2): after the joined row, `mStep("Every part divides by 2, so simplify:", …)` adds the `÷ 2` row (`4 : 6 : 10 : 6` becomes `2 : 3 : 5 : 3`). If the joined ratio has no common factor there is no such step and none is shown.

Level 2, three ratios: `B : A = 2 : 3`, `C : B = 5 : 4`, `B : D = 12 : 7`. Write A : B : C : D. B is 2, 4 and 12; 12 is already there, so scale the other two to 12 (`× 6` and `× 3`); the table is headed `A | B | C | D`; answer row `18 : 12 : 15 : 7`.

Level 1: steps 2 and 4–5 only (the linking part already matches, so there is no scaling step). Level 3 (`2 : 5`, `3 : 4`): both ratios written; B is 5 and 3 and no whole-number step joins them; "what number do 5 and 3 both go into?" (15, from the multiples of each); scale A : B by 3 (`× 3`, `6 : 15`); scale B : C by 5 (`× 5`, `15 : 20`); the two B cells match, join them; `6 : 15 : 20`. Level 3, three sharing a letter: no shared value is the common one, so all three are scaled (`× 15`, `× 10`, `× 6` for 2, 3 and 5 to 30). Chain, Level 3 (`2 : 3`, `4 : 5`, `3 : 7`): B is 3 and 4, so 12 (`× 4`, `× 3`: `8 : 12`, `12 : 15`); C is now 15 and `C : D` has 3, so `× 5` (`15 : 35`); answer `8 : 12 : 15 : 35`.

### 3.4 Sample questions (acceptance set)

| Level | Question as displayed | Answer | Working (one line) |
|---|---|---|---|
| 1 | A : B = 3 : 4, B : C = 4 : 7 | 3 : 4 : 7 | B is 4 in both; join |
| 1 | A : B = 5 : 2, B : C = 2 : 9 | 5 : 2 : 9 | B is 2 in both; join |
| 1 (sharing a letter) | B : A = 3 : 2, C : B = 5 : 3, B : D = 3 : 7. Write A : B : C : D. | 2 : 3 : 5 : 7 | B is 3 in all three; join under A, B, C, D |
| 1 (chain) | A : B = 2 : 3, B : C = 3 : 5, C : D = 5 : 7 | 2 : 3 : 5 : 7 | B and C match; join |
| 2 | A : B = 5 : 2, B : C = 4 : 5 | 10 : 4 : 5 | 2 → 4 is × 2; scale A : B by 2 |
| 2 | A : B = 3 : 4, B : C = 2 : 7 | 3 : 4 : 14 | 2 → 4 is × 2; scale B : C by 2 |
| 2 | A : B = 2 : 3, B : C = 9 : 4 | 6 : 9 : 4 | 3 → 9 is × 3; scale A : B by 3 |
| 2 (sharing a letter, one scaled) | B : A = 3 : 2, B : C = 6 : 5, D : B = 7 : 6. Write A : B : C : D. | 4 : 6 : 5 : 7 | B is 3, 6, 6; scale B : A by 2 |
| 2 (sharing a letter, two scaled) | B : A = 2 : 3, C : B = 5 : 4, B : D = 12 : 7. Write A : B : C : D. | 18 : 12 : 15 : 7 | B is 2, 4, 12; scale 2 by 6 and 4 by 3 |
| 1 | A : B = 4 : 6, B : C = 6 : 10 | 2 : 3 : 5 | B is 6 in both; join 4 : 6 : 10; ÷ 2 |
| 1 | A : B = 4 : 6, B : C = 6 : 5 | 4 : 6 : 5 | B is 6 in both; join; no common factor, so no simplifying |
| 2 (chain, unsimplified middle) | A : B = 2 : 3, B : C = 6 : 10, C : D = 5 : 3 | 2 : 3 : 5 : 3 | scale A : B by 2 and C : D by 2; join 4 : 6 : 10 : 6; ÷ 2 |
| 2 | A : B = 3 : 4, B : C = 8 : 6 | 3 : 4 : 3 | 4 → 8 is × 2; join 6 : 8 : 6; ÷ 2 |
| 2 (chain, both ends scaled) | A : B = 2 : 3, B : C = 6 : 5, C : D = 1 : 4 | 4 : 6 : 5 : 20 | B is 3 and 6, C is 5 and 1; scale A : B by 2 and C : D by 5 |
| 3 | A : B = 2 : 5, B : C = 3 : 4 | 6 : 15 : 20 | 5 and 3 → 15; × 3 and × 5 |
| 3 | A : B = 3 : 4, B : C = 5 : 7 | 15 : 20 : 28 | 4 and 5 → 20; × 5 and × 4 |
| 3 | A : B = 5 : 3, B : C = 2 : 9 | 10 : 6 : 27 | 3 and 2 → 6; × 2 and × 3 |
| 3 (chain) | A : B = 2 : 3, B : C = 4 : 5, C : D = 3 : 7 | 8 : 12 : 15 : 35 | B: 3 and 4 → 12; C is then 15, scale C : D by 5 |
| 3 (sharing a letter) | B : A = 2 : 3, C : B = 1 : 3, B : D = 5 : 4. Write A : B : C : D. | 45 : 30 : 10 : 24 | B is 2, 3, 5 → 30; × 15, × 10, × 6 |

Order examples ("Any Order"; shown with Level 3 working):

| Case | Question as displayed | Answer | Working (one line) |
|---|---|---|---|
| answer asked in another order | A : B = 2 : 5, B : C = 3 : 4. Write B : C : A. | 15 : 20 : 6 | columns B, C, A: A : B = 2 : 5 goes in as B = 5, A = 2; scale both; answer row 15 : 20 : 6 |
| answer asked in another order | A : B = 5 : 2, B : C = 4 : 5. Write C : B : A. | 5 : 4 : 10 | columns C, B, A; scale A : B by 2; answer row 5 : 4 : 10 |
| given written the other way | B : A = 2 : 5, B : C = 3 : 4. Write A : B : C. | 15 : 6 : 8 | B is 2 and 3, so 6; B : A × 3 = 6 : 15, B : C × 2 = 6 : 8 |
| given written the other way | A : C = 2 : 3, B : C = 5 : 3. Write A : B : C. | 2 : 5 : 3 | C is 3 in both; join under A, B, C |
| given written the other way | A : C = 3 : 4, B : C = 2 : 5. Write A : B : C. | 15 : 8 : 20 | C is 4 and 5, so 20; A : C × 5, B : C × 4 |

Answer house style: `A : B : C` with spaces round the colons (names in place of letters for a context).

### 3.5 Uniqueness

Key parameters: every number in the given ratios, in order, plus the wording (letters or the context's names). **Pool size:** Level 1 and 2 are far above 24. Level 3 is the tightest (coprime pairs from 2–9, neither a multiple of the other, times the other parts) and still well above 24; confirm with the 30-question worksheet test.

---

## 4. Variety requirements

- Spread the linking parts; at Level 2 do not let `k = 2` fill the set, and scale the first and second ratio about equally (`balanced`).
- Context pool (names two or three things, or four for three ratios): red / blue / green (/ yellow) counters; apples / pears / plums; cats / dogs / rabbits; pop / rock / jazz songs; science / maths / English (books). No people's names needed.
- Do not repeat the same context twice in a row.
- At Levels 1 and 2, about a third of questions have a given not in simplest form, spread over first, middle and last ratios; of the questions whose joined ratio needs simplifying, include some where the answer is already simplest despite an unsimplified given.
- No calculator is assumed: reject any question where a part of the answer exceeds 100 or a scaling is not a times-table fact (3.2).

---

## 5. Info modal content

Drafted for `RatioManipulation.about.ts`, a "Combining Ratios" section:

- **Overview:** Join ratios that share a part into one ratio, by making the shared part the same number in each.
- **Level 1 — Green:** The shared part already matches; just join them.
- **Level 2 — Amber:** One ratio needs scaling so the shared parts match.
- **Level 3 — Red:** Both ratios need scaling; the shared parts have no common factor.
- **Ratios:** says what the group is for (how many ratios to join), not a list of its choices (R11). **Wording:** whether the ratios use letters or a context. **Order:** whether the shared letter is always last-then-first or can be anywhere, and the order the answer is asked in.

---

## 6. Not in this brief

A chain of four ratios (five letters).

---

## 7. Settled with Harry (2026-11-28)

1. "Early on" for unsimplified givens means Levels 1 and 2; Level 3 givens are always in simplest form.
2. Three ratios come in two shapes (a chain, and three sharing a letter); Level 3 numbers are capped for no calculators (a joined ratio never has a part over 100).
3. The table needs up to three arrows that skip rows: built (two gutters and a lane), checked on a fixture only; check on a phone.
