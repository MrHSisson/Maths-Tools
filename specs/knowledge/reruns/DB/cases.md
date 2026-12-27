# DB Networks: textbook cases

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

One row per worked example and exercise question. No marks are given to textbook questions.
Locators: **C** = Cambridge chapter (C2.pdf, page = PDF page; no printed page numbers seen), **H** = Hodder chapter (pages 1-21 of H2a.pdf then H2b.pdf).
"Solved" is worked here (checked by script where it is arithmetic); neither chapter part read here prints an answer section for the exercises. (J) marks judgement.
Topic labels: MST = minimum spanning tree, RI = route inspection, TSP = travelling salesperson, NN = nearest neighbour, UB/LB = upper/lower bound.

## Cambridge, Section 1: spanning trees (C2-C11)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| C "Before you start" 1 (C1) | unweighted graph, 4 nodes, 5 edges drawn with a crossing | a cycle through every node; a tree joining every node | none | recall of cycle and tree; two asks a, b | e.g. A-D-B-C-A; tree e.g. AB, BC, AD |
| C WE2.1 (C2) | network diagram, 8 nodes, 15 arcs, weights are costs in units of £10 | write it as a weighted (cost) matrix | simple, undirected | representation change diagram → matrix; dash for no arc; note that in a directed network rows are "from", columns "to" | matrix printed agrees with diagram (checked) |
| C WE2.2 (C3-C4) | the WE2.1 network | MST by Kruskal | ties in any order | sorted arc list with ticks and a crossing-out; growing forest drawn; stops when connected | weight 21 |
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

## Hodder: opener, language and minimum connector (H22-H27)

Hodder pages are the printed page numbers 22-42 (PDF page + 21 across H2a.pdf and H2b.pdf).

| Locator | Given | Asked | Conditions | What differs | Solved | Topic |
|---|---|---|---|---|---|---|
| H opener (H22) | 4 nodes, 5 arcs | shortest route visiting all four and returning | repeats not ruled out | opening puzzle: a route with repeats beats the Hamiltonian cycle | 14 (the only Hamiltonian cycle is 17) | TSP |
| H Ex.2.1 (H23-H24) | 11 towns, 19 arcs (distances in miles), diagram and table of weights | a minimum spanning tree | cable-laying context | **remove arcs from heaviest down**, keeping the network connected; arcs that cannot go are named | 279 | MST |
| H Ex.2.2 (H24-H25) | H Ex.2.1 network | Prim from a named town, order of selection clear | ties named at the side | order list plus drawn tree; a different tree from Ex.2.1 | 279 | MST |
| H Ex.2.3 (H25-H26) | H Ex.2.1 network | Kruskal, order clear | wording gives a start town (meaningless for Kruskal) | rejected arcs noted with the cycle reason; third tree | 279 (three MSTs in all, differing in how Plymouth joins) | MST |
| H 2.1.1 (H26) | H Ex.2.1 network | Prim from another town | — | same method, new start | 279 | MST |
| H 2.1.2 (H26) | network diagram, 8 nodes, 12 arcs | make its table of weights | — | diagram → table | 8 × 8 symmetric table, 24 filled cells; arc total 57 | language |
| H 2.1.3 (H26) | 6-node table of weights, 10 arcs | draw the network | — | table → diagram | 10 arcs | language |
| H 2.1.4 (H26) | the 2.1.3 network | Prim from A, order shown, total weight | network is held as a table; no table method taught in this chapter | order and total | AB, AF, FE, ED, EC: 51 | MST |
| H 2.1.5 (H26) | the 2.1.3 network | Kruskal, order shown | — | same tree by the other method | 51 (DE, CE, AB, AF, EF; CD rejected) | MST |
| H 2.1.6 (H27), "MEI adapted" | 7 depots, 11 road links | i: apply a suitable algorithm, show cables used; ii: an eighth depot with three links, new minimum | method free | extend the network and re-solve | i 107; ii 106 (two new links replace one old arc) | MST |
| H 2.1.7 (H27) | plan of 5 houses, a sewer point S and a manhole M on a slope, with horizontal and vertical spacings | i: matrix of "16" possible pipes; ii: Prim connector, length, does it drain; iii: is the manhole worthwhile | pipes must run downhill | build the network from geometry; a direction condition the algorithm ignores; model evaluation | ii 300 m (16 minimum trees, 4 of which drain); iii without M 270 m (the shortest network that still drains; the plain minimum connector without M is 260 m and does not drain), so not worth it on length. (J) 16 pipes means the three lines through M are excluded | MST, modelling |

## Hodder: route inspection (H27-H33)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| H Ex.2.4 (H28-H29) | 6 nodes, 9 arcs, two odd | shortest closed route covering every arc | closed | repeated path is two arcs; multigraph drawn with the repeats | 54 + 11 = 65 |
| H Activity 2.1 (H29) | Ex.2.4 multigraph | a route from and to A | — | write out the route | e.g. A C B F E D F B D C B A |
| H Ex.2.5 (H29-H30) | Ex.2.4 plus one long arc; four odd nodes | shortest closed route | closed | six distances by inspection, three pairings listed | 74 + 13 = 87 |
| H Activity 2.2 (H30) | Ex.2.5 network | a route from and to A | — | write out the route | e.g. A C D E F E A C B F D B A |
| H Activity 2.3 (H30) | Ex.2.5 network | strategy from A to a finish at B | different fixed ends, one end even | parity set changes: make B odd, A stays odd | repeat BC and EF |
| H Activity 2.4 (H30) | as 2.3 | that shortest route | — | length | 88 |
| H Discussion (H30) | Ex.2.5 network | strategy when both ends are free | — | repeat only the cheapest pair | repeat AC, ends E and F, 77 |
| H Ex.2.6 (H30-H32) | 8-city railway, 12 stretches, times in hours, total 57 | i: quickest closed route from A and its time; ii: from A to H; iii: best ends and time | three end conditions in one question | degrees listed; pairings with paths named; repeated arcs drawn; route written | i 68; ii 69; iii ends A and G, 59 |
| H 2.2.1 (H32), "MEI adapted" | 4 nodes, 5 arcs | i: closed from node 1; ii: any ends | two odd | closed vs open | i 87; ii 76 (ends 1 and 3) |
| H 2.2.2 (H32) | 5 cities, 8 road links (miles) | closed from a named city | — | two pairings tie | 925 + 265 = 1190 (either tied pairing) |
| H 2.2.3 (H32) | same network | start at the named (even) city, end at a different one | one end fixed, and it is even | free choice of the other end | 1053, ending at York |
| H 2.2.4 (H32) | same network | start and end at any two different cities | open | cheapest single pair | 979 (ends Bristol and York) |
| H 2.2.5 (H32) | 10 towns, 17 arcs (Figure 2.15: the Ex.2.1 map less one town and less the Plymouth-Okehampton arc) | closed from a named town | four odd nodes (Barnstaple, Bude, Exeter, Taunton) | three pairings (70, 125, 103) | 585 + 70 = 655 |
| H 2.2.6 (H32) | same network | any start and finish | open, four odd | best ends | 585 + 35 = 620: repeat Exeter-Taunton (ends Barnstaple and Bude) or Barnstaple-Bude (ends Exeter and Taunton) |
| H 2.2.7 (H33) | 9-node road network, 15 arcs, manhole inspection from a depot | i: least distance; ii: a route; iii: times one node is visited | closed | context; full route and visit count | six odd nodes (A, B, C, F, G, I), all 15 pairings open, no restriction or symmetry offered; i 83 + 18 = 101; ii e.g. D I H G H I A B F C F H D F G E C B A D; iii 3 |

## Hodder: travelling salesperson (H33-H38)

| Locator | Given | Asked | Conditions | What differs | Solved |
|---|---|---|---|---|---|
| H text, Figures 2.17-2.20 (H33-H34) | two small networks | (worked in the text) why repeats can be shorter; convert to a complete network of shortest distances | practical vs classical | conversion device | 6 against 13; converted tables as printed |
| H Ex.2.7 (H34) | 5-city network (not complete) | an upper bound for a Hamiltonian cycle | — | three routes chosen by hand, smallest kept | 574 |
| H Ex.2.8 (H35) | same network | lower bound algorithm | method stated as only guaranteed for complete networks | one node isolated in the example, then all five in the text; minimum connector by removing arcs | 450 (B); then O 450, L 418, C 449, Y 516: best 516 |
| H text, nearest neighbour (H35-H36) | same network | NN from every node | — | a start that cannot return | 546 from B, O, C, Y; L cannot return; 516 ≤ optimum ≤ 546 (546 is optimal, script) |
| H text, tour improvement (H36) | routes of Ex.2.7 | improve a tour by swapping middle pairs | — | method outside the other book | 644 → 616 or 574 |
| H Ex.2.9 (H37) | 10-town map, not complete | lower bound isolating a named town | — | removal list, kept arcs, two shortest arcs | 241 + 45 = 286 |
| H Activity 2.5 (H37) | same map | NN from a named town | not complete | the algorithm fails | stalls at Truro with Bude unvisited |
| H Discussion (H36) | — | how nearest neighbour differs from Prim | — | comparison in words | (J) nearest neighbour extends only from the latest node and closes a cycle; Prim extends from any collected node and builds a tree |
| H 2.3.1 (H38) | 8-node, 12-arc network (not complete) | lower bound isolating each node; the bound it gives | — | all eight deletions | A 21, B 21, C 24, D 22, E 33, F 21, G 21, H 24: 33. **A route with repeats of length 30 exists**, so 33 bounds Hamiltonian cycles only |
| H 2.3.2 (H38) | same network | NN from each node; upper bound | — | ties and failures on an incomplete network | 33 (from B it cannot return; a tie from F gives 33 or fails) |
| H 2.3.3 (H38) | 6-node network (2.1.3), not complete | lower bound, each node | — | all six | A 66, B 66, C 62, D 62, E 63, F 66: 66 |
| H 2.3.4 (H38) | same network | NN from each node | — | all six | 74, 69, 74, 74, 69, 74: best 69 (optimal) |
| H 2.3.5 (H38) | 6 nodes, 6 arcs with two dead ends | table of shortest distances for the complete network | — | practical → classical conversion only | 15 distances, e.g. AD 13, DE 11 |
| H 2.3.6 (H38) | 7-place road map, not complete | i: route from one town visiting all, least distance; ii: same with one road blocked | revisits allowed (J) | NN is not optimal here; re-solve after deleting an arc | i 95 (NN gives 103); ii 103 |
| H 2.3.7 (H38-H39) | 8 × 8 distance table, depot and 7 customers | i: plan a delivery route; ii: two reasons the shortest may not be best | "suitable" route: not necessarily optimal | large table; model criticism | (J) NN best start gives 370; optimum 357; best single-node lower bound 348; reasons e.g. traffic, road type, delivery times |

## Hodder: Exercise 2.4, mixed (H39-H41)

| Locator | Given | Asked | Conditions | What differs | Solved | Topic |
|---|---|---|---|---|---|---|
| H 2.4.1 (H39) | n odd vertices | number of pairings for 4, 6, 8, 20 | — | counting | 3, 15, 105, 654 729 075 | RI |
| H 2.4.2 (H39) | 7-node, 11-arc road graph (metres) | i: odd vertices; ii: why not Eulerian; iii: shortest closed route from A and length | closed | four odd, shortest paths indirect | i B, D, F, G; iii 2200 m (repeat B-F and D-E-G) | RI |
| H 2.4.3 (H39-H40) | 5 × 5 one-way cleaning-time table | i: formulate as TSP, NN from one flavour; ii: test a claim that starting elsewhere is better | each once per cycle | asymmetric (directed) table; NN read along rows | i 73; ii 77, claim false (optimum 71) | TSP |
| H 2.4.4 (H40) | 5 × 5 distance table, demands and vehicle capacity | route two vehicles (hint: an artificial depot) | two tours from the depot | vehicle routing, beyond the specification (J) | 237 (A-B-C-A 132, A-D-E-A 105) | TSP |
| H 2.4.5 (H40-H41) | mooring-rope diagrams, no weights | i a, b: node orders and why Eulerian; ii a-c: orders, why not Eulerian, consequence, closed route; d: two open routes from C with at most two repeated arcs | arcs unweighted: count repeats | route inspection without lengths | i all order 2; ii odd A, B, C, D; repeat AD and BC (8 arcs); d (any two routes asked), for example finish at B (repeat AD, one arc), or at D, E (AD, BE) or F (AD, BF) with two arcs repeated | RI |
| H 2.4.6 (H41), "MEI" | 6 × 6 one-way fare table and leaving taxes | i: NN from A and show not minimal; ii: number of tours; iii: total-cost table; iv: a pair whose cheapest route changes with tax; v: does tax change the best tour | tour = each city once | directed TSP, shortest path, model refinement | i 640 (minimum 370); ii 120; iv e.g. E to A: E-D-A without tax, direct with; v no, every tour adds 140 | TSP (iv shortest path) |
| H 2.4.7 (H41), "MEI" | 5 × 5 one-way dye-changing cost table | i: why like TSP; ii: NN from each colour; iii: a sequence of cost 12 from white; iv: why node deletion gives no lower bound | return to first colour | directed TSP; limits of the bound | ii best 12 (from green); iii W-G-B-R-Y-W | TSP |

Both chapter parts read in full: Cambridge 28 of 28 pages, Hodder 21 of 21 pages.
