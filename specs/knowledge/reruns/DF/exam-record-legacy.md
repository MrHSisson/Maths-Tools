# DF Game theory: legacy exam record

Status: built by one agent, not audited.

Sources: `L1.pdf` (legacy exam questions, 18 pages) and `L1m.pdf` (65 pages: p1 blank, p2-57 mark schemes, p58-65 examiner reports). Page numbers below are PDF page numbers: `Q p` = `L1.pdf`, `S p` = `L1m.pdf` scheme, `R p` = `L1m.pdf` report.

Every game was solved from the question page before any scheme page was opened, by an exact-fraction script that found the row minima, column maxima, dominance, the value and every optimal mixed strategy for both players. The Simplex question had every tied pivot computed. Judgements are marked (J). Questions are described, not copied. "The row player" and "the column player" name the two players unless a context gives a role. In every matrix below the entries are the row player's pay-offs, listed row by row in column order, unless a line says otherwise.

**Series, year and level:** neither file prints a series, year or level on any page. The reports speak of "this unit", "the paper" and "the specification" (R p58, p61, p64-65) without naming them.

**Use of this pack:** legacy entries show other styles only. They never change order, wording or marks (RUNBOOK section 2).

**Scheme conventions:** `L1m.pdf` prints no general marking guidance and no key to its codes (M1, m1, A1, A2, B1, B1F, E1, CSO, CAO, AG, PI, OE, SC, ft, a tick). Where an entry says "scheme silent", the page says nothing on that point. "Crossing" means the point where two expected-gain lines meet; crossings quoted as traps were computed by script.

## Index of entries

All 27 entries are DF. None belongs mainly to another Decision topic; L-23 also uses the Simplex method (linear programming, DD) inside a game (J). Clauses and level are judgements (J) from what each part asks against the specification wording recorded in `exam-record-current.md`; this pack prints neither. "AS" means every part can be done with DF1-DF5; "A" means at least one part needs DF6.

| ID | Marks | Q p | S p | R p | What is examined (J) | Clauses (J) | Level (J) |
|---|---:|---|---|---|---|---|---|
| L-1 | 5 | 1 | 2 | 58 | stable solution in 3 × 4; play-safe; saddle point | DF2, DF3 | AS |
| L-2 | 12 | 1 | 3-5 | 58 | dominance; 2 × 3 by graph; value; other player's strategy | DF4, DF5 | AS |
| L-3 | 15 | 2 | 6-7 | 58 | play-safe; no stable solution; dominance; other player's matrix; strategy and value for that player | DF1-DF5 | AS |
| L-4 | 13 | 2-3 | 8-9 | 58 | zero-sum meaning; play-safe; dominance; 2 × 3 by graph | DF1, DF2, DF4, DF5 | AS |
| L-5 | 11 | 3-4 | 10-11 | 59 | stable solution in 4 × 3; value for the column player; second game by dominance and 2 × 2 | DF2-DF5 | AS |
| L-6 | 13 | 4 | 11-13 | 59-60 | entries in x; no stable solution; dominance; 2 × 3 by graph | DF3, DF4, DF5 | AS |
| L-7 | 15 | 4-5 | 14-16 | 60 | stable solution; second game: 2 × 3 by graph, then the column player's strategy | DF2, DF3, DF5 | AS |
| L-8 | 12 | 5-6 | 17-19 | 60 | stable solution; second game: 2 × 3 by graph; value | DF2, DF3, DF5 | AS |
| L-9 | 13 | 6 | 20-22 | 61 | 2 × 3 by graph; show the value; column player's strategy | DF5 | AS |
| L-10 | 10 | 6-7 | 23-24 | 61 | stable solution; second game with unknown entry x found from the value | DF2, DF3, DF5 | AS |
| L-11 | 11 | 7 | 24-26 | 61 | zero-sum meaning; play-safe; dominance; 2 × 3 by graph | DF1, DF2, DF4, DF5 | AS |
| L-12 | 13 | 8 | 26-29 | 62 | zero-sum meaning; no stable solution; dominance; 2 × 3 by graph | DF1, DF3, DF4, DF5 | AS |
| L-13 | 13 | 8-9 | 30-32 | 62 | 2 × 3 by graph; show the value; column player's strategy | DF5 | AS |
| L-14 | 13 | 9 | 33-35 | 62 | stable solution, play-safe, value; second game 2 × 3 by graph | DF2, DF3, DF5 | AS |
| L-15 | 14 | 10 | 35-37 | 63 | play-safe; no stable solution; dominance; expressions, graph, strategy, value as separate parts | DF2-DF5 | AS |
| L-16 | 12 | 11 | 37-39 | 63 | context game; dominance on both sides; play-safe in the 2 × 2; mixed strategy | DF2-DF5 | AS |
| L-17 | 13 | 11-12 | 40-42 | 63 | zero-sum meaning; no stable solution; dominance; 2 × 3 by graph | DF1, DF3, DF4, DF5 | AS |
| L-18 | 11 | 12 | 42-43 | 63-64 | no stable solution; dominance; 2 × 3 by graph | DF3, DF4, DF5 | AS |
| L-19 | 13 | 13 | 44-46 | 64 | dominance; 2 × 3; show the value; show one probability of the column player | DF4, DF5 | AS |
| L-20 | 11 | 13-14 | 46-47 | 64 | explain a reduction to 2 × 2; both strategies and value | DF4, DF5 | AS |
| L-21 | 12 | 14 | 47-48 | 64 | stable solution; saddle point; unknown x from the value | DF2, DF3, DF5 | AS |
| L-22 | 10 | 15 | 49-50 | 64 | no stable solution; dominance; column player's strategy from the given value | DF3, DF4, DF5 | AS |
| L-23 | 18 | 15-16 | 50-52 | 64 | dominance; LP inequalities; Simplex iteration; final tableau; other player's strategy | DF4, DF5, DF6 | A |
| L-24 | 11 | 17 | 52-54 | 65 | context game; dominance; 2 × 3; ratio of plays; value | DF4, DF5 | AS |
| L-25 | 11 | 17-18 | 54-56 | 65 | no stable solution; dominance; 2 × 3; value | DF3, DF4, DF5 | AS |
| L-26 | 6 | 18 | 56 | 65 | pay-off to the column player; stable solution; all saddle points | DF1, DF2, DF3 | AS |
| L-27 | 12 | 18 | 56-57 | 65 | explain a reduction to 2 × 2; both strategies and value | DF4, DF5 | AS |

27 entries, 323 marks (added by script from the part marks on the question pages; all 27 printed scheme totals agree). By level (J): 26 entries (305 marks) AS, 1 entry (18 marks) A (L-23, where parts (a) and (d) use only AS skills). Every entry has a report (R p58-65).

---

## L-1 (5 marks) Stable solution in a 3 × 4 game

**Given.** Rows A: 4, −1, 2, 3. B: 4, 6, 3, 7. C: 1, 3, −2, 4. Columns D, E, F, G (Q p1).

### (a) 4 marks
- **Ask.** Show there is a stable solution and state each player's play-safe strategy.
- **Steps.** Row minima −1, 3, −2: max 3 (row B). Column maxima 4, 6, 3, 7: min 3 (column F). Equal, so stable. Play-safe B and F.
- **Working expected.** The seven numbers beside the matrix, the two named quantities written as equations, then the equality and the conclusion.
- **Scheme (S p2).** M1: one of the two quantities correct, with correct values. A1 (CSO): both correct, written as equations (PI by the next line). E1: the equation and the statement, needing the first two marks. B1: both play-safe strategies.
- **Report (R p58).** Full marks "were rarely achieved". Seven numbers with two circled and "3 = 3" do not score full marks: the report wants maximin(row) = 3, minimax(col) = 3 and then the sentence that they are equal so there is a stable solution. Play-safe strategies were "well-answered".

### (b) 1 mark
- **Ask.** List any saddle points. **Answer.** (B, F) only (value 3).
- **Scheme (S p2).** B1.
- **Report (R p58).** "very few correct answers".

## L-2 (12 marks) Dominance, 2 × 3 by graph, then the other player

**Given.** Rows A: −2, 0, 3. B: 3, −2, −2. C: 4, 1, −1. Columns D, E, F (Q p1).

### (a) 1 mark
- **Ask.** Why the row player should not use B. **Answer.** C beats B in every column (4 > 3, 1 > −2, −1 > −2).
- **Scheme (S p3).** E1: row C greater than row B, or equivalent.
- **Report (R p58).** Name the dominating strategy C; "other strategies are better" is not enough.

### (b) 7 marks
- **Ask.** The row player's optimal mixed strategy and the value.
- **Steps.** A with p, C with 1 − p. Gains: D 4 − 6p; E 1 − p; F 4p − 1. Highest point of the lower boundary is where E meets F: p = 2/5. A 2/5, C 3/5, value 3/5.
- **Traps.** D meets E at p = 3/5 (value 2/5, on the boundary but lower). D meets F at p = 1/2 (above the boundary).
- **Scheme (S p3-4).** M1: expressions, two allowed unsimplified. A1: all three. M1: graph with three lines. A1: with values shown. M1: identifies the correct maximum from their graph. A1: both probabilities stated, from equating the correct two, with the two earlier method marks. B1: value 3/5.
- **Report (R p58).** "Some students" lost marks through inaccurate graphs; the crossings are close, and a scale on the vertical lines is called essential. "A number of students" did not state the value.

### (c) 4 marks
- **Ask.** The column player's optimal mixed strategy.
- **Steps.** D, E, F with p, q, 1 − p − q. Against A: −2p + 3(1 − p − q) = 3/5. Against C: 4p + q − (1 − p − q) = 3/5. So q = 4/5, p = 0: D 0, E 4/5, F 1/5.
- **Carries forward.** The reduced rows A, C and the value from (b).
- **Scheme (S p4-5).** M1: one of the two expressions correct, unsimplified. m1: both of their expressions equated to their value. A1 (CSO): q = 4/5, or finding p. E1: all three probabilities, needing the A mark. **Alternative method:** E1 for stating D has probability 0 (may be earned in the last line); M1 for one equation such as 3(1 − p) = 3/5, p now being E's probability (or for equating the two); m1 p = 4/5; A1 (CSO) E 4/5, F 1/5.
- **Report (R p58).** "The majority" used p, q, 1 − p − q; "a significant number" never equated to the value; "A minority" said D has probability 0 and "almost always scored full marks".

## L-3 (15 marks) Play-safe, dominance and the other player's matrix

**Given.** Rows A: 4, −4, 0. B: −2, −5, 3. C: 2, 1, −2. Columns D, E, F (Q p2).

### (a) 3 marks
- **Ask.** Each player's play-safe strategy.
- **Steps.** Row minima −4, −5, −2: C. Column maxima 4, 1, 3: E.
- **Scheme (S p6).** B1: either C or E. B1: both. E1: all the values shown.

### (b) 1 mark
- **Ask.** Show there is no stable solution. **Answer.** −2 ≠ 1.
- **Scheme (S p6).** E1: the two quantities stated with correct values and shown unequal.
- **Report (R p58) on (a) and (b).** "full marks were rare". Six numbers, two circled, then "1 ≠ −2" does not score full marks.

### (c) 1 mark
- **Ask.** Why the column player never plays D. **Answer.** E is better for them in every row (−4 < 4, −5 < −2, 1 < 2).
- **Scheme (S p6).** E1: column E dominates column D.
- **Report (R p58).** "well answered", "some students" unclear in the statement.

### (d)(i) 2 marks
- **Given.** The matrix 4, 5, −1 over 0, −3, 2, said to be a pay-off matrix for the column player.
- **Ask.** Explain why it is suitable.
- **Steps.** With D removed, the column player's E and F become the rows and A, B, C the columns; each entry is the negative of the original because the game is zero-sum.
- **Scheme (S p6).** E1: signs changed because one player's gain is the other's loss. E1: the gaining player's strategies written as rows.
- **Report (R p58).** "poorly answered".

### (d)(ii) 7 marks
- **Ask.** The column player's optimal strategy, using that matrix.
- **Steps.** E with p, F with 1 − p. Their gains: against A 4p; against B 8p − 3; against C 2 − 3p. B meets C at the top of the lower boundary: p = 5/11. E 5/11, F 6/11.
- **Traps.** A meets B at p = 3/4 and A meets C at p = 2/7; both are above the boundary.
- **Scheme (S p6-7).** M1: two correct expressions. A1: all three. m1: graph with three lines. A1: all correct with values shown. m1: correct maximum from their graph. A1: p = 5/11. A1 (CSO): E 5/11, F 6/11.

### (d)(iii) 1 mark
- **Ask.** The value of the game for the column player. **Answer.** 7/11 (so −7/11 for the row player).
- **Scheme (S p7).** B1.
- **Report (R p58) on the last two parts.** "Many students" got full marks; errors came from inaccurate graphs picking the wrong maximum.

## L-4 (13 marks) Zero-sum meaning, play-safe, dominance, 2 × 3

**Given.** Rows R1: −2, −6, −1. R2: −5, 2, −6. R3: −3, 3, −4. Columns C1, C2, C3 (Q p2).

### (a) 2 marks
- **Ask.** Explain "zero-sum game".
- **Scheme (S p8).** E2,1: for each pair of strategies the two gains add to zero; E1 for the general idea only.
- **Report (R p58).** "In most cases" not enough for full marks; "most candidates" scored one with a phrase such as one player's gain being the other's loss.

### (b) 2 marks
- **Ask.** The column player's play-safe strategy, with a reason. **Answer.** Column maxima −2, 3, −1; least is −2, so C1.
- **Scheme (S p8).** E1: needs those values and the minimum −2 seen. B1: C1.
- **Report (R p58).** The maxima and the statement about their minimum are both needed.

### (c)(i) 2 marks
- **Ask.** Show the matrix reduces to 2 × 3, giving the reason for deleting a row. **Answer.** R3 dominates R2 (−3 > −5, 3 > 2, −4 > −6).
- **Scheme (S p8).** M1: R2 deleted (PI by later work). A1: because R3 dominates it.
- **Report (R p58).** "Most candidates" gave a suitable dominance reason; "other strategies are better than R2" is not enough; "Some" deleted a column instead.

### (c)(ii) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p, R3 with 1 − p. Gains: C1 p − 3; C2 3 − 9p; C3 3p − 4. Highest point of the lower boundary: C1 meets C2 at p = 3/5. R1 3/5, R3 2/5 (value −12/5, not asked).
- **Traps.** C1 meets C3 at p = 1/2 (on the boundary but lower); C2 meets C3 at p = 7/12 (above the boundary).
- **Scheme (S p8-9).** M1: two unsimplified expressions, ft their matrix. A1: all correct. M1: three gains plotted on 0 ≤ p ≤ 1. A1: accurately. m1: highest point of their region, or the correct pair solved. A1: p = 3/5. E1 (CAO): the strategy, naming R1 and R3.
- **Report (R p58).** "Some" lost marks for inaccurate lines; at least one vertical line needs a clear scale (horizontal lines of the answer booklet may be used); "Some" left out R3 with 0.4.

## L-5 (11 marks) A 4 × 3 stable game, then a 2 × 3 reduced by dominance

**Given (a).** Rows A1: −6, −1, −5. A2: 5, 2, −3. A3: −5, 4, −4. A4: 2, 1, −4. Columns B1, B2, B3 (Q p3). **(b)** A second game against a computer: rows R1: 3, 4, −3. R2: −2, −1, 5. Columns C1, C2, C3 (Q p3-4).

### (a)(i) 3 marks
- **Ask.** Show there is a stable solution.
- **Steps.** Row minima −6, −3, −5, −4: max −3. Column maxima 5, 4, −3: min −3.
- **Scheme (S p10).** M1: attempt at both, one slip condoned. A1: all minima and maxima correct and both −3 values identified. E1: full statement naming both quantities with both equal to −3.
- **Report (R p59).** "rarely scored full marks". "Quite a few" only drew arrows to −3; "A few" argued by dominance and rarely got more than one method mark.

### (a)(ii) 1 mark
- **Answer.** A2 and B3. **Scheme (S p10).** B1. **Report (R p59).** "many students" correct.

### (a)(iii) 1 mark
- **Ask.** The value of the game for the column player. **Answer.** +3.
- **Scheme (S p10).** B1. (The page also carries an instruction to examiners about marking carried-forward marks; it is not part of the award.)
- **Report (R p59).** "Only the better students"; weaker ones gave −3, others 0.

### (b)(i) 1 mark
- **Ask.** Which strategy the computer should never play, with a reason. **Answer.** C2: C1 is better for the computer in both rows (3 < 4, −2 < −1).
- **Scheme (S p10).** B1: C2 named, dominated by C1. The scheme writes the comparison as the computer's own gains (−3 > −4 and 2 > 1) and condones the matrix form (3 < 4 and −2 < −1).
- **Report (R p59).** "A large number deleted the first column"; "each of the other strategies is better" spoiled answers.

### (b)(ii) 2 marks
- **Ask.** With R1 given probability p, the two expected gains.
- **Answer.** C1: 5p − 2. C3: 5 − 8p.
- **Scheme (S p11).** M1: either correct unsimplified. A1: both.
- **Report (R p59).** "A few" ignored the dominance and drew three lines.

### (b)(iii) 2 marks
- **Ask.** The p that maximises the row player's expected gain. **Answer.** 5p − 2 = 5 − 8p, p = 7/13.
- **Scheme (S p11).** M1: equates their two. A1: 7/13. No graph is asked for or credited.
- **Report (R p59).** "Some poor algebra"; "most marks were lost" for the wrong pair of equations.

### (b)(iv) 1 mark
- **Answer.** 9/13. **Scheme (S p11).** B1. **Report (R p59).** Those with (ii) and (iii) right "were usually able".

## L-6 (13 marks) Entries in x: no stable solution, then 2 × 3

**Given.** x < 2. Rows R1: 2, 6, 4. R2: 3, −3, −1. R3: x, x + 3, 3. Columns C1, C2, C3 (Q p4).

### (a)(i) 1 mark
- **Ask.** The three row minima. **Answer.** 2, −3, x.
- **Scheme (S p11).** B1; answers written on the table are accepted.
- **Report (R p59).** The x "caused problems to several candidates"; minima written at the row ends were credited generously.

### (a)(ii) 3 marks
- **Ask.** Show there is no stable solution.
- **Steps.** Since x < 2, max of row minima = 2. Column maxima 3, 6, 4 (x < 2 < 3 and x + 3 < 5 < 6), min 3. 2 ≠ 3.
- **Scheme (S p12).** B1: column maxima 3, 6, 4. M1: max(row min) = 2 and min(col max) = 3, or 2 ≠ 3; wordings such as best worst and worst best condoned. A1 (CSO): both lines and the statement, needing both B marks.
- **Report (R p59).** "rarely scored full marks": maxima, their minimum, the maximum of the minima and a statement of inequality were all expected.

### (b) 1 mark
- **Ask.** Why R3 is never played. **Answer.** R1 dominates it (2 > x, 6 > x + 3, 4 > 3).
- **Scheme (S p12).** B1: R1 dominates R3, supported by any of x < 2, x + 3 < 6, 3 < 4.

### (c)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p, R2 with 1 − p. Gains: C1 3 − p; C2 9p − 3; C3 5p − 1. Highest point of the lower boundary: C1 meets C3 at p = 2/3. R1 2/3, R2 1/3.
- **Traps.** C1 meets C2 at p = 3/5, above the boundary; C2 meets C3 at p = 1/2, a lower corner.
- **Scheme (S p12-13).** M1: two expressions. A1: all. M1: two of their lines drawn on 0 ≤ p ≤ 1 with both vertical axes on the same scale (the paper's horizontal lines may be used). A1: all three correct with numbers on at least one vertical axis. M1: highest point of the region. A1: p = 2/3. E1 (ft): the strategy.
- **Report (R p60, which calls this part (b)(i)).** "most candidates" succeeded; "Some lost marks" for graphs without a clear scale.

### (c)(ii) 1 mark
- **Answer.** 7/3. **Scheme (S p13).** B1.
- **Report (R p60, called (b)(ii)).** Those with the right strategy "were usually able".

## L-7 (15 marks) A stable game, then a 2 × 3 game solved for both players

**Given (a).** Rows I: −4, 5, −3. II: −3, −2, 8. III: −7, 6, −2. Columns A, B, C (Q p4). **(b)** Rows R1: 3, 5, −1. R2: 1, −2, 4. Columns C1, C2, C3; stated to have no stable solution (Q p5).

### (a) 4 marks
- **Ask.** Show there is a stable solution and state the play-safe strategies.
- **Steps.** Row minima −4, −3, −7: max −3. Column maxima −3, 6, 8: min −3. II and A.
- **Scheme (S p14).** M1: both sets attempted, two errors condoned. A1: all correct. E1: max(row min) = min(col max) = −3, with both quantities named (arrows condoned only alongside the names). B1: II and A.
- **Report (R p60).** "rarely scored full marks"; "Quite a few" drew arrows to −3 and gave no explicit statement.

### (b)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy; show the value is 3/2.
- **Steps.** R1 with p. Gains: C1 1 + 2p; C2 7p − 2; C3 4 − 5p. Highest point of the lower boundary: C2 meets C3 at p = 1/2. Each row half the time; value 7 × 1/2 − 2 = 3/2.
- **Traps.** C1 meets C2 at p = 3/5 and C1 meets C3 at p = 3/7, both above the boundary.
- **Scheme (S p14-15).** M1: two expressions. A1: three. M1: two lines correct. A1: all correct on 0 ≤ p ≤ 1 with end values clear. M1: highest point or the correct equation. A1 (CSO): p = 1/2 with the strategy. B1 (AG): value, working must be seen.
- **Report (R p60).** "Very few" said what p stands for; "Some" lost marks for graphs; full marks needed a statement of how often each row is played.

### (b)(ii) 4 marks
- **Ask.** The column player uses C1 with p and C2 with q: find p, q and the optimal strategy.
- **Steps.** 3p + 5q − (1 − p − q) = 3/2 and p − 2q + 4(1 − p − q) = 3/2, so 4p + 6q = 5/2 and 3p + 6q = 5/2. p = 0, q = 5/12: C1 never, C2 5/12, C3 7/12.
- **Carries forward.** The value 3/2.
- **Scheme (S p15-16).** M1: either expression. A1: the simultaneous equations, unsimplified allowed. A1: p = 0, q = 5/12 (0.42 or better condoned). E1 (CSO): all three probabilities.
- **Report (R p60).** "A large number" were not prepared; "very few" started with p, q, 1 − p − q; "some" got values below 0 or above 1.

## L-8 (12 marks) A stable game, then a 2 × 3 game

**Given (a).** Rows A1: −1, 0, −2. A2: 4, −2, −3. A3: −4, −5, −3. Columns B1, B2, B3 (Q p5). **(b)** Rows R1: −4, 7, −3. R2: 2, −1, 1. Columns C1, C2, C3; stated to have no stable solution (Q p5-6).

### (a) 4 marks
- **Ask.** Show there is a stable solution; state the play-safe strategies.
- **Steps.** Row minima −2, −3, −5: max −2. Column maxima 4, 0, −2: min −2. A1 and B3.
- **Scheme (S p17).** B1: all minima and maxima. M1: both quantities attempted or indicated. A1: both −2 and the statement (withheld if the two quantities are not named). E1: both strategies.
- **Report (R p60).** "Some candidates" removed row 3 correctly and then claimed a wrong column dominance; play-safe strategies were "sometimes stated incorrectly" even with the right values.

### (b)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 2 − 6p; C2 8p − 1; C3 1 − 4p. C2 meets C3 at p = 1/6. R1 1/6, R2 5/6.
- **Traps.** C1 meets C2 at p = 3/14, above the boundary; C1 meets C3 at p = 1/2, on the boundary but lower.
- **Scheme (S p18).** M1: two correct. A1: all. M1: three gains plotted on 0 ≤ p ≤ 1. A1: accurately. M1: highest point of their region or correct pair. A1: p = 1/6. E1: the strategy.
- **Report (R p60).** "clearly understood by most candidates"; some inaccurate graphs; some did not state how often each row is played.

### (b)(ii) 1 mark
- **Answer.** 1/3. **Scheme (S p19).** B1.
- **Report (R p60).** Those with the right probabilities "were usually able"; "some" substituted into the wrong expression.
- **Printed defect (S p18).** The C3 gain is printed as 3p + (1 − p) = 1 − 4p; the first term should be −3p.

## L-9 (13 marks) 2 × 3 game, show the value, then the column player

**Given.** Rows R1: 7, 3, −5. R2: −2, −1, 4. Columns C1, C2, C3 (Q p6).

### (a)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 9p − 2; C2 4p − 1; C3 4 − 9p. C2 meets C3 at p = 5/13. R1 5/13, R2 8/13.
- **Traps.** C1 meets C3 at p = 1/3, above the boundary; C1 meets C2 at p = 1/5, a lower corner.
- **Scheme (S p20-21).** M1: one expression. A1: all. M1: two of their lines. A1: all accurate on 0 ≤ p ≤ 1; lines stopping just short of p = 1 condoned if the crossings of the p-axis are accurate (near 2/9, 1/4 and 4/9). M1: equation from their maximum (ft). A1: 5/13 (0.385 or 0.3846… condoned). E1 (CAO): the strategy.
- **Report (R p61).** "several candidates" did not know the method; a sketch showing the feasible region with its highest point was expected; "Many" did not say what p was or state the strategy.

### (a)(ii) 1 mark
- **Ask.** Show the value is 7/13. **Scheme (S p21).** B1 (AG): the substitution must be seen.
- **Report (R p61).** "Quite a few" wrote that the value was 1 − p = 7/13, which is false (1 − p = 8/13).

### (b) 5 marks
- **Ask.** Given the value, the column player's optimal mixed strategy.
- **Steps.** C1, C2, C3 with p, q, 1 − p − q: 12p + 8q − 5 = 7/13 and 4 − 6p − 5q = 7/13. p = 0, q = 9/13: C1 0, C2 9/13, C3 4/13.
- **Scheme (S p22).** M1: any correct expression. A1: either equation with p, q terms simplified. m1 A1 (CSO): solution. E1: final strategy (0.692 and 0.308 condoned). **Alternative:** E1 for reasoning from (a) that C1 has probability 0, then M1, A1, A1, E1 on the two equations 3r − 5s = 7/13 and −r + 4s = 7/13.
- **Why C1 is unused (J).** At p = 5/13 it would give the row player 19/13, more than the value.
- **Report (R p61).** "A large number" made no attempt; "A few" used C1 never played, down to a single equation, and scored full marks where explained; "one or two" tried the Simplex method, described as not in the specification of that unit, and scored nothing.
