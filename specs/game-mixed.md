# Game theory increment 3 — Mixed Strategies (`game-mixed`, DF5)

**Status: implemented (2026-12-13; Harry said "go with yours" on all four decisions in section 8).**
Part of the family in `specs/game-theory.md`. Conventions are unchanged: A is the row player and maximises, B is the column player, and the matrix shows A's pay-offs unless a question says otherwise. This tool replaces the old hidden `mixed-strategies` tool, which is retired in this increment.

## 1. Maths

All answers are exact fractions (never decimals), from the `Rat` type already in `gameDominance.ts`.

- **Why mix.** In an unstable game (maximin ≠ minimax) neither play-safe strategy is best over many plays. A **mixed strategy** chooses between strategies at random with fixed probabilities, picked to maximise the minimum expected pay-off.
- **A mixes two rows** (a 2×n game). A plays row 1 with probability `p` and row 2 with probability `1 − p`. Against column *j* the expected pay-off is `E_j(p) = p·a₁ⱼ + (1 − p)·a₂ⱼ`, a straight line in `p` on 0 ≤ p ≤ 1.
- **The lower boundary.** A's guaranteed pay-off at `p` is the minimum of all the lines at that `p`. A's optimal mix is the `p` where that lower boundary is highest, and the height there is the **value** of the game. The highest point is either at an end (`p = 0` or `p = 1`, which means the game was stable and the answer is the play-safe row) or where one rising and one falling line cross, found by setting the two expected pay-offs equal.
- **n×2 games** (B has two columns). B plays column 1 with probability `q`. Against row *i* the expected pay-off to A is `q·aᵢ₁ + (1 − q)·aᵢ₂`. B minimises A's best, so B's optimum is the lowest point of the **upper** boundary. This is the textbook's "reformulate with that player on rows" done directly on B's side. The value is the same number, seen from A.
- **The other player's strategy.** Once the value `V` is known, the other player's mix is found from `V`: their optimal mix gives A exactly `V` against each of A's two active rows (the two lines that crossed). With two active lines this is one linear equation in one unknown. Key point 6.10: the optimal value for B is `−V`.
- **Dominance and the graph.** A dominated column's line lies entirely above another column's line, so it never forms part of the lower boundary. The converse is false: a line can sit above the lower boundary without being dominated by any single line. Dominance is reduced first (Reduce then solve).
- **Reduce then solve.** Delete dominated lines until the game is 2×2 (or 2×n, n×2), then solve it. If the reduction ends in a stable game the answer is the pure play-safe strategies and `p = 0` or `1`.
- Out of scope: 3×3 and larger games with no dominance (these are solved by linear programming, increment 4), dominance by a mixture, and non-zero-sum games.

## 2. Shared library (built and tested first)

`src/shared/decision/gameMixed.ts`:

- `expectedLine(M, axis, j)`: the line `a·p + b` for a column (A's mix) or row (B's mix), as exact rationals.
- `solveMixed(M)`: for a 2×n or n×2 matrix, the optimal mix of the player with two strategies, the value, the active lines and whether the optimum is at an end (stable). Exact rational arithmetic only.
- `otherMix(M, p, V)`: the other player's mix from the value, for a 2×2 (and for the two active lines of a 2×n or n×2).
- `boundary(M)`: the lower or upper boundary as an ordered list of segments, used to draw the graph and to write the working.
- `expectedAt(M, p)`: the vector of expected pay-offs for a given `p` (for the "given mix" question).

Independent references in `gameReference.ts`, sharing no code with the library:

- `referenceMixed`: evaluates the guaranteed pay-off on a fine rational grid of `p`, plus every pairwise intersection and both ends, and takes the best. The library's `p` and `V` must equal it exactly.
- `referenceOther`: checks the other player's mix by trying their `q` and confirming no row of A gains more than `V`.

Tests: a random sweep of 20,000 matrices comparing library and reference; the worked cases below; a stable game gives `p = 0` or `1`; a dominated column never appears on the boundary; the n×2 answer equals the 2×n answer of the transposed, negated game (`negateTranspose` already exists in `game.ts`); every question's answer is a fraction in lowest terms with denominator at most 20 at Level 1–2.

Acceptance cases (hand-checked):
1. `[[3,−1],[−2,4]]`: unstable (maximin −1, minimax 3). `E₁ = 5p − 2`, `E₂ = 4 − 5p`, equal at `p = 3/5`, value `1`. B plays column 1 with probability `q` where `3q − (1 − q) = 1`, so `q = 1/2` (hand-checked: both rows give A `1`). The reference re-confirms it before it goes in the test file.
2. A 2×3 whose lower boundary has a vertex at the crossing of the first and third lines, the second line lying above it.
3. A stable 2×3 (optimum at `p = 1`).
4. A 3×2 solved from B's side.

## 3. Tool — Mixed Strategies (`game-mixed`), tabs

| Tab key | Skill | Levels |
|---|---|---|
| `gtMix2` | Expected pay-offs and optimal mixes for a 2×2 game, by algebra | **3.** L1: given a mix (a coin flip, then a stated `p`) find the expected pay-off against each column and which column B should choose. L2: find A's optimal `p` and the value for an unstable 2×2. L3: also B's optimal mix, using the value, with fractions and negative entries |
| `gtMixGraph` | Solve a 2×n or n×2 game using the graph of expected pay-offs | **2.** L1: 2×3, read the lower boundary, solve at the crossing of two lines. L2: 2×4 and 4×2 (B's side), a line that is not on the boundary, an optimum that can be at an end |
| `gtMixReduce` | Reduce by dominance, then solve | **2.** L1: 3×3 with one dominated line, reducing to a 2×2. L2: chained deletions or a 3×4 reducing to a 2×n, and an optional parametric version (decision 4) |

The other player's strategy is a way of asking inside `gtMix2` (L3) and `gtMixGraph` (L2), not a separate tab, as in the earlier increments.

## 4. Question Options (each with an `info`; labels per the shared vocabulary)

- **Size** (exclusive pool; levels bound it).
- **Ask for** (`gtMix2`, `gtMixGraph`): *The optimal mix* · *The value* · *Both* (default) · *The other player's mix* (L2+).
- **Player** (exclusive): *A (rows)* · *B (columns)* · *Either* (default). B's mix is asked by the value method, not re-solved from scratch.
- **Working Shown**: *Algebra only* · *Algebra and graph* (graph tab always draws the graph).
- **Graph Details** (switch, `gtMixGraph`): label the lines and mark the optimum.
- **Stable games** (switch, L2): include a game whose optimum is an end, so the right answer is "always play the safe strategy".
- **Context** (switch, L3): named players, as in increment 1.

## 5. Pictures

One new picture: the **expected pay-off graph** (`MixedGraph`), horizontal axis the probability `p` from 0 to 1, one labelled line per opposing strategy, the lower (or upper) boundary drawn heavier, the optimum ringed with its `p` and value. No fixed pixel height (rule R31); an SVG with `data-q-index`, printed with `handleDiagramPrint`. The pay-off table is the existing `PayoffView`. Working strip: expected pay-off lines, equating the two lines, solving for `p`, the value, then the other player's mix. The graph appears in the picture for `gtMixGraph` and, under Working Shown, in `gtMix2`.

## 6. Retiring the old tool

Remove `src/tools/Decision/MixedStrategies.tsx`, its registry entry and the DF5 mapping, then map DF5 to `game-mixed` (`gtMix2`, `gtMixGraph`, `gtMixReduce`). Search the tests for the old id. The old Frac helpers are not carried over; `Rat` replaces them.

## 7. Glossary and docs

New glossary terms with captions that use them: *mixed strategy*, *expected pay-off*, *optimal mix*. Patch note, `specs/game-theory.md` updated (DF5 now built), Project plan card for the tool only with Harry's approval.

## 8. Decisions (Harry, 2026-12-13: all four as recommended)

1. **Three tabs** (`gtMix2`, `gtMixGraph`, `gtMixReduce`); the other player's strategy is a way of asking inside the first two.
2. **B's graph is drawn** for n×2 games at Level 2 of the graph tab, as well as A's.
3. **The 2×2 tab is algebra**; showing the graph there is an option, off by default.
4. **Parametric exercise:** an option on `gtMixReduce` Level 2 gives a value of x inside the range and asks for the optimal mixes.

## 9. Deliberately not done

Games larger than 2×n or n×2 with no dominance (increment 4, linear programming), dominance by a mixture, non-zero-sum games, whole-lesson decks (after the exam tool), and the corpus tagging pass (increment 5).

## 9. As built

- Tool `game-mixed` (`src/tools/Decision/GameMixed.tsx`, hidden, `enabled: false`) with three tabs: Solve a 2×2 game (3 levels), Solve from the graph (2) and Reduce, then solve (2). The old `mixed-strategies` tool and its `_matrix` extra are deleted; DF5 maps to the three tabs.
- Library `gameMixed.ts` (exact fractions; candidates are the ends and every crossing; B is solved in the mixer's frame on the negated, transposed table), checked on 20,000 random tables against the grid search `referenceMixed` in `gameReference.ts`.
- Generators `gameMixedGenerate.ts` (only "neat" games: a unique interior best point from two lines, small denominators, unstable), working `gameMixedSolve.ts`, picture `MixedGraph.tsx`.
- Options: Ask for, Who Mixes, Stable Games, Graph (2×2 working), Letter in the Table, Players (named). Level 1 of the 2×2 tab gives a mix and asks for the expected pay-offs.
- Glossary gained "Mixed strategy" and "Expected pay-off". Tests: `gameMixed.test.ts` (11) and `gameMixedSkills.test.ts`.
- Not yet eyeballed on a tablet; phone and laptop looked right for the graph tab.
