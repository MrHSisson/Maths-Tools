# DF textbook notes

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

Books: C6 (Cambridge ch.6, cited by PDF page 1-29), H6 (Hodder ch.6, printed pp90-105), O14 (Oxford 14.2-14.3, printed pp444-461) and O30 (Oxford 30.2, printed pp921-931). The worked examples and exercise questions are in cases.md, with defect codes matching those below. Wording here is our own. (J) marks a judgement.

Specification (spec and AS pages): DF1 pay-off matrices; DF2 play-safe strategies and value; DF3 proving a stable solution does or does not exist; DF4 dominated strategies; DF5 optimal mixed strategies, including graphical methods; DF6 converting higher-order games to linear programming problems and solving them. DF1-DF5 are AS and A level. DF6 is A level only.

## Read first: printed errors not to copy

| Code | Where | What is printed | What is right |
|---|---|---|---|
| O30-D4 | O30 p928, Example 3 | A should play A2 and A3 with 0.75 and 0.25 | A1 3/4 and A3 1/4 (the book's own tableau says p1 = 3/4, p3 = 1/4). The printed pair guarantees only −5/4, not −1/2 |
| O30-D2 | O30 p924, Example 1 | A should never play A2 | (0, 1/2, 1/2) is also optimal, as is (1/4 − t/2, t, 3/4 − t/2) for 0 ≤ t ≤ 1/2 |
| O30-D1 | O30 p921 | The play-safe outcome 3 is called the value of a game then shown to be unstable | That game's value is 1 (O14 pp453-454 solves the same matrix) |
| O30-D3 | O30 p924, Example 2 | After replacing p3, only v, p1, p2 ≥ 0 are listed | p1 + p2 ≤ 1 is also needed (p1 = 0, p2 = 2, v = 0 satisfies what is printed) |
| H6-D1 | H6 pp101-102 | A matrix is said to be an earlier game with the players swapped, with value 1/2 | It is the transpose without the sign changes and its value is 2/3 |
| O14-D2 | O14 p448 margin | Dominance can always reduce a stable game to its saddle cells | False: rows 0 4 1 / 4 0 1 / 1 1 1 have a saddle point (row 3, column 3) and no dominance at all |
| O14-D5 | O14 pp458-460 | In a 2×n (or n×2) game the other player uses only two of the n strategies | False when three or more lines meet at the optimum; the book's own 14.3B Q4 (p461) is such a game |
| O14-D1, O14-D3 | O14 pp447, 450 | Stability compares with the minimum of the row maxima | Minimum of the column maxima |
| O14-D9 | O14 p445 | The play-safe outcome 1 of an unstable game is called the value of the game to player A | That game has maximin 1, minimax 3 and value 13/7 |
| C6-D1 | C6 p11, WE6.7c | One reason compares two columns the wrong way round | Conclusion still right |
| C6-D3 | C6 p9, Ex6A Q8 | Data said to be constant-sum | One pair totals −4, the other fourteen total 4 |
| C6-D5 | C6 p15, WE6.12 | If the opponent does not play optimally the row player expects more than the value | At least the value: some opponent strategies still give exactly the value |

## Where the books differ

| Point | C6 | H6 | O14 and O30 |
|---|---|---|---|
| Spelling | pay-off | pay-off | O14 payoff; O30 pay-off |
| Matrix shown | Row player's winnings; pairs used for non-zero-sum or constant-sum games | Player 1's gains, a stated convention; player 2's matrix is the transpose with signs reversed | Row player's gains (O14 p444); player B's matrix is the transpose negated (p445) |
| Players | Named people or lettered strategies | Player 1 and player 2 | A and B; X and Y in some questions |
| Play-safe | Best of the worst outcomes; row maximin, column minimax; there may be more than one | Same idea; max(row minima), min(column maxima) | Maximin and minimax strategies; "pure-strategy game" when both play safe |
| Stable solution | Row maximin = column minimax | Stable solution, saddle point, equilibrium; an "if and only if" test | Saddle point as a second name; first defined as neither player gaining by leaving play-safe (p446) |
| Dominance | Two terms: dominates (strictly better in every entry) and weakly dominates (at least as good, lines not identical). The checklist (pp23-24) gives only the strict one | One informal idea, "better or equal", so effectively weak | One definition that includes ties (p448); no strict or weak names |
| Value | To the row player; the column player's is the negative | Player 1's expected pay-off | To the row player (p446). O14 Example 4 uses capital V for the value to B (= −v), but 14.3B Q3 uses V for the value of the game |
| Mixed strategy variables | p and 1 − p; x for the column player's probability (pp16-17); p1, p2, ... for LP | p; player 2 uses q, or q, r, 1 − q − r | p, q, v; p1, p2, p3 for LP |
| Solving for the column player | Uses the known value (pp15-16) or equates the column player's two expressions (pp16-17); mentions reformulating with that player on rows (p15) | Negate for player 2's expectations | Negate and maximise −v (p456, p459), or set expectations equal to the known value |
| Constant added before Simplex | Makes entries non-negative | Makes entries strictly positive (it adds 3 and 2 in its examples, the smallest whole numbers that do so) | Non-negative (O30 p922) |
| Objective | Maximise the new variable m, or m minus the constant | P = v − k | P = v, subtract the constant at the end |
| Variable names | m; slacks s, t, u, v, w (so v is a slack here) | v; slacks s1, s2, s3 | v; slacks s, t, u, or s1 to s4 |
| Probability sum | Sum ≤ 1, with the reason (pp17-18) | Sum ≤ 1, with a justification | Sum ≤ 1, with the reason (O30 p923); or substitute for the last probability (p924) |
| Order of the first steps | Stability test first (pp3-10), then dominance (from p11) | Stability test first; dominance comes in when there is no stable solution (p94) | Strategy boxes put dominance before the stability test (O14 pp450, 458; O30 p926). Removing a weakly dominated strategy first can lose a play-safe strategy or saddle point (O14 14.2B Q1b) |
| Tableau | Columns M, m, p's, slacks and an unnamed right-hand column; a package is the usual route | Full iterations with a "Value" column | Full iterations with a "Value" column and row operations |

Practical warnings for a combined account (J): state which dominance test is being used; do not use v for a slack; say whether the value quoted is before or after the constant is removed.

## C6 (Cambridge)

### Sequence
1. Opener and prior-knowledge question (pp1-2). The linear programming question there is reused in WE6.11.
2. Games with stable solutions (pp3-10): two-person simultaneous games; pay-off matrices; zero-sum, including converting a constant-sum game; play-safe; stable solutions; value. WE6.1-6.6, Exercise 6A (9 questions).
3. Mixed strategies (pp11-23): dominance; random choice to maximise the minimum expected pay-off; the p, 1 − p graph; the column player; then, under a second-year badge, games as linear programmes. WE6.7-6.17, Exercise 6B (11 questions).
4. Checklist (pp23-24) and Mixed practice 6 (pp25-29, 14 questions; two are marked as from a 2012 AQA paper).

### Definitions and notation
- The games are played repeatedly and choices are made at the same time.
- Zero-sum: one player's gain is the other's loss; a constant total can be converted.
- Play-safe strategies are named by their labels, not by numbers (stated as a common error).
- Graph: expected pay-off against p from 0 to 1, one line per column strategy; the feasible region is under all the lines; slide a horizontal line to find the highest point. The optimum can be at an end of the interval. In WE6.11 the unshaded region is the feasible one.
- A dominated column's line lies wholly above another (true for strict dominance).
- Linear programme: add a constant so no entry is negative; maximise m (or m minus the constant) subject to m ≤ each expected pay-off, sum of probabilities ≤ 1, all variables ≥ 0.

### Warnings the book gives
- Do not apply the zero-sum reasoning to games that are not zero-sum.
- The value to the column player is the negative of the value to the row player.
- A play-safe answer is a strategy, not a pay-off.
- A line can lie wholly above the lower boundary without its column being dominated (p15).

### Printed defects
- C6-D1 (p11, WE6.7c): the third reason given for not discarding a column is reversed for the column player; the conclusion stands.
- C6-D2 (p14, WE6.11): the sketched line 5 − 2p ends near 2.6 at p = 1 instead of 3, so the crossing looks near 0.73 rather than 0.8. The working is correct.
- C6-D3 (p9, Ex6A Q8): pair (P, E) is (−6, 2), breaking the constant total. Ex6B Q7 suggests (−2, 6) was meant (J). The play-safe values (−4 and 3) are unaffected.
- C6-D4 (p9, Ex6A Q6b): "play-offs" for pay-offs.
- C6-D5 (p15, WE6.12): "more than" the value should be "at least" the value.
- C6-D6 (p3): grammatical slip in the key point on pay-off matrices.
- C6-D7 (pp23-24): the checklist describes dominance only in its strict form, unlike the section (p11 onwards).
- Wording notes (J): one margin tip speaks of the maximum being on the "upper boundary" of the feasible region where elsewhere it is the lower boundary of the lines; WE6.7a calls a strategy possibly "a winning strategy" when the player never wins with it.

### Outside the specification (J)
- Sorting games into two-person simultaneous ones or not (WE6.1) and discussion of games that are not zero-sum are background.
- Carrying out a mixed strategy with random numbers is context.
- Use of a Simplex package is a calculator or software route, not an exam method.

## H6 (Hodder)

### Sequence
1. Pay-off matrices (pp90-91): matching pennies; zero-sum; player 1's viewpoint; the other player's matrix.
2. Play-safe (pp91-93): best worst outcome; row minima and column maxima; stable solution; value. Exercise 6.1 (6).
3. Dominated strategies (pp94-95), by example; repeated reduction can reach a single cell. Exercise 6.2 (5).
4. Optimal mixed strategies (pp95-100): two expectation lines, make the lower one as high as possible; player 2; three-option player 2; swapping roles when player 1 has many rows. Exercise 6.3 (6).
5. Converting to linear programming (pp100-104): value as a variable, objective v − k, slack variables, Simplex. Exercise 6.4 (8).
6. Learning outcomes and key points (p105). No labelled activities.

### Definitions and notation
- From p92 on only player 1's matrix is written (margin note; Section 2 starts with both players' matrices).
- Value of the game: player 1's pay-off under the solution.
- A player with a dominated strategy will never use it.
- Mixed-strategy answers should end by stating the probabilities, and say that a dominated strategy is never used (p99 margin notes).
- An n×2 game cannot give player 1's probabilities with one variable; solve from the other side first.

### Printed defects
- H6-D1 (pp101-102): the "swapped" game (Table 6.33) is a plain transpose of Table 6.24 with no sign change; its value is 2/3 (rows 2/3, 0, 1/3; columns 2/3, 1/3), not 1/2. Properly swapped the value would be −1/2. The programme on p102 therefore gives 2/3.
- H6-D2 (p103, Table 6.38): the s3 entry in two rows of the final tableau prints 0 and should be 17/5.
- H6-D3 (p102): a statement that λ and p are all positive should name λ and μ.
- H6-D4 (p95, Ex6.2 Q5): the question is trivial as printed: column C dominates column A whatever x is.
- H6-D5 (p104, Ex6.4 Q6): the scores given (3-2, 1-0, 1-1) have totals 5, 1 and 2, so the game is not zero-sum as scored. Score differences give the usual rock-paper-scissors matrix (J).
- H6-D6 (p102, minor): the general linear programme lists only p1, p2, p3 ≥ 0 and leaves out v ≥ 0, which p101 says is needed and Example 6.6 writes; its objective is a small p, the letter used for the probabilities.
- Imprecision (J): pp95 and 105 tie mixed strategies to matrices that are 2×n or n×2. Any game without a stable solution needs them; only the graphical method is limited to two lines of play.

### Limits to note
- Removing a weakly dominated strategy can remove other optimal strategies: in Ex6.2 Q1 a weakly dominated row still appears in an optimal mixture (1/3, 0, 2/3). The book does not mention this.

### Outside the specification (J)
- A margin note explaining the name saddle point from surfaces in 3D geometry, and the matching-pennies opening, are background.

## O14 (Oxford 14.2-14.3)

### Sequence
1. 14.2 (pp444-451): card game; zero-sum; A's and B's matrices; play-safe; unstable and stable solutions; value; saddle point; dominance; a five-step strategy (p450). Examples 1-3, Exercises 14.2A (13 rows in cases.md) and 14.2B.
2. 14.3 (pp452-461): why safe play fails; expectation; v ≤ each expectation and maximise; graph; the column player; a six-step strategy (p458); 2×n and n×2 games. Examples 1-4, Exercises 14.3A and 14.3B.
No answers are printed; an answer sheet is referred to.

### Definitions and notation
- Zero-sum: the gains made by the two players on each play add to zero.
- Stable solution: neither player gains by leaving play-safe; test is maximum of row minima = minimum of column maxima.
- Value: pay-off to the row player when both use their best strategy.
- Dominance: row i dominates row j if every entry of row i is at least that of row j; column i dominates column j if every entry is at most that of column j.
- Expectation: sum of pay-off × probability.
- Graphs: v against p (or q) on 0 to 1 with a second vertical axis at 1; a band shades the rejected side of each line.

### Printed defects
- O14-D1 (p447, Example 1 solution): "row maxima" for column maxima.
- O14-D2 (p448 margin): the claim that dominance always reduces a stable game to its saddle cells is false (counterexample above).
- O14-D3 (p450, strategy step 3): "row maxima" for column maxima.
- O14-D4 (p456): the margin note beside Example 2 uses the expressions and value of Example 1.
- O14-D5 (p458 text, p459 and p460 margins): "only two strategies are used" is not general.
- O14-D6 (p459, Example 4): one working line prints −q + 3(1 − q); it should be −q + 4(1 − q). The result 4 − 5q is right.
- O14-D7 (p461, 14.3B Q3): the stem speaks of A playing A1 and A2 with probabilities p1 and p2, but the only optimal strategy is (1/2, 0, 1/2). It needs p3 = 1 − p1 − p2, not stated.
- O14-D8 (minor): extra closing brackets in two p454 lines; the pronouns for A and B on p452 reverse those of p445; the graph lines on p460 are labelled v where the text uses V.
- O14-D9 (p445, added at synthesis): the card game used to introduce play-safe is unstable (maximin 1, minimax 3, value 13/7), but the text calls the play-safe outcome 1 its value. p446 goes on to show that it is unstable. The same kind of slip as O30-D1.

### Gaps (J)
- 14.2B Q1 asks to "analyse" games that are unstable before mixed strategies have been taught; Q1c needs linear programming and Q1e has no dominance at all, so their mixed solutions are A level work.

### Outside the specification, and level flags
- 14.2B Q3 and 14.3B Q4 are flagged "Full A Level" by the book. Their content is DF1-DF5 (J), so the flag is the book's course split, not the specification's.
- 14.3B Q3 (p461) carries no flag but asks for the inequalities of a 3 × 3 game, which is DF6 (A level) work.
- 14.3B Q4 d-f, the whole family of optimal strategies for B, goes beyond finding one optimal strategy (J).

## O30 (Oxford 30.2)

### Sequence
Recap of zero-sum games, play-safe, stable solutions and expectation (pp921-922); when Simplex is needed and adding a constant; Example 1 with all three probabilities, Example 2 with one eliminated (pp922-925); Exercise 30.2A; an eight-step strategy (p926): matrix, dominance, check instability, formulate, slacks, iterate until the objective row has no negative entry, read off, answer in context; Examples 3 and 4 (pp927-930); Exercise 30.2B (p931). No answers are printed.

### Definitions and notation
- Maximise P = v subject to v ≤ A's expected pay-off against each column, sum of probabilities ≤ 1, all ≥ 0.
- The sum is written as ≤ 1 so that a slack variable can be added; the slack ends at zero (J: certain only when the value after adding the constant is positive; see roadmap 2.9).
- B's strategy is found by setting B's expectation against each row of A equal to the value to B.

### Printed defects
- O30-D1 (p921): an unstable game's play-safe outcome is called its value.
- O30-D2 (p924, Example 1): "never play A2" is false. The final tableau has a zero in the objective row under p2, which is not in the basis: the sign of other optimal solutions, not remarked on.
- O30-D3 (p924, Example 2): the constraint p1 + p2 ≤ 1 is missing. The answer is unaffected here.
- O30-D4 (p928, Example 3): the conclusion names A2 where A1 is meant. There is also a second optimal strategy, (1/2, 1/2, 0).
- O30-D5 (p930, Example 4): in rows R16 and R17 the s2 entry prints −1/4 and should be 1/4; the next tableau is correct.
- Notation (minor): row labels such as "R6/4" and "R24/2" are set so that they can read as R times a fraction (pp925, 930).

### Warnings (J)
- Example 1 sets all three of B's equations to equalities, including the row A does not use. Only rows used with positive probability must be equal to the value; an unused row need only not do better for A. It happens to work here.
- "More than two strategies means Simplex" (p922) is too strong: an n×2 game can be graphed from the column player's side (O14 pp459-460), and dominance may reduce a larger one first.
- Example 4 does not check for stability, though the book's strategy says to; the game is in fact unstable.

### Outside the specification (J)
- 30.2B Q4 treats the weather as an opponent. The matrix and mixed strategy are in scope; judging the assumptions is extension discussion.

## What no book covers well (J)
- Saying when an optimal strategy is not unique, and how the graph or the final tableau shows it: no book teaches this in its text, although O14 14.3B Q4 (p461) sets it as an exercise.
- That removing weakly dominated strategies keeps the value but may lose optimal strategies.
- Checking a proposed mixed strategy against every strategy of the opponent, including the ones removed.
