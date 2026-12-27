# DA textbook cases

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

Sources: C1 (Cambridge ch.1, 27 pages), H1 (Hodder ch.1, 21 pages), O12 (Oxford ch.12, printed pp.345-359), O28 (Oxford ch.28, printed pp.855-863). Every page of the four extracts was viewed as an image. C1 page numbers are PDF pages; the others are printed pages. No extract prints answers to its exercises: for exercise rows the last column is this pass's own result, and for worked examples it records the check of the printed solution. Defect codes are listed in books-notes.md. Textbook questions carry no marks.

The grouping is a judgement (J). Each worked example, exercise question, mixed question, activity and prompt has one row, placed under its main ask; other asks are listed in the same row. No rows are merged.

## Counts per book

| Group | C1 | H1 | O12 | O28 | All |
|---|---|---|---|---|---|
| Read or name features of a given graph (walk, trail, path, cycle, loop, multiple edge, lists) | 6 | 3 | 1 | 0 | 10 |
| Degrees, degree sum, parity and impossibility arguments | 9 | 3 | 2 | 0 | 14 |
| Draw or count graphs that meet stated conditions | 1 | 2 | 3 | 1 | 7 |
| Trees | 6 | 3 | 3 | 0 | 12 |
| Subgraphs and subdivisions | 2 | 1 | 2 | 3 | 8 |
| Complete and complete bipartite graphs | 6 | 5 | 1 | 0 | 12 |
| Adjacency matrices | 4 | 3 | 5 | 0 | 12 |
| Complement | 2 | 2 | 3 | 2 | 9 |
| Eulerian, semi-Eulerian and traversability | 11 | 4 | 7 | 0 | 22 |
| Hamiltonian cycles | 5 | 5 | 1 | 0 | 11 |
| Planarity by drawing, faces and Euler's formula | 9 | 7 | 2 | 2 | 20 |
| Kuratowski's theorem (DA4, A level only) | 5 | 7 | 0 | 5 | 17 |
| Isomorphism (DA7, A level only) | 8 | 6 | 1 | 4 | 19 |
| Model a context with a graph | 2 | 0 | 4 | 1 | 7 |
| Outside DA (directed graphs, networks, colouring, pigeonhole and similar) | 0 | 4 | 6 | 0 | 10 |
| **Total** | 76 | 55 | 41 | 18 | 190 |

## Read or name features of a given graph (walk, trail, path, cycle, loop, multiple edge, lists)

Rows: C1 6, H1 3, O12 1, O28 0 (total 10).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.1 p2 | Drawing with five labelled vertices | List vertices and edges | - | First contact with the terms | A to E; AB, AC, AD, BC, BE |
| C1 WE1.2 p2-3 | A graph and several vertex sequences | Say which are walks, trails, cycles and why not | Definitions of p2 | Gives one failing reason where two apply | One rejected cycle repeats a vertex and also an edge |
| C1 WE1.3 p3-4 | Five small graphs | Which have loops, which multiple edges | - | Visual identification | Checked, agrees |
| C1 Ex1A Q1 p10 | 5-vertex graph with a double edge | Simple or not, with reason | - | - | Not simple (two CD edges) |
| C1 Ex1A Q5 p10 | Vertices 1 to 6 joined when one divides the other | a draw; b a cycle; c trail from 5 visiting each vertex once | - | Rule-built graph | e.g. cycle 1-2-4-1; 5-1-3-6-2-4 |
| C1 MP3 p25 | Labels 2,4,5,7,8 joined when the sum is a multiple of 3 | a draw; b list all cycles | - | It is K3,2 | Three 4-cycles |
| H1 E1.1 p2 | Two routes in a town graph | Name each as precisely as possible | Definitions of p2 | Walk, trail, closed trail, path hierarchy | Closed trail; path |
| H1 Ex1.1 Q1 p4 | 5-vertex graph | (i) all cycles through A; (ii) why a sequence is not a cycle; (iii) what it is | Direction ignored | Enumeration | 5 cycles; repeats a vertex; a closed trail |
| H1 Ex1.3 Q8 p13 | K4 and K5 | (i) list paths A to B; (ii) show 16 in K5 | No repeated vertex | Path counting | 5; 1 + 3 + 6 + 6 |
| O12 12.2A Q1 p358 | Prism graph | a paths of 3 and 5 edges; b cycles of 3 and 5 vertices; c Hamiltonian cycle; d why a sequence is not a path | - | - | e.g. ADFC; ABEDFC; BACB; repeats C |

## Degrees, degree sum, parity and impossibility arguments

Rows: C1 9, H1 3, O12 2, O28 0 (total 14).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.4 p4-5 | Set of small graphs, vertices A to P | Degree of every vertex, total, explain total = 2E | - | Leads to the handshake result | Checked, agrees |
| C1 Ex1A Q2 p10 | Graph of Q1 | Show degree total = 2E | - | - | 3,3,3,4,3 = 16 = 2 x 8 |
| C1 Ex1A Q3 p10 | 8 vertices, 6 edges | Degree total | - | - | 12 |
| C1 Ex1A Q6 p10 | Degrees 1,2,3,4,5 | Why impossible | Any graph | Parity | Total 15 is odd |
| C1 Ex1A Q7 p10 | Simple, 6 vertices, degrees 2,2,3,4,4,k | a k odd; b k if 8 edges; c maximum edges | Simple | Parity plus bound | k = 1; 10 edges (k = 5) |
| C1 Ex1A Q8 p10 | Degrees 1,2,3,4 on 4 vertices | Why no simple graph | Simple | Bound n - 1 | Degree 4 exceeds 3 |
| C1 Ex1B Q12 p15 | 4 vertices, degrees 1,2,3,4 | a edges; b why not simple-connected; c how many graphs | c does not say whether disconnected count (C1-D12) | Counting multigraphs | 5; degree 4 > 3; 16 in all, 9 connected (enumerated) |
| C1 MP1 p25 | Connected, degrees 2,2,3,3,4 | Edges (multiple choice) | - | - | 7 |
| C1 MP5 p25 | Degrees 1,3,3,3 | Why not simple-connected | Wording says simply connected (C1-D10) | - | Three degree-3 vertices would force the fourth to 3 |
| H1 Activity 1.1 p4 | Any graph | Prove the number of odd vertices is even | - | Proof | Degree total is 2E |
| H1 Ex1.1 Q6 p4 | Simple connected, 5 vertices, 7 edges, degrees 2 to 4 | (i) why total 14; (ii) two degree tallies; (iii) draw | Simple connected | Three tallies exist | (n2,n3,n4) = (1,4,0), (2,2,1), (3,0,2) |
| H1 Ex1.1 Q7 p5 | Regular simple connected graphs on 7 and 8 vertices | (i) values of d and edges; (ii) draw d = 3, other d; (iii) explain parity | Simple connected | Parity of nd | 7: d = 2,4,6 with 7,14,21 edges; 8: d = 2 to 7 |
| O12 E2 p348 | Integers 2 to 9 joined when coprime | a draw; b edges, degree total and their relation | - | Leads to handshake | 19 edges, total 38; drawing verified |
| O12 12.2A Q5 p358 | Simple connected, 5 vertices, 5 edges | a degree total; b exactly one degree 4, classify; c Hamiltonian one | Simple connected | - | 10; 4,2,2,1,1 semi; C5 |

## Draw or count graphs that meet stated conditions

Rows: C1 1, H1 2, O12 3, O28 1 (total 7).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.5 p5 | 3 vertices, 6 edges | Degree total; why loops or multiple edges are forced; draw three | Graphs need not be connected | Several answers | Total 12; three drawings are valid |
| H1 Ex1.1 Q4 p4 | 6 vertices all degree 3 | Draw one not connected and not simple | - | Open | Many answers |
| H1 Ex1.1 Q5 p4 | Degree-count table for four graphs | Draw each | Last two need loops or multiple edges | Table to graph | Star; wheel; loop plus double edge; loop plus two pendants |
| O12 E1 p347 | 4 vertices, degrees 4,2,1,1 | Draw one | Loops and multiple edges allowed | Says others exist | 6 graphs up to isomorphism: 2 connected, 4 not |
| O12 12.1A Q1 p352 | Four lists of vertex orders | a to d: draw a connected graph | b, c and d need loops or multiple edges | Simple graphs impossible for b, c, d | Each possible |
| O12 12.2A Q4 p358 | 5 vertices, simple connected | Four graphs for the four Eulerian and Hamiltonian combinations | Simple connected | - | Two triangles at a vertex; C5 plus chord; star; C5 |
| O28 28.1B Q2 p862 | Small graphs | a simple on 3; b simple connected on 4; c 3 vertices of degree 4, connected and not | Wording of a ambiguous (O28-D6) | Enumeration | 4; 6; 4 connected and 3 more (enumerated) |

## Trees

Rows: C1 6, H1 3, O12 3, O28 0 (total 12).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.14 p12 | Four vertices | Two different trees and their degree lists | Simple-connected | - | Path 1,1,2,2 and star 1,1,1,3 |
| C1 Ex1A Q12 p11 | Connected, 6 vertices, 5 edges | Why it must be simple | Connected | A tree argument | A loop or repeat would leave too few edges to connect |
| C1 Ex1B Q1 p14 | Four graphs | Which are trees | - | Graph A has two undotted corners (C1-D7) | B and C |
| C1 Ex1B Q5 p14 | Trees on 5 vertices | a degree total; b fewest leaves; c largest degree; d all degree lists | - | Four parts | 8; 2; 4; {1,1,2,2,2} {1,1,1,2,3} {1,1,1,1,4} |
| C1 Ex1B Q9 p15 | 6 vertices | Draw all six trees with degrees | Up to isomorphism | Enumeration | (1,1,2,2,2,2); (1,1,1,2,2,3) twice; (1,1,1,1,3,3); (1,1,1,1,2,4); (1,1,1,1,1,5) |
| C1 Ex1B Q11 p15 | K3,3 | Number of different trees on 4, 5, 6 vertices that are subgraphs | - | Embedding restriction | 2; 2; 3 |
| H1 E1.2 p7 | Connected planar graph with V = E + 1 | Show it is a tree | Connected planar | Proof by Euler | Agrees |
| H1 discussion p3 | Simple connected, n vertices | Fewest edges | - | - | n - 1 |
| H1 Ex1.1 Q2 p4 | 5 vertices, 4 edges | Three different trees | - | - | Path, star, fork |
| O12 12.2A Q2 p358 | Six graphs | Which are trees | - | c is disconnected, others have cycles | a, d, e |
| O12 12.2B Q2 p359 | Saturated hydrocarbons | Two 4-carbon trees; hydrogen count | Degrees 4 and 1 | Context | Two isomers, 10 |
| O12 12.2B Q5 p359 | Trees on 5 and 6 vertices | How many distinct | Up to isomorphism | Enumeration | 3; 6 |

## Subgraphs and subdivisions

Rows: C1 2, H1 1, O12 2, O28 3 (total 8).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.6 p5-6 | A given graph | Draw a subgraph and a subdivision | - | One example each | Agrees |
| C1 Ex1C Q8 p21-22 | 2 by 1 ladder, 6 vertices, 7 edges | Three different 5-edge subgraphs; use degrees to show they differ | A level mark | Degree lists as invariant | e.g. (1,1,2,2,2,2) (1,1,1,1,3,3) (1,1,1,2,2,3) |
| H1 discussion p11 | K4 | Is it a subgraph of a subdivision of K4 | - | Tests the zero-subdivision convention | Only when nothing is inserted |
| O12 12.1A Q3 p352 | Prism graph and three small graphs | a the one that is not a subgraph; b vertex and edge sets of the others | - | Odd one out | B (two triangles sharing an edge) |
| O12 12.1A Q4 p352 | Two graphs | Which is a subdivision of K4; extra vertices | - | - | Graph 1; A, E, F |
| O28 28.1A Q1 p860 | Triangle and a square with a diagonal | a subgraph isomorphic to the triangle; b subgraph isomorphic to a subdivision of it | - | - | DEF or EFG; the 4-cycle |
| O28 28.1A Q2 p860 | 5-vertex graph | Subgraph that subdivides K4 | - | - | Branch A, B, D, E with C on A-E |
| O28 28.1A Q3 p860 | 5-vertex graph | Subgraph isomorphic to K3,2 | - | - | {C,D} to {A,B,E} |

## Complete and complete bipartite graphs

Rows: C1 6, H1 5, O12 1, O28 0 (total 12).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.7 p6 | n = 4 | Draw K4 | - | - | 6 edges |
| C1 WE1.8 p6 | $K_n$ | Explain why n(n-1)/2 edges | Simple graph | Counting argument | Agrees |
| C1 WE1.9 p7 | K4,2 | Draw it | Two sets shown as rows | - | 8 edges |
| C1 WE1.10 p7 | $K_{m,n}$ | Explain why mn edges | - | Two arguments (direct, degree sum) | Agrees |
| C1 Ex1A Q4 p10 | K5 | Number of edges | - | - | 10 |
| C1 Ex1B Q7 p15 | Seven named K graphs | a edge counts; b which are Eulerian | - | Says six graphs, lists seven (C1-D8) | 3,6,10,6,8,9,12; K3, K5, K2,4 |
| H1 E1.5 p10 | $K_n$ | Number of edges | - | Sum argument | n(n-1)/2 |
| H1 discussion p12 (first) | $K_{m,n}$ | Number of edges | - | - | mn |
| H1 discussion p12 (second) | Complete bipartite graph | Why not a complete graph | False for K1,1 (H1-D7) | - | Same-side vertices are not joined |
| H1 Ex1.1 Q3 p4 | 8 objects joined when same colour | (i) add the certain edges; (ii) edges if two groups merge | Same colour is transitive | Complete components | Add 6; 28 |
| H1 Ex1.3 Q5 p13 | $K_n$ | Another proof of the edge count | - | Proof | Handshake |
| O12 12.1B Q3 p355 | $K_n$ | a degree; b edges by handshake | - | - | n-1; n(n-1)/2 |

## Adjacency matrices

Rows: C1 4, H1 3, O12 5, O28 0 (total 12).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.11 p7-8 | Matrix with a loop | Draw the graph; meaning of row sums | Loop counted 2 on diagonal | Matrix to graph | Agrees |
| C1 WE1.12 p8-9 | Graph with a double edge and a loop | Write the matrix | Loop counted 2 | Graph to matrix | Agrees |
| C1 Ex1A Q9 p10 | Connected, 4 vertices, 3 edges | Matrix with, then without, a degree-3 vertex | Connected | Both are trees | Star; path |
| C1 Ex1A Q10 p10-11 | 5 by 5 matrix | a edges; b show bipartite; c still bipartite after subdividing XY | - | Matrix plus subdivision | 4 edges; sets {V,Y} and {W,X,Z} |
| H1 E1.4 p10 | 3 by 3 matrix with loops | Draw the graph | Loop counted 2 | - | Printed drawing wrong (H1-D6) |
| H1 Ex1.3 Q1 p12 | 4 by 4 matrix with a loop | Draw graph | - | - | AB, AC twice, BD, CD, loop at C |
| H1 Ex1.3 Q2 p12 | Graph with a loop on an isolated vertex | Write matrix | Disconnected | - | Loop gives 2 |
| O12 E4 p349 | 4-vertex graph with a loop and a double edge | a vertex and edge sets; b matrix | Loop counted 2 | Edge set drops one CD (O12-D4) | Matrix agrees |
| O12 E5 p350 | Bipartite graph | Matrix, then reduced form | - | Reduced bipartite matrix | Agrees |
| O12 12.1A Q5 p352 | 5-vertex graph with a double edge | Write matrix | - | - | Degrees 4,3,4,4,3 |
| O12 12.1A Q6 p353 | Two matrices | Draw graphs | Includes a double edge and a loop | - | - |
| O12 12.1A Q8 p353 | Two reduced matrices | Draw bipartite graphs | - | Reduced form | 6 and 8 edges |

## Complement

Rows: C1 2, H1 2, O12 3, O28 2 (total 9).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.13 p9 | Friendship graph of six people | Draw complement; say what it means | Simple graph | Context meaning | 9 edges |
| C1 Ex1A Q11 p11 | K2,5 | a edges in complement; b meaning; c edges of a connected 7-vertex subgraph with fewer edges | - | Part c not unique (C1-D9) | a 11; b pairs in the same set; c any of 6 to 9 |
| H1 Ex1.3 Q3 p13 | 5 by 5 matrix | Matrix of complement | Simple | From matrix | AB, AD, BC, BD, BE |
| H1 Ex1.3 Q6 p13 | Which person does which of 6 tasks | (i) conflict graph; (ii) complement and use it; (iii) further information | - | Complement cliques give sessions | 11 edges; complement AB, AD, BD, CE; three sessions; durations |
| O12 E7 p351 | 5-vertex simple graph | Matrix, complement matrix, draw complement | Simple | Swap off-diagonal | Agrees |
| O12 12.1A Q7 p353 | 6-vertex graph | a matrix; b complement matrix and drawing | Simple | - | G 8 edges; complement 7 |
| O12 12.1B Q4 p355 | Friendships among five | a matrix; b graph; c complement and meaning; d is K4 a subgraph | Simple | Context | 8 edges; complement 2; yes, one K4 |
| O28 28.1A Q7 p861 | 5 by 5 matrix | a complement matrix; b draw both; c isomorphic? | c uses A level idea | - | No: triangle in G, 4-cycle in the complement |
| O28 28.1B Q7 p863 | Disconnected graph | a complement; b when complement is forced non-planar; c prove complement connected | c is a proof | General result | b both parts >= 3 |

## Eulerian, semi-Eulerian and traversability

Rows: C1 11, H1 4, O12 7, O28 0 (total 22).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.15 p12 | Four graphs | Which can be drawn without repeating an edge | Connected | Traversable includes both Euler types | A, B, D yes; C has four odd vertices |
| C1 WE1.16 p13 | 4 vertices, 5 edges, degrees 2, 3, x, y | Show semi-Eulerian; show x, y are 2 and 3 | Simple-connected, so 1 <= x, y <= 3 | Argument without drawing | x + y = 5 |
| C1 Ex1B Q2 p14 | Graphs of Q1 | Which are semi-Eulerian | Connected | - | B and D |
| C1 Ex1B Q3 p14 | Trees | Why never Eulerian | At least two vertices (J) | Proof | A tree has leaves of degree 1 |
| C1 Ex1B Q4 p14 | 6-vertex triangulated rectangle | Eulerian, semi or neither, with reason | - | - | Semi-Eulerian (two odd) |
| C1 Ex1B Q6 p14 | Simple connected Eulerian, 5 vertices, 7 edges | Deduce degrees | All even, at most 4 | Deduction | 4,4,2,2,2 |
| C1 MP2 p25 | Simple-connected semi-Eulerian, 6 vertices, five degrees 1,2,3,4,4 | Sixth degree (multiple choice) | Simple, connected | Parity and bound | 4 |
| C1 MP8 p26 | Simple-connected Eulerian, 9 vertices, 12 edges | a least degree; b most vertices of that degree; c most of degree 4 | Simple, connected | Bounding | 2; 8; 3 |
| C1 MP9 p26 | 3 by 3 by 3 noughts-and-crosses cells, joined when not in one line | a neighbours of (1,2,3); b show Eulerian | Stated simple-connected | Part b is false (C1-D11) | a 18 cells; centre cell is isolated |
| C1 MP10 p26 | 4 vertices, degrees 2,2,4,x | a connected implies Eulerian; b need not be connected; c edges; d largest x with no loops | c, d allow multiple edges | Algebraic degree | x even; (8 + x)/2; 8 |
| C1 MP12 p27 (AQA 2016) | Definition of semi-Eulerian given | a degree total, 4 vertices 7 edges; b simple semi-Eulerian, 5 vertices 5 edges, one of degree 4; c semi-Eulerian tree on 5; d two degree-5 vertices in simple 6-vertex graph | Simple | Past exam question | 14; degrees 4,2,2,1,1; path; every other vertex has degree >= 2 |
| H1 p1 opening puzzle | House shape: crossed square with a roof | Draw without lifting or repeating | - | Motivation | Possible: two odd bottom corners |
| H1 Ex1.2 Q1 p8 | Four graphs | Eulerian, semi-Eulerian, Hamiltonian? | - | Combined properties | G1 semi and H; G2 E not H; G3 H only; G4 semi and H |
| H1 Ex1.2 Q4 p8 | Seven bridges | (i) graph model; (ii) why no walk | - | Context | Degrees 5,3,3,3 |
| H1 Ex1.3 Q4 p13 | $K_n$ and $K_{m,n}$ | When Eulerian or semi-Eulerian | - | General conditions | $K_n$: n odd / n = 2; $K_{m,n}$: both even / one side 2 and other odd, or K1,1 |
| O12 p357 prompt | Circle with two diameters | Try to draw without repeating | - | In-text prompt | Impossible: four odd vertices |
| O12 12.2 E1 p357 | 8-vertex graph | a show Hamiltonian; b show semi-Eulerian, ends; c make Eulerian | - | Solution wrong twice (O12-D1, O12-D2) | All degrees even (Eulerian); cycle AECGHDFBA |
| O12 12.2A Q3 p358 | Six graphs | Eulerian, semi-Eulerian or neither | - | - | a neither; b E; c semi; d E; e E; f neither |
| O12 12.2B Q1 p359 | Floor plan, 7 rooms, 3 outside doors | a circulation graph; b classify | Two doors between one pair of rooms | Context | 12 edges, six odd: neither |
| O12 12.2B Q3 p359 | 7-vertex graph | a why semi-Eulerian; b edge to add; c an Eulerian trail | - | - | Odd B, D; add BD |
| O12 12.2B Q4 p359 | Seven bridges | Model and decide | - | Context | Four odd vertices |
| O12 12.2B Q6 p359 | $K_n$ | When traversable | - | - | n odd (n = 2 semi) |

## Hamiltonian cycles

Rows: C1 5, H1 5, O12 1, O28 0 (total 11).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.17 p13 | Knight moves on 8 by 8 board | Is there a closed tour | Vertices = squares | Printed tour | Printed tour verified by script: closed, 64 distinct squares |
| C1 WE1.18 p14 | Edge graph of a cube | Draw a Hamiltonian cycle | - | Many answers | Printed cycle valid |
| C1 p14 investigation box | Dodecahedron and the other Platonic solids | Draw the skeleton graph; show all are Hamiltonian | Optional investigation | Open task | All five are Hamiltonian (J: standard result, not recomputed) |
| C1 Ex1B Q8 p15 | - | Example Hamiltonian not Eulerian, and the reverse | - | Open | K4; two triangles sharing a vertex |
| C1 Ex1B Q10 p15 | $K_n$ and $K_{m,n}$ | Which are Hamiltonian | - | General conditions | $K_n$ for n >= 3; $K_{m,n}$ iff m = n >= 2 |
| H1 E1.3 p7-8 | 6-vertex graph | Find a Hamiltonian cycle; redraw from it to show planar | - | Cycle-first planarity method | Agrees |
| H1 E1.6 p11 | $K_n$ | Number of different Hamiltonian cycles | n >= 3 (J) | Reversals counted once | (n-1)!/2 |
| H1 Activity 1.2 p6 | Town graph of p1 | Which town to remove to make it Hamiltonian | - | - | The pendant town (only choice that works, checked) |
| H1 Ex1.2 Q6 p9 | 6-vertex, 12-edge graph | (i) Hamiltonian cycle; (ii) use it to show planar | - | Method of E1.3 | ABDCEFA; planar |
| H1 Ex1.2 Q7 p9 | K5 | Number of Hamiltonian cycles | Directions counted separately (differs from E1.6) | Convention | 24 |
| O12 12.2B Q7 p359 | $K_{m,n}$ | When Hamiltonian | - | - | m = n >= 2 |

## Planarity by drawing, faces and Euler's formula

Rows: C1 9, H1 7, O12 2, O28 2 (total 20).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.19 p16 | Planar graphs | Two reasons to draw without crossings | - | Discussion | - |
| C1 WE1.20 p16 | 6 vertices | Planar simple graph with most edges | Simple | Draw it | 12 edges |
| C1 WE1.21 p16-17 | Four solids | F, E, V; conjecture the relation | Convex polyhedra | Leads to Euler | (4,6,4) (5,8,5) (8,12,6) (8,18,12) in F,E,V order |
| C1 WE1.22 p17-18 | Three planar and two non-planar drawings | Verify v - e + f = 2; does it hold for the others | Connected planar | Part b counts cycles as faces (C1-D5) | (4,5,3) (4,4,2) (5,6,3) in v,e,f order |
| C1 Ex1C Q1 p20 | Five graphs | Which are planar | - | - | A to D planar, E not |
| C1 Ex1C Q3 p21 | K4 drawn planar | Regions by Euler | - | - | 4 |
| C1 Ex1C Q4 p21 | 6-vertex, 12-edge drawing | Redraw with no crossings | - | Constructive | Planar (checked) |
| C1 Ex1C Q6 p21 | 6 by 6 matrix of a planar graph | Regions by Euler | Planar stated | From matrix | e = 11, f = 7 |
| C1 Ex1C Q7 p21 | Die faces joined when adjacent | Regions by Euler | Planar | Context octahedron | 12 edges, 8 regions |
| H1 E1.8 p16 | K4 and K3,2 | Show planar | - | Drawings | Agrees |
| H1 E1.9 p17 | K5 less one edge | Show planar | - | Symmetry then drawing | Agrees |
| H1 Activity 1.3 p6 | Town graph | Verify Euler | Connected planar | - | V 11, E 19, F 10 |
| H1 Activity 1.4 p17 | K3,3 less one edge | Show planar | - | - | Planar |
| H1 Ex1.2 Q2 p8 | Same four graphs | Verify Euler | Connected planar | Includes multigraphs | (V,E,F) (8,10,4) (3,4,3) (4,7,5) (5,7,4) |
| H1 Ex1.2 Q3 p8 | Two crossed squares | Show planar and check Euler | - | Dots at the crossings (H1-D4) | With dots V 8, E 15, F 9 |
| H1 Ex1.2 Q5 p9 | Circuit board wiring | (i) K2,3 planar; (ii) K2,4 planar; (iii) smallest case needing a crossing | - | Context | 3 and 3 |
| O12 E3 p349 | 6-vertex graph with a multiple edge | Show Euler holds | Connected planar | - | V 6, E 8, F 4 |
| O12 12.1A Q2 p352 | Table with one of V, E, F missing | Find it; draw a layout | Connected planar (J: question says planar) | c needs loops or multiple edges | F = 4; E = 12; V = 4 |
| O28 28.1A Q6 p860 | K4,2 | a planar drawing; b complement | - | - | Complement is K4 plus a separate edge |
| O28 28.1B Q3 p862 | Simple connected d-regular, n vertices | a non-Eulerian: what about n; b n = 6, which d are planar | Simple connected | d = 3 not determined (O28-D5) | a n even; b d = 2, 4 yes; 3 depends; 5 no |

## Kuratowski's theorem (DA4, A level only)

Rows: C1 5, H1 7, O12 0, O28 5 (total 17).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.23 p18-19 | 7-vertex graph; then edge CE added | a show planar by Kuratowski; b describe a crossing-free drawing; c show non-planar | A level | Both directions of the theorem | a, c agree; b wrong (C1-D6) |
| C1 Ex1C Q10 p22 | 6 by 6 matrix | a degrees; b Hamiltonian; c non-planar by Kuratowski | A level | Matrix only | 4,3,5,3,3,4; ABCDFEA; K3,3 {A,C,F} / {B,D,E} |
| C1 Ex1C Q11 p22 | K5 without AD | a planar by Kuratowski; b regions; c triples without both A and D; d why b and c differ | A level | Theorem plus counting | a planar; 6; 7; BCE is not a face |
| C1 MP6 p25 | 7 by 7 matrix | a vertices forming K5; b conclusion | A level | Subgraph is K5 itself | {A,C,D,E,G}; non-planar |
| C1 MP11 p26-27 | 8 by 8 matrix | a a Hamiltonian cycle; b non-planar by Kuratowski | A level | Needs a subdivision | ABCDEFGHA; K3,3 {A,C,G} / {B,D,H} with A-F-E-D |
| H1 E1.10 p18 | A bipartite graph and a 6-vertex graph | Show both non-planar | A level | K3,3 and K5 as direct subgraphs | Agrees |
| H1 E1.11 p19 | Two graphs | Show both planar by Kuratowski | A level | Argument by not finding the two graphs | First graph is NOT planar (H1-D10); second is |
| H1 Ex1.5 Q1 p19 | Four graphs | Decide planarity by Kuratowski | A level | Mixed outcomes | G1, G2 planar; G3, G4 not |
| H1 Ex1.5 Q2 p20 | 8 or fewer edges | Show planar | A level | Edge-count corollary of the theorem | K3,3 has 9, K5 has 10 |
| H1 Ex1.5 Q3 p20 | K4,2 | (i) planar by theorem and drawing; (ii) extend to $K_n$,2 | A level | General case | Planar |
| H1 Ex1.5 Q4 p20 | K5 less an edge, one edge subdivided | (i) to (v): subdivision of K5? subgraph of K5? of a subdivision? contains one? planar? | A level | Separates subgraph from subdivision | no, no, yes, no, yes |
| H1 Ex1.5 Q5 p20 | K5 less an edge, two edges subdivided | Planar? | A level | Justify | Planar |
| O28 E2 p861-862 | 6 vertices, 13 edges | a non-planar from the counts; b still non-planar without CE, by Kuratowski | A level | Edge bound then subdivision | Agrees: K5 on A,B,C,E,F via D |
| O28 28.1A Q5 p860 | Four 6-vertex graphs | Planar or not; redraw or use Kuratowski | A level | - | G1, G2 planar; G3 (K5 subdivision) and G4 (K3,3) not |
| O28 28.1A Q8 p861 | 7-vertex, 12-edge graph | Subdivision of K3,3 | A level | - | {A,C,E} / {B,D,G} with F on A-G |
| O28 28.1B Q5 p863 | Petersen graph | Show a K3,3 subdivision | A level; branch sets given | - | Paths via D, H, J, I; checked |
| O28 28.1B Q8 p863 | 6-vertex, 11-edge graph | Non-planar by Kuratowski | A level | - | K3,3 {A,B,D} / {C,E,F} |

## Isomorphism (DA7, A level only)

Rows: C1 8, H1 6, O12 1, O28 4 (total 19).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 WE1.24 p19-20 | Two drawings of K4 | Show isomorphic | A level | Give the relabelling | Agrees |
| C1 WE1.25 p20 | K2,4 and a second drawing | Show isomorphic | A level | Six-vertex relabelling | Agrees |
| C1 WE1.26 p20 | Degrees 1,1,1,1,2,2,4 | Two non-isomorphic graphs | A level | Neighbour degrees separate them | Agrees |
| C1 Ex1C Q2 p21 | Three 6-vertex graphs | Which are isomorphic | A level | - | B and C |
| C1 Ex1C Q5 p21 | Two multigraphs | Show not isomorphic | A level | Same degree list 2,2,4,6 | 4 against 3 edges between the degree-4 and degree-6 vertices |
| C1 Ex1C Q9 p22 | A drawing and a matrix | Give the relabelling | A level | Drawing against matrix | a = C, b = B, c and d = A and D |
| C1 MP4 p25 | Simple-connected, 4 vertices, 5 edges | Show all are isomorphic | A level | Argue from edge count | K4 less one edge |
| C1 MP7 p25-26 | Four 5-vertex matrices | a which two match; b show it; c show the others match none | A level | Matrix comparison | 2 and 3; 1 and 4 differ in edges or degrees |
| H1 E1.7 p14 | Two 3 by 3 matrices | Isomorphic? | A level | Relabelling | Yes |
| H1 Ex1.4 Q1 p14 | Two 4 by 4 matrices with loops and multiple edges | Isomorphic? | A level | Multigraph | Yes: A to B, B to D, C to A, D to C |
| H1 Ex1.4 Q2 p15 | Six small trees | Which are isomorphic | A level | - | {1,3,4,5}; {2,6} |
| H1 Ex1.4 Q3 p15 | Two drawings of the triangular prism | (i) show isomorphic; (ii) a different cubic graph on 6 | A level; simple connected | Construct a non-example | Yes; K3,3 |
| H1 Ex1.4 Q4 p15 | Two graphs with equal degree lists | Explain why a claim of isomorphism is wrong | A level | Neighbour degrees | Degree-2 vertex has neighbours 4,3 in one and 3,3 in the other |
| H1 Ex1.4 Q5 p15 | A drawing and a matrix | Prove isomorphic | A level | - | A=R, B=P, C=S, D=T, E=Q |
| O12 p346 prompt | Three drawings of one 5-vertex graph | Check they are the same graph | Flagged full A level | In-text prompt | Verified the same |
| O28 E1 p858-859 | Star on 4 vertices | a matrix; b complement; c not isomorphic to it; d a 4-vertex graph isomorphic to its complement | A level; simple | Self-complement | Path on 4; reasoning in d incomplete (O28-D4) |
| O28 28.1A Q4 p860 | Four graphs | Find isomorphic pairs with correspondence | A level | Vertex and edge matching | G1 with G4; G2 with G3 |
| O28 28.1B Q1 p862 | Spanning tree of $K_n$ and its complement | a edges; b which n allow isomorphism; example | A level for b | Edge halving | n - 1; n = 4 (n = 1 trivially) |
| O28 28.1B Q6 p863 | Self-complementary graphs | a on 4; b two on 5; c (i) why not n = 6 (ii) which n | A level | Generalisation | P4; C5 and the bull; 15 odd; n = 0 or 1 mod 4 |

## Model a context with a graph

Rows: C1 2, H1 0, O12 4, O28 1 (total 7).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| C1 p1 before-you-start | Mapping diagram from four number words to numbers | Name the relationship | GCSE recall | Not graph theory | Number of letters in the word |
| C1 Ex1A Q13 p11 | River-crossing puzzle | a list 9 states; b bipartite graph; c solve | Safety rules | State graph | 7 crossings; the 9 states listed are those at the start of a crossing |
| O12 E9 p354 | Four people and four ice-cream flavours | a bipartite model; b allocate | - | Matching by deduction | Unique allocation |
| O12 12.2 E2 p358-359 | Floor plan, 5 rooms | Can every door be used once and return outside | - | Circulation graph | No: B and E odd |
| O12 12.1B Q1 p355 | Leg preferences of four runners | a bipartite graph; b list the three allocations | - | Matchings | Three verified |
| O12 12.1B Q5 p355 | Road junction with six traffic streams | a compatibility graph; b most at once; c three phases | Conflicts are left for the solver to work out from the diagram | Modelling | Model-dependent (J) |
| O28 28.1B Q4 p862-863 | 3-bit codes joined when one bit apart | a complete the graph; b two shortest path lengths; c draw planar | - | Cube graph | 2 and 3 |

## Outside DA (directed graphs, networks, colouring, pigeonhole and similar)

Rows: C1 0, H1 4, O12 6, O28 0 (total 10).

| Locator | Given | Asked | Conditions | What differs | Result found here |
|---|---|---|---|---|---|
| H1 Ex1.3 Q7 p13 | Ski lifts and runs (directed): two From/To tick tables, each a rectangular grid with different origins and destinations | Which lift must be repeated | Directed | Route-inspection flavour | The lift out of the village |
| H1 Ex1.5 Q6 p20 | Greedy vertex-colouring method: in alphabetical order, the first colour no neighbour has; boxes beside the vertices, a already coloured in Fig 1.47 | (i) to (iii): colour, improve, loops and repeated edges, timetable | Not in DA | Algorithm | 4 colours then 3 (Fig 1.47: 1,2,3,1,4; lecture graph: 1,2,1,2,3,4; 3 is possible for both) |
| H1 Ex1.5 Q7 p21 | Six people | Three mutual acquaintances or strangers | Not in DA | Ramsey proof | - |
| H1 Ex1.5 Q8 p21 | Handshakes at a party | Two people with the same count | Not in DA (J: it is the degree fact F-4, examined at L-40(b)(ii)) | Pigeonhole | - |
| O12 E6 p350 | Mixed directed and undirected graph | Matrix | Directed | Directed loop 1, undirected loop 2 | Agrees |
| O12 E8 p352 | Town travel times | Distance matrix | Network | Weights | Agrees with diagram |
| O12 E10 p354 | 4-node network | a triangle inequality fails; b shortest times; c K4 of them | Network | Weights | Agrees |
| O12 12.1A Q9 p353 | From-to matrix | Draw directed graph | Directed | - | - |
| O12 12.1A Q10 p353 | From-to distance matrix | Draw directed network | Directed | - | - |
| O12 12.1B Q2 p355 | Bus fares network | a matrix; b triangle inequality; c cheapest costs; d K5 | Network | - | The direct Ayr to Edinburgh fare of 15 is beaten by 4 + 8 = 12 via Glasgow |
