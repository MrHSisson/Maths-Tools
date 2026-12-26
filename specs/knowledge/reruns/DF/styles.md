# DF Game theory: question styles

Status: agent-checked (two audit rounds, a chain check and a changed-lines check). The first round found one blocker, since fixed; no later check found one. A last changed-lines check of those fixes found no blocker; the one column label it raised is corrected. Not independently approved.

This is a loose layer on top of the chains, for finding related questions. It is a judgement, not a rule, and it changes nothing in the chains. The first table groups whole chains that look alike. The sections after it gather single parts that keep coming back, with each part's own marks in square brackets. Marks differ from question to question, so take them from the chain you are building from.

Current-specification parts set the style. Legacy parts are listed separately and only show other forms. AS and A level labels are judgements (J), explained in chains.md.

## Whole chains by style

| Style | Shared | Chains | Current questions | Level (J) |
|---|---|---|---|---|
| Circle one strategy | A 4 × 3 matrix, one mark | 1, 2 | C-16, C-7 | AS |
| Is there a stable solution? | Row minima and column maxima, then an argument | 3 to 7 | C-4, C-13, C-6, C-17, C-3 | AS |
| Use the play-safe strategies | Find or use one player's play-safe strategy against the other | 8, 9 | C-11, C-9 | AS |
| Mixed strategy from expected gains | Remove a dominated strategy, write expected gains, find the optimum | 10 to 13 | C-1, C-19, C-8, C-18 | AS |
| Mixed strategy with a twist | Trigonometric probabilities, or the other player's matrix | 14, 15 | C-14, C-15 | AS |
| Linear programming | Inequalities, tableau or matrix for a 3-strategy game | 16 to 19 | C-2, C-10, C-5, C-12 | A level only |

## Parts that come back

### State a play-safe strategy

**Shared:** The row player takes the greatest row minimum; the column player takes the least column maximum.

**Differences:** It may be one player or both, need a reason or not, involve a tie, or be joined to a stability proof.

| Where | Parts |
|---|---|
| Current, stated | C-16 [1], C-4(b) [1], C-6(b) [1], C-13(b)(ii) [1], C-17(b) [1] |
| Current, justified | C-18(a) [3], C-11(a) [4] |
| Legacy, on its own | L-3(a) [3], L-4(b) [2], L-5(a)(ii) [1], L-11(b) [2], L-15(a)(i) [2] |
| Legacy, joined to another ask | L-1(a) [4], L-7(a) [4], L-8(a) [4], L-10(a) [4], L-14(a)(ii) [2], L-16(b) [4] |

### Show or explain that there is a stable solution

**Shared:** The greatest row minimum equals the least column maximum, with a concluding statement.

**Differences:** C-17 asks why the value is 2. C-3 has an unknown entry and asks for the only value of x that works.

| Where | Parts |
|---|---|
| Current | C-13(a) [3], C-6(a) [3], C-17(a) [3], C-3(a) [6] |
| Legacy | L-1(a) [4], L-5(a)(i) [3], L-7(a) [4], L-8(a) [4], L-10(a) [4], L-14(a)(i) [3], L-21(a)(i) [3], L-26(b) [3] |

### Show that there is no stable solution

**Shared:** The two values are shown to differ, with a concluding statement.

| Where | Parts |
|---|---|
| Current | C-4(a) [3], C-9(b) [3], C-1(a) [3], C-14(a)(i) [3] |
| Legacy | L-3(b) [1], L-6(a)(ii) [3], L-12(b) [3], L-15(a)(ii) [2], L-16(b) [4], L-17(b) [3], L-18(a) [3], L-22(a) [3], L-25(a) [2] |

### Saddle points by name

**Shared:** List the cells that give the stable solution. No current question in our collection uses the term as an ask.

| Where | Parts |
|---|---|
| Legacy | L-1(b) [1], L-21(a)(ii) [1], L-26(c) [2] |

### Say which strategy to remove, and why

**Shared:** One strategy is beaten by another in every entry, or is at least matched and somewhere beaten.

**Differences:** It may be a row or a column. For a column, the column player wants the smaller entries. The removal may be a part of its own or a mark inside a longer part.

| Where | Parts |
|---|---|
| Current, its own part | C-2(a)(i) [1], C-5(a) [1], C-7 [1], C-8(a) [1], C-9(a) [1], C-18(b) [1] |
| Current, other matrix | C-15(a)(ii) [2] |
| Current, inside a longer part | C-1(b) [6], C-18(c)(i) [5], C-19 [6] |
| Legacy, rows | L-2(a) [1], L-4(c)(i) [2], L-6(b) [1], L-11(c) [1], L-12(c) [1], L-15(b) [1], L-17(c) [1], L-18(b) [1], L-19(a) [1], L-22(b) [2], L-23(a) [1], L-24(a) [2], L-25(b) [1] |
| Legacy, columns | L-3(c) [1], L-5(b)(i) [1] |
| Legacy, both | L-16(a) [2], L-20(a) [2], L-27(a) [3] |

### Write expected gains

**Shared:** One probability p, one expected gain for each strategy the opponent still has.

| Where | Parts |
|---|---|
| Current | C-14(b)(i) [2], C-14(b)(ii) [1], C-14(b)(iii) [1] |
| Legacy | L-5(b)(ii) [2], L-10(b)(i) [2], L-15(c)(i) [3], L-16(c)(i) [3] |

### Find an optimal mixed strategy

**Shared:** Expected gains, the best point, then the strategy in words.

**Differences:** With two opposing strategies the two gains are equated. With three, a graph or another check picks the pair. The last step may instead be a number of plays, a value or an angle.

| Where | Parts |
|---|---|
| Current, ends with the strategy | C-1(b) [6], C-2(a)(ii) [6], C-18(c)(i) [5], C-19 [6] |
| Current, ends with something else | C-8(b) [6], C-14(c) [4], C-15(b) [6] |
| Legacy, three lines in one part | L-2(b) [7], L-3(d)(ii) [7], L-4(c)(ii) [7], L-6(c)(i) [7], L-7(b)(i) [7], L-8(b)(i) [7], L-9(a)(i) [7], L-11(d) [7], L-12(d)(i) [7], L-13(a)(i) [7], L-14(b)(i) [7], L-17(d)(i) [7], L-18(c) [7], L-19(b)(i) [7], L-24(b) [8], L-25(c)(i) [7] |
| Legacy, split into steps | L-5(b)(iii) [2], L-15(c)(ii) [2], L-15(c)(iii) [3], L-16(c)(ii) [2] |
| Legacy, both players | L-20(b) [9], L-27(b) [9] |

### State or show the value

**Shared:** A value read from the stable cell, or p put into one expected gain.

**Differences:** It may be for the column player, which changes the sign. For a given value to be shown, L-9(a)(ii) wants to see the calculation and L-13(a)(ii) wants p and both expressions correct.

| Where | Parts |
|---|---|
| Current | C-3(b) [1], C-12(c)(ii) [1], C-13(b)(i) [1], C-18(c)(ii) [1] |
| Current, an interval for the value | C-14(a)(ii) [1] |
| Legacy, state or find | L-3(d)(iii) [1], L-5(a)(iii) [1], L-5(b)(iv) [1], L-6(c)(ii) [1], L-8(b)(ii) [1], L-12(d)(ii) [1], L-14(b)(ii) [1], L-15(c)(iv) [1], L-16(c)(iii) [1], L-17(d)(ii) [1], L-24(c) [1], L-25(c)(ii) [1] |
| Legacy, show a given value | L-9(a)(ii) [1], L-13(a)(ii) [1], L-19(b)(ii) [1] |
| Legacy, joined to another ask | L-2(b) [7], L-7(b)(i) [7], L-14(a)(ii) [2], L-20(b) [9], L-23(c)(iii) [3], L-27(b) [9] |

### The other player's strategy from the value

**Shared:** Three probabilities and the known value. One of the three turns out to be 0. No current question in our collection asks this.

| Where | Parts |
|---|---|
| Legacy | L-2(c) [4], L-7(b)(ii) [4], L-9(b) [5], L-13(b)(ii) [4], L-19(c) [4], L-22(c) [5], L-23(d) [6] |

### See the game from the other player's side

**Shared:** Signs change, and rows become columns.

| Where | Parts |
|---|---|
| Current | C-15(a)(i) [2] |
| Legacy | L-3(d)(i) [2], L-5(a)(iii) [1], L-26(a) [1] |

### Unknown entries

**Shared:** A letter stands for one or two entries.

| Where | Parts |
|---|---|
| Current | C-1(a) [3], C-3(a) [6] |
| Legacy | L-6(a)(i) [1], L-6(a)(ii) [3], L-10(b)(ii) [4], L-21(b) [8] |

### What if the opponent does not play their best

**Shared:** Say what a player should do, or can gain, when the other player does not use an optimal strategy.

| Where | Parts |
|---|---|
| Current | C-9(c) [2], C-11(b) [2], C-12(d) [2], C-18(c)(iii) [1] |

### Explain "zero-sum"

**Shared:** The two players' gains add to 0. No current question in our collection asks this.

| Where | Parts |
|---|---|
| Legacy | L-4(a) [2], L-11(a) [1], L-12(a) [1], L-17(a) [1] |

### Linear programming pieces (A level only)

**Shared:** Maximise the value v for the row player, with probabilities that are not negative and add to at most 1.

| Where | Parts |
|---|---|
| Write the inequalities or the problem | C-2(b) [2], C-12(a) [4], L-23(b) [3] |
| Explain the conditions, rebuild the matrix | C-10(a)(i) [1], C-10(a)(ii) [1], C-10(b) [3] |
| Initial tableau | C-5(b)(i) [2], C-12(b)(i) [3] |
| One iteration | C-5(b)(ii) [2], C-12(b)(ii) [3], L-23(c)(i) [4] |
| Say why not optimal | L-23(c)(ii) [1] |
| Read the final tableau | C-5(c) [1], C-12(c)(i) [1], L-23(c)(iii) [3] |
