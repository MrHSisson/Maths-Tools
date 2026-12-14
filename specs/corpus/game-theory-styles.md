# Corpus: Game theory (chapter DF6) — running list of question styles

**Status:** split out of `specs/corpus/linear-programming-styles.md` on 2026-12-07 so game theory can be handled separately. Game theory is **not being built yet**; this file only holds what was tagged. Rows keep their original IDs (L87, L140, L141), so references in the Linear programming file and plan still resolve.

**Rules.** Same as the Linear programming corpus: shapes only, one row per style, `Home` is a sub-tool or `UNHOMED`. Do not copy question wording, numbers or mark-scheme text.

**Sources.** **T30**: Oxford, Further Mathematics (AS & A-Level), chapter 30 "Linear programming and game theory 2", section 30.2 (games as linear programmes), Exercises 30.2A and 30.2B, Assessment 7 and 8. **XA**: A-level, current specification, Exampro collection (questions 2 and 4). **XAL**: A-level, legacy specification, Exampro collection (question 22). Only the linear-programming side of games is tagged here (dominance, mixed strategies as an LP); the rest of game theory (stable solutions, pure strategies, graphical mixed strategies) has not been read from these sources.

## Games as linear programmes (DF6; A-level)

| ID | Style (shape only) | Source | Stmt | AS/A2 | Home |
|---|---|---|---|---|---|
| L87 | A zero-sum game as a linear programme: add a constant so every payoff is non-negative, P = v, one constraint per opposing strategy (v ≤ the expected payoff), the probabilities' sum as a ≤ 1 constraint with a slack, solve by simplex, subtract the constant back; B's strategy by equalising; or replace p₃ by 1 − p₁ − p₂ for a smaller tableau | T30 section 30.2, Exs 1 to 4; Ex30.2A, 2B; Assessment 7, 8 | DF6 | A2 | game theory chapter (planned later; reuses setup, pivot, solve) |
| L140 | **Zero-sum game as an LP, current specification (no constant added)**: explain why a strategy should never be played (dominated; every payoff no more than another row), define the probabilities and v, formulate (maximise P = v, one ≥ per opposing strategy, the probabilities sum ≤ 1, non-negativity), the initial tableau (**four slack variables**; v and the p's in the columns; a row for each ≥ rewritten with v − payoff ≤ 0), one iteration (**the pivot trap**: the sum row has a 1 in the v column, so the ratio is on the right-hand zero rows), read p₁ and p₂ from a part-final tableau and **find p₃ as 1 − p₁ − p₂**, the value of the game from the strategy, then **the opponent plays one column always**: the best response is a single row; the expected payoff | XA 2, 4 | DF6 | A2 | game theory chapter (L87; the first row to carry the pivot trap and the "p₃ = 1 − p₁ − p₂" read) |
| L141 | **Legacy zero-sum game with simplex**: strategy that is dominated (one mark), the three inequalities v ≤ a·p₁ + b·p₂ (two variables because the third strategy is dominated), the initial tableau is given, one iteration, explain not optimal, show the value from a final tableau and the optimal mixed strategy, then **the opponent's optimal strategy by equalising** (assuming the stated value) | XAL 22 | DF6 | A2 | game theory chapter (L87) |

## Chain for the later exam-style pass

| Chain | Parts (marks) | Seen in |
|---|---|---|
| **S-7: Current-specification game chain** | explain dominance [1] → define and formulate [4] → initial tableau [2 or 3] → one iteration [2 or 3] → read a part-final tableau [1 to 2] → value of the game [1] → opponent's fixed play [2] | XA 2, 4 |

## Misconceptions (current-specification examiner reports)

- **Pivot row (XA 2b(ii))**: the row for "the probabilities sum to at most 1" is used as the pivot row.
- **A game read (XA 2c)**: p₃ is stated as 0 when it is 1 − p₁ − p₂.

## Where it connects to Linear programming

- The game LP reuses the Simplex tool's **setup**, **pivot** and **solve** (`specs/linear-programming-simplex.md`); the new parts are the formulation from a pay-off matrix, the dominance check, reading p₃ as 1 − p₁ − p₂, and the opponent's fixed play.
- Not yet read from these sources: stable (saddle-point) solutions, pure-strategy reduction in full, graphical solution of a 2 × n game.
