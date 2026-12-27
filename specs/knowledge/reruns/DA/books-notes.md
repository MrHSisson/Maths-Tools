# DA textbook notes

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

Sources: C1 (Cambridge ch.1, 27 pages), H1 (Hodder ch.1, 21 pages), O12 (Oxford ch.12, printed pp.345-359), O28 (Oxford ch.28, section 28.1, printed pp.855-863). Every page was viewed as an image. C1 page numbers are PDF pages; the others are printed pages. The rows behind these notes are in `cases.md`.

Judgements are marked (J). Books are compared with each other here, not overruled. Where a printed statement is false on its mathematics, it is listed as a defect. The current specification leads on what is examined.

## Read first

Do not copy these printed answers or statements. Each was checked against the page, and the graph results by script or enumeration.

| Code | Where | What is wrong |
|---|---|---|
| H1-D10 | H1 E1.11 p19 | The first graph is said to be planar. It contains K3,3 directly (nine edges, no subdivision needed) on {A,C,E} and {B,D,F}, so it is **non-planar**. |
| H1-D6 | H1 E1.4 p10 | The drawing puts the second loop at B. The matrix puts it at C. |
| O12-D1 | O12 12.2 E1 p357 | The printed "Hamiltonian cycle" leaves out F. |
| O12-D2 | O12 12.2 E1 p357 | The graph has every vertex even, so it is Eulerian. The solution gives B and D degree 3, calls it semi-Eulerian and tells the reader to add BD, which is already there. |
| C1-D6 | C1 WE1.23b p18-19 | The described crossing-free drawing still has AD crossing BF and BE. Moving AD outside as well fixes it. |
| C1-D11 | C1 MP9 p26 | Asks for a proof that a graph is Eulerian. The centre cell is isolated, so the graph is not connected and not Eulerian. |
| C1-D9 | C1 Ex1A Q11c p11 | The number of edges asked for is not unique (6, 7, 8 or 9). |
| O28-D9 | O28 p857 | Isomorphism is defined by adjacency alone. This is wrong for graphs with multiple edges or loops; the matrix sentence on the same page is the correct test. |

## C1 (Cambridge)

### Order and starting point

1. Opener p1: says A level adds planarity and isomorphism; a mapping-diagram recall question.
2. Section 1, language of graphs, pp.2-9 (Ex1A pp.10-11): vertex, edge; walk, trail, cycle; adjacent, connected; loop, multiple edge, simple; degree and degree sum; subgraph, subdivision; complete; bipartite; adjacency matrix; complement.
3. Section 2, properties, pp.12-14 (Ex1B pp.14-15): simple-connected, tree; traversable, Eulerian, semi-Eulerian; Hamiltonian.
4. Section 3, pp.16-20 (Ex1C pp.20-22): planarity, Euler, Kuratowski, isomorphism. The second-year badge starts at the Kuratowski paragraph on p18 and runs over isomorphism; planarity and Euler (DA3, examined at AS) are not badged. In Ex1C only Q2, Q5 and Q8-11 are badged; in mixed practice Q4, Q6, Q7 and Q11 are (pp.25-27).
5. Checklist pp.22-24; mixed practice pp.25-27 (MP12 is an AQA 2016 question).

It starts from naming the parts of a drawn graph.

### Key points and definitions, with their conditions

| Term | Statement as the book uses it | Page |
|---|---|---|
| Vertex, edge | A graph is vertices joined by edges; an edge is a line or curve with a vertex at each end. | 2 |
| Walk | Edges joined end to end (the book says a "set"). | 2 |
| Trail | Walk with no repeated edge; vertices may repeat. | 2 |
| Cycle | Trail that starts and finishes at one vertex, with no other vertex repeated. | 2 |
| Adjacent, connected | Adjacent: joined by an edge. Connected: every vertex reachable from every other, directly or indirectly. | 3 |
| Layout | Positions, edge shapes and crossings do not matter; only adjacency does. With multiple edges, how many edges join a pair matters too (see O28-D9). | 3 |
| Loop, multiple edge, simple | Simple means no loops and no multiple edges. | 3 |
| Degree sum | For any graph the degree sum is twice the number of edges, so the number of odd vertices is even. | 5 |
| Subgraph | Some or all vertices with some or all of the edges joining them; may leave a vertex unjoined, though "usually connected". | 5 |
| Subdivision | Inserting a vertex of degree 2 into an edge: one more vertex, one more edge. | 5 |
| Complete graph | Simple graph with the most edges; n(n-1)/2 of them. | 6 |
| Bipartite | **A simple graph** whose vertices split into two sets with no edge inside a set. $K_{m,n}$ has mn edges. | 7 |
| Adjacency matrix | Number of edges directly joining each pair; works without labels; a loop counts 2; symmetric. | 7-8 |
| Complement | For a simple graph: the set of edges that must be added to make it complete. Matrix: swap 0 and 1 off the diagonal. | 9 |
| Simple-connected, tree | Tree: simple-connected with the fewest possible edges; n-1 edges on n vertices. | 12 |
| Traversable | Can be drawn as one trail. **Includes semi-Eulerian.** | 12 |
| Eulerian | **Connected** with no odd vertex; the trail closes. | 12 |
| Semi-Eulerian | **Connected** with exactly two odd vertices; the trail runs from one to the other. The book says the converse (that the degree condition is enough) is much harder to prove (p13). | 12-13 |
| Hamiltonian | Has a cycle through every vertex exactly once; usually some edges are unused. | 13 |
| Planar | **Can** be drawn with no edges crossing. | 16 |
| Euler | v - e + f = 2 for a connected planar graph or a convex polyhedron, counting the infinite face. | 17 |
| Kuratowski | A finite graph is planar exactly when it has no subgraph that is a subdivision of K5 or K3,3. The book suggests removing degree-2 vertices first. | 18 |
| Isomorphic | Same structure. | 19 |

### Warnings the book gives

- Complete is not the same as connected (p6).
- Hamiltonian (every vertex) is not Eulerian (every edge) (p13).
- A planar graph need not be drawn without crossings (p16).
- Equal degree lists are necessary for isomorphism, not sufficient (p20).
- A single example drawing does not prove a deduction about degrees (WE1.16, p13).

### Printed defects

| Code | Page | Defect |
|---|---|---|
| C1-D1 | 2-3 | Minor, not wrong: WE1.2e rejects a cycle for a repeated vertex only; an edge is repeated too. |
| C1-D2 | 12 | The text after WE1.14 gives an n-vertex tree at least 2 and at most n-1 vertices of degree 1. This fails for n = 2 (two such vertices, n-1 = 1). |
| C1-D4 | 5 | WE1.5: one graph with two components is described as two disconnected graphs (wording). |
| C1-D5 | 17-18 | WE1.22b counts cycles as "faces" of non-planar graphs. A non-planar graph has no faces; the counts given do not show what they claim to. Its count of five four-edge "faces" for Graph 4 also does not match the drawing, which has nine 4-cycles. |
| C1-D6 | 18-19 | WE1.23b: the described redrawing leaves AD crossing BF and BE. |
| C1-D7 | 14 | Ex1B Q1: two corners of graph A have no vertex dots. |
| C1-D8 | 15 | Ex1B Q7b refers to six graphs; seven are listed. |
| C1-D9 | 11 | Ex1A Q11c: answer not unique. |
| C1-D10 | 25 | MP5 says "simply connected" where the chapter's term is "simple-connected". |
| C1-D11 | 26 | MP9b: the graph is disconnected (centre cell collinear with all 26 others), so it is not Eulerian. The neighbour counts are: corner 12, mid-edge 18, face centre 16, centre 0. |
| C1-D12 | 15 | Ex1B Q12c does not say whether disconnected graphs count (16 with, 9 without). |

## H1 (Hodder)

### Order and starting point

1. Opening puzzle p1 (draw a figure without lifting the pen).
2. A real network of towns gives vertex and edge, pp.1-2; networks and directed graphs are announced for later chapters.
3. Section 1 pp.2-5: walk, trail, closed trail, path, cycle; connected; multiple edge, loop, simple, tree; subgraph, spanning tree; degree.
4. Section 2 pp.5-9: Eulerian, Hamiltonian, planar, Euler.
5. Section 3 pp.9-13: adjacency matrix, complete, complement, subdivision, bipartite.
6. Section 4 pp.13-15: isomorphism.
7. Section 5 pp.16-21: Kuratowski; learning outcomes and 19 key points p21.

It opens with a drawing puzzle and takes vertex and edge from a town network (pp.1-2), then treats moving around a graph (walk, trail, path) before the other static features.

### Key points and definitions, with their conditions

| Term | Statement as the book uses it | Page |
|---|---|---|
| Walk, trail, closed trail | Walk: a sequence of edges, each starting where the last ended. Trail: no repeated edge. Closed: returns to start. | 2 |
| Path, cycle | Path: trail with no repeated vertex. Cycle: closed path. | 2 |
| Connected | A path between every pair of vertices (but see H1-D1). | 2 |
| Tree | Simple connected graph with no cycles. | 3 |
| Degree | Also called "order"; a loop counts 2; odd vertex. | 4 |
| Eulerian, semi-Eulerian | Defined by a trail using every edge: closed (Eulerian) or not (semi). Degree tests follow (but see H1-D2). | 5, 21 |
| Hamiltonian cycle | Visits every vertex once and returns; also called a tour. | 5 |
| Planar, Euler | Can be distorted so edges do not cross; F + V = E + 2 for a connected planar graph, counting the infinite face. | 6 |
| Adjacency matrix | Number of edges between each pair; a loop gives 2; the book ties symmetry to undirected graphs only (too broad: equal numbers of arcs each way are also symmetrical, catalogues F-20). | 9-10 |
| Complete | Each pair of vertices joined exactly once, no loops. | 10, 21 |
| Complement | Of a simple graph: complete it, then remove the original edges; also called the inverse. | 11 |
| Subdivision | Insert a new vertex into an edge, once or more; the book counts doing it zero times. | 11 |
| Bipartite | Two vertex sets with edges only between them (**no "simple" condition**). Complete bipartite: each pair across joined exactly once. | 12 |
| Isomorphic | One can be distorted into the other; same numbers of vertices and degrees, connected the same way. | 13 |
| Kuratowski | Non-planar exactly when some subgraph is a subdivision of K3,3 or K5; K3,3 and K5 count as subdivisions of themselves. One direction is shown; the other is said to be beyond A level. | 17-18 |

### Warnings and advice the book gives

- In a trail vertices may repeat; in a Hamiltonian cycle edges cannot repeat and not all edges are used (pp.2, 5).
- Cycles listed in reverse order are one cycle in Ex1.1 Q1 and E1.6, but Ex1.2 Q7 asks for them to be counted separately. State the convention each time.
- Search advice for Kuratowski: try K3,3 in a bipartite-looking graph, otherwise K5 (p17; see H1-D8).

### Printed defects

| Code | Page | Defect |
|---|---|---|
| H1-D1 | 2 | Glosses "connected" as having no isolated vertex. False: two separate edges have no isolated vertex and are not connected. |
| H1-D2 | 5 | The degree rules for Eulerian and semi-Eulerian omit "connected". |
| H1-D3 | 9 | Calls an adjacency matrix an incidence matrix; an incidence matrix is a different object (vertices against edges). |
| H1-D4 | 8 | Fig 1.16 (Ex1.2 Q3) has dots where the diagonals cross. Read as vertices, the drawing is already plane (V 8, E 15, F 9); read without them it is a different question (V 6, E 11, F 7) (J). |
| H1-D5 | 8 | Fig 1.17 misspells the island name (Kneiphof). |
| H1-D6 | 10 | E1.4 drawing does not match its matrix. |
| H1-D7 | 12 | Discussion point says a complete bipartite graph is not complete; K1,1 is both. |
| H1-D8 | 17 | The search advice is unsafe both ways (J): a bipartite graph cannot contain K5 itself but can contain a subdivision of K5 (K5 with every edge subdivided once is bipartite); and a graph that is not bipartite need not contain a K5 subdivision to be non-planar (K3,3 with one extra edge inside a set). |
| H1-D9 | 21 | Key point 12 states Euler's formula with no conditions (the body, p6, has them). |
| H1-D10 | 19 | E1.11 first graph is non-planar, not planar. |
| H1-D11 | 6 | Describes the infinite face as having no boundary; it has a boundary, it is unbounded (J). |
| H1-D12 | 18 | Fig 1.40 (E1.10) also darkens the line from 2 to A, although vertex 2 is not in the K3,3 being picked out. The conclusion is not affected. |

## O12 (Oxford, chapter 12)

### Order and starting point

1. p345 orientation: the chapter heads towards spanning trees, shortest path, route inspection and travelling salesman.
2. Section 12.1, pp.346-355: graph as points and lines; layout irrelevant; isomorphic drawings (flagged full A level); connected; multiple edge, loop, simple; subgraph; subdivision; complete; bipartite; degree; handshaking lemma; planar, faces, Euler; vertex and edge sets; adjacency matrices (including reduced bipartite and directed); complement; network and distance matrix; triangle inequality.
3. Section 12.2, pp.356-359: walk, trail, path, cycle; tree; Hamiltonian; traversable and Eulerian.

It starts from drawing and representing a graph; movement comes last.

### Key points and definitions, with their conditions

| Term | Statement as the book uses it | Page |
|---|---|---|
| Graph | Vertices and edges; a vertex may have no edge. | 346 |
| Connected | Can travel from any vertex to any other. | 346 |
| Simple, subgraph | No loops or multiple edges; a subgraph uses only some of the vertices and edges. | 346 |
| Subdivision | Extra vertices added along edges. | 347 |
| Complete | A **simple** graph with every pair joined, $K_n$. | 347 |
| Bipartite | Two distinct sets, each edge between them (**no "simple" condition**); complete when every possible edge is present. | 347 |
| Degree | Also "order": edges meeting at the vertex. | 347 |
| Handshaking lemma | Degree total is twice the number of edges. | 348 |
| Planar | Can be drawn so that edges meet only at vertices. | 348 |
| Euler | V + F - E = 2 for a connected graph drawn in the plane; the outside is a face. | 348 |
| Walk, trail, closed trail | Walk: any continuous journey. Trail: no repeated edge. | 356 |
| Path, cycle | Path: no repeated edge or vertex, **except that it may return to the start**; cycle: closed path. | 356 |
| Tree, Hamiltonian | Connected with no cycles; a cycle through every vertex once, also called a tour. | 356 |
| Traversable | Eulerian means traversable with a closed trail; semi-Eulerian is "semi-traversable". | 356 |
| Degree tests | Eulerian if all degrees even; semi-Eulerian if two are odd, which are the ends; more than two odd means neither (but see O12-D3). | 357 |

Strategy box pp.353 and 358: model if needed, use a diagram or table, use correct terms, answer in context.

Proof (p349): Euler's formula is proved by removing edges one at a time, without disconnecting the graph, while V + F - E stays the same; the graph used has a loop and a double edge.

### Printed defects

| Code | Page | Defect |
|---|---|---|
| O12-D1 | 357 | E1a: the cycle given omits F. A correct one is AECGHDFBA. |
| O12-D2 | 357 | E1b, E1c: degrees of B and D are 4, not 3; the graph is Eulerian; the edge BD to be "added" exists. The question itself is therefore wrong. |
| O12-D3 | 357 | The key-point degree tests omit "connected". |
| O12-D4 | 349 | E4: the edge set lists CD once although there are two CD edges (the matrix is right). |
| O12-D5 | 347 | Typo: a word is repeated in the sentence introducing the bipartite picture. |
| O12-D7 | 348 | E2 says "no common factor"; it means no common factor other than 1. |

## O28 (Oxford, section 28.1; A level)

### Order and starting point

Orientation p855; a one-page recap of first-year terms p856; vertex and edge sets, adjacency matrix, complement, isomorphism pp.856-858; planarity, Euler, two edge-count corollaries, Kuratowski pp.859-860; exercises and a second example pp.860-863. The chapter's later material (network flow) is not in the file.

### Key points and definitions, with their conditions

| Term | Statement as the book uses it | Page |
|---|---|---|
| Connected | A trail between every two vertices (but see O28-D8). | 856 |
| Path, cycle | Path: visits no vertex twice except perhaps start and finish. Cycle: a closed path. | 856 |
| Eulerian | A closed trail using every edge once; then all degrees are even (stated in that direction only). | 856 |
| Tree, spanning tree | Connected with no cycles; a spanning tree has n-1 edges. | 856 |
| Subdivision | Adding vertices of degree 2 along edges. | 856 |
| Adjacency matrix | An undirected loop is recorded as 2. | 857 |
| Complement | Of a simple graph: same vertices, only the edges not in it; written G' (or G with a bar). G with its complement makes $K_n$. | 857 |
| Isomorphic | A vertex correspondence that keeps edges both ways; matrices are then identical in matching order. | 857 |
| Degrees | Equal degrees help but do not prove isomorphism. | 858 |
| Euler | V + F - E = 2, stated for a **simple** connected graph drawn in the plane. | 859 |
| Non-planar families | $K_n$ for n >= 5; $K_{m,n}$ for m, n >= 3. | 859 |
| Edge-count tests | E <= 3V - 6; for bipartite E <= 2V - 4. Passing the first does not prove planarity. | 859-860 |
| Kuratowski | Non-planar exactly when a subgraph is a subdivision of K5 or K3,3. | 860 |

Side box p859: degree-1 edges, multiple edges and loops can be set aside while drawing a graph in the plane and added back.

The edge-count tests are a route that none of the other three books sets out (J). Kuratowski is the named method in DA4; whether a scheme accepts an edge count is for the exam record to settle.

### Printed defects

| Code | Page | Defect |
|---|---|---|
| O28-D1 | 859 | "No degree-1 vertices, loops or multiple edges, so every edge borders two faces" is false: a bridge between two triangles borders one face. E <= 3V - 6 also needs a simple graph with V >= 3. |
| O28-D2 | 860 | The bipartite argument (every edge on two faces, every face of four or more edges) fails for trees and bridges. The bound E <= 2V - 4 also needs V >= 3: it fails for K2. |
| O28-D3 | 859 | Euler's formula is restricted to simple graphs; it holds for any connected plane graph (differs from the other three books). |
| O28-D4 | 859 | E1d: the reason for degrees 2,2,1,1 does not rule out 3,2,1,0 or 3,3,0,0 (neither is a simple graph); the conclusion is right. |
| O28-D5 | 862 | Ex28.1B Q3b asks for which d a 6-vertex d-regular simple connected graph is planar. For d = 3 one such graph is planar (prism) and another is not (K3,3). |
| O28-D6 | 862 | Ex28.1B Q2a: the wording about ignoring isomorphisms is ambiguous (J). |
| O28-D8 | 856 | A trail is glossed only as a sequence of edges, with no "no repeated edge" condition. |
| O28-D9 | 857 | Isomorphism is defined by a vertex correspondence that keeps edges both ways, with no condition on the number of edges or loops. Enough for simple graphs only (C1 Ex1C Q5 is a counter-case). The matrix sentence beside it is right. The layout remarks of C1 p3 and O12 p346 (only which vertices are joined matters) make the same slip. |

## Where the books differ

| Point | C1 | H1 | O12 | O28 |
|---|---|---|---|---|
| Walk | edges joined end to end, a "set" | a sequence | a continuous journey | not defined in the extract |
| Path | not defined | trail, no repeated vertex (read strictly no path returns to its start, yet a cycle is called a closed path) | may return to the start | may return to the start |
| Cycle | closed trail, no other repeated vertex | closed path | closed path | closed path |
| Tree | simple-connected, fewest edges | simple, connected, no cycles | connected, no cycles | connected, no cycles |
| Bipartite | must be simple | no such condition | no such condition | no such condition |
| Complement | a set of edges to add | a graph ("inverse") | a graph, G' | a graph, G' or G-bar |
| Subdivision | one degree-2 vertex inserted | one or more, zero allowed | extra vertices along edges | degree-2 vertices along edges |
| Eulerian | connected, no odd vertex | by a closed trail; degree rule omits connected | closed drawing; degree rule omits connected | by a closed trail; only "then all even" |
| "Traversable" | Eulerian or semi-Eulerian | not used as a term (J) | means Eulerian | means Eulerian |
| Degree also "order" | no | yes | yes | no |
| Euler written | v - e + f = 2 | F + V = E + 2 | V + F - E = 2 | V + F - E = 2 |
| Euler stated for | connected planar | connected planar | connected, drawn in the plane | simple connected, drawn in the plane |

All four give an undirected loop an entry of 2 in the adjacency matrix.

The specification writes "simple-connected" (DA6), as C1 does. H1 uses both (hyphenated in the learning outcomes p21, two words elsewhere); O12 and O28 write two words.

## Spec fit (J)

- DA1 names vertex, edge, trail, cycle, connected, degree, subgraph, subdivision, multiple edge and loop. "Walk" and "path" are textbook terms beyond that list, and the books disagree about "path".
- DA7 (isomorphism) and DA4 (Kuratowski) are A level only.
- In the books but outside DA: directed graphs, distance matrices and networks (O12, H1), spanning-tree, shortest-path and route-inspection ideas (other Decision topics), graph colouring, Ramsey and handshake pigeonhole (H1 Ex1.5 Q6-8). Their rows are kept in `cases.md` under "Outside DA" or their nearest skill.

## Coverage and limits

- Read: C1 pp.1-27, H1 pp.1-21, O12 pp.345-359, O28 pp.855-863. Nothing in the four files was left unread.
- The O12 file ends at Exercise 12.2B; any chapter review after it was not supplied. The O28 file holds section 28.1 only.
- None of the four extracts prints exercise answers. Exercise results in `cases.md` are this pass's own; the round 1 textbook audit agent re-solved them and found no wrong answer. The round 2 textbook audit agent traced the C1 WE1.18 cube cycle by eye and found a Hamiltonian cycle for all five Platonic solids by script.
- Open-ended answers (drawings, "give an example" asks) have one valid instance recorded, not every one.
