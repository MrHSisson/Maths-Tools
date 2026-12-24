# DA Graphs: the combined textbook

Status: self-checked at synthesis; audit pending; not independently approved.

This is the readable account of the topic, put together from the specification, four textbook extracts and two exam packs. Lookup tables, counts and defects are in [catalogues.md](catalogues.md). Source codes (`C1`, `H1`, `O12`, `O28`, `C-n`, `L-n`) are explained there. **(J)** marks a judgement or grouping made here.

## 1. What the topic is

A graph is a set of points (vertices) and links between them (edges). Only which vertices are joined matters; where they are drawn does not (C1 p3, O12 p346). The topic asks students to name the parts of a graph, recognise special kinds of graph, decide whether a graph can be travelled in certain ways or drawn without crossings, and justify the decision.

| | AS | A level |
|---|---|---|
| Language, degrees (DA1) | yes | yes |
| Eulerian, semi-Eulerian, Hamiltonian (DA2) | yes | yes |
| Euler's formula (DA3) | yes | yes |
| Complete, bipartite, adjacency matrices, complement (DA5) | yes | yes |
| Simple, simple-connected, trees (DA6) | yes | yes |
| Kuratowski (DA4) | no | yes |
| Isomorphism (DA7) | no | yes |

One trap in the books: C1 badges its whole third section as second-year, but Euler's formula in it is AS.

The three textbook series start in different places. C1 and O12 begin with the parts of a drawing. H1 begins with journeys around a network. The order below follows C1 (J).

## 2. The ideas, in the order students meet them

### 2.1 Vertices, edges and drawings

- A **loop** joins a vertex to itself. **Multiple edges** join the same pair more than once (C1 p3, H1 p3).
- A **simple** graph has neither (C1 p3, H1 p3, O12 p346).
- A crossing of two lines with no dot is not a vertex. One graph can be drawn many ways (C1 p3, O12 p346).

### 2.2 Degree

- The **degree** of a vertex is the number of edge ends at it, so a loop counts 2 (H1 p4, O12 p347). Some sources say "order".
- The degrees add up to twice the number of edges (C1 p5, O12 p348). So the number of vertices of odd degree is even (C1 p5, O12 p357).
- In a **simple** graph on n vertices no degree exceeds n − 1. In a **connected** graph with at least two vertices none is 0. A question often needs one of these properties named as the reason (C-28(b)).
- These limits are what turn a list of unknown degrees into a small set of cases (L-12, L-37, L-40, C-28).

### 2.3 Moving around a graph

| Word | Meaning used in this folder |
|---|---|
| walk | any journey along edges (C1 p2, O12 p356) |
| trail | a walk that repeats no edge; it may revisit vertices (C1 p2, H1 p2) |
| cycle | a closed trail that repeats no other vertex (C1 p2, H1 p2) |
| path | usually a walk that repeats no vertex, but the sources disagree (below) |

A graph is **connected** when you can get from every vertex to every other (C1 p3, O12 p346).

The specification names trail and cycle, not walk or path. The word "path" is the weak one: H1 p2 allows no repeated vertex, O12 p356 allows a return to the start, and two exam questions use it for a trail that does repeat vertices (C-1(b)(ii), L-33(b)(iii)). Legacy papers also say "Eulerian cycle" for a closed trail that repeats vertices (L-8, L-31, L-33). Students have to read the intent (J).

### 2.4 Parts of graphs

- A **subgraph** is made from some of the vertices and edges; every kept edge keeps both ends (C1 p5, H1 p3).
- A **subdivision** puts new degree-2 vertices into edges. H1 p11 also counts the unchanged graph.

Removing and inserting are different moves: a subdivision that adds a vertex is in general not a subgraph of the original (H1 p11). Both ideas are needed for Kuratowski.

### 2.5 Special graphs

- **Simple-connected**: simple and connected (C1 p12).
- **Tree**: connected with no cycle (H1 p3, O12 p356), or equivalently a simple-connected graph with the fewest possible edges (C1 p12). A tree on n vertices has n − 1 edges. A connected graph with n − 1 edges on n vertices is a tree (J).
- **Complete graph** Kₙ: simple, every pair joined. n(n − 1)/2 edges, each degree n − 1 (C1 p6, H1 p10). Complete is stronger than connected (C1 p6).
- **Bipartite**: the vertices split into two sets with every edge running between the sets; there is **no edge inside a set**, and that clause is part of the definition (C-25(a) report). **K_{m,n}** joins every vertex of one set to every vertex of the other: mn edges. C1 requires a bipartite graph to be simple; the other books do not say so.

### 2.6 Matrices and complements

- The **adjacency matrix** records how many edges join each pair. It is symmetric for an undirected graph; a loop puts 2 on the diagonal (C1 pp.7-8, H1 pp.9-10).
- A simple graph is complete exactly when every entry off the diagonal is 1 (C-18(a)).
- The **complement** of a simple graph has the same vertices and exactly the missing edges (C1 p9, H1 p11, O12 p351). On the matrix, swap 0 and 1 away from the diagonal. C1 calls the set of missing edges the complement; the others call the resulting graph the complement.

### 2.7 Eulerian and semi-Eulerian graphs

- **Eulerian**: there is a closed trail using every edge once. This happens when the graph is **connected** and no vertex has odd degree (C1 p12).
- **Semi-Eulerian**: there is a trail using every edge once that ends somewhere else. This happens when the graph is **connected** with **exactly two** odd vertices, which are its ends.
- Otherwise the graph is neither.

Both conditions are needed. Some printed statements drop "connected" (H1 p5, O12 p357), and examiners report that most students drop it too (C-13(a)(ii)). A disconnected graph with two odd vertices is neither (C-18(b)).

"Traversable" is not safe: C1 includes semi-Eulerian graphs, O12 does not.

### 2.8 Hamiltonian graphs

- A **Hamiltonian cycle** visits every vertex exactly once and returns. A graph with one is Hamiltonian (C1 p13, H1 p5).
- The contrast with Eulerian: Eulerian is about every **edge**, Hamiltonian about every **vertex**. Reports say students confuse them (L-15, L-16, L-53).
- There is no degree test of the Eulerian kind (J). To show a graph is Hamiltonian, write a cycle. **Ore's theorem** gives a sufficient condition: simple, n ≥ 3, and every pair of non-adjacent vertices has degree sum at least n. The one exam use states it in the question (C-27(c)).
- To show a graph is not Hamiltonian, argue from the structure: a vertex of degree 0 or 1 (L-43), or a single edge whose removal disconnects the graph (L-42). "No cycle visits all vertices" only repeats the claim (L-42 report).
- Kₙ has (n − 1)!/2 different cycles for n ≥ 3 if a cycle and its reverse count once, and (n − 1)! if not. The sources use both (H1 E1.6 and L-59 against L-30 and L-34).

### 2.9 Planar graphs and Euler's formula

- A graph is **planar** if it can be drawn with no edges crossing. It need not be drawn that way to be planar (C1 p16).
- For a **connected planar** graph drawn without crossings, v − e + f = 2, where f counts the faces **including the outside one**.
- Loops and multiple edges do not break the formula; disconnection does.
- To show a graph is planar, redraw it with no crossings (C-15(b)).

Twelve current entries use the formula. Four of them run it backwards (C-4, C-11, C-19, C-21): v, e and f are given as expressions, the formula becomes an equation, and a second fact rejects unwanted values: counts and unknowns must be positive (C-4, C-19), or an Eulerian graph forces an even degree (C-11, C-21).

### 2.10 Kuratowski's theorem (A level)

A finite graph is **non-planar** exactly when it has a subgraph that is a subdivision of K₅ or K_{3,3}; either graph itself counts (C1 p18, H1 pp.17-18, O28 p860).

- To show non-planarity: name the subgraph, say which theorem, conclude.
- K_{3,3} shows as two groups of three with all nine links; K₅ as five vertices each linked to the other four. In both, any link may run through extra degree-2 vertices, provided the links share nothing else (J).
- A bipartite graph contains no K₅ itself but can contain a subdivision of it, so "bipartite, so only look for K_{3,3}" is not safe (H1-D8).
- Failing to find a subgraph does not show planarity: draw it (J).
- Counting faces does not prove non-planarity: it was the commonest zero-mark attempt (C-13(c) report). The count f only has a meaning for a planar drawing (J).

### 2.11 Isomorphism (A level)

Two graphs are **isomorphic** when their vertices can be matched so that pairs are joined in one exactly when the matched pairs are joined in the other (C1 pp.19-20, H1 p13, O28 p857).

- To show it: give the matching.
- To disprove it: find one property the matching would have to keep and that differs: vertex count, edge count, degrees, which degrees are next to which, a triangle against a 4-cycle (O28 Ex28.1A Q7).
- **Equal degrees do not prove isomorphism** (C1 p20; O28 p858; C-13(b)).

## 3. Choosing a method (J)

| The question asks | Start with | Watch for |
|---|---|---|
| Eulerian, semi-Eulerian or neither | is it connected, then count odd vertices | connectivity first |
| Is it Hamiltonian | try to write a cycle; look for a degree-1 vertex or a bridge | no simple degree test |
| Can it have these degrees | degree sum is even; then the limits for simple or connected | then draw one |
| How many edges, vertices or faces | degree sum, Kₙ or K_{m,n} counts, tree size, Euler | Euler needs connected and planar |
| Is it planar | redraw it; if that fails, look for K₅ or K_{3,3} (A level) | a crossing drawing proves nothing |
| Are these isomorphic | compare counts and degrees, then build or rule out a matching | equal degrees only permit it |
| Make it connected, Eulerian or Hamiltonian | count components and odd vertices | simple or not changes the answer (L-38) |
| Is a claim right | state the condition, apply it to this graph, conclude | all three steps are wanted (C-24(b)) |

## 4. How it is examined

No mark-by-mark chains are in this folder yet (chains.md, to be written later). The entry records give each part's scheme.

**Current pack** (31 entries, 119 marks; reports for 21; series, year and level are not printed).

- Fifteen entries (16 marks) are objective items: each part applies one fact once, answered by circling or ticking.
- Longer entries run a chain: several properties of one graph in turn (C-13), Euler's formula into an equation, with drawings or claims around it (C-4, C-11), or a matrix into completeness, status and complement (C-18).
- Claims to be judged recur: C-1(b), C-4(b)(ii), C-4(c)(ii), C-13(b), C-24(b).
- "Fully justify your answer" is printed on pp.8, 12, 13 (twice) and 17 of the question pack.
- The pack also holds neighbouring work: linear programming leading into degrees (C-28) and spanning trees on networks (C-8, C-22, C-23).

**Legacy pack** (59 entries, 424 marks; reports for 52). It is older style; 16 of its 59 entries are networks work (families F14 to F16). Its graph questions lean on counting in terms of n (L-8, L-23), adding the fewest edges (L-15, L-16, L-38, L-51), building a graph from a rule or story and then testing it (L-41, L-48, L-53, L-57), and definitions asked outright (L-33(a), L-34(a), L-59(a)).

The families, with every entry placed, are in [catalogues.md section 6](catalogues.md).

## 5. How students go wrong

All from examiner reports unless marked; entry-by-entry table in [catalogues.md section 8](catalogues.md).

1. **One half of a two-part condition.** Connected left out of "Eulerian" (C-13(a)(ii)); only loops or only multiple edges checked for "simple" (C-13(a)(i)); the within-set clause left out of "bipartite" (C-25(a)).
2. **The property is not named.** A bound is stated without saying it comes from simple or connected (C-28(b)); "odd vertices" instead of vertices of odd order (L-8).
3. **Necessary taken as sufficient.** Equal degrees read as isomorphism (C-13(b), L-57(b)).
4. **Fact noticed but not linked to the conclusion.** A cycle is seen but not used to rule out a tree (C-4(c)(ii)).
5. **Degree sum not used.** (C-28(c)(i).)
6. **Vertex and edge ideas swapped.** Eulerian with Hamiltonian (L-15, L-16, L-53); naming a vertex when an edge is asked (L-2, L-3, L-6).
7. **Drawings that miss a condition.** Too many or too few edges (C-28(c)(ii)), a doubled edge in a "simple" graph (L-11(b)), no vertex dots (C-4(b)(i)).
8. **Roots not rejected**, or rejected for a wrong reason (C-4(a), C-11(b)).

## 6. Points the sources leave open

- Whether an unqualified "graph" may have multiple edges: the schemes of L-13 and L-30 assume so, and their answers depend on it.
- Whether a cycle and its reverse count once (2.8).
- "Path" and "traversable" each have two meanings (2.3, 2.7).
- Several printed figures and matrices do not match what is claimed of them ([catalogues.md section 9](catalogues.md)).

## 7. Neighbouring topics (J)

- **Networks (DB1-DB5, spec p28):** weights on edges, spanning trees, route inspection, travelling salesperson. Route inspection rests on the odd-vertex ideas here.
- **Bipartite graphs** also serve allocation problems; the current pack uses them that way by reasoning (C-3, C-25).
- **Decision linear programming** feeds one current question (C-28).
- **Algebra:** quadratics and inequalities in integers carry the harder Euler and degree questions.
