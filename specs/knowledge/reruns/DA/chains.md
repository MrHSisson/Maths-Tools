# DA Graphs: exam chains

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved. Written by one agent from the question and scheme pages and checked once, mark by mark, by another.

A chain is a set of asks that a real exam question put in a set order. Use these to build new exam-style questions.

- **Marks are guide marks from exam-style questions. They are not exam board backed.**
- The parts, their order and their marks come from current-specification questions (C-1 to C-31). Legacy questions (L-1 to L-59) only show other styles. They never change the current order, wording or marks.
- "What each mark is for" follows that question's own mark scheme, in my words. M is for method, A for accuracy, B for a stand-alone result, E for an explanation and R for reasoning. F means the scheme follows through an earlier wrong value.
- Each chain has its own rules. Do not carry a rule from one chain to another.
- No series, year or level is printed on the papers, so "most recent" cannot be used to settle a difference. Notes on level are judgement, marked (J).
- Where two groupings were possible I took the narrower one. This splits chains 5 and 6 (both find faces for one mark), 17 and 18 (both find x from Euler's formula and an Eulerian condition), 25 and 26 (both draw a bipartite graph and list allocations), and 29 and 30 (both use a table and then change the network).
- Chains 28 to 30, and part (a) of chain 27, belong mainly to other Decision topics. They are kept here because our graphs pack contains them.

## Contents

| Chain | Set-up | Current | Legacy | Total marks |
|---|---|---|---|---:|
| 1. Fewest edges of a simple connected graph | Circle one, in terms of n | C-2 | none | 1 |
| 2. Sum of the degrees | Circle one, numbers | C-29 | none | 1 |
| 3. Edges of a complete bipartite graph | Circle one, in terms of m and n | C-6 | none | 1 |
| 4. Recall Euler's formula | Circle one of four formulas | C-5 | none | 1 |
| 5. Faces from the numbers of vertices and edges | Circle one, numbers or in terms of x | C-17, C-30 | none | 1 |
| 6. Faces of a drawn graph | Circle one, small diagram | C-12 | none | 1 |
| 7. Which drawing is semi-Eulerian? | Tick one of four drawings | C-7 | none | 1 |
| 8. Eulerian and Hamiltonian together | Tick one of four descriptions | C-20 | none | 1 |
| 9. Which property is true, from a matrix? | Tick one, 4 × 4 adjacency matrix | C-9 | none | 1 |
| 10. Which diagram is a simple connected subgraph? | Tick one of four diagrams | C-10 | none | 1 |
| 11. Sizes of a tree and of a simple-connected subgraph | Circle one, twice | C-14 | none | 2 |
| 12. Which graph is a subdivision? | Circle one of four drawings | C-26 | none | 1 |
| 13. What must be true if K₅ is inside? | Tick one of four statements | C-16 | none | 1 |
| 14. Which drawing is not planar? | Circle one of four drawings | C-31 | none | 1 |
| 15. Degrees, judge an Eulerian claim, write a trail | Small labelled graph | C-1 | L-33, L-46 | 3 |
| 16. Show n from Euler's formula, then draw and judge two cases | Counts in terms of n | C-4 | none | 10 |
| 17. Deduce the degree x of an Eulerian planar graph | Counts in terms of x in a table | C-21 | none | 4 |
| 18. Draw from a degree sum, then find a degree sum from Euler's formula | Counts in terms of x in a table | C-11 | none | 7 |
| 19. Euler's formula in two unknowns, then K₆ is not planar | Counts in terms of x and y | C-19 | none | 8 |
| 20. Faces from Euler's formula, then redraw to show planar | Square grid with crossings | C-15 | none | 3 |
| 21. Number of faces, then judge a wrong semi-Eulerian claim | Cube with one extra diagonal | C-24 | none | 4 |
| 22. Draw from a matrix, show the faces, prove Hamiltonian by Ore's theorem | 5 × 5 adjacency matrix | C-27 | none | 6 |
| 23. Simple, Eulerian, isomorphic, then not planar | Two rows of four vertices with crossings | C-13 | none | 9 |
| 24. Not complete, Eulerian status, complement | 5 × 5 adjacency matrix, disconnected graph | C-18 | none | 7 |
| 25. Draw a bipartite graph, then find every allocation | People and tasks in a table | C-3 | none | 4 |
| 26. Define bipartite, draw, explain from the graph, draw every allocation | Musicians and instruments in words | C-25 | none | 6 |
| 27. Linear programming, then limits on vertex degrees, then draw | Constraints reused as degrees | C-28 | none | 14 |
| 28. Draw the minimum spanning tree, then find its length | Drawn road network | C-8 | none | 4 |
| 29. Explain the least number of arcs, find the least total, adapt it | Table with missing entries | C-22 | none | 7 |
| 30. Least total cost, why the real cost differs, effect of a banned link | Complete table of cable lengths | C-23 | none | 7 |

---

## 1. Fewest edges of a simple connected graph

**Set-up.** A simple connected graph with n vertices, n at least 2. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | State the minimum number of edges, from n − 1, n, n + 1 and n(n − 1)/2 | 1 | B1: circles n − 1 | C-2 |

**This chain's own requirements**
- C-2: the options include n(n − 1)/2, which is the greatest number, not the least.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-19(a) is the closest: for a connected graph with m vertices and n edges, give the minimum spanning tree size [1], then an inequality between m and n [2]. Longer legacy questions ask for the number of edges in a minimum spanning tree as one part, for example L-17(a) and L-36(a).

## 2. Sum of the degrees

**Set-up.** A graph with 5 vertices and 6 edges. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Find the sum of the degrees, from 10, 11, 12 and 15 | 1 | B1: circles 12 | C-29 |

**This chain's own requirements**
- C-29: only the number of edges is needed. The number of vertices is given but not used.
- There is no examiner report for C-29 in our copy.

**Other current forms.** None.

**Legacy variations.** None as a whole question.

## 3. Edges of a complete bipartite graph

**Set-up.** The complete bipartite graph Kₘ,ₙ is named, with no diagram. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Find an expression for the number of edges, from m/n, m − n, m + n and mn | 1 | B1: circles mn | C-6 |

**This chain's own requirements**
- C-6: the options include m + n, which is the number of vertices.
- C-6: the report says some students reasoned from a simple diagram.

**Other current forms.** None.

**Legacy variations.** None.

## 4. Recall Euler's formula

**Set-up.** A connected planar graph with v vertices, e edges and f faces. Circle one of four. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Choose the correct formula, from the four sign patterns of v, e and f with right side 2: + +, − +, − −, + − | 1 | B1: circles v − e + f = 2 | C-5 |

**This chain's own requirements**
- C-5: the four options differ only in their signs.

**Other current forms.** None.

**Legacy variations.** None.

## 5. Faces from the numbers of vertices and edges

**Set-up.** A connected planar graph with the numbers of vertices and edges stated, and no diagram. Circle one of four.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | 12 vertices and 18 edges. Find the number of faces, from 4, 8, 28 and 32 | 1 | B1: circles 8 | C-17 |
| whole | x vertices and 2x − 4 edges. Find the number of faces in terms of x, from x − 6, x − 2, 6 − x and 2 − x | 1 | B1: circles x − 2 | C-30 |

**This chain's own requirements**
- C-17: the options include 28 and 32, which come from sign errors in the formula (J).
- C-30: the options include the negative of the right answer.
- There is no examiner report for C-30 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 6. Faces of a drawn graph

**Set-up.** A simple-connected graph is drawn: a triangle with a line from the top vertex to a vertex on the base (4 vertices, 5 edges). Circle one of four. This chain rests on one question. It is kept apart from chain 5 because here the graph is drawn and the faces can be counted.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | State the number of faces, from 2, 3, 4 and 5 | 1 | B1: circles 3 | C-12 |

**This chain's own requirements**
- C-12: the outer face counts. Leaving it out gives 2, which is one of the options.

**Other current forms.** None.

**Legacy variations.** None.

## 7. Which drawing is semi-Eulerian?

**Set-up.** Four unlabelled drawings. Tick one. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which one is semi-Eulerian: a triangle with a loop at two vertices, a square, a square with one diagonal, or a square with a centre vertex joined to all four corners | 1 | B1: ticks the square with one diagonal | C-7 |

**This chain's own requirements**
- C-7: the wrong options have 0, 0 and 4 odd vertices. One of them uses loops.
- C-7: the report says students often wrote the degrees on the diagrams.

**Other current forms.** None.

**Legacy variations.** None as a one-mark choice. L-46, in chain 15, asks which of three drawings is semi-Eulerian and wants a trail.

## 8. Eulerian and Hamiltonian together

**Set-up.** A graph with 5 vertices and 6 edges is drawn: a pentagon with one side doubled. Tick one. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which describes the graph: Eulerian and Hamiltonian; Eulerian but not Hamiltonian; semi-Eulerian and Hamiltonian; semi-Eulerian but not Hamiltonian | 1 | B1: ticks semi-Eulerian and Hamiltonian | C-20 |

**This chain's own requirements**
- C-20: the four options are every pairing of the two decisions.
- There is no examiner report for C-20 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 9. Which property is true, from a matrix?

**Set-up.** The adjacency matrix of a simple-connected graph on A to D, with edges AB, AC, AD, BC and CD. Tick one. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which statement is true: tree, complete, Eulerian or planar | 1 | B1: ticks planar | C-9 |

**This chain's own requirements**
- C-9: each wrong property fails for its own reason: 5 edges on 4 vertices, BD missing, and A and C odd.

**Other current forms.** None.

**Legacy variations.** None.

## 10. Which diagram is a simple connected subgraph?

**Set-up.** A graph on P to W with 8 vertices and 13 edges is drawn, including two doubled edges. H is a simple connected subgraph of it. Tick one. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which diagram could be H, from four drawings on the same eight vertices | 1 | B1: ticks the unbroken chain from P round to W | C-10 |

**This chain's own requirements**
- C-10: each wrong diagram breaks one condition: an edge that is not in the graph, not connected, not simple.

**Other current forms.** None.

**Legacy variations.** None.

## 11. Sizes of a tree and of a simple-connected subgraph

**Set-up.** A connected graph on 4 vertices is drawn, with several multiple edges. A and B are subgraphs of it, each with four vertices. Both parts offer 3, 4, 5 and 9. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | A is a tree with x edges. State x | 1 | B1: circles 3 | C-14(a) |
| (b) | B is simple-connected with y edges. Find the greatest possible y | 1 | B1: circles 5 | C-14(b) |

**This chain's own requirements**
- C-14(b): one pair of vertices in the drawing is not joined, so the answer is 5 and not the 6 of a complete graph. The options do not include 6.
- C-14: the report says fewer got (b), possibly because "simple-connected" is harder than "tree".

**Other current forms.** None.

**Legacy variations.** None.

## 12. Which graph is a subdivision?

**Set-up.** A small graph is drawn: two joined vertices, each with two more vertices hanging from it. Four graphs shaped like letters are drawn. Circle one. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which one is a subdivision of the first graph: L, I, N or K | 1 | B1: selects the I | C-26 |

**This chain's own requirements**
- C-26: two wrong options are plain paths. The other has one vertex of degree 4, where the graph needs two of degree 3.

**Other current forms.** None.

**Legacy variations.** None.

## 13. What must be true if K₅ is inside?

**Set-up.** A graph has a subgraph isomorphic to K₅, and K₅ is explained as the complete graph with 5 vertices. Tick one. A level only (J). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which must be true: not connected, not Hamiltonian, not planar or not simple | 1 | B1: ticks not planar | C-16 |

**This chain's own requirements**
- C-16: the word "must" matters. The other three can be false.

**Other current forms.** None.

**Legacy variations.** None.

## 14. Which drawing is not planar?

**Set-up.** Four unlabelled drawings with crossing edges. Circle one. This rests on recognising K₅, so it is probably A level (J). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Which one is not planar | 1 | B1: circles the five-vertex drawing in which every pair is joined | C-31 |

**This chain's own requirements**
- C-31: the three planar options are also drawn with crossings, so crossing edges alone decide nothing.
- C-31: two of the drawings have doubled edges.
- There is no examiner report for C-31 in our copy.

**Other current forms.** None.

**Legacy variations.** None as a whole question.

## 15. Degrees, judge an Eulerian claim, write a trail

**Set-up.** A graph on A, B, C, D is drawn, with edges AB, AC, AD, BC and CD. In (b) a student makes two statements about it. This chain rests on one current question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Complete a table with the degree of each vertex | 1 | B1: all four degrees (3, 2, 3, 2) | C-1(a) |
| (b)(i) | State, with a reason, whether the claim that the graph is Eulerian is correct | 1 | E1: says the graph has vertices of odd degree and concludes the claim is incorrect | C-1(b)(i) |
| (b)(ii) | The second claim is that it can be drawn in one go with no edge retraced. Write a route showing this is correct | 1 | B1: a correct route starting and ending at A and C, such as ABCDAC | C-1(b)(ii) |

**This chain's own requirements**
- C-1(b)(i): the reason and the conclusion share one mark, so both are needed.
- C-1(b)(ii): the question calls the route a "path". It has to repeat vertices, so it is a trail.

**Other current forms.** None.

**Legacy variations.** Both ask why a graph is not Eulerian and then for a trail.
- L-33 has one graph and no degree table. Say what an Eulerian cycle is (1), explain why this graph has none (1), name the vertices you could start from (1), write a trail (1).
- L-46 has three graphs. Explain how you know none is Eulerian (1), then say which is semi-Eulerian and give a trail (3: B1 for the graph, M1 A1 for the trail).

## 16. Show n from Euler's formula, then draw and judge two cases

**Set-up.** A connected planar graph G has n² vertices, 2n edges and 3n − 4 faces, where n is an integer. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Show that n = 2 | 3 | B1: recalls v − e + f = 2. M1: a three-term quadratic in n. R1: a complete argument to n = 2, including why −3 is rejected | C-4(a)(i) |
| (a)(ii) | Hence write down the numbers of vertices, edges and faces | 1 | B1: 4, 4 and 2 | C-4(a)(ii) |
| (b)(i) | G is Eulerian. Draw it | 1 | B1: a square, or any drawing of a 4-cycle | C-4(b)(i) |
| (b)(ii) | Someone claims this G is also bipartite. Comment on the claim | 2 | B1: redraws G as bipartite, or says its vertices form two distinct sets, or says it is isomorphic to K₂,₂. A1: concludes the claim is valid | C-4(b)(ii) |
| (c)(i) | G is semi-Eulerian. Draw it | 1 | B1: a correct graph for the semi-Eulerian case; the scheme draws a triangle with one extra edge hanging from a corner | C-4(c)(i) |
| (c)(ii) | Someone claims this G is also a tree. Comment on the claim | 2 | M1: says G has a cycle, or 4 vertices and 4 edges, or 2 faces. A1: explains why that means it is not a tree, and concludes the claim is not valid | C-4(c)(ii) |

**This chain's own requirements**
- C-4(a)(i): reject −3 because the number of edges or faces would be negative. The report says a negative number of vertices is a wrong reason, since n² cannot be negative.
- C-4(b)(i): the report says some lost the mark by drawing no vertices.
- C-4(c)(i): the question does not say G is simple. Other graphs with loops or doubled edges also fit the words. Say "simple" in a new question to get one answer.
- C-4(c)(ii): spotting the cycle is not enough for both marks. The answer has to say why a tree cannot have one.

**Other current forms.** None.

**Legacy variations.** None. No legacy question uses Euler's formula.

## 17. Deduce the degree x of an Eulerian planar graph

**Set-up.** A connected planar Eulerian graph has at least one vertex of degree x. A table gives 3x + 6 vertices, x² + 8x edges and 2x² + 2 faces. There are no part letters. This chain rests on one question. Chain 18 uses the same method but goes on to the sum of the degrees, so it is kept apart.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Deduce the value of x. Full justification is asked for | 4 | M1: uses Euler's formula (may be implied). M1: a correct unsimplified equation in x. A1: both solutions, 3 and 2. R1F: x = 2, argued from only even values being possible because the graph is Eulerian | C-21 |

**This chain's own requirements**
- C-21: the quadratic must give one odd and one even positive root, so that the Eulerian condition decides.
- C-21: the last mark follows through their own odd and even values.
- There is no examiner report for C-21 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 18. Draw from a degree sum, then find a degree sum from Euler's formula

**Set-up.** Two separate graphs. In (b) a planar Eulerian graph has at least one vertex of degree x, a positive integer. A table gives 18(x − 1) vertices, x(5x + 1) edges and 4x(x − 2) faces. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | A graph has 2 vertices and its degrees add to 6. Draw it | 1 | B1: 2 vertices and 3 edges, such as three edges joining the pair | C-11(a) |
| (b) | Find the sum of the degrees of all the vertices. Full justification is asked for | 6 | B1: Euler's formula (may be implied). M1: an equation in x from it, with one sign error allowed. A1: both solutions, 5 and 4. E1: states that every vertex of an Eulerian graph has even degree. M1: deduces x = 4. A1: 168 | C-11(b) |

**This chain's own requirements**
- C-11(a): the graph cannot be simple. Loops also fit the words.
- C-11(b): the final answer is twice the number of edges, not x.
- C-11(b): the report calls this the most discriminating question on its paper. Most could solve the quadratic, but fewer justified the one solution.
- C-11(b): the question says planar and Eulerian but not "connected".

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-31(b) asks for the link between the total of a table and the number of edges.

## 19. Euler's formula in two unknowns, then K₆ is not planar

**Set-up.** (a) and (b) are separate. In (a) a connected planar graph has (x + 1)² vertices, 25 + 2x − 2y edges and (y − 1)² faces, with x > 0 and y > 0. Part (b) is A level only (J). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Find the possible numbers of vertices, edges and faces | 6 | M1: uses Euler's formula. A1: a correct equation in x and y. M1: expands and simplifies their equation. A1: the two integer pairs, (3, 4) and (4, 3). A1: one correct set of numbers. A1: both sets and no others (16, 23, 9 and 25, 27, 4) | C-19(a) |
| (b) | Explain why K₆ is not planar. Full justification is asked for | 2 | E1: K₆ contains a subgraph K₅, or K₃,₃. R1: a rigorous proof that refers to Kuratowski's theorem | C-19(b) |

**This chain's own requirements**
- C-19(a): the equation reduces to x² + y² = 25. The question does not say that x and y are integers.
- C-19(a): stopping at x and y loses the last two marks.
- C-19(b): Kuratowski's theorem has to be mentioned.
- There is no examiner report for C-19 in our copy.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-59(c) also uses Kuratowski's theorem (see Legacy-only styles).

## 20. Faces from Euler's formula, then redraw to show planar

**Set-up.** (a) is about an unnamed connected planar graph with 9 vertices and 20 edges. (b) shows a graph J with those numbers: a 3 by 3 grid, A to I, with crossing diagonals. A second figure gives the nine labelled dots. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Use Euler's formula to find the number of faces | 2 | M1: uses Euler's formula, or gets 13 without it. A1: 13, with no wrong working | C-15(a) |
| (b) | Redraw J on the dots to show that it is planar | 1 | B1: J drawn correctly with no crossings, for example with four edges taken round the outside | C-15(b) |

**This chain's own requirements**
- C-15(b): one mark covers the whole drawing, so every edge must be there.
- C-15(b): the report says it was harder than expected. Some copied the first figure unchanged and others left out edges.

**Other current forms.** None.

**Legacy variations.** None.

## 21. Number of faces, then judge a wrong semi-Eulerian claim

**Set-up.** A planar graph P is drawn as a cube in perspective with one extra diagonal across the top (8 vertices, 13 edges). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Determine the number of faces of P | 2 | M1: uses Euler's formula, or redraws P with no crossings (may be implied). A1: 7 | C-24(a) |
| (b) | Someone claims P is semi-Eulerian because it is connected and has exactly two vertices of even degree. Comment on the claim | 2 | M1: explains the condition for a graph to be semi-Eulerian. A1: applies it to P and concludes the claim is incorrect | C-24(b) |

**This chain's own requirements**
- C-24(b): the claim swaps even for odd. P must really have exactly two even vertices, so the claim is tempting.
- C-24(b): the second mark needs a direct reference to P, such as its six odd vertices.
- There is no examiner report for C-24 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 22. Draw from a matrix, show the faces, prove Hamiltonian by Ore's theorem

**Set-up.** The adjacency matrix of a connected planar graph P on A to E is given (8 edges). Ore's theorem is stated in (c). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Draw P | 1 | B1: a correct labelled graph with its vertices and edges | C-27(a) |
| (b) | Use Euler's formula to show that P has exactly 5 faces | 2 | M1: recalls Euler's formula. A1: identifies 5 vertices and 8 edges and uses the formula to show 5 faces | C-27(b) |
| (c) | Use Ore's theorem to prove that P is Hamiltonian. Full justification is asked for | 3 | M1: finds that A and D, and B and D, are the pairs not joined (may be implied). A1: the right degrees of A, B and D (may be implied), with the sums for A with D and B with D; an extra calculation for A with B is condoned. R1: explains that the condition holds for both pairs with n = 5, so P is Hamiltonian | C-27(c) |

**This chain's own requirements**
- C-27(a): the scheme's own drawing has crossing edges, so a planar drawing is not needed. The report says some used letters in place of dots.
- C-27(c): the theorem is given in the question, so it does not have to be recalled.
- C-27(c): compare each sum with 5, the number of vertices. The report says those who compared with 3 did not get the last mark.
- C-27(c): finding a Hamiltonian cycle does not use the theorem the question asks for.

**Other current forms.** None.

**Legacy variations.** None.

## 23. Simple, Eulerian, isomorphic, then not planar

**Set-up.** An unlabelled graph G with 8 vertices and 14 edges is drawn, with many crossings. Parts (b) and (c) are A level only (J). This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | State, with a reason, whether G is simple | 2 | M1: no multiple edges, or no loops. A1: both, and deduces that G is simple | C-13(a)(i) |
| (a)(ii) | A student says G is Eulerian. Explain why this is correct | 2 | M1: G is connected, or every vertex has even degree. R1: a reasoned argument that uses both conditions | C-13(a)(ii) |
| (b) | H has 8 vertices with degrees 2, 2, 4, 4, 4, 4, 4, 4. Comment on whether H is isomorphic to G | 2 | M1: G and H have the same degrees. A1: H may be isomorphic to G. A definite answer does not earn it | C-13(b) |
| (c) | v − e + f = 2 is given, for graphs that meet certain conditions. Prove that G does not meet them | 3 | B1: the formula is only for (connected) planar graphs. M1: G contains a subgraph isomorphic to K₃,₃, so it is not planar. R1: refers to Kuratowski's theorem and concludes that the conditions are not met | C-13(c) |

**This chain's own requirements**
- C-13(a)(ii): the report says fewer than 10% also said that G is connected.
- C-13(b): the degrees of H match those of G, so the honest answer is "maybe".
- C-13(c): the report says the commonest way to score nothing was to count faces and compare with the formula. An edge-bound argument (E ≤ 3V − 6) is a different thing, but G, with 14 edges on 8 vertices, does not break the bound (J).
- C-13(c): the scheme does not ask for the two sets of vertices of K₃,₃ to be named.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-39 and L-42 also ask several properties of drawn graphs (see Legacy-only styles).

## 24. Not complete, Eulerian status, complement

**Set-up.** The adjacency matrix of a simple graph G on A to E is given: a triangle A, B, C and a separate edge DE. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Use the matrix to explain why G is not complete | 2 | M1: identifies a missing edge in the matrix. A1: explains why G is therefore not complete | C-18(a) |
| (b) | State, with a reason, whether G is Eulerian, semi-Eulerian or neither | 2 | M1: explains that G is not Eulerian because it is not connected, or has two vertices of odd degree. A1: deduces that it is neither | C-18(b) |
| (c) | Draw the complement of G | 3 | M1: 5 vertices labelled A to E. M1: a simple-connected graph with degrees 2, 2, 2, 3, 3. A1: fully correct | C-18(c) |

**This chain's own requirements**
- C-18(b): exactly two vertices are odd, but G is not connected. That is the trap: the odd vertices alone would suggest semi-Eulerian.
- There is no examiner report for C-18 in our copy.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-55 also ends with a complement, in a context (see Legacy-only styles).

## 25. Draw a bipartite graph, then find every allocation

**Set-up.** A table shows which of five tasks each of five people can do. Each person gets exactly one task and every task must be done. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Draw a bipartite graph to show the information | 2 | M1: a bipartite graph with two labelled sets of five vertices and at least 5 correct edges. A1: fully correct and labelled | C-3(a) |
| (b) | Find all the ways of giving each person exactly one task | 2 | M1: at least one correct allocation. A1: both, and no others | C-3(b) |

**This chain's own requirements**
- C-3(b): one person can do only one task, which starts a forced chain. It leaves two people who can swap, so there are two answers.
- C-3(b): the scheme asks for no working. The report says some struggled to find the second allocation.

**Other current forms.** Chain 26 is close, but it starts with a definition and changes the situation part-way.

**Legacy variations.** None as a whole question. L-1, L-4 and L-26 ask for the drawing from a matrix, and L-1 then asks why no complete allocation exists (see Legacy-only styles).

## 26. Define bipartite, draw, explain from the graph, draw every allocation

**Set-up.** Five musicians and five instruments, with the instruments each can play listed in words. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | State the definition of a bipartite graph | 1 | B1: two sets of vertices, and vertices in the same set are not joined | C-25(a) |
| (b)(i) | Draw a graph to show who can play what | 2 | M1: 10 correctly labelled vertices. A1: a correct bipartite graph with every connection | C-25(b)(i) |
| (b)(ii) | Four musicians are already playing named instruments. Explain how the graph shows that nothing is available for the fifth | 1 | E1: says, in graph terms, that the fifth person's vertex is not joined to the vertex for the bassoon (the free one), or is joined only to flute, oboe and violin | C-25(b)(ii) |
| (b)(iii) | The fifth now plays the flute. Draw every subgraph that shows how the other four can each have a different instrument | 2 | M1: at least one correct subgraph. A1: both, and no others | C-25(b)(iii) |

**This chain's own requirements**
- C-25(a): the report says a common mistake was to leave out that vertices in the same set are not joined.
- C-25(b)(i): shortened names are accepted.
- C-25(b)(ii): the answer must use graph words. The report says many did not refer to their graph.
- C-25(b)(iii): the scheme's drawings include the fifth person's edge to the flute. The question does not say whether to show it.

**Other current forms.** Chain 25 is close, but has a table, no definition and no explanation.

**Legacy variations.** None as a whole question.

## 27. Linear programming, then limits on vertex degrees, then draw

**Set-up.** The constraints 1 ≤ x ≤ 6, 1 ≤ y ≤ 6, y ≥ x and x + y ≤ 11 are given. All the lines except y = x are already drawn. In (b), x and y become two of the degrees of a simple-connected graph G with seven vertices of degrees 1, 2, 3, v, w, x and y. This chain rests on one question. Part (a) belongs to linear programming (DD).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Complete the figure to identify the feasible region | 2 | M1: draws y = x. A1: labels or shades the correct region | C-28(a)(i) |
| (a)(ii) | Find the greatest value of 5x + 4y | 2 | M1: the correct value at (5, 6) or (5.5, 5.5). A1: 49.5 | C-28(a)(ii) |
| (b)(i) | Explain why x ≥ 1 and y ≥ 1 | 1 | B1: G is connected, so no vertex has degree 0 | C-28(b)(i) |
| (b)(ii) | Explain why x ≤ 6 and y ≤ 6 | 1 | B1: G is simple, so a vertex is joined at most once to each of the other six | C-28(b)(ii) |
| (b)(iii) | Explain why x + y ≤ 11 | 2 | E1: x and y cannot both be 6. R1: a complete argument to x + y ≤ 11 | C-28(b)(iii) |
| (b)(iv) | State one more constraint on x and y in this context | 1 | B1: both must be integers | C-28(b)(iv) |
| (c)(i) | G has eight edges. The inequalities from (a)(i), including y ≥ x, are said to apply to G. Given v + w = 4, find all the feasible values of x and y | 3 | M1: uses degree sum 2 × 8 to get x + y. M1: sees there is more than one solution and gives two correct pairs. A1: all three pairs, (1, 5), (2, 4), (3, 3), and no others | C-28(c)(i) |
| (c)(ii) | G is also semi-Eulerian (the eight edges and v + w = 4 from (c) still apply). Draw G on seven given dots | 2 | M1: a connected graph with exactly 8 edges, or lists the degrees 1, 2, 2, 2, 2, 3, 4. A1: a correct graph with those degrees | C-28(c)(ii) |

**This chain's own requirements**
- C-28(a)(ii): the best point does not have integer coordinates, and here that is allowed. Part (b)(iv) then adds the integer condition.
- C-28(b)(i): the word "connected" must appear. C-28(b)(ii): the word "simple" must appear.
- C-28(b)(iii): if both were 6, no vertex could have degree 1. The report says only 6% got both marks.
- C-28(c)(i): y ≥ x is what cuts the answers to three pairs. Without it, (4, 2) and (5, 1) would also fit. The report says some answers included pairs that broke an inequality.
- C-28(c)(i): pairs written as coordinates are condoned.
- C-28(c)(ii): several different graphs are correct, so mark by counting degrees.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-12, L-40, L-43 and L-54 also limit unknown degrees (see Legacy-only styles).

## 28. Draw the minimum spanning tree, then find its length

**Set-up.** **Belongs to networks (DB).** A network of roads joins seven villages, with distances in miles. No algorithm is named. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Draw the spanning tree of least total length | 3 | M1: a tree with every vertex labelled and at least four correct edges. M1: a spanning tree with every vertex labelled and exactly 6 edges. A1: the fully correct tree, labelled | C-8(a) |
| (b) | Find the total length of the tree from (a) | 1 | B1F: the correct total for their tree (84 miles) | C-8(b) |

**This chain's own requirements**
- C-8(a): the marks are for the drawing. No order of choosing the edges is asked for.
- C-8(b): follows through their tree. Missing units are condoned.
- C-8(a): the report says a common mistake was to use AB (15) in place of BC (14).

**Other current forms.** None.

**Legacy variations.** None. L-2, L-3, L-6, L-17 and L-36 name the algorithm and give marks for its order (see Legacy-only styles).

## 29. Explain the least number of arcs, find the least total, adapt it

**Set-up.** **Belongs to networks (DB).** A garden has seven statues joined by paths, directly or indirectly. Some paths are to be made wider. A table gives the number of trees to remove for each path, with a dash for no direct path. This chain rests on one question. Chain 30 also uses a table and a changed network, but asks for different explanations, so the two are kept apart.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | State why six is the least number of paths to widen | 2 | B1: uses a model to explore the least number. E1: explains that every statue must still be connected, and reasons that the least number is 6 | C-22(a) |
| (b) | Find the least number of trees to remove. Full justification is asked for | 3 | M1: uses a model, such as a clear attempt at Prim's algorithm in the table (may be implied). A1: the correct arcs. A1: 19, fully justified by a minimum spanning tree algorithm | C-22(b) |
| (c) | One new wide path can be built with no trees removed, either A to D or A to F. Explain how the answer to (b) can be adapted | 2 | M1: considers the weights of the tree arcs at A, D and F. A1: explains that AB should not be used, as the arc with the largest weight | C-22(c) |

**This chain's own requirements**
- C-22(b): the last mark needs the algorithm shown. A bare 19 does not earn it.
- C-22(b): in Prim's algorithm from A the only free choice is between CE and EF (both 3), after AB, BD and BE. The tree is the same.
- C-22(c): the scheme does not ask for the new total, which is 15.
- C-22(c): the scheme says AB is the largest of all the arcs at A, D and F. That is true only of the arcs in the tree.
- C-22(a): the scheme's own example imagines one statue joined to all the others. The table allows no such star (E has most direct paths, five), so it does not show that six paths are enough here; the six-arc tree in (b) does. Why fewer will not do: a connected graph on 7 vertices needs at least 6 edges (J).
- There is no examiner report for C-22 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 30. Least total cost, why the real cost differs, effect of a banned link

**Set-up.** **Belongs to networks (DB).** Six offices must be joined by cable, directly or indirectly. A full table of lengths in metres is given, and the cost is £8 a metre. No algorithm is named. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Find the least total cost of installing the cable | 4 | M1: models it as a spanning tree by listing or drawing five labelled arcs (may be implied). M1: at least four correct arcs. A1: total length 88 (may be implied by £704). A1F: turns their length into a cost, with its unit | C-23(a)(i) |
| (a)(ii) | Suggest why the total cost of installing the network is likely to be different | 1 | E1: a plausible reason in context, such as having to buy telephones | C-23(a)(ii) |
| (b) | Two named offices now cannot be joined directly. Explain the possible impact on the answer to (a)(i) | 2 | M1: the two offices are not directly joined in their tree. A1: the cost does not change | C-23(b) |

**This chain's own requirements**
- C-23(a)(i): the last mark needs a unit on the cost (the scheme shows £704). Initials are accepted for the offices.
- C-23(b): the banned link, Education to Transport (24; Housing to Transport is also 24), is not in the tree, so nothing changes.
- There is no examiner report for C-23 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

---

## Legacy-only styles

No current question in our collection asks these in the same way. The number in square brackets is the mark for that part.

**Say what an Eulerian or Hamiltonian cycle is, or count the cycles**
- **L-34**: (a) [2] what a Hamiltonian cycle is: E1 closed, E1 through every vertex once. (b) [2] how many in a complete graph on four vertices: M1 A1 for 3! = 6. (c) [2] how many on n vertices: M1 for n − 1 or a factorial, A1 for (n − 1)!.
- **L-44**: whole [3] write two Hamiltonian cycles of a drawn cube that start ABC: M1 A1 A1.
- **L-59**: (a) [3] what a Hamiltonian cycle is, with an example from K₄,₄: B1 closed, B1 B1 every vertex exactly once. (b) [2] how many, not counting reverses: M1 A1 for 72. (c) [2] what non-planar means, and prove it with Kuratowski's theorem: B1 crossings cannot be avoided, B1 contains K₃,₃. The printed figure is missing two edges of K₄,₄, so do not copy it.

L-34 and L-30(b)(ii) count a cycle and its reverse as two. L-59 tells students not to. A new question must say which is meant.

**Complete graphs and counts of edges**
- **L-8**: (a) [1] draw K₄. (b) [2] edges of K₈, and why it is not Eulerian: the word "odd" must appear. (c) [4] for Kₙ: edges, spanning tree edges, when it is Eulerian, and when a Hamiltonian and an Eulerian cycle have the same number of edges (n = 3).
- **L-11**: (a)(i) [1] edges of K₅. (a)(ii) [1] spanning tree edges. (a)(iii) [1] Hamiltonian cycle edges. (b) [2] sketch a simple Eulerian graph with six vertices and nine edges: M1 simple with 6 vertices, A1 Eulerian with 9 edges.
- **L-19**: a connected graph with m vertices and n edges. (a)(i) [1] spanning tree edges for m vertices. (a)(ii) [2] an inequality between m vertices and n edges: B2 for n ≥ m − 1, B1 for n > m − 1 or n ≥ m. (b) [1] Hamiltonian cycle edges. (c) [2] draw an Eulerian graph with 6 vertices and 12 edges: M1 six vertices and Eulerian, A1 all correct.
- **L-21**: (a)(i) [1], (a)(ii) [1], (a)(iii) [1] the same three counts for K₇. (b)(i) [1] why it is Eulerian. (b)(ii) [1] when Kₙ is. (c) [2] draw a connected Eulerian graph with 6 vertices and 10 edges: M1 six vertices, A1.
- **L-23**: (a) [2] draw K₄. (b)(i) [1] edges of K₆. (b)(ii) [1] spanning tree edges. (b)(iii) [1] why it is not Eulerian. (c)(i) [1], (c)(ii) [1], (c)(iii) [1] edges, spanning tree edges and the Eulerian condition for Kₙ.
- **L-25**: five vertices. (a)(i) [1] spanning tree arcs if connected. (a)(ii) [1] least equal degree if Eulerian with all degrees equal. (a)(iii) [1] cycle edges if it has a Hamiltonian cycle. (b) [1] draw a graph with all these properties.

**Unknown degrees**
- **L-12**: simple connected graph, six vertices. (a) [2] greatest and least degree: B1 B1; answers written with degree signs are not allowed. (b) [2] degrees x − 2, x − 2, x, 2x − 4, 2x − 4, 4x − 12; find x with a reason: M1 one of the lower bound on 4x − 12 (at least 1), an upper bound on 4x − 12 (at most 5) or an upper bound on 2x − 4 (at most 5), or a check of the values 1 to 5 with one omission allowed; A1 the lower bound and one of the two upper bounds, or a completely correct check, with x = 4. Alternative printed in the scheme: M1 the degree sum 11x − 24 is even, so x is even, and x > 2; A1 x ≤ 5, hence x = 4. The scheme prints one inequality sign the wrong way round.
- **L-37**: (a) [2] draw a simple connected graph with nine vertices, all of degree 2. (b)(i) [2] a simple connected graph, nine vertices, all of degree d: possible values of d. (b)(ii) [3] number of edges for each: M1 for 9d/2, A2F (follows through) with 1 off for each error.
- **L-40**: (a)(i) [2] a simple graph on five vertices with degrees d, d + 1, d + 1, d + 2, d + 3; show d is odd: B1 the sum 5d + 7, B1 it must be even. (a)(ii) [3] deduce d = 1 and draw: B1, then M1 A1 for the graph. (b)(i) [1] why degrees in a simple graph on 10 vertices run from 0 to 9. (b)(ii) [2] why they cannot all be different: M1 they would be 0 to 9, A1 a vertex joined to none and one joined to all cannot both exist.
- **L-43**: a simple graph with six vertices of degrees d, d + 3 (four times) and d + 4. (i) [1] why d is 0 or 1. (ii) [2] which value is semi-Eulerian: B1 d = 1, B1 the reason. (iii) [2] show it is never Hamiltonian: B1 for each case.
- **L-54**: a simple graph on A to F, A has degree m and B to F have degree 2m, where m is a positive integer. (a) [2] by considering the degree sum (the question asks for this), show m is even, then m = 2: B1 B1; a sensible incomplete argument gets part credit (printed as a half). (b) [3] draw one: M1, A1 for degree 2 at A with an attempt at the rest, A1 the rest. (c) [2] how many such graphs: M1 A1 for 10, counting labelled graphs.

**Add the fewest edges**
- **L-15**: four separate squares. (a)(i) [1] make it connected: 3. (a)(ii) [2] Hamiltonian: M1 four edges, A1 placed correctly. (a)(iii) [2] Eulerian: M1 four edges, A1 every degree even. (b)(i) [1] when a complete graph is Eulerian. (b)(ii) [2] when its Hamiltonian cycle and Eulerian trail have equal numbers of edges: B2 for n = 3, B1 for only a triangle.
- **L-16**: three separate triangles. (a)(i) [2] connected, (a)(ii) [2] Hamiltonian, (a)(iii) [2] Eulerian: each B1 for the number and B1 for a drawing. Special case in (a)(iii): 4 edges, with both the number and a diagram, earns B1. (b)(i) [1] and (b)(ii) [1] as in L-15.
- **L-38**: two separate triangles. (a) [1] connected. (b) [2] Hamiltonian: B1 number, B1 edges. (c)(i) [3] semi-Eulerian: the number, a drawing and a trail using every edge: B1, then M1 A1 for the trail. (c)(ii) [1] show that two edges between the same pair make it Eulerian. (c)(iii) [3] a simple Eulerian graph: B1 for 4, M1 A1 for the drawing. The scheme's drawing is missing two edges.
- **L-51**: a square and a separate edge. Each part asks for the least number of added edges and a drawing. (a) [1] connected. (b) [2] Hamiltonian, with the cycle shown. (c) [2] Eulerian.

**Properties of drawn graphs**
- **L-28**: three graphs; in (b) every edge has length 1. (a) [4] explain whether each is Eulerian: M1 for considering the vertices, then B1 for each graph. (b) [4] length of the best route starting and finishing at A along every edge, for each graph. Part (b) is route inspection (DB). The scheme prints no total for the first graph, which is 9.
- **L-39**: four graphs. (a) [2] which are Eulerian, (b) [2] Hamiltonian, (c) [2] planar: each loses 1 for an error or omission. (d) [2] which pair is isomorphic: B2 (also printed as M1 A1); sensible working towards a wrong answer earns part credit (printed as a half).
- **L-42**: two linked "houses". (a) [2] a Hamiltonian cycle with a given start. (b) [2] Eulerian, semi-Eulerian or neither: B1 neither, B1 more than two odd vertices. (c)(i) [1] the edge removed to make it semi-Eulerian. (c)(ii) [2] why the new graph is not Hamiltonian: M1 only one edge joins the two halves, A1 so you cannot return.

**Build a graph from a rule or a situation, then test it**
- **L-41**: labels 1 to n, joined when their sum is odd. (a) [2] draw the graph for 6. (b)(i) [2] a Hamiltonian cycle. (b)(ii) [2] for which n it is Hamiltonian: even n greater than 2, B2,1 with B1 for only 4 and 6. The scheme does not expect "greater than 2" and the report did not penalise it, but G₂ has no Hamiltonian cycle. (c) [1] the degree when n is even. (d) [3] for which n it is Eulerian: exactly when n is a multiple of 4. M1 the even case, A1 n/2 must be even, B1 n odd never works. The scheme's drawing is missing one edge.
- **L-48**: vertices 51, 52, 53, 61 to 64, joined when the two labels use four different digits. (a) [2] draw: M1 A1; a correctly labelled drawing in the scheme's two-row layout can earn the marks for (a) and (b). (b) [1] why it is neither Eulerian nor semi-Eulerian. (c) [4] a path of three edges from 51 to 61, the number of paths from 51 to 61 with an even number of edges, and why every cycle is even: B1 B1 M1 A1. (d) [2] deduce that it is not Hamiltonian.
- **L-49**: museum rooms and doors. (a) [3] draw. (b) [2] Eulerian status with a reason. (c) [2] a Hamiltonian cycle. (b) and (c) follow through the student's graph. (d) [2] which property suits a museum: M1 A1 for Hamiltonian with a reason, or any sensible alternative. The scheme's graph has a door that is not on the plan, so its answers to (b) and (c) do not fit the plan.
- **L-52**: two floors of a building. (a) [2] and (b) [2] draw each graph. (c) [3] show one is Eulerian and the other semi-Eulerian, and say what each means: B1 B1 B1.
- **L-53**: labels 1 to 8, joined when they differ by 1 or 2. (a) [3] draw. (b) [3] why it is semi-Eulerian, with a trail: B1, then M1 A1. (c) [2] a Hamiltonian cycle. (d) [3] every path of length four from 1 to 8: M1, A1 for two, A1 for the rest.
- **L-55**: who has worked with whom. (a) [3] draw: M1, A2 with 1 off for each error. (b) [1] draw K₆. (c) [3] draw the edges of K₆ that are not in G, and say how this helps: M1 A1, then B1 it shows the pairs still allowed.
- **L-57**: three pumps switched one at a time. (a) [3] draw the graph of states. (b) [2] show it is isomorphic to a drawn cube. (c) [2] number of paths of three edges from all three pumps on to all off. (d) [2] number of paths of five edges, none repeated, between the same two states. The scheme's matching in (b) has two labels the wrong way round.

**Isomorphism and subgraphs (A level content)**
- **L-45**: (a) [6] draw three more spanning trees that meet a degree condition: M1 A1 A1 A1 are printed, which is 4 codes for 6 marks. (b) [3] say which given tree each is isomorphic to, or neither: B1 each, following through.
- **L-50**: (a) [3] show two drawn graphs are isomorphic: M1 a matching, A1 triangles matched to triangles, A1 all correct. (b) [2] draw a simple connected graph on six vertices, all of degree 3, that is not isomorphic to them: M1 A1.
- **L-58**: (a) [1] sketch K₅. (b) [1] sketch K₃,₃. (c) [2] draw a subgraph of a given graph that is isomorphic to one of them: M1 K₃,₃, A1 correct. The scheme labels one vertex C where it should be F, and its drawings for (b) and (c) lack the middle vertical edge. The report says reasoning that the target is K₃,₃ was credited even when the subgraph was not found.

**Matrices and bipartite graphs**
- **L-1**: (a) [2] draw a bipartite graph from a matrix: M1 two sets of 5 and at least 9 edges, A1 all correct. (b) [2] why a complete matching is impossible: M1 the people or tasks that cause it, A1 why that makes it impossible.
- **L-4**: whole [2] draw from a 6 × 6 matrix: M1 two sets of 6 and at least 10 edges, A1.
- **L-26**: whole [2] draw from a 5 × 5 matrix: M1 A1, with at least 8 correct edges and at most 1 wrong. The scheme's drawing is missing one edge.
- **L-5**: whole [2] write the matrix from a bipartite graph: M1 labelled with at least 9 entries, A1.
- **L-9**: whole [2] the same: M1 labelled with some entries, A1.
- **L-31**: table with some 2s. (a)(i) [2] draw the graph. (a)(ii) [1] why it has no Eulerian cycle. (b) [1] for a table that is symmetrical with zeros on the leading diagonal, link between the total of the table and the number of edges. (c) [1] when such a table is not symmetrical: the graph is directed.

**Listed edge lengths, no graph given (part networks, DB)**
- **L-13**: a connected graph, five vertices, eight given edge lengths. (a) [2] least length of a minimum spanning tree: M1 four edges, A1 39. (b) [2] greatest: M1 for 8, 18 and two others, A1 60. (c) [3] sketch a graph whose tree has length 53: M1 connected with 5 vertices, A1 the tree, A1 the other edges. The question does not say whether the graph is simple. The 60 in (b) needs multiple edges and no loops (loops would allow 65); the 53 in (c) needs a graph that is not simple, with loops or multiple edges.
- **L-22**: a connected graph, five vertices, eight given arc lengths. (a) [1] least spanning tree, (b) [1] least Hamiltonian cycle, (c) [1] least Eulerian cycle. (d) [3] sketch a graph with a tree of length 26: M1 5 vertices, m1 (dependent) 8 edges, A1 all correct.
- **L-30**: (a) [1] spanning tree edges for a connected graph on four vertices. (b)(i) [1] for a complete graph on n vertices. (b)(ii) [2] number of Hamiltonian cycles in Kₙ: M1 a factorial, A1 (n − 1)!. (c) [3] a connected graph on four vertices with seven given arc lengths: sketch one with a tree of length 17. The scheme shows four codes for these 3 marks. The graph cannot be simple: it needs repeated edges (as the scheme draws) or loops.
- **L-32**: a connected graph, five vertices, nine given edge lengths. (a) [1] why a graph with these edges cannot be fully connected. (b)(i) [1] least spanning tree. (b)(ii) [1] why that might not apply. (b)(iii) [3] sketch a graph with a tree of length 34.

### Legacy questions that belong to other Decision topics

**Minimum spanning tree on a network (DB)**
- **L-2**: (a) [7] Prim's algorithm from A showing the order, the length, and a drawing: M1 first three edges (edges, not lengths; no cycle), B1 8 edges, A1 fifth edge, A1 all correct; B1 69.1; M1 a spanning tree with 9 vertices and 8 edges, A1 all correct and labelled. (b) [2] last edge added starting from E and from G: B1 B1. (c) [2] first and last edges with Kruskal's algorithm: B1 B1.
- **L-3**: (a) [7] the same with Kruskal's algorithm on ten villages (drawing M1: a spanning tree with 10 vertices and 9 edges). (b) [2] last edge with Prim's algorithm starting from A and from F.
- **L-6**: (a)(i) [4] Prim's algorithm from A. (a)(ii) [1] length. (a)(iii) [2] drawing. (b)(i) [1] and (b)(ii) [1] last edge from two other starts.
- **L-17**: (a)(i) [1] and (a)(ii) [1] number of edges for 10 and for n vertices. (b)(i) [5] Kruskal's algorithm: B1 9 edges, M1, A1 first edge, A1 fifth edge, A1 all correct. (b)(ii) [1] length. (b)(iii) [2] drawing.
- **L-36**: (a) [1] number of edges for n vertices. (b) [5] Prim's algorithm with a sketch at each stage: M1, then A1 for the second sketch, A1F for the third, A1F for the fourth (both follow through) and A1 for the whole sequence, correct answers only. (c) [1] length.

**Route inspection (DB)**
- **L-7**: (a) [5] length of the best closed route: M1 three pairings, A2,1 their totals (two correct earn one), m1 (dependent) adds their least, A1 2810. (b) [1] start at H and finish at B. (c)(i) [1] any start and finish: followed through only if the M1 was earned. (c)(ii) [1] possible starts.
- **L-10**: (a) [1] why each street cannot be used only once. (b) [5] length: M1 three pairings, A2,1 their totals (two correct earn one), M1 (printed M1, not m1) adds their least, A1 1515. (c)(i) [1] and (c)(ii) [1] how often F, then H, occurs.
- **L-18**: (a) [1] reason. (b) [5] length: M1, A2 for the totals, E1 the pairs repeated, B1 2590. (c) [2] how many times a statue is passed.
- **L-20**: (a) [1] reason. (b) [6] a route and its length: M1, A2 for the totals, E1 the pairs repeated, B1 114, B1 the route.
- **L-24**: (a)(i) [1] reason. (a)(ii) [7] length and visits to each vertex: M1, A2 for the totals, B1 repeats, M1 A1 visits, B1F 1850. (b) [2] ways of pairing 6 odd vertices.
- **L-27**: (a)(i) [1] shortest distance. (a)(ii) [2] minimum spanning tree length. (b)(i) [4] with every edge still of length 1, best route starting and finishing at A. (b)(ii) [1] edges used twice. (b)(iii) [2] new length, again from and back to A, after two edges are removed.
- **L-29**: (a)(i) [1] reason. (a)(ii) [6] route and length. (b)(i) [1] ways of pairing 6 odd vertices. (b)(ii) [2] ways for n odd vertices.
- **L-35**: (a)(i) [2] roads used twice. (a)(ii) [2] a route. (a)(iii) [3] redraw with BE as two arcs, BE and EB, and find by inspection a new route from and back to A: B1 the two directed edges, one each way, M1 a route with both, A1 a complete correct route. (b) [2] how a pen can draw the original network without retracing.

**Two or more network algorithms (DB)**
- **L-47**: (a) [5] length of a shortest closed walk using every edge, by the Chinese postperson algorithm. (b) [4] nearest neighbour from S, and the length. (c) [4] three steps that prove the cycle in (b) is the shortest. (d)(i) [2] and (d)(ii) [3] least times, with a delay each time a centre passes the information on (136 and 339 seconds; 156 and 359 are also accepted).
- **L-56**: (a) [5] the shortest route from A to G and its length, by an algorithm of the student's choice, not by listing every route (the scheme uses Dijkstra's; one B1 for the route and one for the length). The question says the answer alone gets no credit. (b) [6] why it is not Eulerian, the pairings, a route and its length.

**Travelling salesman (DB)**
- **L-14**: one-way travel times. (a) [2] an example of a Hamiltonian cycle in context: M1 a tour, A1 every vertex. (b)(i) [3] show that nearest neighbour from F gives 95. (b)(ii) [2] why this is an upper bound: E1 it is a tour, E1 it may be improved. (c) [3] an improved upper bound with E next after F, and B before D.

---

## To settle with you

| No. | Chain | Where they differ | Suggested choice |
|---:|---|---|---|
| 1 | 16 to 19, setting up Euler's formula | C-4 and C-11 give a B1 for the formula itself, then an M1 for the equation. C-19 and C-21 give an M1 for using it and a second mark for a correct equation. C-11 allows one sign error in its equation; C-21 needs a correct one. No earlier part explains this | Keep each chain's own marks. If you want one rule, use the C-21 split: one mark for using the formula, one for a correct equation. It is the shortest question that tests only this |
| 2 | 17 and 18, choosing the even value | C-11 gives two marks: E1 for saying all degrees are even, M1 for x = 4. C-21 gives one mark, R1F, for both together, and follows through their own values. C-11 goes on to a degree sum, but that has its own mark, so it does not explain the difference | One mark when the question ends at x (C-21). Two when it goes on (C-11) |
| 3 | 17 and 18, the words of the question | C-21 says "connected planar". C-11 says only "planar" and "Eulerian", although the formula needs a connected graph | Say "connected planar" (C-21) |
| 4 | 25 and 26, drawing the bipartite graph | Both give M1 A1. C-3 needs labelled vertices and at least 5 correct edges for the M1. C-25 gives the M1 for the 10 labelled vertices alone. Its earlier definition part does not explain this | Ask for some correct edges as well (C-3) |
| 5 | 24, against 21 and 23, reasons about Eulerian status | C-18 accepts "two vertices of odd degree" as the reason, although two odd vertices are what C-24 gives as the condition for semi-Eulerian. C-13 needs both connected and even for full marks | When the graph is not connected, ask for "not connected" as the reason. It is the only one that rules out both |
| 6 | 28 and 30, units | C-8 condones missing miles. C-23 needs a unit on the cost. One is a length and the other a cost, and nothing else explains it | Keep each chain's own rule. This belongs to networks (DB), so it can wait until that topic is built |
