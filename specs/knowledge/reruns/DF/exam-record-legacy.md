# DF Game theory: legacy exam record

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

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
- **Report (R p60, which calls this part (b)(i)).** "most candidates" succeeded; "Some lost marks" for graphs that were not accurate. The booklet's ruled lines are acceptable, with a clear scale on at least one vertical line.

### (c)(ii) 1 mark
- **Answer.** 7/3. **Scheme (S p13).** B1.
- **Report (R p60, called (b)(ii)).** Those with the right strategy "were usually able".

## L-7 (15 marks) A stable game, then a 2 × 3 game solved for both players

**Given (a).** Rows I: −4, 5, −3. II: −3, −2, 8. III: −7, 6, −2. Columns A, B, C (Q p4). **(b)** Rows R1: 3, 5, −1. R2: 1, −2, 4. Columns C1, C2, C3; stated to have no stable solution (Q p5).

### (a) 4 marks
- **Ask.** Show there is a stable solution and state the play-safe strategies.
- **Steps.** Row minima −4, −3, −7: max −3. Column maxima −3, 6, 8: min −3. II and A.
- **Scheme (S p14).** M1: both sets attempted, two errors condoned. A1: all correct. E1: max(row min) = min(col max) = −3, with both quantities named (arrows condoned only alongside the names). B1: II and A.
- **Report (R p60).** "rarely scored full marks"; "Quite a few" drew arrows to −3 and gave no explicit statement about the play-safe strategies.

### (b)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy; show the value is 3/2.
- **Steps.** R1 with p. Gains: C1 1 + 2p; C2 7p − 2; C3 4 − 5p. Highest point of the lower boundary: C2 meets C3 at p = 1/2. Each row half the time; value 7 × 1/2 − 2 = 3/2.
- **Traps.** C1 meets C2 at p = 3/5 and C1 meets C3 at p = 3/7, both above the boundary.
- **Scheme (S p14-15).** M1: two expressions. A1: three. M1: two lines correct. A1: all correct on 0 ≤ p ≤ 1 with end values clear. M1: highest point or the correct equation. A1 (CSO): p = 1/2 with the strategy. B1 (AG): value, working must be seen.
- **Report (R p60).** "Very few" said what p stands for; "Some" lost marks for graphs (the booklet's ruled lines are acceptable, with a clear scale on a vertical line); full marks needed a statement of how often each row is played.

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
- **Report (R p61).** "A large number" made no attempt; others, partly remembering the method, wrote a mixture such as 7p + 3(1 − p) − 5(1 − p − q), which scored nothing; "A few" used C1 never played, down to a single equation, and scored full marks where explained; "one or two" tried the Simplex method, described as not in the specification of that unit, and scored nothing.

## L-10 (10 marks) A stable game, then an unknown entry found from the value

**Given (a).** Rows I: −7, 8, −5. II: 6, 2, −1. III: −2, 4, −3. Columns X, Y, Z (Q p6). **(b)** Rows R1: 5, x. R2: −2, 4. Columns C1, C2; x a constant; stated to have no stable solution (Q p7).

### (a) 4 marks
- **Ask.** Show there is a stable solution; state the play-safe strategies.
- **Steps.** Row minima −7, −1, −3: max −1. Column maxima 6, 8, −1: min −1. II and Z.
- **Scheme (S p23).** M1: attempt at both. A1: all values correct and shown with the correct words. E1: both −1 with the statement. B1: II and Z.
- **Report (R p61).** Minima, maxima, the two chosen values and a statement of equality were expected.

### (b)(i) 2 marks
- **Ask.** With R1 given probability p, the two expected gains.
- **Answer.** C1: 7p − 2. C2: xp + 4(1 − p).
- **Scheme (S p23).** B1 each.

### (b)(ii) 4 marks
- **Ask.** Given the value 8/3, find p and x.
- **Steps.** 7p − 2 = 8/3, so p = 2/3. Then (2/3)x + 4/3 = 8/3, so x = 2.
- **Carries forward.** The expressions in (b)(i).
- **Scheme (S p24).** M1: their C1 gain set equal to 8/3. A1: p = 2/3. M1: their C2 gain, containing x, set equal to 8/3. A1: x = 2.
- **Report (R p61) on (b).** "many candidates" lost brackets and simplified wrongly; "Many" did not set each expression equal to 8/3; "others" reached values such as p = 4/3.

## L-11 (11 marks) Zero-sum meaning, play-safe, dominance, 2 × 3

**Given.** Rows R1: −4, 5, 4. R2: 2, −3, −1. R3: −5, 4, 3. Columns C1, C2, C3 (Q p7).

### (a) 1 mark
- **Ask.** Meaning of "zero-sum game".
- **Scheme (S p24).** E1: for each outcome the two gains add to zero; one player's loss being the other's gain is also noted.
- **Report (R p61).** "few candidates" said "for each outcome".

### (b) 2 marks
- **Ask.** The column player's play-safe strategy, with a reason. **Answer.** Column maxima 2, 5, 4; least 2: C1.
- **Scheme (S p24).** E1: min(column max) = 2 (strict; withheld if any value is wrong; "column minimax = 2" accepted). B1: C1.
- **Report (R p61).** "most responses" named C1; explanations "often poor", "many" producing the full no-stable-solution table, which was not needed.

### (c) 1 mark
- **Ask.** Why R3 is never played. **Answer.** R1 dominates it (−5 < −4, 4 < 5, 3 < 4).
- **Scheme (S p25).** E1: R3 dominated by R1; nothing if R2 is brought in as well.
- **Report (R p61).** "well understood"; "some" spoiled it by saying R3 is worse than R2 too (it is not).

### (d) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 2 − 6p; C2 8p − 3; C3 5p − 1. C1 meets C2 at p = 5/14. R1 5/14, R2 9/14 (value −1/7, not asked).
- **Traps.** C1 meets C3 at p = 3/11 and C2 meets C3 at p = 2/3, both above the boundary.
- **Scheme (S p25-26).** M1: at least two expressions attempted, one correct. A1: all three. M1: all three drawn (ft). A1: correct graph. M1: correct equation or highest point. A1: 5/14. E1 (ft): the strategy.
- **Report (R p61).** "many candidates" did not know the method; a sketch showing the feasible region was expected; "Many" did not say what p was or state the strategy; "Many" found the value, which was not asked.

## L-12 (13 marks) Zero-sum meaning, no stable solution, dominance, 2 × 3

**Given.** Rows R1: −2, 5, 3. R2: 3, −3, −1. R3: −3, 3, 2. Columns C1, C2, C3 (Q p8).

### (a) 1 mark
- **Scheme (S p26).** E1: one player's gain is the other's loss at every entry; or the two winnings add to zero for every pair of strategies.
- **Report (R p62).** "generally understood", but "for every pair of strategies" should be said.

### (b) 3 marks
- **Ask.** Show there is no stable solution. **Steps.** Row minima −2, −3, −3: max −2. Column maxima 3, 5, 3: min 3. −2 ≠ 3.
- **Scheme (S p27).** B1: all values seen. M1: maximin = −2 or minimax = 3. E1: −2 ≠ 3, so no stable solution.
- **Report (R p62).** Printed defect: the comment describes showing that the game has a stable solution, with equal values; the question and scheme are the reverse.
- **Note (J).** The column player has two play-safe strategies, C1 and C3; not asked.

### (c) 1 mark
- **Ask.** Why R3 is never played. **Answer.** R1 dominates it (−3 < −2, 3 < 5, 2 < 3).
- **Scheme (S p27).** E1. **Report (R p62).** "Most candidates" got it.

### (d)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 3 − 5p; C2 8p − 3; C3 4p − 1. C1 meets C2 at p = 6/13. R1 6/13, R2 7/13.
- **Traps.** C1 meets C3 at p = 4/9 and C2 meets C3 at p = 1/2, both above the boundary.
- **Scheme (S p28).** M1: one expression attempted. A1: all correct. M1: plotted on 0 ≤ p ≤ 1. A1: correct with end values clear. M1: the C1 and C2 crossing, or their highest point. A1: 6/13. E1 (ft): statement needed.
- **Report (R p62).** Say what p is; "often" three expressions had no meaning attached; "many candidates" solved the wrong pair.
- **Printed defect (S p28).** The C3 gain ends "= −1 + 4"; it should be −1 + 4p.

### (d)(ii) 1 mark
- **Answer.** 9/13. **Scheme (S p29).** B1.
- **Report (R p62).** Those with the right strategy "were usually able".

## L-13 (13 marks) 2 × 3, show the value, then the column player

**Given.** Rows R1: −3, 2, 3. R2: 2, −1, −4. Columns C1, C2, C3 (Q p8).

### (a)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 2 − 5p; C2 3p − 1; C3 7p − 4. C1 meets C3 at p = 1/2. Each row half the time.
- **Traps.** C1 meets C2 at p = 3/8 and C2 meets C3 at p = 3/4, both above the boundary.
- **Scheme (S p30).** M1: one expression. A1: all. M1: their lines drawn (two correct, ft). A1: correct with end values clear. M1: their highest point. A1: p = 1/2 (SC B1 if p = 1/2 is found from the graph). E1 (ft): R1 half the time.
- **Report (R p62).** "many candidates" did not know the method; feasible region sketch expected; "Many" gave no meaning for p and no stated strategy.

### (a)(ii) 1 mark
- **Ask.** Show the value is −0.5. **Scheme (S p31).** B1 (AG, CSO): p = 1/2 put into a correct expression; needs p and both of the two expressions correct.
- **Report (R p62).** "a number of candidates" substituted into the third, unused line.

### (b)(i) 1 mark
- **Ask.** C1 with p, C2 with q: probability of C3. **Answer.** 1 − p − q.
- **Scheme (S p31).** B1. **Report (R p62).** "almost everyone" got it.

### (b)(ii) 4 marks
- **Ask.** Given the value −0.5, the column player's optimal mixed strategy.
- **Steps.** 3 − 6p − q = −1/2 and 6p + 3q − 4 = −1/2. So q = 0, p = 7/12: C1 7/12, C2 0, C3 5/12.
- **Scheme (S p32).** M1: either left side correct (1 − p + q condoned). A1: either equation simplified. A1 (CSO): p = 7/12, q = 0. E1: statement naming C1 and C3, correct only.
- **Report (R p62).** "more discriminating"; "Many" did not use the value; "quite a few" were completely correct.
- **Note (J).** The column player has two play-safe strategies, C1 and C2; not asked.

## L-14 (13 marks) A stable game, then 2 × 3

**Given (a).** Rows I: −4, −3, 0. II: 5, −2, 2. III: 1, −1, 3. Columns X, Y, Z (Q p9). **(b)** Rows R1: 3, 2, 1. R2: −2, −1, 2. Columns C1, C2, C3; stated to have no stable solution (Q p9).

### (a)(i) 3 marks
- **Ask.** Show there is a stable solution. **Steps.** Row minima −4, −2, −1: max −1. Column maxima 5, −1, 3: min −1.
- **Scheme (S p33).** M1: attempt at both. A1: all figures. E1: min(col max) = max(row min), so stable.

### (a)(ii) 2 marks
- **Ask.** Play-safe strategies and value. **Answer.** III and Y; −1.
- **Scheme (S p33).** B1: strategies. B1: value.

### (b)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R1 with p. Gains: C1 5p − 2; C2 3p − 1; C3 2 − p. C2 meets C3 at p = 3/4. R1 3/4, R2 1/4.
- **Traps.** C1 meets C3 at p = 2/3, above the boundary; C1 meets C2 at p = 1/2, a lower corner.
- **Scheme (S p34-35).** M1: at least two attempted. A1: correct. M1: plot on 0 ≤ p ≤ 1. A1: correct, with 0 or 1 marked on the p axis or implied; nothing if the highest point cannot be judged. M1: that pair of lines or their highest point. A1: 3/4. B1 (ft): the strategy.

### (b)(ii) 1 mark
- **Answer.** 5/4. **Scheme (S p35).** B1.
- **Report (R p62) on the whole question.** (a) minima, maxima, the two values and a statement of equality expected; (b) say what p is, "often" not done; "many candidates" chose the wrong pair; those right "were usually able" to find the value.

## L-15 (14 marks) 2 × 3 broken into expressions, graph, strategy and value

**Given.** Rows R1: 5, 2, −1. R2: −3, −1, 5. R3: 4, 1, −2. Columns C1, C2, C3 (Q p10).

### (a)(i) 2 marks
- **Ask.** The row player's play-safe strategy, with a reason. **Answer.** Row minima −1, −3, −2; greatest −1: R1.
- **Scheme (S p35).** E1: the three minima shown. B1: max min = −1 and R1.
- **Report (R p63).** "the most testing part": "very few" gave a good reason.

### (a)(ii) 2 marks
- **Ask.** Show there is no stable solution. **Steps.** Column maxima 5, 2, 5: min 2; 2 ≠ −1.
- **Scheme (S p35).** M1: the maxima and their minimum. A1: unequal, so no stable solution.
- **Printed defect (S p35).** The comparison is printed "2 ≠ 1"; it should be 2 ≠ −1.

### (b) 1 mark
- **Answer.** R1 dominates R3 (5 > 4, 2 > 1, −1 > −2). **Scheme (S p35).** E1.
- **Report (R p63).** "most candidates" got it.

### (c)(i) 3 marks
- **Ask.** R1 with p, R2 with 1 − p: the three expected gains, simplified. **Answer.** C1 8p − 3; C2 3p − 1; C3 5 − 6p.
- **Scheme (S p36).** M1: any correct gain unsimplified. A1: one correct simplified. A1: all correct simplified.
- **Printed defect (S p36).** The unsimplified C2 gain is printed p − (1 − p) = 3p − 1; the first term should be 2p.
- **Report (R p63).** "usually correct"; "some" slips in simplifying.

### (c)(ii) 2 marks
- **Ask.** Graph of the three gains for 0 ≤ p ≤ 1.
- **Scheme (S p36).** M1: at least two lines. A1: all correct with end values shown.
- **Report (R p63).** "a casual approach by many": lines too short or long, no vertical values.

### (c)(iii) 3 marks
- **Ask.** Hence the optimal mixed strategy. **Steps.** C2 meets C3 at p = 2/3: R1 2/3, R2 1/3.
- **Traps.** C1 meets C3 at p = 4/7, above the boundary; C1 meets C2 at p = 2/5, a lower corner.
- **Scheme (S p37).** M1: solving that equation (highest point of the feasible region). A1 (CSO): 2/3. E1 (ft): the strategy.
- **Report (R p63).** A statement for both rows was needed for full marks; "Some" seemed to guess the pair.

### (c)(iv) 1 mark
- **Answer.** 1. **Scheme (S p37).** B1.
- **Report (R p63).** "a number of candidates" substituted into the unused line.

## L-16 (12 marks) A game in context, dominance on both sides, 2 × 2

**Given.** A player of a computer game picks one of three cars S1, S2, S3; the computer picks one of three road conditions C1, C2, C3; entries are the player's points. Rows S1: −2, 2, 4. S2: 2, 4, 5. S3: 5, 1, 2. The player maximises total points, the computer tries to stop that (Q p11).

### (a) 2 marks
- **Ask.** Why S1 is never chosen and why the computer should not choose C3.
- **Answer.** S2 is better than S1 in every column; C2 gives fewer points than C3 in every row.
- **Scheme (S p37).** E1: (−2, 2, 4) < (2, 4, 5), so S1 dominated by S2. E1: column (4, 5, 2) greater than (2, 4, 1), so C3 dominated by C2; the scheme draws attention to the direction of the sign.
- **Printed defect (S p37).** The second conclusion has lost the letter C before the subscript 3.

### (b) 4 marks
- **Ask.** Play-safe strategies for the reduced 2 × 2 game, hence show there is no stable solution.
- **Steps.** Rows (2, 4) and (5, 1): row minima 2, 1: S2. Column maxima 5, 4: C2. 2 ≠ 4.
- **Scheme (S p38).** M1: correct method for either player. A1: S2. A1: C2 (printed "Al"). E1: 2 ≠ 4, not stable.
- **Report (R p63).** Marks lost for not naming the play-safe strategies; circling two numbers and saying there is no saddle point is not enough, and was what "many candidates" did.

### (c)(i) 3 marks
- **Ask.** S2 with p, S3 with 1 − p: gains against the two remaining conditions. **Answer.** C1: 5 − 3p. C2: 1 + 3p.
- **Scheme (S p38).** M1: an expression for C1. A1: 5 − 3p. A1: 1 + 3p.

### (c)(ii) 2 marks
- **Ask.** The p that maximises the total points. **Answer.** p = 2/3 (S1 never, S2 2/3, S3 1/3).
- **Scheme (S p39).** M1: the two equated; then "M1 A1" for p = 2/3.
- **Printed defect (S p39).** Three codes are printed for a 2-mark part.

### (c)(iii) 1 mark
- **Answer.** 3. **Scheme (S p39).** B1.
- **Report (R p63).** "most candidates" solved the equation correctly; dominance "well understood"; "many high marks".

## L-17 (13 marks) Zero-sum meaning, no stable solution, dominance, 2 × 3

**Given.** Rows R1: −3, −4, 1. R2: 1, 5, −1. R3: −2, −3, 4. Columns C1, C2, C3 (Q p11).

### (a) 1 mark
- **Scheme (S p40).** E1: the two gains add to zero for each strategy pair; gain of one equals loss of the other noted.
- **Report (R p63).** "only the best candidates" explained it.

### (b) 3 marks
- **Ask.** Show there is no stable solution (Q p12). **Steps.** Row minima −4, −1, −3: max −1. Column maxima 1, 5, 4: min 1. 1 ≠ −1.
- **Scheme (S p40).** M1: minima and maxima, or maximin or minimax. A1: all values seen or the words highlighted. E1: unequal, so no stable solution.

### (c) 1 mark
- **Ask.** Why R1 is never played. **Answer.** R3 dominates it (−3 < −2, −4 < −3, 1 < 4).
- **Scheme (S p40).** E1.

### (d)(i) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** R2 with p, R3 with 1 − p. Gains: C1 3p − 2; C2 8p − 3; C3 4 − 5p. C1 meets C3 at p = 3/4: R2 3/4, R3 1/4.
- **Traps.** C2 meets C3 at p = 7/13, above the boundary; C1 meets C2 at p = 1/5, a lower corner.
- **Scheme (S p41-42).** M1: one expression. A1: all. M1: plot on 0 ≤ p ≤ 1. A1: graph (mirror image condoned). M1: their highest point, using any two lines. A1: 3/4. E1 (ft): statement of the strategy.
- **Printed defect (S p41).** The graph is not to scale: 4 on the left is level with 5 on the right, and the optimum is drawn at about p = 0.6 on the axis, not 3/4.
- **Report (R p63).** Say what p is, "often" not done; "many candidates" picked the wrong point; "many were following a recipe".

### (d)(ii) 1 mark
- **Answer.** 1/4. **Scheme (S p42).** B1 (CSO; 0.25 accepted).
- **Report (R p63).** Those with the right strategy "were able" to find it.

## L-18 (11 marks) No stable solution, dominance, 2 × 3

**Given.** Rows P1: 4, 3, 5. P2: −1, 5, −2. P3: 1, 2, 3. Columns Q1, Q2, Q3 (Q p12).

### (a) 3 marks
- **Steps.** Row minima 3, −2, 1: max 3. Column maxima 4, 5, 5: min 4. 3 ≠ 4.
- **Scheme (S p42).** M1: either the row or the column margin. A1: all values. A1: 3 ≠ 4, no stable solution.
- **Report (R p63).** All the steps must be shown, including that the two named values differ.

### (b) 1 mark
- **Answer.** P1 dominates P3 ((1, 2, 3) < (4, 3, 5)). **Scheme (S p43).** E1.
- **Report (R p63).** Element-by-element comparison expected.

### (c) 7 marks
- **Ask.** The row player's optimal mixed strategy.
- **Steps.** P1 with p. Gains: Q1 5p − 1; Q2 5 − 2p; Q3 7p − 2. Q1 meets Q2 at p = 6/7: P1 6/7, P2 1/7 (value 23/7, not asked).
- **Traps.** Q2 meets Q3 at p = 7/9, above the boundary; Q1 meets Q3 at p = 1/2, a lower corner.
- **Scheme (S p43).** M1: at least two attempted. A1: three correct, simplified. M1: plot. A1: graph. M1: highest point of the region below the lines. A1: 6/7. B1 (ft): the strategy.
- **Printed defect (S p43).** −2 is drawn about 3.4 units below zero, so the lower corner appears near p = 0.65, not 1/2 (the optimum is placed correctly).
- **Report (R p64).** "Most candidates" attempted the gains; say what p is; "Many" graphs were not accurate enough; "Very few" labelled the axes; "several candidates" chose two lines arbitrarily; a mirror-image graph was hard to follow when the direction of p was not stated.

## L-19 (13 marks) 2 × 3 after one dominated row, then one probability of the column player

**Given.** Players A and B. Rows I: 4, −1, 2. II: 2, 3, 1. III: 1, −2, 1. Columns I, II, III (Q p13).

### (a) 1 mark
- **Ask.** Why it is never optimal for A to use III. **Answer.** I is better in every column (4 > 1, −1 > −2, 2 > 1). II is at least as good (equal in column III), so dominates weakly.
- **Scheme (S p44).** E1: row I > row III, or row II > row III.
- **Printed defect (S p44).** The word "Or" is printed with a zero.

### (b)(i) 7 marks
- **Ask.** A's optimal mixed strategy.
- **Steps.** I with p. Gains: 2 + 2p; 3 − 4p; 1 + p. The second meets the third at p = 2/5: I 2/5, II 3/5.
- **Traps.** The first meets the second at p = 1/6, above the boundary; the first and third do not meet for 0 ≤ p ≤ 1.
- **Scheme (S p44).** M1: the probability. A2,1,0: the three gains. M1 A1: graph. A1: p = 2/5. B1: the two probabilities.
- **Printed defect (S p44).** The two vertical axes of the graph have different scales and their zeros are not level.

### (b)(ii) 1 mark
- **Ask.** Show the value is 7/5. **Scheme (S p44).** B1: V = 1 + 2/5.

### (c) 4 marks
- **Ask.** By considering B's mixed strategies, show B plays II with probability 1/5.
- **Steps.** I, II, III with p, q, 1 − p − q; A's rows I and II each give 7/5: 4p − q + 2(1 − p − q) = 7/5 and 2p + 3q + (1 − p − q) = 7/5. So q = 1/5, p = 0 (III 4/5).
- **Why I is unused (J).** At p = 2/5 it gives A 14/5, more than the value. Column III also weakly dominates column I.
- **Scheme (S p45-46).** Three routes printed together. (1) p = 0 assumed: one gain −q + 2(1 − q) = 7/5, so 3q = 3/5, q = 1/5. (2) Three probabilities, both gains set equal to 7/5, solved. (3) p = 0, the two rows' gains equated: M1; M1 A1 for −q + 2(1 − q) = 3q + 1 − q; A1 for q = 1/5. The scheme gives no reason for p = 0.
- **Printed defect (S p45).** Routes (1) and (2) are interleaved and the codes beside them (M1, M1 A1, A1, M1, A1) total 6 against a 4-mark part.
- **Report (R p64) on the question.** (a), (b) "well answered", "a small number" used p − 1; in (c) "many candidates" set up three probabilities and still found it hard; reducing to 2 × 2 was "in general successful".

## L-20 (11 marks) Explain a reduction, then both strategies and the value

**Given.** Players A and B. Rows I: 1, 2, 2. II: 3, 1, 7. III: 2, 3, 6. Columns I, II, III (Q p13).

### (a) 2 marks
- **Ask.** Why the matrix reduces to rows 3, 1 and 2, 3.
- **Steps.** A's III beats I in every column. For B, I is lower than III in every row. So remove row I and column III. (II is no worse than III for B; strictly better once row I has gone.)
- **Scheme (S p46).** E1: for A, III > I. E1: for B, I > III, or II > III.
- **Note (J).** "II > III" is a weak relation in the full matrix (both 2 in row I).

### (b) 9 marks
- **Ask.** Both players' optimal strategies and the value (Q p14).
- **Steps.** A: II with p, III with 1 − p: p + 2 = 3 − 2p, p = 1/3. A: I 0, II 1/3, III 2/3. Value 7/3. B: I with q, II with 1 − q: 2q + 1 = 3 − q, q = 2/3. B: I 2/3, II 1/3, III 0.
- **Scheme (S p46-47).** M1: p and 1 − p. M1: a gain of the form kp + c(1 − p). A1: both gains correct. A1: p = 1/3. B1F: value. M1: q and 1 − q. M1: a gain of the same form in q. A1: the second gain and the equation. A1: q = 2/3 (also from 2q + 1 = 7/3). No graph is asked for.
- **Printed defects (S p47).** The value line reads "Value of games 1 = 2 1/3". In the column player's working the row player's remaining strategies are labelled I and II; they are II and III.
- **Report (R p64).** (a) "well answered", (b) "a good discriminator"; "a number of candidates" used p and p − 1; "Some" did not state the value.

## L-21 (12 marks) Stable solution in 3 × 4, then an unknown x from the value

**Given (a).** Rows I: 3, −2, 1, 2. II: 3, 5, 2, 6. III: 0, 2, −3, 3. Columns I to IV (Q p14). **(b)** Rows I: x + 2, x − 1. II: 3, 5. Columns I, II (Q p14).

### (a)(i) 3 marks
- **Steps.** Row minima −2, 2, −3: max 2. Column maxima 3, 5, 2, 6: min 2.
- **Scheme (S p47).** M1: row minima. A1: maximum 2, column maxima, minimum 2. E1: equal, so stable.

### (a)(ii) 1 mark
- **Answer.** One saddle point, row II with column III. **Scheme (S p48).** B1: (2, 3).

### (b) 8 marks
- **Ask.** Given that the optimal mixed strategy makes the value 19/5, find x.
- **Steps.** Row player: I with p. Gains p(x + 2) + 3(1 − p) = p(x − 1) + 3 and p(x − 1) + 5(1 − p) = p(x − 6) + 5. Equal gives p = 2/5 for any x for which the game is mixed; then (2/5)(x − 1) + 3 = 19/5, x = 3.
- **Check (J).** With x = 3 the rows are 5, 2 and 3, 5: no stable solution, value 19/5.
- **Scheme (S p48).** M1: the probability. A1, A1: the two gains. M1: a gain set equal to the value. A1: p(x − 1) = 4/5 (or p found first). A1: p(x − 6) = −6/5. M1: p eliminated. A1 (CAO): x = 3.
- **Printed defect (Q p14).** "playa" for "play a".
- **Report (R p64).** "well answered" though "conceptually difficult"; said to be the first time algebraic values had been set; "Some candidates" found p first, others x, "with equal success".

## L-22 (10 marks) No stable solution, dominance, then the column player from the value

**Given.** Rows I: 1, 3, 6. II: 6, 1, 1. III: 7, 4, 2. Columns I, II, III (Q p15).

### (a) 3 marks
- **Steps.** Row minima 1, 1, 2: max 2. Column maxima 7, 4, 6: min 4. 2 ≠ 4.
- **Scheme (S p49).** M1: maximum of row minima. A1: column maxima and minimum 4. E1: 2 ≠ 4.
- **Printed defect (R p64).** The report says "no play safe solution" where no stable solution is meant (J).

### (b) 2 marks
- **Ask.** Why the row player never uses II, and the reduced matrix.
- **Answer.** III dominates II (7 > 6, 4 > 1, 2 > 1); rows 1, 3, 6 and 7, 4, 2.
- **Scheme (S p49).** B1: III > II. B1: the matrix.

### (c) 5 marks
- **Ask.** Given the value 3 3/5 (18/5), the column player's optimal strategy; the row player's is not required.
- **Steps.** q1, q2, 1 − q1 − q2: 6 − 5q1 − 3q2 = 18/5 and 2 + 5q1 + 2q2 = 18/5. q1 = 0, q2 = 4/5: I 0, II 4/5, III 1/5.
- **Scheme (S p50).** M1: three probabilities. A1: first equation (the A1 is allowed without "= 3 3/5"). A1: second. A1: q2 = 4/5, q1 = 0. B1: all three stated.
- **Printed defect (S p50).** The second equation has no equals sign.
- **Report (R p64).** (a) "very few" full marks: calculations are needed, not just a statement; (b) "well answered"; (c) "the least well answered question on the paper".

## L-23 (18 marks) Dominance, linear programming, Simplex, then the other player

**Given.** Rows I: 4, 2, 6. II: 2, 10, 1. III: 3, 1, 5. Columns I, II, III (Q p15). Parts (b) onward give the row player's probabilities p1, p2, the value v, and p1 + p2 ≤ 1, p1, p2 ≥ 0 (Q p15-16).

### (a) 1 mark
- **Answer.** I dominates III (4 > 3, 2 > 1, 6 > 5). **Scheme (S p50).** E1.

### (b) 3 marks
- **Ask.** Three inequalities of the form v ≤ ap1 + bp2.
- **Answer.** v ≤ 4p1 + 2p2; v ≤ 2p1 + 10p2; v ≤ 6p1 + p2 (one per column).
- **Scheme (S p50).** B1 × 3; any p3 terms ignored.

### (c)(i) 4 marks
- **Given.** The initial tableau, columns P, v, p1, p2, r, s, t, u, value: (1, −1, 0, 0, 0, 0, 0, 0, 0); (0, 0, 1, 1, 1, 0, 0, 0, 1); (0, 1, −4, −2, 0, 1, 0, 0, 0); (0, 1, −2, −10, 0, 0, 1, 0, 0); (0, 1, −6, −1, 0, 0, 0, 1, 0) (Q p16).
- **Ask.** One Simplex iteration.
- **Order.** Only v is negative in the top row, so v enters. The three rows with 1 under v all have ratio 0 (three-way tie).
- **Answer the scheme prints** (pivot on the row with slack t), rows in order: (1, 0, −2, −10, 0, 0, 1, 0, 0); (0, 0, 1, 1, 1, 0, 0, 0, 1); (0, 0, −2, 8, 0, 1, −1, 0, 0); (0, 1, −2, −10, 0, 0, 1, 0, 0); (0, 0, −4, 9, 0, 0, −1, 1, 0).
- **Valid alternative, pivot on the s row:** (1, 0, −4, −2, 0, 1, 0, 0, 0); (0, 0, 1, 1, 1, 0, 0, 0, 1); (0, 1, −4, −2, 0, 1, 0, 0, 0); (0, 0, 2, −8, 0, −1, 1, 0, 0); (0, 0, −2, 1, 0, −1, 0, 1, 0).
- **Valid alternative, pivot on the u row:** (1, 0, −6, −1, 0, 0, 0, 1, 0); (0, 0, 1, 1, 1, 0, 0, 0, 1); (0, 0, 2, −1, 0, 1, 0, −1, 0); (0, 0, 4, −9, 0, 0, 1, −1, 0); (0, 1, −6, −1, 0, 0, 0, 1, 0).
- **Tie handling (J, by script).** The tableau shown in (c)(iii) is reached in two further iterations from the s or t pivot, not from the u pivot.
- **Scheme (S p51).** M1: row reduction. A1: only one non-zero entry in the v column. A1: top row correct. A1: all correct. The two last codes are marked as allowing equivalents (OE). The scheme's table heads the first column with a small p, not P. It does not name the other two pivots.
- **Report (R p64).** Method known, "many numerical slips"; whole-number working without reducing the pivot to 1 was not penalised.

### (c)(ii) 1 mark
- **Answer.** The top row still has negative entries. **Scheme (S p51).** E1: negative values.

### (c)(iii) 3 marks
- **Given.** After two further iterations: (5, 0, 0, 0, 18, 4, 1, 0, 18); (0, 0, 0, 10, 2, 1, −1, 0, 2); (0, 0, 10, 0, 8, −1, 1, 0, 8); (0, 5, 0, 0, 18, 4, 1, 0, 18); (0, 0, 0, 0, 14, −13, 3, 10, 14).
- **Ask.** Show the value is 3 3/5 and find the row player's strategy.
- **Steps.** 5P = 18 (and 5v = 18); 10p1 = 8; 10p2 = 2. Value 18/5; I 4/5, II 1/5, III 0.
- **Scheme (S p51).** B1: P = 3 3/5. B1: p1 = 4/5. B1: p2 = 1/5.
- **Printed defect (Q p16).** The apostrophe is missing from the possessive before "tableau".

### (d) 6 marks
- **Ask.** By considering mixed strategies, the column player's optimal strategy, given the value.
- **Steps.** p, q, 1 − p − q: 4p + 2q + 6(1 − p − q) = 18/5 and 2p + 10q + (1 − p − q) = 18/5. So 2p + 4q = 12/5 and p + 9q = 13/5: q = 1/5, p = 4/5. I 4/5, II 1/5, III 0.
- **Scheme (S p52).** M1: probabilities. M1: two equations. A1: simplified pair (5p + 10q = 6, 5p + 45q = 13). B1: q. B1: p.
- **Printed defect (S p52).** Only five codes are printed for a 6-mark part.
- **Report (R p64).** (a), (b) "well answered"; (d) did not need Simplex, and those using three probabilities "were usually able" to finish.

## L-24 (11 marks) A game in context: dominance, 2 × 3, ratio and value

**Given.** Two squash players each choose a boast (B), drop shot (D) or lob (L). Rows (first player) B: 12, 5, 2. D: 5, −2, −3. L: 8, 10, 13. Columns B, D, L (Q p17).

### (a) 2 marks
- **Ask.** Which shot the first player should not play, with a reason. **Answer.** D: both B and L beat it in every column.
- **Scheme (S p52).** B1: not the drop shot. E1: row 1 > row 2, or row 3 > row 2.

### (b) 8 marks
- **Ask.** By considering mixed strategies, the ratio in which the other two shots should be played.
- **Steps.** B with p, L with 1 − p. Gains: against B 4p + 8; D 10 − 5p; L 13 − 11p. Against B meets against D at p = 2/9. Ratio boast : lob = 2 : 7.
- **Traps.** B and L columns meet at p = 1/3, above the boundary; D and L meet at p = 1/2, a lower corner.
- **Scheme (S p53).** M1: probabilities. A1: the three expressions. A1: simplified, with end values. M1 A2: graph. B1: the maximum point identified. B1: p = 2/9. B1: both parts of the ratio.
- **Printed defects (S p53).** The codes total 9 for an 8-mark part. The scheme refers to the choosing player by a different letter and, in the last line, a different name from the question. The printed graph does not meet the vertical axes at the values listed, and its marked point sits left of the crossing (J).

### (c) 1 mark
- **Answer.** 80/9 (8 8/9). **Scheme (S p54).** B1F.
- **Report (R p65).** "some excellent answers"; others drew correct diagrams but could not pick the solution, with p = 0.5 "frequently obtained" (that is the lower corner).

## L-25 (11 marks) No stable solution, dominance, 2 × 3

**Given.** Players A and B. Rows I: 5, 1, 3. II: 2, 5, 4. III: 4, −1, 2. Columns I, II, III (Q p17).

### (a) 2 marks
- **Steps.** Row minima 1, 2, −1: max 2. Column maxima 5, 5, 4: min 4. 2 ≠ 4.
- **Scheme (S p54).** Table with the 2 and the 4 circled, then A1: 2 ≠ 4, no stable solution.
- **Printed defect (S p54).** Only one code (A1) is printed for a 2-mark part.

### (b) 1 mark
- **Answer.** I dominates III ((5, 1, 3) > (4, −1, 2)). **Scheme (S p54).** E1.

### (c)(i) 7 marks
- **Ask.** By considering mixed strategies, in exact fractions, A's optimal mixed strategy.
- **Steps.** I with p. Gains: 3p + 2; 5 − 4p; 4 − p. The first meets the second at p = 3/7: I 3/7, II 4/7.
- **Traps.** 5 − 4p meets 4 − p at p = 1/3 and 3p + 2 meets 4 − p at p = 1/2, both above the boundary.
- **Scheme (S p55).** M1: probabilities. A1: three gains. Then either the graph or all three crossings: M1: p = 3/7 from 3p + 2 = 5 − 4p; A1: p = 1/2 from the second equation; A1: p = 1/3 from the third. B1F: choosing 3/7, described as the middle value. B1F: the two probabilities.
- **Note (J).** Taking the middle of the three crossings is right for these lines but is not a general test; the optimum is the highest point of the lower boundary.

### (c)(ii) 1 mark
- **Answer.** 23/7. **Scheme (S p56).** B1.
- **Report (R p65).** (a), (b) "well answered"; "a number of candidates" managed to reduce the 2 × 3 matrix to 2 × 2 (reported after "However", so presumably an unjustified reduction, J); (c) "well answered by the majority", algebraically or graphically; "A few" solved B first.
- **Note (J).** B's optimum is (4/7, 3/7, 0). Column III is not dominated by either other column alone.

## L-26 (6 marks) Pay-off to the column player, stable solution, all saddle points

**Given.** Rows I: 3, −1, 7, −7. II: 3, −6, 0, 8. III: 8, 12, 8, 11. IV: 8, 13, 8, 10. Columns I to IV (Q p18).

### (a) 1 mark
- **Ask.** The column player's pay-off when the row player plays I and the column player IV. **Answer.** 7.
- **Scheme (S p56).** B1.

### (b) 3 marks
- **Steps.** Row minima −7, −6, 8, 8: max 8. Column maxima 8, 13, 8, 11: min 8.
- **Scheme (S p56).** M1: column maxima. A1: minimum 8. A1: row minima and maximum 8. The conclusion "stable solution" is printed after the part total with no code.
- **Printed defect (S p56).** A backslash stands where a "therefore" sign belongs (J).

### (c) 2 marks
- **Ask.** All the saddle points. **Answer.** (III, I), (III, III), (IV, I), (IV, III).
- **Scheme (S p56).** B2,1: the four points.
- **Report (R p65).** "discriminated well"; "the majority of candidates" could not identify the saddle points.

## L-27 (12 marks) Explain a reduction, then both strategies and the value

**Given.** Players A and B. Rows I: 5, 2, 7. II: 4, 1, 5. III: 3, 5, 6. Columns I, II, III (Q p18).

### (a) 3 marks
- **Ask.** Why the matrix reduces to rows 5, 2 and 3, 5.
- **Steps.** A's I beats II throughout. For B, column III is higher than column I and column II in every row, so B never uses it.
- **Scheme (S p56).** M1: (5, 2, 7) > (4, 1, 5), "either comparison". A1: column (2, 1, 5) < column (7, 5, 6) for B. A1.

### (b) 9 marks
- **Ask.** Both players' optimal strategies and the value.
- **Steps.** A: I with p, III with 1 − p: 2p + 3 = 5 − 3p, p = 2/5. A: I 2/5, II 0, III 3/5. B: I with q: 3q + 2 = 5 − 2q, q = 3/5. B: I 3/5, II 2/5, III 0. Value 19/5.
- **Scheme (S p57).** M1: A's probabilities and the equation (or graph). A1, A1. M1. A1: p = 2/5. M1: B's probabilities. A1: B's equation. B1: q = 3/5. B1: value 3 4/5. **Special case:** A and B interchanged, at most 7 (2 off wherever the solution stops). The scheme does not print the final strategies in words.
- **Printed defect (S p57).** The scheme gives probability 1 − p to the row player's strategy II, the row part (a) has removed; it should be III (I 2/5, III 3/5).
- **Report (R p65).** "many excellent solutions", algebraic or graphical; "A few" thought only A's strategy was needed.

---

## Across the entries: what the work looks like

Facts about these pages only. Nothing here is a marking rule, and the legacy pack never changes current order, wording or marks.

- **Stable or not from row minima and column maxima:** L-1(a), L-3(b), L-5(a)(i), L-6(a)(ii), L-7(a), L-8(a), L-10(a), L-12(b), L-14(a)(i), L-15(a)(ii), L-16(b), L-17(b), L-18(a), L-21(a)(i), L-22(a), L-25(a), L-26(b).
- **Saddle points asked by name:** L-1(b) (one), L-21(a)(ii) (one), L-26(c) (four).
- **Zero-sum meaning asked:** L-4(a) (2 marks), L-11(a), L-12(a), L-17(a) (1 mark each).
- **Dominance on columns:** L-3(c), L-5(b)(i), L-16(a), L-20(a), L-27(a). On rows: L-2(a), L-4(c)(i), L-6(b), L-11(c), L-12(c), L-15(b), L-16(a), L-17(c), L-18(b), L-19(a), L-20(a), L-22(b), L-23(a), L-24(a), L-25(b), L-27(a).
- **Mixed strategy against three opposing strategies (lines):** L-2(b), L-3(d)(ii), L-4(c)(ii), L-6(c)(i), L-7(b)(i), L-8(b)(i), L-9(a)(i), L-11(d), L-12(d)(i), L-13(a)(i), L-14(b)(i), L-15(c), L-17(d)(i), L-18(c), L-19(b)(i), L-24(b), L-25(c)(i). Two opposing strategies (equating only): L-5(b), L-16(c), L-20(b), L-27(b).
- **Second player's strategy from the value:** L-2(c), L-7(b)(ii), L-9(b), L-13(b)(ii), L-19(c), L-22(c), L-23(d). In each, three probabilities give one of them as 0. L-20(b) and L-27(b) ask both players in a 2 × 2.
- **Unknown in the matrix:** L-6 (x < 2), L-10(b) and L-21(b) (x from the value).
- **Negated matrix for the other player:** L-3(d). **Value or pay-off for the column player:** L-3(d)(iii), L-5(a)(iii), L-26(a).
- **Linear programming:** L-23 only (inequalities as v ≤, sum ≤ 1, no constant added; all entries positive).
- **Ties.** Play-safe ties exist in L-12, L-13, L-14(b), L-20, L-21(b) (with x = 3), L-26 and L-27 (computed by script); only L-26(c) asks for something that depends on them. The one algorithm tie is in L-23(c)(i).
- **Shape of the optimum:** in every three-line game here the optimum is the crossing of one rising and one falling line, never a point where all three meet (J).
- **Right answer with no working.** No scheme states a general rule. PI is printed in L-1(a) and L-4(c)(i); L-13(a)(i) gives a special case of B1 for p read from the graph.

## Printed defects

| Entry | Where | Defect |
|---|---|---|
| L-8(b)(i) | S p18 | C3 gain printed 3p + (1 − p); should be −3p + (1 − p) |
| L-12(b) | R p62 | Report comment describes showing a stable solution; the question asks to show there is none |
| L-12(d)(i) | S p28 | C3 gain ends "−1 + 4"; should be −1 + 4p |
| L-15(a)(ii) | S p35 | "2 ≠ 1"; should be 2 ≠ −1 |
| L-15(c)(i) | S p36 | A division sign where a colon is meant after C2 and C3 |
| L-15(c)(i) | S p36 | Unsimplified C2 gain printed p − (1 − p); should be 2p − (1 − p) |
| L-16(a) | S p37 | Letter C missing before subscript 3 |
| L-16(b) | S p38 | A mark code printed "Al" for A1; "l" also stands for 1 in (c)(i) |
| L-16(c)(i) | S p38 | "Expected game" for expected gain |
| L-16(c)(ii) | S p39 | Three codes for a 2-mark part |
| L-17 | R p63 | "/?" printed where p is meant |
| L-17(d)(i) | S p41 | Graph not to scale; optimum drawn at about p = 0.6, not 3/4 |
| L-18(c) | S p43 | −2 drawn too low, so the lower corner appears near p = 0.65, not 1/2 |
| L-19(a) | S p44 | "Or" printed with a zero |
| L-19(b)(i) | S p44 | The two vertical axes of the graph have different scales and zeros |
| L-19(c) | S p45 | Two routes interleaved; codes beside them total 6 for a 4-mark part |
| L-20(b) | S p46 | A stray "1" in the comment about p and 1 − p |
| L-20(b) | S p47 | "Value of games 1 = 2 1/3" |
| L-20(b) | S p47 | Row player's remaining strategies labelled I and II; they are II and III |
| L-21(a)(i) | S p47 | A comma missing in the list of row minima |
| L-21(b) | Q p14 | "playa" |
| L-22(a) | R p64 | "No play safe solution" for no stable solution (J) |
| L-22(c) | S p50 | Second equation has no equals sign |
| L-23(c)(i) | S p51 | Tableau heads the first column p, not P |
| L-23(c)(iii) | Q p16 | Apostrophe missing in a possessive |
| L-23(d) | S p52 | Five codes for a 6-mark part |
| L-24(b) | S p53 | Codes total 9 for 8 marks; wrong player letter and name; graph inaccurate (J) |
| L-25(a) | S p54 | One code for a 2-mark part |
| L-26(b) | S p56 | Backslash in place of a "therefore" sign (J) |
| L-27(b) | S p57 | Probability 1 − p given to strategy II, which has been removed; should be III |

Also: the L-6 report numbers part (c) as (b), and prints "Inart" for "In part" (R p59-60).

## Where this record disagrees with the schemes

No scheme's final answer disagrees with the script on any value, probability or saddle point, although L-27(b) attaches one probability to the wrong strategy label and L-20(b) mislabels two rows in its working. The differences are the printed slips above, plus two points of method (J): L-19(c) assumes p = 0 without giving a reason, and L-25(c)(i) selects the middle crossing rather than testing the lower boundary.

## Read and not read

- Viewed as page images: `L1.pdf` 18 of 18, `L1m.pdf` 65 of 65 (p1 blank). Zoomed where a symbol, table or code was in doubt (including Q p16, p18; S p18, p28, p35, p37-39, p45, p47, p50, p52-54).
- Not read by this record: the textbook files, the specification pages and the current exam files (specification wording and layout taken from `exam-record-current.md`).
