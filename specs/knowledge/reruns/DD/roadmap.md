# DD Linear programming (including the Simplex algorithm): roadmap

Status: built and audited twice by agents; exam chains checked; the last check of the fixes found no blocker. Fixes from a later Codex audit were checked by a fresh agent, with no blocker left. Not independently approved. No tool, generator or lesson is designed here.

This is the readable account of the topic. The lookup layer is [catalogues.md](catalogues.md). Exam chains with parts, order and guide marks are in [chains.md](chains.md), and parts that recur across them in [styles.md](styles.md).

**Reading the citations.** `spec p29` = A level specification, printed page. `C4` = Cambridge chapter 4 (PDF page), `H3` = Hodder chapter 3 (printed page), `O14` = Oxford section 14.1 and `O30` = Oxford section 30.1 (printed pages). `C-n` = entry in [exam-record-current.md](exam-record-current.md) (current-specification pack), `L-n` = [exam-record-legacy1a.md](exam-record-legacy1a.md) and [exam-record-legacy1b.md](exam-record-legacy1b.md), `M-n` = [exam-record-legacy2.md](exam-record-legacy2.md) (L and M are legacy packs). `Q p`, `S p`, `R p` = question, scheme and report page of the pack. Textbook rows are in [cases.md](cases.md) and [cases-oxford.md](cases-oxford.md). (J) marks a judgement or working of our own; "script" means checked by computer on small cases.

## 1. What is AS and what is A level

| Clause | Specification wording | AS | A level |
|---|---|---|---|
| DD1 | Formulate constrained optimisation problems | yes | yes |
| DD2 | Solve constrained optimisation problems via graphical methods | yes | yes |
| DD3 | Use the Simplex algorithm for optimising (maximising and minimising) an objective function including the use of slack variables | **no** | yes |
| DD4 | Interpret a Simplex tableau | **no** | yes |

(spec p29; AS specification p22, which goes from DD2 straight to DE1.) Everything about slack variables, tableaux and Simplex is A level only. Neither page names surplus or artificial variables, two-stage or big-M methods, integer solutions or the objective line.

## 2. The ideas in the order students meet them

### 2.1 What a linear programme is

Choose non-negative quantities (the **decision variables**) to make a linear **objective function** as large or as small as possible, subject to linear inequalities (the **constraints**) (C4 KP4.1 p3; H3 p43; O14 p432). Writing it down is **formulating**.

### 2.2 Formulating (DD1)

Three parts: define the variables, with what they count and in what units; write "Maximise" or "Minimise" and the objective; list the constraints after "Subject to", including x, y ≥ 0 (C4 p3; O14 p432-434). Where whole objects are counted, the variables are also integers: the reports on C-4 and C-9 list the missing statement as a lost mark (R p22-23), while C-14's scheme condones its absence (R p23 adds that students should still be encouraged to state it).

Forms of wording met in the sources, each with the inequality it gives (own examples):

| Wording | Inequality | Seen |
|---|---|---|
| "at most 60 hours", "no more than" | 3x + 2y ≤ 60 | throughout |
| "at least 20" | x ≥ 20 | throughout |
| "at least twice as many of x as of y" | x ≥ 2y | C-4, L-28, L-21 (components), M-32; C4 WE4.4 |
| "at least as many x as y" | x ≥ y | C-9, C-17, L-20, M-1, M-27 |
| "at least half as many y as x" | 2y ≥ x | L-42 |
| "at least 50% more y than x" | 2y ≥ 3x | L-40 |
| "no more than three times as many x as y" | x ≤ 3y | L-28; C4 MP4 Q3 |
| "more of x than of y" | x > y (strict) | L-2, L-15, L-26, L-33, L-46(d), M-1; treatment differs: L-2's scheme condones ≥ on the method mark, L-26's wants x < y as printed but condones a solid boundary line. The report on L-48 (a drawn graph) says ratio inequalities were reversed (R p124) |
| "at least one leader to every five cadets" (x leaders, y cadets) | y ≤ 5x | O14 Ex14.1B Q6 (two kinds of adult counted together) |
| "x is at least a third of the total" | 3x ≥ x + y, so y ≤ 2x | O14 WE2 |
| one stock makes 30 of x or 50 of y, shared between them | x/30 + y/50 ≤ 1 | C4 WE4.3, MP4 Q9 |

**Percentages.** A percentage "of the total" is taken of the total of whatever the wording names. Write what each variable contributes to that total and to the part, then compare. The total is the plain sum of all the variables **only** when each variable counts that thing and the wording covers every variable. Own examples:

| Case | Wording | Inequality | Seen |
|---|---|---|---|
| every variable counts one item | "x is at least 40% of all the items" | two kinds: x ≥ 0.4(x + y), so 3x ≥ 2y; three kinds: x ≥ 0.4(x + y + z), so 3x ≥ 2y + 2z | M-16, M-35 (two kinds); L-8, L-17, L-33, L-49, M-1 (three kinds) |
| only some of the variables are in the total | "z is no more than 60% of x and y together" | z ≤ 0.6(x + y), so 5z ≤ 3x + 3y | L-49; C4 WE4.6 |
| a percentage of one other variable | "y is at most 60% of x" | y ≤ 0.6x, so 5y ≤ 3x | M-1 (estates fewer than 60% of hatchbacks, strict) |
| variables count packs or products, so the total is weighted | x packs hold 1 red and 4 white, y packs hold 3 red and 2 white; "at least 40% of all the balls are red" | x + 3y ≥ 0.4(5x + 5y), so y ≥ x | L-2, L-15, L-24, L-60 |
| variables are amounts, each only partly the thing counted: plain total, weighted part | x litres are half juice, y litres a fifth juice; "the mixture is at least 30% juice" | 0.5x + 0.2y ≥ 0.3(x + y), so y ≤ 2x | O14 WE5, Ex14.1B Q2, Q4 |
| a percentage of a fixed quantity | "at least 20% of the 500 pounds goes on these two" (4 and 5 pounds each) | 4x + 5y ≥ 100 | C4 WE4.5; M-19 (10% and 50% of 1000 cases, with the third amount written as 1000 − x − y) |

Legacy reports list failure to simplify the inequalities to whole-number coefficients (L-2, L-10, L-15, M-1); the reports on L-33 and L-60 name the algebra of a 40% condition.

**Three variables reduced to two.** If the question gives an equation linking them (such as z = 2x) or fixes one of them, substitute it everywhere, in the objective as well as the constraints, and the problem can be drawn (C4 WE4.6; O14 WE4, p439; 11 exam entries, §4).

### 2.3 Drawing the region (DD2)

Draw each boundary line (replace the inequality by an equation), then decide which side is allowed. C4, H3 and O14 shade the **unwanted** side and leave the **feasible region** clear (C4 KP4.2 p3; H3 p44; O14 p434-435); C4 WE4.7 shades the region itself and says so (p9). O14 draws a dotted boundary for < or > and a solid one for ≤ or ≥ (p435). Exam reports name faint or unclear shading (L-1), an unlabelled region (M-6, M-8, M-9), lines not drawn (M-19, M-35), difficulty with lines such as y = x, y = 2x or 2x + y = 300 (L-8, L-20, L-21, L-23, L-28), and different or misread axis scales (L-8, L-12, L-37, L-44). Reports also warn against relying on axis intercepts, which the grid may not allow (L-35), and ask for practice with lines that do not cross the axes (L-31).

### 2.4 Finding the best point

Two methods. Give **what the question asks for**, which differs from question to question: the numbers only (C-3(b)(i), where profit is the next part; C-13(a)), the value of the objective only (C-16(a)(ii), L-32(a), L-55(a)), both, or just which vertex (C-7). The marks of each question are in the exam records.

- **Objective line.** Draw one line P = constant, then slide it parallel in the direction that increases P (or decreases C) until it is about to leave the region. The last point touched is optimal (C4 KP4.3 p9; H3 pp44, 46; O14 p436). For P = ax + by the gradient is −a/b.
- **Vertex testing.** Find every vertex, evaluate the objective at each and compare (C4 p10; O14 p437; H3 pp44-45). C4 advises solving the two boundary equations rather than reading the graph (p9). A question may direct otherwise ("use the graph": C-9(c)(ii), C-12(a)(ii)), and some schemes give the method mark for one vertex (C-1(b), C-9(c)(ii), C-12(a)(ii)) or two (C-3(b)(i)).

If the objective line is parallel to a boundary edge that is reached last, **every point of that edge is optimal** (C4 p9; O14 p436). H3 p44's wording ("at a vertex unless…") is inexact: the maximum is still attained at vertices (H3-D3).

Own example. Maximise P = 2x + 3y with x + 2y ≤ 14, x + y ≤ 9, x, y ≥ 0. Vertices (0, 0), (9, 0), (4, 5), (0, 7) give P = 0, 18, 23, 21. So x = 4, y = 5, P = 23.

### 2.5 When the answer must be whole numbers

If the best vertex is not a pair of integers, look at integer points near it, **checking each against every constraint** (H3 p45; O14 p441), or list the best y for each integer x (C4 p10-12). Rounding the vertex is not safe, and the best integer point can be far from the vertex when the objective line is nearly parallel to an edge (C4 p11). H3 says the neighbouring-points check does not guarantee optimality.

**Nearby points give only a candidate.** Before calling it optimal, rule out better ones. For a maximum with two variables, let V be the candidate's value: at every integer x where the region (not restricted to whole y) can give more than V, take the best integer y that every constraint allows. If none beats V, V is the maximum (for a minimum, look below V; where every optimum is asked for, include values equal to V) (J; script). M-5(d) shows the need: the scheme's points are (5, 55) at £232.50 and (6, 54) at £231, and it credits them (S p13), but (7, 54) is feasible and pays £233.50.

Ten exam entries need a search for an integer point beyond the continuous optimum (catalogues.md §6). Some questions have several optimal points and ask for all of them, for two, or for how many (L-21, L-37, L-42, L-50, M-4); others accept any one (L-26, L-44). Where integers are not required, do not round: L-1's report says students assumed them (R p113). A plan with halves may still be usable over a longer period: H3 Ex3.3 Q5(iii) (p56) asks how to carry one out (J: 1.5 and 9 a week is 3 and 18 in two weeks).

### 2.6 Changing the problem

- **A second objective** on the same region, such as profit after income or a new price, or two or three objectives on one region, or a changed objective at the end of a Simplex question (L-19(c)) (18 entries).
- **An extra or changed constraint**: redraw that line, find the new vertices, test again (L-46, M-16 and others).
- **More or less of a resource or budget**: move that line, or run Simplex again with the new value, and say what changes, which may be nothing (M-7(b)(v), M-33(c); H3 Ex3.1 Q7(iii)-(iv), Ex3.3 Q8(iv)). A change can leave no feasible point at all (H3 Ex3.1 Q10(iii)).
- **A price or requirement worked backwards** from the graph: the selling price that gives a stated maximum profit (M-4(d)), the smallest new price that moves the best plan (M-10(c)(ii)), the price that makes two plans equal (M-18(c)(ii)), the plan when the minimum total has risen to a stated number (M-25(d); with whole boxes the answer is sure to be unique if the new vertex is a pair of whole numbers, but not for every requirement, so a new question must check that), how far a percentage in a constraint can rise before the income changes (M-35(d)), a multi-buy offer (M-14(d)), the largest whole-number price at which most cases still go by rail (M-19(c)(iii)).
- **How much must a price rise, or a cost fall, before an unmade product is worth making?** (A level.) At the final tableau that product's variable is non-basic. Its objective-row entry (divided by the entry in the P column if the row has been multiplied up) is how far its objective coefficient can rise (equivalently its cost fall) with this tableau still optimal, so a change of no more than that cannot increase P. Whether a bigger change does is settled by the ratio test in that product's column. **If the smallest ratio is positive** (or no entry is positive), the product can actually be brought in: a bigger change makes it worth making, and exactly that amount gives a tie. **If the smallest ratio is 0**, the entry need not be the threshold: carry out that pivot and continue Simplex with the new coefficient; the product is worth making only if P goes up (J; script). For example, L-41's scheme ends with 7/6 under the slack t, but all three constraints are tight at x = y = 20/3: a new product that uses only one unit of the second resource adds nothing until it earns more than 4/3 per unit, not 7/6 (J; script). Only textbook questions ask this (H3 Ex3.2 Q5(iii) p54, Ex3.3 Q7(iii) p56; in both the smallest ratio is positive, so the entry is the answer there); no exam entry reads it from a tableau.
- **A coefficient of the objective as a parameter**: the optimum stays at a vertex while the objective there is at least as good as at **every neighbouring vertex** (at least as large for a maximum, as small for a minimum). Write the two inequalities and solve them for the coefficient. Where an edge from the vertex runs off without end, the objective must also not improve along it (script). At a limit the objective line is parallel to an edge at the vertex, and that whole edge is optimal: either a segment to a neighbouring vertex, which then ties, or a ray with no second vertex. In the region of H3 WE3.4 (p46), which has the ray y = 3, x ≥ 4, minimising ax + y stays at (4, 3) for 0 ≤ a ≤ 3/4, and at a = 0 every point of the ray is optimal (J; script). C-10: the maximum of ax + y stays at (5, 11) for −5/4 ≤ a ≤ 1/4, so the value asked for is 19/4 ≤ P ≤ 49/4.
- **Comparing gradients is only a short cut.** "The objective gradient lies between the two edge gradients" is true for a top vertex when maximising, or a bottom vertex when minimising, with a positive y coefficient, one neighbouring vertex to its left and one to its right (C-10). At a left-most or right-most vertex, or beside a vertical edge, it can give a wrong range (script): C4 WE4.7b (x + ky stays at (8/3, 8/3) for 0 < k ≤ 1/2; k > 0 is given by the question), C4 Ex4B Q6's region (ax + 3y stays best at (5, 0) for a ≥ 3), C4 MP4 Q7 (kx + y is optimal at (4, 1.6) for k ≥ 1) and M-19(c)(iii) (the cost is least at (50, 850) only for a rail price R ≤ 33⅓, so R = 33).
- **An unknown coefficient in a constraint, and redundant or critical constraints**: for which values a constraint stops mattering, the vertices in terms of k, which constraints are redundant and which is critical (C4 Ex4A Q7, Q8; H3 Ex3.1 Q8). An exam part asks which inequality does not affect the region (L-40(c)).
- **Working backwards** from a drawn region to the inequalities (L-32, L-48, L-54, L-55), from a drawn line to the constraint it shows (C-12(a)(i)), or from a new region to the constraint that changed (C-9(c)(i)).

### 2.7 Slack variables (A level from here on)

A **slack variable** is the non-negative amount that turns a ≤ constraint into an equation: x + 2y + s = 14, s ≥ 0 (C4 KP4.4 p15; H3 p48; O30 p906). It is the unused amount: s = 0 means that constraint is used up at that point; s > 0 means that much is spare (H3 p48; O30 p915 for a slack above 0). If a constraint was divided down before the slack was added, the slack is in the divided units (O30 p915).

### 2.8 The initial tableau

Write the objective as P − (its terms) = 0 and put that row first. Then one row per constraint.

| P | x | y | s | t | value |
|---|---|---|---|---|---|
| 1 | −2 | −3 | 0 | 0 | 0 |
| 0 | 1 | 2 | 1 | 0 | 14 |
| 0 | 1 | 1 | 0 | 1 | 9 |

C4, H3 and O30 all set it out this way (O14 has no Simplex), so the objective-row entries are the coefficients with their signs changed: **negative** where a variable adds to P, positive where it takes away, 0 where it is absent (C4 p15; H3 pp48-49, 51; O30 pp907-908). An objective with a constant term starts with that constant in the value column, not 0 (C4 p15; Ex4C Q9, MP4 Q8). Sources also print the objective row last with the P column near the right (for example L-41, L-43, L-45, L-47, L-53, L-56, L-58, M-3); the signs are the same. Schemes sometimes keep whole numbers by multiplying rows, so the P column holds 2, 3 and so on (L-41, L-45, M-3); then every value is read after dividing by the entry in that variable's column.

**The reverse: from a printed initial tableau back to the problem.** Each constraint row, read without its slack column, is one inequality (≤ the value). The objective row gives P = its value minus (its entries × the variables): the signs change back, and a value other than 0 is a constant in P (C4 MP4 Q8(a) p27: a row 0, 2, −3 with value 23 is P = 23 − 2y + 3z). Exam entries that open this way: L-13(a), L-22(a), L-25(a), L-30(a), L-36(a), L-39(a), L-56(a) and M-26(a) ask for the inequalities (M-26 for the objective too; L-56 prints only the constraint rows); M-17(a) asks for the objective. The report on L-30 names a wrong sign and slacks left in (R p121). In the books: C4 MP4 Q8(a); H3 Ex3.2 Q5(i), Ex3.3 Q7(i); O30 Ex30.1A Q2, Q4 and Ex30.1B Q5.

**Working back one iteration** (A level, textbook only: C4 MP4 Q12, pp28-29). The new tableau has an unknown k and the question asks for the pivot just used: it is the reciprocal of the entry that the pivot row now has under the variable that has just **left** the basis. After the first iteration that is the row's own slack (here 1/6, so the pivot was 6); after a later iteration it need not be (J; script, pivot rows divided by the pivot). The optimum is then found in terms of k, and a stated maximum fixes k.

**Related asks about slacks.** Name the variables s, t, u (L-16(a), M-11(a)) and write one equation (L-16(a)); write the constraints as equations (M-30(a), M-34(a), M-36(a), M-37(a)); state the slack values, a common ending (L-3(c)(ii), L-5(c)(ii), L-13(c)(ii), L-25(c)(ii), L-27(d), L-30(c)(ii), L-39(b)(iii), L-43(b), M-11(e), M-26(c), M-28(c)(i) partway through, M-34(c), M-36(d), M-38(c), M-39(c), C-15(b), where the slack is non-basic and so 0); say which original inequality, or how many, still has slack (L-7(b)(ii), L-11(b)(ii), L-27(d), M-11(e), M-17(e), M-23(c)); say how many inequalities the problem has, from the number of slacks (M-11(b), M-23(c)); explain what the slacks mean (M-34(c), M-36, M-39(c)).

The standard algorithm needs: maximise; every constraint other than non-negativity in the form ≤ a non-negative number; all variables non-negative (C4 p15; H3 p51; O30 p915). That makes the origin feasible, and it is where Simplex starts.

### 2.9 One iteration

1. **Pivot column:** any column with a negative objective entry. The books' usual choice is the most negative (C4 p16; H3 p49; O30 p910), and each says another negative column could be taken (C4 p16; H3 p49; O30 p908). Some questions name the column; follow the question.
2. **Ratio test:** divide each value by the entry in the pivot column, **for positive entries only**. The smallest ratio picks the **pivot row**. A ratio of 0 counts.
3. Divide the pivot row by the **pivot**.
4. Add multiples of the new pivot row to every other row, **including the objective row**, so the rest of the column is 0.

Iteration on the example: y is most negative; ratios 14/2 = 7 and 9/1 = 9, so the pivot is the 2.

| P | x | y | s | t | value |
|---|---|---|---|---|---|
| 1 | −1/2 | 0 | 3/2 | 0 | 21 |
| 0 | 1/2 | 1 | 1/2 | 0 | 7 |
| 0 | 1/2 | 0 | −1/2 | 1 | 2 |

Then x: ratios 14 and 4, pivot the 1/2 in the last row.

| P | x | y | s | t | value |
|---|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 1 | 23 |
| 0 | 0 | 1 | 1 | −1 | 5 |
| 0 | 1 | 0 | −1 | 2 | 4 |

A negative number appearing in the value column of a constraint row means a wrong pivot row or an arithmetic slip (C4 p17; script).

**Ties.** Two equal ratios: either row (C4 p16; O30 p910 "at random"). Two equally negative columns: C4 takes the earlier one; H3 says either may be used (p49, on its WE3.5, which is such a tie); O30 states no tie rule. Either column is a valid pivot.

**Choosing a column that is not the most negative** also works (C4 p16, WE4.16b). The number of iterations can differ, and there are problems where the most negative choice takes more (script). Two entries examine this: M-21(b)(iii) asks how to use fewer iterations and M-30(c)(iii) how many would have been needed. Exam treatment differs by question: see §4.

### 2.10 When to stop, and reading the answer

- **Optimal** when the objective row has **no negative entry** (C4 KP4.8 p18; O30 p908). Say "non-negative" or "no negative values" and name the objective row (C-8(c)(i) asks for no more, Cm p7). Legacy reports also wanted the maximum declared (L-3, L-5, L-9 and others). "All positive" is wrong because zeros are allowed (reports C-8, L-7, L-9): keep "non-negative" as the model wording, though the schemes of L-45, L-56 and L-58 print "all positive" or "all +ve" as accepted.
- A **basic variable** has a column of 0s with a single 1 (C4 KP4.6 p17; H3 p53); it takes the value in the row holding the 1 (after dividing by that entry where a scheme has kept whole numbers). Every other variable is **non-basic** and equals 0. There is **one basic variable for each constraint row**: if two unit columns have their 1 in the same row, only one of those variables is basic and the other is 0; never give both the row's value. In C4 Ex4C Q7 a decision variable and a slack share a row in the initial tableau (take the slack: the point is the origin). In Ex4C Q9 they still share it at the end, and any split of the value between the two is optimal (a line of optima). Never read a variable's value from the objective row (C4 p18, the Common error note after KP4.7).
- State **every** variable asked for, including the zeros, and the slacks if asked.

Each tableau with no negative value in a constraint row corresponds to a vertex of the region (H3 p49; O30 pp906-907); before a preliminary pivot the point is outside it (O30 p917). In the example the three tableaux are the points (0, 0), (0, 7) and (4, 5). M-21, M-26(b) and M-38 examine this link.

### 2.11 Cases the basic routine does not cover

- **Unbounded.** A negative objective entry whose column has no positive entry: P can be increased for ever. C4 and O30 give no tableau test, and H3's stopping rule is wrong here (H3-D2; its WE3.7 prints an optimum for an unbounded problem, H3-D1). Examined in L-19; O30 Ex30.1B Q12c is a textbook case, and Q12b one with no feasible point.
- **Several optima.** At an optimal tableau, a non-basic variable with objective entry 0 whose ratio test gives a positive minimum can be brought in: a different optimal solution with the same P (script). A zero entry whose column has no positive entry also means more than one optimum, without limit (J; C-15 at k = 2 has an x column of zeros). If every non-basic entry is positive, the optimum is unique (script). No book gives this test. L-13, L-18, M-13 and M-15 have second optima that their schemes do not mention (added to the records). Books ask about it directly: C4 Ex4C Q8c (p23) interprets two Simplex routes against the graph, and H3 Ex3.3 Q5(iv) (p56) asks how Simplex can lead to different solutions.
- **Degenerate pivot.** A minimum ratio of 0 changes the tableau but not the values or P. In such a case a negative objective entry can remain although the values are already optimal (an allowed route in L-41, J). The game tableaux (C-5, C-11, L-51) start with three zero ratios.
- **Minimising.** On a graph, slide the objective line the other way or take the smallest vertex value: 16 legacy entries ask for a minimum this way, some for both the minimum and the maximum of one objective (L-31, L-57, M-2, M-27); none in the current pack (catalogues.md §6). By Simplex (A level), maximise Q = −P and give P = −Q at the end (C4 KP4.9 p20; O30 p915); the only exam entry that minimises by Simplex is C-8. This still needs the origin to be feasible.
- **≥ constraints.** Multiply by −1. If the result is ≤ a non-negative number (the original right-hand side was zero or negative), carry on (C4 WE4.11; O30 p915). A constraint such as x + y ≥ 5 gives ≤ −5, the origin is not feasible, and the standard method does not apply: H3 p51 names two-stage and big-M without teaching them; O30 p917 shows a preliminary pivot that it says works only sometimes and calls the proper methods outside its syllabus. **No Simplex question in the 117 exam entries needs more than the standard method** (the v constraints of the game questions have 0 on the right after rearranging).
- **A lower bound on one variable** such as z ≥ 4 is not in standard form: substitute z' = z − 4, or eliminate the variable, before writing the tableau (C4 Ex4C Q10, (J) working; O30 Ex30.1B Q2, p918, tells the student to use X = x − 10, Y = y − 3, Z = z − 8). Translate the answer back, and keep the constant the objective gains.
- **An unknown coefficient k.** "Not yet optimal" means some objective entry is negative; "optimal" means all are non-negative; solve the inequalities together. In L-9, L-13, L-18 and L-22 k is carried through an iteration (L-9 then gives two values of k rather than asking for a range). C-15 has no iteration: a tableau stated to be optimal gives sign conditions on k (one quadratic, one linear), and a non-basic slack is then read as 0. A different task is to recover an unknown objective coefficient at the end, by putting the final values of the variables into P (L-7(c)(ii); the tableau itself is numerical).
- **Equations instead of a tableau.** M-30 and M-34 work in equations (M-34's question does not itself ask for them; its scheme prints them); M-38's scheme prints only equations, on both routes, M-37's puts equations first and a tableau second, and M-36's accepts non-tabular working. Written as P = constant + terms in the non-basic variables (M-30, M-34, M-37), a **positive** coefficient shows that P can still increase, the opposite look from the tableau row; M-38 writes P − (11/17)x + (2/17)s = 20, where a negative one does, as in the tableau.

### 2.12 Judging and changing the model

Several questions end by asking the student to step outside the calculation. Each of these parts has its own scheme; there is no general rule across them.

| Ask | Entries | What earned the mark there |
|---|---|---|
| Why the profit may not be accurate | C-3(b)(iii), 1 mark | it assumes every item made is sold (R p22: just under half gave a plausible reason) |
| A limitation of the model | C-9(b)(ii), 1 mark | one in context **with reference to area** (the size of the garden); R p23: most gave none that was suitable |
| An assumption made | C-12(b), 1 mark | a plausible one that shows a limitation of the model; the scheme names demand, capacity and resources as examples, for instance that every box is sold |
| A constraint still missing | C-16(b)(iv), 1 mark | x and y must be integers; 10% scored it (R p24) |
| Why the numbers may not be achievable | C-13(b), 1 mark | a plausible reason in context, for example fewer working hours than planned |
| Is the answer sensible? | M-13(e), M-15(e), inside a 3-mark part | a remark on what the plan means: none of one product is made, or buyers would want the matching item |
| Why a fractional vertex cannot be used | M-6(b)(iii), 1 mark | the numbers of items must be integers |
| Why the three-variable problem is not easily graphed | part of M-31(a), 1 mark | the question asks it; the scheme prints no answer |
| Why one limit cannot be modelled | M-31(b), 2 marks | people come in whole numbers, so the limit is not linear |
| Why the plan is unlikely to work | M-39(d), 1 mark | too many chairs for each table to sell |

Changing the model: say which constraint changed and what happened in the situation (C-9(c)(i)); drop two minimum conditions and argue from neither being active (C-13(c)); suggest a new constraint so that some of a missing product is made (C-18(b)(iii)). The books ask the same kind of thing (H3 Ex3.1 Q9, Ex3.3 Q8(v); C4 MP4 Q9(d)).

## 3. Choosing a method (J)

| Situation | Method |
|---|---|
| Two variables | Graph: objective line or vertex testing |
| Three variables with a linking equation or a fixed value | Reduce to two, then graph |
| Three or more variables, with no reduction available, or where the question names Simplex | Simplex (A level). AS entries reduce or fix a variable first (M-20 by algebra; M-22(e) graphically after trying z = 0) |
| Few vertices, or several optima in question | Evaluate the vertices |
| Whole-number answer needed | Find the continuous optimum, try nearby integer points for a candidate, then rule out better ones before declaring it optimal (§2.5) |
| Question about a changing objective coefficient | Compare the objective at the vertex with each neighbouring vertex and check any edge that runs off without end, or find when the objective line is parallel to an edge (§2.6) |
| Minimise, with origin feasible, by Simplex | Maximise the negative |
| Minimise with ≥ constraints | Graph (two variables) |
| Question names Simplex, a pivot column or a number of iterations | Do exactly that, even for two variables |

## 4. How it is examined

117 entries, 1444 marks: current-specification pack 18 entries (128 marks), legacy set L 60 (766), legacy set M 39 (550). No pack prints a series, year or paper level, so the level below is a judgement from what each part asks (J): 71 entries (891 marks) need only DD1 and DD2; 46 (553) also need slack variables, tableaux, Simplex or a game converted to a linear programme.

One main family per entry (J; counted by script; IDs in [catalogues.md](catalogues.md) §6):

| Family | Entries | Marks | of which current pack |
|---|---:|---:|---:|
| Formulate only | 10 | 69 | 3 |
| Work from a given region or objective line | 6 | 58 | 1 |
| Inequalities given: draw and optimise | 8 | 75 | 3 |
| Context in two variables: formulate or justify, draw, optimise, follow up | 35 | 508 | 4 |
| Three variables reduced to two, then graph | 11 | 180 | 0 |
| Range of the objective as a coefficient varies | 1 | 5 | 1 |
| Three variables reduced, no graph | 1 | 8 | 0 |
| Simplex: tableau or equations, iterate, interpret | 28 | 347 | 1 |
| Simplex: finish or continue a printed tableau | 4 | 46 | 0 |
| Read an optimal tableau | 1 | 1 | 1 |
| Simplex with an unknown k | 5 | 62 | 1 |
| Unbounded problem | 1 | 15 | 0 |
| Minimisation by Simplex | 1 | 8 | 1 |
| Simplex linked to the graph | 2 | 24 | 0 |
| Game solved by linear programming (overlaps DF) | 3 | 38 | 2 |

The current pack's Simplex questions are C-2, C-5, C-8, C-11, C-15 and C-18 (44 marks): read a tableau; a game tableau and one iteration; a minimisation; a game as a linear programme; an optimal tableau containing k; formulate and solve three variables. The legacy Simplex questions are longer on average.

**Parts around the main calculation.** A question may open by reading the inequalities back from a printed tableau (§2.8), ask about the slacks (§2.8), or end by asking for a limitation, an assumption or a change to the model (§2.12).

**Explaining a pivot** (L-3, L-7, L-11, L-19, L-27, L-29, L-36). Across these entries the schemes and reports look for: which column and why (most negative, or as the question directs), the ratios, which is smallest, and why a negative entry is excluded; what is required differs from entry to entry. L-19 asks why no pivot comes from the z column: dividing each value by its z entry gives a negative ratio both times (S p38). Saying only that the z entries are negative was not enough (R p118).

**Pivot column other than the most negative.** C-8's report says the other column also earned both marks (R p23). L-36's question names x for the first pivot and its scheme caps the marks if y is used first (S p70). M-37 names y and its scheme takes one mark off for starting with x (S p59). Where no column is named, M-36's and M-38's schemes each print a full route for either first column (S pp57-58, 61). No pack states a general rule.

**Answers without working.** Some schemes say what a bare answer earns for a particular part (L-10, L-17, L-21, M-14, M-35; C-1, C-3(b)(i), C-8(c)(ii) and C-9(c)(ii) allow a method mark to be implied by correct values; C-12(a)(ii) marks four of its six marks as ones that can be implied, and C-17 three; L-37 and L-50 print only a special case for one particular wrong answer). No scheme pack prints general marking guidance, so nothing more can be said.

## 5. How students go wrong

From the examiner reports in the records (each record entry quotes its own).

| Stage | Error | Examples |
|---|---|---|
| Variables | Defined vaguely, or as the wrong quantity (eggs for boxes, flour for cakes); letters A, B used | C-4, C-6, C-14, L-57 |
| Formulating | A constraint left out or formed wrongly (C-4, C-6); objective or "maximise" left out; integers not stated; percentages of the total; ratio inequality reversed; strict signs; equations instead of inequalities | C-9, C-14, L-12, M-39, L-49, L-48, L-39, L-22, L-25, L-30 |
| Drawing | Lines such as y = x, y = 2x; unequal scales; missing line (C-16: y = x not drawn); wrong region chosen; region not labelled; shading against an objective line | L-8, L-20, L-21, L-28, L-10, L-12, M-35, C-1, C-16, M-8, L-4 |
| Optimising | No objective line or wrong gradient; wrong vertex; income used for profit; not all quantities stated; no context or unit | L-31, L-35, C-16, L-17, L-20, L-4, M-16 |
| Integers | Fractional answer kept; assumed when not needed; point outside the region; integer points not looked for; points on an optimal edge miscounted | M-5, L-57, L-1, M-6, L-26, L-37, L-50 |
| Initial tableau | Slacks missing or no tableau shown; sign errors | L-29, L-41, L-43, L-47, C-5, L-3, L-5, L-9, L-18 |
| Pivot | Not justified or not stated; wrong column or row; negative entry chosen; pivoting on a row whose entry is 0; the ratio named as the pivot (L-22) | L-3, L-5, L-29, L-13, L-19, M-23, C-5 |
| Stopping and reading | "Positive" for "non-negative"; objective row not named; maximum not declared; zero variables or slacks left out; stopping with negatives left | C-8, L-16, L-9, L-30, M-28, M-3, L-58 |
| Arithmetic | Numerical and fraction slips in row operations | M-3, L-30, L-34, L-39, L-56, L-58, L-51 |
| Method | A graph drawn where Simplex was asked; the point matching a tableau not found; no systematic way to minimise x + y; equations used in place of a tableau | M-36, M-38, M-25, M-37 |
| Explaining | Chosen vertex not justified; slacks poorly explained; a given expression or constraint not justified (the commonest complaint on "show that" parts) | M-39, M-22, L-31, L-38, L-40, L-42, L-46 |
| Judging the model | No plausible reason or suitable limitation given | C-3, C-9 |
| Explaining in context | An expression or a changed constraint not explained (16x read as cloves per square metre) | C-9 |
| Finishing | Stopping at x, y or P without giving the original minimum Q; a second condition on k not combined with the first; a slack given the right-hand value | C-8, C-15 |

## 6. AS against A level

AS: formulating, inequalities in two variables, reducing three variables to two, the feasible region, objective line and vertices, integer solutions, parameter and reverse questions. A level adds slack variables, the Simplex algorithm, reading tableaux, minimisation by Simplex and games converted to linear programmes (DF6). Whether a particular graphical refinement (such as a parameter range) appears on an AS paper cannot be told from the packs, which do not print the level.

## 7. Neighbouring topics (J)

- **GCSE and A level Pure:** straight-line graphs, linear inequalities and regions, simultaneous equations.
- **DF game theory:** a game without a stable solution becomes a linear programme in the probabilities and the value v; Simplex solves it. Only the Simplex side is covered here; see [../DF/roadmap.md](../DF/roadmap.md).
- **DA graphs:** C-16 is mainly graph theory, with one graphical part.
- O14 also holds game theory sections that belong to DF (pages listed in [books-notes-oxford.md](books-notes-oxford.md)).
