# DF Game theory: current exam record and specification

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

Sources: `spec.pdf` (A level Further Mathematics 7367, version 1.1, 19 October 2017, printed pages 30-31), `AS.pdf` (AS 7366, version 1.2, 11 January 2018, printed page 23), `C.pdf` (questions, 16 pages), `Cm.pdf` (mark schemes and examiner reports, 24 pages). Page numbers below are PDF page numbers: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report.

Every game here was solved from the question page before any scheme page was opened, by an exact-fraction script that found the row minima, column maxima, dominance, the value and every optimal mixed strategy for both players. Both Simplex questions had every tied pivot computed. Judgements are marked (J). Questions are described, not copied. Players are called by their strategy letters or as "the row player" and "the column player". In every matrix below the entries are the row player's pay-offs, listed row by row in column order.

**Series, year and level:** `C.pdf` and `Cm.pdf` print none on any page. No entry can be dated, or assigned to an AS or A level paper, from the pack itself. One weak clue, not a date (J): the scheme prints assessment-objective codes in the `1.1a` style for C-1 to C-14 (S p2-16) and in the `AO1.1a` style for C-15 to C-19 (S p17-21). Also, the C-15 report calls part (b) the final question on the paper (R p24).

**Scheme conventions:** `Cm.pdf` prints no general marking guidance and no key to its codes (M1, A1, B1, B1F, E1, R1, A1F, PI, CAO, CSO, OE). Where an entry says "scheme silent", the page says nothing on that point.

## Specification (spec p1-2; AS p1)

The section is headed "Game theory for zero-sum games" (spec p1; AS p1). The AS page lists DF1 to DF5 only and then starts DG (AS p1). The A level pages list DF1 to DF6 (spec p1-2). The wording of DF1 to DF5 is the same in both.

| Clause | Content (in our words) | AS | A level | Page |
|---|---|---|---|---|
| DF1 | Understand, interpret and construct pay-off matrices | yes | yes | spec p1; AS p1 |
| DF2 | Find play-safe strategies and the value of the game | yes | yes | spec p1; AS p1 |
| DF3 | Prove that a stable solution does or does not exist | yes | yes | spec p1; AS p1 |
| DF4 | Identify and use dominated strategies | yes | yes | spec p1; AS p1 |
| DF5 | Find optimal mixed strategies, including by graphical methods | yes | yes | spec p1; AS p1 |
| DF6 | Convert higher order games to linear programming problems and solve them | **no** | yes | spec p2 |

Notes on the wording:
- DF3 says "prove". DF5 names graphical methods; it does not say the graph is the only method.
- "Play-safe", "stable solution", "value", "dominated" and "optimal mixed strategy" are the clause words. "Saddle point", "maximin" and "minimax" are not in the clauses; C-17's scheme allows the last two (S p18).

## Index of entries

All 19 entries are DF. None belongs mainly to another Decision topic; C-5 and C-12 also use the Simplex method (linear programming, DD) inside a game (J). Clauses and level are judgements (J) from what each part asks against the specification wording; the pack prints neither. "AS" means every part can be done with DF1-DF5; "A" means at least one part needs DF6.

| ID | Marks | Q p | S p | R p | What is examined (J) | Clauses (J) | Level (J) |
|---|---:|---|---|---|---|---|---|
| C-1 | 9 | 1 | 2-3 | 22 | no stable solution; dominance to 2 × 2 with an unknown k; mixed strategy | DF3, DF4, DF5 | AS |
| C-2 | 9 | 1-2 | 3-4 | 22 | dominance; 2 × 3 mixed strategy by graph; LP inequalities for a second game | DF4, DF5, DF6 | A |
| C-3 | 7 | 3 | 5 | 22 | find the unknown entry that gives a stable solution; value | DF2, DF3 | AS |
| C-4 | 4 | 3 | 5-6 | 22 | prove no stable solution (4 × 4); play-safe | DF2, DF3 | AS |
| C-5 | 6 | 4-5 | 6-7 | 23 | dominance; initial Simplex tableau, one iteration; missing probability | DF4, DF6 | A |
| C-6 | 6 | 6 | 7 | 23 | stable solution; play-safe; least number of games in context | DF1, DF2, DF3 | AS |
| C-7 | 1 | 7 | 8 | 23 | pick the dominated strategy | DF4 | AS |
| C-8 | 7 | 7 | 8-9 | 23 | dominance; 2 × 3 mixed strategy; expected count in 20 games | DF4, DF5 | AS |
| C-9 | 6 | 8 | 9-10 | 23 | dominance; no stable solution; best reply to a play-safe opponent | DF2, DF3, DF4 | AS |
| C-10 | 5 | 8-9 | 10-11 | 24 | explain LP conditions; rebuild the pay-off matrix from the LP | DF1, DF6 | A |
| C-11 | 6 | 9-10 | 11 | none | play-safe with a tie; best outcome when neither plays safe | DF1, DF2 | AS |
| C-12 | 14 | 10-12 | 12-13 | none | LP formulation; tableau and one iteration; read final tableau; exploit opponent | DF2, DF6 | A |
| C-13 | 5 | 12 | 14 | none | stable solution; value; play-safe | DF2, DF3 | AS |
| C-14 | 12 | 12-13 | 15-16 | none | no stable solution; bounds on V; mixed strategy with sin² θ and cos² θ | DF3, DF5 | AS |
| C-15 | 10 | 13-14 | 17 | 24 | opponent's pay-off matrix; dominance; mixed strategy for the column player; value | DF1, DF4, DF5 | AS |
| C-16 | 1 | 14 | 18 | 24 | pick the play-safe strategy | DF2 | AS |
| C-17 | 4 | 14-15 | 18 | 24 | explain why the value is 2; play-safe | DF2, DF3 | AS |
| C-18 | 11 | 15 | 19-20 | none | play-safe; dominance; mixed strategy; value; assumption | DF2, DF4, DF5 | AS |
| C-19 | 6 | 16 | 21 | none | mixed strategy from a 3 × 3 matrix with one dominated row | DF4, DF5 | AS |

19 entries, 129 marks. By level (J): 15 entries (95 marks) AS, 4 entries (34 marks) A (C-2, C-5, C-10, C-12). Parts of an "A" entry may use only AS skills (C-2(a), C-5(a), C-12(d)). Totals added by script from the part marks on the question pages; every scheme total agrees.

Report coverage: reports exist for C-1 to C-10 and C-15 to C-17 (R p22-24). There is **no report** for C-11 to C-14, C-18 or C-19. `Cm.pdf` p1 is blank apart from the footer.

---

## C-1 (9 marks) No stable solution, then reduce to 2 × 2 with an unknown k

**Given.** 0 < k < 3. Rows C1: 3, −2, −1. C2: −2, k + 1, k + 2. C3: 2, 4, 5. Columns D1, D2, D3 (Q p1).

### (a) 3 marks
- **Ask.** Show there is no stable solution.
- **Steps.** Row minima −2, −2, 2, so max of row minima = 2. Column maxima 3, max(4, k + 1) = 4, 5, so min of column maxima = 3. 2 ≠ 3, so no stable solution. k does not affect any of these because 0 < k < 3.
- **Scheme (S p2).** M1 (3.1b): at least four of the six row minima and column maxima correct. A1 (1.1b): 2 and 3 obtained. R1 (3.2a): shows the two are unequal and concludes there is no stable solution.
- **Report (R p22).** "most students" found four or more; "fewer students" then gave a complete and clear argument.

### (b) 6 marks
- **Ask.** Reduce to 2 × 2 first, then find the row player's optimal mixed strategy, fully justified.
- **Steps.** C3 beats C2 in every column (2 > −2, 4 > k + 1, 5 > k + 2), so remove C2. D2 then beats D3 for the column player (−2 < −1, 4 < 5), so remove D3. Left: C1: 3, −2; C3: 2, 4. Let C1 have probability p. Against D1: 3p + 2(1 − p) = p + 2. Against D2: −2p + 4(1 − p) = 4 − 6p. Equal when p = 2/7. So C1 with probability 2/7, C3 with 5/7, C2 never. Value 16/7 (not asked).
- **Carries forward.** The reduced matrix.
- **Scheme (S p3).** E1 (2.2a): C2 dominated by C3; implied by a correct 2 × 3 or 2 × 2 matrix. E1 (2.2a): D3 dominated by D2; implied by a correct 3 × 2 or 2 × 2 matrix. M1 (3.3): a probability variable and at least one expected gain. A1 (3.4): both expected gains correct. M1 (1.1a): equates the two and solves to their correct p. R1 (3.5a): p = 2/7 and states how often each of C1 and C3 is played.
- **Accepted alternatives.** Scheme silent beyond the implied marks. D3 is dominated by D2 in the full matrix too, so the two removals can be made in either order (J). The variable may be put on C3 instead (J).
- **Report (R p22).** "most students" reduced by dominance and wrote the two gains; "the most common mistakes" were in solving the equation.
- **Printed defects (S p3).** The typical solution has three errors: the C3 row of the reduced matrix is printed 3, 4 (it is 2, 4); one line reads 6p + 4 = p + 2 (it is −6p + 4); the closing statement gives C1 as 5/7 (it is 2/7). The marking column has the correct 2/7 and 5/7.

## C-2 (9 marks) A 2 × 3 game by graph, then LP inequalities for another game

**Given (a).** The game has no stable solution. Rows A: 3, −3, −1. B: −1, 4, 3. C: −2, 1, 1. Columns X, Y, Z (Q p1).

### (a)(i) 1 mark
- **Ask.** Which strategy the row player should never play, with a reason.
- **Answer.** C: B is better in every column (−1 > −2, 4 > 1, 3 > 1).
- **Scheme (S p3).** B1 (2.2a): B dominates C, so C is not played.
- **Report (R p22).** "The vast majority" got it.

### (a)(ii) 6 marks
- **Ask.** The row player's optimal mixed strategy, fully justified.
- **Steps.** A with probability p, B with 1 − p. Gains: X 4p − 1; Y 4 − 7p; Z 3 − 4p. Draw all three on 0 ≤ p ≤ 1 and take the highest point of the lower boundary: X meets Y, 4p − 1 = 4 − 7p, p = 5/11. So A 5/11, B 6/11, C 0. Value 9/11 (not asked).
- **Trap.** X and Z meet at p = 1/2, where Y is lower (1/2 against 1), so that crossing is not the answer (J).
- **Scheme (S p4).** B1 (3.3): defines a probability variable. M1 (3.4): at least one correct expected gain. A1 (1.1b): all three. M1 (3.1a): graph with at least one vertical axis and at least two gains plotted correctly; implied by a correct p. A1F (1.1b): correct optimal vertex from their graph and their p. A1F (3.2a): their correct mixed strategy; leaving out C's zero probability is condoned.
- **Working expected.** Straight-line graph of expected gain against p, one line for each opposing strategy, then the equation of the two lines at the optimum.
- **Report (R p22).** "Most students" defined the variable and formed three expressions; graph quality was "mixed", and "some students" were led by their graphs to the wrong pair. "Some students" did not remove C, and "some" tried the Simplex method, both often leading to errors.

### (b) 2 marks
- **Given.** A second game, matrix now printed from the other player's side: rows E1: 6, 2, 4; E2: 3, 4, 3; E3: 7, 1, 8; columns J1, J2, J3. It has no stable solution. Variables v, p1, p2, p3 defined; objective P = v, p1 + p2 + p3 ≤ 1 and non-negativity already written (Q p2).
- **Ask.** The three other inequalities.
- **Answer.** One per column: 6p1 + 3p2 + 7p3 ≥ v; 2p1 + 4p2 + p3 ≥ v; 4p1 + 3p2 + 8p3 ≥ v.
- **Scheme (S p4).** M1 (3.1a): at least one correct; strict signs or the wrong direction condoned. A1 (1.1b): all three correct.
- **Report (R p22).** "just under half" gave all three; "the most common mistakes" were the sign the wrong way round or using the transpose.
- **Note (J).** Optimal mix for this game is 1/19, 16/19, 2/19 with value 68/19 (script; not asked).

## C-3 (7 marks) The only value of x that gives a stable solution

**Given.** x an integer. Rows B1: −2, −1, 1. B2: 4, −3, 1. B3: −1, x, 0. Columns M1, M2, M3. The game has a stable solution (Q p3).

### (a) 6 marks
- **Ask.** Show only one value of x is possible, fully justified.
- **Steps.** Row minima: −2, −3, min(−1, x). Column maxima: 4, max(−1, x), 1. A stable solution needs max of row minima = min of column maxima. Cases: x ≤ −2 gives max of row minima −2 but min of column maxima −1, unequal; x = −1 gives −1 and −1, equal; x = 0 gives −1 and 0; x ≥ 1 gives −1 and 1. So x = −1 only.
- **Scheme (S p5).** M1 (3.1a): at least four row minima and column maxima. A1 (1.1b): the row minima as −2, −3, "−1 or x", or the column maxima as 4, "x or −1", 1. A1 (2.2a): max of row minima = "−1 or x". A1 (1.1b): min of column maxima = "−1 or x". B1 (1.1b): states or uses the equality condition. R1 (2.1): complete argument that −1 is the only value.
- **Where we disagree.** The scheme's shorthand "−1 or x" for both quantities is not true for every x: for x ≤ −2 the max of row minima is −2 (from B1), not x, and for x ≥ 2 the min of column maxima is 1 (from M3), not x. The conclusion x = −1 is correct; a full argument needs the cases above (J).
- **Accepted alternatives.** Scheme silent. The integer condition is not needed: x = −1 is the only real value too (J).
- **Report (R p22).** "a spread of marks"; "Many students" found at least four of the six; "About one-third" identified "−1 or x" for both quantities, but "very few students" then showed why −1 is the only value.

### (b) 1 mark
- **Answer.** −1. **Scheme (S p5).** B1 (1.1b).
- **Report (R p22).** "about two-thirds" correct.

## C-4 (4 marks) A 4 × 4 game with no stable solution

**Given.** Rows A: 3, −2, 1, 4. B: 5, 1, −4, 1. C: 2, −1, 1, 2. D: −3, 0, 2, −1. Columns W, X, Y, Z. The question states that no strategy of either player is dominated (confirmed by script) (Q p3).

### (a) 3 marks
- **Ask.** Prove there is no stable solution.
- **Steps.** Row minima −2, −4, −1, −3: max −1. Column maxima 5, 1, 2, 4: min 1. Max of row minima ≠ min of column maxima, so no stable solution.
- **Scheme (S p5).** M1 (3.1a): the four row minima or the four column maxima. A1 (1.1b): −1 and 1. R1 (3.2a): argument that the two named quantities are unequal, with the conclusion.
- **Report (R p22).** "just under half" got all 3 marks, "over 80%" at least 2. Writing only 1 ≠ −1 was not enough for R1: the statement had to say that max(row minima) does not equal min(column maxima).

### (b) 1 mark
- **Ask.** Each player's play-safe strategy. **Answer.** C for the row player, X for the column player.
- **Scheme (S p6).** B1 (2.2a): both.
- **Report (R p22).** "Over 80%" got it.

## C-5 (6 marks) Dominance, Simplex tableau and one iteration

**Given.** Rows J1: 2, 7, 6. J2: 5, 5, 1. J3: 4, 3, 8. J4: 1, 6, 4. Columns S1, S2, S3. The LP is printed: maximise P = v subject to 2p1 + 5p2 + 4p3 ≥ v, 7p1 + 5p2 + 3p3 ≥ v, 6p1 + p2 + 8p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0 (Q p4).

### (a) 1 mark
- **Ask.** Why J4 is never played. **Answer.** J1 dominates it (2 > 1, 7 > 6, 6 > 4).
- **Scheme (S p6).** B1 (2.4): J4 is dominated by J1, or equivalent.
- **Report (R p23).** "The vast majority" got it, for naming J1 (printed as "the strategy J1") and using "dominates" or "is dominated by".

### (b)(i) 2 marks
- **Ask.** Complete the initial tableau in a printed grid: headings P, v, p1, p2, p3, four blank headings, value; five rows (Q p5).
- **Answer** (columns P, v, p1, p2, p3, s1, s2, s3, s4, value):

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | −1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −7 | −5 | −3 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | −6 | −1 | −8 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Scheme (S p6).** M1 (3.1a): four slack variables in the headings and at least two correct rows. A1 (1.1b): all rows correct. The scheme names the slacks r, s, t, u.
- **Report (R p23).** "just over half" succeeded; "The vast majority" used four slacks; "Most of the mistakes" were sign errors, "often" on the slacks.

### (b)(ii) 2 marks
- **Ask.** One Simplex iteration.
- **Steps.** Only the v column is negative in the objective row, so v enters. The ratios for the three constraint rows are all 0 (a three-way tie), and the probability-sum row has a 0 under v so cannot be the pivot row.
- **Answer, pivot on the first constraint** (the one the scheme prints):

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −2 | −5 | −4 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | −5 | 0 | 1 | −1 | 1 | 0 | 0 | 0 |
| 0 | 0 | −4 | 4 | −4 | −1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Valid alternatives** (script; scheme silent on them):
  - Pivot on the second constraint, rows: 1, 0, −7, −5, −3, 0, 1, 0, 0 | 0; 0, 0, 5, 0, −1, 1, −1, 0, 0 | 0; 0, 1, −7, −5, −3, 0, 1, 0, 0 | 0; 0, 0, 1, 4, −5, 0, −1, 1, 0 | 0; sum row unchanged.
  - Pivot on the third constraint, rows: 1, 0, −6, −1, −8, 0, 0, 1, 0 | 0; 0, 0, 4, −4, 4, 1, 0, −1, 0 | 0; 0, 0, −1, −4, 5, 0, 1, −1, 0 | 0; 0, 1, −6, −1, −8, 0, 0, 1, 0 | 0; sum row unchanged.
- **Scheme (S p6).** M1 (3.1a): at least one non-pivot row correctly modified. A1 (1.1b): all rows correct.
- **Report (R p23).** "less than half" got both marks; "The most common mistake" was pivoting on the probability-sum row.

### (c) 1 mark
- **Given.** Part of the final tableau: p1 = 1/12, p2 = 1/2 as basic values (Q p5).
- **Ask.** The probability of J3. **Answer.** 1 − 1/12 − 1/2 = 5/12. (The script gives the same optimum and value 13/3.)
- **Scheme (S p7).** B1 (2.2a): 5/12.
- **Report (R p23).** "the vast majority" correct; "A common incorrect answer" was zero.

## C-6 (6 marks) Stable solution and a marble challenge

**Given.** Rows X1: −4, 1, −3. X2: 4, −3, −3. X3: −1, 1, −2. Columns Y1, Y2, Y3 (Q p6).

### (a) 3 marks
- **Ask.** Show there is a stable solution.
- **Steps.** Row minima −4, −3, −2: max −2. Column maxima 4, 1, −2: min −2. Equal, so there is a stable solution (value −2).
- **Scheme (S p7).** M1 (1.1a): row minima or column maxima correct, or at least one dominated strategy identified. A1 (1.1b): both −2 values, or reduction by dominance to 1 × 1. R1 (2.1): complete argument.
- **Valid alternative.** Dominance: X3 weakly dominates X1, Y3 weakly dominates Y2; Y1 then goes, then X2, leaving X3 against Y3 (J).
- **Report (R p23).** "Well over a half" got all 3; where marks were lost it was "often" the final R mark for an incomplete argument.

### (b) 1 mark
- **Answer.** X3 and Y3. **Scheme (S p7).** B1 (1.1b). **Report (R p23).** 95% got it.

### (c) 2 marks
- **Given.** Entries are marbles won by the row player each game; games repeat until one player has 24 more than the other (Q p6).
- **Ask.** Explain why at least 3 games are needed.
- **Steps.** The largest amount either can win in one game is 4. The game is zero-sum, so the other loses the same, and the difference changes by at most 8 in a game. 24 ÷ 8 = 3, so at least 3 games.
- **Scheme (S p7).** E1 (3.1b): identifies the largest outcome in one game from the matrix. E1 (2.4): links that value to the least number of games. The typical solution uses the 8 per game difference and notes that 3 games would do it if that outcome repeated.
- **Trap (J).** Using 4 as the change in difference gives 6 games, which is wrong.
- **Report (R p23).** "Approximately a half" got both, "three-quarters" at least one; "The most common reason" for loss was not linking the calculation to "at least 3".

## C-7 (1 mark) Pick the strategy never to play

**Given.** Rows J1: −2, 3, 2. J2: 3, 2, 0. J3: 4, −1, 3. J4: 3, 1, 0. Columns H1, H2, H3. No stable solution. Circle one of J1-J4 (Q p7).
- **Answer.** J4: J2 dominates it (3 = 3, 2 > 1, 0 = 0), a weak dominance.
- **Scheme (S p8).** B1 (1.1b). A right circle with no working is the whole mark.
- **Report (R p23).** "The vast majority" correct.

## C-8 (7 marks) Dominance, mixed strategy, expected number of plays

**Given.** Rows K1: 4, 1, −2. K2: −4, −2, 0. K3: −2, −1, 2. Columns L1, L2, L3. No stable solution (Q p7).

### (a) 1 mark
- **Answer.** K3 dominates K2 (−2 > −4, −1 > −2, 2 > 0).
- **Scheme (S p8).** B1 (1.1b): K3 dominates K2.
- **Report (R p23).** "The vast majority" got it; those who did not "often" confused "dominated by" with "dominates".

### (b) 6 marks
- **Ask.** The game is played 20 times with the row player using the optimal mix; find the expected number of times K3 is played, fully justified.
- **Steps.** K1 with p, K3 with 1 − p. Gains: L1 6p − 2; L2 2p − 1; L3 2 − 4p. Lower boundary is highest where L2 meets L3: 2p − 1 = 2 − 4p, p = 1/2. K3 has probability 1/2, so 20 × 1/2 = 10. Value 0 (not asked).
- **Trap (J).** L1 and L3 meet at p = 0.4, where L2 is lower (−0.2), so that crossing overstates the guarantee.
- **Scheme (S p9).** B1 (3.3): defines a probability variable (may be implied). M1 (3.4): one expected gain. A1 (1.1b): all three. M1 (1.1a): straight-line graph with a vertical axis and one of their gains sketched correctly (may be implied). A1 (1.1b): correct optimal intersection and value of the variable. B1F (3.2a): the number of times K3 is played.
- **Report (R p23).** "less than half" got full marks. Drawing a graph was "much more successful" than solving all three pairwise equations, which "often" led to a wrong probability; "Another common source of mistakes" was a poorly plotted graph drawn without a ruler.

## C-9 (6 marks) Dominated strategy, no stable solution, exploiting play-safe

**Given.** Rows A: −3, 2, 3. B: 6, 0, −4. C: 7, −1, 1. D: 6, −2, 1. Columns X, Y, Z (Q p8).

### (a) 1 mark
- **Answer.** D: C is at least as good in every column (7 > 6, −1 > −2, 1 = 1).
- **Scheme (S p9).** B1 (3.5c): D is dominated by C, so is not played.
- **Report (R p23).** "Around three-quarters" got it; marks were "often" lost for the wrong strategy or no reason.

### (b) 3 marks
- **Ask.** Does a stable solution exist? Fully justified.
- **Steps.** Row minima −3, −4, −1, −2: max −1. Column maxima 7, 2, 3: min 2. Unequal, so none.
- **Scheme (S p10).** M1 (3.1a): all row minima or all column maxima (may be shown round the table; including D or not is ignored). A1 (1.1b): −1 and 2. R1 (3.2a): shows they differ and concludes, with correct terms.
- **Report (R p23).** "Just over half" got 3; "The main reason" for loss was not saying fully why none exists.

### (c) 2 marks
- **Given.** The column player always plays safe. **Ask.** How the row player maximises the expected pay-off.
- **Answer.** The column player's play-safe strategy is Y; the best entry in column Y is A's 2, so always play A.
- **Scheme (S p10).** E1 (2.4): identifies Y as the opponent's play-safe strategy. B1 (1.1b): play A.
- **Report (R p23).** "just under three quarters" got both; "fewer students" gave the explanation than named A.

## C-10 (5 marks) Reading a linear programming formulation

**Given.** A game with no stable solution. Row player has K1, K2, K3; variables v, p1, p2, p3. LP: maximise v subject to 7p1 + p2 + 8p3 ≥ v, 3p1 + 7p2 + 2p3 ≥ v, 9p1 + 2p2 + 4p3 ≥ v, p1 + p2 + p3 ≤ 1, and p1, p2, p3 ≤ 0 as printed (Q p9).

### (a)(i) 1 mark
- **Ask.** Why p1 + p2 + p3 ≤ 1 is needed. **Answer.** The three probabilities cannot total more than 1.
- **Scheme (S p10).** E1 (2.4): that reason.

### (a)(ii) 1 mark
- **Ask.** Why p1, p2, p3 ≥ 0 is needed. **Answer.** A probability cannot be negative.
- **Scheme (S p10).** E1 (2.4).
- **Printed defect (Q p9).** The LP shows ≤ 0 where (a)(ii) and the maths need ≥ 0.
- **Report (R p24), for (a)(i) and (ii).** "approximately two-thirds" got each mark; "Common mistakes" were not explaining in terms of the three probabilities, or explaining by dominance.

### (b) 3 marks
- **Ask.** Complete the 3 × 3 pay-off matrix; the K1, J1 entry 7 is printed.
- **Steps.** Each inequality is one column of the matrix, its coefficients running down K1, K2, K3.
- **Answer.** K1: 7, 3, 9. K2: 1, 7, 2. K3: 8, 2, 4. Optimal row mix 3/5, 2/5, 0 with value 23/5 (script; not asked).
- **Note (J).** The LP does not say which of the second and third inequalities belongs to J2 and which to J3; the scheme takes them in printed order and is silent on a swap.
- **Scheme (S p11).** M1 (3.4): at least two correct entries from the model. A1 (1.1b): two correct columns or two correct rows. A1 (1.1b): all correct.
- **Report (R p24).** "Over three quarters" got all 3; "by far the most common loss" was writing the transpose.

## C-11 (6 marks) Play-safe with a tie, then neither plays safe

**Given.** Rows V1: −150, 300, −250. V2: −100, 0, 75. V3: 75, −200, 50. Columns W1, W2, W3 (Q p9).

### (a) 4 marks
- **Ask.** Play-safe strategies for both players, fully justified.
- **Steps.** Row minima −250, −100, −200: max −100, so V2. Column maxima 75, 300, 75: min 75, attained twice, so W1 and W3.
- **Scheme (S p11).** M1 (1.1a): row minima. A1 (1.1b): V2. M1 (1.1a): column maxima. A1 (1.1b): both W1 and W3.

### (b) 2 marks
- **Given.** Neither player plays a play-safe strategy. **Ask.** The best possible outcome for the column player.
- **Steps.** The column player must play W2; the row player plays V1 or V3. Under W2 these give the row player 300 or −200. The column player's best is a gain of 200 (against V3).
- **Scheme (S p11).** M1 (3.1b): identifies the possible outcomes or strategies, following through from (a). A1F (2.2a): correct best outcome (gain 200).

## C-12 (14 marks) Full LP route for a 3 × 3 game

**Given.** Rows A1: 3, 1, 4. A2: 2, 3, 2. A3: 6, 2, 1. Columns R1, R2, R3. No stable solution. Variables p1, p2, p3, v defined (Q p10). No strategy is dominated (script; the scheme says so too).

### (a) 4 marks
- **Ask.** Formulate as a linear programming problem.
- **Answer.** Maximise P = v subject to 3p1 + 2p2 + 6p3 ≥ v, p1 + 3p2 + 2p3 ≥ v, 4p1 + 2p2 + p3 ≥ v, p1 + p2 + p3 ≤ 1, p1, p2, p3 ≥ 0.
- **Scheme (S p12).** M1 (3.1a): at least one correct expression in the three probabilities. A1 (1.1b): all three inequalities with v. B1 (1.1b): the probability-sum condition. A1 (1.1b): the full formulation, with the words "maximise" and "subject to" and the non-negativity conditions.
- **Printed defect (S p12).** The typical solution prints p1, p2, p3 ≥ 1; it should be ≥ 0.

### (b)(i) 3 marks (printed on the question page as "(a)(i)")
- **Ask.** Complete the initial tableau in a printed grid (same layout as C-5) using the formulation (Q p11).
- **Answer** (columns P, v, p1, p2, p3, s1, s2, s3, s4, value):

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | −1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −1 | −3 | −2 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | −4 | −2 | −1 | 0 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Scheme (S p12).** M1 (3.1a): their LP turned into a tableau with four slack variables in the headings. A1 (1.1b): two correct rows. A1 (1.1b): all rows.

### (b)(ii) 3 marks
- **Ask.** One iteration. v enters; all three constraint ratios are 0.
- **Answer, pivot on the first constraint** (the one printed):

| P | v | p1 | p2 | p3 | s1 | s2 | s3 | s4 | value |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | −3 | −2 | −6 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 2 | −1 | 4 | −1 | 1 | 0 | 0 | 0 |
| 0 | 0 | −1 | 0 | 5 | −1 | 0 | 1 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

- **Valid alternatives** (script; scheme silent):
  - Pivot on the second constraint, rows: 1, 0, −1, −3, −2, 0, 1, 0, 0 | 0; 0, 0, −2, 1, −4, 1, −1, 0, 0 | 0; 0, 1, −1, −3, −2, 0, 1, 0, 0 | 0; 0, 0, −3, 1, 1, 0, −1, 1, 0 | 0; sum row unchanged.
  - Pivot on the third constraint, rows: 1, 0, −4, −2, −1, 0, 0, 1, 0 | 0; 0, 0, 1, 0, −5, 1, 0, −1, 0 | 0; 0, 0, 3, −1, −1, 0, 1, −1, 0 | 0; 0, 1, −4, −2, −1, 0, 0, 1, 0 | 0; sum row unchanged.
- **Scheme (S p13).** M1 (3.1a): one non-pivot row correctly modified. A1 (1.1b): at least three rows correct. A1 (1.1b): all rows.

### (c)(i) 1 mark
- **Given.** Part of the final tableau: basic values p1 = 0.25, p2 = 0.70, p3 = 0.05 (Q p11).
- **Answer.** A1 0.25, A2 0.70, A3 0.05.
- **Scheme (S p13).** B1 (3.2a): read from the tableau.

### (c)(ii) 1 mark
- **Ask.** The value of the game. **Answer.** 3 × 0.25 + 2 × 0.70 + 6 × 0.05 = 2.45. All three columns give 2.45 (script).
- **Scheme (S p13).** B1 (2.2a): 2.45.

### (d) 2 marks
- **Given.** The column player now always plays R2. **Ask.** How (c)(i) should change, and the row player's maximum expected pay-off.
- **Answer.** Column R2 is 1, 3, 2: always play A2; pay-off 3.
- **Scheme (S p13).** E1 (2.4): play A2 every time. E1 (3.2a): maximum expected pay-off 3.

## C-13 (5 marks) Stable solution, value, play-safe

**Given.** Rows S1: 4, −4, 0. S2: −12, 0, 10. S3: 10, 4, 6. Columns H1, H2, H3 (Q p12).

### (a) 3 marks
- **Ask.** Show there is a stable solution.
- **Steps.** Row minima −4, −12, 4: max 4. Column maxima 10, 4, 10: min 4. Equal.
- **Scheme (S p14).** M1 (1.1a): row minima or column maxima, or one dominated strategy. A1 (1.1b): both values 4, or a 2 × 2 matrix by dominance. R1 (2.1): complete argument.
- **Valid alternative.** S3 dominates S1 and H2 dominates H3, giving 2 × 2; then S3 dominates S2 and H2 dominates H1, giving the single entry 4 (J).

### (b)(i) 1 mark
- **Answer.** 4. **Scheme (S p14).** B1 (1.1b).

### (b)(ii) 1 mark
- **Answer.** S3 and H2. **Scheme (S p14).** B1 (1.1b).
- **Printed defect (J) (Q p12).** The question does not say whose pay-offs the matrix shows; (b)(i) and the row layout imply the row player.

## C-14 (12 marks) Mixed strategy written with sin² θ and cos² θ

**Given.** Rows A: −1, 3, 4. B: 3, 2, 1. Columns X, Y, Z (Q p12).

### (a)(i) 3 marks
- **Ask.** Show there is no stable solution.
- **Steps.** Row minima −1, 1: max 1. Column maxima 3, 3, 4: min 3. Unequal.
- **Scheme (S p15).** M1 (3.1a): four or more of the five values. A1 (1.1b): all, with max of row minima and min of column maxima stated. R1 (3.2a): unequal, so no stable solution.

### (a)(ii) 1 mark
- **Ask.** Using (a)(i), the interval containing the value V. **Answer.** 1 < V < 3 (the value is 13/7).
- **Scheme (S p15).** B1F (3.2a): from their two values; weak inequalities condoned.

### (b)(i) 2 marks
- **Given.** A with probability sin² θ, B with cos² θ, 0° ≤ θ ≤ 90° (Q p13).
- **Ask.** Show the expected gain against X is 3 − 4 sin² θ.
- **Steps.** −sin² θ + 3 cos² θ = −sin² θ + 3(1 − sin² θ) = 3 − 4 sin² θ.
- **Scheme (S p15).** M1 (3.1a): unsimplified expected gain against X. A1 (1.1b): uses sin² θ + cos² θ = 1 with every step shown, no errors.

### (b)(ii) 1 mark
- **Answer.** 2 + sin² θ. **Scheme (S p15).** B1 (1.1b).

### (b)(iii) 1 mark
- **Answer.** 1 + 3 sin² θ. **Scheme (S p15).** B1 (1.1b).

### (c) 4 marks
- **Ask.** Using (b), find θ for the optimal mix, to 3 significant figures.
- **Steps.** With s = sin² θ, plot 3 − 4s, 2 + s, 1 + 3s on 0 ≤ s ≤ 1. The lower boundary peaks where the X and Z lines meet: 3 − 4s = 1 + 3s, s = 2/7. θ = 32.3° (32.31°).
- **Scheme (S p16).** M1 (3.1a): graph with a vertical axis and two gains correct, or an equation in sin² θ from any two of the three. A1 (1.1b): correct optimal intersection identified from the graph. M1 (1.1a): equation from the X and Z gains. A1 (1.1b): θ to 3 significant figures, correct solution only.
- **Note (J).** The second mark is worded from the graph; an equation alone earns the first mark by its "or" route, and the scheme is silent on whether it can earn the second without a graph.

## C-15 (10 marks) The opponent's matrix, dominance, and the column player's mix

**Given.** Rows A1: 2, −1, 3. A2: −4, −2, 2. A3: 0, 1, 1. A4: −3, 2, −2. Columns B1, B2, B3 (Q p13).

### (a)(i) 2 marks
- **Ask.** The pay-off matrix for the column player.
- **Answer.** Swap rows and columns and change every sign. Rows B1: −2, 4, 0, 3. B2: 1, 2, −1, −2. B3: −3, −2, −1, 2 (columns A1, A2, A3, A4).
- **Scheme (S p17).** M1 (AO1.1a): a 3 × 4 transposed matrix with any twelve entries. A1 (AO1.1b): all correct.
- **Report (R p24).** Answered "extremely well", "nearly all students"; "The most successful solutions" labelled the strategies.

### (a)(ii) 2 marks
- **Ask.** Why that matrix can be written as the 2 × 3 matrix −2, 0, 3; 1, −1, −2 (Q p14).
- **Answer.** For the column player, B1 dominates B3 (−2 > −3, 4 > −2, 0 > −1, 3 > 2), so row B3 goes. A1 dominates A2 for the row player (in the new matrix −2 < 4, 1 < 2, −3 < −2), so column A2 goes. Left: columns A1, A3, A4.
- **Scheme (S p17).** E1 (AO2.4): B1 dominates B3, in game theory language. E1 (AO2.4): how A2 is dominated.
- **Report (R p24).** "less well": "some responses" said nothing about dominance or reversed the language. "Many students" saw that once B3 is removed, A2 is also dominated by A1, A3 and A4.

### (b) 6 marks
- **Given.** No stable solution; the column player uses the optimal mix. **Ask.** The value of the game for the row player.
- **Steps.** B1 with p, B2 with 1 − p. Column player's gain: against A1 1 − 3p; A3 p − 1; A4 5p − 2. The lower boundary peaks where A1 meets A3: p = 1/2, value to the column player −1/2, so value to the row player 1/2.
- **Scheme (S p17).** B1 (AO3.3): defines a probability variable (may be implied). M1 (AO3.4): one expected gain. A1 (AO1.1b): all three. M1 (AO1.1a): graph with a vertical axis and their three gains (one slip allowed). A1 (AO1.1b): correct optimal intersection and probability. B1F (AO2.2a): their value for the row player.
- **Valid alternative (J).** Work in the row player's pay-offs with the same p: 3p − 1, 1 − p, 2 − 5p; minimise the upper boundary, giving p = 1/2 and value 1/2. The row player's own optimum is A1 1/4, A3 3/4 (script).
- **Report (R p24).** "Many" defined the variable and found three gains from the reduced matrix; the best sketched a graph and circled the point, then changed the sign. Errors: using p − 1 as B2's probability, or sign errors in brackets. "Some students" gave no graph or sketch to justify which two gains they equated and "were therefore at risk" of no method credit.

## C-16 (1 mark) Pick the play-safe strategy

**Given.** Rows A: −1, 0, 2. B: −2, −1, 3. C: 5, −2, −3. D: 6, −2, 0. Columns X, Y, Z. Circle A, B, C or D (Q p14).
- **Answer.** A (row minima −1, −2, −3, −2).
- **Scheme (S p18).** B1 (AO1.1b). A right choice with no working is the whole mark.
- **Report (R p24).** "The vast majority" correct.

## C-17 (4 marks) Explain why the value is 2

**Given.** Rows A1: 2, 2, 3. A2: 0, 3, 5. A3: −1, 2, −2. Columns S1, S2, S3 (Q p14).

### (a) 3 marks
- **Ask.** Explain why the value of the game is 2.
- **Steps.** Row minima 2, 0, −2: max 2. Column maxima 2, 3, 5: min 2. Equal, so there is a stable solution and the value is 2.
- **Scheme (S p18), main route.** M1 (AO1.1a): four or more row minima and column maxima. A1 (AO1.1b): all. E1 (AO2.4): the two are equal, so there is a stable solution and the value is 2; "maximin" and "minimax" allowed.
- **Scheme (S p18), dominance route.** M1: reduces to 2 × 3 or 3 × 2 (A1 or A2 dominates A3). A1: reduces to 1 × 1 (S1 then dominates S2 and S3; A1 then dominates A2), or all remaining minima and maxima. E1: each player always plays the one strategy so the row player gains 2 each game, or the equality argument.
- **Note (J).** A1's dominance over A3 is weak (2 = 2 under S2). The column player has other optimal mixes (S1 with probability at least 1/3, the rest S2; script), but only S1 is play-safe.
- **Report (R p24).** "Nearly 90%" scored at least one; "many" scored 2 but lost the third for a thin explanation, "Many" not making the equality of the two values clear and "many" not relating it back to the value. Correct 1 × 1 dominance solutions occurred; "the most prevalent" error was taking row maxima and column minima.

### (b) 1 mark
- **Answer.** A1 and S1.
- **Scheme (S p18).** B1 (AO1.1b): both; writing just the two labels is condoned.

## C-18 (11 marks) Play-safe, dominance, mixed strategy, assumption

**Given.** Rows P: 3, −1, 1. Q: −2, 0, 1. R: 4, −1, −1. Columns X, Y, Z (Q p15).

### (a) 3 marks
- **Ask.** Play-safe strategies for both players.
- **Steps.** Row minima −1, −2, −1: max −1, attained by P and by R. Column maxima 4, 0, 1: min 0, so Y.
- **Scheme (S p19).** M1 (AO1.1a): all three row minima, or all the column maxima (three, or two after removing Z). A1 (AO1.1b): −1 and 0. A1 CAO (AO3.2a): correct statement for each player; the typical solution writes "R (or P)".
- **Note (J).** The scheme's wording suggests naming either P or R is enough; it does not say so.

### (b) 1 mark
- **Answer.** The column player never plays Z: Y is at least as good in every row (−1 < 1, 0 < 1, −1 = −1), so Y dominates Z.
- **Scheme (S p19).** E1 (AO2.4): names the strategy and justifies by dominance.

### (c)(i) 5 marks
- **Ask.** An optimal mixed strategy for the row player.
- **Steps.** With Z gone, R dominates P (4 > 3, −1 = −1). Q with p, R with 1 − p. Against X: 4 − 6p. Against Y: p − 1. Equal at p = 5/7. So Q 5/7, R 2/7, P 0.
- **Uniqueness.** This is the only optimal mix, despite "an" in the question (script).
- **Scheme (S p20).** B1 (AO1.1a): R dominates P (may be implied). M1 (AO3.3): defines a probability variable. A1 (AO1.1b): both gains. A1F (AO2.2a): states that with no stable solution the optimum is where their two gains are equal, and solves. E1 (AO3.4): the mixed strategy stated in context.
- **Working expected.** No graph is shown for this 2 × 2 case.

### (c)(ii) 1 mark
- **Answer.** −2/7. **Scheme (S p20).** B1F (AO1.1b): their p in one of their gains.

### (c)(iii) 1 mark
- **Ask.** An assumption needed for −2/7 to be the most the row player can expect.
- **Answer.** The column player plays an optimal mix (here X 1/7, Y 6/7).
- **Scheme (S p20).** E1 (AO3.5b): recognises the row player could do better if the opponent does not play an optimal mixed strategy.

## C-19 (6 marks) Mixed strategy with one dominated row

**Given.** Rows A: 2, 1, −1. B: −3, −2, 2. C: −3, −4, 1. Columns X, Y, Z. No stable solution (Q p16).
- **Ask.** The row player's optimal mixed strategy. The question does not say "fully justify" and has no parts.
- **Steps.** B dominates C (−3 = −3, −2 > −4, 2 > 1). A with p, B with 1 − p. Gains: X 5p − 3; Y 3p − 2; Z 2 − 3p. Lower boundary peaks where Y meets Z: p = 2/3. So A 2/3, B 1/3, C 0. Value 0.
- **Scheme (S p21).** B1 (AO2.2a): C is dominated. M1 (AO3.3): defines a probability variable. A1 (AO1.1b): all three gains. M1 (AO1.1a): graph with a vertical axis and one of their gains plotted correctly (may be implied). A1 (AO1.1b): correct optimal intersection from their graph and their p. E1 (AO3.2a): the mixed strategy stated in context.
- **Right answer, no working.** Scheme silent; only the graph mark is flagged as able to be implied.

---

## Across the entries: what the work must look like

Facts about these pages only; marking detail is per entry above and nothing here is a general marking rule.

- **Stable solution or not, shown from row minima and column maxima:** C-1(a), C-3(a), C-4(a), C-6(a), C-9(b), C-13(a), C-14(a)(i), C-17(a). Except in C-3 (an unknown entry), the last of the three marks is for the argument and conclusion.
- **Dominance offered by the scheme as a route to a stable solution:** C-6(a), C-13(a), C-17(a).
- **Play-safe ties:** C-11 (two for the column player, both required for the mark), C-18 (two for the row player), C-14 (X and Y both have column maximum 3; not asked). Also not asked: C-2(a) (column player, X and Z), C-7 (row player J2 and J4; column player H2 and H3), C-8 (row player, K1 and K3), C-15 (column player, B1 and B2).
- **Mixed strategies.** 2 × 2 by equating: C-1(b), C-18(c). Three opposing strategies with a graph in the scheme: C-2(a)(ii), C-8(b), C-14(c), C-15(b), C-19. In all five the optimum is a single crossing of one rising and one falling line (J).
- **Linear programming.** Inequalities only: C-2(b). Full formulation: C-12(a). Tableau and one iteration: C-5(b), C-12(b). Read the final tableau: C-5(c), C-12(c); both print only part of it (C-5(c): p1 and p2 columns, so p3 comes from the sum being 1; C-12(c): the three probabilities and no v). Explain conditions and rebuild the matrix: C-10. In every formulation here each inequality is one column written as ≥ v, the sum is written ≤ 1, and no constant is added to make entries positive (all entries in C-5, C-10, C-12 and C-2(b) are already positive).
- **Ties in the algorithm.** C-5(b)(ii) and C-12(b)(ii) have a three-way ratio tie at 0; each scheme prints only the pivot on the first constraint and is silent on the others.
- **One-mark choose entries:** C-7, C-16.
- **Right answer with no working.** No scheme states a rule. Where "PI" is printed it is on the particular mark listed in that entry (C-1(b), C-2(a)(ii), C-8(b), C-15(b), C-18(c)(i), C-19).

## Printed defects (all found)

| Entry | Where | Defect |
|---|---|---|
| C-1(b) | S p3 | Typical solution: reduced matrix C3 row shows 3, 4 (should be 2, 4); 6p + 4 = p + 2 (should be −6p + 4); C1 given as 5/7 (should be 2/7) |
| C-3(a) | S p5 | "−1 or x" for max of row minima and min of column maxima does not hold for every x (see the entry) (J) |
| C-10 | Q p9 | LP prints p1, p2, p3 ≤ 0; should be ≥ 0, as part (a)(ii) says |
| C-12(a) | S p12 | Typical solution prints p1, p2, p3 ≥ 1; should be ≥ 0 |
| C-12 | Q p11 | The tableau parts are labelled (a)(i), (a)(ii) after part (a); there is no (b) label (the scheme calls them (b)) |
| C-13 | Q p12 | The matrix is not said to be for either player (J) |
| C-5(b), C-12(b) | S p6, p12-13 | Scheme tableaux head the probability columns P1, P2, P3 (capitals, beside the objective P); the question grids use p1, p2, p3 |

## Read and not read

- Viewed as page images: `spec.pdf` 2 of 2, `AS.pdf` 1 of 1, `C.pdf` 16 of 16, `Cm.pdf` 24 of 24 (p1 blank, p2-21 schemes, p22-24 reports). S p3 and p12 zoomed where a defect was found.
- Not read by this record: the textbook files and the legacy exam files.
