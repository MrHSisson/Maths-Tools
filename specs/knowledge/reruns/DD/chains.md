# DD Linear programming: exam chains

Status: written by one agent from the question and mark scheme pages; checked once by agents and the fixes then rechecked, with no blocker found. A later Codex audit fix was checked by a fresh agent, with no blocker. Not independently approved.

A chain is a set of asks that a real exam question put in a set order. Use these to build new exam-style questions.

- **Marks are guide marks from exam-style questions. They are not exam board backed.**
- The parts, their order and their marks come from the 18 current-specification questions (C-1 to C-18, 128 marks). Legacy questions (L-1 to L-60 and M-1 to M-39, 99 questions, 1316 marks) only show other styles. They never change the current order, wording or marks.
- "What each mark is for" follows that question's own mark scheme, in my words. M is for method, A for accuracy, B for a stand-alone result, E for an explanation and R for reasoning. F means the scheme follows through an earlier wrong value. "May be implied" is the scheme's "PI". CAO means only the correct answer counts.
- Each chain has its own rules. Do not carry a rule from one chain to another.
- No series, year or level is printed on the papers, so "most recent" cannot be used to settle a difference.
- **AS or A level only is a judgement (J)**, from what each part asks against the specification: DD1 (formulate) and DD2 (graphical solution) are AS and A level; DD3 (Simplex) and DD4 (reading a tableau) are A level only. "AS" means every part can be done with DD1 and DD2, plus any other AS content the row names.
- One chain (2) rests on two questions with the same asks. Every other chain rests on one question. C-4 is kept apart from chain 2 because its limits and objective are different, and C-13 and C-17 are kept apart because their parts differ.
- Some parts belong mainly to another Decision topic: C-16(b) and (c) are graph theory (DA), and C-5 and C-11 are games solved by Simplex (DF).
- A row of a current chain builds on the chain's set-up and on the rows above it. Read them together to set the question.
- A tableau is written row by row in the order of its column headings, with the right-hand value after the upright bar. The headings are given in each row.
- Under "Legacy-only styles" each line gives the givens, the parts and their marks. It does not give the mark-by-mark awards; those are in the exam records.

## Contents

| Chain | Set-up | Level (J) | Current | Total marks |
|---|---|---|---|---:|
| 1. Formulate from a total limit and a ratio | Two cake types, profit | AS | C-4 | 4 |
| 2. Formulate to make as many items as possible | Two kinds, two supplies | AS | C-6, C-14 | 4 and 4 |
| 3. Area expression, formulate, limitation, changed constraint | Planting a garden | AS | C-9 | 10 |
| 4. Draw the region and maximise | Printed inequalities, blank grid | AS | C-1 | 7 |
| 5. Finish a drawn graph, find the integer optimum, say why it may be wrong | Bakery, printed problem | AS | C-3 | 6 |
| 6. Explain a drawn line, finish the graph, state an assumption | Bakery boxes | AS | C-12 | 10 |
| 7. Full graphical solution, then a reason and a dropped limit | Brake and clutch kits | AS | C-13 | 11 |
| 8. Full graphical solution in one part | Pine and oak tables | AS | C-17 | 8 |
| 9. Region and maximum, then vertex degrees of a graph | Constraints used on a graph | AS | C-16 | 14 |
| 10. Circle the optimal vertex | Printed graph with objective line | AS | C-7 | 1 |
| 11. Range of the objective when one vertex is optimal | Objective ax + y on a triangle | AS | C-10 | 5 |
| 12. Read the solution from a tableau | Printed tableau, tick one | A level only | C-2 | 1 |
| 13. Optimality with an unknown constant | Printed optimal tableau | A level only | C-15 | 4 |
| 14. Turn a minimisation into a maximisation, one iteration, read it | Two variables | A level only | C-8 | 8 |
| 15. Three variables: inequalities, solve, optimality, modify | Computer repairs | A level only | C-18 | 11 |
| 16. Game: dominance, tableau, one iteration, missing probability | 4 × 3 game | A level only | C-5 | 6 |
| 17. Game: formulate, tableau, iteration, read, exploit | 3 × 3 game | A level only | C-11 | 14 |

AS chains: 1 to 11 (12 questions, 84 marks). A level only chains: 12 to 17 (6 questions, 44 marks).

---

# AS and A level chains (J)

## 1. Formulate from a total limit and a ratio

**Level (J).** AS. **Set-up.** A short story with two quantities, one total limit and one "at least twice as many" limit, and a profit on each. Formulate only. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | A shop makes at most 200 cakes in total, blueberry and chocolate. There must be at least twice as many blueberry cakes as chocolate cakes. The profit is 20p on each blueberry cake and 15p on each chocolate cake. The shop wants the greatest profit. Formulate this as a linear programming problem | 4 | B1: two variables defined as **numbers of** cakes. M1: one of x + y ≤ 200, x ≥ 2y, or the objective 20x + 15y (strict signs accepted). A1: both inequalities. A1: says maximise, with the right objective and every constraint right | C-4 |

**This chain's own requirements**
- C-4: the typical solution also lists x ≥ 0, y ≥ 0 and whole numbers. About a quarter of candidates gained all 4; marks were lost on variables not fully defined, on the inequalities and on not stating whole numbers.

**Other current forms.** Chain 2 formulates with two supply limits.

**Legacy variations.** Legacy formulation questions with no graph or Simplex are listed under "Legacy-only styles" (L-2, L-15, L-24, L-33, L-49, L-60, M-20, M-31).

## 2. Formulate to make as many items as possible

**Level (J).** AS. **Set-up.** Two kinds of item, each using two supplies with limits. Make as many items as possible. Formulate, defining the variables. This chain rests on two questions with the same asks.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | A Town box holds 10 chicken eggs and 2 duck eggs. A Country box holds 4 chicken eggs and 8 duck eggs. There are 253 chicken eggs and 151 duck eggs. The farm packs as many boxes as possible. Formulate this, defining the variables | 4 | B1: both variables defined as **numbers of** boxes. M1: one correct non-trivial constraint (strict signs accepted). A1: both. A1: says maximise x + y, with every constraint right | C-6 |
| whole | An apple cake needs 3 eggs and 100 g of flour. A banana cake needs 2 eggs and 150 g of flour. There are 36 eggs and 1500 g of flour. As many cakes as possible are wanted. Formulate this, defining the variables | 4 | B1: variables defined as **numbers of** cakes. M1: one correct non-trivial constraint (strict signs accepted). A1: both (strict signs accepted). A1: says maximise x + y, with every constraint right (missing "whole numbers" accepted) | C-14 |

**This chain's own requirements**
- C-6: 10x + 4y ≤ 253 and 2x + 8y ≤ 151, with x, y ≥ 0 and whole numbers. Over half gained 3 or more; the report gives variables for eggs instead of boxes as the most common reason for lost marks.
- C-14: 3x + 2y ≤ 36 and 100x + 150y ≤ 1500. Common losses were no objective or no "maximise", and no non-negativity. A significant number scored zero by using variables for eggs and flour.

**Other current forms.** Chain 1 formulates with a total and a ratio; chain 3(b)(i) formulates from a table.

**Legacy variations.** M-33(a) is also a recipe problem that asks for as many items as possible.

## 3. Area expression, formulate, limitation, changed constraint

**Level (J).** AS. **Set-up.** A table of two plants: garlic cloves at 16 per m² and 15p each, leek seedlings at 36 per m² and 10p each. There is £15 to spend, at least 50 leek seedlings are needed, and there must be at least as many garlic cloves as leek seedlings. x is the number of cloves and y the number of seedlings. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Explain why the total area planted, in m², can be written as x/16 + y/36 | 1 | B1: says how each term relates to an area | C-9 |
| (b)(i) | The aim is the largest total area. Formulate a linear programming problem | 3 | M1: one correct non-trivial constraint (strict signs accepted). A1: three correct constraints (strict signs accepted). A1: complete, with every constraint right and "maximise" (x ≥ 0 may be included) | C-9 |
| (b)(ii) | State a limitation of this problem as a model of the situation | 1 | B1: a limitation in context that refers to area (the model ignores how big the garden is) | C-9 |
| (c)(i) | One constraint is changed. A graph of the new problem is shown (x from 0 to 140, y from 0 to 220), with the lines y = 50, y = x and the line from (0, 200) to (133⅓, 0), and the feasible region labelled between them. By finding which constraint changed, say how the situation may have changed | 2 | E1: the money constraint changed. B1: a financial change (more money or lower cost) or what it means (more plants can be bought) | C-9 |
| (c)(ii) | Using the graph, find the largest possible total area | 3 | M1: picks out a vertex (may be implied). A1: the right vertex, (100, 50). A1: area 7.6 m² (accept answers that round to it) from correct working; units may be left out | C-9 |

**This chain's own requirements**
- C-9: the constraints are 15x + 10y ≤ 1500 (pence), y ≥ 50 and y ≤ x, with whole numbers. The report says most students left out whole numbers and did not gain the last mark of (b)(i).
- C-9: the scheme's typical answer to (a) says each term is the area "for each" plant. That wording is wrong: x/16 is the area of all x cloves.

**Other current forms.** Chains 1 and 2 are formulation only. Chain 6 also starts from a drawn line.

**Legacy variations.** None as a whole question. M-7(b)(v) and M-33(c) also ask about the effect of a changed limit.

## 4. Draw the region and maximise

**Level (J).** AS. **Set-up.** A printed linear programming problem and a blank grid from 0 to 30 on each axis. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Maximise P = 3x + 2y subject to x + y ≤ 20, 3x + y ≥ 30 and 2y ≥ x. Draw the feasible region and label it R | 4 | B1: draws x + y = 20. B1: draws 3x + y = 30. B1: draws 2y = x. R1: the whole region right and identified | C-1 |
| (b) | Solve the problem, stating x, y and P | 3 | M1: coordinates of at least one vertex (may be implied by correct x and y). A1: (40/3, 20/3), or values that round to 13.3 and 6.7. A1: P = 160/3, or a value that rounds to 53.3 | C-1 |

**This chain's own requirements**
- C-1: x ≥ 0 and y ≥ 0 are not printed. The vertices are (5, 15), (40/3, 20/3) and (60/7, 30/7). The answer is not a pair of whole numbers and whole numbers are not asked for.
- C-1: the report says just under three quarters gained all of (a), some with the wrong region, and just under half gained all of (b).

**Other current forms.** Chain 9(a) completes a region and maximises on a graph already partly drawn.

**Legacy variations.** L-59: draw the region x + y ≥ 20, y ≤ 2x, x + y ≤ 60, x + 2y ≤ 80 with its objective line (7), then give the greatest value of F = 2x + 5y (2). L-59(b) asks only for the value of F, not x and y. L-1, L-6, L-14 and L-23 are close but use two objectives.

## 5. Finish a drawn graph, find the integer optimum, say why it may be wrong

**Level (J).** AS. **Set-up.** A bakery makes x malt loaves and y rye loaves a day. The stem says the model uses the profit, the time, the ingredients and a minimum of each loaf. Maximise P = 2x + 3y (in pounds) subject to x + 2y ≤ 150, 3x + 2y ≤ 210, x ≥ 20, y ≥ 40, with x and y whole numbers. A graph (x from 20 to 80, y from 40 to 80) shows the line 3x + 2y = 210. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | On the graph, draw the line x + 2y = 150 | 1 | B1: the line right | C-3 |
| (a)(ii) | On the graph, show the feasible region | 1 | B1F: their correct region | C-3 |
| (b)(i) | Find the number of each loaf that gives the greatest profit | 2 | M1: draws an objective line or finds at least two vertices of their region (may be implied). A1: 30 malt and 60 rye loaves | C-3 |
| (b)(ii) | Find the greatest profit | 1 | B1F: the profit from their numbers (£240); units may be left out | C-3 |
| (b)(iii) | Explain why this answer may not be accurate | 1 | B1: a reason, such as the model assumes every loaf is sold | C-3 |

**This chain's own requirements**
- C-3: the report says over three quarters did well in (b)(i), mostly with an objective line, over 90% gained (b)(ii) and just under half gained (b)(iii).

**Other current forms.** Chain 6(a)(ii) also completes a graph from a context.

**Legacy variations.** Legacy graphical questions on two variables are under "Legacy-only styles"; M-39(d) also ends with a comment on the answer.

## 6. Explain a drawn line, finish the graph, state an assumption

**Level (J).** AS. **Set-up.** A bakery has 900 rolls, 600 teacakes and 450 croissants a day. A Standard box holds 12 rolls, 6 teacakes and 3 croissants and makes £2.50 profit. A Luxury box holds 6 rolls, 6 teacakes and 9 croissants and makes £2.00. The bakery wants the greatest profit. A graph with unlabelled axes (x from 0 to 160, y from 0 to 180) shows the line from (0, 150) to (75, 0). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Explain how the drawn line relates to the situation, defining any variables | 3 | B1: two variables, at least one defined as a **number of** boxes. B1: the equation of the line, or the rolls inequality (any correct form). E1: the line is the boundary of the rolls limit | C-12 |
| (a)(ii) | Use the graph to find the greatest profit | 6 | M1: at least one non-trivial inequality for teacakes or croissants (may be implied; may appear in (a)(i)). A1: both lines right, with the same variables. A1F: their feasible region (may be implied). M1: draws an objective line or finds a vertex of their region (may be implied). A1: (60, 30) (may be implied). A1: £210 | C-12 |
| (b) | State an assumption made in solving the problem | 1 | B1: a sensible limitation, about demand, capacity or resources, for example that every box is sold | C-12 |

**This chain's own requirements**
- C-12: the teacake limit is 6x + 6y ≤ 600 and the croissant limit is 3x + 9y ≤ 450. The graph does not say which variable is on which axis: the drawn line is 12x + 6y = 900 with Standard boxes along the horizontal axis.

**Other current forms.** Chain 5(a) also adds lines to a printed graph.

**Legacy variations.** None as a whole question. Legacy graphical questions on a box or pack mix include M-14 and M-25.

## 7. Full graphical solution, then a reason and a dropped limit

**Level (J).** AS. **Set-up.** A brake kit takes 5 hours, costs £500 to make and gives £2000 profit. A clutch kit takes 3 hours, costs £200 and gives £1000 profit. Each month there are 2500 hours and £200 000, and at least 100 of each kit must be made to meet demand. A blank grid with no axes or scales is given. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Use a graphical method to find how many of each kit to make each month for the greatest profit; show the method clearly | 8 | B1: two variables, at least one defined as a **number of** kits. M1: an inequality for time or for cost (equations accepted). A1: both right. M1: both minimum inequalities, each at least 100 (may be implied by the graph). A1: plots x = 100 and y = 100. B1: plots 5x + 3y = 2500 and 5x + 2y = 2000. B1: their feasible region labelled or shaded. R1: states the objective or draws an objective line, and gives the answer in context (only the correct answer; "each month" may be left out) | C-13 |
| (b) | Give a reason why the company may not be able to make these numbers | 1 | E1: a sensible reason in context | C-13 |
| (c) | In one month the need to make at least 100 of each is removed. Explain whether or not this affects the answer to (a) | 2 | M1: neither minimum limit is active at the answer. A1: so there is no effect on the maximum profit | C-13 |

**This chain's own requirements**
- C-13: with x brake kits and y clutch kits the answer is 200 brake and 500 clutch kits.

**Other current forms.** Chain 8 is a full graphical solution asked in one part.

**Legacy variations.** Legacy two-variable graphical questions are under "Legacy-only styles"; M-39 also ends with a practical comment.

## 8. Full graphical solution in one part

**Level (J).** AS. **Set-up.** A pine table takes 6 hours and £30 of materials and gives £40 profit. An oak table takes 10 hours and £70 of materials and gives £75 profit. Each month there are 360 hours and £2100. All tables go to a wholesaler who needs at least 10 oak tables a month and at least as many pine as oak. A blank grid with no axes or scales is given. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Use a graphical method to find how many of each table to make each month for the greatest total profit; show how the answer is found | 8 | B1: two variables, at least one defined as a **number of** tables. B1: the cost inequality (may be implied). B1: the time inequality (may be implied). B1: the three wholesaler inequalities y ≤ x, y ≥ 10 and x ≥ 0 (may be implied). B1: plots both 6x + 10y = 360 and 30x + 70y = 2100. B1: their lines y = x and y = 10 drawn accurately. B1: their region labelled. A1: the optimal vertex and the answer in context, correct answer only | C-17 |

**This chain's own requirements**
- C-17: with x pine and y oak tables the answer is 35 pine and 15 oak, a profit of £2525. The objective line has gradient −8/15.

**Other current forms.** Chain 7(a) is the other full graphical solution; its marks split the work differently (see "To settle").

**Legacy variations.** Legacy two-variable graphical questions are under "Legacy-only styles".

## 9. Region and maximum, then vertex degrees of a graph

**Level (J).** AS. **Set-up.** The constraints 1 ≤ x ≤ 6, 1 ≤ y ≤ 6, y ≥ x and x + y ≤ 11. A grid from 0 to 20 with x = 1, x = 6, y = 1, y = 6 and x + y = 11 already drawn. Parts (b) and (c) use x and y as vertex degrees of a graph, which is DA work. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Complete the graph to show the feasible region | 2 | M1: draws y = x. A1: the region | C-16 |
| (a)(ii) | Find the greatest value of 5x + 4y | 2 | M1: works out the value at (5, 6) or (5.5, 5.5). A1: 49.5 | C-16 |
| (b)(i) | A simple connected graph G has seven vertices of degrees 1, 2, 3, v, w, x and y. Explain why x ≥ 1 and y ≥ 1 | 1 | B1: G is connected, so no vertex has degree 0; the answer must use the word "connected" | C-16 |
| (b)(ii) | Explain why x ≤ 6 and y ≤ 6 | 1 | B1: G is simple, so a vertex joins each of the other six at most once; the answer must use the word "simple" | C-16 |
| (b)(iii) | Explain why x + y ≤ 11 | 2 | E1: x and y cannot both be 6. R1: a complete argument: if both were 6, no vertex could have degree 1, so one of them is at most 5 | C-16 |
| (b)(iv) | State another constraint that applies to x and y here | 1 | B1: they are whole numbers | C-16 |
| (c)(i) | G also has eight edges, and the inequalities of (a)(i) apply. Given v + w = 4, find all possible values of x and y | 3 | M1: uses degree sum = 2 × 8 to find x + y. M1: finds two pairs. A1: all of (1, 5), (2, 4) and (3, 3), and no others (writing them as coordinates is accepted) | C-16 |
| (c)(ii) | G is also semi-Eulerian. On seven printed dots, draw G | 2 | M1: a connected graph with exactly 8 edges, or lists the degrees 1, 2, 2, 2, 2, 3, 4. A1: a correct graph (several are possible) | C-16 |

**This chain's own requirements**
- C-16: the degrees must total 16, so v + w + x + y = 10 and x + y = 6.
- C-16: the reports say only 6% gained both marks in (b)(iii), 10% gained (b)(iv) and about a third gained anything in (c)(i).

**Other current forms.** The same question is used in DA chain 27.

**Legacy variations.** None.

## 10. Circle the optimal vertex

**Level (J).** AS. **Set-up.** A graph of a maximising problem with vertices A (0, 0), B (0, 175), C (75, 125) and D (150, 0), the feasible region labelled and the rest shaded, and an objective line from (0, 50) to (125, 0). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Circle the vertex that gives the optimal solution: A, B, C or D | 1 | B1: circles B | C-7 |

**This chain's own requirements**
- C-7: the boundary lines run from (0, 175) through C and from (0, 250) to (150, 0). The report says just over two thirds chose B, and the common wrong choice was C.

**Other current forms.** None.

**Legacy variations.** None as a one-mark question. M-6(b)(ii), M-8(b)(ii) and M-9(b)(ii) ask for the optimal vertex as one part of a longer solution.

## 11. Range of the objective when one vertex is optimal

**Level (J).** AS. **Set-up.** Maximise P = ax + y, where a is a constant, on a triangle with vertices (1, 6), (5, 11) and (13, 9). P is greatest at (5, 11). A graph of the three lines is printed, with the feasible region labelled. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Find the range of possible values of P | 5 | M1: the gradient of one boundary line, or P at two vertices. A1: the gradient of the objective line, or correct P at all vertices. M1: the correct size of at least one critical value of a or of P. A1: both critical values. A1: the correct range (strict signs accepted) | C-10 |

**This chain's own requirements**
- C-10: −5/4 ≤ a ≤ 1/4, so 4.75 ≤ P ≤ 12.25. The question asks for the range of P, not of a.

**Other current forms.** None.

**Legacy variations.** M-4(d), M-10(c)(ii), M-18(c)(ii) and M-19(c)(iii) also find an unknown price in the objective from facts about the optimum.

---

# A level only chains (J)

## 12. Read the solution from a tableau

**Level (J).** A level only. **Set-up.** A printed final tableau and four boxes to tick. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Columns P, x, y, r, s, value. Rows (1, 2/3, 0, 5/3, 0 ∣ 25), (0, 5/3, 0, −1/3, 1 ∣ 7), (0, 1/3, 1, 1/3, 0 ∣ 5). Tick the optimal solution: P = 1, x = 2/3, y = 0; or P = 1, x = 5/3, y = 1; or P = 25, x = 0, y = 5; or P = 25, x = 7, y = 5 | 1 | B1: ticks P = 25, x = 0, y = 5 | C-2 |

**This chain's own requirements**
- C-2: the report says over three quarters got it right.

**Other current forms.** Chain 14(c)(ii) reads a solution from a tableau and changes it back to a minimisation.

**Legacy variations.** Legacy tableau reading is a part of many longer questions, for example L-7, L-22 and M-23.

## 13. Optimality with an unknown constant

**Level (J).** A level only. **Set-up.** A tableau said to be optimal, with an unknown k in the objective row. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Columns P, x, y, z, r, s, value. Rows (1, k² + k − 6, 0, 0, k − 1, 1 ∣ 20), (0, 0, 0, 1, 1.5, 0 ∣ 6), (0, 0, 1, 0, 0, 0.5 ∣ 86). The tableau is optimal. Find the range of values of k | 3 | M1: at least one correct inequality from the objective row (strict signs accepted). A1: both critical values of the quadratic (equals signs allowed). A1: both conditions together give k ≥ 2 (a strict sign is not accepted) | C-15 |
| (b) | State the value of s at the optimum | 1 | B1: s = 0 | C-15 |

**This chain's own requirements**
- C-15: k² + k − 6 ≥ 0 and k − 1 ≥ 0 together give k ≥ 2. The report says many stopped without using k ≥ 1, and the common wrong answer to (b) was 20.

**Other current forms.** Chain 14(c)(i) and chain 15(b)(ii) ask how you know a tableau is optimal.

**Legacy variations.** L-13(b)(ii), L-18(b)(ii) and L-22(b)(ii) find the values of an unknown k for which a tableau is not yet optimal, and L-9(c)(i) explains why one is optimal when k = 1.

## 14. Turn a minimisation into a maximisation, one iteration, read it

**Level (J).** A level only. **Set-up.** Minimise Q = −4x − 3y subject to x + y ≤ 520, 2x − 3y ≤ 570, x ≥ 0 and y ≥ 0. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | A new objective P = 4x + 3y and slack variables r and s are brought in. State one more change needed before using the Simplex algorithm | 1 | B1: P must be maximised | C-8 |
| (b)(i) | Complete the initial tableau, columns P, x, y, r, s, value | 2 | M1: translates the problem with at least one correct row. A1: fully correct: (1, −4, −3, 0, 0 ∣ 0), (0, 1, 1, 1, 0 ∣ 520), (0, 2, −3, 0, 1 ∣ 570) | C-8 |
| (b)(ii) | Hence do one iteration | 2 | M1: at least one correct row other than the pivot row. A1: fully correct: (1, 0, −9, 0, 2 ∣ 1140), (0, 0, 5/2, 1, −1/2 ∣ 235), (0, 1, −3/2, 0, 1/2 ∣ 285) | C-8 |
| (c)(i) | The student reaches (1, 0, 0, 18/5, 1/5 ∣ 1986), (0, 0, 1, 2/5, −1/5 ∣ 94), (0, 1, 0, 3/5, 1/5 ∣ 426). Explain how the student can tell the optimum has been reached | 1 | B1: there are no negative values in the objective row | C-8 |
| (c)(ii) | Find the optimal solution of the **original** problem | 2 | M1: the correct optimal P, or x and y (may be implied by Q). A1: Q = −1986. The scheme does not ask for x and y (they are 426 and 94) | C-8 |

**This chain's own requirements**
- C-8: an iteration that pivots in the y column instead also earns both marks in (b)(ii).
- C-8: the report says very few gained (a). In (c)(i), saying the objective row is "positive" was not accepted (zeros are there too). Over 60% gained (c)(ii).

**Other current forms.** None.

**Legacy variations.** L-29, L-41 and L-47 also ask for the Simplex method from a stated problem; none changes a minimisation into a maximisation in the same way as this question. See "Legacy-only styles".

## 15. Three variables: inequalities, solve, optimality, modify

**Level (J).** A level only. **Set-up.** A company repairs and sells monitors (3 hours, £40 of parts, £80 profit), hard drives (2 hours, £20, £35) and keyboards (1 hour, £5, £15). There are 360 hours and £2500 a month, and everything goes to a local shop. x, y and z are the numbers of each. The company wants the greatest total profit. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Write down five inequalities for the situation | 3 | B1: one non-trivial inequality, such as 3x + 2y + z ≤ 360. B1: the second, 40x + 20y + 5z ≤ 2500. B1: all three of x, y, z ≥ 0 | C-18 |
| (b)(i) | Find how many of each item to repair and sell (no method is named) | 6 | M1: their inequalities put into a tableau with two slack variables. A1: a correct pivot from their tableau. M1: updates the two other constraint and objective rows. A1F: a correct pivot in the new tableau. M1: updates the two other rows. E1: reads their final tableau in context, provided its objective row has no negative values | C-18 |
| (b)(ii) | Explain how you know the answer is optimal | 1 | R1: no further iteration is needed because the objective row has no negative values | C-18 |
| (b)(iii) | The shop is not getting one of the types of item. Use your answer to (b)(i) to suggest a change to the problem | 1 | E1: a new inequality that forces some hard drives, for example y ≥ 10 | C-18 |

**This chain's own requirements**
- C-18: the optimum is 28 monitors, 0 hard drives and 276 keyboards.
- C-18: the reading mark needs a non-negative objective row.

**Other current forms.** Chain 17(b) builds a tableau from the student's own inequalities.

**Legacy variations.** M-13 and M-15 are three-variable Simplex questions from a story.

## 16. Game: dominance, tableau, one iteration, missing probability

**Level (J).** A level only. **Set-up.** A zero-sum game with pay-offs for the row player, rows J1 (2, 7, 6), J2 (5, 5, 1), J3 (4, 3, 8), J4 (1, 6, 4) and columns S1, S2, S3. Mainly game theory (DF). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Explain why the row player should never play J4 | 1 | B1: J4 is dominated by J1 | C-5 |
| (b)(i) | With p1, p2, p3 the probabilities of J1, J2, J3 and v the value, the problem is: maximise P = v subject to 2p1 + 5p2 + 4p3 ≥ v, 7p1 + 5p2 + 3p3 ≥ v, 6p1 + p2 + 8p3 ≥ v, p1 + p2 + p3 ≤ 1 and each p ≥ 0. Set up the initial tableau (headings P, v, p1, p2, p3, four blank headings and value; five rows) | 2 | M1: four slack headings and at least two correct rows. A1: every row right | C-5 |
| (b)(ii) | Hence do one iteration | 2 | M1: at least one correct row other than the pivot row. A1: every row right | C-5 |
| (c) | Part of the final tableau gives p1 = 1/12 and p2 = 1/2. Find the probability that J3 is played | 1 | B1: 5/12 | C-5 |

**This chain's own requirements**
- C-5: the scheme names the slacks r, s, t, u and pivots in the first constraint row. All three constraint rows with v tie at ratio 0, so other pivots are also valid, though the scheme does not print them.
- C-5: the report says over half did (b)(i), with sign errors in the slacks; less than half did (b)(ii), often pivoting on the probability-sum row; the common wrong answer to (c) was 0.

**Other current forms.** Chain 17 formulates the game first. The same question is in DF chain 18.

**Legacy variations.** L-51 is a game solved by Simplex (mainly DF).

## 17. Game: formulate, tableau, iteration, read, exploit

**Level (J).** A level only. **Set-up.** A zero-sum game with pay-offs for the row player, rows A1 (3, 1, 4), A2 (2, 3, 2), A3 (6, 2, 1) and columns R1, R2, R3, with no stable solution. p1, p2, p3 and v are defined. Mainly game theory (DF). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Formulate the game as a linear programming problem | 4 | M1: at least one correct expression. A1: all three inequalities with v. B1: the probability-sum condition. A1: complete, with "maximise", "subject to" and non-negativity | C-11 |
| (a)(i) on the page, (b)(i) in the scheme | Using the answer to (a), complete the initial tableau (headings P, v, p1, p2, p3, four blank headings and value) | 3 | M1: four slack headings. A1: two correct rows. A1: every row right | C-11 |
| (a)(ii) on the page, (b)(ii) in the scheme | Do one iteration | 3 | M1: at least one correct row other than the pivot row. A1: at least three correct rows. A1: all correct | C-11 |
| (c)(i) | Part of the final tableau gives p1 = 0.25, p2 = 0.70, p3 = 0.05. State the optimal mixed strategy | 1 | B1: the strategy with those probabilities | C-11 |
| (c)(ii) | Find the value of the game for the row player | 1 | B1: 2.45 | C-11 |
| (d) | The column player always plays R2 and the row player notices. Explain how the answer to (c)(i) changes, and give the greatest expected pay-off | 2 | E1: play A2 every time. E1: pay-off 3 | C-11 |

**This chain's own requirements**
- C-11: the scheme's typical formulation prints p ≥ 1; it should be p ≥ 0.
- C-11: all three constraint rows with v tie at ratio 0, so any of the three may be the pivot row; the scheme prints only the first-row pivot.

**Other current forms.** Chain 16 is the version with the formulation printed. The same question is in DF chain 19.

**Legacy variations.** L-51 is a game solved by Simplex (mainly DF).

---

## To settle

Places where current questions, or their schemes, differ. No series or year is printed, so each needs a choice.

| No. | Chains | Where they differ | Suggested choice |
|---|---|---|---|
| 1 | 1, 2, 3 | The C-4 and C-9 reports list leaving out whole numbers as a lost mark; C-14's scheme accepts that omission; the C-6 typical answer states them but its scheme does not say whether they are needed | State whole numbers in every formulation |
| 2 | 1, 2, 6, 7, 8 | C-4, C-6 and C-14 need both variables defined as "number of"; C-12, C-13 and C-17 need only one | Define both as "number of" |
| 3 | 7, 8 | Two 8-mark full graphical solutions share the marks differently: C-13 has method marks for the time or cost inequality and the minimum limits; C-17 has a mark each for cost, time and the three wholesaler limits, with no method marks | Keep the split of the chain you build from |
| 4 | 2, 3, 4, 8, 15, 17 | Non-negativity: C-9's scheme only allows x ≥ 0 to be included (y ≥ 50 and y ≤ x already force it); the C-14 report lists missing non-negativity as a loss; C-17 puts x ≥ 0 inside a B1 that may be implied, though y ≥ 10 and y ≤ x force it; C-18(a) gives a separate B1 for all three non-negativity conditions; C-1 does not print it (its three constraints already force x ≥ 5 and y > 0) | In a printed problem, print x ≥ 0 and y ≥ 0. In a formulation, expect them unless the other constraints already force them |
| 5 | 14, 16, 17 | Simplex marks: a tableau and iteration are worth 2 and 2 in chains 14 and 16 and 3 and 3 in chain 17, where the tableau comes from the student's own formulation | Keep the split of the chain you build from |
| 6 | 13, 14, 15 | Why a tableau is optimal: C-8 wants "no negative values in the objective row" ("positive" refused); C-18 wants no further iteration needed, with the reason | Write "no negative values in the objective row, so no further iteration is needed" |
| 7 | 1, 2, 3, 11, 13 | Strict signs: C-4 and C-6 accept them for the first constraint mark only; C-9 and C-14 accept them for the first two constraint marks; C-10 accepts them in the final range of P; C-15 refuses them in the final range of k | Keep the rule of the chain you build from |
| 8 | 4, 5, 6, 7, 8, 9 | Region mark: C-1 and C-16 need the correct region; C-3, C-12, C-13 and C-17 credit the student's own region | Keep the rule of the chain you build from |

---

## Legacy-only styles

No legacy question below has the same whole set of asks and set-up as a current question (L-59 comes closest, and sits under chain 4). The number in square brackets is the mark for that part. Givens are in my words. Strict signs and whole-number conditions are as the question states them. Awards mark by mark are in the exam records.

### Draw a region, then use two objectives

- **L-1** (10). x + y ≤ 60, 2x + y ≤ 80, y ≥ 20, x ≥ 15, y ≥ x. Blank grid, 0 to 60 on each axis.
  - (a) [5] Draw the constraints and show the feasible region.
  - (b)(i) [2] Find the maximum of P = x + 4y, with x and y. (b)(ii) [3] The same for P = 4x + y.
- **L-6** (10). y ≥ 20, x + y ≥ 25, 5x + 2y ≤ 100, y ≤ 4x, y ≥ 2x. Grid x 0 to 20, y 0 to 60.
  - (a) [6] Draw and show the feasible region.
  - (b) [4] Find the minimum of P = x + 2y and of P = −x + y, with x and y each time.
- **L-14** (10). x ≥ 0, y ≥ 0, x + 4y ≤ 36, 4x + y ≤ 68, y ≤ 2x, y ≥ x/4. Grid x 0 to 20, y 0 to 10, printed sideways.
  - (a) [6] Draw and show the feasible region.
  - (b)(i) [2] Maximum of P = x + 5y, with coordinates. (b)(ii) [2] Maximum of P = 5x + y, with coordinates.
- **L-23** (9). x + y ≤ 30, 2x + y ≤ 40, y ≥ 5, x ≥ 4, y ≥ x/2. Blank grid.
  - (a) [5] Draw and show the feasible region.
  - (b)(i) [2] Maximum of F = 3x + y. (b)(ii) [2] Maximum of F = x + 3y.

### Read a drawn region

- **L-32** (12). A drawn region, unwanted sides hatched, bounded by the line x = 20, the line y = 10, the line through (0, 100) and (100, 0), the line of gradient 1 through (0, 40), and the line through (20, 120) and (80, 0). No equations are printed.
  - (a)(i) [2] Maximum of 2x + 3y. (a)(ii) [2] Maximum of 3x + 2y. (a)(iii) [2] Minimum of −2x + y.
  - (b) [6] Find the five inequalities that define the region.
- **L-48** (10). A drawn region bounded by x = 7, y = 7, the line through (0, 0) and the marked point (10, 20), the line through (0, 0) and (30, 10), the line from (0, 20) to (40, 0) and the line from (0, 15) to (20, 0).
  - (a) [7] Find the six inequalities.
  - (b) [3] Find the maximum of 2x + 5y and the point where it occurs.
- **L-54** (9). A hatched region bounded by a vertical line near x = 2, y = 2, x = 20, y = 20, the line from (0, 8) to (8, 0) and the line from (0, 24) to (24, 0). The left line is drawn at 2.5 on the page; the scheme takes x ≥ 2.
  - (a) [4] Find the six inequalities.
  - (b)(i) [2] Maximum of x + 3y. (b)(ii) [3] Minimum of −x + 2y.
- **L-55** (11). A hatched region bounded by both axes, the line from (0, 50) to (50, 0), the line from (0, 200) to (100, 0) and the line from (0, 120) through the marked point (50, 100).
  - (a)(i) [3] Maximum of 2x + 3y. (a)(ii) [2] Minimum of 4x + y.
  - (b) [6] Find the five inequalities.
- **M-16** (15). A factory makes x Xtreme and y Yltra tractors. Maximise P = 2x + 3y subject to x ≥ 0, y ≥ 0, x + 2y ≤ 30, 3x + 2y ≤ 42, x + y ≤ 16. A sketch shades the region, with Lines 1, 2, 3 and vertices O, A, B, C, D (the sketch is not to scale).
  - (a) [2] State the equations of Lines 1, 2 and 3.
  - (b) [3] Solve 3x + 2y = 42 and x + y = 16 and state the coordinates of C.
  - (c) [4] Given O (0, 0), A (0, 15), B (2, 14) and D (14, 0), solve the problem completely.
  - (d)(i) [2] At most 20% of the tractors made can be Yltras: show this is 4y ≤ x. (d)(ii) [4] How many of each should now be made to maximise P?

### Formulate, with no graph or Simplex

- **L-2** (8). Balloon packs: gold, silver and bronze (x, y, z each hour) hold balloon types A, B, C as gold 2, 3, 6; silver 3, 4, 2; bronze 5, 3, 2. At most 400 of each type an hour; at least 1000 balloons packed; more type A than type B; type C at most 40% of all balloons.
  - [8] Six inequalities besides x, y, z ≥ 0, simplified.
- **L-15** (8). Novelty boxes: red, blue and green (x, y, z a day) hold toys A, B, C as red 2, 3, 4; blue 3, 1, 3; green 4, 5, 2. At most 360 A, 300 B, 400 C; more A than B; A and B together at least as many as C; at least 40% of all toys type C.
  - [8] Six inequalities besides non-negativity, simplified.
- **L-24** (8). Hinges: basic, standard and luxury (x, y, z a day) use components A, B, C as basic 2, 3, 1; standard 4, 2, 3; luxury 3, 4, 5. At most 360 A, 270 B, 450 C; at least 720 components used in all; at least 40% of components used are type A.
  - [8] Five inequalities besides non-negativity, simplified.
- **L-33** (8). Plain, bland and ordinary widgets (x, y, z a day) need minutes on machines A, B, C: plain 5, 12, 24; bland 4, 8, 12; ordinary 3, 10, 18. A runs 3 hours a day, B 4 hours, C 9 hours. More plain than bland, more bland than ordinary, and at least 40% of output plain.
  - [8] Six inequalities besides non-negativity, with simplified whole-number coefficients.
- **L-49** (7). A family buys x bottles of ordinary red, y of vintage red and z of white a year: at least 10 of each and 100 in all; £2, £5 and £3 a bottle with at most £400; vintage red at least 40% of all bottles; white at most 60% of the two reds together.
  - [7] Seven inequalities, simplified where possible.
- **L-60** (6). Hanging baskets: standard, superior and luxury (x, y, z a day) use ivy, lobelia and primula as 1, 2, 3; 2, 3, 3; 3, 5, 4. At least 30 ivy, 50 lobelia and 40 primula a day, at most 200 plants in all, and at least 40% of plants lobelia.
  - [6] Five inequalities, simplified where possible.
- **M-20** (8). Sofas: Chesterfields, Darleys and Edales (c, d, e a week). At least 20 of each; a Chesterfield or Darley takes 20 man-hours and an Edale 30, with 2000 available; at most half the sofas are Edales.
  - (a) [3] Write all the conditions as inequalities in c, d, e.
  - (b) [2] Deduce that 2e ≤ 2(c + d) ≤ 200 − 3e.
  - (c) [3] Hence show that at most 40 Edales can be made; for 40 Edales, how many Chesterfields and Darleys?
- **M-31** (12). A hotel owner splits 500 m² between restaurant, bar and lounge. The restaurant earns about £0.75 per m² a night and the bar about £1; refurbishment costs £1250, £1000 and £800 per m², with £500 000 in all; the lounge earns nothing but should be at least 150 m².
  - (a) [6] Formulate a three-variable problem maximising profit per night (one equality for area, two inequalities). Then [1] explain why it cannot easily be solved graphically, and [3] use the equality to remove the lounge variable, giving a two-variable problem (not solved).
  - (b) [2] Staff needed are proportional to floor area in each room and staff are limited: explain how this constraint differs from the others, and why it cannot be put in the model.

### Two variables: formulate or justify, then solve graphically

- **L-12** (12). A DIY pack (x) holds 200 nails, 200 screws and 100 plugs and costs £2.50; a trade pack (y) holds 1000, 1500 and 2500 and costs £15. At least 5000 nails, 6000 screws and 4000 plugs are needed, at minimum cost.
  - (a) [4] Formulate. (b)(i) [6] Graph with feasible region and the direction of an objective line. (ii) [1] Numbers of packs. (iii) [1] Minimum cost.
- **L-26** (15). Locks, x standard and y large: at most 100 and 80; at least 60 in all; more large than standard; 2 and 8 screws each, at least 320 screws used; costs £1.50 and £3, minimised.
  - (a) [5] Formulate. (b) [6] Graph with feasible region and objective direction. (c) [4] x and y at minimum cost, and the cost.
- **L-28** (13). A pool x m wide and y m long: width at least 2 and length at least 5; length at least twice and at most three times the width; £1000 per metre of width and £500 per metre of length, with £9000.
  - (a) [1] Show one constraint gives 2x + y ≤ 18. (b) [3] Four further inequalities. (c) [6] Draw the region. (d) [3] Greatest width, with the length.
- **L-31** (16). x excellent and y luxury party packs: 5 and 10 balloons (1500 available); 32 and 8 sweets (4000 available); at least 50 of each and 140 in all; sold at 80p and £1.20. Grid 0 to 200.
  - (a) [4] Show x + 2y ≤ 300, 4x + y ≤ 500, x ≥ 50, y ≥ 50, x + y ≥ 140. (b)(i) [8] Graph with region and objective line. (ii) [2] Maximum income and packs. (iii) [2] Minimum income and packs.
- **L-35** (16). x palms, y conifers: 10 to 80 palms, 5 to 40 conifers, at most 100 trees; 20 and 60 litres of water a day with 3000 available; profit £2 and £1. Grid x 0 to 100, y 0 to 50, printed sideways.
  - (a) [5] Formulate. (b) [7] Graph with region and objective direction. (c) [2] Maximum profit. (d) [2] Profits become £1 and £4: new maximum and numbers.
- **L-37** (16). x large and y medium pizzas: at least 40 of each, at least 120 and at most 400 in all; 4 and 2 minutes each with four workers for five hours; profit £3 and £1. Grid x 0 to 450, y 0 to 650, sideways, unequal scales.
  - (a) [1] Show 2x + y ≤ 600. (b) [3] Formulate. (c) [5] Graph with region and objective line. (d) [2] Maximum daily profit. (e)(i) [3] Profit becomes £2 on each: new maximum. (ii) [2] How many different combinations give it. (The scheme awards 3 for (d) and 2 for (e)(i).)
- **L-38** (13). x executive and y luxury chocolate boxes an hour: at least 15 of each and 35 in all; 20 and 10 dark, 12 and 18 milky chocolates, 600 of each available; profit £1.50 and £1.
  - (a) [1] Show 2x + 3y ≤ 100. (b) [4] Formulate. (c) [6] Graph with region and objective line. (d) [2] Maximum hourly profit.
- **L-40** (14). x wooden and y plastic sunbeds: at least 30 wooden and 60 plastic, at most 200; £40 and £12 each with £3600; 2 and 3 m², at least 300 m² in all; at least 50% more plastic than wooden.
  - (a) [4] Give a reason for each of x ≥ 30, y ≥ 60, x + y ≤ 200, 2x + 3y ≥ 300, 10x + 3y ≤ 900, 2y ≥ 3x. (b) [6] Draw the region. (c) [1] Which inequality does not affect it. (d) [3] 4 points per wooden and 5 per plastic: maximum and numbers.
- **L-42** (15). x luxury and y standard cracker boxes an hour: at least 5 of each, at most 25 standard; 20 and 10 toys, 600 available; standard at least half of luxury; profit £3 and £1.
  - (a) [2] Show 2y ≥ x and 2x + y ≤ 60. (b) [2] Formulate. (c) [5] Graph with region and objective direction. (d) [2] Maximum hourly profit. (e) [4] Profit becomes £2 a box; boxes made for exactly 7 hours, only complete boxes sold: maximum profit and two combinations.
- **L-46** (16). x standard and y luxury bouquets: 3 and 6 roses, 6 and 3 carnations, 4 and 4 lilies, with 600, 600 and 480; profit £1.50 and £2.50.
  - (a) [3] Show x + 2y ≤ 200, 2x + y ≤ 200, x + y ≤ 120. (b) [7] Graph with region and objective direction. (c) [2] Maximum daily profit. (d) [4] One day more standard than luxury are made: maximum profit.
- **L-50** (16). x standard and y luxury gift boxes a day: at least 20 of each, at least 70 in all; machine A used at least 100 minutes, B at most 5 hours, C at most 8 hours; minutes per box 2, 3, 4 (standard) and 1, 2, 4 (luxury); most boxes wanted. Grid 0 to 170.
  - (a) [6] Formulate. (b) [6] Graph with region. (c)(i) [2] Maximum number of boxes. (ii) [2] How many different combinations give it.
- **L-52** (14). x attackers at £3m (2 points each) and y defenders at £1m (1 point): spend at most £12m and at least £6m; gain at least 5 points; at least one of each.
  - (a) [4] Write the inequalities. (b) [5] Draw the region. (c)(i) [2] Maximum points. (ii) [3] The numbers giving most points when exactly £11m is spent.
- **L-57** (17). x analogue and y digital televisions: component A 2 and 4 each with 50; component B 3 and 1 with 24; at least 2 of each, at most 20 in all; profit £20 and £25.
  - (a) [5] Formulate for minimum and maximum daily income. (b) [6] Graph with region and objective direction. (c) [6] Minimum and maximum daily income.
- **M-2** (15). x toy trains and y prams: 8 wheels and 2 stickers per train, 8 and 3 per pram; 7200 wheels and 2200 stickers; at least 300 of each and 800 in all; sold at £20 and £25.
  - (a) [5] Formulate (minimum and maximum income). (b) [6] Diagram with region and objective direction. (c) [4] Minimum and maximum total income.
- **M-4** (18). x houses and y bungalows: 12 to 16 dwellings, at least 4 of each; plots of 450 and 600 m² (land £50 per m², at most £450 000); floor areas 200 and 150 m² (building £100 per m², at most £300 000).
  - (a) [5] Show 12 ≤ x + y ≤ 16, x ≥ 4, y ≥ 4, 3x + 4y ≤ 60, 4x + 3y ≤ 60. (b) [5] Draw the region. (c) [2] £10 000 profit per dwelling: the least profit sure to be made, and all pairs giving it. (d) [6] Both sold at price £S and the maximised profit is £190 000: largest and smallest S.
- **M-5** (17). x cardigans and y jumpers a week: at least 5 and 20; 3 and 3.5 ounces of wool (210 available), 6 and 2 buttons (180); 30 and 40 minutes on a machine that must be used at least 20 hours.
  - (a) [4] Five inequalities. (b) [5] Draw the region. (c)(i) [2] Objective line for pay of £3 and £2.50. (ii) [2] x, y and the maximum pay. (d) [4] Pay becomes £2.50 and £4: new maximum.
- **M-6** (15). x standard and y luxury doors: both need 90 minutes on machine A (20 hours a week); 60 and 120 minutes on machine B (25 hours); profit £10 and £12.
  - (a) [3] Show x ≥ 0, y ≥ 0, 3x + 3y ≤ 40, x + 2y ≤ 25. (b)(i) [5] Draw the region. (ii) [3] Draw an objective line and indicate the vertex V that could give the maximum. (iii) [1] Why this maximum cannot be achieved. (iv) [3] x, y and the maximum profit.
- **M-8** (19). x pension and y life policies a week: at least 3 of each; 60 and 20 minutes each with 15 hours; annual premium £600 and £120, total at least £4800; commission £48 and £36.
  - (a)(i) [1] Show 3x + y ≤ 45. (ii) [3] Three further inequalities. (b)(i) [5] Draw the region. (ii) [2] Draw the line for £576 commission; hence the best vertex. (c)(i) [2] x and y. (ii) [1] Income over a 45-week year. (d) Commission becomes £90 and £18: (i) [2] one possible pair giving £1170; (ii) [3] maximum commission.
- **M-9** (14). x Alpha cars at £12 500 and y Beta cars at £7500: at least 10 cars, at most £187 500; yearly costs £1000 and £2000 with at most £29 000; £1200 profit per car.
  - (a) [3] Show x + y ≥ 10, 5x + 3y ≤ 75, x + 2y ≤ 29. (b)(i) [5] Draw the region. (ii) [3] Objective line and the best vertex. (iii) [3] x, y and the maximum.
- **M-10** (15). A jeweller works up to 7 days a week, makes one necklace each working day and on some days also a bracelet, at most 10 items; x necklaces, y bracelets.
  - (a) [3] Explain 0 ≤ x ≤ 7, 0 ≤ y ≤ 7, y ≤ x and write one more inequality. (b) [4] Draw the region on a grid. (c)(i) [4] Necklaces £20 and bracelets £10: how many of each for most income. (ii) [4] The bracelet price rises so that the most income needs only five working days: the least new price.
- **M-12** (15). x Romano and y Sardino pizza bases: flour 150 g and 300 g (7.5 kg), butter 50 g and 20 g (1 kg), one egg each (30 eggs).
  - (a) [3] Show x + 2y ≤ 50 and 5x + 2y ≤ 100, and give the egg inequality. (b) [4] Draw the region. (c) [4] Profit £1 and £1.50: how many of each. (d) [4] Profit £2 and £1.50: how many of each.
- **M-14** (16). x packs at £6 (1000 nails, 1500 screws, 500 hooks) and y packs at £1 (100 of each); 5000 nails, 6000 screws and 3000 hooks needed.
  - (a) [4] Show 10x + y ≥ 50 and give the screw and hook inequalities. (b) [5] Draw the region. (c) [4] Packs for minimum cost. (d) [3] With three identical packs for the price of two: packs for minimum cost.
- **M-18** (15). x Xtravim tablets (vitamins A, B, C: 3, 1, 1 mg) and y Yeasty tablets (1, 4, 1 mg) a day; at least 15, 20 and 11 mg.
  - (a) [3] Show 3x + y ≥ 15 and give the B and C inequalities. (b) [4] Draw the region. (c)(i) [4] Tablets cost 2p and 5p: how many of each for minimum cost. (ii) [4] Xtravim is cheaper by mail order; the minimum can now be reached with the same mixture or with Xtravim alone: find the mail-order price.
- **M-24** (16). x cottage loaves (500 g flour, 50 g butter) and y farmhouse loaves (300 g, 150 g); 4.5 kg flour, 1.5 kg butter; at most 12 loaves.
  - (a)(i) [3] Show 5x + 3y ≤ 45 and give the butter inequality. (ii) [1] Inequality for at most 12 loaves. (b) [4] Draw the region. (c) [4] 30p and 60p a loaf: how many of each. (d) [4] 90p and 60p: maximum profit.
- **M-25** (14). A model needs 6000 red, 9000 blue and 12 000 green bricks; x Xtra boxes (100, 200, 300) and y Ybuild boxes (200, 100, 100).
  - (a) [3] Three inequalities. (b) [4] Draw the region. (c) [4] Least total number of boxes. (d) [3] More red bricks are now needed and the least number of boxes is 55: how many of each.
- **M-27** (15). x X-ray fish and y Yellowtails: at least 2 X-ray; at least as many Yellowtails as X-ray; 6 to 10 fish.
  - (a) [3] Inequalities. (b) [6] Draw the region. (c) [4] At £2 and £4 each: minimum and maximum total cost. (d) [2] List all possible total costs.
- **M-29** (15). x jam recipes (0.5 kg strawberries, 1 kg sugar, 1 lemon, makes 2 jars) and y jelly recipes (6 kg, 7 kg, 2 lemons, makes 10 jars); 45 kg strawberries, 60 kg sugar, 40 lemons.
  - (a) [3] Explain x/2 + 6y ≤ 45 and give two similar inequalities. (b) [4] Draw the region. (c) [4] The same jars are used for both: the most jars that might be needed. (d) [4] Equal numbers of jars of jam and jelly: the most of each.
- **M-32** (19). A trader stocks pans and crockery sets: crockery at least twice pans; at most 28 sets; 1 kg and 2 kg each, at most 50 kg.
  - (a) [4] Introduce two variables and write each condition. (b) [5] Draw the region. (c) [5] £2 and £3 profit: numbers and maximum. (d) [5] Pan profit rises to £4: how the numbers to stock change.
- **M-33** (10). A chef has 1 kg flour, 2.4 litres of milk and 15 eggs. 8 pancakes use 100 g, 300 ml and 2 eggs; 6 small Yorkshire puddings use 100 g, 200 ml and 1 egg. As many items as possible are wanted.
  - (a) [3] Formulate. (b) [6] Solve graphically. (c) [1] Effect if only 14 eggs are available.
- **M-35** (16). x French and y German students: at least 50% study German; at most 150 students; 1 and 2 tutorial hours a week each, at most 250 hours.
  - (a) [3] Explain why the first condition is x ≤ y (the page misprints it) and write the other two. (b) [5] Draw the region. (c) [5] Fees £1000 and £1500: numbers and maximum income. (d) [3] The German share is to rise above 50%: how high it can go without lowering the maximum income.
- **M-39** (12). Chairs and tables a month: materials £20 and £100 (the pound sign is missing from the £20 on the page), with £10 000; craftsman time 4 and 15 hours, with 1950; sold at £80 and £350.
  - (a) [3] Formulate to maximise income. (b) [6] Solve graphically. (c) [2] Say what Simplex slack variables would stand for and give their values at the solution. (d) [1] A practical difficulty with the solution.

### Three quantities, cut to two, then a graph

- **L-4** (16). x gold, y silver and z bronze bouquets: roses 6, 4, 3; carnations 6, 6, 4; dahlias 6, 4, 4; at least 420 roses and 480 carnations, at most 720 dahlias.
  - (a) [3] Three inequalities. (b) y = z: (i) [2] show 6x + 7y ≥ 420, 3x + 5y ≥ 240, 3x + 4y ≤ 360; (ii) [6] with profits £4, £2.50, £2.50, graph with region and objective direction (grid 0 to 120); (iii) [2] maximum profit and numbers. (c) [3] y = z again; profits £2, £6, £6: maximum and numbers.
- **L-8** (14). x soft, y medium and z firm pillows: at least 100 soft and 200 medium, at least 400 in all; £4, £3, £4 with at most £1800; at least 40% medium.
  - (a) [3] Five inequalities. (b) Twice as many soft as firm: (i) [3] show 3x + 2y ≥ 800, 2x + y ≤ 600, y ≥ x; (ii) [5] draw the region; (iii) [2] greatest total number of pillows; (iv) [1] the number of each.
- **L-10** (13). x basic, y standard and z luxury hampers: tins 6, 9, 9; packets 9, 6, 9; bottles 6, 12, 18; 600 tins and 600 packets available; at least 480 bottles used.
  - (a) [4] Three inequalities, simplified. (b) y = z: (i) [2] show x + 3y ≤ 100, 3x + 5y ≤ 200, x + 5y ≥ 80; (ii) [4] draw the region; (iii) [2] greatest total number of hampers; (iv) [1] the number of each.
- **L-17** (17). x slow, y medium and z fast squash balls: at least 190, 50 and 50, at least 300 in all; £2.50, £2, £2 with at most £1000; at least 60% slow.
  - (a) [4] Six inequalities. (b) y = z: (i) [2] show x ≥ 190, y ≥ 50, x + 2y ≥ 300, 5x + 8y ≤ 2000, y ≤ x/3; (ii) [7] sold at £3, £2.25, £2.25: graph with region and objective direction (grid x 0 to 450, y 0 to 300, sideways); (iii) [4] maximum profit and numbers.
- **L-20** (18). x goats, y pigs and z sheep: at least 110 animals; at least as many pigs as goats; pigs and sheep together at most 150; £16, £8, £24 each with £3120; profit £70, £30, £50.
  - (a) [5] Formulate. (b) 30 sheep: (i) [2] show y ≥ x, 2x + y ≤ 300, x + y ≥ 80, y ≤ 120; (ii) [8] graph with region and objective direction; (iii) [3] maximum profit and numbers.
- **L-21** (21). x basic, y standard and z luxury widgets use components A, B, C as basic 6, 6, 12; standard 4, 3, 18; luxury 2, 9, 6; 240 A, 300 B, 900 C a day; at least twice as many C components as B must be used.
  - (a) [8] Four inequalities, simplified. (b) Most widgets, with z = x: (i) [3] show 2x + y ≤ 60, 5x + y ≤ 100, x + y ≤ 50, y ≥ x; (ii) [5] draw the region; (iii) [2] the total number of widgets; (iv) [3] all combinations giving it.
- **L-44** (15). x dresses, y shirts and z jackets ironed: at least 2, 5 and 2; at most 28 items; 3, 2, 2 minutes each; the iron used 40 to 60 minutes.
  - (a) [4] Six inequalities. (b) Jackets equal dresses, most items: (i) [2] show x ≥ 2, y ≥ 5, 2x + y ≤ 28, 40 ≤ 5x + 2y ≤ 60; (ii) [7] graph with region and objective direction; (iii) [2] how many of each might be ironed.
- **M-1** (13). x hatchbacks, y sports cars and z estates: more hatchbacks than the other two together; sports cars at most 15% of all cars; at least as many sports cars as estates; estates fewer than 60% of hatchbacks; £8000, £12 000, £14 000 each, cost minimised.
  - (a) [7] Formulate with whole-number coefficients. (b) [6] With 6 sports cars, find the minimum cost graphically.
- **M-7** (17). x screws, y nuts and z bolts: 6, 4, 2 minutes each on a machine for 4 hours a day; 30, 40, 60 seconds each to clean with 55 minutes a day.
  - (a) [3] Two inequalities. (b) Bolts equal nuts: (i) [2] show x + y ≤ 40 and 3x + 10y ≤ 330; (ii) [4] draw the region; (iii) [3] objective line for total output T and the best vertex; (iv) [1] the maximum T; (v) [4] cleaning time falls to 48 minutes: the greatest number of items.
- **M-19** (18). 1000 packing cases: x by road, y by rail, the rest by sea; by sea at least 10% and at most 50%, and at most twice the number by road; £50 road, £55 rail, £25 sea.
  - (a) [3] Number by sea, and show 500 ≤ x + y ≤ 900 and 3x + y ≥ 1000. (b) [5] Draw the region. (c)(i) [1] Show T = 25x + 30y + 25 000. (ii) [4] Minimum cost and numbers by each method. (iii) [5] Rail price drops to £R (a whole number): the largest R for which minimum cost sends most cases by rail.
- **M-22** (18). Hampers of x chicken tins (300 g), y caviar pots (100 g) and z peach jars (200 g): at most 11 items and 2200 g; profit £4, £3, £1.
  - (a) [2] Two inequalities. (b) [1] Profit P. (c) [3] With exactly one jar of peaches, show it becomes maximise 4x + 3y + 1 with x + y ≤ 10 and one other inequality to be stated. (d) [8] Solve graphically. (e) [4] With the peach rule dropped, the maximum profit.

### Simplex from a stated problem

- **L-3** (13). Maximise P = x − 2y + 3z subject to x + y + z ≤ 16, x − 2y + 2z ≤ 17, 2x − y + 2z ≤ 19, all ≥ 0. (The page overprints the 2y in the second line.)
  - (a) [2] Initial tableau. (b)(i) [2] Identify and justify the z pivot. (ii) [3] One iteration. (c)(i) [3] A further one. (ii) [3] Interpret, with slack values.
- **L-5** (11). Maximise P = 4x + 3y + z subject to 2x + y + z ≤ 25, x + 2y + z ≤ 40, x + y + 2z ≤ 30, all ≥ 0.
  - (a) [2] Tableau. (b) [3] One iteration from the x column. (c)(i) [3] A further one. (ii) [3] Interpret, with slack values.
- **L-9** (14). Maximise P = kx + 6y + 5z subject to 2x + y + 4z ≤ 11, x + 3y + 6z ≤ 18, all ≥ 0.
  - (a) [2] Complete the tableau. (b) [4] One iteration with a y pivot. (c)(i) [2] k = 1: why the maximum is reached, and its value. (ii) [6] k = 3: a further iteration, interpreted.
- **L-18** (15). Maximise P = 6x + 5y + 3z subject to x + 2y + kz ≤ 8, 2x + 10y + z ≤ 17, all ≥ 0.
  - (a) [3] Tableau. (b)(i) [4] One iteration with an x pivot. (ii) [2] The maximum is not reached: range of k. (c) [6] k = −1: a further iteration, interpreted.
- **L-19** (15). Maximise P = 4x − 5y + 6z subject to 6x + 7y − 4z ≤ 30, 2x + 4y − 5z ≤ 8, all ≥ 0.
  - (a) [3] Tableau. (b)(i) [1] Why no first pivot in the z column. (ii) [2] Identify and justify the first pivot. (iii) [3] One iteration. (iv) [2] x, y, z. (v) [1] Why P has no finite maximum. (c) Maximise Q = 4x − 5y − 20z instead: (i) [2] the new initial tableau and after one iteration; (ii) [1] the maximum Q.
- **L-29** (13). Maximise P = 5x + 8y + 7z subject to 3x + 2y + z ≤ 12, 2x + 4y + 5z ≤ 16, all ≥ 0.
  - (a) [3] Tableau. (b)(i) [1] Why the first y pivot is 4. (ii) [6] Two iterations. (iii) [2] P, x, y, z. (iv) [1] Whether the maximum is reached, with a reason.
- **L-34** (13). Maximise P = 3x + 2y + 4z subject to x + 4y + 2z ≤ 8, 2x + 7y + 3z ≤ 21, all ≥ 0.
  - (a) [3] Tableau. (b) [3] One iteration with a z pivot. (c)(i) [5] A further one. (ii) [2] Optimal or not, with reason.
- **L-41** (11). Maximise P = 2x + 3y subject to 2x + y ≤ 20, x + 2y ≤ 20, 5x + 4y ≤ 60 (x, y ≥ 0 not written).
  - (a) [2] Tableau. (b) [9] Solve, with exact fractions.
- **L-43** (12). Maximise P = 2x − 3y + z subject to 3x + 6y + z ≤ 72, 4x + 2y + z ≤ 48, x − y + z ≤ 36.
  - (a) [2] Tableau. (b) [10] Solve, giving P, x, y, z and the slacks.
- **L-47** (10). Maximise 3x + 6y + 2z subject to x + 3y + 2z ≤ 11, 3x + 4y + 2z ≤ 21, all ≥ 0.
  - (a) [2] Tableau. (b) [8] Solve.
- **L-53** (9). Maximise P = 8x + 7y subject to 2x + y ≤ 32, x + y ≤ 20.
  - (a) [2] Tableau. (b) [7] Solve.
- **L-58** (11). Maximise P = 4x + 5y + 3z subject to 8x + 5y + 2z ≤ 3, 4x + 6y + 9z ≤ 2, all ≥ 0.
  - (a) [2] Tableau. (b) [9] Solve, with exact fractions.
- **M-3** (11). Maximise P = 3x + 5y + 4z subject to 3x + 2y + z ≤ 24, 2x + y + 2z ≤ 20, all ≥ 0.
  - (a) [2] Tableau. (b) [9] Solve, with exact fractions.
- **M-13** (17). Batches x, y, z of three painkillers use aspirin, bupro, codeine as 1, 1, 3; 2, 1, 6; 1, 1, 2 units, with 60, 55, 140 available; profit £15, £10, £10.
  - (a) [3] State the problem. (b) [2] Complete the tableau. (c) [5] One iteration by increasing z. (d) [4] A second. (e) [3] Maximum profit and batches, and why some people might not be happy with it.
- **M-15** (16). Stools, armchairs and settees (x, y, z) use components A, B, C as 2, 1, 2; 1, 1, 3; 2, 1, 3, with 110, 60, 140; profit £20, £10, £30.
  - (a) [3] State the problem. (b) [2] Complete the tableau. (c) [5] One iteration by increasing x. (d) [3] A second. (e) [3] Numbers to make, and how practical the answer is.
- **M-30** (9). Maximise 9x + 10y subject to x + y ≤ 20, 3x + 2y ≤ 48, x, y ≥ 0.
  - (a) [2] Write with slacks s and t. (b) [3] One iteration increasing x. (c) [4] Given P = 200 − 10s − x, x + y + s = 20, x − 2s + t = 8: why this is solved, the solution, and the number of iterations had y been increased first.
- **M-34** (9). Maximise P = x + y subject to 4x + 5y ≤ 20, 3x + 2y ≤ 12, x, y ≥ 0.
  - (a) [2] Write with slacks. (b) [4] One iteration increasing x. (c) [3] Interpret, with slack values and what they mean.
- **M-36** (12). Maximise P = 300x + 200y subject to 3x + y ≤ 3000 (resource 1), 6x + 5y ≤ 12 000 (resource 2), x, y ≥ 0.
  - (a) [2] Add slacks. (b) [6] Two iterations showing the maximum is 500 000. (c) [2] x and y. (d) [2] What the slack values mean at each stage.
- **M-37** (10). Maximise 9x + 10y subject to x + y ≤ 20, 4x + 5y ≤ 94, x, y ≥ 0.
  - (a) [2] Add slacks s and t. (b)(i) [3] One iteration increasing y. (ii) [5] A second to finish.
- **M-38** (11). Maximise P = x + 2y subject to 3x + 17y ≤ 170, 7x + 8y ≤ 175 (x, y ≥ 0 not printed).
  - (a) [5] Solve graphically. (b) [5] One Simplex iteration from x = y = 0, and name the matching point on the graph. (c) [1] Slack values in the final solution.

### Simplex from a printed tableau

Rows are written in column order, with the value after the upright bar.

- **L-7** (13). After one iteration, columns P, x, y, z, s, t, u: (1, −2, 11, 0, 3, 0, 0 ∣ 6), (0, 2, 3, 1, 1, 0, 0 ∣ 2), (0, 6, −30, 0, −6, 1, 0 ∣ 3), (0, −1, −9, 0, −3, 0, 1 ∣ 4).
  - (a)(i) [3] Pivot column and pivot, with reason. (ii) [4] Next iteration. (b)(i) [1] Why the maximum is reached. (ii) [1] How many of the three original inequalities have slack. (c)(i) [2] P, x, y, z. (ii) [2] The objective was kx − 2y + 3z: find k.
- **L-11** (15). Maximise P = 3x + 2y + z. Columns P, x, y, z, s, t, u: (1, −3, −2, −1, 0, 0, 0 ∣ 0), (0, −1, 1, 1, 1, 0, 0 ∣ 4), (0, 2, 1, 4, 0, 1, 0 ∣ 10), (0, 4, 2, 3, 0, 0, 1 ∣ 21).
  - (a)(i) [2] Identify and justify the x pivot. (ii) [5] One iteration, and why not optimal. (b)(i) [4] A further one. (ii) [4] Interpret and give the original inequality with slack.
- **L-13** (15). Maximise P = 2x + 6y + kz. Columns P, x, y, z, s, t, u: (1, −2, −6, −k, 0, 0, 0 ∣ 0), (0, 5, 3, 10, 1, 0, 0 ∣ 15), (0, 7, 6, 4, 0, 1, 0 ∣ 28), (0, 4, 3, 6, 0, 0, 1 ∣ 12).
  - (a) [2] Three inequalities. (b)(i) [4] One iteration with a y pivot. (ii) [2] Not yet optimal: possible k. (c) k = 20: (i) [4] a further iteration; (ii) [3] interpret with slack values.
- **L-16** (14). Maximise P = 2x + 4y + 3z. Columns P, x, y, z, s, t, u: (1, −2, −4, −3, 0, 0, 0 ∣ 0), (0, 2, 2, 1, 1, 0, 0 ∣ 14), (0, −1, 1, 2, 0, 1, 0 ∣ 6), (0, 4, 4, 3, 0, 0, 1 ∣ 29).
  - (a)(i) [1] Name for s, t, u. (ii) [1] An equation in x, y, z, s. (b)(i) [4] One iteration with a y pivot. (ii) [1] Why not optimal. (c)(i) [4] A further one. (ii) [3] Interpret: P, x, y, z.
- **L-22** (14). Maximise P = 4x + y + kz. Columns P, x, y, z, s, t: (1, −4, −1, −k, 0, 0 ∣ 0), (0, 1, 2, 3, 1, 0 ∣ 7), (0, 2, 1, 4, 0, 1 ∣ 10).
  - (a) [1] Two inequalities. (b)(i) [4] Identify the x pivot and iterate. (ii) [2] Not yet optimal: possible k. (c) k = 10: (i) [4] a further iteration; (ii) [3] interpret.
- **L-25** (14). Maximise P = 2x + 3y + 5z. Columns P, x, y, z, s, t, u: (1, −2, −3, −5, 0, 0, 0 ∣ 0), (0, 1, 0, 1, 1, 0, 0 ∣ 9), (0, 2, 1, 4, 0, 1, 0 ∣ 40), (0, 4, 2, 3, 0, 0, 1 ∣ 33).
  - (a) [2] Three inequalities. (b)(i) [4] One iteration with a z pivot. (ii) [1] Why not optimal. (c)(i) [4] A further one. (ii) [3] Interpret with slack values.
- **L-27** (11). Three variables, after several iterations, columns P, x, y, z, s, t, u, v: (1, 0, −12, 0, 5, −3, 0, 0 ∣ 37), (0, 1, −8, 0, 1, 2, 0, 0 ∣ 16), (0, 0, 4, 0, 0, 3, 0, 1 ∣ 20), (0, 0, 2, 0, −3, 2, 1, 0 ∣ 14), (0, 0, 1, 1, 2, 5, 0, 0 ∣ 8).
  - (a)(i) [2] Which y value to pivot on, and why. (ii) [4] Next iteration. (b) [1] Why this solves the problem. (c) [2] Maximum P and x, y, z. (d) [2] Slack values, and how many inequalities have slack.
- **L-30** (14). Maximise P = 3x + 5y. Columns P, x, y, s, t, u: (1, −3, −5, 0, 0, 0 ∣ 0), (0, 1, 2, 1, 0, 0 ∣ 36), (0, 1, 1, 0, 1, 0 ∣ 20), (0, 4, 1, 0, 0, 1 ∣ 39).
  - (a) [2] Three inequalities. (b)(i) [4] One iteration with a y pivot. (ii) [1] Why not optimal. (c)(i) [4] A further one. (ii) [3] Interpret with slack values.
- **L-36** (14). Maximise P = 4x + 9y. Columns P, x, y, r, s, t: (1, −4, −9, 0, 0, 0 ∣ 0), (0, 3, 7, 1, 0, 0 ∣ 33), (0, 1, 2, 0, 1, 0 ∣ 10), (0, 2, 7, 0, 0, 1 ∣ 26).
  - (a) [2] Three inequalities. (b)(i) [2] Why the first x pivot is 1. (ii) [7] Two iterations. (iii) [3] How optimality is known; P, x, y.
- **L-39** (12). Maximise P = 3x + 2y. Columns P, x, y, r, s, t: (1, −3, −2, 0, 0, 0 ∣ 0), (0, 4, 5, 1, 0, 0 ∣ 36), (0, 2, 1, 0, 1, 0 ∣ 12), (0, 5, 2, 0, 0, 1 ∣ 35).
  - (a) [2] Three inequalities. (b)(i) [7] Two iterations from an x pivot, with a comment on optimality. (ii) [2] P, x, y. (iii) [1] r, s, t.
- **L-45** (12). (a) A tableau, columns P, x, y, z, r, s: (5, 0, 0, 8, 1, 9 ∣ 12), (0, 5, 0, −2, 1, −1 ∣ 2), (0, 0, 15, 12, −1, 6 ∣ 3). The question does not link it to (b), and on its own it can be answered as printed. Read as the final tableau of (b), which the scheme intends, its r and s entries are wrong: they should be (3, 6), (3, −4), (−3, 9). (b) Maximise P = 3x + 6y + 2z subject to 3x + 4y + 2z ≤ 2, x + 3y + 2z ≤ 1, all ≥ 0.
  - (a)(i) [1] Why the tableau is optimal. (ii) [2] x, y, z, P. (b) [9] Solve by Simplex.
- **L-56** (11). Part of a tableau with no objective row, columns x, y, r, s, t: (4, 3, 1, 0, 0 ∣ 33), (−1, 1, 0, 1, 0 ∣ 4), (2, 5, 0, 0, 1 ∣ 27).
  - (a) [2] Three inequalities. (b) Maximise P = 2x + 2y: (i) [7] solve from an x pivot; (ii) [2] P, x, y.
- **M-11** (12). Three variables, after several iterations, columns P, x, y, z, s, t, u, v: (1, −2, 0, 0, 2, 0, 0, 1 ∣ 60), (0, −2, 0, 1, 1, 0, 0, −1 ∣ 15), (0, 1, 0, 0, 2, 1, 0, 2 ∣ 25), (0, 2, 0, 0, −1, 0, 1, 1 ∣ 40), (0, 1, 1, 0, 0, 0, 0, 4 ∣ 30).
  - (a) [1] Name for s, t, u, v. (b) [1] How many inequalities besides non-negativity. (c) [5] One more iteration. (d) [3] Why it solves the problem; maximum and values. (e) [2] Slack values, and how many inequalities have slack.
- **M-17** (15). Initial tableau, columns P, x, y, z, s, t, u: (1, −3, −2, −2, 0, 0, 0 ∣ 0), (0, 1, 1, 1, 1, 0, 0 ∣ 80), (0, 2, 2, 1, 0, 1, 0 ∣ 150), (0, 2, 3, 3, 0, 0, 1 ∣ 180).
  - (a) [1] P in x, y, z. (b)(i) [5] One iteration increasing x. (ii) [1] Why not optimal. (c) [4] A second iteration. (d) [2] Maximum and values. (e) [2] An original inequality with slack at the optimum.
- **M-21** (13). Columns P, x, y, s, t, u. Initial T0: (1, −1, −2, 0, 0, 0 ∣ 0), (0, −1, 1, 1, 0, 0 ∣ 5), (0, 1, 1, 0, 1, 0 ∣ 15), (0, 1, −3, 0, 0, 1 ∣ 3). After one iteration T1: (1, 0, −5, 0, 0, 1 ∣ 3), (0, 0, −2, 1, 0, 1 ∣ 8), (0, 0, 4, 0, 1, −1 ∣ 12), (0, 1, −3, 0, 0, 1 ∣ 3). Later T3: (1, 0, 0, 1/2, 3/2, 0 ∣ 25), (0, 0, 0, 2, 1, 1 ∣ 28), (0, 0, 1, 1/2, 1/2, 0 ∣ 10), (0, 1, 0, −1/2, 1/2, 0 ∣ 5). A sketch of the region has vertices O, A, B, C, D.
  - (a)(i) [5] One iteration to T2. (ii) [1] Why P is not yet at its maximum. (b)(i) [2] From T3, maximum P, x, y. (ii) [3] Which vertex each of T0 to T3 stands for. (iii) [2] How fewer than three iterations could have solved it.
- **M-23** (10). Columns P, x, y, z, s, t, u, v: (1, 0, 0, −4, 2, 1, 0, 0 ∣ 43), (0, 1, 0, −4, 1, −1, 0, 0 ∣ 17), (0, 0, 1, 2, 0, 2, 0, 0 ∣ 26), (0, 0, 0, 4, −1, 1, 1, 0 ∣ 36), (0, 0, 0, 1, 1, 2, 1, 1 ∣ 10). The printed u column has 1 in two rows, so the tableau cannot occur as printed.
  - (a) [5] One further iteration. (b) [3] Why it solves the problem; maximum and values. (c) [2] How many inequalities besides non-negativity, and how many still had slack.
- **M-26** (14). Columns P, x, y, s, t, u: (1, −2, −3, 0, 0, 0 ∣ 0), (0, 1, 2, 1, 0, 0 ∣ 20), (0, 1, 1, 0, 1, 0 ∣ 11), (0, 4, 1, 0, 0, 1 ∣ 23).
  - (a) [3] Three inequalities and the objective. (b) [6] One iteration increasing y; the point it stands for; why not optimal. (c) [5] A second iteration, interpreted, with slack values.
- **M-28** (14). Items X, Y, Z (x, y, z) need hours at three stages: 1, 1, 0; 12, 2, 3; 4, 1, 2, with 100, 40, 30 a week; profit £10, £40, £40.
  - (a) [3] Three inequalities. (b) [1] The objective. (c) At one stage, columns P, x, y, z, s, t, u: (1, 0, −20, −30, 0, 1, 0 ∣ 400), (0, 0, 10, 3, 1, −1, 0 ∣ 60), (0, 1, 2, 1, 0, 1, 0 ∣ 40), (0, 0, 3, 2, 0, 0, 1 ∣ 30) (the 1 under t in the first row should be 10): (i) [2] slack values; (ii) [1] why not optimal; (iii) [4] one iteration with a z pivot; (iv) [3] the complete solution.

### Game solved by Simplex (mainly DF)

- **L-51** (18). Pay-offs for the row player, rows I, II, III: (4, 2, 6), (2, 10, 1), (3, 1, 5). Printed after (b): p1 + p2 ≤ 1, p1 ≥ 0, p2 ≥ 0, and a tableau with columns P, v, p1, p2, r, s, t, u: (1, −1, 0, 0, 0, 0, 0, 0 ∣ 0), (0, 0, 1, 1, 1, 0, 0, 0 ∣ 1), (0, 1, −4, −2, 0, 1, 0, 0 ∣ 0), (0, 1, −2, −10, 0, 0, 1, 0 ∣ 0), (0, 1, −6, −1, 0, 0, 0, 1 ∣ 0). The tableau for (c)(iii), same columns: (5, 0, 0, 0, 18, 4, 1, 0 ∣ 18), (0, 0, 0, 10, 2, 1, −1, 0 ∣ 2), (0, 0, 10, 0, 8, −1, 1, 0 ∣ 8), (0, 5, 0, 0, 18, 4, 1, 0 ∣ 18), (0, 0, 0, 0, 14, −13, 3, 10 ∣ 14).
  - (a) [1] Why never play III. (b) [3] With p1, p2 for I and II and value v, three inequalities of the form v ≤ ap1 + bp2. (c)(i) [4] One iteration of a printed tableau. (ii) [1] Why not optimal. (iii) [3] After two more iterations, show the value is 18/5 and give the row player's strategy. (d) [6] Given the value, find the column player's optimal mixed strategy.
