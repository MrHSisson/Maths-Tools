# Game theory increment 2 — Dominance (`game-dominance`, DF4)

**Status: implemented behind `enabled: false` (2026-12-12). As built differs from the brief in section 8.**
Part of the family in `specs/game-theory.md`. Conventions are unchanged: A is the row player and maximises, B is the column player, and the matrix shows A's pay-offs unless a question says otherwise.

## 1. Maths

All comparisons are on A's table.

- **Row dominance (A's view).** Row *r* **strictly dominates** row *s* when every entry of *r* is **greater than** the matching entry of *s*. It **weakly dominates** *s* when every entry is **greater than or equal** and the two rows are not identical. A dominated row is never needed.
- **Column dominance (B's view).** B wants A's pay-off to be small. Column *c* **strictly dominates** column *d* when every entry of *c* is **less than** the matching entry of *d*; it **weakly dominates** when every entry is **less than or equal** and the columns are not identical.
- **Identical lines** do not dominate each other (neither is better). Where a question includes identical lines the answer is "neither dominates".
- **One single line has to do it all.** Being beaten by one row in one column and by a different row in another is not dominance. This is the textbook's "common error" and drives the Explain tab.
- **Reduction.** Delete a dominated row or column, then look again, because a deletion can create new dominance. Stop when none is left. The reduced game can then be checked for stability, using the Play-Safe and Stability method, and its value given if it is stable. If it is not stable the tool stops there: finding mixed strategies belongs to increment 3.
- **Order of deletion.** With strict dominance the final game does not depend on the order. With weak dominance it can, so a question that deletes weakly dominated lines states one line at a time and the checker accepts any valid line, but the final reduced game is only asked for when it is the same whichever route is taken (the generator checks this by trying every order).
- Dominance by a *mixture* of rows is out of scope.
- **Parametric dominance.** Some entries are linear in a letter, such as `x`, `x + 2` or `2x − 1`. A row is dominated by another exactly when a set of linear inequalities in x all hold, so the answer is a range of x (an interval, a half-line, "all values" or "no values"), with the boundary included or excluded as strict or weak dominance requires. If several rows can dominate the chosen row, the answer is the union of their ranges.

## 1a. What the textbook says (Chapter 6, Key point 6.7 and Worked example 6.8; checked 2026-12-12)

- Strict and weak dominance as above; the row player has "no advantage" in choosing a weakly dominated row. Columns are the same "remembering that in a zero-sum game the player on columns wins the negative of the value in the table".
- The boxed **common error** is the one-single-line point above.
- A dominated row or column can be removed to reduce the matrix.
- Exercise 6B has the parametric case: find the range of values of a letter for which a row is dominated, then solve the reduced game for each player (mixed strategies, increment 3).
- Dominance reappears in the graphical method (a dominated column's line lies entirely above another's), which belongs to increment 3.
- It appears only in Chapter 6; Chapters 14 and 30 do not mention it. The textbook is copyright and is never committed; examples here are original.

## 2. Shared library (built and tested first)

`src/shared/decision/gameDominance.ts`:

- `dominatedRows(M)` and `dominatedCols(M)`: each returns `{ index, by, strict }[]`, one entry per (dominated line, dominating line) pair, where `strict` says whether every comparison is strict.
- `reduceByDominance(M, { weak })`: the ordered list of deletions and the reduced matrix, keeping the original labels. With `weak: false` only strict dominance is used.
- `reductionsAgree(M)`: whether every legal order of weak deletions reaches the same reduced game (used by the generator, section 3).
- Parametric: an entry is `{ a, b }` meaning `a·x + b` (integers). `dominanceRange(M, row, { weak })` returns the set of x (as exact intervals with open or closed ends) for which that row is dominated, using rational arithmetic, never floating point.
- Independent references in `gameReference.ts` that share no code with the library:
  - `referenceDominance`: tries every pair of lines cell by cell.
  - `referenceRange`: evaluates the question at many rational x values (including each boundary and values either side of it) and compares with the interval answer.
- A random sweep of 20,000 matrices comparing library and reference, as for `analysePure`.
- Acceptance sets: `[[3,1],[2,0]]` (A₂ is strictly dominated by A₁, then B₂ strictly dominates B₁); a 3×3 with two chained deletions; a matrix with no dominance; one with identical rows (nothing deleted); a matrix where rows beat each other in different columns (the common error); a weak case that depends on order; parametric cases with a closed end (weak), an open end (strict), an interval, "all x" and "no x".

## 3. Tool — Dominance (`game-dominance`), tabs

| Tab key | Skill | Levels |
|---|---|---|
| `gtFind` | Find a dominated row or column and say which line dominates it, or explain why no line is dominated (the common error) | **2.** L1 strict, 2×3 or 3×3, one dominated line. L2 weak included, 3×4 or 4×4, more than one choice, equal lines and decoys that look dominated but are beaten by different lines in different columns |
| `gtReduce` | Reduce a game fully, write the reduced matrix, then say whether it is stable and, if so, give the value | **2.** L1 one or two deletions. L2 chained deletions, each creating the next; an unstable ending stops at "not stable" |
| `gtRange` | Find the range of x for which a row (or column) is dominated | **3.** L1 one entry is `x`. L2 entries like `x + 2` or `2x`, strict or weak. L3 x appears in two entries or in more than one row, so the answer can be an interval or a union |

Three tabs, not four: "explain why a line is (or is not) dominated" is a way of asking inside `gtFind`, not a separate skill (Harry, 2026-12-12).

## 4. Question Options (each with an `info`; labels per the shared vocabulary)

- **Size** (exclusive pool, levels bound it).
- **Dominance** (exclusive pool, default depends on level): *Strict* · *Weak* · *Either*. L1 defaults to strict, L2 and L3 to either.
- **Ask for** (`gtFind`, `gtRange`): *A row* · *A column* · *Either* (default).
- **Question** (`gtFind`, exclusive): *Find the dominated line* · *Is anything dominated? Explain* · *Mixed* (default).
- **Equal lines** (switch, L2+): include identical lines, so a correct answer can be "neither dominates".
- **Decoys** (switch, L2+): include a line that looks dominated but is beaten by a different line in different columns.
- **Context** (switch, L3): named players, as in increment 1.
- **Method** (`gtReduce`, exclusive): *Stop at the reduced matrix* · *Then check stability* (default).

## 5. Pictures and working

- The existing pay-off view with the dominated line greyed and struck through and the dominating line highlighted. Under the table, a comparison strip writes each pair of entries: strict `4 > 2, 3 > 1, 5 > 0`, weak `4 ≥ 2, 3 ≥ 3, 5 > 1`; for a column from B's view the strip says "less than".
- Each deletion is one board move; the reduced matrix redraws without the deleted line, keeping its original label (A₁, A₃) so chained deletions can be followed.
- For a decoy or the common error the strip marks the column where the comparison fails, and the working says "no single row beats it in every column".
- `gtRange`: each entry is shown as a linear expression; the working writes one inequality per column, solves each, and then combines them (intersection), with a small number line under the answer showing open and closed ends.
- Captions use "dominates", "dominated", "weakly dominates" and "strictly dominates"; each term needs a glossary entry that really occurs in a caption, because the glossary test fails on an unused one.

## 6. Tests

- The library sweep in section 2.
- Every tab × level generates a valid, solvable question whose answer matches the references; chained, decoy, weak-only and parametric interval and union cases all appear at the levels named.
- No question needs dominance by a mixture.
- KaTeX renders; seeded replay (`__seed` exported, no module state); Question Option and label tests; the glossary test; `organisation.test.ts` category entry; DF4 mapped in `decisionSpec.ts` to the four tabs.

## 7. Decisions (Harry, 2026-12-12)

1. **Own tool** (`game-dominance`) — recommended and not contradicted; applied.
2. **Strict and weak both**, and **column dominance from A's table** (a column dominates when all its entries are less than the other's). Parametric dominance is in this increment as the fourth tab.
3. **Exam style:** no dominance questions were found in the AQA D2 papers, so the tool is built from the textbook's definitions and the exam style is marked new; the corpus pass stays with increment 5.
4. **Unstable reduced game:** the tool says "not stable" and stops. The link to Mixed Strategies is wired in increment 3.
5. **No mixed strategies here (Harry):** stability and the value of a stable game are fine in this tool, but finding mixed strategies is not. The second half of the textbook's parametric exercise (solve the reduced game) belongs to Mixed Strategies in increment 3.

## 8. As built (deviations from this brief)

- **Tab keys** are `gtFind`, `gtReduce` and `gtRange`; the tool is `game-dominance`, registered `enabled: false`, DF4 mapped in `decisionSpec.ts`.
- **The number line under a range answer** is built, in the working steps only (2026-12-12): one line per position under the inequalities, then the same lines with an "All together" line, and for two dominating lines a "Either" line. Open circles for strict, filled for weak, one shared scale per step. It is not shown on the question or the board.
- **Options:** *Question* (Mixed, Find the dominated lines, Is this line dominated?) and *Look-alikes* are the names for what the brief called the explain question and the decoys; *Equal Lines* is a Level 2 option; *Players* (named) is offered at Level 2 and 3.
- **A reduce question never ends below a 2×2**, and where a size rarely allows the wanted stable or unstable ending the other ending is used rather than none. A weak question tries the larger tables first, because weak dominance on a 3×4 table tends to collapse to a single line.
- **A weak range answer always has closed ends and a strict one open ends**; a table where two lines happen to be identical at a boundary is left out, so the end never opens by coincidence.
- **Glossary:** dominated line, weak dominance, strict dominance and reduced matrix.
