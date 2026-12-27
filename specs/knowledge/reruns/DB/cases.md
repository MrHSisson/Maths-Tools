# DB Networks: textbook cases

One row per worked example and exercise question. No marks are given to textbook questions.
Locators: **C** = Cambridge chapter (C2.pdf, page = PDF page; no printed page numbers seen), **H** = Hodder chapter (pages 1-21 of H2a.pdf then H2b.pdf).
"Solved" is worked here (checked by script where it is arithmetic); neither chapter part read here prints an answer section for the exercises. (J) marks judgement.
Topic labels: MST = minimum spanning tree, RI = route inspection, TSP = travelling salesperson, NN = nearest neighbour, UB/LB = upper/lower bound.

## Cambridge, Section 1: spanning trees (C3-C11)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| C "Before you start" 1 (C1) | unweighted graph, 4 nodes, 5 edges drawn with a crossing | a cycle through every node; a tree joining every node | none | recall of cycle and tree; two asks a, b | e.g. A-D-B-C-A; tree e.g. AB, BC, AD |
| C WE2.1 (C3) | network diagram, 8 nodes, 15 arcs, weights are costs in units of £10 | write it as a weighted (cost) matrix | simple, undirected | representation change diagram → matrix; dash for no arc; note that in a directed network rows are "from", columns "to" | matrix printed agrees with diagram (checked) |
| C WE2.2 (C4-C5) | the WE2.1 network | MST by Kruskal | ties in any order | sorted arc list with ticks and a crossing-out; growing forest drawn; stops when connected | weight 21 |
| C WE2.3 (C5) | the WE2.1 network | a different MST | — | swap between two equal arcs (DE for BC) | weight 21; these are the only two MSTs (script) |
| C WE2.4 (C5-C6) | the WE2.1 network | MST by Prim from a named node | start A | arcs listed in order of selection, one diagram; BC or DE tie noted | weight 21 |
| C WE2.5 (C6-C8) | the same network as a distance matrix | MST by Prim in table form from A | start A | rows crossed, columns arrowed, chosen entries circled, arc list at side | weight 21; order AB, BD, BC, CE, EH, EF, EG |
| C WE2.6 (C8) | 5-node distance matrix, pipe lengths in km, gas supply at one node | a: total if every village joins directly to the source; b: total if indirect joining allowed | part b is an MST | contrasts a star with an MST; two parts | a 18 km; b 14 km |
| C Work it out 2.1 (C8-C9) | 4-node matrix, three attempted solutions | which solution is right; name the errors in the others | — | error spotting: "three shortest arcs" ignores the cycle; list with no crossing-out or tree; tree with no total | MST 9 (two trees: AC or AD with BD, CD). (J) No attempt is complete: 1 makes a cycle, 2 does not mark the rejected arc, 3 gives no total |
| C 2A.1 (C9) | n nodes | number of arcs in an MST (four options) | — | multiple choice, general fact | n − 1 |
| C 2A.2 (C9) | unlabelled 4-node network, 5 arcs | weight of an MST | — | weight only, no method named | 27 |
| C 2A.3 (C9) | the 2A.2 network | how many different spanning trees | all spanning trees, not only minimum | counting, not optimising | 8 |
| C 2A.4 (C9-C10) | 6-node weighted matrix with missing entries | total weight of an MST | — | matrix form, method free | 26 |
| C 2A.5 (C10) | 2A.4 network plus a new arc SU | greatest weight SU may have and still be usable in an MST | tie allowed ("can be used") | reverse question: unknown arc weight | 6 (ties an arc already in a tree) |
| C 2A.6 (C10) | an MST uses the heaviest arc | what can be deduced about the network | (J) assumes the heaviest arc is unique | reasoning, no numbers | that arc is the only link between two parts (removing it disconnects); with equal heaviest arcs the deduction weakens (J) |
| C 2A.7 (C10) | 5-node cost matrix (units of £1000), footpath shelters on a campus | a: which paths to shelter so all buildings connect; b: where to spend a further £5000, with reason | b: 5-unit arcs available | context MST, then open judgement on redundancy | a VW, VY, WZ, XZ (£13 000); b (J) XY: it closes a loop through all five buildings; WX also costs 5 |
| C 2A.8 (C10) | 3 nodes, AB has the least weight | give a network with an MST not using AB | needs a tie | construct an example | e.g. all three arcs equal |
| C 2A.9 (C10-C11) | 5-node matrix of snow-clearing times (minutes) | a: least time to clear a route to each house when driving cleared road costs nothing; b: same when it costs half the clearing time | start house not stated | a is an MST; b is not: it depends on the walk and on where the plough starts | a 95; b 101 if the start is free (from D or E), 115 from A or C, 121 from B (script) |
| C 2A.10 (C11) | — | why a minimum spanning tree cannot have directed arcs | — | explanation only | (J) a tree has one path between two nodes, so a one-way arc blocks one direction |

## Cambridge, Section 2: route inspection (C12-C16)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| C WE2.7 (C12) | the WE2.1 network; total 75 | solve the route inspection (Chinese postman) problem | closed route | two odd nodes, shortest path is indirect (D-E-H); a route written out as illustration; counts of degree after repeats | 82 |
| C WE2.8 (C13) | 6-node network, 9 arcs, total stated as 93 | a: least weight closed tour using every arc; b: times it passes through three named nodes | b starts and ends at A | four odd nodes, three pairings laid out in columns with totals; visit counts from degree ÷ 2 | pairings 21, 27, 39. **The arcs total 94, not 93**: a is 115 (printed 114); b 2, 2, 2 |
| C WE2.9 (C13-C14) | as WE2.8 | a: route allowed to start and end at different nodes; b: visit counts | open route | cheapest single pair repeated; ends are the other two odd nodes; end node counted once | repeat BD, ends A and F: **100** (printed 99); b 2, 2, 1 |
| C 2B.1 (C14) | four drawn graphs, one with a double arc and diameter, a star, a rectangle with diagonals, a circle-and-ladder | classify Eulerian / semi-Eulerian / neither | — | graph classification (DA content used for RI) | A semi-Eulerian, B Eulerian, C neither, D Eulerian |
| C 2B.2 (C14) | 5-node distance matrix | which nodes are odd | — | degrees read from a matrix | A and C |
| C 2B.3 (C14) | as 2B.2 | least weight path between the odd nodes | — | indirect path beats direct arc | A-B-C, 7 |
| C 2B.4 (C14) | as 2B.2 | explain why the closed route weighs 73 | — | "show that": total 66 plus 7 | 73 |
| C 2B.5 (C14-C15) | pitch marking: large circle, two diameters, small circle of radius 1 m through the centre touching the large one; 0.1 litre per metre; machine runs once | a: least paint; b: why the operator walks further than the machine; c: what else is needed for the operator's distance | open route allowed (machine need not return) | route inspection on a geometric figure: lengths from radii, four odd points, cheapest repeat is a quarter arc | a (7π + 8) m ≈ 29.99 m, about 3.0 litres; b, c (J) operator's path is offset from the line; need the handle length / offset |
| C 2B.6 (C15) | 7-node, 12-arc network with six odd nodes; one pairing quoted | a: how many pairings; b: why any pairing containing BF = 20 totals over 30; c: list the three pairings containing GF; d: why GF is in the best pairing; e: passes through D for a route repeating AB, CE, FG paths | e uses the quoted (not the best) pairing | reasoning about pairings without doing all 15; visit count | a 15; b pairings with BF total 44, 53, 58 (**shortest BF is 19, not 20**); c 41, 24, 43; d every pairing without FG is at least 35 > 24; e 4 (C-D-E passes through D) |
| C 2B.7 (C15) | 2B.6 network | arcs repeated if start and end differ | open route | state arcs, not a length | BE and FG (ends A and C) |
| C 2B.8 (C15) | total 220 m, degree table for 10 nodes, 15 shortest odd-odd distances | a: where a route from D ends; b: its length | open route, start fixed | no diagram: degrees and distances only; end chosen to minimise the remaining pairing | a J; b 252 m |
| C 2B.9 (C15-C16) | eight odd nodes; 2 s per shortest path, 3 s per pairing total | a: show 105 pairings; b: show 28 shortest paths and the time exceeds 6 minutes; c: time for ten odd nodes | — | counting / efficiency of the method | 105; 28 and 371 s; c 45 × 2 + 945 × 3 = 2925 s |

## Cambridge, Section 3: travelling salesperson (C17-C23)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| C WE2.10 (C17-C18) | 5-node complete distance matrix | NN from A | — | table working: columns of visited nodes struck, one circle per row and column | A-B-C-E-D-A, 37 |
| C WE2.11 (C18-C19) | the WE2.1 network, a named cycle | weight of the cycle | cycle is Hamiltonian | any Hamiltonian cycle gives a UB | 40 |
| C WE2.12 (C19) | the WE2.1 network (not complete) | NN from three start nodes in turn | — | one start stalls; two cycles give two UBs | from A 37; from C stalls; from F 36 |
| C WE2.13 (C20-C21) | the WE2.1 network (not complete) | apply node deletion removing a: A, b: E | deletion method | reduced network drawn, MST listed, two cheapest arcs of the deleted node added | a 16 + 13 = 29; b 28 + 3 = 31 |
| C 2C.1 (C21) | 4 nodes, all six arcs listed in text | NN from A; tour weight | complete | arcs given as a list, no figure | A-B-C-D-A, 39 |
| C 2C.2 (C21) | 2C.1 network; NN always uses CD | length of a tour without CD | — | beat NN by hand | A-C-B-D-A, 33 (the only such tour; optimal) |
| C 2C.3 (C21) | complete graph on 4 nodes | number of different cycles, direction ignored | (J) means cycles through all four | counting | 3 (7 if triangles count: wording open) |
| C 2C.4 (C21) | 6-node matrix (same weights as 2A.4), one pair not joined | a: LB deleting each node in turn; b: the best | network not complete | all six deletions; best LB is the largest | A 33, B 34, C 33, D 32, E 34, F 33; best 34 |
| C 2C.5 (C22) | 2C.4 network | a: UB by NN from every node; b: the best | — | all six starts; one start has a tie | A, B, C 35; D 39 or 35 (tie); E 38; F 35; best 35 (also the optimum, script) |
| C 2C.6 (C22) | 4 nodes: a pendant arc of 75 on a triangle | a: least Hamiltonian cycle; b: least closed tour with repeats; then an arc of weight 2 is added; c, d: the same two | — | cycle against tour | a **no Hamiltonian cycle exists**; b 171; c 90; d 25 |
| C 2C.7 (C22) | 5-node complete cost matrix (units of £100), street lights, guard circuit from V | a: MST with V removed, hence LB; b: NN for UB; c: why the cost might exceed the UB | circuit from V | context LB and UB; model criticism | a 15 + 6 = 21 (£2100); b 22 (£2200) from V; c (J) other costs or unusable paths: as a model the minimum cannot exceed a true UB |
| C 2C.8 (C22) | a deletion LB equals the best UB | what follows about the reduced network's MST | — | reasoning | tour is optimal; the reduced network has an MST that is a path joining the two cheapest neighbours of the deleted node |
| C 2C.9 (C22) | a weighted tree | a: why no Hamiltonian cycle; b: weight of a closed route through every node | (J) shortest such route | proof and general result | a tree has no cycle; twice the tree's weight |

## Cambridge, Mixed practice 2 (C24-C28)

| Locator | Given | Asked | Conditions | What differs | Solved | Topic |
|---|---|---|---|---|---|---|
| C M2.1 (C24) | 4-node matrix | MST weight (four options) | — | multiple choice | 21 (C) | MST |
| C M2.2 (C24) | 3-node matrix | total weight of the network | — | count each arc once, not every table entry | 51 (A) | language |
| C M2.3 (C24) | 8-node network, total 90 stated | a: degrees; b: shortest closed route from P | closed | two odd nodes | P2 Q4 R3 S4 T3 U4 V4 W2; 94 | RI |
| C M2.4 (C24-C25) | 5-node matrix | a: an MST; b: its weight | — | matrix form | JL, LN, JK, LM; 48 | MST |
| C M2.5 (C25) | M2.4 network | a: NN from J; b: LB removing N | not complete | UB and LB pair | J-L-N-M-K-J 74; 40 + 28 = 68 | TSP |
| C M2.6 (C25) | cake design, 11 points; route from A to F | show every node is visited twice if nodes passed more than twice are to be minimised | fixed different ends | make A and F odd and all else even; "show that" on visit counts | repeat A-I-G, B-C, D-E, H-K-F: every node visited twice | RI |
| C M2.7 (C25) | 5-node network, 8 arcs | a: a minimum connector; b: show it is not unique | — | uniqueness by equal arcs | 20; BE or DE | MST |
| C M2.8 (C25-C26), marked AQA 2013 | 6-place complete time matrix (minutes), a mobile hairdresser | a: time of a given order; b: why it is a UB; c: NN from A; d: LB deleting A; e: why 75 minutes is impossible | closed tour from A | full five-part TSP chain with interpretation | a 103; c A-C-D-F-B-E-A 102; d 54 + 23 = 77; e 75 < 77 (optimum 94, script) | TSP |
| C M2.9 (C26), marked AQA 2015 | 8-town network, miles; salting at £30 a mile | a i: Prim from A showing order; ii: draw tree; iii: cost; b: cost with one road impassable | start A | MST chain with cost conversion and a removed arc | AC, AD, CE, EH, HG, AB, DF: 39, £1170; without CE: 40, £1200 | MST |
| C M2.10 (C26-C27) | 4-node "from" table with x and 2x, one directed arc; least connecting weight 11 | find x | travel between any two nodes in both directions; "minimum" not said | unknown weights; the directed arc is never useful | x = 2.7 | MST |
| C M2.11 (C27) | 6-node "from" table with two directed arcs; totals 107 (undirected) and 150 | least weight route using every arc, a: from and to U; b: from U to X | directed arcs one way only | route inspection on a mixed network (beyond the chapter's method) | a 180 (repeat WZ and X→U); b 162 (repeat WZ) | RI |
| C M2.12 (C27-C28) | 8 railway stations, fare table in pence with two letter codes; other-station UBs and LBs quoted | a: NN from one station; b: best UB; c: LB removing that station; d: best LB; e: conclusion | tie inside NN | large table; combine own bound with quoted ones | a £52.70; b £48.50; c £43.90; d £44.50; e between £44.50 and £48.50 (optimum £48.50, script). Quoted UBs £50.40 and £49.60 are not produced by NN from any station (script) | TSP |

