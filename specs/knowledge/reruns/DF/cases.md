# DF textbook cases

Status: built by one agent, not audited.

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
| C6 Ex6A Q1 p8 | DF1 | Sue X,Y by Tim X,Y: 1 −3 / −3 1 | Tim's score when Sue X, Tim Y (multiple choice) | Zero-sum | Sign change for column player | D: 3 |
| C6 Ex6A Q2 p8 | DF2 | Andy P,Q by Bel R,S: −1 2 / 3 −4 | Andy's play-safe strategy | - | - | P |
| C6 Ex6A Q3 p8 | DF2 | As Q2 | Bel's score if both play safe | - | Column player's score is the negative | Bel S, entry 2, Bel wins −2 |
| C6 Ex6A Q4 p8-9 | DF1 | Pairs, A,B,C by W,X: (2,3) (−1,6) / (−2,7) (3,1) / (5,−1) (0,4) | Explain why it cannot be made zero-sum | - | Totals differ | Totals are 5,5 / 5,4 / 4,4: not constant |
| C6 Ex6A Q5 p9 | DF3 | X,Y by P,Q,R: 4 −1 0 / −1 −3 2 | Prove stable | - | Proof wording | maximin = minimax = −1 at (X,Q) |
| C6 Ex6A Q6 p9 | DF1 | Cards 1,4,6 against 2,3,5; larger card scores its value, other scores the difference | a Matrix of pairs; b show totals not constant | Context to construct | Not convertible to zero-sum | (1,2) (2,3) (4,5) / (4,2) (4,1) (1,5) / (6,4) (6,3) (6,1); totals 3,5,9 / 6,5,6 / 10,9,7. Defect C6-D4 |
| C6 Ex6A Q7 p9 | DF2 | Rupi A,B,C by Sandi D,E,F: −3 1 5 / 6 −2 0 / 1 4 −3 | Play-safe strategies | - | 3×3 | Rupi B, Sandi E; maximin −2, minimax 4 |
| C6 Ex6A Q8 p9-10 | DF1, DF3 | Gina P,Q,R by Fionn A-E, pairs; said to be convertible to zero-sum | a Zero-sum matrix for Gina; b stable or not | Every pair should total the same | 3×5 constant-sum | Printed pair at (P,E) totals −4, the other 14 total 4: the claim is false (defect C6-D3). Reading (P,E) as (−2,6), which matches the matrix of Ex6B Q7 (J), subtract 2: 3 −2 4 0 −4 / −4 1 −2 3 5 / 1 3 0 −4 −2; unstable, −4 and 3 |
| C6 Ex6A Q9 p10 | DF3 | X,Y,Z by P,Q,R: 2 −3 x / −1 x 2 / 0 x −2 | Values of x giving a stable game | Unknown entry appears three times | Answer is an interval | −3 ≤ x ≤ −1 (value x) |

### Section 2: mixed strategies

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C6 WE6.7 p11 | DF4 | W,X,Y,Z by P,Q,R: 5 −4 0 / −2 0 −1 / 7 −2 3 / −3 −1 4 | a Why X can still be best; b a row A never plays; c a column B never plays | Dominance | Explanation parts | a, b agree (Y dominates W). c answer "no" is right but its third reason is reversed (defect C6-D1) |
| C6 WE6.8 p12 | DF4 | Matrix of WE6.7 | Reduce by dominance | - | Delete one row | Agrees: rows X,Y,Z |
| C6 WE6.9 p12 | DF5 | Darren P,Q by Cheryl X,Y: −1 5 / 2 −3; Darren tosses a fair coin | a Darren's expected score against X, Y; b Cheryl's choice | Given probabilities | Expectation before optimising | Agrees: 1/2, 1; Cheryl X |
| C6 WE6.10 p13 | DF5 | WE6.9 with P played with probability p | a Expectations; b values of p favouring X; c best p and value | 0 ≤ p ≤ 1 | Inequality part b | Agrees: 2−3p, 8p−3; p < 5/11; p = 5/11, value 7/11 |
| C6 WE6.11 p14 | DF5 | P,Q by S,T: 3 4 / 5 1 | Optimal mixed strategy for rows | 2×2, graph sketch | Random-number implementation shown | p = 0.8 agrees (value 17/5, not stated); printed sketch mis-drawn (defect C6-D2) |
| C6 WE6.12 p14-15 | DF5 | P,Q by W,X,Y,Z: −3 0 −2 4 / 5 −4 −1 −6 | Optimal mixed strategy for rows | 2×4, four lines | Optimum on the lower boundary at X and Y | Agrees: p = 3/5, value −8/5 (see defect C6-D5 on the commentary) |
| C6 WE6.13 p16 | DF5 | WE6.9 game with value 7/11 known | Cheryl's optimal strategy | Uses value = −7/11 for columns | One equation only is needed | Agrees: X 8/11, Y 3/11 |
| C6 WE6.14 p16-17 | DF5 | WE6.12 game | Optimal mixed strategy for columns | Only X and Y used | Columns off the optimum get 0 | Agrees: X 1/5, Y 4/5, value 8/5 to columns |
| C6 WE6.15 p18 | DF6 (A level) | P,Q,R by X,Y: 2 5 / −3 1 / 4 −2 | Initial simplex tableau for rows | Add 3; M = m − 3 | 3×2; solver answer quoted | Agrees: p = (2/3, 0, 1/3), M = 8/3. Q is dominated by P (not used) |
| C6 WE6.16 p18-19 | DF6 (A level) | WE6.12 game | Initial simplex tableau for columns | Negate, then add 5 | Column player formulation | Agrees: (0, 0.2, 0.8, 0), M = 1.6 |
| C6 WE6.17 p19-20 | DF6 (A level) | P,Q,R by W,X,Y,Z: −3 0 −2 4 / 5 −4 −1 −6 / −5 2 8 3 | Initial simplex tableau for rows | Add 6 | 3×4, five constraints | Agrees: (1/12, 5/12, 1/2), m = 16/3, M = −2/3 |
| C6 Ex6B Q1 p20 | DF4 | P-S by X,Y,Z: −6 0 2 / 5 8 1 / −3 4 3 / 2 −1 4 | Which row dominates which | - | - | R dominates P |
| C6 Ex6B Q2 p20 | DF5 | Sunny's expectations 5p−3 and 1−3p | Optimal p | No matrix given | Starts from the expressions | p = 1/2, value −1/2 |
| C6 Ex6B Q3 p20-21 | DF6 (A level) | A,B,C by X,Y: −4 5 / 6 −3 / −1 2 | Write an adjusted matrix before LP | No formulation wanted | Shift step only | Add 4: 0 9 / 10 1 / 3 6 (any constant of at least 4) |
| C6 Ex6B Q4 p21 | DF5 | P,Q by X,Y: 1 −4 / −2 6 | A's expectation when B plays X | P with probability p | One expression | 3p − 2 |
| C6 Ex6B Q5 p21 | DF4 | X,Y by P,Q,R: −1 0 6 / −4 3 −5 | Show it reduces by dominance | - | Column dominance | P dominates Q (lower in both rows) |
| C6 Ex6B Q6 p21 | DF5 | P,Q by X,Y: 2 −6 / −1 8 | B's expectations when A plays P, Q | X with probability p | Column player: signs reversed | 6 − 8p, 9p − 8 |
| C6 Ex6B Q7 p21 | DF4 | Gina P,Q,R by Fionn A-E: 3 −2 4 0 −4 / −4 1 −2 3 5 / 1 3 0 −4 −2 | Does column D dominate any column | Reason required | Answer is no | D is not lower than or equal to A, B, C or E in every row |
| C6 Ex6B Q8 p22 | DF5 | Ben P,Q by Cindy X,Y,Z: 0 −2 3 / 2 5 −1 | a Ben's strategy; b Ben's long-run score; c Cindy's | 2×3 | Both players' values | P 1/2, Q 1/2; 1; −1 |
| C6 Ex6B Q9 p22 | DF6 (A level) | P,Q,R by X,Y,Z: −2 1 3 / 3 0 −1 / 0 −4 2 | a Initial tableau for rows; b solve | Add at least 4 | Full solve | add 4: m ≤ 2p1+7p2+4p3, 5p1+4p2, 7p1+3p2+6p3; p = (1/2, 1/2, 0), value 1/2 |
| C6 Ex6B Q10 p22 | DF6 (A level) | P,Q,R by X,Y,Z: 3 −2 −4 / −4 2 5 / 1 0 −1 | a Initial tableau for columns; b solve | Negate, add at least 5 | Column player | add 5: m ≤ 2q1+7q2+9q3, 9q1+3q2, 4q1+5q2+6q3; q = (6/11, 0, 5/11), value −1/11 to columns |
| C6 Ex6B Q11 p22-23 | DF1, DF3, DF6 (A level) | Six cards; Rosie holds 3,4,6 and Jim 1,2,5; scoring rule in words; printed final tableau | a Show not stable; b initial tableau for Rosie; c read the strategy | Matrix must be built | Only item giving a final tableau to read | Matrix −2 −1 2 / −3 −2 1 / 3 2 −1; maximin −1, minimax 2; add 3; card 3 1/2, card 6 1/2, value 1/2; printed tableau checks. Jim's optimum is not unique (not asked) |

### Mixed practice 6

| Locator | Clause | Given | Asked | Conditions | What differs | Found |
|---|---|---|---|---|---|---|
| C6 MP Q1 p25 | DF2 | X,Y,Z by A,B,C: 4 −3 2 / −1 5 0 / 1 0 −4 | Row play-safe (multiple choice) | - | "No play-safe strategy" distractor | B (row Y) |
| C6 MP Q2 p25 | DF5 | P,Q by S,T: 2 −5 / −4 6 | Expectation when columns play S (multiple choice) | P with probability p | - | C: −4 + 6p |
| C6 MP Q3 p25 | DF3, DF2 | Pav X,Y,Z by Mina A-D: −6 4 −2 7 / 5 −3 1 −2 / −3 −2 6 −5 | a Prove not stable; b play-safe strategies | 3×4 | - | maximin −3, minimax 4; Pav Y, Mina B |
| C6 MP Q4 p25-26 | DF4 | Rose P,Q,R by Jim P,Q,R: 6 2 −1 / 3 −5 2 / −4 2 −3 | a Why Rose never plays R; b reduce | - | R is only weakly dominated by P (tie in column Q) | P at least as good as R everywhere |
| C6 MP Q5 p26 | DF5 | P,Q by X,Y: 6 −4 / −3 9 | a B's expectations; b B's strategy | Column player | - | 4 − 10p, 12p − 9; X 13/22, value −21/11 to B |
| C6 MP Q6 p26 | DF5 | Matrix of MP Q4 | a Rose's strategy; b Jim's | Uses the reduction of Q4 | Two-stage | Rose P 7/10, Q 3/10; Jim (0, 3/10, 7/10); value −1/10 |
| C6 MP Q7 p26 | DF6 (A level) | P,Q,R by W-Z: 3 −4 2 −1 / −5 2 3 −2 / −2 1 −5 3 | Initial simplex tableau for rows | Add at least 5 | 3×4 | add 5: m ≤ 8p1+3p3, p1+7p2+6p3, 7p1+8p2, 4p1+3p2+8p3 |
| C6 MP Q8a p26-27 | DF3, DF2 | Adam A1-A4 by Bill B1-B3: −6 −1 −5 / 5 2 −3 / −5 4 −4 / 2 1 −4 | i Show stable; ii play-safe; iii value for Bill | Marked as an AQA 2012 question | Value asked for the column player | (A2,B3), value −3 to Adam, 3 to Bill |
| C6 MP Q8b p27 | DF4, DF5 | Roza R1,R2 by computer C1-C3: 3 4 −3 / −2 −1 5 | i Column never played; ii expectations; iii best p; iv value | 2×3 after dominance | - | C2 (C1 better); 5p−2, 5−8p; p = 7/13; 9/13 |
| C6 MP Q9 p27 | DF1, DF2, DF4, DF5 | Roz R1-R3 by Colum C1-C3: −2 −6 −1 / −5 2 −6 / −3 3 −4 | a Define zero-sum; b Colum's play-safe with reason; c i reduce to 2×3; ii Roz's mixed strategy | Marked as AQA 2012 | Three lines; optimum is not where the two "obvious" lines cross | Colum C1; R3 dominates R2; R1 3/5, R3 2/5, value −12/5 |
| C6 MP Q10 p27-28 | DF6 (A level) | Rob P,Q,R by Chas A,B,C: −2 1 3 / 4 −1 0 / 2 −2 2 | a LP formulation; b value of game | - | Value asked, not strategy | add 2: m ≤ 6p2+4p3, 3p1+p2, 5p1+2p2+4p3; value 1/4, p = (5/8, 3/8, 0); column C is dominated by B |
| C6 MP Q11 p28 | DF5 | Dan A,B,C by Jenny D,E,F: 2 3 −4 / −1 0 2 / −2 5 1; optimum a = 1/3, b = 2/3, c = 0 given | a Expectations in a,b,c; b eliminate c; c value; d Jenny's strategy | 3×3 with the row optimum given | Recovering the column strategy | 2a−b−2c, 3a+5c, −4a+2b+c; 4a+b−2, 5−2a−5b, 1−5a+b; value 0; D 2/3, F 1/3 |
| C6 MP Q12 p28 | DF6 (A level) | Kaz A-D by Trev E,F,G: −2 3 0 / 1 −1 1 / 3 −2 2 / −1 1 0; b = d = 0 given | a LP formulation; b a and c; c Trev's strategy | 4×3 | Player on rows has 4 strategies | add 2: m ≤ 3b+5c+d, 5a+b+3d, 2a+3b+4c+2d; a = c = 1/2, value 1/2; E 1/2, F 1/2 |
| C6 MP Q13 p29 | DF6 (A level) | A 3×4 game | Number of rows and columns of the initial tableau | Rows player | Structure only | 6 rows and 11 columns (M, m, 3 probabilities, 5 slacks, value column), header not counted |
| C6 MP Q14 p29 | DF3, DF2, DF4, DF5 | P,Q,R by A,B,C: 12 −6 x / x −2 18 / 7 15 0 | a i maximin and minimax; ii never stable; iii why C is never play-safe; b i x making P dominated; ii rows strategy; iii columns strategy | Unknown entry | Hardest item: piecewise minimax | maximin 0; minimax 12 (x ≤ 12), x (12 to 15), 15 (x ≥ 15); C's maximum is at least 18; P dominated by Q for 12 ≤ x ≤ 18 (weakly at the ends); Q 3/7, R 4/7; A 0, B 18/35, C 17/35; value 54/7 |

Activities: C6 has none labelled as such. Exercise totals: Ex6A 9, Ex6B 11, Mixed practice 14; worked examples 17; one before-you-start question.
