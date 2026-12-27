# DA Graphs: the combined textbook

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

This is the readable account of the topic, put together from the specification, four textbook extracts and two exam packs. Lookup tables, counts and defects are in [catalogues.md](catalogues.md). Source codes (`C1`, `H1`, `O12`, `O28`, `C-n`, `L-n`) are explained there. **(J)** marks a judgement or grouping made here.

## 1. What the topic is

A graph is a set of points (vertices) and links between them (edges). Only which vertices are joined, and by how many edges, matters; where they are drawn does not (J; C1 p3 and O12 p346 speak only of which are joined). The topic asks students to name the parts of a graph, recognise special kinds of graph, decide whether a graph can be travelled in certain ways or drawn without crossings, and justify the decision.

| | AS | A level |
|---|---|---|
| Language, degrees (DA1) | yes | yes |
| Eulerian, semi-Eulerian, Hamiltonian (DA2) | yes | yes |
| Euler's formula (DA3) | yes | yes |
| Complete, bipartite, adjacency matrices, complement (DA5) | yes | yes |
| Simple, simple-connected, trees (DA6) | yes | yes |
| Kuratowski (DA4) | no | yes |
| Isomorphism (DA7) | no | yes |

C1's opening page says A level adds planarity and isomorphism. In its third section the second-year badge starts only at the Kuratowski paragraph (p18): Euler's formula for connected planar graphs, on the pages before, is not badged and is AS (DA3).

The three textbook series start in different places. C1 and O12 begin with the parts of a drawing. H1 opens with a drawing puzzle, takes vertex and edge from a network of towns, and moves straight on to walks and trails (pp.1-2). The order below follows C1 (J).

## 2. The ideas, in the order students meet them

### 2.1 Vertices, edges and drawings

- A **loop** joins a vertex to itself. **Multiple edges** join the same pair more than once (C1 p3, H1 p3).
- A **simple** graph has neither (C1 p3, H1 p3, O12 p346).
- A crossing of two lines with no dot is not a vertex. One graph can be drawn many ways (C1 p3, O12 p346).

### 2.2 Degree

- The **degree** of a vertex is the number of edge ends at it, so a loop counts 2 (H1 p4, O12 p347). Some sources say "order".
- The degrees add up to twice the number of edges (C1 p5, O12 p348). So the number of vertices of odd degree is even (C1 p5, O12 p357).
- In a **simple** graph on n vertices no degree exceeds n − 1. In a **connected** graph with at least two vertices none is 0. C-28(b) needs one of these properties named as the reason.
- These limits are what turn a list of unknown degrees into a small set of cases (L-12, L-37, L-40, C-28).

### 2.3 Moving around a graph

| Word | Meaning used in this folder |
|---|---|
| walk | any journey along edges (C1 p2, O12 p356) |
| trail | a walk that repeats no edge; it may revisit vertices (C1 p2, H1 p2) |
| cycle | a closed trail that repeats no other vertex (C1 p2, H1 p2) |
| path | usually a walk that repeats no vertex, but the sources disagree (below) |

A graph is **connected** when you can get from every vertex to every other (C1 p3, O12 p346).

The specification names trail and cycle, not walk or path. The word "path" is the weak one: H1 p2 allows no repeated vertex, O12 p356 allows a return to the start, and two exam questions use it for a trail that does repeat vertices (C-1(b)(ii), L-33(b)(iii)). Legacy papers also say "Eulerian cycle" for a closed trail that repeats vertices (L-8, L-22, L-31, L-33). Students have to read the intent (J).

### 2.4 Parts of graphs

- A **subgraph** is made from some of the vertices and edges; every kept edge keeps both ends (C1 p5, H1 p3).
- A **subdivision** puts new degree-2 vertices into edges. H1 p11 also counts the unchanged graph.

Removing and inserting are different moves (H1 p11 contrasts them): a subdivision that adds a vertex is never a subgraph of the original, which has too few vertices (J). Both ideas are needed for Kuratowski.

### 2.5 Special graphs

- **Simple-connected**: simple and connected (C1 p12).
- **Tree**: connected with no cycle (H1 p3, O12 p356), or equivalently a simple-connected graph with the fewest possible edges (C1 p12). A tree on n vertices has n − 1 edges. A connected graph with n − 1 edges on n vertices is a tree (J).
- **Complete graph** Kₙ: simple, every pair joined. n(n − 1)/2 edges, each degree n − 1 (C1 p6, H1 p10). Complete is stronger than connected (C1 p6).
- **Bipartite**: the vertices split into two sets with every edge running between the sets; there is **no edge inside a set**, and that clause is part of the definition (C-25(a) report). **$K_{m,n}$** joins every vertex of one set to every vertex of the other exactly once: mn edges. C1 requires a bipartite graph to be simple; the other books do not say so.
- Every cycle in a bipartite graph has an even number of edges, because each step crosses from one set to the other (J; examined at L-48(c)). So a bipartite graph with a Hamiltonian cycle has two sets of the same size (L-48(d) is a case with sets of 3 and 4).

### 2.6 Matrices and complements

- The **adjacency matrix** records how many edges join each pair. In the full form the rows and the columns are both the vertices; for an undirected graph it is symmetric and an undirected loop puts 2 on the diagonal (C1 pp.7-8, H1 pp.9-10). For a directed graph the entry counts the arcs from the row vertex to the column vertex, and a directed loop puts 1 (O12 p350). An unsymmetrical full table means direction, but a symmetrical one does not rule it out: a two-way road drawn as one arc each way (L-35(a)(iii)) gives equal entries. H1 p9 and O12 p350 are worded as if direction always breaks the symmetry.
- A bipartite graph also has a **reduced** form: one set labels the rows and the other the columns. It need not be square or symmetric, and an unsymmetrical reduced table does not mean the graph is directed (O12 pp.350, 353). L-1, L-4, L-5, L-9 and L-26 call this table an adjacency matrix.
- A simple graph is complete exactly when every entry off the diagonal of the full matrix is 1 (C-18(a)).
- The **complement** of a simple graph has the same vertices and exactly the missing edges (C1 p9, H1 p11, O12 p351). On the full matrix, swap 0 and 1 away from the diagonal. C1 calls the set of missing edges the complement; the others call the resulting graph the complement.

### 2.7 Eulerian and semi-Eulerian graphs

- **Eulerian**: the graph is **connected** and has a closed trail using every edge once. A connected graph has one exactly when no vertex has odd degree (C1 p12).
- **Semi-Eulerian**: the graph is **connected** and has a trail using every edge once that ends somewhere else. A connected graph has one exactly when **exactly two** vertices are odd; they are the ends.
- Otherwise the graph is neither.

C1 puts connectedness inside its definition; H1 p5 and O28 p856 define Eulerian by the closed trail and do not say connected. A closed trail using every edge can exist in a disconnected graph when the other parts are isolated vertices (the graph of C1 MP9), so the word connected belongs in the definition (J).

Both conditions are needed. Some printed statements drop "connected" (H1 p5, O12 p357), and examiners report that most students drop it too (C-13(a)(ii)). A disconnected graph with two odd vertices is neither (C-18(b)).

"Traversable" is not safe: C1 includes semi-Eulerian graphs, O12 does not.

### 2.8 Hamiltonian graphs

- A **Hamiltonian cycle** visits every vertex exactly once and returns. A graph with one is Hamiltonian (C1 p13, H1 p5).
- The contrast with Eulerian: Eulerian is about every **edge**, Hamiltonian about every **vertex**. Reports say students confuse them (L-15, L-16, L-53).
- There is no degree test of the Eulerian kind (J). To show a graph is Hamiltonian, write a cycle. **Ore's theorem** gives a sufficient condition: simple, n ≥ 3, and every pair of non-adjacent vertices has degree sum at least n. The one exam use states it in the question (C-27(c)).
- To show a graph is not Hamiltonian, argue from its structure (J grouping). No Hamiltonian cycle can exist when there is: a vertex of degree 0 or 1 (L-43); an edge whose removal disconnects the graph (L-42); a vertex whose removal disconnects the graph (L-47(c)(ii), after two edges are deleted; graph E of L-39; two triangles sharing a vertex, the example recorded for C1 Ex1B Q8 and O12 Ex12.2A Q4); or a bipartite graph whose two sets differ in size (L-48(d)). Where none of these applies, use the fact that a cycle takes exactly two edges at each vertex, so both edges at a degree-2 vertex are forced (J). "No cycle visits all vertices" only repeats the claim (L-42 report).
- Kₙ has (n − 1)!/2 different Hamiltonian cycles for n ≥ 3 if a cycle and its reverse count once, and (n − 1)! if not. The sources use both (H1 E1.6 and L-59 against L-30 and L-34).

### 2.9 Planar graphs and Euler's formula

- A graph is **planar** if it can be drawn with no edges crossing. It need not be drawn that way to be planar (C1 p16).
- For a **connected planar** graph drawn without crossings, v − e + f = 2, where f counts the faces **including the outside one**.
- Loops and multiple edges do not break the formula; disconnection does.
- To show a graph is planar, redraw it with no crossings (C-15(b)). At A level a written Kuratowski argument also shows it (2.10).
- One way to redraw (H1 E1.3 pp.7-8, Ex1.2 Q6 p9): find a Hamiltonian cycle, draw it as the outline, then place every other edge inside or outside it without crossing. It needs a Hamiltonian cycle. If no such split exists the graph is not planar (J), but at A level non-planarity is argued with Kuratowski (2.10).
- While drawing, edges to degree-1 vertices, multiple edges and loops can be set aside and added back afterwards (O28 p859).

Twelve current entries use the formula. Four of them run it backwards (C-4, C-11, C-19, C-21): v, e and f are given as expressions, the formula becomes an equation, and a second fact rejects unwanted values: counts and unknowns must be positive (C-4, C-19), or an Eulerian graph forces an even degree (C-11, C-21).

### 2.10 Kuratowski's theorem (A level)

A finite graph is **non-planar** exactly when it has a subgraph that is a subdivision of K₅ or $K_{3,3}$; either graph itself counts (C1 p18, H1 pp.17-18, O28 p860).

- To show non-planarity: name the subgraph, say which theorem, conclude.
- $K_{3,3}$ shows as two groups of three with all nine links; K₅ as five vertices each linked to the other four. In both, any link may run through extra vertices, provided the links share nothing else. Those vertices have degree 2 in the subgraph; in the whole graph they may have higher degree (J).
- To show planarity by Kuratowski (the books ask for this: C1 WE1.23a and Ex1C Q11a, H1 E1.11, where one of the two graphs is in fact non-planar, and Ex1.5), show that neither kind of subdivision can be there. A subdivision of K₅ needs at least 10 edges and five vertices of degree 4 or more. A subdivision of $K_{3,3}$ needs at least 9 edges and six vertices of degree 3 or more. If both are ruled out on these grounds, the graph is planar (J).
- When counting does not rule one out, checking only whether K₅ or $K_{3,3}$ is itself a subgraph is **not enough**, because a subdivision may be there (K₃,₃ with one edge subdivided is an example). First delete loops and all but one of each set of multiple edges. Removing a degree-2 vertex and joining its two neighbours does not change whether a graph is planar (C1 p18 advises removing such vertices; keep one edge if the neighbours were already joined), so repeat this while degree-2 vertices remain. If exactly six vertices are then left, test for **both** K₅ and $K_{3,3}$ as subgraphs: the graph is planar if neither is there and non-planar if either is (J, checked by script on simple six-vertex graphs with no degree-2 vertex). For example, K₅ with one pendant edge leaves six vertices with no $K_{3,3}$ and is non-planar through K₅. If five or fewer are left, the graph is non-planar only if it is K₅. If more than six are left, draw the graph without crossings, or rule out the subdivisions vertex by vertex (J).
- The printed solution of H1 E1.11 calls a non-planar graph planar (H1-D10): its first graph contains $K_{3,3}$ directly, on {A, C, E} and {B, D, F}, and the book missed it. C1 WE1.23a is complete: its degree count rules out K₅, and after one reduction six vertices remain, where a $K_{3,3}$ subdivision could only be $K_{3,3}$ itself (J).
- A bipartite graph contains no K₅ itself but can contain a subdivision of it, so "bipartite, so only look for $K_{3,3}$" is not safe (H1-D8). The reverse shortcut fails too: $K_{3,3}$ with one extra edge inside a set is not bipartite, is non-planar and contains no subdivision of K₅ (J).
- **Ruling out $K_{3,3}$ vertex by vertex** (the owner's method, (J); not from any of the books):
  1. Only a vertex of degree 3 or more can be one of the six main vertices (the three in each group). With fewer than six such vertices there is no $K_{3,3}$ subdivision.
  2. Take one candidate and assume it is a main vertex. Follow where the three opposite vertices, and then the other two on its own side, would have to be. A vertex of degree 4 or more has several choices of three edges; cover them all.
  3. If every way ends in a contradiction, cross the vertex off the list of candidates.
  4. Stop when fewer than six candidates remain: there is no $K_{3,3}$ subdivision.
  5. Rule out K₅ separately. This is immediate with fewer than five vertices of degree 4 or more. With five or more, this method gives no test for K₅ (for example the octahedron: six vertices of degree 4, 12 edges, planar): draw the graph, or use the six-vertex test above where exactly six vertices are left.
- **Limits of that method** (J, checked by script). Taking three neighbours of the vertex as the opposite group only rules out an exact $K_{3,3}$, with nine direct edges. In a subdivision the opposite vertices may lie further along paths: put one extra vertex in one edge of $K_{3,3}$ (7 vertices, 10 edges) and the neighbour test fails at every vertex, yet the graph is non-planar. So step 2 must follow the paths, not just the edges. A crossed-off vertex may still lie on a path, so it stays in the graph: give the extra vertex of that example one pendant edge; it now has degree 3 and is a main vertex of no subdivision, but deleting it leaves a planar graph.
- Failing to spot a subgraph by eye does not show planarity (J).
- Counting the faces of your own drawing of a graph does not prove non-planarity: it was the commonest zero-mark attempt (C-13(c) report), and the count f only has a meaning for a planar drawing (J). The **edge bound** is different and does prove it: a simple connected planar graph with V ≥ 3 has E ≤ 3V − 6 (if also bipartite, E ≤ 2V − 4), so a graph that breaks the bound is non-planar; meeting it proves nothing (O28 pp.859-862; catalogues F-18). This is beyond the DA wording (J): no scheme in either pack lists it, and the C-19(b) scheme uses Kuratowski. C-13's graph, 14 edges on 8 vertices, does not break it.

### 2.11 Isomorphism (A level)

Two graphs are **isomorphic** when their vertices can be matched so that every pair is joined by the **same number** of edges as the matched pair, and every vertex has the same number of loops as its match (J). Only O28 p857 spells out a test by adjacency alone (an edge in one matched by an edge in the other), and that is enough for simple graphs only. C1 p19 (the same structure) and H1 p13 (connected in the same way) are informal descriptions. The two graphs of C1 Ex1C Q5 have the same degrees, and match if repeated edges are ignored, yet they are not isomorphic.

- To show it: give the matching.
- To disprove it: find one property the matching would have to keep and that differs: vertex count, edge count, degrees, the number of edges between a matched pair or of loops at a vertex (C1 Ex1C Q5), which degrees are next to which, a triangle against a 4-cycle (O28 Ex28.1A Q7).
- **Equal degrees do not prove isomorphism** (C1 p20; O28 p858; C-13(b)).

## 3. Choosing a method (J)

| The question asks | Start with | Watch for |
|---|---|---|
| Eulerian, semi-Eulerian or neither | is it connected, then count odd vertices | connectivity first |
| Is it Hamiltonian | try to write a cycle; if none, look for a vertex of degree 0 or 1, a bridge, a cut vertex, or unequal sets in a bipartite graph | no degree test unless the question gives one (Ore, C-27(c)) |
| Can it have these degrees | degree sum is even; then the limits for simple or connected | passing both is not enough, so draw one: in a simple graph on n vertices each vertex of degree n − 1 joins all the others, so k such vertices force every other vertex to have degree at least k (degrees 1, 3, 3, 3 fail, C1 MP5) |
| How many edges, vertices or faces | degree sum, Kₙ or $K_{m,n}$ counts, tree size, Euler | Euler needs connected and planar |
| Is it planar | redraw it (2.9); at A level look for a subdivision of K₅ or $K_{3,3}$, or rule both out: by counting edges and degrees, and when counting is not enough by removing degree-2 vertices and, if exactly six are left, testing them for both; vertex by vertex rules out only $K_{3,3}$ (2.10) | a crossing drawing proves nothing; counting alone does not always settle it; a broken edge bound does rule planarity out (2.10) |
| Are these isomorphic | compare counts, degrees and numbers of repeated edges, then build or rule out a matching | equal degrees only permit it |
| Make it connected, Eulerian, Hamiltonian or a tree by adding or removing edges; a least or greatest number | count the components **first**, for every target, then the odd vertices (3.2) | what is allowed (simple or not) can change the answer (L-13, L-38) |
| Is a claim right | test what is claimed on this graph, then give the verdict | what earns the marks differs by entry: compare C-1(b)(i), C-4(b)(ii) and C-24(b) |

### 3.1 How to show a property, and how to rule it out (J)

A mathematical guide gathered from the ideas above, not a marking rule. For what a scheme credited, read the entry.

| Property | To show it | To rule it out |
|---|---|---|
| Connected | every vertex can be reached from any one vertex | a vertex or group with no edge to the rest |
| Simple | no loops **and** no multiple edges | one loop, or one repeated edge |
| Simple-connected | simple and connected, both | fail either one |
| Tree | connected with no cycle, or connected with n − 1 edges on n vertices | a cycle, disconnected, or an edge count other than n − 1 |
| Complete | simple with every pair joined; full matrix 1 everywhere off the diagonal, 0 on it | one missing pair, a loop or a repeated edge |
| Bipartite | give two sets with no edge inside either | a cycle with an odd number of edges |
| Eulerian | connected and no odd vertex; or, in a connected graph, write a closed trail using every edge once | disconnected, or any odd vertex |
| Semi-Eulerian | connected and exactly two odd vertices; or, in a connected graph, write a trail using every edge once that ends elsewhere (C-1(b)(ii) asks for one) | disconnected, or a number of odd vertices other than two |
| Hamiltonian | write a cycle through every vertex once, or use Ore if the question gives it | degree 0 or 1; a bridge; a cut vertex; bipartite with unequal sets; forced edges that cannot be completed (2.8) |
| Planar | draw it with no crossings; A level: rule out both subdivisions, by counting, or, after removing degree-2 vertices, by testing for both if exactly six are left; vertex by vertex rules out only $K_{3,3}$ (2.10) | A level: a subgraph that is a subdivision of K₅ or $K_{3,3}$; counting the faces of a drawing does not work, a broken edge bound does (2.10) |
| Isomorphic (A level) | give the matching; numbers of edges and loops must agree | one property that differs (2.11); equal degrees settle nothing |

### 3.2 Adding or removing edges; least and greatest numbers (J)

Worked out here and checked by script on small graphs; not taken from a book or a scheme. First settle what the graph may have (simple, multiple edges, loops) and **count the components**, then the odd vertices. The result must meet every condition of the target.

**Adding edges.** k is the number of components.

| Target | Fewest edges to add | Cautions |
|---|---|---|
| Connected | k − 1 | each new edge joins two separate parts |
| Eulerian, multiple edges allowed | k = 1: half the number of odd vertices. k ≥ 2: add up, over the parts, half the odd vertices in each, counting never less than 1 for a part | the new edges must join the parts **and** leave every degree even (L-15: 4; L-16: 3; L-38 and L-51: 2) |
| Eulerian, must stay simple | no rule given here | may need more (L-38: 4, not 2), or be impossible (K₄ has no edge left to add) |
| Semi-Eulerian, multiple edges allowed | one fewer than for Eulerian; one if the graph is already Eulerian | L-38: 1 |
| Hamiltonian (at least 3 vertices) | k ≥ 2: at least k, and exactly k when each part has a path through all its vertices (join the paths end to end into a ring). k = 1: none if there is a Hamiltonian cycle; one if there is a path through all vertices but no cycle; otherwise at least two | degree-1 vertices, bridges and cut vertices show what is still in the way (L-15: 4; L-16: 3; L-38 and L-51: 2) |
| Tree | a graph with no cycle: k − 1 | a cycle cannot be removed by adding |

**Removing edges.**

- Never connects a disconnected graph, and never makes a graph Hamiltonian (removing a vertex can: H1 Activity 1.2).
- Eulerian or semi-Eulerian: each removed edge changes the degree at both its ends; what is left must have no odd vertex (or two) and still be connected (L-42(c)(i)).
- Tree: a connected graph with n vertices and e edges loses e − n + 1 edges, each time one on a cycle. With k parts, cut the cycles and then add k − 1 edges.
- Simple: delete the loops and all but one of each set of multiple edges; connectedness is unchanged.
- Planar: adding never helps. Edges must be removed until no subdivision of K₅ or $K_{3,3}$ is left. No entry in either pack asks for this.

**Least and greatest numbers.**

- Edges on n vertices: connected needs at least n − 1 (C-2, L-19(a)(ii)); simple allows at most n(n − 1)/2; simple and planar with n ≥ 3 at most 3n − 6 (the bound is O28 p859; C1 WE1.20 has 12 on six vertices).
- A closed route covering every edge is at least the total of all the lengths; a Hamiltonian cycle on n vertices is at least the n shortest (L-22).
- Minimum spanning tree from a list of lengths, graph to be chosen. Least: the n − 1 shortest, drawn as the tree. Greatest: it depends on what is allowed. A spanning tree is a minimum one exactly when every other edge is at least as long as each tree edge on the path between its ends. In a simple graph the two shortest lengths are always used; with multiple edges but no loops only the shortest is sure; with loops none is. For L-13 the greatest is 46 if simple, 60 with multiple edges and no loops (the scheme), 65 with loops.

## 4. How it is examined

Mark-by-mark chains are in [chains.md](chains.md), loosely grouped in [styles.md](styles.md). The entry records give each part's scheme.

**Current pack** (31 entries, 119 marks; reports for 21; series, year and level are not printed).

- Fifteen entries (16 marks) are objective items, answered by circling or ticking. Some apply one fact; others combine or compare properties (C-9, C-10, C-16, C-20, C-31).
- Longer entries run a chain: several properties of one graph in turn (C-13), Euler's formula into an equation, with drawings or claims around it (C-4, C-11), or a matrix into completeness, status and complement (C-18).
- Printed claims to be judged or explained recur: C-1(b), C-4(b)(ii), C-4(c)(ii), C-13(a)(ii), C-24(b). C-13(b) asks for a comment.
- "Fully justify your answer" is printed on pp.8, 12, 13 (twice) and 17 of the question pack.
- The pack also holds neighbouring work: linear programming leading into degrees (C-28) and spanning trees on networks (C-8, C-22, C-23).

**Legacy pack** (59 entries, 424 marks; reports for 52). It is older style; 16 of its 59 entries are networks work (families F14 to F16). Its graph questions lean on counting in terms of n (L-8, L-23), adding the fewest edges (L-15, L-16, L-38, L-51), building a graph from a rule or story and then testing it (L-41, L-48, L-53, L-57), and definitions asked outright (L-33(a), L-34(a), L-59(a)). The current pack asks for one too (the bipartite definition, C-25(a)).

The families, with every entry placed, are in [catalogues.md section 6](catalogues.md).

## 5. How students go wrong

All from examiner reports unless marked; entry-by-entry table in [catalogues.md section 8](catalogues.md).

1. **One half of a two-part condition.** Connected left out of "Eulerian" (C-13(a)(ii)); only loops or only multiple edges checked for "simple" (C-13(a)(i)); the within-set clause left out of "bipartite" (C-25(a)).
2. **The property is not named.** A bound is stated without saying it comes from simple or connected (C-28(b)). On L-8(b)(ii), where the oddness of each degree had to be stated, the report criticises "odd vertices"; other legacy schemes give the mark for that phrase (L-18(a), L-20(a), L-24(a)(i), L-31(a)(ii), L-33(b)(i)).
3. **Necessary taken as sufficient.** Equal degrees read as isomorphism (C-13(b), L-57(b)).
4. **Fact noticed but not linked to the conclusion.** A cycle is seen but not used to rule out a tree (C-4(c)(ii)).
5. **Degree sum not used.** (C-28(c)(i).)
6. **Vertex and edge ideas swapped.** Eulerian with Hamiltonian (L-15, L-16, L-53); naming a vertex when an edge is asked (L-2, L-3, L-6).
7. **Drawings that miss a condition.** Too many or too few edges (C-28(c)(ii)), a doubled edge in a "simple" graph (L-11(b)), no vertex dots (C-4(b)(i)).
8. **Roots not rejected**, or rejected for a wrong reason (C-4(a), C-11(b)).
9. **Part of the task missed.** The second allocation not found (C-3(b)). On C-25(b)(iii) the leftover bipartite graph was drawn instead of the two one-to-one assignments.
10. **A harder term.** The report suggests "simple-connected" was more demanding than "tree" (C-14(b)).

## 6. Points the sources leave open

- Whether an unqualified "graph" may be non-simple (loops or multiple edges). C-11(a) forces it: two vertices with degree sum 6 cannot form a simple graph. Its scheme draws a triple edge; one edge with a loop at each end also fits. L-13 and L-30 do not say either. The L-13(b) scheme maximum of 60 holds with multiple edges and no loops. L-13(c) and L-30(c) need a graph that is not simple, and loops with no repeated edge are enough.
- Whether a cycle and its reverse count once (2.8).
- "Path" and "traversable" each have two meanings (2.3, 2.7).
- Several printed figures and matrices do not match what is claimed of them ([catalogues.md section 9](catalogues.md)).

## 7. Neighbouring topics (J)

- **Networks (DB1-DB5, spec p28):** weights on edges, spanning trees, route inspection, travelling salesperson. Route inspection rests on the odd-vertex ideas here.
- **Bipartite graphs** also serve allocation problems; the current pack uses them that way by reasoning (C-3, C-25).
- **Decision linear programming** feeds one current question (C-28).
- **Algebra:** quadratics and inequalities in integers carry the harder Euler and degree questions.
