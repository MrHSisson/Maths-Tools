# DA Graphs: catalogues

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

The lookup layer for the folder. The readable account is [roadmap.md](roadmap.md). Mark-by-mark chains are in [chains.md](chains.md) and loose question styles in [styles.md](styles.md).

**Reading the citations.** `C1` = Cambridge chapter 1 (PDF page numbers). `H1` = Hodder chapter 1, `O12` = Oxford chapter 12, `O28` = Oxford section 28.1 (printed page numbers). `C-n` = current-pack entry in [exam-record-current.md](exam-record-current.md). `L-n` = legacy entry in [exam-record-legacy.md](exam-record-legacy.md). Textbook rows such as `C1 Ex1A Q7` are in [cases.md](cases.md). Defect codes such as `H1-D10` are in [books-notes.md](books-notes.md). **(J)** marks a judgement or a grouping made here, not a printed statement.

## 1. Per-book starting points and sequence

| Book | Starts from | Order | A level marking | Extract |
|---|---|---|---|---|
| C1 (Cambridge) | Naming the parts of a drawn graph | Language of graphs pp.2-9, Ex1A pp.10-11; properties (simple-connected, tree, traversable, Eulerian, Hamiltonian) pp.12-14, Ex1B pp.14-15; planarity, Euler, Kuratowski, isomorphism pp.16-20, Ex1C pp.20-22; checklist pp.22-24; mixed practice pp.25-27 | p1 says A level adds planarity and isomorphism. The second-year badge starts at the Kuratowski paragraph on p18 (and on Ex1C Q2, Q5, Q8-11 and mixed practice Q4, Q6, Q7, Q11), so Euler's formula, which is AS (DA3), is not badged | 27 pages |
| H1 (Hodder) | A drawing puzzle, then vertex and edge from a network of towns, then walks, trails and paths | Language pp.1-5 (Ex1.1 pp.4-5); Eulerian, Hamiltonian, planar, Euler pp.5-9 (Ex1.2); matrices, complete, complement, subdivision, bipartite pp.9-13 (Ex1.3); isomorphism pp.13-15 (Ex1.4); Kuratowski pp.16-21 (Ex1.5); learning outcomes and 19 key points p21 | none noted | 21 pages |
| O12 (Oxford ch.12) | Drawing and representing a graph; movement comes last | 12.1 pp.346-355: graph, connected, loop, multiple edge, simple, subgraph, subdivision, complete, bipartite, degree, handshaking, planar and Euler, adjacency matrices, complement, network and distance matrices. 12.2 pp.356-359: walk, trail, path, cycle, tree, Hamiltonian, traversable and Eulerian | Isomorphic drawings flagged full A level (p346) | 15 pages, pp.345-359 |
| O28 (Oxford 28.1) | A one-page recap of first-year terms p856 | Adjacency matrix, complement, isomorphism pp.856-858; planarity, Euler, two edge-count bounds, Kuratowski pp.859-860; exercises and a second example pp.860-863 | second-year section | 9 pages, pp.855-863 |

The three series differ on where to start: C1 and O12 start with the static picture; H1 names vertex and edge briefly and goes straight to movement. None of the four extracts prints exercise answers.

### Textbook rows by skill group (J grouping; counts of [cases.md](cases.md))

| Group | C1 | H1 | O12 | O28 | All |
|---|---:|---:|---:|---:|---:|
| Read or name features of a graph | 6 | 3 | 1 | 0 | 10 |
| Degrees, degree sum, parity | 9 | 3 | 2 | 0 | 14 |
| Draw or count graphs meeting conditions | 1 | 2 | 3 | 1 | 7 |
| Trees | 6 | 3 | 3 | 0 | 12 |
| Subgraphs and subdivisions | 2 | 1 | 2 | 3 | 8 |
| Complete and complete bipartite | 6 | 5 | 1 | 0 | 12 |
| Adjacency matrices | 4 | 3 | 5 | 0 | 12 |
| Complement | 2 | 2 | 3 | 2 | 9 |
| Eulerian, semi-Eulerian, traversability | 11 | 4 | 7 | 0 | 22 |
| Hamiltonian cycles | 5 | 5 | 1 | 0 | 11 |
| Planarity by drawing, faces, Euler | 9 | 7 | 2 | 2 | 20 |
| Kuratowski (A level) | 5 | 7 | 0 | 5 | 17 |
| Isomorphism (A level) | 8 | 6 | 1 | 4 | 19 |
| Model a context | 2 | 0 | 4 | 1 | 7 |
| Outside DA | 0 | 4 | 6 | 0 | 10 |
| **All** | **76** | **55** | **41** | **18** | **190** |

A row is one worked example, exercise question, mixed question, activity or prompt, placed under its main ask.

## 2. Scope

### 2.1 Specification (7367 v1.1 pp.27-28; 7366 v1.2 p.21)

| Clause | Content in our words | AS | A level |
|---|---|---|---|
| DA1 | Language: vertex, edge, trail, cycle, connected, degree, subgraph, subdivision, multiple edge, loop | yes | yes |
| DA2 | Identify or prove properties, including Eulerian, semi-Eulerian, Hamiltonian | yes | yes |
| DA3 | Euler's formula for connected planar graphs | yes | yes |
| DA4 | Kuratowski's theorem to decide planarity | **no** | yes |
| DA5 | Complete and bipartite graphs, with adjacency matrices and the complement | yes | yes |
| DA6 | Simple graphs, simple-connected graphs, trees | yes | yes |
| DA7 | Recognise and find isomorphism | **no** | yes |

The supplied AS page ends after DB1, so this folder does not establish the AS content of the other network clauses.

Neighbouring clauses on spec p.28 (A level): DB1 node, arc, weight; DB2 spanning trees; DB3 route inspection; DB4 bounds for the travelling salesperson; DB5 evaluate, modify and refine network models.

### 2.2 In the sources but not named in DA1 to DA7

| Item | Where it appears |
|---|---|
| "Walk" and "path" (DA1 lists trail and cycle, not these) | C1 p2 (walk), H1 p2, O12 p356, O28 p856 (path); C-1(b)(ii); L-33, L-47, L-48, L-53, L-57 |
| Ore's theorem | C-27(c), stated in full in the question. The reading for this folder met it in none of the four textbook extracts (J) |
| Allocation from a bipartite graph, "complete matching" | C-3(b), C-25(b) (by reasoning, no algorithm); L-1(b); O12 E9, Ex12.1B Q1 |
| Directed graphs, distance matrices, networks | O12 pp.350-355; H1 Ex1.3 Q7; L-14, L-31(c), L-35(a)(iii) |
| Edge bounds E ≤ 3V − 6 and E ≤ 2V − 4 | O28 pp.859-860 only. No scheme in either pack lists a bound as a route; C-19(b) asks for a fully justified answer and its scheme uses Kuratowski |
| Colouring, Ramsey and pigeonhole arguments | H1 Ex1.5 Q6-8 |
| Linear programming | C-28(a) only |
| Shortest path | L-27(a)(i), L-56(a); O28 28.1B Q4(b) p863 (path lengths between binary codes); O12 E10 p354 and 12.1B Q2 p355 (direct times or fares turned into shortest times or cheapest costs). Not among DB1 to DB5 on the supplied page |

### 2.3 Level of current-pack entries (J)

The current pack prints no series, year or level on any page. Entries whose scheme route needs A level content: C-13(b) (DA7), C-13(c) (DA4), C-16 (K5 is non-planar), C-19(b) (DA4). C-31 asks which drawing is not planar, answered by recognising K5: possibly DA4; its level is not printed. C-4(b)(ii) can be answered with the word isomorphic but does not need it.

## 3. Vocabulary and notation

| Term | Specification | Books | Exam use |
|---|---|---|---|
| vertex, edge | DA1 | all four | current and legacy. Networks entries also say arc (DB1: node, arc) |
| trail | DA1 | C1 p2, H1 p2, O12 p356; O28 p856 glosses it loosely (O28-D8) | The word is not printed in the current question pack (text search of `C.pdf`); C-1(b)(ii) says "path" for a route that must repeat vertices. Legacy: L-15(b), L-16(b), L-38(c), L-46(b), L-53(b) |
| cycle | DA1 | all four | Not printed in the current question pack; used in its schemes and reports (C-4(c)(ii)). Legacy: "Hamiltonian cycle", and also "Eulerian cycle" for a closed trail that repeats vertices (L-8(c)(iv), L-22(c), L-31(a)(ii), L-33) |
| walk | not listed | C1 p2, H1 p2, O12 p356 | L-47 ("closed walk") |
| path | not listed | **books disagree**: H1 p2 no repeated vertex; O12 p356 and O28 p856 allow a return to the start; C1 does not define it | C-1(b)(ii) and L-33(b)(iii) print "path" for a trail that repeats vertices. L-48(c), L-53(d) and L-57(c) use it in the ordinary sense, for paths that repeat no vertex. L-57(d) asks for paths with "none repeated" said of edges, so there the word alone does not exclude repeated vertices. The L-34(a) and L-48(d) schemes call a cycle a "closed path" |
| connected | DA1 | all four (H1 gloss defective, H1-D1) | both packs |
| loop, multiple edge | DA1 | all four | C-7, C-10, C-14, C-20, C-31 use drawings with them |
| adjacent (joined by an edge) | not listed | C1 p3 | C-27(c) (Ore's condition speaks of vertices not adjacent); used in the schemes of C-18(a), C-27 and C-28(b)(iii) |
| simple | DA6 | C1 p3, H1 p3, O12 p346, O28 p856 | C-13(a)(i), C-18, C-27(c), C-28(b)(ii); L-11, L-12, L-37, L-38, L-40, L-43, L-50, L-54 |
| simple-connected / simple connected | DA6 writes "simple-connected" | C1 writes it hyphenated (p12); H1 uses both (hyphenated in the learning outcomes p21, two words elsewhere); O12 and O28 write two words; C1 MP5 writes "simply connected" (C1-D10) | current pack uses both: C-9, C-12, C-14, C-28 hyphenated; C-2, C-10 two words. Legacy: two words (L-12, L-37, L-50(b)) |
| degree / order | DA1 "degree" | H1 p4 and O12 p347 give "order" as another word | legacy schemes and reports also say "order" (L-8, L-15, L-19) |
| odd vertex, even vertex | not listed | H1 p4; O12 p357 | both packs |
| subgraph | DA1 | C1 p5, H1 p3, O12 p346, O28 p856 | C-10, C-14, C-16, C-25(b)(iii); L-58(c) |
| subdivision | DA1 | C1 p5 (one degree-2 vertex inserted), H1 p11 (once or more, zero allowed), O12 p347, O28 p856 | C-26 |
| tree, spanning tree | DA6, DB2 | C1 p12, H1 p3, O12 p356, O28 p856 | both packs |
| complete graph, Kₙ | DA5 | C1 p6, H1 p10, O12 p347, O28 p856 | L-8, L-11, L-15(b), L-16(b), L-21, L-23, L-30, L-55; C-9, C-16, C-18(a), C-19(b). L-32 and L-34 say "fully connected" (L-32 defines it) |
| bipartite, $K_{m,n}$ | DA5 | C1 p7 (**requires simple**), H1 p12, O12 p347, O28 p856 (no such condition) | C-3(a), C-4(b)(ii), C-6, C-25(a) asks for a definition; L-59 |
| adjacency matrix | DA5 | C1 p7, H1 p9, O12 p349 (reduced bipartite form p350), O28 p857 (H1 also says "incidence matrix", which is wrong, H1-D3) | C-9, C-18, C-27. L-1, L-4, L-5, L-9, L-26 use it for a two-set table (rows one set, columns the other). L-31 says "vertex to vertex table" |
| complement | DA5 | C1 p9 (a set of edges to add), H1 p11 (a graph, also "inverse"), O12 p351 (G′), O28 p857 (G′ or G with a bar) | C-18(c); L-55(c) describes it without the word |
| Eulerian, semi-Eulerian | DA2 | C1 p12, H1 p5, O12 pp.356-357, O28 p856 (Eulerian only) | both packs |
| traversable | not listed | **books disagree**: C1 p12 includes semi-Eulerian; O12 p356 and O28 mean Eulerian; semi-Eulerian is "semi-traversable" in O12 | not printed in the current pack |
| Hamiltonian cycle, tour | DA2 | C1 p13, H1 p5, O12 p356 ("tour"), O28 p856 | both packs; "tour" in L-14's scheme |
| planar, face (region) | DA3, DA4 | C1 pp.16-17, H1 p6, O12 p348, O28 p859 | both packs |
| isomorphic | DA7 | C1 p19, H1 p13, O12 p346, O28 p857 | C-13(b), C-16; L-39(d), L-45, L-50, L-57(b), L-58(c) |
| Chinese postman (postperson), route inspection | DB3 | H1 p5 names the route inspection problem (a gritting-lorry example) and leaves the method to its chapter 2 | legacy route entries, e.g. L-7, L-47 |

Notation: Kₙ and $K_{m,n}$ throughout. Euler's formula is written v − e + f = 2 (C1 p17), F + V = E + 2 (H1 p6), V + F − E = 2 (O12 p348, O28 p859).

## 4. Facts and formulas, with where printed

"Printed" means the statement is on the cited page or in the cited scheme. Lines marked "derived (J)" are consequences worked out here.

| ID | Fact, with its conditions | Books | Exam | Variants and cautions |
|---|---|---|---|---|
| F-1 | Sum of degrees = 2 × edges; a loop adds 2 to its vertex | C1 p5; O12 p348; O28 p856; H1 p4 gives the loop rule and Ex1.1 Q6 asks why a given degree sum is 14 | C-11, C-28(c), C-29, L-31(b) | |
| F-2 | The number of odd vertices is even | C1 p5; O12 p357; H1 p4 sets it as a proof | used (as an even degree sum) in L-12 (alternative), L-40(a), L-54(a) | |
| F-3 | Simple graph on n vertices: each degree ≤ n − 1. Connected with n ≥ 2: each degree ≥ 1 | C1 Ex1A Q8 p10 | C-28(b), L-12, L-37, L-40(b) | |
| F-4 | Simple graph, n ≥ 2: the degrees cannot all be different | no statement found; asked as a proof in a handshake setting, H1 Ex1.5 Q8 p21 | L-40(b)(ii) | |
| F-5 | Tree on n vertices has n − 1 edges; a connected graph on n vertices has at least n − 1 | C1 p12; O28 p856 (spanning tree) | C-2, C-22(a), L-17(a), L-36(a) | |
| F-6 | Kₙ has n(n − 1)/2 edges and every degree n − 1 | C1 p6; H1 p10; O28 p856; O12 asks it, Ex12.1B Q3 p355 | L-8, L-11, L-21, L-23 | |
| F-7 | $K_{m,n}$ has mn edges; degrees n (on the m side) and m | C1 p7; O28 p856; H1 p12 asks it | C-6 | |
| F-8 | Eulerian: **connected** with no odd vertex; has a closed trail using every edge once | C1 p12; H1 p5 and O12 p357 state the degree test **without "connected"** (H1-D2, O12-D3); O28 p856 states one direction | C-13(a)(ii), C-18(b); C-11(b) and C-21 use that every degree of an Eulerian graph is even | C1 p13 says the converse (degrees are enough) is much harder to prove |
| F-9 | Semi-Eulerian: **connected** with exactly two odd vertices; the trail runs from one to the other | C1 p12; H1 p5; O12 p357 | C-1, C-24(b), L-33, L-53 | two odd vertices in a disconnected graph is neither (C-18(b)) |
| F-10 | Kₙ is Eulerian when n is odd (n ≥ 3); K₂ is semi-Eulerian | exercises: C1 Ex1B Q7 p15, H1 Ex1.3 Q4 p13, O12 Ex12.2B Q6 p359 | L-8, L-15(b), L-16(b), L-21, L-23 | |
| F-11 | $K_{m,n}$ is Eulerian when m and n are both even; semi-Eulerian when one side is 2 and the other odd, or for $K_{1,1}$ | exercise H1 Ex1.3 Q4 p13 | L-41(d) (a disguised $K_{n/2,n/2}$: Eulerian when n is a multiple of 4) | |
| F-12 | Hamiltonian cycle: a cycle through every vertex exactly once; it uses as many edges as there are vertices | C1 p13; H1 p5; O12 p356 | L-11, L-19(b), L-21, L-25 | |
| F-13 | Kₙ (n ≥ 3) has (n − 1)!/2 Hamiltonian cycles when a cycle and its reverse count once | H1 E1.6 p11 | L-59 (says not to count the reverse) | **Conflict:** L-30 and L-34 schemes give (n − 1)!; H1 Ex1.2 Q7 asks for directions to be counted. The convention is not settled by the sources |
| F-14 | $K_{m,n}$ is Hamiltonian exactly when m = n ≥ 2 | exercises: C1 Ex1B Q10 p15, O12 Ex12.2B Q7 p359 | L-41(b)(ii) (a disguised case) | |
| F-15 | Ore: a simple graph with n ≥ 3 vertices in which every non-adjacent pair has degree sum at least n is Hamiltonian | none found | C-27(c), stated in the question | sufficient, not necessary: a 5-cycle fails the test and is Hamiltonian (J) |
| F-16 | Connected planar graph drawn without crossings: v − e + f = 2, counting the outer face | C1 p17 (also convex polyhedra); H1 p6; O12 p348; O28 p859 | C-4, C-5, C-11, C-12, C-13(c), C-15, C-17, C-19, C-21, C-24, C-27, C-30 | O28 states it for simple graphs only (O28-D3); it holds with loops and multiple edges (H1 Ex1.2 Q2, O12 E3; O12 p349 proves it by removing edges one at a time, on a graph with a loop and a double edge). H1 p21 key point omits the conditions (H1-D9) |
| F-17 | Kₙ is non-planar for n ≥ 5; $K_{m,n}$ for m, n ≥ 3 | O28 p859 | C-16, C-19(b) | |
| F-18 | Simple connected planar graph with V ≥ 3: E ≤ 3V − 6; if also bipartite, E ≤ 2V − 4. Breaking a bound proves non-planar; meeting it proves nothing | O28 pp.859-860 (conditions printed incompletely, O28-D1, D2) | not in any scheme | beyond the DA wording (J) |
| F-19 | Kuratowski: a finite graph is non-planar exactly when some subgraph is a subdivision of K₅ or $K_{3,3}$ (each counts as a subdivision of itself) | C1 p18; H1 pp.17-18; O28 p860 | C-13(c), C-19(b), L-59(c) | a bipartite graph cannot contain K₅ itself but can contain a subdivision of it (H1-D8); $K_{3,3}$ plus one edge inside a set is not bipartite yet has no K₅ subdivision (derived, J) |
| F-20 | Adjacency matrix, full form (vertices against vertices): entry = number of edges joining the pair; in a directed graph, the number of arcs **from** the row vertex **to** the column vertex (an edge with no arrow counts both ways). An undirected loop gives 2 on the diagonal, a directed loop 1 (O12 p350 E6). The full table of an undirected graph is symmetric, so an unsymmetrical full table means direction; a symmetrical one does **not** rule direction out, since equal numbers of arcs each way give equal entries (L-35(a)(iii): BE and EB). Reduced form for a bipartite graph: rows one set, columns the other; need not be square or symmetric | C1 pp.7-8; H1 pp.9-10; O12 pp.349-350, 353; O28 p857 | full: C-9, C-18, C-27, L-31 (entries of 2); reduced: L-1, L-4, L-5, L-9, L-26 | L-31(c) asks when a full table is not symmetrical (directed); L-14 is an unsymmetrical one-way table of times; an unsymmetrical reduced table says nothing about direction. H1 p9 and O12 p350 are worded as if direction always breaks symmetry, which paired arcs do not |
| F-21 | Complement of a simple graph: same vertices, exactly the missing edges; matrix: swap 0 and 1 off the diagonal. Edges n(n − 1)/2 − e; degree n − 1 − d (derived, J) | C1 p9; H1 p11; O12 p351; O28 p857 | C-18(c), L-55(c) | |
| F-22 | Isomorphic: a matching of vertices that keeps the number of edges between each pair and the number of loops at each vertex. Equal numbers of vertices and edges and equal degree lists are needed but do not prove it | C1 pp.19-20; H1 p13; O28 pp.857-858 | C-13(b), L-50, L-57(b) | O28 p857 states adjacency only, which is enough for simple graphs only (O28-D9; C1 Ex1C Q5 is the counter-case) |
| F-23 | Every cycle in a bipartite graph has an even number of edges; so a bipartite graph whose sets differ in size has no Hamiltonian cycle (derived, J) | O28 p860 uses faces of at least four edges in a bipartite graph | L-48(c)-(d) | |
| F-24 | A Hamiltonian graph has no vertex of degree 0 or 1, no edge and no vertex whose removal disconnects it (derived, J) | none found as a statement | L-39(b), L-42(c)(ii), L-43, L-47(c)(ii) | necessary, not sufficient |
| F-25 | A subdivision of K₅ has at least 10 edges and five vertices of degree at least 4; a subdivision of $K_{3,3}$ at least 9 edges and six of degree at least 3. A graph that can hold neither is planar (derived from F-19, J) | C1 WE1.23a p18-19 uses the degree count for K₅ | none found | ruling out only the direct subgraphs is not enough (K₃,₃ with one edge subdivided, J). Vertex-by-vertex elimination (the owner's method) and its limits: roadmap 2.10 |

Route-inspection fact from the networks topic, printed in a legacy scheme: an even number n of odd vertices can be paired in (n − 1)(n − 3)…1 ways (L-29(b); L-24(b) asks the six-vertex case, 15).

## 5. Question styles in textbook worked examples and exercises

Rows and locators are in [cases.md](cases.md). Counts of rows per group are in section 1.

| Style (J) | What is given and asked | Examples |
|---|---|---|
| Name it | A drawing or a vertex sequence: list parts; say whether it is a walk, trail, path or cycle and why not | C1 WE1.1-1.3; H1 E1.1; O12 Ex12.2A Q1 |
| Count with degrees | Degree list or counts: find an unknown, show a graph is impossible, bound a degree | C1 Ex1A Q6-8; C1 MP8, MP10; H1 Ex1.1 Q6-7 |
| Draw to order | "Draw a graph with …" (degrees, simple or not, connected or not, Eulerian/Hamiltonian combinations) | H1 Ex1.1 Q4-5; O12 Ex12.1A Q1, Ex12.2A Q4 |
| Enumerate | All trees, all subgraphs, all graphs on a few vertices; how many | C1 Ex1B Q9, Q11; O12 Ex12.2B Q5; O28 Ex28.1B Q2 |
| Prove a general result | Edge counts of Kₙ and $K_{m,n}$; odd-vertex count; trees are never Eulerian; a connected planar graph with V = E + 1 is a tree; complement of a disconnected graph is connected | C1 WE1.8, WE1.10, Ex1B Q3; H1 Activity 1.1, E1.2; O28 Ex28.1B Q7 |
| Convert a representation | Graph to adjacency matrix and back; bipartite reduced matrix; complement matrix | C1 WE1.11-12; H1 E1.4; O12 E4-E7 |
| Classify | Eulerian, semi-Eulerian or neither; Hamiltonian; give a trail; what edge to add | C1 WE1.15, Ex1B Q4; H1 Ex1.2 Q1; O12 Ex12.2A Q3, 12.2B Q3 |
| Redraw or apply Euler | Redraw with no crossings; verify v − e + f = 2; find a missing count | C1 Ex1C Q3-4, Q6-7; H1 E1.8-1.9; O12 Ex12.1A Q2 |
| Kuratowski | Decide planarity of a drawing or matrix; name the K₅ or $K_{3,3}$ subdivision, or argue that there is none (C1 WE1.23a, Ex1C Q11a; H1 E1.11, whose first graph is in fact non-planar, H1-D10; Ex1.5) | C1 WE1.23, Ex1C Q10-11, MP6, MP11; H1 Ex1.5 Q1-5; O28 Ex28.1A Q5, Q8 |
| Isomorphism | Give the relabelling; show two graphs are not isomorphic; drawing against matrix; self-complementary graphs | C1 Ex1C Q2, Q5, Q9; H1 Ex1.4 Q1-5; O28 Ex28.1B Q6 |
| Context | Bridges, floor plans, circuit wiring, hydrocarbons, state puzzles, conflict graphs, allocations | H1 Ex1.2 Q4-5, Ex1.3 Q6; O12 Ex12.2B Q1-2, E2; C1 Ex1A Q13 |

## 6. Exam chains counted across every entry

90 entries: 31 current (119 marks, 21 with a report) and 59 legacy (424 marks, 52 with a report; none for L-38, L-39, L-40, L-43, L-49, L-50, L-52). Each entry is placed in exactly one family by its main chain. The families are a grouping made here (J). Steps inside a family differ from entry to entry; read the entry before using it. Families F14 to F16 are networks work (DB) kept in the pack.

| Family (J) | Current | Marks | Legacy | Marks | All | Entries |
|---|---:|---:|---:|---:|---:|---|
| F1 Objective item (circle or tick) | 15 | 16 | 0 | 0 | 15 | C-2, C-5, C-6, C-7, C-9, C-10, C-12, C-14, C-16, C-17, C-20, C-26, C-29, C-30, C-31 |
| F2 Euler's formula with unknown counts | 4 | 29 | 0 | 0 | 4 | C-4, C-11, C-19, C-21 |
| F3 Faces or planar structure, then a second property | 3 | 13 | 1 | 4 | 4 | C-15, C-24, C-27, L-58 |
| F4 Several properties of one drawn graph in turn | 1 | 9 | 2 | 15 | 3 | C-13, L-39, L-42 |
| F5 Eulerian status and routes on given graphs | 1 | 3 | 3 | 16 | 4 | C-1, L-28, L-33, L-46 |
| F6 Hamiltonian cycles: meaning, examples, how many | 0 | 0 | 3 | 16 | 3 | L-34, L-44, L-59 |
| F7 Complete graphs and counts in n, often with a sketch | 0 | 0 | 6 | 37 | 6 | L-8, L-11, L-19, L-21, L-23, L-25 |
| F8 Degree arguments with unknowns or bounds | 1 | 14 | 5 | 31 | 6 | C-28, L-12, L-37, L-40, L-43, L-54 |
| F9 Add the fewest edges to gain a property | 0 | 0 | 4 | 31 | 4 | L-15, L-16, L-38, L-51 |
| F10 Build a graph from a rule or context, then test it | 0 | 0 | 7 | 62 | 7 | L-41, L-48, L-49, L-52, L-53, L-55, L-57 |
| F11 Representations: matrix, bipartite graph, allocation, complement | 3 | 17 | 6 | 17 | 9 | C-3, C-18, C-25, L-1, L-4, L-5, L-9, L-26, L-31 |
| F12 Isomorphism, including spanning trees | 0 | 0 | 2 | 14 | 2 | L-45, L-50 |
| F13 A list of edge lengths: least or greatest totals, then sketch | 0 | 0 | 4 | 26 | 4 | L-13, L-22, L-30, L-32 |
| F14 Minimum spanning tree on a network (DB) | 3 | 18 | 5 | 46 | 8 | C-8, C-22, C-23, L-2, L-3, L-6, L-17, L-36 |
| F15 Route inspection (DB) | 0 | 0 | 10 | 99 | 10 | L-7, L-10, L-18, L-20, L-24, L-27, L-29, L-35, L-47, L-56 |
| F16 Travelling salesman (DB) | 0 | 0 | 1 | 10 | 1 | L-14 |
| **Total** | **31** | **119** | **59** | **424** | **90** | |

### What each chain looks like

| Family | Steps from the givens | What differs between entries |
|---|---|---|
| F1 | Circle or tick; some apply one fact, others combine or compare properties (C-9, C-10, C-16, C-20, C-31) | fact used: tree size (C-2), Euler (C-5, C-12, C-17, C-30), $K_{m,n}$ edges (C-6), degree sum (C-29), semi-Eulerian drawing (C-7), matrix property (C-9), subgraph picture (C-10), tree and simple-connected subgraph sizes (C-14), K₅ inside a graph (C-16), Eulerian with Hamiltonian (C-20), subdivision (C-26), non-planar drawing (C-31) |
| F2 | Put the expressions for v, e, f into Euler's formula; solve; reject values by sign or by Eulerian parity; state counts or degree sum | one unknown with a quadratic (C-4, C-11, C-21) or two unknowns giving x² + y² = 25 (C-19); then drawings and claims (C-4), or K₆ non-planar (C-19) |
| F3 | Read or draw the graph; count faces or name a subgraph; then prove a second property | redraw as planar (C-15); judge a semi-Eulerian claim (C-24); prove Hamiltonian by Ore (C-27); draw K₅, $K_{3,3}$ and find one (L-58) |
| F4 | A sequence of property questions on the same graph(s) | simple, Eulerian, isomorphism, non-planarity (C-13); classify four graphs (L-39); Hamiltonian cycle, Eulerian status, remove an edge, not Hamiltonian (L-42) |
| F5 | Degrees, then Eulerian status, then a trail or a route length | claim to judge (C-1); unit-length route on three related graphs (L-28); definition and trail (L-33); which of three graphs (L-46) |
| F6 | State or use the definition; write cycles; count | four-vertex and n-vertex complete graph (L-34); cube (L-44); $K_{4,4}$ with a non-planarity proof (L-59) |
| F7 | Edge, spanning-tree and cycle counts, Eulerian condition, draw an example | numbers or general n; L-19 works with m vertices and n edges |
| F8 | Degree sum, parity and the limits of a simple or connected graph fix the unknowns; then draw or count | opens from linear programming (C-28); inequalities (L-12); regular graphs (L-37); d-expressions (L-40, L-43); count the graphs (L-54) |
| F9 | Count components and odd vertices; add the fewest edges for connected, Hamiltonian, Eulerian or semi-Eulerian | four squares (L-15), three triangles (L-16), two triangles with simple and non-simple cases (L-38), square and segment (L-51). All start disconnected; rules in roadmap 3.2 |
| F10 | Turn a rule or situation into a graph; classify it; find cycles, trails or paths | number labels (L-41, L-48, L-53), floor plans (L-49, L-52), a complement for pairing people (L-55), switch states and a cube isomorphism (L-57) |
| F11 | Read one representation and produce another; sometimes allocate or test a property | allocation (C-3), allocation with a definition and a reason (C-25), matrix to completeness, status and complement (C-18), plain conversions (L-4, L-5, L-9, L-26), no matching (L-1), table with multiple edges (L-31) |
| F12 | Find spanning trees or a correspondence; decide isomorphism; make a non-isomorphic example | spanning trees then compare (L-45); mapping then a non-isomorphic example (L-50) |
| F13 | Settle what the graph may have (loops, multiple edges); sort the lengths; least tree: the shortest ones; greatest: depends on what is allowed (roadmap 3.2); sketch a graph achieving a value | the schemes of L-13 and L-30 use multiple edges that the questions do not announce; L-13(c) and L-30(c) could use loops instead (9.2) |
| F14-F16 | Networks algorithms; see the entries | recorded for completeness; they belong to the networks topic |

### Demands that cut across families (J tags; an entry can carry several)

Counted over all 90 entries, where the idea has to be decided or used, including as one of the options.

| Demand | Current | Legacy | All | Entries |
|---|---:|---:|---:|---|
| Eulerian or semi-Eulerian status, trail or condition | 11 | 33 | 44 | C-1, C-4, C-7, C-9, C-11, C-13, C-18, C-20, C-21, C-24, C-28; L-7, L-8, L-10, L-11, L-15, L-16, L-18, L-19, L-20, L-21, L-22, L-23, L-24, L-25, L-27, L-28, L-29, L-31, L-33, L-35, L-38, L-39, L-41, L-42, L-43, L-46, L-47, L-48, L-49, L-51, L-52, L-53, L-56 |
| Hamiltonian | 3 | 23 | 26 | C-16, C-20, C-27; L-8, L-11, L-14, L-15, L-16, L-19, L-21, L-22, L-25, L-30, L-34, L-38, L-39, L-41, L-42, L-43, L-44, L-47, L-48, L-49, L-51, L-53, L-59 |
| Tree or spanning tree | 7 | 17 | 24 | C-2, C-4, C-8, C-9, C-14, C-22, C-23; L-2, L-3, L-6, L-8, L-11, L-13, L-17, L-19, L-21, L-22, L-23, L-25, L-27, L-30, L-32, L-36, L-45 |
| Euler's formula | 12 | 0 | 12 | C-4, C-5, C-11, C-12, C-13, C-15, C-17, C-19, C-21, C-24, C-27, C-30 |
| Bipartite | 4 | 9 | 13 | C-3, C-4, C-6, C-25; L-1, L-4, L-5, L-9, L-26, L-41, L-48, L-58, L-59 |
| Adjacency matrix or table | 3 | 6 | 9 | C-9, C-18, C-27; L-1, L-4, L-5, L-9, L-26, L-31 |
| Planar or not | 6 | 2 | 8 | C-9, C-13, C-15, C-16, C-19, C-31; L-39, L-59 |
| Contains K₅ or $K_{3,3}$, or Kuratowski | 4 | 2 | 6 | C-13, C-16, C-19, C-31; L-58, L-59 |
| Isomorphism | 1 | 4 | 5 | C-13; L-39, L-45, L-50, L-57 |
| Complement | 1 | 1 | 2 | C-18; L-55 |

Judging or explaining a printed claim appears in the current pack at C-1(b), C-4(b)(ii), C-4(c)(ii), C-13(a)(ii) and C-24(b). C-13(b) asks for a comment.

## 7. Diagrams and representations

| Representation | What it encodes | Seen in |
|---|---|---|
| Drawn graph with dots, labelled or unlabelled | dots are vertices; a crossing without a dot is not a vertex; positions and edge shapes carry no meaning (C1 p3, O12 p346) | all sources |
| Multiple edges and loops as arcs and rings | each arc or ring is a separate edge | C-7, C-10, C-14, C-20, C-31; C1 WE1.3 |
| Drawings compared as options (which is …?) | one of four figures | C-7, C-10, C-26, C-31 |
| Dot template for a drawing | vertex dots given, edges drawn by the student | C-15(b), C-28(c)(ii) |
| Two-column bipartite drawing | one set in each column | C-3, C-25; L-1, L-4, L-5, L-9, L-26 |
| Coordinate grid with partly drawn boundary lines and a region to label | a linear programming region, not a graph in this topic's sense | C-28(a) |
| Full 0/1 or count matrix | adjacency between all vertices, with multiplicity. For a bipartite graph with each set listed together: two square blocks of zeros, and two other blocks that are transposes of each other | C-9, C-18, C-27; L-31; O12 p350 E5 |
| From/To tick tables | two tables of one-way links (lifts, runs), each a rectangular grid whose origin and destination labels differ | H1 Ex1.3 Q7 p13 |
| Vertex boxes for a colouring | a box beside each vertex for its colour | H1 Ex1.5 Q6 p20 |
| Reduced (two-set) 0/1 table | edges of a bipartite graph, rows one set and columns the other | L-1, L-4, L-5, L-9, L-26; O12 pp.350, 353 |
| Blank degree table | the degree of each vertex, filled in | C-1(a) |
| Table of expressions for v, e and f | counts written in an unknown | C-11(b), C-21 |
| "Can do" table or list | a bipartite graph in words | C-3, C-25 |
| Weighted network or table of weights | weights on arcs; lengths in the drawing are not to scale (J) | F14-F16 entries |
| Plan of rooms or floors | rooms are vertices, doors are edges; an outside region may be a vertex | L-49, L-52; O12 E2 p358, Ex12.2B Q1 |
| Solids and cube pictures | edge graph of a solid | C-24; L-44, L-57; C1 WE1.18, WE1.21 |
| Rule-defined vertex labels | edges defined by arithmetic on the labels | L-41, L-48, L-53; C1 Ex1A Q5, MP3 |
| Grids (knight moves, game cells, town maps) | edges defined by a move or a rule | C1 WE1.17, MP9; H1 p1 |

Traps in printed diagrams: H1 Fig 1.16 has dots at crossings (H1-D4); two corners of a C1 graph have no dots (C1-D7); several legacy figures have lost lines (section 8).

## 8. Errors and pitfalls

### 8.1 From examiner reports

Figures and judgements in this table are the reports' own. Current reports are `Cm.pdf` pp.21-24; legacy reports `L1m.pdf` pp.54-59.

| Error | Where reported |
|---|---|
| Eulerian shown with even degrees only, connectivity not stated (report: fewer than one in ten stated it) | C-13(a)(ii), p22 |
| One reason only for "simple" (no loops, or no multiple edges) | C-13(a)(i), p22 |
| "Odd vertices" or "an odd number of vertices" where the oddness of each degree had to be stated (other legacy schemes accept "odd vertices") | L-8(b)(ii), p54 |
| Cycle or face count noted but not linked to why a tree is impossible | C-4(c)(ii), p21 |
| Semi-Eulerian drawing with only three edges, or with all four degrees odd; drawing with no vertex dots | C-4(c)(i), C-4(b)(i), p21 |
| Second root of the quadratic not rejected with a valid reason; a squared count argued to be negative | C-4(a)(i) p21; C-11(b) p22 |
| Too many edges for a given degree sum | C-11(a), p22 |
| Too many or too few edges when drawing to a degree list | C-28(c)(ii), p24 |
| Degree sum not used; answers not given as pairs or breaking an inequality | C-28(c)(i), p24 |
| Limit explained without naming the property (connected, simple); previous part restated | C-28(b), p24 |
| Equal degrees taken to prove isomorphism | C-13(b) p22; L-57(b) p59 |
| Numerical face-counting offered to prove non-planarity | C-13(c), p22 |
| Euler's formula misquoted | C-15(a), p23 |
| Redrawing left unchanged or with edges missing | C-15(b), p23 |
| Bipartite definition without "no edge inside a set" | C-25(a), p23 |
| Explanation with no reference to the graph or graph terms | C-25(b)(ii), p23 |
| Ore's condition compared with the wrong number | C-27(c), p23 |
| Letters used instead of dots; a wrong adjacent pair | C-27(a), p23 |
| Wrong arc chosen (AB for BC) in a spanning tree | C-8, p22 |
| Multiple edges used where a simple graph was required, or odd degrees left | L-11(b), p55 |
| "Degree" read as an angle | L-12, p55 |
| "Show" answered by trying numbers; "2 and 6" for the degree limits | L-12, p55 |
| Adding edges changed the minimum spanning tree; greatest length taken from the largest weights | L-13, p55 |
| Definition given when an example was asked; tour left incomplete; "can be improved" for "might" | L-14, p55 |
| Hamiltonian and Eulerian confused | L-15, L-16 p55; L-53 p58 |
| Degree property known but not turned into a condition on n | L-15(b), p55 |
| "In terms of n" ignored | L-8(c), p54 |
| All degrees said to be even, then odd vertices drawn | L-19(c), p56 |
| Extra edges added so that the spanning tree length changed | L-22(d), p56 |
| Spanning tree drawn but the remaining arcs not added successfully | L-30(c), p57 |
| Edge count of a complete graph not known | L-23, p56 |
| Odd or impossible values of the common degree; non-integer edge counts | L-37, p58 |
| "It has no cycle through every vertex" offered as the reason | L-42(c)(ii), p58 |
| Only the strongest matched the trees to the given isomorphic trees | L-45(b), p58 |
| Reason for not Hamiltonian unconvincing | L-48(d), p58 |
| Not seeing that two edges suffice to make Eulerian | L-51(c), p58 |
| Count of Hamiltonian cycles in $K_{4,4}$ not managed | L-59(b), p59 |
| Vague description of an Eulerian cycle | L-33(a), p57 |
| Edge asked for, vertex given | L-2 p54; L-3 p54; L-6 p54 |
| Number of times a vertex appears on the route not found (2 a common wrong answer on L-10) | L-10(c) p54; L-18(c) p56 |
| Least Hamiltonian and Eulerian lengths rarely right | L-22(b)-(c), p56 |
| A common wrong answer of 72 | L-25(a)(ii), p57 |
| Wrong base total; one repeated edge left out; the new odd vertices not seen | L-27(b), p57 |
| Link between two parts not seen | L-30, p57 |
| Very few correct answers | L-32(b)(iii), p57 |
| Answers to (a)(ii) and (a)(iii) interchanged; 4 the popular wrong answer to (b)(ii) | L-15, p55 |
| Greatest length given as 65 (13 + 17 + 17 + 18), the almost universal wrong answer | L-13(b), p55 |
| Second correct allocation not found | C-3(b), p21 |
| Harder term: fewer right than for "tree" (the report's suggestion) | C-14(b), p22 |
| The leftover bipartite graph drawn instead of the two one-to-one assignments | C-25(b)(iii), p23 |
| Linear programming: wrong feasible region or y = x not drawn; wrong vertex | C-28(a)(i)-(ii), p24 |
| Two inequalities added together, or an earlier one repeated | C-28(b)(iv), p24 |
| Cycle not closed back to its start (no marks lost) | L-42(a), p58 |
| Edge count and Eulerian condition the hardest parts | L-21(a)(i), (b)(ii), p56 |
| Condition for a complete graph to be Eulerian often missed | L-23(c)(iii), p56 |
| The three pairing totals thought to be equal | L-20(b), p56 |
| Order not shown when working on the matrix | L-14, p55 |
| Links quoted without saying why they block a matching | L-1(b), p54 |
| One edge left out when drawing a bipartite graph from a matrix | L-4, p54 |
| The part on the least number of edges of a connected graph was beyond nearly all | L-19(a)(ii), p56 |
| Definition of a Hamiltonian cycle incomplete; count on n vertices not known | L-34, p57 |
| Number of ways of pairing odd vertices not known | L-24(b) p56; L-29(b) p57 |
| Spanning tree: an edge not in the tree (FH) included, or vertices unlabelled; Kruskal used when Prim was asked | L-17 p56; L-36 p57 |
| Reason for an unsymmetrical table (directed graph) not seen | L-31(c), p57 |
| Counts given with no working; algorithm working not shown | L-57 p59; L-56 p58 |
| Route inspection: direct road used instead of the shortest path; pairings not all shown; no route given; semi-Eulerian variants not handled | L-7, L-10 p54; L-18, L-20, L-24 p56; L-29, L-35 p57; L-56 p58 |

Report slips: L-26's report talks about alternating paths, which the question does not ask; L-37's says the degree cannot exceed 9 (the limit is 8); L-48's cites the wrong part; L-54's mentions planarity, which is not asked; L-58's prints "K" for K₅.

### 8.2 Warnings the books give

| Warning | Page |
|---|---|
| Complete is not the same as connected | C1 p6 |
| Hamiltonian (vertices) is not Eulerian (edges) | C1 p13; H1 p5 |
| A planar graph need not be drawn without crossings | C1 p16 |
| Equal degree lists are necessary, not sufficient, for isomorphism | C1 p20; O28 p858 |
| One drawing does not prove a deduction about degrees | C1 WE1.16 p13 |
| In a trail vertices may repeat | H1 p2 |
| Passing E ≤ 3V − 6 does not prove planarity | O28 p860 |

## 9. Printed defects and source conflicts

### 9.1 Defects that affect the mathematics

| Source | Defect |
|---|---|
| H1 E1.11 p19 | a graph containing $K_{3,3}$ is said to be planar (H1-D10) |
| H1 E1.4 p10 | drawing does not match its matrix (H1-D6) |
| C-22(a) scheme, Cm p12 | the typical argument does not show that fewer than 6 is impossible (J) |
| C-18(b) scheme, Cm p9 | "two vertices of odd degree" offered as a reason for not Eulerian, which does not by itself give "neither" (J) |
| H1 p2 | "connected" glossed as having no isolated vertex (H1-D1) |
| O28 p859 | "every edge borders two faces" is false when there is a bridge (O28-D1) |
| O28 p857 | isomorphism defined by adjacency alone, wrong for multiple edges and loops (O28-D9) |
| O12 12.2 E1 p357 | "Hamiltonian cycle" omits a vertex; the graph is Eulerian, not semi-Eulerian (O12-D1, D2) |
| C1 WE1.23b pp.18-19 | described redrawing still crosses (C1-D6) |
| C1 MP9 p26 | the graph to be shown Eulerian is disconnected (C1-D11) |
| C1 Ex1A Q11c p11 | answer not unique (C1-D9) |
| L-59 figure | edges B–Q and C–R missing, so it is not $K_{4,4}$ |
| L-49 scheme | extra edge B–C; its status answer is wrong for the printed plan and its cycle is not a cycle |
| L-57(b) scheme | vertex map swaps two labels and is not an isomorphism |
| L-58 scheme | one branch vertex mislabelled |
| L-26, L-38, L-41 scheme figures | a line or lines missing |
| L-12 scheme | an inequality printed the wrong way round |

Full lists: books C1 (11 items), H1 (12), O12 (6) and O28 (8) in [books-notes.md](books-notes.md); codes withdrawn after audit round 1 (C1-D3, C1-D13, O12-D6, O12-D8, O28-D7) are not reused. Current pack 9 items and legacy 26 items are in the two exam records.

### 9.2 Conflicts the sources leave open

| Point | The sources |
|---|---|
| Is a cycle the same as its reverse? | Yes: H1 Ex1.1 Q1, E1.6, L-59. No: H1 Ex1.2 Q7, schemes of L-30 and L-34 |
| May "graph" be non-simple (loops, multiple edges) when not said? | Yes by force in C-11(a) (no simple graph meets it; the scheme draws a triple edge, and one edge with a loop at each end also fits). The L-13(b) scheme maximum of 60 assumes multiple edges and no loops; L-13(c) and L-30(c) cannot be simple, but loops can replace the schemes' multiple edges; C-4(c)(i) wording also allows more than one answer |
| "Path" | see section 3 |
| "Traversable" | see section 3 |
| Bipartite: must the graph be simple? | C1 yes; H1, O12, O28 no such condition |
| Complement: a set of edges or a graph? | C1 edges; H1, O12, O28 a graph |

## 10. Limits

- Textbooks: four extracts only, one chapter or section each. No exercise answers are printed, so exercise results in cases.md are this folder's own. The round 1 textbook audit agent re-solved them and found no wrong answer (open-ended asks: the one recorded instance only).
- Exams: the current pack prints no series, year or level, so no entry is assigned to AS or A level from the source, and counts by year or paper are not possible.
- The legacy pack shows an earlier specification's styles. It is not evidence of what the current specification includes.
- Families and demand tags are one classifier's judgement (J).
- Built and audited by agents (two full rounds on the current pack and specification, legacy pack and textbooks, then a focused check and a chain check); then a later Codex audit (27 Dec 2026) that found two blockers, whose fixes a fresh agent checked with no blocker left; not independently approved. See [correction-register.md](correction-register.md).
