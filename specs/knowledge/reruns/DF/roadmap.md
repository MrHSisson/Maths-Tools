# DF Game theory for zero-sum games: roadmap

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved. No tool, generator or lesson is designed here.

This is the readable account of the topic. The lookup layer is [catalogues.md](catalogues.md). Mark-by-mark exam chains are in [chains.md](chains.md), and parts that recur across them are in [styles.md](styles.md).

**Reading the citations.** `spec p30` = A level specification, printed page. `C6` = Cambridge chapter 6 (PDF page), `H6` = Hodder chapter 6 (printed page), `O14` and `O30` = Oxford sections 14.2-14.3 and 30.2 (printed pages). `C-n` = entry in [exam-record-current.md](exam-record-current.md), `L-n` = entry in [exam-record-legacy.md](exam-record-legacy.md). Textbook rows are in [cases.md](cases.md). (J) marks a judgement or working of our own; "script" means checked by computer on small cases.

In every matrix below the entries are the **row player's** pay-offs.

## 1. What is AS and what is A level

| Clause | Content (in our words) | AS | A level |
|---|---|---|---|
| DF1 | Understand, interpret and construct pay-off matrices | yes | yes |
| DF2 | Find play-safe strategies and the value of the game | yes | yes |
| DF3 | Prove that a stable solution does or does not exist | yes | yes |
| DF4 | Identify and use dominated strategies | yes | yes |
| DF5 | Find optimal mixed strategies, including by graphical methods | yes | yes |
| DF6 | Convert higher order games to linear programming problems and solve them | **no** | yes |

Source: spec pp30-31; the AS specification (p23) lists DF1 to DF5 and stops. The specification names "stable solution", "play-safe", "value", "dominated" and "optimal mixed strategy". It does not use "saddle point", "maximin" or "minimax".

## 2. The ideas, in the order students meet them

### 2.1 The game and its pay-off matrix (DF1)

- Two players each choose a strategy at the same time, without knowing the other's choice; the game is usually thought of as played many times (C6 p3).
- A game is **zero-sum** when, for every pair of strategies, one player gains exactly what the other loses (C6 p4; H6 p90; O14 p444). A game where the two gains always add to the same constant can be turned into a zero-sum one by taking half that constant from each entry (C6 p4).
- The **pay-off matrix** has the row player's strategies down the side, the column player's across the top, and each entry is what the row player gains. A negative entry is a loss for the row player.
- The **column player's own matrix** is the transpose with every sign changed (H6 p90; O14 p445; L-3(d)(i); C-15(a)(i)). Transposing without changing the signs is wrong (H6 itself prints this error on pp101-102).
- Constructing a matrix from a description means working out the row player's gain for each pair (C6 pp3-4; the textbook rows are in cases.md).

### 2.2 Play-safe strategies (DF2)

A play-safe strategy makes the worst outcome as good as possible (C6 p5).

- Row player: find the minimum of each row; choose the row whose minimum is **largest**.
- Column player: find the maximum of each column; choose the column whose maximum is **smallest**. (The entries are the row player's gains, so the column player's worst case is the largest entry.)
- State the answer as strategy names, not numbers (C6 p6).
- There can be more than one play-safe strategy for a player (C6 p5). Exam examples: C-11 (two for the column player), C-18 (two for the row player).

### 2.3 Stable solutions and the value (DF2, DF3)

- Compare the **maximum of the row minima** with the **minimum of the column maxima**. The first is never larger than the second (script).
- **Equal:** the game has a stable solution. Neither player can gain by moving away from their play-safe strategy while the other keeps theirs (O14 p446). The common number is the **value** of the game.
- **Unequal:** there is no stable solution.
- A **saddle point** is an entry that is the smallest in its row and the largest in its column (O14 p446; H6 p92 uses the word for a stable solution). A game has one exactly when the two numbers above are equal (script). A game can have several saddle points, all with the same value (L-26(c) has four).
- The **value** is stated for the row player; for the column player it is the negative (C6 p6).

To **prove** that there is or is not a stable solution (DF3), give all the row minima and column maxima, name the two quantities being compared, say whether they are equal, and state the conclusion. Writing only "1 ≠ −1" was not enough in C-4(a).

With an **unknown entry**, write each affected minimum and maximum case by case in terms of the unknown, then compare. C-3 finds the value of the entry that gives a stable solution; L-6(a) (given x < 2) and C6 Mixed practice Q14 in cases.md show that there is none.

### 2.4 Dominance (DF4)

One row **dominates** another when the row player is never better off with the second. One column dominates another when the column player is never better off with the second, which means its entries (the row player's gains) are **smaller or equal**.

The sources do not agree on the words:

| Source | Test used |
|---|---|
| C6 p11 | "Dominates" (or strictly dominates): better in **every** entry. "Weakly dominates": at least as good in every entry and the two lines not identical. Either way the dominated strategy is not worth choosing. Its checklist (pp23-24) gives only the strict form |
| H6 p94 | Informal: better or of equal value |
| O14 p448 | One definition with ≥ (rows) and ≤ (columns) for every entry; it does not exclude identical lines |
| O30 | No definition; its Example 3 (p927) removes lines with ties |

**The exam schemes accept ties.** Removing a line that is equalled in some places and beaten in the rest is credited in C-6(a) (alternative route), C-7, C-9(a), C-17(a), C-18(b) and (c)(i), C-19, L-19(a) and L-20(a); the L-8(a) report calls such an argument correct. No exam entry in either pack involves two identical lines. So the working test is: at least as good in every entry, and better in at least one (J).

- Give the reason: name the dominating strategy and compare entry by entry. Say "A dominates B" or "B is dominated by A" the right way round (reports on C-8(a), C-15(a)(ii)).
- Removing one strategy can create new dominance, so look again (C-18: R dominates P only after column Z has gone).
- Dominance never changes the value (script). Removing a **strictly** dominated strategy never loses an optimal strategy. Removing a **weakly** dominated one can: another optimal strategy, or another saddle point, may use it (script; the H6 Exercise 6.2 Q1 row in cases.md is an example).
- Dominance can sometimes reduce a game to one entry, which is then a saddle point (the schemes for C-6(a) and C-17(a) offer a reduction to 1 × 1; C-13(a)'s scheme offers 2 × 2, although that game does reduce to one entry). It does **not** always: rows 0 4 1 / 4 0 1 / 1 1 1 have a saddle point and no dominance at all (script). O14 p448 says otherwise and is wrong.

### 2.5 Mixed strategies: why and what (DF5)

With no stable solution, a player who always makes the same choice can be exploited. A **mixed strategy** gives each strategy a probability, and choices are then made at random (C6 p12). The **optimal** mixed strategy makes the smallest expected pay-off, over everything the opponent might do, as large as possible. That largest value is the value of the game.

For an unstable game the value lies from the maximum of the row minima to the minimum of the column maxima. In a 2 × 2 game it is strictly between them; in a larger game it can equal one of them (script). C-14(a)(ii) asks for the interval.

### 2.6 One player has two strategies (DF5)

This is the case the graphical method covers, either at once or after dominance.

1. Say what the variable is: "row player chooses A with probability p, B with probability 1 − p".
2. For **each** of the opponent's remaining strategies, write the expected pay-off in terms of p.
3. Two opposing strategies (2 × 2) **and no stable solution**: set the two expressions equal and solve. No graph is needed (C-1(b), C-18(c)). Say that there is no stable solution: C-18(c)(i) has a mark that needs the statement. In a stable game do not equate: it can give p outside 0 to 1, or the wrong value (section 2.3).
4. Three or more: draw each expression as a straight line for 0 ≤ p ≤ 1. For each p the opponent can force the lowest line, so follow the **lower boundary** and find its **highest point** (C6 p13; H6 pp95-97; O14 p454). Solve the two lines that meet there.
5. State the probabilities of **all** the strategies, including zero for the ones removed or unused, in context if the question has one. Then give the value if asked by putting p into one of the two lines that meet at the optimum.

Points that change the answer:

- **Pick the right crossing.** Lines also cross at points that are not on the lower boundary, or not at its highest point (C-2(a)(ii), C-8(b)). "Take the middle crossing" is not a general rule (script: rows −3, −2, −1 and 1, −1, −2 give crossings at 1/2, 3/5 and 2/3, and the optimum is 1/2).
- **Ends.** In a game with a stable solution the highest point can be at p = 0 or p = 1, which just means "always play that strategy" (C6 p13). In a game without one, where one player has only two strategies, that player's optimal p is strictly between 0 and 1 (J, script).
- **Three or more lines through the top point** is possible. Then the opponent has more than one optimal strategy (the O14 14.3B Q4 row in cases.md).

**When the player with two strategies is the column player** (an n × 2 game), the row player's probabilities cannot be written with one variable. Solve for the column player first: either use the column player's own matrix (the negated transpose) and maximise the lower boundary, or keep the row player's pay-offs, let the column probability be p, and find the **lowest point of the upper boundary** (shown on O14 p456 for a 2 × 2). For n × 2 games the books work from the column player's own side: H6 p98 swaps the players' roles; O14 pp459-460 negate and maximise. C-15(b)'s scheme is worded only in the column player's gains: the upper-boundary route gives the same value (J), but the scheme does not mention it.

### 2.7 The other player's optimal strategy (DF5)

Once one player's optimum and the value are known:

- only the opposing strategies whose lines pass through the optimum can have a non-zero probability;
- give those probabilities q, 1 − q (or q, r, 1 − q − r) and set the expected pay-off against each of the first player's **used** strategies equal to the value; a strategy the first player does not use need only not beat the value (J; used in C6 p16, L-2(c), L-7(b)(ii), L-19(c), L-22(c), L-23(d));
- or repeat the whole method with the negated matrix (C6 p15; H6 p97; O14 p456; L-3(d)).

Be clear whose value is quoted: the column player's is the negative of the row player's.

### 2.8 Games with an unknown in them

Exam forms: an unknown entry with a stable solution (C-3); an unknown that does not affect the answer within a given range (C-1; L-6, given x < 2, which asks to show there is no stable solution); a mixed strategy whose value is given, to find an unknown entry (L-10(b), L-21(b)); probabilities written as sin² θ and cos² θ (C-14).

### 2.9 Higher order games as linear programming problems (DF6, A level)

Linear programming is needed when neither player can be reduced to two strategies. A question can also set it when one player has only two left: in L-23 the row player has two after one row is removed (a 2 × 3). With three rows, let the row player use probabilities p1, p2, p3 and let v be the pay-off they are sure of. The current exam's form (C-2(b), C-5, C-10, C-12; C-10 writes just "maximise v"):

- maximise P = v;
- one inequality for **each column**: the column's entries times p1, p2, p3 is at least v;
- p1 + p2 + p3 ≤ 1;
- p1, p2, p3 ≥ 0.

L-23 asks for the same kind of inequality written v ≤ (expected pay-off), with two probabilities p1, p2. Using the transpose of the matrix is the error reported for C-2(b) (building the inequalities) and C-10(b) (rebuilding the matrix from them). The sum is written ≤ 1, not = 1, so that it takes a slack variable; the books say it holds with equality at the optimum (C6 pp17-18; H6 p102; O30 p923). That follows when the value of the shifted game is positive, since a smaller total could be scaled up to raise v (J). With entries that are only non-negative, a column of zeros can make the value 0, and all probabilities 0 is then optimal; so make every entry positive, or require the total to be 1. The workflow in §3 is not affected: such a game has a stable solution and is caught by the first test (J). The exam has asked why the conditions are there (C-10(a), 1 mark each): the credited answers are that the three probabilities cannot total more than 1, and that a probability cannot be negative. Marks were lost by not speaking of the three probabilities, or by arguing from dominance (R p24). The books also write v ≤ (expected pay-off), which is the same statement as (expected pay-off) ≥ v.

One book also shows a second form (O30 Example 2, pp924-925): write p3 as 1 − p1 − p2. There is then no sum row, the column rows have right-hand sides that are not zero, and p1 + p2 ≤ 1 is still needed (the book leaves it out). No current exam entry does this.

**Adding a constant.** Simplex needs v ≥ 0, so the books first add a constant to every entry: C6 p17 and O30 p922 make every entry non-negative; H6 p101 makes every entry strictly positive. The value of the new game is the old value plus the constant, and the optimal strategies do not change (script), so subtract the constant at the end. **Every matrix in the exam entries that use linear programming already has all entries positive, so no constant is added there** (C-2(b), C-5, C-10, C-12, L-23).

### 2.10 Solving with Simplex (DF6, A level)

- Rearranged rows: P − v = 0; v − (column expression) + slack = 0 for each column; p1 + p2 + p3 + slack = 1 (C-5(b), C-12(b)).
- At the first step only v is negative in the objective row, so v enters. In the form with every probability (the exam's), every column row then has ratio 0, a tie; the probability row has 0 under v and cannot be the pivot row. Any of the tied rows is a valid pivot (script). Each scheme for C-5 and C-12 prints the pivot on the first of them; L-23's scheme uses the second.
- The process ends when the objective row has no negative entry (O30 p926).
- **Reading a full final tableau:** a basic variable (its column is zero except in one row) is that row's value divided by the entry in its column; a non-basic variable is zero. The entry is 1 only if the pivot rows were scaled. L-23(c)(iii) keeps whole numbers: 5P = 18 and 5v = 18 give v = 18/5; 10p1 = 8 and 10p2 = 2 give p1 = 4/5, p2 = 1/5. L-23 is the only exam entry that prints a full final tableau.
- **The current questions print only part of the final tableau, so something has to be worked out:**
  - C-5(c) shows only the p1 and p2 columns. Find p3 from p1 + p2 + p3 = 1: 1 − 1/12 − 1/2 = 5/12. It is not zero; the report names zero as a common wrong answer (R p23).
  - C-12(c) shows the three probabilities and no v. Put them into a column of the matrix: 3 × 0.25 + 2 × 0.70 + 6 × 0.05 = 2.45. In general v is the smallest of the column expressions (a constraint that holds with equality); in C-12 all three give 2.45.
- If a constant was added, subtract it at the end (O30 p922, and margin notes on pp924, 928, 930). With H6's objective P = v − constant, P is already the value of the original game (H6 pp102-103).

## 3. Choosing a method (J)

| Situation | Method |
|---|---|
| Any matrix, first | Row minima and column maxima: play-safe strategies, and whether there is a stable solution |
| Stable solution | Both players play safe; the value is the common number. No probabilities needed |
| No stable solution | Remove dominated strategies, again and again |
| Then one player has two strategies | Expected pay-offs; equate (two lines) or graph (more) |
| Then the other player's mix | Value equations on the strategies that meet at the optimum |
| Neither player has two | Linear programming, then Simplex (A level) |

**Order of the first two rows (J).** The Oxford strategy boxes remove dominated strategies before testing stability (O14 pp450, 458; O30 p926). C6 and H6 (p94) test stability first. This page tests stability first, because a weakly dominated strategy can itself be play-safe or part of a saddle point, and is lost if removed first (O14 14.2B Q1b in cases.md).

A question may fix the route: "reduce the game first" (C-1(b)), a printed linear programme (C-5), a statement that no strategy can be removed by dominance (C-4), or a request for Simplex although one player has only two strategies left (L-23). C-12's question says only that there is no stable solution; its scheme notes that there is no dominance.

## 4. How it is examined

Two packs were read: the current pack (19 entries, 129 marks; no series, year or level printed) and the legacy pack (27 entries, 323 marks). Counts are of entries using a clause, from the record indexes (clause labels J).

| Clause | Current (of 19) | Legacy (of 27) |
|---|---:|---:|
| DF1 | 4 | 6 |
| DF2 | 10 | 13 |
| DF3 | 8 | 17 |
| DF4 | 9 | 18 |
| DF5 | 7 | 25 |
| DF6 | 4 | 1 |

- **Level.** By what the parts ask (J): current 15 entries (95 marks) need only AS work, 4 (34 marks: C-2, C-5, C-10, C-12) need DF6 in at least one part; legacy 26 (305 marks) AS, 1 (L-23, 18 marks) A level.
- **Stable or not** is shown from row minima and column maxima in eight current entries and 17 legacy entries (catalogues section 6).
- **Mixed strategy with three or more opposing lines** appears in five current entries (C-2, C-8, C-14, C-15, C-19; each scheme has a graph mark) and 17 legacy entries. Among the legacy schemes, L-25(c)(i) spells out a route with no graph: solve all three crossings and choose one (S p55; its report calls both routes successful). In the current pack the graph mark may be implied (C-2(a)(ii), C-8(b), C-19), and C-14(c)'s first method mark takes a graph or an equation in any two of the gains (its next mark is still worded as reading the point from the graph). C-15(b)'s scheme has neither note, and its report warns that method credit is at risk without a graph or sketch. The C-8(b) report says solving every pair often led to a wrong answer.
- **Linear programming** appears as: writing inequalities (C-2(b), L-23(b)), a full formulation (C-12(a)), tableau and iteration (C-5, C-12, L-23), reading a final tableau (C-5, C-12, L-23), and explaining conditions and rebuilding the matrix (C-10).
- **Explanations** carry marks of their own: why a strategy is never used, why there is or is not a stable solution, what "zero-sum" means (legacy L-4, L-11, L-12, L-17), an assumption behind a value (C-18(c)(iii)), how many games are needed (C-6(c)), what to do if the opponent stops playing optimally (C-9(c), C-12(d)), and the other player's matrix (L-3(d)(i), 2 marks).
- **Using the matrix away from the optimum** is also asked, 2 marks each: the best reply to a play-safe opponent (C-9(c)), the best outcome for one player when neither plays safe (C-11(b)), and the new best play when the opponent always does one thing (C-12(d)).
- **Contexts** are used to dress the matrix (for example marbles in C-6, a choice of car against road conditions in a computer game in L-16, squash shots in L-24); answers are then wanted in those words.

## 5. How students go wrong

From the examiners' reports (current reports exist for C-1 to C-10 and C-15 to C-17 only; every legacy entry has one). Fuller list: catalogues section 8.

| Error | Where reported |
|---|---|
| Stable-solution argument incomplete: numbers not named, or not said to be equal or unequal, or no conclusion | C-1, C-4, C-6, C-9, C-17; legacy many, e.g. L-1, L-3, L-22 |
| No argument for why only one value of the unknown gives a stable solution | C-3 |
| Row maxima and column minima taken instead of row minima and column maxima | C-17 |
| "Dominates" and "is dominated by" reversed, or no reason given | C-8, C-9, C-15 |
| Reason is only that the other strategies are better | L-2, L-4, L-5 |
| Poor or unscaled graph (marks lost, or the wrong pair of lines) | C-2, C-8; L-2, L-3, L-4, L-6, L-7, L-8, L-15, L-18 |
| Graphs drawn, then the wrong pair of lines or point chosen | L-12, L-14, L-17, L-24 |
| No graph or sketch to justify which two expected pay-offs are equated | C-15(b) |
| Dominated strategy not removed first, leading to mistakes | C-2(a) |
| Value of the game not stated | L-2, L-20 |
| Value for the column player given with the row player's sign, or as 0 | L-5(a)(iii) |
| Solving every pair of equations instead of reading the graph | C-8 |
| Probability not defined, or final strategy not stated | L-7, L-9, L-11 to L-14, L-17, L-18 |
| Inequalities or pay-off matrix written as the transpose | C-2(b), C-10(b) |
| Sign errors in slack rows; pivoting on the probability row | C-5 |
| A probability missing from the part tableau taken to be zero | C-5(c) |

## 6. AS against A level

AS stops at DF5: all the matrix work, stable solutions, dominance and mixed strategies, including graphs. A level adds DF6. C6 marks its linear programming section as second year (p17); H6 places it in section 5; Oxford puts it in a separate A level chapter (O30). Two O14 questions carry the book's "full A level" flag (14.2B Q3, 14.3B Q4) although their content lies within DF1 to DF5 (J). The other way round, the unflagged 14.3B Q3 (p461) asks for the inequalities of a 3 × 3 game, which is DF6 work.

## 7. Neighbouring topics (J)

- **Linear programming and Simplex** (DD): DF6 uses the tableau method from that topic; only the formulation is new.
- **Probability and expectation:** mixed strategies use expected values; long-run counts appear in context (C-8(b): the number of times a strategy is expected in 20 games).
- **Straight-line graphs:** the graphical method is lines on 0 ≤ p ≤ 1 and a boundary.
- **Trigonometric identities:** C-14 uses sin² θ + cos² θ = 1.
- **Not in the specification:** games that cannot be converted to zero-sum (C6 Ex6A Q4 and Q6; see also the warning on C6 p6), simulating a mixed strategy with random numbers, and the use of a Simplex computer package.
