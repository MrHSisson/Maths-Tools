# DB textbook cases: Oxford sections (O12, book pages 360 to 391)

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

One row per worked example and exercise question or part. Built from page images of all 32 pages.
Page numbers are the printed ones; PDF page = printed page minus 359. No marks (textbook questions get none).
Figures are described, not reproduced. "Computed" answers are this folder's own working (scripts run on the
weights read from the page images); the file supplies no answer pages, so nothing is checked against a
printed answer key. (J) marks a judgement. Defect numbers (D1 ...) refer to books-notes-oxford.md.

## 12.3 Minimum spanning trees and Kruskal (topic DB2)

| Locator | Given | Asked | Conditions | What differs; computed answer |
|---|---|---|---|---|
| 12.3 intro, p360 | 6-vertex graph; two of its spanning trees; then the same graph weighted | Demonstration only | None | Vertex and edge wording; tree has n−1 edges; MST shown is unique, total 38 (D1, D2) |
| 12.3 Ex1, p361 | Drawn network, 6 nodes, 11 arcs | MST by Kruskal; list the order of choice | Order must be listed | Ties (two 5s, two 8s) broken in the commentary; cycle rejections named. Total 29, unique tree |
| 12.3 Ex2, p363 | Path network: car park and 7 picnic sites, lengths in metres | Which paths to upgrade, and the cost at a price per metre | Kruskal | Context step: total length times unit cost. 1490 m, £81 950; one rejected arc shown with its cycle |
| 12.3A 1a, p362 | Drawn network, 6 nodes, 9 arcs | MST, order of choice, total weight | Kruskal | Basic. 16, unique tree; one rejection before the last arc |
| 12.3A 1b, p362 | Complete graph on 5 nodes | Same | Kruskal | Three arcs of weight 7, two of them make cycles. 22, unique |
| 12.3A 1c, p362 | Drawn network, 9 nodes, 17 arcs | Same | Kruskal | Two MSTs (either of two equal arcs, AH or BH), 307, although the wording says "the" MST (D3) |
| 12.3A 1d, p362 | Drawn network, 7 nodes, 14 arcs, crossing arcs | Same | Kruskal | 20, unique; no rejection is needed before the tree is complete |
| 12.3A 1e, p362 | Drawn network, 9 nodes, 18 arcs | Same | Kruskal | Largest of the set; several rejections. 178, unique |
| 12.3A 2, p362 | 4-node complete graph with repeated weights | Both MSTs, order of choice, total | Told there are two | Tie analysis. 7; the two trees share AB and BD and take AC or BC |
| 12.3A 3, p362 | Drawn network, 5 nodes, 7 arcs | All MSTs | Not told how many | Count the alternatives: four trees, each 15 (BD and CD, plus AB or AC, plus CE or DE) |
| 12.3A 4, p362 | 6-town distance matrix with blanks (9 arcs) | (a) draw the graph (b) MST by Kruskal (c) draw the tree alone | Start from a matrix | Representation change matrix to graph to tree. 148, unique |
| 12.3B 1, p364 | Matrix: farmhouse and 5 shelters, some links impossible | Which links to make; total pipe length | Kruskal; context | Matrix given, Kruskal demanded (no drawing asked). 330 m, unique; one tie of 80 m where one of the pair makes a cycle |
| 12.3B 2a, p364 | Road network, 7 towns, 14 roads, miles | Roads to keep clear in winter; total length | Kruskal | 24 miles, unique |
| 12.3B 2b, p364 | Same | A named road must be kept: which road of (a) does it replace | Forced arc | Modification (DB5): AB replaces CD; total becomes 26 miles |
| 12.3B 3a, p365 | 6 by 6 table of translation costs per thousand words | MST | Kruskal; complete graph from a table | 117 (per thousand words), unique |
| 12.3B 3b, p365 | Tree from (a); 10 000-word document in one language | Cheapest sequence of translations and its cost | Read a direction out of the tree from a root | Tree read as a chain of operations. German to English, then Spanish, then Italian and Portuguese, then French from Italian; £1170 |
| 12.3B 3c, p365 | Same | Cost of translating directly into each language; why that might be preferred | Open explanation | Model evaluation (DB5): £1720; reasons such as errors building up along a chain (J) |
| 12.3B 4a, p365 | Picture map: 5 islands in an inlet, two labelled shores, crossings priced, including one straight from the north shore to the south shore (130) | Draw a network | Modelling from a picture | The text speaks of the mainland, so the two shores are one node (J); the 130 crossing is then a loop (D4) |
| 12.3B 4b, p365 | Same | Passes to buy for access to all areas at least cost | Kruskal | £354 with one mainland node, the intended answer (J); the 130 loop is never bought. (Treating the shores as two nodes would give £432.) |

## 12.4 Minimum spanning trees and Prim (topic DB2)

| Locator | Given | Asked | Conditions | What differs; computed answer |
|---|---|---|---|---|
| 12.4 Ex1, p366-367 | Same network as 12.3 Ex1 | MST by Prim from A; order of arcs | Start node given | Graph form of Prim: candidate arcs listed at every step, growing tree redrawn. 29, order AD, DC, CF, FE, CB |
| 12.4 Ex2, p368-369 | 6 by 6 distance matrix (the p360 network) | MST by Prim | Matrix form; a 1 is already printed above column A (D5) | Row crossing, column numbering, circled entries; one tie chosen "at random". 38; AC, CD, DB, CE, DF |
| 12.4 Ex3, p371 | Same park network as 12.3 Ex2 | Paths to upgrade and money to set aside | Prim from the car park | Same problem by the other algorithm, for comparison. 1490 m, £81 950. The printed list drops its second arc (D6) |
| 12.4A 1a, p370 | Network of 12.3A 1b | MST, order, total | Prim from A | 22; AB, BD, DC, BE |
| 12.4A 1b, p370 | Network of 12.3A 1c | Same | Prim from A | 307; tie between AH and BH at the third arc gives two trees (D3) |
| 12.4A 1c, p370 | Network of 12.3A 1d | Same | Prim from A | 20; two order ties, one tree |
| 12.4A 1d, p370 | Network of 12.3A 1e | Same | Prim from A | 178; one order tie at the second arc, one tree |
| 12.4A 2, p370 | 5 by 5 full matrix | MST, order, total | Prim from A on the matrix | 17; AE, AB, BD, DC |
| 12.4A 3a, p370 | 6-node matrix with blanks, nodes P to U | Show there are two MSTs; total | Prim on the matrix; no start given | Tie used to produce both trees. 14; QT or RS |
| 12.4A 3b, p370 | Same | Draw both trees | Follows (a) | Matrix result drawn as networks |
| 12.4A 4, p370 | 7 by 7 matrix with blanks | MST, order, total length | Prim from A | 47; AD, DG, AB, BC, CF, DE; no ties |
| 12.4B 1, p372 | 8-town rail distance matrix | Links to keep when closing the rest; order | Prim from A | Context "close links" is still an MST. 216; AC, CH, AB, BD, DG, GE, EF |
| 12.4B 2a, p372 | None (matrix printed beside it belongs to b) | Why Prim suits a matrix better than Kruskal | Explanation | Bookwork: checking for cycles is hard from a matrix (p366) (D7) |
| 12.4B 2b i-ii, p372 | 6-town full matrix | Show two MSTs by Prim; draw both | Start node free | 40; BD or CD |
| 12.4B 2c i, p372 | The tree | Bus distance from A to F when buses use only tree roads | Path in a tree | Tree path, not the shortest road: 32 miles, the same in either tree (D8) |
| 12.4B 2c ii, p372 | The tree | Where to site a station to make the greatest distance as small as possible; reasons | Open | Tree centre, outside the algorithm. Best town: E (21 miles) in the tree with CD, C (23) in the tree with BD (D8) |
| 12.4B 3a, p372-373 | 6 by 6 walking times | Routes to signpost | Prim | 16; AF, FE, ED, AB, FC |
| 12.4B 3b, p373 | Same | Draw the tree | None | Drawing |
| 12.4B 3c, p373 | Same | Greatest walking time between two attractions | Read "along signposted routes" (J) | Longest path in the tree: 11 minutes (B to D and B to C) |
| 12.4B 4a, p373 | Road diagram of 5 villages with two unlabelled junctions | Table of shortest distances | Inspection | Network with junctions that are not villages. AB5 AC11 AD8 AE6 BC6 BD13 BE4 CD8 CE8 DE10 |
| 12.4B 4b-c, p373 | The table | Draw the complete network; Prim from A | Start given | 23 km (AB, BE, BC, then AD or CD) |
| 12.4B 4d, p373 | The result of (c) | Why it is not the length of road that must stay open to cars | Explanation | Model limit (DB5): two tree arcs share a 1 km stretch, so the roads actually used are 22 km (J) |
| 12.4B 4e, p373 | Original diagram | Roads to keep open, by inspection | Junctions may be used | A tree through junctions, not an MST of villages: all roads except the top (5) and bottom (8); 21 km |
| 12.4B 5, p373, tagged "Full A Level" | 9 towns, 17 roads with lorry weight limits | Roads to leave open to lorries; heaviest lorry that can still reach every town | "Suitable modification" of Prim | Maximum spanning tree and bottleneck. Total of limits 88, unique tree; heaviest lorry 10 tonnes |

## 12.5 Route inspection (topic DB3)

| Locator | Given | Asked | Conditions | What differs; computed answer |
|---|---|---|---|---|
| 12.5 intro, p374 | 4-node network with a double arc | Demonstration | Two odd nodes | Shortest path between them repeated; total 67 + 13 = 80; one route listed |
| 12.5 Ex1, p375 | 7 nodes, 14 arcs, degrees printed on the nodes | Solve; give a route | Four odd nodes | Three pairings tabled (25 is least); extra arcs drawn; total 201; printed route checked, correct |
| 12.5 Ex2a, p377-378 | Park paths, times, total 80 | Least time, start and finish at A | Four odd nodes | 99 minutes; repeats BA, AD, CE |
| 12.5 Ex2b | Same | Number of times D is passed | Degree after repeats | Half the new degree: 2 (D9) |
| 12.5 Ex2c | Same | Least time if start and finish may differ; which points | Semi-Eulerian | Repeat only the cheapest pair: 85 minutes, start B finish D or reverse |
| 12.5A 1a-c, p376 | 6 nodes, 9 arcs, total stated | (a) why some arcs must repeat (b) which (c) length | Start and finish A | Two odd nodes B, E; repeat BC, CD, DE (path through two nodes); 50 |
| 12.5A 2a-c, p376 | 5 nodes, 9 arcs | Arcs to repeat; length; a route from A | Two odd nodes | A and D: repeat AC, CD; 149; e.g. ABCAEBDCEDCA (D10) |
| 12.5A 3a, p376 | 5 nodes, 8 arcs | Show working, repeated arcs, total | Four odd nodes | 70; repeat AE, EB, CD |
| 12.5A 3b, p376 | 7 nodes, 13 arcs | Same | Four odd | 163; repeat AB (direct) and CD, DG, GF |
| 12.5A 3c, p376 | 6 nodes, 8 arcs | Same | Four odd | 76; repeat AB and CE |
| 12.5A 3d, p376 | 6 nodes, 9 arcs | Same | Four odd | 109; repeat BC and DF |
| 12.5A 4a-b, p377 | 7 nodes, 10 arcs, total stated | Show two solutions; list repeats; length | Tie between pairings | {AB, DC, CF} or {AD, BC, CF}; 104 |
| 12.5B 1a, p378 | Estate road plan with right angles and one curved road (a crescent, its length given as 300 m); only some lengths labelled | Sections travelled twice; distance, in and out at A | Missing lengths deduced from the rectangle | Two roads join C and D (straight and curved). 4040 m; repeat A to I (via J or K) and F to H (via G or L) (D11) |
| 12.5B 1b | Same | Enter at H, leave at I: effect | Ends are two given odd nodes | Only A and F need pairing (740 m): 3980 m |
| 12.5B 1c | Same | Best start and end; distance | Free ends | Repeat H to I (140): start and end A and F, 3380 m |
| 12.5B 2a-b, p378-379 | 6-town road table | Draw network; roads to repeat and journey "length" | Start and finish A; from a matrix | Two equal best pairings: {AC, EF} or {AF, CE}; 128 km (D12) |
| 12.5B 3a, p379 | 5 towns, 8 roads, total stated | Why both directions can be done in twice the total | Every arc doubled | All degrees become even: 172 km |
| 12.5B 3b | Same | Once only each road: distance and roads used twice | Four odd | 110 km; repeat AD and BE |
| 12.5B 4a, p379 | Nature reserve, 7 nodes, 12 paths, total stated | Least walk from A back to A; paths walked twice | Four odd | 4050 m; repeat AF, FG, GC (A to C) and DE |
| 12.5B 4b | Same | He is sure he did not use one path: why might he still walk it | Explanation | Computed: leaving that path out gives a shorter closed walk (3550 m), so no distance reason was found (D13) |
| 12.5B 4c | Same | Dropped at A, picked up elsewhere: where, how far | One free end | Pick up at C: repeat DE only, 3450 m |
| 12.5B 5a-b, p379 | Symmetrical precinct paths, 9 nodes, 16 paths | Sections travelled twice; distance, from A | Six odd nodes; hint to use symmetry | Minimum extra 200 m, reached by four pairings (for example AB, DE and F to G via C); 880 m |
| 12.5B 5c | Same | Times the cart passes C | Depends on repeats | 4 (C gets degree 8 in every minimum pairing) |
| 12.5B 6a, p379 | Symmetrical logo, 14 labelled points, some lengths given | Least length of rope, start and end A; doubled sections | Six odd nodes; lengths from symmetry | 1800 cm; e.g. double BC to CD, EF to FG and IJ (or the mirror set) |
| 12.5B 6b | Same | Rope if ends may differ; which ends | Choose two odd nodes as ends | 1640 cm, ends B and G; double DE and IJ |

## 12.6 Travelling salesman (topic DB4)

| Locator | Given | Asked | Conditions | What differs; computed answer |
|---|---|---|---|---|
| 12.6 intro, p380 | 5-node graph with a cut node; a triangle | Demonstration | Practical against classical problem | No Hamiltonian cycle; triangle inequality failing (cycle 36, walk 32) |
| 12.6 Ex1, p381 | 5 nodes, 6 arcs (two triangles at one node) | Complete network of shortest distances; solve by inspection; give the real route | Practical to classical and back | 60; several optimal cycles |
| 12.6 Ex2, p382 | Complete network on 5 towns, km | Nearest neighbour from every node; route for a salesman based at A | Ties followed both ways | Table of start node, tour, weight; four different tours; best 53, which is also optimal |
| 12.6 Ex3a-b, p383 | 6 locations, 8 arcs, times | Table of shortest times; NN solution and real route | Practical problem | NN from all six starts; best 32 (closure), travelled as ABCEDEFA |
| 12.6 Ex3c, p383 | Same | Show NN result is not optimal | Inspection | Outer cycle 31 (computed optimum) |
| 12.6 Ex4, p384-385 | 4 nodes, 6 arcs | Upper bound from MST and short cuts | Two MSTs, shortcuts one at a time | Walk drawings with dashed arrows. Printed data and working conflict (D14) |
| 12.6 text, p385-386 | Complete network on 5 nodes | Demonstration of deleted-node lower bound | Delete A, then others | 32 for A; B 31, C 33, D 31, E 33 (all match the text); best 33; optimum 36 |
| 12.6 Ex5a-b, p386-387 | 5 by 5 matrix | Lower bound deleting A; then B | Matrix Prim on the reduced table | 24 and 27 (correct) |
| 12.6 Ex5c-d | Same, given upper bound 32 | Better lower bound; inequality for T | Larger LB | 27 ≤ T ≤ 32 (the optimum is 29) |
| 12.6 Ex6a, p389 | 4 towns, bus costs | NN from A as upper bound; route for a tourist based at C | Shortest-cost table first | 18; route given from C revisits towns |
| 12.6 Ex6b-c, p389-390 | Same | Delete A then B; best inequality | None | 15 and 16; 16 < T ≤ 18 printed; every cycle costs 18 |
| 12.6A 1a, p387 | 4 nodes, 4 arcs, one pendant node | Shortest distance matrix | Practical network | AB10 AC16 AD2 BC6 BD8 CD14 |
| 12.6A 1b | Same | NN from four starts gives two distinct tours of equal weight | Show | Both 32 |
| 12.6A 1c | Same | Order of visits on the original network from A | Expand | A D B C B D A |
| 12.6A 2a-b, p387 | Complete network on 5 nodes | NN from A with length; show B start is shorter | Two starts | A: 38; B: 35 (optimal) |
| 12.6A 3a, p388 | Complete network on 4 towns, times | MST and hence upper bound | Twice the MST | 42, so 84 |
| 12.6A 3b | Same | Improve with two short cuts | Two shortcuts from a star tree | 67, 69 or 74 according to the choice; 67 best and optimal |
| 12.6A 4a, p388 | Road network, 6 towns, 10 roads (not complete) | Upper bound from MST | Van based at A | MST 34, bound 68 |
| 12.6A 4b | Same | Use short cuts to show at most 50 km | Target given | ABEDCFA = 50 on real roads (optimal) |
| 12.6A 5a-b, p388 | Complete network on 5 nodes | Two MSTs; upper bound | Told two | 74 (BE or CE), bound 148 |
| 12.6A 5c | Same | Best upper bound by short cuts from the trees | Open | 103 is reachable from either tree and is optimal (J: answer depends on cuts chosen) |
| 12.6A 6a-b, p388 | 6 by 6 full matrix | MST by Prim; upper bound | None | 28; 56 |
| 12.6A 6c | Same | Short cuts to get below 45 | Target | 41, 43 or 44 are all reachable |
| 12.6A 7a, p388 | 4-node complete network | Lower bound deleting A; why no tour has that length | Explain from the arcs | 14; chosen arcs do not form a cycle |
| 12.6A 7b | Same | Delete B; why this is the optimum | Lower bound forms a tour | 16 = A C B D A, optimal |
| 12.6A 8, p388 | 6 nodes, 10 arcs (not complete) | Delete every node; best lower bound | Done on the drawn arcs | A63 B59 C72 D60 E55 F57: best 72 (same values on the shortest-distance network); optimum 84 |
| 12.6A 9, p389 | 5 by 5 matrix | Delete every node; best lower bound | None | A74 B72 C72 D77 E72: best 77; optimum 88 |
| 12.6B 1a, p390 | Walking times, hotel and 4 attractions, 7 links | Complete network of shortest times | Practical | HM5 HG4 HA9 HC12 MA6 MG2 MC10 AG5 AC7 GC8 |
| 12.6B 1b | Same | NN from A; total time; order from the hotel on real links | Start of NN is not the start of the walk | 31 minutes; H G C A G M H or the reverse |
| 12.6B 1c | Same | Show not optimal | Inspection | A shorter cycle exists: A C G H M A, 30 minutes |
| 12.6B 2a, p390 | 4 by 4 table with two blank pairs | Fill the blanks with indirect routes | Table completion | AC 9, BC 10 |
| 12.6B 2b | Same | NN from A; length; order actually passed | Expand | 24; A B D C D A |
| 12.6B 3a, p390 | 5 by 5 changeover costs; programme starts and ends with the same option | Lower bound by deleting A | Scheduling as a TSP | £950 |
| 12.6B 3b | Same | Upper bound from MST and one short cut | One cut | £980 (also the optimum) |
| 12.6B 3c | Same | Inequalities for the optimal cost | Use both | 950 ≤ C ≤ 980 |
| 12.6B 4a, p391 | Tree of paths with unnamed junctions, 5 nest boxes | Complete network of shortest distances | Network is a tree | AB950 AC890 AD860 AE590 BC800 BD770 BE860 CD410 CE800 DE770 |
| 12.6B 4b | Same; boxes visited in alphabetical order | Delete A; show at most 120 m could be saved | Compare tour with bound | Tour 3520, bound 3400. 3520 is in fact optimal (twice the tree) |
| 12.6B 5a, p391 | 7 by 7 matrix | MST by Prim; upper bound | None | 29 (unique tree; BG and EF, both 6, are both in it, so the tie affects only the order), bound 58 |
| 12.6B 5b | Same | Short cuts to get below 50 km | Target | Several possible, e.g. 44; optimum 42 |
| 12.6B 5c-d | Same | Delete A for a lower bound; inequalities | With (b) | LB 34 (other deletions reach 39); 34 ≤ T ≤ the bound found in (b) |
| 12.6B 6a, p391 | 5 locations, 7 arcs | Complete network of shortest distances | Practical | AB7 AC3 AD7 AE4 BC9 BD14 BE11 CD7 CE5 DE3 |
| 12.6B 6b | Same | NN from A; length; order on the original network | Expand | 32; A C E D E A B A |
| 12.6B 7a, p391 | Chess board with six marked squares | Table of fewest knight moves between them | Build the network from a puzzle | AB4 AC2 AD4 AE3 AF5 BC2 BD4 BE3 BF5 CD4 CE3 CF3 DE3 DF3 EF2 |
| 12.6B 7b | Same | Upper and lower bounds on the number of moves | Methods free | NN gives 16 (optimal); every node deletion gives 15; square colours force an even total, so 16 (J) |

## Counts

Numbered worked examples: 13 (12.3: 2; 12.4: 3; 12.5: 2; 12.6: 6). Unnumbered demonstrations given their own row: 4.

Numbered exercise questions: 43, namely 12.3A 4, 12.3B 4, 12.4A 4, 12.4B 5, 12.5A 4, 12.5B 6, 12.6A 9, 12.6B 7
(by section: 12.3 8, 12.4 9, 12.5 10, 12.6 16). Rows are split by part where the networks or asks differ.
Sections 12.1 and 12.2 are not in the supplied file.

Nothing in the supplied 32 pages is unread.
