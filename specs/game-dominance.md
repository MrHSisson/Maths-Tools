# Game theory increment 2 — Dominance (`game-dominance`, DF4)

**Status: draft, awaiting Harry's decisions (section 7). Do not implement until marked `ready`.**
Part of the family in `specs/game-theory.md`. Conventions (A is the row player and maximises, B the column player; matrix shows A's pay-offs) are unchanged.

## 1. Maths

- Row *r* **dominates** row *s* for A if every entry of *r* is ≥ the matching entry of *s*, with at least one strictly greater. A dominated row is never needed.
- Column *c* dominates column *d* for B if every entry of *c* is ≤ the matching entry of *d* (B wants small numbers), with at least one strictly smaller.
- **Equal rows or columns** are not dominated (neither is better); the tool treats them as a tie and keeps one only when a question says so.
- **Reduction:** delete a dominated row or column, then look again, because a deletion can create new dominance. Stop when none is left. The reduced game may be stable (finish with the Play-Safe and Stability method) or still unstable (hand over to Mixed Strategies in increment 3).
- **Order of deletion** can change the path but not the final game for strict dominance. Questions that delete several at once state "in any order" only where the end result is the same.
- Dominance by a *mixture* of rows is out of scope.

## 1a. What the textbook says (Chapter 6, Key point 6.7 and Worked example 6.8; checked 2026-12-12)

- **Strict dominance:** every entry in a row is greater than the matching entry in another row. The row player would never choose the dominated row.
- **Weak dominance:** every entry is greater than or equal, and the two rows are not the same. "No advantage" in choosing the weakly dominated row. Columns are the same, remembering B wins the negative of the table.
- **Common error (boxed in the book):** a row is only dominated if the comparison goes the same way in every column against one single row. Being beaten by one row in one column and a different row in another is not dominance. This is a ready-made misconception for the Explain tab.
- A dominated row or column can be removed to reduce the matrix (Worked example 6.8).
- Dominance reappears in the graphical method: a dominated column's line lies entirely above the other's and is never on the lower boundary, but a line can be above the lower boundary without being dominated. That belongs to increment 3.
- Exercise 6B has a parametric case: find the range of values of a letter for which a row is dominated, then solve the reduced game. This suggests a fourth tab (*Range of values*, Level 3), which is not in the brief below yet; see decision 5.
- Dominance appears only in Chapter 6; Chapters 14 and 30 do not mention it.

## 2. Shared library (built and tested first)

`src/shared/decision/gameDominance.ts`:

- `dominatedRows(M)` and `dominatedCols(M)`, each returning `{ index, by, strict }[]` (`by` is a dominating line).
- `reduceByDominance(M)` returning the ordered list of deletions and the reduced matrix, with original row and column labels kept.
- Independent reference in `gameReference.ts` (`referenceDominance`, brute force over line pairs, sharing no code) and a random sweep of 20,000 matrices comparing the two, as for `analysePure`.
- Acceptance: `[[3,1],[2,0]]` (A₂ dominated by A₁, then B₂ dominates B₁), a 3×3 with two chained deletions, a matrix with no dominance, one with equal rows (no deletion).

## 3. Tool — Dominance (`game-dominance`), tabs

| Tab key | Skill | Levels |
|---|---|---|
| `gtDelete` | Find one dominated row or column and say which line dominates it | L1 2×3/3×3 one obvious deletion; L2 3×4 with a choice of deletions; L3 4×4 where the first deletion creates the next |
| `gtReduce` | Reduce a game completely, then state whether it is stable and its value | L1 one deletion then 2×2; L2 two or three deletions; L3 chained deletions ending stable or in a 2×2 that is not |
| `gtNever` | Explain in words why a player would never choose a line ("A₃ is never better than A₁ because …") | L1 plain comparison; L2 includes B's reversed direction; L3 context wording |

## 4. Question Options (each with an `info`; labels per the shared vocabulary)

- **Size** (exclusive pool, levels bound it).
- **Ask for** (`gtDelete`): *A row* · *A column* · *Either* (default).
- **Ties** (switch, L2+): *Include equal lines* (the learner must say neither dominates).
- **Context** (switch, L3): named players, as in increment 1.
- **Method** (`gtReduce`, exclusive): *Stop at the reduced game* · *Continue to the value* (default).

## 5. Pictures and working

- The existing pay-off view, with the dominated line greyed and struck through and the dominating line highlighted; a short comparison strip under the table writing each pair of entries (`4 ≥ 2, 3 ≥ 3, 5 ≥ 1`).
- Each deletion is one board move; the reduced matrix redraws without the deleted line, keeping its original label (A₁, A₃) so a learner can follow chained deletions.
- Captions use "dominates" and "dominated", so those need glossary entries (the glossary test requires each term to appear).

## 6. Tests

Library sweep (section 2); every tab × level generates a valid, solvable question whose answer matches the reference; chained cases appear at L3; no question needs dominance by a mixture; KaTeX renders; seeded replay; Question Option and label tests.

## 7. Open decisions for Harry

1. **Own tool or tabs in Play-Safe?** Recommended: own tool (`game-dominance`), as in the family table, so DF4 has its own place in the spec map.
2. **Strict only, or weak dominance too?** The textbook defines both, so both are in scope. Recommended: *strict* by default at L1, with *weak* included from L2 and the textbook's wording for each, plus the option to include equal lines.
3. **Does the AQA D2 corpus contain any dominance questions?** Not found in the earlier check (DF4 is marked "unverified"). Recommended: build from the textbook examples and mark the exam style as new.
4. **Hand-off from an unstable reduced game:** link to the old Mixed Strategies tool for now, or stop at "not stable" until increment 3? Recommended: stop, and wire the link in increment 3.
5. **Parametric dominance (new, from Exercise 6B):** add a Level 3 tab *Range of values* ("find the range of x for which row 2 is dominated") now, or leave it until the Mixed Strategies tool so it can lead into "then solve the reduced game"? Recommended: leave until increment 3.
