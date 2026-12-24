# DA · Graphs: catalogues

Lookup layer. IDs as in [roadmap.md](roadmap.md). Self-checked, not independently approved.

## 1. Where each book starts, and its order

| Book | Order | Distinctive |
|---|---|---|
| C1 (27 pp) | language → traversability and trees → planarity, Kuratowski (Y2), isomorphism | "Common error" boxes; theory stated as key points; mixed practice with an AQA past item |
| H1 (21 pp) | routes (Königsberg-style town) → Eulerian, Hamiltonian, planar → matrices, K graphs, complement, subdivision → isomorphism → Kuratowski with partial proof | planarity by "Hamiltonian cycle first, then add edges" (p7–8); greedy colouring and Ramsey beyond the specification |
| O12 (15 pp) | graphs, matrices, networks → traversability; introduces networks and triangle inequality | floor-plan "circulation graph"; directed matrices |
| O28 (9 pp, A level) | recap → complement, isomorphism → Euler, E ≤ 3V − 6, Kuratowski | E bounds only here; self-complementary and complement-connectivity proofs |

## 2. Vocabulary and notation

| Term | Meaning as used | Variants |
|---|---|---|
| graph, vertex, edge | | node, arc for networks (O12 p7) |
| degree | edge ends at a vertex; loop 2 | order (H1 p4, O12 p3) |
| walk / trail / cycle | any route / no edge twice / closed, no vertex twice | path = no vertex twice (H1, O12); closed trail (H1, O12) |
| simple | no loops, no multiple edges | "simple-connected" (AQA) |
| tree | simple connected, no cycle | spanning tree = tree subgraph on all vertices |
| Eulerian / semi-Eulerian | closed / open trail on every edge | traversable, semi-traversable (C1 p12, O12 p12) |
| Hamiltonian cycle | cycle through every vertex | tour (H1, O12) |
| faces | regions of a plane drawing, outer included | infinite face |
| K(n), K(m,n) | complete; complete bipartite | |
| complement G′ | missing edges on the same vertices | Ḡ (O28 p3); inverse (H1 p11) |
| subdivision | degree-2 vertices inserted | zero insertions counts (H1, O28) |
| adjacency matrix | entries count edges; loop 2 | incidence matrix (H1 p9, a misnomer there) |
| loop (L-32) | | used by an old scheme to mean a cycle |

## 3. Formulae and facts, with conditions

| Fact | Condition | Where |
|---|---|---|
| Σ degrees = 2E | any graph | C1 p5, H1 p4, O12 p4, O28 p2 |
| odd-degree vertices even in number | any graph | C1 p5, H1 p4, O12 p13 |
| E(K(n)) = n(n−1)/2 | simple | C1 p6, O28 p2 |
| E(K(m,n)) = mn | | C1 p7 |
| tree on n vertices: n − 1 edges; ≥ 2 leaves for n ≥ 2 | | C1 p12 |
| Eulerian ⇔ connected, no odd vertex | | C1 p12 |
| semi-Eulerian ⇔ connected, exactly 2 odd | | C1 p12 |
| K(n) Eulerian ⇔ n odd (n ≥ 3); Hamiltonian for n ≥ 3 | | L-8, C1 1B |
| K(m,n) Eulerian ⇔ m, n even; Hamiltonian ⇔ m = n ≥ 2 | | C1 1B, H1 1.3 |
| V − E + F = 2 | connected planar | C1 p16, H1 p6, O12 p4, O28 p5 |
| E ≤ 3V − 6; bipartite E ≤ 2V − 4 | simple connected planar, V ≥ 3 | O28 p5–6 only |
| non-planar ⇔ contains a subdivision of K5 or K(3,3) | | C1 p18, H1 p17, O28 p6 |
| distinct Hamiltonian cycles of K(n) = (n−1)!/2 | direction ignored | H1 p11 |
| Ore: deg X + deg Y ≥ n for all non-adjacent X, Y ⇒ Hamiltonian | simple, n ≥ 3 | C-27 (quoted in the question) |

## 4. Textbook task styles

Named-graph drawing and listing (C1 1A, H1 1.1); degree-list existence and counting (C1 1A/1B, H1 1.1); Eulerian and Hamiltonian classification (C1 1B, H1 1.2, O12 12.2); trees and counting small trees (C1 1B, O12 12.2B); matrices both ways, complement (C1 1A, H1 1.3, O12 12.1A); bipartite modelling and allocation (C1 1A, O12 12.1B); planarity by redrawing, Euler, Kuratowski (C1 1C, H1 1.5, O28 28.1); isomorphism show and disprove (C1 1C, H1 1.4, O28); short proofs (handshake, complement connected, Ramsey) (H1, O28). Row-level tables: [cases.md](cases.md).

## 5. Exam chains

Entries are counted once, under the chain that carries most marks (J). Full routes: [exam-record.md](exam-record.md).

| Chain | Current | Legacy |
|---|---|---|
| Facts and spot-the-graph (1–2 marks) | 2, 5, 6, 7, 9, 10, 12, 14, 16, 17, 20, 26, 29, 30, 31 | 4, 5, 9, 26, 58 |
| Degrees → Eulerian status, trail | 1, 18, 24 | 28, 33, 46, 53 |
| Euler's formula with unknowns, then reject or case | 4, 11, 19, 21 | |
| Euler numeric and planarity drawing | 15 | |
| Matrix → graph → property | 18, 27 | 31 |
| Degree-constraint reasoning | 28 | 12, 40, 43, 54 |
| K(n) facts and counting in n | | 8, 21, 23, 30, 34, 59 |
| Add fewest edges | | 15, 16, 38, 51 |
| Modelling a context | 3, 25 | 1, 49, 52, 55, 57 |
| Isomorphism and trees | 13 | 45, 50 |
| Hamiltonian or planarity argument | 13 | 39, 41, 42, 44, 48 |
| Spanning-tree lengths (DB-shaped) | 8, 22, 23 | 22, 25, 32, 37 |

Entries with two marks' worth in several rows are listed in each row that applies; totals are not sums of rows. Solved DA-side only: legacy 42 entries; the other 17 are DB–DD (listed at the foot of the record).

## 6. Printed defects

| Where | Defect |
|---|---|
| C1 1A Q12(c) | the answer is not determined: a connected proper subgraph on 7 vertices could have 6 to 9 edges |
| C1 WE1.22(b) | argues non-planarity of two graphs by comparing Euler's face count with regions of a crossing drawing; the conclusion is right (K(3,3) present), the argument is not |
| C1 1B Q7 | says seven graphs, then six |
| C1 mixed Q9 | 3×3×3 board graph "join cells not in a line" asks to show Eulerian; the centre cell lies on a line with all others, so it has degree 0 and the graph is not connected (checked by code) |
| H1 p3 | says connected means no vertex is isolated; false (two separate edges) |
| H1 p5, O12 p13 | Euler degree tests stated without "connected" |
| H1 Fig 1.21 | the drawn loops are at A and B although the matrix puts them at A and C |
| H1 p9 | "incidence matrix" used for an adjacency matrix |
| H1 p17 | "bipartite so look for K(3,3), otherwise K5" is not a rule |
| O12 Eg1 p13 | the printed "Hamiltonian cycle" AECGHDBA omits F; the degrees of B and D are 4, not 3, so the graph is already Eulerian, not semi-Eulerian, and the edge "to add" is already there (checked from a zoomed figure and by code; ABCDHGFEA is a correct cycle) |
| C-1(b) | asks for a "path" that must repeat vertices |
| C-22 scheme | the reason for "six paths" (one statue joined to all) is not a valid argument |
| C-28 scheme | "other five vertices" should be six |
| L-30, L-34 scheme | count Hamiltonian cycles with direction, unlike L-59 and the books |
| L-49 scheme | graph contains a door between B and C that the plan lacks; its "neither" and its cycle are wrong |
| L-25, L-26 reports | describe different questions |

## 7. Limits

- Textbook answers are not in the supplied files: worked examples were checked, exercise answers were not checked against the books (only a sample of exercises was solved by code, listed in [coverage.md](coverage.md)).
- Legacy examiner-report numbering is unreliable.
- Legacy entries belonging to DB–DD are not solved here.
