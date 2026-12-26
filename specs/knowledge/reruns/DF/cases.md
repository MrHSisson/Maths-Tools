# DF textbook cases

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

Sources: C6 (Cambridge ch.6, PDF pages 1-29), H6 (Hodder ch.6), O14 (Oxford 14.2-14.3), O30 (Oxford 30.2). Page numbers for C6 are PDF pages; for the others see the section heading. Every row is one worked example, activity or exercise question; no rows are merged. Textbook questions carry no marks. "Found" is this pass's own solution (by hand and by script with exact fractions); for worked examples it says whether the printed working agrees. Defect codes are listed in books-notes.md. Matrices are written row by row, rows separated by " / ", entries are the row player's pay-off unless a pair is shown. Clause numbers are a judgement (J). "A level" marks DF6 (not in the AS specification).

## C6 (Cambridge)

### Section 1: games with stable solutions

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C6 before-you-start Q1 p2 | DF5 | E ≤ 5−2p, E ≤ 1+3p, 0 ≤ p ≤ 1 | Graph and find maximum feasible E | Linear programming recall | Same lines reused in WE6.11 | p = 4/5, E = 17/5. No answer printed here |
| C6 WE6.1 p3 | DF1 | Five named games | Which are two-person simultaneous-play games | Definition KP6.1 | Only classification item in the chapter | Agrees: only rock-paper-scissors |
| C6 WE6.2 p3-4 | DF1 | Rock-paper-scissors, winner 2, loser 0, draw 1 each | Construct the pay-off matrix | Entries as pairs (row score, column score) | Not zero-sum as scored | Agrees |
| C6 WE6.3 p4 | DF1 | Matrix of WE6.2 | a Show how to make it zero-sum; b write the matrix | Total is 2 in every cell | Constant-sum to zero-sum by each paying 1 | Agrees: 0 −1 1 / 1 0 −1 / −1 1 0 |
| C6 WE6.4 p4-5 | DF2 | Rows X,Y,Z, columns P,Q,R: −2 0 −1 / 7 −2 3 / −3 −1 4 | Is there a best strategy for either player | Zero-sum | Open discussion (optimist or pessimist) leading to play-safe | Agrees: none |
| C6 WE6.5 p5-6 | DF2 | Matrix of WE6.4 | a Play-safe strategies; b effect if A knows B plays safe; c the reverse | Two play-safe rows | Tie for row play-safe (X and Y) | Agrees: A X or Y, B Q; maximin −2, minimax 0; b A plays X; c depends on which A uses |
| C6 WE6.6a p6-7 | DF3 | P,Q by X,Y: 3 4 / −2 2 | Is the game stable | Row maximin = column minimax | Stable | Agrees: value 3, (P,X) |
| C6 WE6.6b p6-7 | DF3 | X,Y by A,B,C: −3 5 −4 / 4 −1 2 | As above | - | Unstable, 2×3 | Agrees: maximin −1, minimax 2 |
| C6 WE6.6c p6-8 | DF3 | S,T by J,K: 0 5 / 2 1 | As above | - | Unstable, 2×2 | Agrees: 1 and 2 |
| C6 WE6.6d p6-8 | DF3 | Rock-paper-scissors 3×3 | As above | - | Every row and column is play-safe | Agrees: −1 and 1 |
| C6 Ex6A Q1 p8 | DF1 | Row player X,Y by column player X,Y: 1 −3 / −3 1 | Column player's score when row player X, column player Y (multiple choice) | Zero-sum | Sign change for column player | D: 3 |
| C6 Ex6A Q2 p8 | DF2 | Row player P,Q by column player R,S: −1 2 / 3 −4 | Row player's play-safe strategy | - | - | P |
| C6 Ex6A Q3 p8 | DF2 | As Q2 | Column player's score if both play safe | - | Column player's score is the negative | Column player S, entry 2, column player wins −2 |
| C6 Ex6A Q4 p8-9 | DF1 | Pairs, A,B,C by W,X: (2,3) (−1,6) / (−2,7) (3,1) / (5,−1) (0,4) | Explain why it cannot be made zero-sum | - | Totals differ | Totals are 5,5 / 5,4 / 4,4: not constant |
| C6 Ex6A Q5 p9 | DF3 | X,Y by P,Q,R: 4 −1 0 / −1 −3 2 | Prove stable | - | Proof wording | maximin = minimax = −1 at (X,Q) |
| C6 Ex6A Q6 p9 | DF1 | Cards 1,4,6 against 2,3,5; larger card scores its value, other scores the difference | a Matrix of pairs; b show totals not constant | Context to construct | Not convertible to zero-sum | (1,2) (2,3) (4,5) / (4,2) (4,1) (1,5) / (6,4) (6,3) (6,1); totals 3,5,9 / 6,5,6 / 10,9,7. Defect C6-D4 |
| C6 Ex6A Q7 p9 | DF2 | Row player A,B,C by column player D,E,F: −3 1 5 / 6 −2 0 / 1 4 −3 | Play-safe strategies | - | 3×3 | Row player B, column player E; maximin −2, minimax 4 |
| C6 Ex6A Q8 p9-10 | DF1, DF3 | Row player P,Q,R by column player A-E, pairs; said to be convertible to zero-sum | a Zero-sum matrix for row player; b stable or not | Every pair should total the same | 3×5 constant-sum | Printed pair at (P,E) totals −4, the other 14 total 4: the claim is false (defect C6-D3). Reading (P,E) as (−2,6), which matches the matrix of Ex6B Q7 (J), subtract 2: 3 −2 4 0 −4 / −4 1 −2 3 5 / 1 3 0 −4 −2; unstable, −4 and 3 |
| C6 Ex6A Q9 p10 | DF3 | X,Y,Z by P,Q,R: 2 −3 x / −1 x 2 / 0 x −2 | Values of x giving a stable game | Unknown entry appears three times | Answer is an interval | −3 ≤ x ≤ −1 (value x) |

### Section 2: mixed strategies

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C6 WE6.7 p11 | DF4 | W,X,Y,Z by P,Q,R: 5 −4 0 / −2 0 −1 / 7 −2 3 / −3 −1 4 | a Why X can still be best; b a row A never plays; c a column B never plays | Dominance | Explanation parts | a, b agree (Y dominates W). c answer "no" is right but its third reason is reversed (defect C6-D1) |
| C6 WE6.8 p12 | DF4 | Matrix of WE6.7 | Reduce by dominance | - | Delete one row | Agrees: rows X,Y,Z |
| C6 WE6.9 p12 | DF5 | Row player P,Q by column player X,Y: −1 5 / 2 −3; row player tosses a fair coin | a row player's expected score against X, Y; b column player's choice | Given probabilities | Expectation before optimising | Agrees: 1/2, 1; column player X |
| C6 WE6.10 p13 | DF5 | WE6.9 with P played with probability p | a Expectations; b values of p favouring X; c best p and value | 0 ≤ p ≤ 1 | Inequality part b | Agrees: 2−3p, 8p−3; p < 5/11; p = 5/11, value 7/11 |
| C6 WE6.11 p14 | DF5 | P,Q by S,T: 3 4 / 5 1 | Optimal mixed strategy for rows | 2×2, graph sketch | Random-number implementation shown | p = 0.8 agrees (value 17/5, not stated); printed sketch mis-drawn (defect C6-D2) |
| C6 WE6.12 p14-15 | DF5 | P,Q by W,X,Y,Z: −3 0 −2 4 / 5 −4 −1 −6 | Optimal mixed strategy for rows | 2×4, four lines | Optimum on the lower boundary at X and Y | Agrees: p = 3/5, value −8/5 (see defect C6-D5 on the commentary) |
| C6 WE6.13 p16 | DF5 | WE6.9 game with value 7/11 known | Column player's optimal strategy | Uses value = −7/11 for columns | One equation only is needed | Agrees: X 8/11, Y 3/11 |
| C6 WE6.14 p16-17 | DF5 | WE6.12 game | Optimal mixed strategy for columns | Only X and Y used | Columns off the optimum get 0 | Agrees: X 1/5, Y 4/5, value 8/5 to columns |
| C6 WE6.15 p18 | DF6 (A level) | P,Q,R by X,Y: 2 5 / −3 1 / 4 −2 | Initial simplex tableau for rows | Add 3; M = m − 3 | 3×2; solver answer quoted | Agrees: p = (2/3, 0, 1/3), M = 8/3. Q is dominated by P (not used) |
| C6 WE6.16 p18-19 | DF6 (A level) | WE6.12 game | Initial simplex tableau for columns | Negate, then add 5 | Column player formulation | Agrees: (0, 0.2, 0.8, 0), M = 1.6 |
| C6 WE6.17 p19-20 | DF6 (A level) | P,Q,R by W,X,Y,Z: −3 0 −2 4 / 5 −4 −1 −6 / −5 2 8 3 | Initial simplex tableau for rows | Add 6 | 3×4, five constraints | Agrees: (1/12, 5/12, 1/2), m = 16/3, M = −2/3 |
| C6 Ex6B Q1 p20 | DF4 | P-S by X,Y,Z: −6 0 2 / 5 8 1 / −3 4 3 / 2 −1 4 | Which row dominates which | - | - | R dominates P |
| C6 Ex6B Q2 p20 | DF5 | Row player's expectations 5p−3 and 1−3p | Optimal p | No matrix given | Starts from the expressions | p = 1/2, value −1/2 |
| C6 Ex6B Q3 p20-21 | DF6 (A level) | A,B,C by X,Y: −4 5 / 6 −3 / −1 2 | Write an adjusted matrix before LP | No formulation wanted | Shift step only | Add 4: 0 9 / 10 1 / 3 6 (any constant of at least 4) |
| C6 Ex6B Q4 p21 | DF5 | P,Q by X,Y: 1 −4 / −2 6 | A's expectation when B plays X | P with probability p | One expression | 3p − 2 |
| C6 Ex6B Q5 p21 | DF4 | X,Y by P,Q,R: −1 0 6 / −4 3 −5 | Show it reduces by dominance | - | Column dominance | P dominates Q (lower in both rows) |
| C6 Ex6B Q6 p21 | DF5 | P,Q by X,Y: 2 −6 / −1 8 | B's expectations when A plays P, Q | X with probability p | Column player: signs reversed | 6 − 8p, 9p − 8 |
| C6 Ex6B Q7 p21 | DF4 | Row player P,Q,R by column player A-E: 3 −2 4 0 −4 / −4 1 −2 3 5 / 1 3 0 −4 −2 | Does column D dominate any column | Reason required | Answer is no | D is not lower than or equal to A, B, C or E in every row |
| C6 Ex6B Q8 p22 | DF5 | Row player P,Q by column player X,Y,Z: 0 −2 3 / 2 5 −1 | a row player's strategy; b row player's long-run score; c column player's | 2×3 | Both players' values | P 1/2, Q 1/2; 1; −1 |
| C6 Ex6B Q9 p22 | DF6 (A level) | P,Q,R by X,Y,Z: −2 1 3 / 3 0 −1 / 0 −4 2 | a Initial tableau for rows; b solve | Add at least 4 | Full solve | add 4: m ≤ 2p1+7p2+4p3, 5p1+4p2, 7p1+3p2+6p3; p = (1/2, 1/2, 0), value 1/2 |
| C6 Ex6B Q10 p22 | DF6 (A level) | P,Q,R by X,Y,Z: 3 −2 −4 / −4 2 5 / 1 0 −1 | a Initial tableau for columns; b solve | Negate, add at least 5 | Column player | add 5: m ≤ 2q1+7q2+9q3, 9q1+3q2, 4q1+5q2+6q3; q = (6/11, 0, 5/11), value −1/11 to columns |
| C6 Ex6B Q11 p22-23 | DF1, DF3, DF6 (A level) | Six cards; row player holds 3,4,6 and column player 1,2,5; scoring rule in words; printed final tableau | a Show not stable; b initial tableau for row player; c read the strategy | Matrix must be built | Only item giving a final tableau to read | Matrix −2 −1 2 / −3 −2 1 / 3 2 −1; maximin −1, minimax 2; add 3; card 3 1/2, card 6 1/2, value 1/2; printed tableau checks. column player's optimum is not unique (not asked) |

### Mixed practice 6

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C6 MP Q1 p25 | DF2 | X,Y,Z by A,B,C: 4 −3 2 / −1 5 0 / 1 0 −4 | Row play-safe (multiple choice) | - | "No play-safe strategy" distractor | B (row Y) |
| C6 MP Q2 p25 | DF5 | P,Q by S,T: 2 −5 / −4 6 | Expectation when columns play S (multiple choice) | P with probability p | - | C: −4 + 6p |
| C6 MP Q3 p25 | DF3, DF2 | Row player X,Y,Z by column player A-D: −6 4 −2 7 / 5 −3 1 −2 / −3 −2 6 −5 | a Prove not stable; b play-safe strategies | 3×4 | - | maximin −3, minimax 4; row player Y, column player B |
| C6 MP Q4 p25-26 | DF4 | Row player P,Q,R by column player P,Q,R: 6 2 −1 / 3 −5 2 / −4 2 −3 | a Why row player never plays R; b reduce | - | R is only weakly dominated by P (tie in column Q) | P at least as good as R everywhere |
| C6 MP Q5 p26 | DF5 | P,Q by X,Y: 6 −4 / −3 9 | a B's expectations; b B's strategy | Column player | - | 4 − 10p, 12p − 9; X 13/22, value −21/11 to B |
| C6 MP Q6 p26 | DF5 | Matrix of MP Q4 | a row player's strategy; b column player's | Uses the reduction of Q4 | Two-stage | Row player P 7/10, Q 3/10; column player (0, 3/10, 7/10); value −1/10 |
| C6 MP Q7 p26 | DF6 (A level) | P,Q,R by W-Z: 3 −4 2 −1 / −5 2 3 −2 / −2 1 −5 3 | Initial simplex tableau for rows | Add at least 5 | 3×4 | add 5: m ≤ 8p1+3p3, p1+7p2+6p3, 7p1+8p2, 4p1+3p2+8p3 |
| C6 MP Q8a p26-27 | DF3, DF2 | Row player A1-A4 by column player B1-B3: −6 −1 −5 / 5 2 −3 / −5 4 −4 / 2 1 −4 | i Show stable; ii play-safe; iii value for column player | Marked as an AQA 2012 question | Value asked for the column player | (A2,B3), value −3 to row player, 3 to column player |
| C6 MP Q8b p27 | DF4, DF5 | Row player R1,R2 by computer C1-C3: 3 4 −3 / −2 −1 5 | i Column never played; ii expectations; iii best p; iv value | 2×3 after dominance | - | C2 (C1 better); 5p−2, 5−8p; p = 7/13; 9/13 |
| C6 MP Q9 p27 | DF1, DF2, DF4, DF5 | Row player R1-R3 by column player C1-C3: −2 −6 −1 / −5 2 −6 / −3 3 −4 | a Define zero-sum; b column player's play-safe with reason; c i reduce to 2×3; ii row player's mixed strategy | Marked as AQA 2012 | Three lines; optimum is not where the two "obvious" lines cross | Column player C1; R3 dominates R2; R1 3/5, R3 2/5, value −12/5 |
| C6 MP Q10 p27-28 | DF6 (A level) | Row player P,Q,R by column player A,B,C: −2 1 3 / 4 −1 0 / 2 −2 2 | a LP formulation; b value of game | - | Value asked, not strategy | add 2: m ≤ 6p2+4p3, 3p1+p2, 5p1+2p2+4p3; value 1/4, p = (5/8, 3/8, 0); column C is dominated by B |
| C6 MP Q11 p28 | DF5 | Row player A,B,C by column player D,E,F: 2 3 −4 / −1 0 2 / −2 5 1; optimum a = 1/3, b = 2/3, c = 0 given | a Expectations in a,b,c; b eliminate c; c value; d column player's strategy | 3×3 with the row optimum given | Recovering the column strategy | 2a−b−2c, 3a+5c, −4a+2b+c; 4a+b−2, 5−2a−5b, 1−5a+b; value 0; D 2/3, F 1/3 |
| C6 MP Q12 p28 | DF6 (A level) | Row player A-D by column player E,F,G: −2 3 0 / 1 −1 1 / 3 −2 2 / −1 1 0; b = d = 0 given | a LP formulation; b a and c; c column player's strategy | 4×3 | Player on rows has 4 strategies | add 2: m ≤ 3b+5c+d, 5a+b+3d, 2a+3b+4c+2d; a = c = 1/2, value 1/2; E 1/2, F 1/2 |
| C6 MP Q13 p29 | DF6 (A level) | A 3×4 game | Number of rows and columns of the initial tableau | Rows player | Structure only | 6 rows and 11 columns (M, m, 3 probabilities, 5 slacks, value column), header not counted |
| C6 MP Q14 p29 | DF3, DF2, DF4, DF5 | P,Q,R by A,B,C: 12 −6 x / x −2 18 / 7 15 0 | a i maximin and minimax; ii never stable; iii why C is never play-safe; b i x making P dominated; ii rows strategy; iii columns strategy | Unknown entry | Hardest item: piecewise minimax | maximin 0; minimax 12 (x ≤ 12), x (12 to 15), 15 (x ≥ 15); C's maximum is at least 18; P dominated by Q for 12 ≤ x ≤ 18 (weakly at the ends); Q 3/7, R 4/7; A 0, B 18/35, C 17/35; value 54/7 |

Activities: C6 has none labelled as such. Exercise totals: Ex6A 9, Ex6B 11, Mixed practice 14; worked examples 17; one before-you-start question.

## H6 (Hodder)

Page numbers are the printed ones (90-105); PDF page 1 is printed page 90. Rows are player 1. No answers to the exercises are printed in the extract.

### Sections 1-2: pay-off matrices and play-safe strategies

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H6 Ex6.1 Q1 p93 | DF1 | A,B by A,B,C: 2 0 1 / −1 3 −4 | i Player 2's matrix; ii most player 2 can win; iii most they can lose | Transpose and reverse signs | Matrix from the other side | Rows A,B,C of player 2: −2 1 / 0 −3 / −1 4; win 4; lose 3 |
| H6 Ex6.1 Q2 p93 | DF2 | A,B,C square: 0 1 1 / −1 5 2 / 4 −2 −3 | i Outcome if both play safe; ii player 2 hears player 1's intention; iii the reverse | - | Exploiting a known play-safe | (A,C): 1; then (A,A): 0; then (B,C): 2 |
| H6 Ex6.1 Q3 p93 | DF3 | 4×3: 4 −1 2 / 0 −3 −2 / −3 −2 6 / −5 −4 3 | Show a stable solution and value | - | - | (A,B), value −1 |
| H6 Ex6.1 Q4(i) p93 | DF2 | 1 −1 / 2 0 | Play-safe strategies | - | Sizes vary across i-iv | B and B |
| H6 Ex6.1 Q4(ii) p93 | DF2 | 3 2 0 1 / 1 −2 −1 0 | As above | - | 2×4 | A and C |
| H6 Ex6.1 Q4(iii) p93 | DF2 | −2 1 4 / 0 2 −1 / 3 −3 0 | As above | - | 3×3 | B and B |
| H6 Ex6.1 Q4(iv) p93 | DF2 | 1 3 / 2 0 / 4 −1 | As above | - | 3×2 | A and B |
| H6 Ex6.1 Q5 p93 | DF3 | Matrices of Q4 | Stable solutions and values | - | - | (i) (B,B) value 0; (ii) (A,C) value 0; (iii), (iv) none |
| H6 Ex6.1 Q6 p93 | DF3 | 2×2: a b / d c with a < b < c < d | Show a stable solution exists | Algebraic | General proof | (B,B), value c |

### Section 3: dominated strategies

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H6 Ex6.2 Q1 p94 | DF4 | 3×4: 2 1 3 3 / 0 0 −1 0 / 1 1 0 0 | Options i player 1 and ii player 2 should never choose | Weak dominance needed for part of it | Iterated reduction to 1×1 | A over B (strict) and C (weak); then column B alone. Never: player 1 B, C; player 2 A, C, D; value 1. (1/3, 0, 2/3) is also optimal for player 1 although C is weakly dominated |
| H6 Ex6.2 Q2 p94 | DF4 | Matrices of Ex6.1 Q4 | Dominated strategies and reduced matrix | - | Some do not reduce | (i) to 1×1 (B,B); (ii) to 1×1 (A,C); (iii) and (iv) no dominance |
| H6 Ex6.2 Q3 p95 | DF3, DF4 | 3×5: 1 0 −1 2 3 / 1 2 0 1 2 / 2 1 −1 4 3 | i Stable solution without reducing, value; ii reduce fully | - | Order of the two methods fixed | (B,C), value 0; reduces to 1×1 |
| H6 Ex6.2 Q4 p95 | DF4, DF3 | 5×4: 2 −1 0 4 / 0 6 2 2 / 4 0 1 1 / 1 −3 −1 2 / −2 3 1 −3 | Reduce fully and show no stable solution | - | Largest reduction | Remove rows D, E, then column D (weak, by C), then row A (by C): 2×3, rows B, C: 0 6 2 / 4 0 1; maximin 0, minimax 2 (value 8/5, rows B 3/5, C 2/5) |
| H6 Ex6.2 Q5 p95 | DF4 | 2×3: 2 x 1 / 1 4 0 | For which x can it be reduced | Unknown entry | Trivial as printed | Column C dominates column A for every x, so always (defect H6-D4); C also dominates B when x ≥ 1 |

### Section 4: optimal mixed strategies

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H6 E6.1 p95 | DF3 | 1 2 / 3 −1 (the reduced Table 6.23) | Stable solution or not | - | Lead-in to E6.2 | Agrees: 1 and 2 |
| H6 E6.2 p97 | DF5 | Table 6.23 | Required p for player 1 | - | Equate two lines | Agrees: p = 0.8, value 1.4 |
| H6 E6.3 p97-98 | DF5 | Same game | Player 2's probabilities and expected pay-off | Signs reversed | Column player | Agrees: q = 0.6, −1.4 |
| H6 E6.4 p98-99 | DF5 | 0 −1 2 / 2 3 −2 | Expressions for three options and draw the lines | No dominance | 2×3 graph; value read from two of three lines | Agrees: 2−2p, 3−4p, 4p−2; p = 5/8, value 1/2 |
| H6 E6.5 p99 | DF5 | Same game | Player 2's probabilities | Uses value from E6.4 | Two unknowns q, r, third 1−q−r | Agrees: q = 0, r = 1/2 |
| H6 Ex6.3 Q1 p100 | DF3, DF5 | 3 2 / 1 4 | Show unstable; value by mixed strategy | - | - | maximin 2, minimax 3; p = 3/4, value 5/2 |
| H6 Ex6.3 Q2 p100 | DF4, DF5 | 4×2: 1 2 / 3 0 / −1 0 / −1 4 | i Choices never made; ii value | More than two rows | n×2 | C is dominated (by A strictly, by B and D weakly); value 3/2; player 2 (1/2, 1/2); player 1 not unique, e.g. (3/4, 1/4, 0, 0) or (0, 5/8, 0, 3/8) |
| H6 Ex6.3 Q3(i) p100 | DF5 | 1 4 / 5 3 | Value for player 1 | - | 2×2 | 17/5 |
| H6 Ex6.3 Q3(ii) p100 | DF5 | −1 2 5 / 9 7 3 | As above | - | 2×3 | 4 |
| H6 Ex6.3 Q3(iii) p100 | DF5 | −1 5 / 2 4 / 7 3 | As above | - | 3×2 | 19/5 |
| H6 Ex6.3 Q4 p100 | DF5 | 3 −1 / 2 4 | Both strategies and graph from player 1's side | Graph required | - | p = 1/3, q = 5/6, value 7/3 |
| H6 Ex6.3 Q5 p100 | DF5 | 5 2 −3 / −1 4 6 | Value | - | 2×3 | 9/5 (p = 7/15) |
| H6 Ex6.3 Q6 p100 | DF4, DF5 | 4 3 2 / −2 1 4 / 2 1 5 | Both strategies and value | 3×3 that reduces | Dominance then 2×2 | C over B (weak), then column B over A; player 1 (4/5, 0, 1/5), player 2 (0, 3/5, 2/5), value 13/5 |

### Section 5: linear programming (DF6, A level)

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| H6 E6.6 p102-103 | DF6 (A level) | 1 2 / 3 −1 | Value by the Simplex method | Add 2; full tableaux shown | Full Simplex iterations printed | Value 7/5 and p agree; two final-tableau entries misprinted (defect H6-D2) |
| H6 Ex6.4 Q1 p104 | DF6 (A level) | 1 3 / 2 0 / 4 −1 | Formulate the LP | Entries made positive | 3×2 | add 2: v ≤ 3p1+4p2+6p3, v ≤ 5p1+2p2+p3, sum ≤ 1, P = v−2 (value 13/7) |
| H6 Ex6.4 Q2 p104 | DF6 (A level) | 3 2 / 1 4 | Value by Simplex | No shift needed | - | 5/2 |
| H6 Ex6.4 Q3 p104 | DF6 (A level) | Matrices of Ex6.3 Q3 | Values by Simplex | - | Three games | 17/5; 4; 19/5 |
| H6 Ex6.4 Q4 p104 | DF6 (A level) | −2 −1 / −3 0 / 1 −2 | Formulate and write the initial equations | Add at least 4 for positive entries | Negative entries | add 4: v ≤ 2p1+p2+5p3, v ≤ 3p1+4p2+2p3, P = v−4 (value −1, p = (0, 1/2, 1/2)) |
| H6 Ex6.4 Q5 p104 | DF6 (A level) | 4 −3 / −1 2 | Initial tableau | Add at least 4 | 2×2 | add 4: v ≤ 8p1+3p2, v ≤ p1+6p2 (value 1/2) |
| H6 Ex6.4 Q6 p104 | DF1, DF5 | Rock-paper-scissors with scores 3-2, 1-0, 1-0 and 1-1 draws | Construct a matrix; best strategy for each | Scores are not constant-sum | Matrix built from score differences (J) | With differences: standard matrix, each option 1/3, value 0. Totals are 5, 1 and 2, so the game is not zero-sum as scored (defect H6-D5) |
| H6 Ex6.4 Q7 p104 | DF3 | 3×2: 2 x / 0 3 / 1 2 | x giving a stable solution | Unknown entry | - | x ≥ 2 (value 2) |
| H6 Ex6.4 Q8 p104 | DF1, DF2 | Board game: win is the highest common factor of the two numbers chosen from 24, 30, 45 | i Play-safe numbers and row player's win; ii expected win if column player chooses at random | Matrix must be built | Context with a random opponent | 24 6 3 / 6 30 15 / 3 15 45; row player 30, column player 24, win 6; expected 17 keeping 30 (21 by switching to 45) |

Activities: H6 has no labelled activities; the matching-pennies box on p90 is an unnumbered introduction with no question. Totals: worked examples 6; exercise questions Ex6.1 6, Ex6.2 5, Ex6.3 6, Ex6.4 8.

## O14 (Oxford 14.2-14.3)

Page numbers are the printed ones (444-461; PDF page + 443). The book prints no answers to its exercises.

### 14.2 Zero-sum games

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| O14 14.2 E1 p446-447 | DF2, DF3 | 8 6 9 6 / 4 3 −2 2 / 10 −1 1 5 | Show stable; find value | 3×4 | Two column play-safe strategies | Agrees: value 6, A1 with B2 or B4. Printed concluding line says row maxima (defect O14-D1) |
| O14 14.2 E2 p448 | DF4, DF3 | 5 3 3 / −2 7 −1 | Reduce by dominance; strategies and value | 2×3 | Reduction goes all the way to 1×1; uses weak dominance | Agrees: column 3 over column 2, then row 1 over row 2, then column 3 over column 1; (A1,B3), value 3 |
| O14 Ex14.2A Q1a p449 | DF2, DF3 | 5 3 9 / 4 7 6 / 2 4 5 | Play-safe, stable or not, value | 3×3 | Unstable | A A2, B B1; maximin 4, minimax 5 |
| O14 Ex14.2A Q1b p449 | DF2, DF3 | 9 −2 3 / −1 −4 2 / 4 6 3 | Play-safe, stable or not, value | 3×3 | Stable | Value 3 at (A3,B3) |
| O14 Ex14.2A Q1c p449 | DF2, DF3 | 6 −1 4 / −1 −3 5 | Play-safe, stable or not, value | 2×3 | Stable, negative value | Value −1 at (A1,B2) |
| O14 Ex14.2A Q1d p449 | DF2, DF3 | −1 3 / 2 7 / 6 −2 | Play-safe, stable or not, value | 3×2 | Unstable | A A2, B B1; 2 and 6 |
| O14 Ex14.2A Q1e p449 | DF2, DF3 | 4 −2 5 9 / 2 1 3 5 / 3 −1 −8 4 | Play-safe, stable or not, value | 3×4 | Stable | Value 1 at (A2,B2) |
| O14 Ex14.2A Q1f p449 | DF2, DF3 | 3 2 7 10 / 5 5 7 8 / −3 2 −5 6 | Play-safe, stable or not, value | 3×4 | Two saddle points | Value 5 at (A2,B1) and (A2,B2); B may play B1 or B2 |
| O14 Ex14.2A Q2 p449 | DF1 | Game 1d: −1 3 / 2 7 / 6 −2 | Write player B's pay-off matrix | Zero-sum | Transpose and change signs | Rows B1, B2; columns A1-A3: 1 −2 −6 / −3 −7 2 |
| O14 Ex14.2A Q3a p449 | DF4, DF3 | −1 2 / 2 3 / 4 −2 | Reduce by dominance; strategies and value if stable | 3×2 | One row removed | A2 over A1: 2 3 / 4 −2; unstable (mixed value 16/7, not asked) |
| O14 Ex14.2A Q3b p449 | DF4, DF3 | 4 −1 4 / −1 −3 −4 | Reduce by dominance; strategies and value if stable | 2×3 | Reduces to one cell | A1 over A2, then B2 over B1 and B3 (B3 weak against B1); stable, (A1,B2), value −1 |
| O14 Ex14.2A Q3c p449 | DF4, DF3 | 3 1 6 / 2 5 3 / 0 2 3 | Reduce by dominance; strategies and value if stable | 3×3 | Weak row dominance | A2 over A3 (tie in one entry), B1 over B3: 3 1 / 2 5; unstable |
| O14 Ex14.2A Q3d p449 | DF4, DF3 | −6 −2 1 / 3 −1 −2 / −4 3 1 | Reduce by dominance; strategies and value if stable | 3×3 | Weak row dominance | A3 over A1, then B3 over B2: rows A2,A3 columns B1,B3 = 3 −2 / −4 1; unstable |
| O14 Ex14.2A Q3e p449 | DF4, DF3 | −2 2 −3 −1 / −1 2 1 −1 / −2 −3 −4 −3 | Reduce by dominance; strategies and value if stable | 3×4 | Reduces to one row; two saddle points | A2 over A1 (weak) and A3; B1 and B4 over B2 and B3; stable, value −1, A2 with B1 or B4 |
| O14 Ex14.2A Q3f p449 | DF4, DF3 | 3 4 2 / −1 2 1 / 1 2 4 / 2 1 −3 | Reduce by dominance; strategies and value if stable | 4×3 | Two rows removed | A1 over A2 and A4, then B1 over B2: rows A1,A3 columns B1,B3 = 3 2 / 1 4; unstable |
| O14 14.2 E3 p450 | DF4, DF3 | 0 −3 5 −9 / 5 −8 −2 10 / 3 10 6 9 / 4 11 −3 2 | Reduce, play-safe, stable or not | 4×4 | Five-step strategy applied | Agrees: A3 over A1, then B3 over B4; A A3, B B1; 3 and 5, unstable (mixed value 18/5, not asked) |
| O14 Ex14.2B Q1a p451 | DF2-DF4 | −4 6 8 / −2 −8 10 / −5 0 3 | Analyse the game | 3×3 | Unstable | A1 over A3, B1 over B3: −4 6 / −2 −8; play-safe A1, B1; maximin −4, minimax −2. Beyond the section: value −11/4, A (3/8,5/8,0), B (7/8,1/8,0) |
| O14 Ex14.2B Q1b p451 | DF2-DF4 | 5 −2 6 / 3 −4 −1 / −2 −2 3 / 1 −5 −2 | Analyse the game | 4×3 | Two saddle points in one column | Value −2, stable; A A1 or A3, B B2 |
| O14 Ex14.2B Q1c p451 | DF2-DF4 | 4 0 1 −2 / 3 1 −3 −1 / −1 4 3 0 / −2 2 1 −1 | Analyse the game | 4×4 | Unstable; reduces only to 3×3 | A3 over A4, B4 over B2; play-safe A3, B4; −1 and 0. Beyond the section: value −1/5, A (0,1/5,4/5,0), B (1/5,0,0,4/5); a 3×3 needs linear programming (A level) |
| O14 Ex14.2B Q1d p451 | DF2-DF4 | 3 −1 −1 0 / 2 2 1 1 / 1 1 0 3 / −1 −2 1 2 | Analyse the game | 4×4 | Stable | Value 1 at (A2,B3) |
| O14 Ex14.2B Q1e p451 | DF2-DF4 | −2 −5 3 −11 / 13 −10 −4 8 / 5 8 −2 7 / 4 9 −5 0 | Analyse the game | 4×4 | No dominance at all | Play-safe A3, B3; −2 and 3, unstable. Beyond the section: value −1/23, A (9/23,0,14/23,0), B (0,0,18/23,5/23) |
| O14 Ex14.2B Q1f p451 | DF2-DF4 | 2 2 0 1 0 / 1 0 −1 1 −2 / 1 3 −1 4 −1 / 4 2 0 1 0 | Analyse the game | 4×5 | Four saddle points | Value 0, stable; A A1 or A4, B B3 or B5 |
| O14 Ex14.2B Q2 p451 | DF1, DF2, DF3 | X picks from {3,5,9}, Y from {2,6,7}, d = difference; d > 2: Y pays X d pounds, else X pays Y 2d pounds | a Construct X's matrix; b play-safe and explain instability; c change one number in Y's set to make it stable | Matrix built from a rule | Open answer in c | a −2 3 4 / 3 −2 −4 / 7 3 −4; b X plays 3, Y plays 6, −2 ≠ 3; c many answers, all giving value 3: replace 2 by 0 or by 8 or more, or replace 7 by 0, 1, 3, 4, 5 or 12 or more (whole numbers not already in the set) |
| O14 Ex14.2B Q3 p451 (marked Full A Level) | DF1-DF3 | Constant total of 6 points, table of score pairs; converted by subtracting 3: 1 0 −1 / −1 −3 0 / 3 1 2 | a Construct the matrix; b play-safe strategies and saddle point; c score after ten plays | Constant-sum conversion | Only constant-sum context in the section; level flag is the book's (content is DF1-DF3) | a as shown; b A3, B2, value 1; c 40 to 20 (each play scores (4,2)) |

### 14.3 Mixed-strategy games

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| O14 14.3 E1 p454-455 | DF3, DF5 | 2 −1 / −2 3 | a Show unstable; b A's mixed strategy; c value; d B's strategy | 2×2 | Full 2×2 with graph; B solved from the negated matrix | Agrees: p = 5/8, value 1/2, q = 1/2 |
| O14 14.3 E2 p456 | DF5 | −1 5 / 4 −3 | Analyse from the column player's side; find q and v | 2×2 | Uses v ≥ lines and minimises | Agrees: q = 8/13, value 17/13. Margin note belongs to E1 (defect O14-D4) |
| O14 Ex14.3A Q1a p457 | DF3, DF5 | −2 4 / 3 2 | Decide whether mixing is needed; both strategies and value | 2×2 | Unstable | Value 16/7; A (1/7,6/7), B (2/7,5/7) |
| O14 Ex14.3A Q1b p457 | DF3, DF5 | 4 2 / −1 3 | Decide whether mixing is needed; both strategies and value | 2×2 | Unstable | Value 7/3; A (2/3,1/3), B (1/6,5/6) |
| O14 Ex14.3A Q1c p457 | DF3, DF5 | 5 −3 / 3 2 | Decide whether mixing is needed; both strategies and value | 2×2 | Stable (decide whether mixing is needed) | Pure: (A2,B2), value 2 |
| O14 Ex14.3A Q1d p457 | DF3, DF5 | 1 4 / 4 3 | Decide whether mixing is needed; both strategies and value | 2×2 | Unstable | Value 13/4; A (1/4,3/4), B (1/4,3/4) |
| O14 Ex14.3A Q2a p457 | DF3, DF5 | 2 −2 / −2 3 | Show mixing is needed; both strategies and value | 2×2 | Proof of instability first | Value 2/9; A (5/9,4/9), B (5/9,4/9) |
| O14 Ex14.3A Q2b p457 | DF3, DF5 | 7 6 / 5 8 | Show mixing is needed; both strategies and value | 2×2 | Proof of instability first | Value 13/2; A (3/4,1/4), B (1/2,1/2) |
| O14 Ex14.3A Q2c p457 | DF3, DF5 | 5 2 / −1 3 | Show mixing is needed; both strategies and value | 2×2 | Proof of instability first | Value 17/7; A (4/7,3/7), B (1/7,6/7) |
| O14 Ex14.3A Q2d p457 | DF3, DF5 | −2 1 / 2 0 | Show mixing is needed; both strategies and value | 2×2 | Proof of instability first | Value 2/5; A (2/5,3/5), B (1/5,4/5) |
| O14 Ex14.3A Q3a p457 | DF5 | −6 2 / 1 −2 | Work from the column player's side; strategy and value v | 2×2 | Column player's view required | q = 4/11, value −10/11 (A (3/11,8/11)) |
| O14 Ex14.3A Q3b p457 | DF5 | 9 7 / 3 10 | Work from the column player's side; strategy and value v | 2×2 | Column player's view required | q = 1/3, value 23/3 |
| O14 Ex14.3A Q3c p457 | DF5 | −5 2 / 1 −4 | Work from the column player's side; strategy and value v | 2×2 | Column player's view required | q = 1/2, value −3/2 |
| O14 Ex14.3A Q4 p457 | DF3, DF4, DF5 | −1 3 7 −1 / 1 5 4 2 / 3 2 3 3 | a Show unstable; b reduce by dominance; c A's strategy and value; d B's strategy | 3×4 | Weak dominance needed to reach 2×2 | 2 and 3; B1 over B3 and B4 (ties), A2 over A1: rows A2,A3 columns B1,B2 = 1 5 / 3 2; A (0,1/5,4/5), value 13/5, B (3/5,2/5,0,0) |
| O14 14.3 E3 p458-459 | DF5 | 4 2 −1 / −3 −2 5 | Optimal strategies for both and value | 2×3 | One of three lines unused | Agrees: p = 7/10, value 4/5, B (0,3/5,2/5) |
| O14 14.3 E4 p459-460 | DF5 | −4 1 / 0 −2 / 1 −4 | As above | 3×2 | Solved from the column side; V = −v | Agrees: q = 3/7, value −8/7, A (2/7,5/7,0). One working line misprinted (defect O14-D6) |
| O14 Ex14.3B Q1a p460-461 | DF4, DF5 | −8 −2 1 / −3 3 4 / 0 −4 −2 | Optimal strategy for each and value | 3×3 | Dominance then 2×2 | A2 over A1, B2 over B3; value −6/5, A (0,2/5,3/5), B (7/10,3/10,0) |
| O14 Ex14.3B Q1b p460-461 | DF4, DF5 | 2 1 5 / 1 −4 4 / 5 2 1 | Optimal strategy for each and value | 3×3 | Dominance then 2×2 | A1 over A2, B2 over B1; value 9/5, A (1/5,0,4/5), B (0,4/5,1/5) |
| O14 Ex14.3B Q1c p460-461 | DF4, DF5 | 5 2 3 / 1 4 2 | Optimal strategy for each and value | 2×3 | No dominance | Value 8/3, A (2/3,1/3), B (0,1/3,2/3) |
| O14 Ex14.3B Q1d p460-461 | DF4, DF5 | 3 −1 1 / −2 4 2 | Optimal strategy for each and value | 2×3 | No dominance | Value 1, A (3/5,2/5), B (1/2,1/2,0) |
| O14 Ex14.3B Q2 p461 | DF3, DF4, DF5 | 1 4 3 2 / −1 3 0 3 / 4 2 5 1 / −2 6 −3 1 | a Show unstable; b both strategies and value | 4×4 | Reduces to 3×2, then n×2 graph | 1 and 3; column IV over II (weak), row I over IV, column I over III; rows I,II,III columns I,IV = 1 2 / −1 3 / 4 1; value 13/7, X (0,3/7,4/7,0), Y (2/7,0,0,5/7) |
| O14 Ex14.3B Q3 p461 | DF5, DF6 (A level) | −1 0 −2 / 1 −2 −1 / 0 −1 1 | Write three simplified inequalities in p1, p2, V; no solving | 3×3 | Formulation only | With p3 = 1−p1−p2: V ≤ p2−p1; V ≤ p1−p2−1; V ≤ 1−3p1−2p2. Actual optimum is (1/2,0,1/2), value −1/2 (defect O14-D7) |
| O14 Ex14.3B Q4 p461 (marked Full A Level) | DF5 | 2 5 6 / 5 2 1 | a Graph, show A mixes equally; b value; c why B may use all three; d three equations in q1,q2,q3; e, f express in q and bound | 2×3, three concurrent lines | Infinitely many optimal strategies for B | Value 7/2; q2 = 5/2 − 4q, q3 = 3q − 3/2, 1/2 ≤ q ≤ 5/8, 0 ≤ q2 ≤ 1/2, 0 ≤ q3 ≤ 3/8 |

Totals: worked examples 7 (14.2 three, 14.3 four); exercise rows 14.2A 13, 14.2B 8, 14.3A 12, 14.3B 7.

## O30 (Oxford 30.2)

Printed pages 921-931 (PDF page + 920). The book prints no answers to its exercises. All of this section is DF6 (A level) practice except where a question can be done by earlier methods.

### 30.2 Games as linear programming problems

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| O30 30.2 E1 p922-924 | DF6 (A level) | 1 −2 / 0 −1 / −1 0 | Simplex: both strategies and value | 3×2; add 2 | Full tableaux; B found from equations | Value −1/2 and q = (1/2,1/2) agree. A (1/4,0,3/4) is optimal, but so is (0,1/2,1/2) and every mix between (defect O30-D2) |
| O30 30.2 E2 p924-925 | DF6 (A level) | Same game, p3 eliminated: 1 −2 / 0 −1 / −1 0 | Re-solve with two probabilities | Equations with non-zero right-hand sides | Alternative formulation | Tableaux agree; the constraint p1 + p2 ≤ 1 is missing (defect O30-D3) |
| O30 30.2 E3 p927-928 | DF4, DF3, DF6 (A level) | 0 −1 −1 / −1 0 1 / −2 1 2 | Show mixing needed; A's strategy and value | 3×3 reduced to 3×2; add 2 | Dominance and stability check first | Value −1/2 agrees. Printed conclusion names the wrong rows (defect O30-D4): correct is A1 3/4, A3 1/4; (1/2,1/2,0) is also optimal |
| O30 30.2 E4 p929-930 | DF6 (A level) | 1 −1 0 / 0 2 1 / 1 1 −1 | A's strategy and value | 3×3, irreducible; add 1 | Four slack variables, several pivots | Agrees: A (1/2,1/2,0), value 1/2 (unstable: 0 and 1, not checked in the book). Two cells misprinted (defect O30-D5). B (5/8,1/8,1/4) or (1/2,0,1/2), not asked |
| O30 Ex30.2A Q1a p925 | DF6 (A level) | 2 −2 / −2 3 | Simplex: both strategies and value | 2×2 | Simplex demanded where a graph would do | Value 2/9; A (5/9,4/9), B (5/9,4/9) |
| O30 Ex30.2A Q1b p925 | DF6 (A level) | 7 6 / 5 8 | Simplex: both strategies and value | 2×2 | Simplex demanded where a graph would do | Value 13/2; A (3/4,1/4), B (1/2,1/2) |
| O30 Ex30.2A Q1c p925 | DF6 (A level) | 5 2 / −1 3 | Simplex: both strategies and value | 2×2 | Simplex demanded where a graph would do | Value 17/7; A (4/7,3/7), B (1/7,6/7) |
| O30 Ex30.2A Q1d p925 | DF6 (A level) | −2 1 / 3 0 | Simplex: both strategies and value | 2×2 | Simplex demanded where a graph would do | Value 1/2; A (1/2,1/2), B (1/6,5/6) |
| O30 Ex30.2A Q2a p925 | DF6 (A level) | 1 −1 0 / −2 0 −1 | Simplex: A's strategy and value | 2×3 | A only | Value −1/2; A (1/2,1/2) |
| O30 Ex30.2A Q2b p925 | DF6 (A level) | 1 −2 / −1 1 / 0 −1 | Simplex: A's strategy and value | 3×2 | A only | Value −1/5; A (2/5,3/5,0) |
| O30 Ex30.2A Q3a p925-926 | DF3, DF4, DF6 (A level) | −3 −3 / 1 −3 / −2 1 | Stable: play-safe and value; otherwise Simplex for A and value | 3×2 | Dominance (A2 over A1) | Unstable; value −5/7, A (0,3/7,4/7) |
| O30 Ex30.2A Q3b p925-926 | DF3, DF4, DF6 (A level) | −1 2 / −3 4 / 2 1 | Stable: play-safe and value; otherwise Simplex for A and value | 3×2 | No dominance | Unstable; value 11/8, A (0,1/8,7/8) |
| O30 Ex30.2A Q3c p925-926 | DF3, DF4, DF6 (A level) | −2 5 3 / 2 3 2 / −1 0 1 | Stable: play-safe and value; otherwise Simplex for A and value | 3×3 | Stable | Stable: play-safe A2, B1; value 2 |
| O30 Ex30.2A Q3d p925-926 | DF3, DF4, DF6 (A level) | −4 −1 1 / 0 −3 −1 / −1 2 0 | Stable: play-safe and value; otherwise Simplex for A and value | 3×3 | No dominance | Unstable; value −1/2, A (0,1/2,1/2) |
| O30 Ex30.2A Q3e p925-926 | DF3, DF4, DF6 (A level) | 3 2 −1 3 / −1 0 3 1 / 4 3 2 5 / 2 −1 −2 1 | Stable: play-safe and value; otherwise Simplex for A and value | 4×4 | Reduces to 2×3 | Unstable; A3 over A1 and A4, B2 over B4; value 9/4, A (0,1/4,3/4,0) |
| O30 Ex30.2A Q3f p925-926 | DF3, DF4, DF6 (A level) | −3 −6 2 −11 / 13 −10 −4 8 / 5 8 4 7 / 4 9 −5 0 | Stable: play-safe and value; otherwise Simplex for A and value | 4×4 | Stable | Stable: play-safe A3, B3; value 4 |
| O30 Ex30.2B Q1 p931 | DF3, DF4, DF5, DF6 (DF6 not needed) | −1 2 1 / 1 −1 −2 / 0 −1 −1 | a Show A must mix; b A's strategy and value; c B's strategy | 3×3 | B asked separately; no method named: B3 weakly dominates B2, leaving a 3×2 that can be graphed from B's side (AS skills) | −1 and 1; value −1/5, A (3/5,2/5,0), B (3/5,0,2/5) |
| O30 Ex30.2B Q2a p931 | DF3, DF4, DF5 | 0 2 −1 / 2 1 3 | Analyse: both strategies and value | 2×3 | Method not specified | Value 4/3; A (1/3,2/3), B (1/3,2/3,0) |
| O30 Ex30.2B Q2b p931 | DF3, DF4, DF5 | −3 1 / −1 −4 / 0 −5 | Analyse: both strategies and value | 3×2 | Method not specified | Value −5/3; A (5/9,0,4/9), B (2/3,1/3) |
| O30 Ex30.2B Q2c p931 | DF3, DF4, DF5 | −2 4 / −1 2 / 4 1 | Analyse: both strategies and value | 3×2 | Method not specified | Value 2; A (1/3,0,2/3), B (1/3,2/3) |
| O30 Ex30.2B Q2d p931 | DF3, DF4, DF5 | −8 −2 1 / −3 1 4 / 0 −4 −2 | Analyse: both strategies and value | 3×3 reducing to 2×2 | Method not specified | Value −3/2; A (0,1/2,1/2), B (5/8,3/8,0) |
| O30 Ex30.2B Q2e p931 | DF3, DF4, DF5 | 2 1 5 / 1 −4 4 / 5 2 1 | Analyse: both strategies and value | 3×3 reducing to 2×2 | Method not specified | Value 9/5; A (1/5,0,4/5), B (0,4/5,1/5) |
| O30 Ex30.2B Q2f p931 | DF3, DF4, DF5 | −2 −1 3 −1 / 2 −1 1 2 / −3 −2 1 −2 / −3 −3 2 −1 | Analyse: both strategies and value | 4×4, players M and N | Method not specified | Stable: (II,II), value −1; M also has optimal mixes, e.g. (3/4,1/4,0,0) |
| O30 Ex30.2B Q3 p931 | DF1, DF5, DF6 (A level) | Rock-paper-scissors, win 1, draw 0 (loss is minus 1 by zero-sum): 0 −1 1 / 1 0 −1 / −1 1 0 | Construct the matrix; find the best strategy | 3×3, symmetric | Context to matrix | Each option 1/3, value 0 |
| O30 Ex30.2B Q4 p931 | DF1, DF4, DF5 | Nine events: fine £1200, rain −£400; policies cost £500 (pays £1300) and £800 (pays £2400); matrix in £100s, columns rain, fine: −4 12 / 4 7 / 12 4 | a Treat as a game against the weather and advise; b assumptions | Matrix must be built | Nature as opponent | Value £2000/3 per event (£6000 over nine): no insurance 1/3, comprehensive 2/3 (3 and 6 events), basic never; worst-case rain probability 1/3. Assumes figures exact, weather treated as an opponent (no forecast), expected money is what matters |

Totals: worked examples 4; exercise rows 30.2A 12, 30.2B 9.
