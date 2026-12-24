# DA · Graphs — case tables (textbooks)

Self-checked working record, 24 Dec 2026. Not independently approved. Locators are working-file pages: C1 = Cambridge ch 1, H1 = Hodder ch 1 (printed page = file page), O12 and O28 = Oxford. Rows are in our own words. "WE" worked example, "Ex" exercise.

## C1 · Cambridge chapter 1 (27 pages, all viewed)

### Exposition and worked examples

| Locator | Given | Asked | What decides it |
|---|---|---|---|
| KP1.1, WE1.1 p2 | drawing | list vertices, list edges | edge named by its ends, order irrelevant |
| KP1.2, WE1.2 p2–3 | drawing | give a walk, trails with and without a repeated vertex, a cycle; say why a sequence is not a trail or cycle | walk: edges end to end; trail: no edge repeated; cycle: closed, no other vertex repeated |
| KP1.3 p3 | — | adjacent, connected | position, shape and crossings do not matter |
| KP1.4, WE1.3 p3–4 | five drawings | which have loops, multiple edges | simple = neither |
| KP1.5, WE1.4 p4–5 | drawings | degrees, degree sum, why twice the edges | a loop adds 2; an isolated vertex has degree 0 |
| KP1.6, WE1.5 p5 | 3 vertices, 6 edges | degree sum; why loops or multiple edges forced; draw three | simple maximum degree sum is 6 |
| KP1.7–1.8, WE1.6 p5–6 | three drawings | show subgraph; explain subdivision | subdivision adds one vertex of degree 2 and one edge |
| KP1.9, WE1.7–1.8 p6 | n | draw K4; why n(n−1)/2 edges | every vertex degree n−1 |
| KP1.10, WE1.9–1.10 p7 | m, n | draw K(4,2); why mn edges | bipartite is defined as simple |
| KP1.11, WE1.11–1.12 p7–9 | matrix or description | draw, or write matrix; meaning of row sums; effect of a loop | entry = number of edges; **a loop is entered as 2**; symmetric |
| KP1.12, WE1.13 p9 | acquaintance graph | draw complement, interpret | 0 and 1 swap off the diagonal |
| KP1.13, WE1.14 p12 | 4 vertices | the two trees, their degrees | tree: simple-connected with n−1 edges |
| KP1.14, WE1.15 p12 | four drawings | which are traversable (answer A, B, D: checked) | odd-degree count 0 or 2 |
| KP1.15, WE1.16 p12–13 | 4 vertices, 5 edges, degrees 2, 3, x, y | show semi-Eulerian; find x, y | degree sum fixes x+y; simple and connected bound each |
| KP1.16, WE1.17–1.18 p13–14 | knight moves; cube | Hamiltonian cycle | every vertex once, edges may be unused |
| KP1.17, WE1.19–1.20 p16 | — | planar; maximal planar graph on 6 vertices (12 edges) | crossings removable by redrawing |
| KP1.18, WE1.21–1.22 p16–18 | polyhedra; drawings | V − E + F = 2 | connected planar only; outer region counts |
| KP1.19, WE1.23 p18–19 | 7-vertex graph, then one edge added | planar by Kuratowski; redraw; non-planar | suppress a degree-2 vertex; test degrees ≥4 for K5 and both parts for K(3,3) |
| KP1.20, WE1.24–1.25 p19–20 | pairs of drawings | show isomorphic | give the vertex correspondence; degrees suggest it |
| WE1.26 p20 | degrees 1,1,1,1,2,2,4 | two non-isomorphic graphs | same degrees is necessary, not sufficient |

### Exercises

| Locator | Questions | Task families |
|---|---|---|
| 1A p10–11 | Q1–2 | simple or not, with reason; verify degree sum |
| | Q3–4 | degree sum from edges; edges of K5 |
| | Q5 | build a graph from a rule (multiples), cycle, trail through all vertices |
| | Q6–8 | impossible degree lists (parity; degree > n−1 in a simple graph); unknown degree k |
| | Q9–10 | write matrices to a degree condition; edges from a matrix; show bipartite, before and after subdividing |
| | Q11 | complement of K(2,5); a connected bipartite subgraph |
| | Q12 | connected, n−1 edges, so simple |
| | Q13 | river crossing modelled as a bipartite graph |
| 1B p14–15 | Q1–4 | trees; Eulerian, semi-Eulerian or neither |
| | Q5, Q9, Q11 | degree lists of trees; the six trees on six vertices; trees inside K(3,3) |
| | Q6, Q12 | degrees forced by Eulerian, simple, connected |
| | Q7–8, Q10 | edges and Eulerian status of small K graphs; examples separating Eulerian and Hamiltonian; which complete and complete bipartite graphs are Hamiltonian |
| 1C p20–22 | Q1, Q4 | planar or not; redraw without crossings |
| | Q2, Q5, Q9 | isomorphic pairs; not isomorphic; relabelling against a matrix |
| | Q3, Q6–7 | regions by Euler (K4; matrix; dice graph) |
| | Q8 | three different 5-edge subgraphs, shown different by degrees |
| | Q10–11 | matrix: degrees, Hamiltonian, non-planar by Kuratowski; K5 less one edge |
| Mixed p25–27 | Q1–2, Q5, Q10, Q12 | degree sum, semi-Eulerian and simple-connected degree arguments |
| | Q3 | graph from a rule, list all cycles |
| | Q4, Q7 | all 5-edge graphs on 4 vertices isomorphic; four matrices, find the isomorphic pair |
| | Q6, Q11 | find a K5; Hamiltonian cycle and Kuratowski from a matrix |
| | Q8 | degree bounds for an Eulerian graph (9 vertices, 12 edges) |
| | Q9 | 3×3×3 cells graph |

Cambridge boxes marked "Common error": complete confused with connected (p6); Hamiltonian confused with Eulerian (p13); planar does not require the given drawing to be crossing-free (p16); equal degrees do not prove isomorphism (p20).

## H1 · Hodder chapter 1 (21 pages, all viewed)

### Exposition and worked examples

| Locator | Given | Asked | What decides it |
|---|---|---|---|
| p1–2, Eg1.1 | town graph | classify routes as walk, trail, closed trail, path | Hodder adds **path** (no vertex repeated); cycle = closed path |
| p3 | drawings | multiple edge, loop, simple, tree, subgraph, spanning tree | tree = simple connected, no cycles |
| p4, Act1.1 | — | degree (also called order); loop counts 2; prove odd vertices are even in number | handshaking |
| p5 | — | Eulerian and semi-Eulerian defined by the trail; Hamiltonian cycle | degree tests |
| p6, Act1.2–1.3 | drawings | planar; faces; F + V = E + 2 | connected and planar |
| p7, Eg1.2 | V = E + 1 | show the graph is a tree | one face means no cycle |
| p7–8, Eg1.3 | 6-vertex drawing | Hamiltonian cycle, then add edges outside or inside to show planar | a planarity method not in Cambridge |
| p9–10, Eg1.4–1.5 | matrix | draw; edges of K(n) | loop entered as 2 |
| p11, Eg1.6 | n | Hamiltonian cycles in K(n): (n−1)!/2 | direction not counted |
| p11 | — | complement; subdivision (zero or more insertions) | |
| p12 | — | bipartite, K(m,n) | |
| p13–14, Eg1.7 | two matrices | isomorphic? | relabelling |
| p16–17, Eg1.8–1.9, Act1.4 | K4, K(3,2), K5 less an edge, K(3,3) less an edge | draw without crossings | |
| p17–18 | — | Kuratowski statement; one direction proved, the other beyond A level | |
| p18, Eg1.10 | two graphs | non-planar: exhibit K(3,3), K5 | |
| p19, Eg1.11 | two graphs | planar by Kuratowski, including subdivisions | |

### Exercises

| Locator | Questions | Task families |
|---|---|---|
| 1.1 p4–5 | Q1–3 | list cycles; why a closed trail is not a cycle; draw trees; "same colour" completion (transitivity) |
| | Q4–7 | draw to a specification; degree-count tables; regular graphs on 7 and 8 vertices |
| 1.2 p8–9 | Q1–3 | Eulerian, semi-Eulerian, Hamiltonian; verify Euler |
| | Q4–5 | Königsberg as a graph; circuit board wiring (K(2,3), K(2,4), first crossing) |
| | Q6–7 | Hamiltonian cycle then planarity; count Hamiltonian cycles of K5 counting direction |
| 1.3 p12–13 | Q1–3 | draw from matrix; write matrix (with loop); complement matrix |
| | Q4–5 | when K(n) and K(m,n) are Eulerian or semi-Eulerian; second proof of edge count |
| | Q6 | clash graph and its complement for scheduling |
| | Q7 | ski lifts and runs (directed; outside DA) |
| | Q8 | count paths in K4 and K5 |
| 1.4 p14–15 | Q1–3, Q5 | isomorphic from matrices or drawings; six trees sorted |
| | Q4 | explain why two drawings are not isomorphic |
| 1.5 p19–21 | Q1, Q4–5 | decide planarity by Kuratowski; subgraph against subdivision |
| | Q2–3 | 8 or fewer edges is planar; K(n,2) planar |
| | Q6 | greedy vertex colouring (outside the AQA DA statements) |
| | Q7–8 | six-people and handshake proofs |

## O12 · Oxford 12.1–12.2 (15 pages, all viewed; printed pages 345–359)

### Exposition and worked examples

| Locator (file p, printed p) | Given | Asked | What decides it |
|---|---|---|---|
| p2 (346) | — | graph, connected, loop, multiple edge, simple, subgraph; isomorphic drawings | layout is irrelevant |
| p3 (347), Eg1 | degree list | subdivision, complete, bipartite, K(m,n), degree (order); draw to degrees | solution not unique |
| p4 (348), Eg2 | integers 2–9 | build graph, edges against degree sum | handshaking lemma |
| p4–5 (348–349), Eg3 | drawing | planar, faces, V + F − E = 2, proof by removing edges | connected |
| p5 (349), Eg4 | drawing | vertex set, edge set, matrix | loop entered as 2 |
| p6 (350), Eg5–6 | bipartite; directed | full and reduced matrix; directed matrix | directed loop 1, undirected loop 2 |
| p7 (351), Eg7 | graph | complement matrix and drawing | swap 0 and 1 off the diagonal |
| p7–8 (351–352), Eg8 | network | distance matrix | DB material |
| p10 (354), Eg9–10 | preferences; times | bipartite model; triangle inequality | matching and DB material |
| p12–13 (356–357) | — | walk, trail, closed trail, path, cycle, tree, Hamiltonian, Eulerian, semi-Eulerian; odd vertices even in number | degree tests (connectivity not stated at p357) |
| p13 (357), Eg1 | 8-vertex graph | Hamiltonian, semi-Eulerian, modify to Eulerian | **printed solution wrong twice**, see defects |
| p14–15 (358–359), Eg2 | floor plan | circulation graph, can every door be used once and return | rooms as vertices, doors as edges |

### Exercises

| Locator | Questions | Task families |
|---|---|---|
| 12.1A (352–353) | 1–4 | draw to degree conditions; missing V, E or F; subgraph odd one out; subdivision of K4 |
| | 5–8 | matrix from graph and graph from matrix, complement, reduced bipartite matrix |
| | 9–10 | directed matrices (outside DA) |
| 12.1B (355) | 1, 4 | bipartite allocation; friendship matrix, complement, K4 subgraph in context |
| | 2 | cheapest-cost table (DB) |
| | 3 | degree and edges of K(n) by handshaking |
| | 5 | traffic streams compatibility graph |
| 12.2A (358) | 1–3 | paths, cycles, Hamiltonian cycle, why not a path; trees; Eulerian status |
| | 4–5 | simple connected graphs on five vertices to given properties |
| 12.2B (359) | 1–4 | circulation graph; hydrocarbon trees; make Eulerian by adding an edge; Königsberg |
| | 5–7 | count trees; when K(n) is traversable; when K(m,n) is Hamiltonian |

## O28 · Oxford 28.1 (9 pages, all viewed; printed pages 855–863)

| Locator | Given | Asked or stated | What decides it |
|---|---|---|---|
| p2–3 (856–857) | — | recap; adjacency matrix (loop 2); complement G′; isomorphism by correspondence | same order gives identical matrices |
| p4–5 (858–859), Eg1 | degrees; star K(1,3) | equal degrees not sufficient; G against G′; a self-complementary graph on 4 vertices | |
| p5–6 (859–860) | — | K(n) non-planar for n ≥ 5, K(m,n) for m, n ≥ 3; **E ≤ 3V − 6** and, bipartite, **E ≤ 2V − 4**; converse fails | only Oxford gives these bounds |
| p6 (860) | 7-vertex graph | non-planar through a subdivision of K5 | name the subdividing vertices |
| p7–8 (861–862), Eg2 | 6 vertices, 13 edges | non-planar by E > 3V − 6; still non-planar with CE removed (subdivision of K5) | |
| 28.1A (860–861) | 1–3 | find subgraphs isomorphic to a graph or a subdivision; K4, K(3,2) | |
| | 4–5 | isomorphic pairs with correspondence; planar or Kuratowski | |
| | 6–8 | K(4,2) planar and its complement; complement from a matrix; K(3,3) subdivision | |
| 28.1B (862–863) | 1–3 | spanning tree against its complement; count graphs on 3 and 4 vertices; regular graphs | |
| | 4–5 | binary-code cube graph, planar; Petersen graph non-planar through K(3,3) | |
| | 6–8 | self-complementary graphs; complement of a disconnected graph is connected (proof); Kuratowski | |
