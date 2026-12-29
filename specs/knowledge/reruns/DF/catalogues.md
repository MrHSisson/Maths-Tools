# DF Game theory: catalogues

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved. No tool, generator or lesson is designed here.

The lookup layer for the folder. The readable account is [roadmap.md](roadmap.md). Mark-by-mark exam chains are in [chains.md](chains.md), and parts that recur across them are in [styles.md](styles.md).

**Reading the citations.** `C6` = Cambridge chapter 6 (PDF page numbers). `H6` = Hodder chapter 6 (printed pages). `O14` = Oxford sections 14.2-14.3 and `O30` = Oxford section 30.2 (printed pages). `spec` = A level specification (printed pages). `C-n` = entry in [exam-record-current.md](exam-record-current.md), `L-n` = entry in [exam-record-legacy.md](exam-record-legacy.md). Textbook rows are in [cases.md](cases.md). (J) marks a judgement or working of our own. "Script" means checked by computer on small cases.

In every matrix the entries are the row player's pay-offs.

## 1. Per-book starting points and sequence

| Book | Starts from | Order | Level marking | Extract |
|---|---|---|---|---|
| C6 (Cambridge ch.6) | Which games are two-person and simultaneous; the pay-off matrix (p3) | Matrices, zero-sum, play-safe, stable solutions, value pp.3-7, Ex6A pp.8-10; dominance, mixed strategies, p graph, column player pp.11-16; linear programming pp.17-20; Ex6B pp.20-23; checklist pp.23-24; mixed practice pp.25-29 | Linear programming badged second year (p17) | 29 pages: whole chapter. No exercise answers |
| H6 (Hodder ch.6) | Matching pennies and a pay-off matrix (p90) | Matrices pp.90-91; play-safe and stable pp.91-93, Ex6.1; dominance pp.94-95, Ex6.2; mixed strategies pp.95-100, Ex6.3; linear programming pp.100-104, Ex6.4; key points p105 | Not badged in the extract | pp.90-105. No exercise answers |
| O14 (Oxford 14.2-14.3) | A card game between two players (p444) | 14.2 pp.444-451: zero-sum, matrices, play-safe, stable solution, value, saddle point, dominance, five-step strategy, Ex14.2A, 14.2B. 14.3 pp.452-461: why safe play fails, expectation, graph, column player, six-step strategy (p458), 2 × n and n × 2, Ex14.3A, 14.3B | Two questions flagged "Full A Level" (14.2B Q3, 14.3B Q4). 14.3B Q3 is unflagged but is DF6 work | pp.444-461. No exercise answers |
| O30 (Oxford 30.2) | Recap of zero-sum games, play-safe and expectation (pp.921-922) | Adding a constant; two worked Simplex examples; Ex30.2A; eight-step strategy (p926); two more examples; Ex30.2B (p931) | A level chapter | pp.921-931. No exercise answers |

Order (J): C6, H6 and O14 each go matrix, play-safe, stable solution, then dominance, then mixed strategies. C6 and H6 put linear programming at the end of the same chapter; Oxford puts it in a separate chapter (O30).

### Textbook rows by question style (J grouping; every row of [cases.md](cases.md) counted once, by script)

| Style | C6 | H6 | O14 | O30 | All |
|---|---:|---:|---:|---:|---:|
| S1 Pay-off matrix: construct, convert, other player's | 6 | 1 | 1 | 0 | 8 |
| S2 Play-safe strategies | 6 | 5 | 0 | 0 | 11 |
| S3 Stable or not; value; saddle points | 7 | 3 | 7 | 0 | 17 |
| S4 Dominance: identify, reduce | 6 | 4 | 8 | 0 | 18 |
| S5 Expected pay-off for given probabilities | 4 | 0 | 0 | 0 | 4 |
| S6 Optimal mix, 2 × 2 | 3 | 4 | 10 | 0 | 17 |
| S7 Optimal mix, one player has two strategies (2 × n, n × 2) | 2 | 5 | 5 | 3 | 15 |
| S8 Reduce first, then mix; "analyse the game" | 3 | 1 | 10 | 3 | 17 |
| S9 The other player's mix as the whole task | 4 | 2 | 3 | 0 | 9 |
| S10 Unknown entry or general letters | 2 | 3 | 0 | 0 | 5 |
| S11 Linear programme or initial tableau, not solved | 7 | 3 | 1 | 0 | 11 |
| S12 Linear programme solved by Simplex | 4 | 3 | 0 | 17 | 24 |
| S13 Story context needing a matrix | 0 | 2 | 2 | 2 | 6 |
| S14 Recall or classification | 2 | 0 | 0 | 0 | 2 |
| **All** | **56** | **36** | **47** | **25** | **164** |

Of the 164 rows, 38 are worked examples or starters and 126 are exercise questions.

Some rows sit loosely in their style (J): C6 MP Q12 (S11) is solved in parts b and c; S12 includes C6 MP Q10 (no method asked; dominance leaves a 2 × 2) O30 Ex30.2A Q3c and Q3f (stable, so no Simplex); and O30 Ex30.2B Q1 (no method named; B3 weakly dominates B2, so it can be done by graph from B's side).

## 2. Scope

### 2.1 Specification clauses, with where each appears

Clause wording: A level 7367 v1.1 printed pp.30-31; AS 7366 v1.2 printed p.23. Which clause an entry or row uses is a judgement (J).

| Clause | Content (in our words) | AS | Current entries | Legacy entries | Textbook rows |
|---|---|---|---|---|---:|
| DF1 | Pay-off matrices | yes | C-6, C-10, C-11, C-15 (4) | L-3, L-4, L-11, L-12, L-17, L-26 (6) | 17 |
| DF2 | Play-safe strategies; value | yes | C-3, C-4, C-6, C-9, C-11, C-12, C-13, C-16, C-17, C-18 (10) | 13 | 31 |
| DF3 | Prove a stable solution exists or not | yes | C-1, C-3, C-4, C-6, C-9, C-13, C-14, C-17 (8) | 17 | 67 |
| DF4 | Dominated strategies | yes | C-1, C-2, C-5, C-7, C-8, C-9, C-15, C-18, C-19 (9) | 18 | 51 |
| DF5 | Optimal mixed strategies, including graphs | yes | C-1, C-2, C-8, C-14, C-15, C-18, C-19 (7) | 25 | 63 |
| DF6 | Higher order games as linear programmes; solve | **no** | C-2, C-5, C-10, C-12 (4) | L-23 (1) | 36 |

A row or entry can use several clauses. For textbook rows DF4 means the instruction invites a dominance check; ten such rows have nothing to remove (C6 Ex6B Q7; O14 14.2B Q1e, 14.3B Q1c, Q1d; O30 30.2A Q3b, Q3d, 30.2B Q2a, Q2b, Q2c, Q4). Legacy lists for DF2 to DF5 are in [exam-record-legacy.md](exam-record-legacy.md) (column "Clauses").

### 2.2 Edges of the specification (J unless a page is given)

| Item | Position |
|---|---|
| Linear programming (DF6) | A level only: it is in the A level list (spec pp.30-31) and not in the AS list (AS p23). |
| Graphical method | Named in DF5 ("including"). It is not said to be the only method; an equation is enough for a 2 × 2 with no stable solution (C-1, C-18). |
| Saddle point | Not named in the specification. Books use it (H6 p92, O14 p446). Legacy entries ask for saddle points (L-1(b), L-21(a)(ii), L-26(c)); no current entry does. |
| Maximin, minimax | Not named in the specification; a current scheme allows the words (C-17). |
| Play-safe | Named in DF2. |
| Weak dominance | Not named. Current and legacy schemes accept it (section 4.2). |
| Zero-sum meaning | The section title names zero-sum games. Legacy entries ask for the meaning (L-4, L-11, L-12, L-17); no current entry does. |
| Games that are not zero-sum | Outside the section title. C6 (pp3-4) and O14 (14.2B Q3) use constant-sum games converted to zero-sum, which is in scope under DF1 (J). C6 Ex6A Q4 and Q6 use games that cannot be converted: background. |
| Simulating a mixed strategy with random numbers | Context only (C6 p14). |
| Use of a Simplex software package | A tool, not a listed skill (C6 pp17-18). |
| Whole family of optimal strategies | One O14 question (14.3B Q4 d-f) goes beyond finding one optimum. No exam entry does. |

### 2.3 Level of exam entries (J)

The packs print no series, year or level. An entry is called AS when every part can be done with DF1 to DF5.

| Pack | AS | A level (at least one part needs DF6) |
|---|---|---|
| Current (19 entries, 129 marks) | 15 entries, 95 marks | 4 entries, 34 marks: C-2, C-5, C-10, C-12 |
| Legacy (27 entries, 323 marks) | 26 entries, 305 marks | 1 entry, 18 marks: L-23 |

Parts that need only AS skills inside an A level entry: C-2(a), C-5(a), C-12(d), L-23(a), L-23(d).

## 3. Vocabulary and notation

| Term | Meaning as used here | Other forms in the sources |
|---|---|---|
| Zero-sum game | The two gains add to zero for every pair of strategies | the sum of the gains on each play is zero (O14 p444); constant-sum games can be converted (C6 p4) |
| Strategy | One of the choices open to a player | "option" (H6) |
| Pay-off matrix | Table of the row player's gains | "payoff" (O14); "pay off" (some exam entries); pairs (row, column) for games not zero-sum as scored (C6 pp.3-4) |
| Play-safe strategy | Strategy whose worst outcome is best | "maximin" (row), "minimax" (column) strategies (O14) |
| Row minima; column maxima | Least entry of each row; greatest of each column | "worst outcomes" (H6 pp.91-92) |
| Maximin and minimax values | max(row minima); min(column maxima) | "row maximin", "column minimax" (C6 p6) |
| Stable solution | The two values above are equal | "stable game" (C6 p6); "equilibrium" (H6 p92) |
| Saddle point | Entry least in its row and greatest in its column | second name for a stable solution (H6 p92, O14 p446) |
| Value of the game | Expected pay-off to the row player when both play optimally | "value for" a named player (C-15, L-5(a)(iii)); O14 14.3 E4 uses capital V for the column player's value |
| Dominates; is dominated by | Section 4.2 | "weakly dominates" (C6 p11) |
| Mixed strategy | Choosing strategies at random with fixed probabilities | "pure-strategy game" = both players always play safe (O14 pp445, 452; O30 p921) |
| Optimal mixed strategy | The mix with the largest guaranteed expected pay-off | "best strategy" (O14 p453) |
| Expected pay-off | Sum of pay-off × probability | "expected gain" (most exam entries); "expectation" E(x) (O14 p453) |
| Probability letters | p, 1 − p for two; p1, p2, p3 in a linear programme | p, q, 1 − p − q for the column player (L-2(c)); q, r (H6); x for the column player (C6 pp16-17); sin² θ, cos² θ (C-14) |
| Value letter in a linear programme | v, with P = v (exam, O30) | m and M (C6); P = v − k (H6) |
| Slack variables | s1 to s4 (C-5 and C-12 answers) | r, s, t, u (C-5 scheme, L-23); s, t, u, v, w (C6, where v is a slack); s1, s2, s3 (H6) |

**Player names.** Exam entries have two players (two named people, or one person against a computer in L-5(b) and L-16) and label strategies with letters, subscripted letters or Roman numerals. Books use named people (C6), "player 1" and "player 2" (H6), and players A and B (Oxford).

## 4. Facts and formulas, with where printed

No formula booklet is among the sources, so whether any of these is supplied in an exam was **not checked**.

### 4.1 Matrix and stability

| Fact | Where printed | Variants and conditions |
|---|---|---|
| Column player's matrix = transpose with signs changed | H6 p90; O14 p445 | used in C-15(a)(i), L-3(d) |
| Column player's gain = negative of the entry | C6 p4, p6 | |
| Constant-sum to zero-sum: take half the total from each entry | C6 p4 (worked: each pays 1 where the total is 2) | only when every cell has the same total |
| Play-safe: row with the largest row minimum; column with the smallest column maximum | C6 p5; H6 pp.91-92; O14 p445 | can be more than one (C6 p5) |
| Stable solution exactly when max(row minima) = min(column maxima) | C6 p6; H6 p93 ("if and only if"); O14 p446 | O14 prints "row maxima" twice (section 9) |
| Value of a stable game = that common number (to the row player) | C6 p6; H6 p92; O14 p446 | |
| Saddle point: least in row and greatest in column | O14 p446; H6 p92 | several possible, all equal in value (script) |
| max(row minima) ≤ value ≤ min(column maxima) | not printed as a statement (J, script) | strict in an unstable 2 × 2; can be an equality in larger games. C-14(a)(ii) asks for the strict interval and condones weak signs |

### 4.2 Dominance

| Fact | Where printed | Variants and conditions |
|---|---|---|
| Row A dominates row B: every entry of A greater than B's | C6 p11 (strict) | |
| Weak form: every entry at least as large, lines not identical | C6 p11 | |
| Row i dominates row j: entry ≥ in every column; column i dominates column j: entry ≤ in every row | O14 p448 | includes identical lines as printed |
| "Better or of equal value" (informal) | H6 p94 | |
| A dominated strategy need never be played; delete it and look again | C6 p11; H6 p94; O14 p448 | |

**What the exam accepts (J, from the schemes):** a strategy that is equalled in some places and beaten in the others may be removed: C-6(a) (alternative route), C-7 (2 > 1, others equal), C-9(a), C-17(a) (alternative route), C-18(b), C-18(c)(i) (only after column Z has gone), C-19, L-19(a), L-20(a); the L-8(a) report calls such an argument correct. No entry involves two identical lines, so the sources do not settle that case.

**What holds (script):** removing dominated strategies, strict or weak, keeps the value. Removing a weakly dominated one can lose some optimal strategies or saddle points (the H6 Ex6.2 Q1 row in cases.md). Dominance does not always reduce a stable game to one entry (rows 0 4 1 / 4 0 1 / 1 1 1).

### 4.3 Mixed strategies

| Fact | Where printed | Variants and conditions |
|---|---|---|
| Expected pay-off = sum of pay-off × probability | O14 p453 | |
| Unstable game: use a mixed strategy to maximise the minimum expected pay-off | C6 p12; H6 pp.95-96; O14 pp.452-453 | |
| Graph the expected pay-offs for 0 ≤ p ≤ 1; take the highest point of the lower boundary | C6 p13; H6 pp.96-99; O14 pp.453-455 | the highest point can be at an end (C6 p13), which in a two-strategy player's graph happens only for a stable game (J, script) |
| Value to the column player = minus the value to the row player | C6 p15; H6 pp.95, 98; O14 p445 | |
| Column player: negate and repeat, or set expectations equal to the known value | C6 p15; H6 p97; O14 p456 | only rows actually used must equal the value (J) |
| n × 2 games: solve from the column player's side | H6 p98; O14 pp.459-460 | equivalently, in the row player's pay-offs, the lowest point of the upper boundary (O14 p456, shown for a 2 × 2) |

### 4.4 Linear programming (A level)

| Fact | Where printed | Variants and conditions |
|---|---|---|
| Add a constant so entries are non-negative | C6 p17; O30 p922 | H6 p101 asks for strictly positive; non-negative alone allows value 0 (see the next rows) |
| Value of the original game = value found − constant; strategies unchanged | H6 p101; O30 pp.922-924 | |
| Maximise the value variable subject to value ≤ expected pay-off against each column, sum of probabilities ≤ 1, all ≥ 0 | C6 pp.17-18; H6 pp.101-102 (the general programme on p102 leaves out v ≥ 0, H6-D6); O30 p923 | the exam writes (column expression) ≥ v (C-2(b), C-5, C-10, C-12); L-23 asks for v ≤. The total is sure to be 1 at an optimum only if the shifted value is positive; if it could be 0, require the total to be 1 (J) |
| Second form: write the last probability as 1 minus the others | O30 pp.924-925 | no sum row; column rows have non-zero right-hand sides; p1 + p2 ≤ 1 is still needed (O30-D3). Not used by an exam entry |
| Objective | | m, or m − constant (C6); P = v − k (H6); P = v then subtract (O30, exam) |
| Simplex: initial tableau, pivot until the objective row has no negative entry | O30 p926; H6 pp.102-103 | C6 quotes package output |
| Reading a full final tableau: basic variable = its row's value divided by its coefficient; non-basic = 0 | O30 p926 (step 7: read the values off); H6 p103 (worked from a full tableau); L-23(c)(iii) for unscaled rows | the coefficient is 1 only if pivot rows were scaled |
| Reading part of a final tableau | exam only: C-5(c), C-12(c) | a probability not shown comes from the sum being 1; a value not shown comes from a column expression that holds with equality (the smallest one). Do not assume zero: work it out from the sum |

No exam entry adds a constant: every matrix used in a linear programme there has all entries positive (C-2(b), C-5, C-10, C-12, L-23).

## 5. Textbook question styles

Row locators are those of [cases.md](cases.md), without page numbers. Grouping is ours (J).

| Style | Rows |
|---|---|
| S1 matrix (8) | C6 WE6.2, WE6.3, Ex6A Q1, Q4, Q6, Q8; H6 Ex6.1 Q1; O14 Ex14.2A Q2 |
| S2 play-safe (11) | C6 WE6.4, WE6.5, Ex6A Q2, Q3, Q7, MP Q1; H6 Ex6.1 Q2, Q4(i), Q4(ii), Q4(iii), Q4(iv) |
| S3 stable, value (17) | C6 WE6.6a, 6.6b, 6.6c, 6.6d, Ex6A Q5, MP Q3, MP Q8a; H6 Ex6.1 Q3, Q5, E6.1; O14 14.2 E1, Ex14.2A Q1a, Q1b, Q1c, Q1d, Q1e, Q1f |
| S4 dominance (18) | C6 WE6.7, WE6.8, Ex6B Q1, Q5, Q7, MP Q4; H6 Ex6.2 Q1, Q2, Q3, Q4; O14 14.2 E2, Ex14.2A Q3a, Q3b, Q3c, Q3d, Q3e, Q3f, 14.2 E3 |
| S5 expectation (4) | C6 WE6.9, Ex6B Q4, Q6, MP Q2 |
| S6 2 × 2 (17) | C6 WE6.10, WE6.11, Ex6B Q2; H6 E6.2, Ex6.3 Q1, Q3(i), Q4; O14 14.3 E1, E2, Ex14.3A Q1a, Q1b, Q1c, Q1d, Q2a, Q2b, Q2c, Q2d |
| S7 two strategies for one player (15) | C6 WE6.12, Ex6B Q8; H6 E6.4, Ex6.3 Q2, Q3(ii), Q3(iii), Q5; O14 14.3 E3, E4, Ex14.3B Q1c, Q1d, Q4; O30 Ex30.2B Q2a, Q2b, Q2c |
| S8 reduce, then mix (17) | C6 MP Q6, MP Q8b, MP Q9; H6 Ex6.3 Q6; O14 Ex14.2B Q1a, Q1b, Q1c, Q1d, Q1e, Q1f, Ex14.3A Q4, Ex14.3B Q1a, Q1b, Q2; O30 Ex30.2B Q2d, Q2e, Q2f |
| S9 other player (9) | C6 WE6.13, WE6.14, MP Q5, MP Q11; H6 E6.3, E6.5; O14 Ex14.3A Q3a, Q3b, Q3c |
| S10 unknown (5) | C6 Ex6A Q9, MP Q14; H6 Ex6.1 Q6, Ex6.2 Q5, Ex6.4 Q7 |
| S11 programme or tableau only (11) | C6 WE6.15, WE6.16, WE6.17, Ex6B Q3, MP Q7, MP Q12, MP Q13; H6 Ex6.4 Q1, Q4, Q5; O14 Ex14.3B Q3 |
| S12 solved by Simplex (24) | C6 Ex6B Q9, Q10, Q11, MP Q10; H6 E6.6, Ex6.4 Q2, Q3; O30 E1, E2, E3, E4, Ex30.2A Q1a-d, Q2a, Q2b, Q3a-f, Ex30.2B Q1 |
| S13 context (6) | H6 Ex6.4 Q6, Q8; O14 Ex14.2B Q2, Q3; O30 Ex30.2B Q3, Q4 |
| S14 recall (2) | C6 before-you-start Q1, WE6.1 |

Some rows of S8 turn out to be stable (for example O14 14.2B Q1b, Q1d, Q1f); the style is the instruction "analyse", not the outcome.

## 6. Exam chains

### 6.1 Families (J grouping; every entry in one family; counted by script)

| Family | Entries (current) | Entries (legacy) | All entries | All marks |
|---|---|---|---:|---:|
| A Stable solution and play-safe only | C-3, C-4, C-6, C-11, C-13, C-16, C-17 (7, 33 marks) | L-1, L-26 (2, 11) | 9 | 44 |
| B Dominance without a mixed strategy | C-7, C-9 (2, 7) | none | 2 | 7 |
| C One player's optimal mix (one game) | C-1, C-8, C-14, C-15, C-18, C-19 (6, 55) | L-3, L-4, L-6, L-11, L-12, L-15, L-16, L-17, L-18, L-24, L-25 (11, 137) | 17 | 192 |
| D The other player's mix as well, or instead | none | L-2, L-9, L-13, L-19, L-20, L-22, L-27 (7, 84) | 7 | 84 |
| E Two games in one question: a stable one, then a mixed one | none | L-5, L-7, L-8, L-10, L-14, L-21 (6, 73) | 6 | 73 |
| F Linear programming | C-2, C-5, C-10, C-12 (4, 34) | L-23 (1, 18) | 5 | 52 |
| **All** | **19 (129)** | **27 (323)** | **46** | **452** |

### 6.2 Every entry, part by part (marks in brackets)

**Current**

| Entry | Chain |
|---|---|
| C-1 (9) | show no stable solution (3) → reduce to 2 × 2 by dominance and find the row player's mix, with a constant k in range (6) |
| C-2 (9) | state the strategy never played, with reason (1) → row player's mix, 2 × 3, graph (6) → three inequalities for a second game (2) |
| C-3 (7) | show only one x gives a stable solution (6) → state the value (1) |
| C-4 (4) | prove no stable solution, 4 × 4 (3) → both play-safe strategies (1) |
| C-5 (6) | why one row is never played (1) → complete the initial tableau from the printed linear programme (2) → one iteration (2) → probability not shown in the part of the final tableau (1) |
| C-6 (6) | show a stable solution (3) → both play-safe strategies (1) → explain the least number of games needed for a 24 lead (2) |
| C-7 (1) | circle the strategy never to play (1) |
| C-8 (7) | why one strategy is never played (1) → expected number of times a strategy is played in 20 games under the optimal mix (6) |
| C-9 (6) | strategy never played, with reason (1) → stable solution or not (3) → best reply to a play-safe opponent (2) |
| C-10 (5) | why sum ≤ 1 (1) → why probabilities ≥ 0 (1) → rebuild the pay-off matrix from the programme (3) |
| C-11 (6) | play-safe strategies, with a tie (4) → best outcome for the column player when neither plays safe (2) |
| C-12 (14) | formulate the linear programme (4) → initial tableau (3) → one iteration (3) → read the strategy from part of the final tableau (1) → value, not shown in it (1) → new best play when the opponent always uses one strategy (2) |
| C-13 (5) | show a stable solution (3) → value (1) → play-safe strategies (1) |
| C-14 (12) | show no stable solution (3) → interval containing the value (1) → three expected gains in sin² θ (2, 1, 1) → find θ for the optimal mix (4) |
| C-15 (10) | write the column player's matrix (2) → explain its reduction to 2 × 3 (2) → value for the row player, column player using the optimal mix (6) |
| C-16 (1) | circle the play-safe strategy (1) |
| C-17 (4) | explain why the value is 2 (3) → play-safe strategies (1) |
| C-18 (11) | both play-safe strategies (3) → column never played, by dominance (1) → row player's optimal mix (5) → value (1) → assumption behind that value (1) |
| C-19 (6) | row player's optimal mix from a 3 × 3 with one dominated row (6) |

**Legacy**

| Entry | Chain |
|---|---|
| L-1 (5) | show stable and give play-safe strategies (4) → list saddle points (1) |
| L-2 (12) | why one row is not used (1) → row player's mix and value (7) → column player's mix (4) |
| L-3 (15) | play-safe (3) → show no stable solution (1) → column never played (1) → explain the other player's matrix (2) → that player's mix (7) → that player's value (1) |
| L-4 (13) | meaning of zero-sum (2) → column player's play-safe (2) → reduce by deleting a row (2) → row player's mix (7) |
| L-5 (11) | show stable (3) → play-safe (1) → value for the column player (1) → second game: strategy never played (1) → two expected gains (2) → best p (2) → value (1) |
| L-6 (13) | given x < 2: row minima with x (1) → show no stable solution (3) → dominated row (1) → row player's mix (7) → value (1) |
| L-7 (15) | show stable, play-safe (4) → second game: row player's mix and show the value (7) → column player's mix (4) |
| L-8 (12) | show stable, play-safe (4) → second game: row player's mix (7) → value (1) |
| L-9 (13) | row player's mix (7) → show the value (1) → column player's mix (5) |
| L-10 (10) | show stable, play-safe (4) → second game: two expected gains (2) → find p and x from the value (4) |
| L-11 (11) | meaning of zero-sum (1) → column player's play-safe (2) → dominated row (1) → row player's mix (7) |
| L-12 (13) | meaning of zero-sum (1) → show no stable solution (3) → dominated row (1) → row player's mix (7) → value (1) |
| L-13 (13) | row player's mix (7) → show the value (1) → third probability in terms of p, q (1) → column player's mix (4) |
| L-14 (13) | show stable (3) → play-safe and value (2) → second game: row player's mix (7) → value (1) |
| L-15 (14) | row play-safe with reason (2) → show no stable solution (2) → dominated row (1) → three expected gains (3) → graph (2) → mix (3) → value (1) |
| L-16 (12) | two dominance explanations in context (2) → play-safe in the 2 × 2, hence no stable solution (4) → two expected gains (3) → best p (2) → points (1) |
| L-17 (13) | meaning of zero-sum (1) → show no stable solution (3) → dominated row (1) → row player's mix (7) → value (1) |
| L-18 (11) | show no stable solution (3) → dominated row (1) → row player's mix (7) |
| L-19 (13) | why one row is never used (1) → row player's mix (7) → show the value (1) → show the column player's probability of one strategy (4) |
| L-20 (11) | explain a reduction to 2 × 2 (2) → both mixes and the value (9) |
| L-21 (12) | show stable (3) → saddle point (1) → second game: find x from the value (8) |
| L-22 (10) | show no stable solution (3) → dominated row and reduced matrix (2) → column player's mix from the given value (5) |
| L-23 (18) | dominated row (1) → three inequalities (3) → one Simplex iteration (4) → why not yet optimal (1) → value and mix from the final tableau (3) → column player's mix (6) |
| L-24 (11) | strategy not to play, with reason (2) → ratio of the other two (8) → value (1) |
| L-25 (11) | show no stable solution (2) → dominated row (1) → row player's mix in exact fractions (7) → value (1) |
| L-26 (6) | pay-off to the column player for one pair (1) → show stable (3) → all saddle points (2) |
| L-27 (12) | explain a reduction to 2 × 2 (3) → both mixes and the value (9) |

### 6.3 Demands, by number of entries (J tags; counted by script)

| Demand | Current (of 19) | Legacy (of 27) |
|---|---:|---:|
| Show there is, or is not, a stable solution (includes finding an unknown for it) | 8 | 17 |
| State a play-safe strategy | 8 | 11 |
| Use dominance | 9 | 18 |
| Optimal mix against three opposing strategies | 5 | 17 |
| Optimal mix in 2 × 2 by equating only | 2 | 4 |
| Column player's, or second player's, mix | 1 (C-15, on the way to the value) | 10 |
| Unknown letter in the matrix or probabilities | 3 | 3 |
| Linear programming | 4 | 1 |
| Saddle points by name | 0 | 3 |
| Explain or interpret in words beyond dominance and stability | 7 (C-6, C-9, C-10, C-11, C-12, C-18 and, loosely, C-14(a)(ii)) | 6 (L-3, L-4, L-11, L-12, L-17, L-23) |

## 7. Diagrams and representations

| Representation | Forms used | Where |
|---|---|---|
| Pay-off matrix | Boxed table, row player's name at the left and column player's above, strategy labels on both edges; a reduced matrix may be printed without labels (C-15(a)(ii)) | all books; all exam entries |
| Pairs in each cell | (row score, column score) for games that are not zero-sum as scored | C6 pp.3-4, Ex6A Q4, Q6, Q8 |
| Row-minimum column and column-maximum row | Extra margin beside the matrix, chosen values circled or arrowed | C6 p6; H6 pp.92, 95; O14 p446 |
| Reduced matrix after dominance | Matrix redrawn with a line removed | C6 p12; H6 pp.94-95; O14 p448 |
| Expected pay-off graph | p on 0 to 1; one straight line per opposing strategy; a second vertical line at p = 1 | C6 pp.13-16 (region under the lines); H6 pp.96-99; O14 pp.453-460 (shaded bands on the rejected side) |
| Upper-boundary graph | Column player's side in the row player's pay-offs | O14 p456 (2 × 2); gives the same value for C-15(b), whose scheme does not mention it (J) |
| Simplex tableau | Columns P, v, the probabilities, slacks, value | C-5, C-12 (empty printed grid); L-23 (initial and final tableaux printed); H6 p103; O30; C6 uses M, m and an unnamed last column |
| Part of a final tableau | Probability columns and the value column only; no v, P or slack columns | C-5(c) (p1 and p2 only), C-12(c) (all three) |
| Part-blank pay-off matrix to complete | One entry given; rebuilt from a printed linear programme | C-10(b) |

No exam question page in either pack prints axes for the graph; the candidate draws it. Three legacy reports say the ruled lines of the answer booklet may serve as the scale (L-4, L-6, L-7). Current schemes give a graph mark, which C-2, C-8 and C-19 mark as possibly implied and C-14 lets an equation replace; one legacy scheme (L-25(c)(i)) spells out solving all three crossings with no graph.

## 8. Errors

### 8.1 Reported by examiners

Current reports exist only for C-1 to C-10 and C-15 to C-17. Every legacy entry has one.

| Topic | Error | Entries |
|---|---|---|
| Stability | Numbers given without saying which quantity each is, or without "equal" or "not equal" and a conclusion (some reports state what was expected rather than what went wrong) | C-1, C-4, C-6, C-9, C-17; L-1, L-3, L-5, L-6, L-7, L-8, L-10, L-12, L-14, L-15, L-16, L-17, L-18, L-22 |
| Stability | No argument for why only one value of x works | C-3 |
| Stability | Equality shown but not linked back to the value of the game | C-17 |
| Stability | Row maxima and column minima taken | C-17 |
| Play-safe | Strategies not named, or stated wrongly beside right values | L-7, L-8, L-16 |
| Play-safe | Reason for the strategy inadequate | L-4, L-11, L-15 |
| Play-safe | Best reply given without the explanation from the opponent's play-safe strategy | C-9 |
| Saddle points | Not identified | L-1, L-26 |
| Dominance | "Dominates" and "is dominated by" reversed, or no dominance stated | C-8, C-15 |
| Dominance | Reason is "the others are better" instead of naming the dominating strategy and comparing | L-2, L-4, L-5 |
| Dominance | Wrong line deleted, or an extra false claim added | C-9; L-4, L-5, L-8, L-11, L-25 |
| Dominance | Dominated strategy not removed before the mixed strategy (in L-5 some still succeeded with three lines) | C-2; L-5 |
| Dominance | Dominance argument offered to show a stable solution rarely earned more than one method mark | L-5 |
| Value | Value of the game not stated | L-2, L-20 |
| Value | Value for the column player given with the row player's sign, or as 0 | L-5 |
| Zero-sum | Explanation incomplete (for every pair of strategies, the gains add to zero) | L-4, L-11, L-12; L-17 (only the best could explain the term) |
| Other player's matrix | Explanation poorly answered | L-3 |
| Mixed strategy | p not defined, or final strategy not stated | L-4, L-7, L-8, L-9, L-11, L-12, L-13, L-14, L-15, L-17, L-18 |
| Mixed strategy | Graph inaccurate or without a scale | C-2, C-8; L-2, L-3, L-4, L-6, L-7, L-8, L-15, L-18 |
| Mixed strategy | No graph or sketch to justify the two expected pay-offs equated (method credit at risk) | C-15 |
| Mixed strategy | Axes unlabelled; mirror-image graph without saying which way p runs | L-18 |
| Mixed strategy | Probability below 0 or above 1 | L-7, L-10 |
| Unknown entry | Expressions not set equal to the given value | L-10 |
| Mixed strategy | Wrong pair of lines, or wrong corner | C-2; L-3, L-5, L-12, L-14, L-15, L-17, L-18, L-24 |
| Mixed strategy | All pairs solved instead of using a graph | C-8 |
| Mixed strategy | Value written as 1 − p, or taken from an unused line | L-9; L-8, L-13, L-15 |
| Mixed strategy | p and p − 1 used | C-15; L-19, L-20 |
| Mixed strategy | Algebra and bracket slips | C-1, C-15; L-5, L-10, L-13, L-15 |
| Other player | Expressions not set equal to the value | L-2, L-13 |
| Other player | Three probabilities not used or not managed (L-9: parts of two set-ups mixed in one expression) | L-7, L-9, L-19, L-22 |
| Other player | Only one player's strategy given when both were asked | L-27 |
| Linear programming | Matrix or inequalities transposed; inequality the wrong way | C-2, C-10 |
| Linear programming | Conditions explained without the three probabilities, or by dominance | C-10 |
| Simplex | Slack signs wrong; pivot on the probability row; numerical slips | C-5; L-23 |
| Simplex | Used where a simpler method was wanted | C-2; L-9 |
| Simplex | A probability missing from the part tableau given as zero | C-5 |
| Context | Calculation not tied to "at least 3" | C-6 |

### 8.2 Warned about in the books

| Warning | Book |
|---|---|
| Do not use zero-sum reasoning on games that are not zero-sum | C6 p6 |
| A play-safe answer is a strategy, not a pay-off | C6 p6 |
| The column player's value is the negative of the row player's | C6 p6, p15 |
| A row is dominated only if it is no better in **every** column | C6 p12 |
| The highest point need not be where lines cross | C6 p13 |
| A line can lie wholly above the lower boundary without its column being dominated | C6 p15 |
| State the probabilities at the end; say that a dominated strategy is never used | H6 p99 |
| Check that the value to B is minus the value to A; subtract the constant you added | O14 p455; O30 pp924, 928, 930 |

## 9. Printed defects and source conflicts

### 9.1 Textbook defects that change mathematics

Codes and full detail: [books-notes.md](books-notes.md).

| Code | Page | Printed | Right |
|---|---|---|---|
| O30-D4 | p928 | conclusion names A2 where A1 is meant | A1 3/4, A3 1/4 |
| O30-D2 | p924 | A should never play A2 | (0, 1/2, 1/2) is also optimal |
| O30-D1 | p921 | the play-safe outcome of an unstable game is called its value | the value is 1, not 3 |
| O14-D9 | p445 | the same slip on the opening card game | the value is 13/7, not 1 |
| O30-D3 | p924 | p1 + p2 ≤ 1 omitted | needed |
| H6-D1 | pp.101-102 | a transpose without sign changes is called the same game swapped, value 1/2 | its value is 2/3 |
| O14-D2 | p448 | dominance can always reduce a stable game to its saddle cells | false |
| O14-D5 | pp.458-460 | the other player uses only two strategies | not when three lines meet at the optimum |
| O14-D1, D3 | pp.447, 450 | "minimum of the row maxima" | column maxima |
| C6-D5 | p15 | a player expects more than the value if the opponent errs | at least the value |

### 9.2 Other textbook defects

C6-D1 (p11), C6-D2 (p14, sketch), C6-D3 (p9, data not constant-sum), C6-D4, C6-D6 (wording), C6-D7 (pp.23-24, checklist gives only strict dominance); H6-D2 (p103, two tableau entries), H6-D3 (p102), H6-D4 (p95, trivial question), H6-D5 (p104, game not zero-sum as scored), H6-D6 (p102, v ≥ 0 left out of the general programme); O14-D4, D6, D7, D8; O30-D5 (p930, tableau sign).

### 9.3 Exam pack defects

Current (7): C-5(b) and C-12(b) scheme tableaux head the probability columns P1, P2, P3; C-1(b) typical solution; C-3(a) scheme shorthand "−1 or x" (J); C-10 question prints p ≤ 0 for ≥ 0; C-12(a) typical solution prints ≥ 1 for ≥ 0; C-12 part labels; C-13 matrix owner not stated (J). Legacy: 30 rows in the record's table, mostly scheme slips; none changes a number in a final answer, but L-27(b) gives a probability to the wrong strategy and L-20(b) mislabels two rows.

### 9.4 Where the sources differ

| Point | Difference | What this folder does (J) |
|---|---|---|
| Dominance | strict and weak (C6), informal (H6), one definition with ties (O14) | weak form with lines not identical, as the schemes accept |
| Order of the first steps | Oxford strategy boxes check dominance first (O14 pp450, 458; O30 p926); C6 and H6 (p94) test stability first | stability test first (J): removing a weakly dominated line can lose a play-safe strategy |
| Constant before Simplex | non-negative (C6, O30), strictly positive (H6) | not needed for any exam matrix |
| Direction of the constraint | v ≤ expected (books, L-23), expected ≥ v (current pack) | same statement |
| "Saddle point" | second name for stable solution (books); asked as positions (legacy) | keep both |
| Value | row player's (books, exam); column player's asked in C6 MP Q8a, L-3(d), L-5(a) | always say whose |

## 10. Limits

- One agent built each evidence file; the combined files were written by one agent. Two rounds of agent audits, a chain check and a changed-lines check have been run and their findings applied. The first round found one blocker; no later check found one. A last check of the fixes made after those found no blocker and one column label, since corrected.
- The current pack prints no series, year or level and has no report for C-11 to C-14, C-18 and C-19.
- No formula booklet, sample assessment material or specification appendix was read.
- None of the four textbook extracts prints exercise answers; the exercise answers in cases.md are this folder's own.
- Family, style, clause and demand labels are judgements.
