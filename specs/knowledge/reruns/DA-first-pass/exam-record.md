# DA · Graphs — exam record

Self-checked, 24 Dec 2026; not independently approved. **C** = current 7366 entries (working file C.pdf, schemes and reports Cm.pdf). **L1** = legacy MD01 (L1.pdf, L1m.pdf). Every entry was solved from the printed question before the scheme was read. Rows are in our own words; no question wording is copied. Marks are the scheme's (M method, A accuracy, B independent, E explanation, R reasoning). "rep" summarises the examiner report; "—" means the pack prints no numbered report for that entry.

## Current (31 entries)

| No. | Area | Givens → asked | Route we used → answer | Marks | Scheme and report | Flags |
|---|---|---|---|---|---|---|
| C1 | DA2 | 4-vertex, 5-edge drawing → degree table; is it Eulerian (reason); give a route drawing it in one go | degrees 3, 2, 3, 2; two odd so not Eulerian; a trail from one odd vertex to the other | B1, E1, B1 (3) | rep: about 90% or better on each | part b(ii) asks for a "path" but every answer repeats vertices: it is a trail |
| C2 | DA6 | simple connected, n vertices → fewest edges (choice of four) | tree: n − 1 | B1 (1) | rep: nearly three quarters | |
| C3 | DA5/matching | 5 people, 5 tasks table → bipartite graph; all complete assignments | forced choices (only one person can do Y alone, one can do Z) leave two | M1 A1, M1 A1 (4) | rep: under 70% for both assignments | |
| C4 | DA3, DA2, DA5, DA6 | planar connected: n², 2n, 3n − 4 → show n = 2; draw the Eulerian case; "also bipartite?"; draw the semi-Eulerian case; "also a tree?" | Euler gives n² + n − 6 = 0, n = −3 rejected; 4-cycle, which is K(2,2), so claim true; a semi-Eulerian case has a cycle so is not a tree | B1 M1 R1, B1, B1, B1 A1, B1, M1 A1 (10) | rep: just over half for the show-that (rejection of −3 weakest); a third for the bipartite claim; a quarter for both marks on the tree claim | scheme rejects −3 because the edge count would be negative. The semi-Eulerian case is not unique (G is not said to be simple) |
| C5 | DA3 | choose Euler's formula | v − e + f = 2 | B1 | rep: vast majority | |
| C6 | DA5 | choose edges of K(m,n) | mn | B1 | rep: vast majority | |
| C7 | DA2 | four drawings → which is semi-Eulerian | the one with exactly two odd vertices | B1 | rep: vast majority | two options are Eulerian (one through loops) |
| C8 | DB (tree) | 7-vertex weighted network → draw minimum spanning tree; length | 6 arcs, 84 | M1 M1 A1, B1F (4) | rep: a common slip takes an arc that closes a cycle | Decision topic DB; listed here only because the pack includes it |
| C9 | DA5, DA2, DA6 | 4×4 matrix → which statement is true | degrees 3, 2, 3, 2, five edges: planar | B1 | rep: vast majority | |
| C10 | DA1, DA6 | 8-vertex multigraph → which drawing could be a simple connected subgraph | the spanning path: the others use a missing edge, are disconnected or have double edges | B1 | rep: majority | |
| C11 | DA1–DA3 | two vertices, degree sum 6 → draw; then P Eulerian, planar, table in x → degree sum of P | three edges (several drawings); Euler gives x² − 9x + 20 = 0; Eulerian forces x = 4; 2 × 84 = 168 | B1; B1 M1 A1 E1 M1 A1 (7) | rep: 90% on (a); most discriminating item on the paper, about a quarter full marks; many formed the quadratic but did not justify the root | |
| C12 | DA3 | drawing 4 vertices, 5 edges → number of faces | F = 3 | B1 | rep: over 90% | |
| C13 | DA1, DA2, DA7, DA4 | drawing of 8 vertices → simple? why Eulerian; degree list of H → isomorphic?; prove Euler's formula does not apply | no loops and no multiple edges; connected and all even; same degrees so only "may be"; G has K(3,3) so is not planar (checked: a direct K(3,3) subgraph exists) | M1 A1, M1 R1, M1 A1, B1 M1 R1 (9) | rep: under half gave both halves of simple; under 10% mentioned connected; under 25% saw degrees do not settle isomorphism; many tried to count faces instead of proving non-planarity | |
| C14 | DA6, DA1 | multigraph on 4 vertices → edges of a 4-vertex tree subgraph; most edges of a simple connected 4-vertex subgraph | 3; underlying simple graph has 5 | B1, B1 (2) | rep: second part weaker | |
| C15 | DA3 | 9 vertices 20 edges → f; redraw a 3×3 grid-with-diagonals on fixed points to show planar | f = 13; planar (checked) | M1 A1, B1 (3) | rep: redrawing harder than expected; edges dropped | |
| C16 | DA4 | G contains K5 → which statement must be true | not planar | B1 | rep: nearly all | |
| C17 | DA3 | 12 vertices, 18 edges → faces | 8 | B1 | rep: nearly all | |
| C18 | DA5, DA2 | 5×5 matrix (two components) → why not complete; Eulerian status; draw complement | a zero off the diagonal; disconnected, so neither (two odd vertices do not make it semi-Eulerian); complement is K(3,2) | M1 A1, M1 A1, M1 M1 A1 (7) | — | the disconnected trap |
| C19 | DA3, DA4 | (x+1)² vertices, 25 + 2x − 2y edges, (y−1)² faces → all cases; why K6 not planar | x² + y² = 25; (16, 23, 9) and (25, 27, 4); K5 subgraph and Kuratowski | M1 A1 M1 A1 A1 A1, E1 R1 (8) | — | whole-number x, y is assumed, not stated; other real x, y give non-integer counts |
| C20 | DA2 | pentagon with one doubled edge → choose property statement | semi-Eulerian and Hamiltonian | B1 | — | |
| C21 | DA3, DA2 | Eulerian planar, 3x+6, x²+8x, 2x²+2 → x | x² − 5x + 6 = 0; degree x even, x = 2 (V 12, E 20, F 10) | M1 M1 A1 R1F (4) | — | |
| C22 | DA6, DB | 7 statues → why six paths at least; minimum trees to remove; adapt for a free new path | spanning tree needs 6; 19; either new edge replaces the weight-4 arc, giving 15 | B1 E1, M1 A1 A1, M1 A1 (7) | — | mainly DB. The printed reason for "six" (one statue joined to all) is not a valid argument |
| C23 | DB | cable table → minimum cost; why actual cost differs; effect of losing one edge | tree length 88 m, £704; other costs; that edge is unused, no change | M1 M1 A1 A1F, E1, M1 A1 (7) | — | DB |
| C24 | DA3, DA2 | cube with one face diagonal → faces; judge a semi-Eulerian claim based on two even vertices | F = 7; six odd vertices, claim false | M1 A1, M1 A1 (4) | — | |
| C25 | DA5 | define bipartite; 5 musicians → graph; use graph to show none free; all allocations with one fixed | two subgraphs | B1, M1 A1, E1, M1 A1 (6) | rep: forgot "no edge within a set"; answered without graph language; drew the reduced graph instead of subgraphs | |
| C26 | DA1 | small tree → which of four is a subdivision | the H-shaped tree with one path lengthened | B1 | rep: vast majority | |
| C27 | DA5, DA3, DA2 | 5×5 matrix → draw; show five faces; use Ore's theorem (stated) to prove Hamiltonian | 8 edges, F = 5; the only non-adjacent pairs sum to 5 ≥ 5 | B1, M1 A1, M1 A1 R1 (6) | rep: nearly all on drawing; a common slip compares with 3 | Ore's theorem is quoted in the question |
| C28 | DA1, DA2, DA6 (and LP) | region plot and maximise; 7 vertices degrees 1, 2, 3, v, w, x, y → why x ≥ 1, x ≤ 6, x + y ≤ 11, one more constraint; 8 edges, v + w = 4 → pairs; draw semi-Eulerian case | connected, simple, two degree-6 vertices would leave no leaf, integers; x + y = 6, pairs (1,5) (2,4) (3,3) all realisable (checked); only (2,4) with v = w = 2 has two odd vertices | M1 A1, M1 A1, B1, B1, E1 R1, B1, M1 M1 A1, M1 A1 (14) | rep: 6% full marks on x + y ≤ 11; a third scored on (c)(i), most not using degree sum = 2E | scheme text says "other five vertices"; it should be six |
| C29 | DA1 | 6 edges → degree sum | 12 | B1 | — | |
| C30 | DA3 | x vertices, 2x − 4 edges → faces | x − 2 | B1 | — | |
| C31 | DA4 | four drawings → which is not planar | the K5 drawing | B1 | — | |

Reports print for entries 1–17 and 25–28; 18–24 and 29–31 have none.

## Legacy MD01 (59 entries)

These schemes give few reasons. "rep" is the examiner report printed under that number; the numbering slips in places (see flags). Entries whose whole task is a spanning-tree algorithm, route inspection, travelling salesman or shortest path are listed once at the end: they belong to DB–DD and were read but not solved here.

| No. | Area | Givens → asked | Route we used → answer | Marks | Report | Flags |
|---|---|---|---|---|---|---|
| 1 | DA5 | 5×5 person–task matrix → bipartite graph; why no complete assignment | three people can only do two tasks | 2 + 2 | rep: knew why but argued loosely | |
| 4 | DA5 | 6×6 matrix → bipartite graph | copy entries | 2 | rep: a missed edge | |
| 5, 9 | DA5 | bipartite drawing → matrix | read edges | 2 each | rep: mostly right | |
| 8 | DA5, DA2 | draw K4; edges of K8, why not Eulerian; for K(n): edges, spanning-tree edges, Eulerian condition, when a Hamiltonian cycle and an Eulerian circuit have the same number of edges | 28; degree 7 odd; n(n−1)/2; n − 1; n odd; n = 3 | 7 | rep: "odd vertices" said loosely; ignored "in terms of n" | |
| 11 | DA5, DA6, DA2 | K5 edges, tree edges, Hamiltonian edges; sketch a simple Eulerian graph, 6 vertices, 9 edges | 10, 4, 5; degrees 4,4,4,2,2,2 | 5 | rep: used multiple edges or odd degrees | |
| 12 | DA1, DA6 | simple connected, 6 vertices → range of a degree; degrees x−2, x−2, x, 2x−4, 2x−4, 4x−12 → x | 1 to 5; x = 4 | 2 + 2 | rep: very weak; checked numbers instead of arguing bounds | |
| 15 | DA6, DA2, DA5 | four separate 4-cycles → fewest edges to connect, make Hamiltonian, make Eulerian; K(n) Eulerian with equal Hamiltonian and Eulerian edge counts | 3, 4, 4; n odd, n = 3 | 8 | rep: connected, Hamiltonian, Eulerian confused | |
| 16 | DA6, DA2 | three separate triangles → same three tasks; K(n) as above | 2, 3, 3; n odd, 3 | 8 | rep: poorly answered | |
| 19 | DA6, DA2 | m vertices, n edges → tree edges, inequality, Hamiltonian cycle edges; Eulerian with m = 6, n = 12 | m − 1; n ≥ m − 1; m; the octahedron | 6 | rep: inequality beyond nearly all | scheme prints "m(=n)" for the cycle length |
| 21 | DA5, DA2 | K7 counts; why Eulerian; condition; a 6-vertex 10-edge Eulerian graph | 21, 6, 7; all degrees 6; n odd; degrees 4,4,4,4,2,2 | 7 | rep: conditions weakest | |
| 22 | DA6 (lengths) | arc lengths, 5 vertices → least possible spanning tree, Hamiltonian cycle, Eulerian circuit; draw with tree 26 | 25, 33, 62 | 6 | rep: (b), (c) rarely right; extra arcs lowered the tree | |
| 23 | DA5 | draw K4; K6 counts; why not Eulerian; K(n) in n | 15, 5, degree 5; n(n−1)/2, n−1, n odd | 8 | rep: least well answered on its paper | |
| 25 | DA2, DA6 | 5 vertices: tree edges, least d if Eulerian regular, Hamiltonian edges; draw | 4, 2, 5; C5 or K5 | 4 | the report under 25 does not match this question | |
| 26 | DA5 | matrix → bipartite graph | copy | 2 | the report under 26 (alternating paths) does not match | |
| 28 | DA2 (and DD) | three 7-vertex graphs → which Eulerian; route-inspection length with unit edges | first two not; third Eulerian; 9, 12, 12 | 4 + 4 | rep: full marks common | |
| 30 | DA6, DA2 | tree edges for 4 and n vertices; number of Hamiltonian cycles in K(n); draw 4-vertex graph with 7 given lengths and tree 17 | 3, n−1; (n−1)!/2 distinct cycles; needs a multigraph | 7 | rep: few completed (c) | **scheme answers (n−1)!, counting direction**; entries 59 and both Year 1 books halve |
| 31 | DA5, DA2 | vertex table with repeated edges → draw; why no Eulerian circuit; sum against edges; when not symmetrical | two odd vertices; sum = 2E; directed edges | 5 | rep: "look at a vertex" not accepted | |
| 32 | DA5, DA6 | 5 vertices, 9 lengths → why not every pair joined; least tree; why it may fail; draw with tree 34 | K5 needs 10; 30; the three shortest may form a cycle | 6 | rep: (b)(iii) very weak | "loop" is used for a cycle |
| 33 | DA2 | define Eulerian cycle; graph → why none; start points; write the trail | two odd vertices A, E | 4 | rep: definitions vague | |
| 34 | DA2 | define Hamiltonian cycle; how many in K4 and K(n) | scheme 6 and (n−1)!; distinct cycles are 3 and (n−1)!/2 | 6 | rep: rarely right | **direction counted again** |
| 37 | DA6, DA1 | simple connected 9 vertices degree 2; possible d and edge counts | 9-cycle; d = 2, 4, 6, 8; 9, 18, 27, 36 | 7 | rep: hardest on its paper | |
| 38 | DA2, DA6 | two separate triangles → fewest edges to connect, Hamiltonian, semi-Eulerian (with trail), Eulerian with a doubled edge, simple Eulerian | 1, 2, 1, shown, 4 | 10 | — | |
| 39 | DA2, DA4, DA7 | four 5-vertex graphs → Eulerian, Hamiltonian, planar, isomorphic pairs | {E, H}; {F, G, H}; {E, F, G}; F with G | 8 | — | |
| 40 | DA1 | degrees d … d+3 → d odd, d = 1, draw; 10 vertices: degree set; not all different | parity; maximum degree 4; degrees 0 and 9 cannot both occur | 8 | — | |
| 41 | DA5, DA2 | G(n): join labels with odd sum → draw G6; Hamiltonian cycle; which n; degree; which n Eulerian | K(3,3); even n ≥ 4; n/2; n a multiple of 4 | 10 | rep: G2 exception not required | |
| 42 | DA2 | 11-vertex drawing → the Hamiltonian cycle from CA; Eulerian status; remove an edge to be semi-Eulerian; why then not Hamiltonian | neither (4 odd); remove KL; DE becomes a bridge (checked) | 7 | rep: "no cycle visits all" is not a reason | |
| 43 | DA1, DA2 | degrees d, d+3 (four), d+4 → d is 0 or 1; which is semi-Eulerian; never Hamiltonian | maximum degree 5; d = 1; isolated or degree-1 vertex | 5 | — | |
| 44 | DA2 | cube → two Hamiltonian cycles from ABC | two exist | 3 | rep: good | |
| 45 | DA6, DA7 | 5-vertex graph, two spanning trees → three more with deg A = deg D; which each matches | exactly three; two match T1, one T2 (checked) | 9 | rep: isomorphism hard | |
| 46 | DA2 | three graphs → why none Eulerian; which semi-Eulerian, a trail | the second | 4 | rep: good | |
| 48 | DA5, DA2 | graph from a digit rule → draw; why neither; a 3-edge path, number of even paths, why cycles even; not Hamiltonian | bipartite 3 and 4; 0 even paths; parts unequal | 9 | rep: struggled with the last part | |
| 49 | DA2, modelling | museum plan → graph; Eulerian status; Hamiltonian cycle; which you would prefer | **semi-Eulerian (odd D, E)**; A B F D E C A | 9 | — | **printed scheme is wrong**: its graph has an edge BC although the plan has no such door, so it says "neither"; its example cycle ACEDBFA uses DB, which is not an edge |
| 50 | DA7 | two 6-vertex graphs → show isomorphic; draw another cubic graph | prism, vertex map; K(3,3) | 5 | — | |
| 51 | DA6, DA2 | a 4-cycle and a separate edge → fewest edges to connect, Hamiltonian, Eulerian | 1, 2, 2 | 5 | rep: few saw two edges suffice | |
| 52 | DA2, modelling | two floor plans → two graphs; Eulerian and semi-Eulerian and meaning | ground all even; first floor two odd | 7 | — | |
| 53 | DA2, DA1 | join numbers differing by 1 or 2 → draw; why semi-Eulerian, trail; Hamiltonian cycle; all 4-edge paths 1 to 8 | four paths (checked) | 11 | rep: trails and cycles confused | |
| 54 | DA1 | degrees m, 2m (five) → m = 2; draw; how many labelled graphs | 10 | 7 | rep: weak reasoning | |
| 55 | DA5 | six students' past pairs → graph, K6, complement, use | complement shows allowed pairs | 7 | rep: little difficulty | |
| 57 | DA5, DA7, DA2 | pump states → graph; isomorphic to a drawn cube; paths of 3 and of 5 edges between opposite states | 6 and 6 (checked) | 9 | rep: degrees alone used for isomorphism; no working for counts | |
| 58 | DA4, DA5 | draw K5, K(3,3); find one inside a graph | a K(3,3) (checked) | 4 | rep: looked for K(3,3) rather than K5 | |
| 59 | DA2, DA4, DA5 | K(4,4): define and give a Hamiltonian cycle; how many; why non-planar | 72 with direction ignored; contains K(3,3) | 7 | rep: counting very weak | |

Read, not solved here (DB–DD): entries 2, 3, 6, 7, 10, 13, 14, 17, 18, 20, 24, 27, 29, 35, 36, 47, 56.
