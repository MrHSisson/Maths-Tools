# DA · Graphs: roadmap

Self-checked 24 Dec 2026; not independently approved. IDs: **C1** = Cambridge ch 1, **H1** = Hodder ch 1, **O12**, **O28** = Oxford (file pages), **C-n** = current exam entry n, **L-n** = legacy entry n, **(J)** = our own grouping or judgement.

## 1. Where the topic sits

AQA Discrete content of 7366 (AS) and 7367 (A level). DA1 language; DA2 Eulerian, semi-Eulerian and Hamiltonian properties; DA3 Euler's formula for connected planar graphs; DA4 Kuratowski (**A level only**); DA5 complete and bipartite graphs, adjacency matrices, complements; DA6 simple graphs, simple connected graphs, trees; DA7 isomorphism (**A level only**). DA1 names the words: vertex, edge, trail, cycle, connected, degree, subgraph, subdivision, multiple edge, loop.

The words and degree facts here carry into DB (spanning trees), DC (travelling salesman), DD (route inspection) (J).

## 2. The ideas in the order met

The order below follows the three books' common spine (C1, H1, O12 then O28) (J).

### 2.1 Language
Vertex, edge, adjacent, connected. A graph is only its connections: position, shape and crossings do not matter (C1 p3, O12 p2). Loop, multiple edge, **simple** = neither. Degree = number of edge ends at a vertex, also called order (H1 p4, O12 p3); a loop adds 2.
**Sum of degrees = 2 × edges**, so the number of odd vertices is even (C1 p5, O12 p4).
Walk (any route), trail (no edge twice), cycle (closed, no vertex twice). Both Hodder and Oxford add **path** (no vertex twice) and call a closed trail closed (H1 p2, O12 p12); Cambridge does not use "path" in this way (C1 p2).

### 2.2 Special graphs
- **Complete K(n):** every pair joined once; n(n−1)/2 edges; each degree n − 1.
- **Bipartite:** two sets, every edge between the sets. **K(m,n):** mn edges. Cambridge builds "simple" into the definition (C1 p7).
- **Tree:** simple connected with no cycle; n − 1 edges on n vertices; the fewest edges that connect n vertices.
- **Subgraph:** some of the vertices and edges. **Subdivision:** vertices of degree 2 inserted on edges.
- **Complement** (of a simple graph): same vertices, exactly the missing edges; together they make K(n).
- **Adjacency matrix:** entry = number of edges between the pair; symmetric; a loop is entered as 2 (C1 p8, H1 p10, O12 p5), so each row sum is a degree. In a directed graph a loop counts 1 and symmetry is lost (O12 p6; outside DA).

### 2.3 Traversing
- **Eulerian** (a closed trail using every edge): connected and every degree even.
- **Semi-Eulerian** (a trail using every edge, different ends): connected and exactly two odd vertices, which are the two ends.
- **Hamiltonian** (a cycle through every vertex): no degree test is given in the books. Current paper quotes Ore's theorem when it wants a proof (C-27).
- Connectivity is part of both Euler tests: two odd vertices in a disconnected graph is neither (C-18). H1 p5 and O12 p13 state the degree test without it.
- A vertex of degree 1 or a disconnected part rules out a Hamiltonian cycle; so does a single edge whose removal splits the graph (L-42, L-43), and unequal parts in a bipartite graph (L-48).

### 2.4 Planar graphs and Euler
Planar = can be redrawn with no crossings; the given drawing need not show it (C1 p16). Faces include the outside region.
**V − E + F = 2** for **connected planar** graphs. It cannot be applied by counting regions of a drawing that has crossings.
Oxford alone adds E ≤ 3V − 6 (and E ≤ 2V − 4 when bipartite) for simple connected planar graphs with V ≥ 3; the converse is false (O28 p5–6). These bounds are not in the AQA statements (J).

### 2.5 Kuratowski (A level)
A graph is non-planar **if and only if** it has a subgraph that is a subdivision of K5 or K(3,3). To show non-planar: exhibit the subgraph, naming the two parts or five vertices and any degree-2 vertices suppressed. To show planar: redraw it. K5 needs five vertices of degree at least 4; K(3,3) needs six of degree at least 3 (C1 p18). "Bipartite, so look for K(3,3), otherwise K5" (H1 p17) is a search hint, not a rule (J).

### 2.6 Isomorphism (A level)
Same structure: a one-to-one match of vertices keeping every adjacency. To **show** it, give the match (or identical matrices after reordering). To **disprove** it, give a property that differs (degree list, a cycle, which degrees are adjacent). **Equal degree lists prove nothing** (C1 p20, O28 p4, C-13).

## 3. Choosing a method (J)

| Given or asked | Reach for |
|---|---|
| degrees and edges, or "find x" | degree sum = 2E; parity; simple bounds 0 to n − 1; connected bounds at least 1 |
| V, E, F in an unknown | Euler's formula, solve, then **reject roots** (negative counts; Eulerian forces even degree) (C-4, C-11, C-21) |
| "which values of d or x are possible" | parity first, then simple, then connected (C-28, L-37, L-54) |
| Eulerian or not | list degrees, **and say whether connected** |
| Hamiltonian | write the cycle; to deny it find a leaf, a bridge, an isolated vertex or unequal parts |
| planar? | under A level: redraw, or find K5 / K(3,3) |
| isomorphic? | compare degree lists to reject; otherwise build a match |
| a context (rooms, people, states, tasks) | say what a vertex is and what an edge is; answer in the context |

## 4. How it is examined

Current 7366 entries: 31 in the supplied pack, of which C-8 and C-23 are spanning-tree questions (DB) and C-22 is mainly DB (J). Question kinds seen:
- **One-mark choose or circle:** fact recall and spot-the-graph (C-2, 5, 6, 7, 9, 10, 12, 14, 16, 17, 20, 26, 29, 30, 31).
- **Short calculate:** Euler with numbers (C-15, C-24).
- **Algebra in Euler's formula**, 4 to 7 marks, always ending in a rejection or a case list (C-4, C-11, C-19, C-21). This is where the reports find the discrimination.
- **Judge a claim** ("comment on validity"): C-4, C-13, C-24.
- **Model and draw:** bipartite assignments (C-3, C-25).
- **Prove or show**: non-planar (C-13, C-19), Hamiltonian by a quoted theorem (C-27), planar by redrawing (C-15).
- A long question joining DA with a linear-programming plot (C-28).

Legacy MD01 adds: K(n) facts "in terms of n" (L-8, L-21, L-23), fewest edges to add (L-15, L-16, L-38, L-51), counting Hamiltonian cycles (L-30, L-34, L-59), and contexts (L-49, L-52, L-55, L-57). These chains are older; the current pack shows fewer counting questions (J).

## 5. How students go wrong: short list

From the reports and the books' warnings:
1. "Eulerian" justified by even degrees only, with no mention of connected (C-13, under 10% said it).
2. "Simple" justified by only one of no loops / no multiple edges (C-13).
3. Equal degree lists taken as isomorphic, or a definite yes or no where only "may be" is true (C-13, L-57).
4. Using Euler's formula to argue non-planarity of a non-planar graph, or counting crossing regions (C-13 report).
5. Forming the Euler quadratic and then not justifying which root (C-4, C-11).
6. Forgetting that an edge contributes 2 to the degree sum (C-28).
7. Missing that a tree cannot contain a cycle when judging a claim (C-4).
8. Loose words: "odd vertices" for odd degree, "vertex" for edge (L-8, L-2 report).
9. Eulerian confused with Hamiltonian; complete with connected (C1 p6, p13; L-16).
10. For bipartite definitions, omitting that no edge joins two vertices of the same set (C-25).

## 6. Boundaries and cautions

- **Loops** in matrices: 2 in all three books.
- **Counting Hamiltonian cycles:** the books give (n−1)!/2 (direction ignored) (H1 p11); some old schemes count both directions (L-30, L-34) while another ignores reverses (L-59). State the convention.
- "Path" is used in the specification-era papers and schemes where the route repeats vertices (C-1). Say trail when edges may not repeat but vertices may.
- "Simple-connected" is AQA's compound for simple and connected.
- DA does not include colouring, shortest paths, directed graphs or counting of non-isomorphic trees, though the books go there (H1 p21, O12 p6).
- Exam and textbook answers need checking: see [catalogues §6](catalogues.md#6-printed-defects).
