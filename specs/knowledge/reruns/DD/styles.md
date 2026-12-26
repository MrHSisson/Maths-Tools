# DD Linear programming: question styles

Status: written by one agent from the exam chains; checked once by agents and the fixes then rechecked, with no blocker found. Not independently approved.

A loose layer over [chains.md](chains.md): parts that come back across chains. These are not rules. The number in square brackets is a guide mark from that question, not exam board backed. A "Legacy" list is a set of examples, not every case.

## Whole chains by style

| Style | Shared | Chains | Current questions | Level (J) |
|---|---|---|---|---|
| Formulate only | A story turned into variables, constraints and an objective | 1, 2 | C-4, C-6, C-14 | AS |
| Formulate, then judge and use the model | Area expression, limitation, changed constraint on a drawn graph | 3 | C-9 | AS |
| Solve on a graph | Lines, region, best vertex | 4, 5, 6, 7, 8 | C-1, C-3, C-12, C-13, C-17 | AS |
| Graph joined to graph theory | A region for two vertex degrees | 9 | C-16 | AS |
| Facts about the best vertex | Picture given; choose the vertex or bound the objective | 10, 11 | C-7, C-10 | AS |
| Read a printed tableau | No iteration to do | 12, 13 | C-2, C-15 | A level only |
| Simplex from a stated problem | Tableau, iterate, optimality, answer | 14, 15 | C-8, C-18 | A level only |
| A game solved by Simplex | Mainly DF | 16, 17 | C-5, C-11 | A level only |

## Parts that come back

### Formulate from words

**Shared:** variables stand for quantities (usually numbers of items; probabilities and a game value in C-11); each limit becomes an inequality; a whole formulation says "maximise" or "minimise" with the objective.

**Differences:** C-4, C-6 and C-14 are whole questions; C-18(a) asks for the inequalities only; C-11(a) is a game.

| Where | Parts |
|---|---|
| Current | C-4 [4], C-6 [4], C-14 [4], C-9(b)(i) [3], C-18(a) [3], C-11(a) [4]; also inside C-12(a), C-13(a) and C-17 |
| Legacy | L-12(a) [4], L-26(a) [5], L-35(a) [5], L-57(a) [5], M-2(a) [5], M-1(a) [7] |

### Draw the lines and the feasible region

**Shared:** plot each boundary and identify the region.

**Differences:** blank grid with axes (C-1), grid with no axes (C-13, C-17), one line already drawn (C-3, C-12), most lines already drawn (C-16).

| Where | Parts |
|---|---|
| Current | C-1(a) [4], C-3(a)(i) [1] and (a)(ii) [1], C-16(a)(i) [2]; also inside C-12(a)(ii), C-13(a) and C-17 |
| Legacy | L-1(a) [5], L-6(a) [6], L-14(a) [6], L-23(a) [5], L-28(c) [6], M-6(b)(i) [5] |

### Find the best point on the graph

**Shared:** compare vertices or slide an objective line, then answer in context where there is one.

**Differences:** C-1 has a fraction answer; C-3 wants whole numbers; C-9 and C-16 give a value that is not a profit.

| Where | Parts |
|---|---|
| Current | C-1(b) [3], C-3(b)(i) [2], C-9(c)(ii) [3], C-16(a)(ii) [2], C-7 [1]; also inside C-12(a)(ii), C-13(a) and C-17 |
| Legacy | L-1(b)(i) [2], L-28(d) [3], L-44(b)(iii) [2], M-12(c) [4], M-14(c) [4] |

### Comment on the model

**Shared:** one sensible sentence in context.

**Differences:** why the answer may not be accurate (C-3), a limitation (C-9), an assumption (C-12), why the numbers may not be reached (C-13).

| Where | Parts |
|---|---|
| Current | C-3(b)(iii) [1], C-9(b)(ii) [1], C-12(b) [1], C-13(b) [1] |
| Legacy | M-6(b)(iii) [1], M-13(e) [3, shared with the answer], M-15(e) [3, shared with the answer], M-39(d) [1] |

### Change the problem

**Shared:** work with a changed problem.

**Differences:** which constraint changed (C-9), a limit removed (C-13), a new limit suggested (C-18), an opponent's habit (C-11). Legacy more often changes the profits.

| Where | Parts |
|---|---|
| Current | C-9(c)(i) [2], C-13(c) [2], C-18(b)(iii) [1], C-11(d) [2] |
| Legacy | L-4(c) [3], L-35(d) [2], M-12(d) [4], M-24(d) [4], M-33(c) [1], M-7(b)(v) [4] |

### Set up the initial tableau

**Shared:** the objective row holds the negated coefficients; one slack column for each constraint.

**Differences:** C-8 first changes a minimisation; C-11 builds it from the student's own formulation.

| Where | Parts |
|---|---|
| Current | C-8(b)(i) [2], C-5(b)(i) [2], C-11 (a)(i) on the page, (b)(i) in the scheme [3]; also inside C-18(b)(i) |
| Legacy | L-3(a) [2], L-5(a) [2], L-29(a) [3], M-3(a) [2], M-13(b) [2] |

### One iteration

**Shared:** choose a pivot, divide its row, clear its column.

**Differences:** C-5 and C-11 start from rows with value 0.

| Where | Parts |
|---|---|
| Current | C-8(b)(ii) [2], C-5(b)(ii) [2], C-11 (a)(ii) on the page, (b)(ii) in the scheme [3]; two iterations inside C-18(b)(i) |
| Legacy | L-3(b)(ii) [3], L-5(b) [3], L-25(b)(i) [4], M-17(b)(i) [5], M-23(a) [5] |

### Say whether a tableau is optimal

**Shared:** look at the objective row.

**Differences:** C-15 runs it backwards: the tableau is optimal, so find the range of k.

| Where | Parts |
|---|---|
| Current | C-8(c)(i) [1], C-18(b)(ii) [1], C-15(a) [3] |
| Legacy | L-7(b)(i) [1], L-25(b)(ii) [1], L-45(a)(i) [1], M-17(b)(ii) [1], L-13(b)(ii) [2] |

### Read the answer from a tableau

**Shared:** basic variables take the value column, divided by the entry in their own column where it is not 1; the others are zero.

**Differences:** C-8 changes the answer back to a minimum; C-5 finds a probability from the others; C-15 asks for a slack.

| Where | Parts |
|---|---|
| Current | C-2 [1], C-8(c)(ii) [2], C-15(b) [1], C-5(c) [1], C-11(c)(i) [1] and (c)(ii) [1]; also inside C-18(b)(i) |
| Legacy | L-7(c)(i) [2], L-27(c) [2], L-45(a)(ii) [2], M-17(d) [2], M-21(b)(i) [2] |

### Explain or justify part of the model

**Shared:** give the reason that links the situation to an expression, a line or an inequality.

**Differences:** an area expression (C-9), a drawn line (C-12), limits that come from properties of a graph (C-16, a DA part). Legacy mostly says "show that".

| Where | Parts |
|---|---|
| Current | C-9(a) [1], C-12(a)(i) [3], C-16(b)(i) to (iii) [1, 1, 2] |
| Legacy | L-28(a) [1], L-31(a) [4], L-37(a) [1], L-46(a) [3], M-6(a) [3], M-9(a) [3] |

## Styles seen in legacy questions but in no current question

- Find the inequalities from a drawn region: L-32, L-48, L-54, L-55.
- Two objectives on one region: L-1, L-6, L-14, L-23.
- Three quantities cut to two by an extra fact, then a graph: L-4, L-8, L-10, L-17, L-20, L-21, L-44, M-1, M-7, M-19, M-22.
- List or count all the best whole-number answers: L-21(b)(iv), L-37(e)(ii), L-50(c)(ii), M-4(c).
- An unknown constant inside a Simplex iteration: L-9, L-13, L-18, L-22.
- A problem with no finite maximum: L-19.
- Say which point or vertex a tableau stands for: M-21(b)(ii), M-26(b), M-38(b).
