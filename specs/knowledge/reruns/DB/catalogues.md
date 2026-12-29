# DB Networks: catalogues

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

Page letters: **C** = Cambridge chapter (PDF page of the supplied file), **H** = Hodder chapter (printed page), **O** = Oxford sections (printed page). Exam entries: **C-n** current pack, **L1-n** and **L2-n** legacy packs. "C p3" is a Cambridge page; "C-3" is a current entry. (J) = judgement of this folder. How questions are marked is not covered here; it belongs in [chains.md](chains.md). Entry detail is in the three exam records; textbook rows are in [cases.md](cases.md) and [cases-oxford.md](cases-oxford.md).

## 1. Each book: starting point and order

| | Cambridge (C) | Hodder (H) | Oxford (O) |
|---|---|---|---|
| Starts with | chapter objectives and a check question on cycles and trees (C p1) | a puzzle: shortest closed route through four places (H p22) | sub-graphs, trees and the definition of a spanning tree (O p360) |
| Assumes | graph theory: vertex, edge, cycle, tree, Eulerian, Hamiltonian | Chapter 1 graphs, including Eulerian and Hamiltonian | graph, cycle, tree, complete graph, weighted graph (earlier sections not supplied) |
| Order | networks and matrices; spanning trees (Kruskal, then Prim, then Prim on a table); route inspection (two odd, four odd, different ends); travelling salesperson (nearest neighbour, upper bounds, lower bound); mixed practice | language; minimum connector (delete heaviest arcs, Prim, Kruskal); route inspection (by number of odd nodes and end conditions); travelling salesperson (classical and practical, bounds, nearest neighbour, tour improvement); mixed exercise | Kruskal; Prim on a diagram, then a matrix; route inspection; travelling salesman (practical to classical, number of tours, nearest neighbour, upper bounds, lower bound) |
| Pages supplied | C p1-28 | H p22-42 | O p360-391 |
| Worked examples | 13 | 9 | 13 (plus 4 unnumbered demonstrations) |
| Numbered exercise questions | 40 (2A 10, 2B 9, 2C 9, mixed 12) | 28 (Exercises 2.1-2.4, 7 each) | 43 (12.3A/B 4 + 4, 12.4A/B 4 + 5, 12.5A/B 4 + 6, 12.6A/B 9 + 7) |
| Rows in the case files | 55 | 48 | 112 |
| Answers supplied | none | none | none |

Board tags: two Cambridge mixed questions are marked as AQA 2013 and 2015 (C p25-26); four Hodder questions are marked MEI or MEI adapted, another board (2.1.6, 2.2.1, 2.4.6, 2.4.7).

## 2. Scope

**Specification** (spec p28, 7367; AS pp21-22, 7366): DB1 language of networks (node, arc, weight); DB2 network optimisation with spanning trees; DB3 route inspection; DB4 upper and lower bounds for the travelling salesperson problem, and their interpretation; DB5 evaluate, modify and refine network models. All five are worded the same for AS and A level. No algorithm is named.

**In the sources but not named in the wording** (J):

| Item | Where it appears |
|---|---|
| Shortest path by an algorithm (the schemes use Dijkstra; neither question names one) | L2-56(a)-(b), L2-57(a); no current entry; no book here teaches it |
| One-way (directed) travelling salesperson | L1-20, L1-28, L1-36, L1-38(b), L1-41, L2-1, L2-4, L2-36; H 2.4.3, 2.4.6, 2.4.7 |
| Directed costs or one-way arcs elsewhere | L2-50(c), L2-58(c); C M2.10, M2.11 |
| Tour improvement by swapping nodes | H p36 |
| Two-vehicle routing with an artificial depot | H 2.4.4 |
| Graph theory alone (DA) | L2-19, L2-43 |
| Network flows (DC) | C-15, C-18 |

Directed cases are networks, so DB1 and DB5 could reach them; nothing here shows that the current papers do (J).

**Level.** Nothing in DB is A level only by the wording. Oxford's "Full A Level" tag on 12.4B question 5 (O p373, maximum spanning tree) is the book's own. No exam entry prints a series or level, so no entry can be placed on an AS or A level paper.

## 3. Vocabulary and notation

| Term | Meaning, and the forms the sources use | Where |
|---|---|---|
| Network | weighted graph | C p2, H p22, O p360 |
| Node / vertex | a point of the network | DB1; books use both |
| Arc / edge | a link between two nodes | DB1; books use both |
| Weight | the number on an arc: distance, time, cost and so on; C says usually non-negative | C p2-3, H p22 |
| Weighted matrix / distance matrix / table of weights / distance, cost or time matrix | the network as a table | C p2, H p22, O p362 |
| Spanning tree / connector | tree containing every node | O p360, C p3 |
| Minimum spanning tree (MST) / minimum connector | least total weight | C p3, H p23, O p360 |
| Greedy | takes the best choice at each step without looking ahead | O p361, H p36 |
| Route inspection / Chinese postman | least route covering every arc at least once | C p12, H p27, O p374 |
| Odd node / odd-degree node | odd number of arcs | C p12, H p28 |
| Eulerian, traversable / semi-Eulerian | no / two odd nodes | H p28, O p374, p377 |
| Travelling salesperson / salesman problem (TSP) | **two meanings**: see below | C p17, H p33, O p380 |
| Tour | **two meanings**: see below | C p19, H p33, O p380 |
| Hamiltonian cycle | closed route through every node exactly once; current mark schemes use the words (C-1, 9, 13, 17, 19, 23) | H p33, O p380 |
| Classical / practical problem | exactly once / at least once | H p33, O p380 |
| Upper bound / lower bound | a length the optimum cannot exceed / cannot fall below | H p34, O p384 |
| Nearest neighbour | greedy tour building from the latest node | C p17, H p35, O p382 |
| Heuristic | finds a good answer, not surely the best | O p382 |

**Conflicts to keep visible.** TSP: Cambridge means a least weight Hamiltonian cycle (C p17); Hodder means visiting every node at least once (H p33); Oxford states "visit every node and return" and splits classical from practical (O p380). Tour: Cambridge lets a tour revisit (C p19); Hodder (H p33) and Oxford (O p380) make it another name for a Hamiltonian cycle.

**Words in the question files** (counted from the PDF text layers, so approximate; whole question file, including headings):

| Word | Current | Legacy 1 | Legacy 2 |
|---|---:|---:|---:|
| node(s) | 8 | 0 | 0 |
| arc(s) | 11 | 2 | 3 |
| vertex, vertices | 1 | 34 | 41 |
| edge(s) | 0 | 53 | 23 |
| Chinese postman | 0 | 19 | 12 |
| Chinese postperson | 0 | 0 | 6 |
| route inspection | 0 | 0 | 0 |
| spanning tree | 2 | 83 | 26 |
| minimum connector | 0 | 0 | 17 |
| Prim / Kruskal | 0 / 0 | 19 / 12 | 12 / 6 |

**Notation.** An arc is written by its end letters (AB); a route or cycle as a string of letters (ABCDA); one-way tables are read from the row to the column (C p2); T for the optimal tour length (O p384); x for an unknown weight (C M2.10, L1-55, L2-7).

## 4. Facts and formulas

| Fact | Printed | Used in |
|---|---|---|
| A spanning tree on n nodes has n − 1 arcs | O p360 | C 2A.1; C-14(a); L1-27, L1-32, L1-39, L2-16, L2-34 |
| A complete graph on n nodes has n^(n−2) spanning trees | O p361 | no exam entry |
| Equal weights can give different trees with the same total | C p6, H p26 | L1-7, L1-35, L1-53 |
| Number of odd nodes is even | H p28 | route inspection throughout |
| Closed route length = total weight + cheapest pairing of odd nodes by shortest distances | C p13, H p29, O p375 | RI families |
| Pairings of n odd nodes: (n − 1)(n − 3)…3 × 1 (1, 3, 15, 105 for n = 2, 4, 6, 8) | O p376; asked in H 2.4.1, C 2B.6, 2B.9 | L1-59, L2-13, L2-26, L2-38, L2-41, L2-52 |
| A closed route passes a node (degree after repeats) ÷ 2 times | C p13, O p377 | L1-1, L1-6, L1-8, L1-14, L1-22, L1-40, L1-59 |
| Complete network on n nodes has (n − 1)!/2 Hamiltonian cycles | O p381 | L2-16 (its scheme prints (n − 1)!) |
| One-way: (n − 1)! cycles | not printed in these books | L1-38 (n! with n places besides the start), L2-1 |
| Nearest neighbour gives an upper bound | C p17, H p35, O p382 | TSP families |
| Twice the minimum spanning tree is an upper bound (closed route with revisits) | O p384 | C 2C.9 (a tree network); O 12.6A 3-6, 12.6B 3b and 5a |
| Lower bound = MST after deleting a node + its two least arcs | C p20, H p34, O p386 | TSP families |
| Best upper = smallest; best lower = largest | C p19, p21; H p35-37; O p384 | TSP families |
| lower ≤ optimum ≤ upper | C p21, H p36, O p384 | L1-47, L1-52, L1-57, L2-8 |
| If the arcs of a deletion bound are not a tour, and no equally cheap choice for that node is one, the optimum is strictly greater than the bound (J) | in the schemes of L1-3(e), L1-12(d), L2-10(b)(ii); C-23(c) notes the arcs are not a cycle but concludes only that nothing under its upper bound is shown to exist; O p387 states a wider form that needs every tie checked (D18) | C-23, L1-3, L1-12, L2-10 |
| Closed route, 2k odd nodes: at least k arcs must be repeated. Distinct ends left free, 2k ≥ 2 odd nodes: at least k − 1. Ends prescribed: count the nodes of wrong parity (roadmap 2.3): at least half that number. These count extra traversals, not their weight (J for the two open cases) | closed case in the schemes of L2-38(b), L2-41(a); free ends L2-32(b), with no repeat | L2-32, L2-38, L2-41 |
| A tour can be proved shortest by forced arcs or a case argument, without a deletion bound | in the schemes of L2-39(b), L2-46(c); a bound not attained because the tree is not a path, L2-41(c) | L2-39, L2-41, L2-46 |
| A lower bound that equals a tour's length, or whose arcs form a tour, is optimal (among the routes the bound covers) | C p20, H p37, O p387 | C-19, L1-16, L1-33, L1-38, L1-49, L1-54, L1-56, L2-38, L2-51 |
| Swap the middle two of four consecutive nodes if d(1,3) + d(2,4) < d(1,2) + d(3,4) | H p36 | no exam entry |

Derived in this folder (J; checked by script on random small networks, not printed in the sources): the general start-finish rule and the effects of changing a network, both in [roadmap.md](roadmap.md) sections 2.2 and 2.3; the deletion bound is guaranteed for every closed route on the complete network of shortest distances, though some other networks satisfy it too (roadmap section 2.4).

## 5. Textbook question styles

| Style | Examples |
|---|---|
| Run a named algorithm and show the order | C WE2.2, WE2.4, WE2.5; H Ex.2.2, 2.1.4; O 12.3A 1, 12.4A 1 |
| Change representation (diagram and table) | C WE2.1; H 2.1.2, 2.1.3, 2.3.5; O 12.3A 4, 12.4B 4a |
| Build the network from a context, picture or geometry | C 2B.5; H 2.1.7, 2.4.5; O 12.3B 4a, 12.6B 7a |
| Count arcs, trees, pairings or tours | C 2A.1, 2A.3, 2B.6a, 2B.9, 2C.3; H 2.4.1, 2.4.6(ii); O 12.3A 3 |
| Reverse or unknown-value questions | C 2A.5, 2A.8, M2.10 |
| Explain, prove or judge | C 2A.6, 2A.10, 2B.4, 2C.8, 2C.9; H 2.4.7(iv); O 12.4B 2a, 4d, 12.5B 4b |
| Spot errors in worked attempts | C Work it out 2.1 |
| Multiple choice | C 2A.1, M2.1, M2.2 |
| Change the network and solve again | C M2.9b, 2C.6c-d; H 2.1.6ii, 2.3.6ii; O 12.3B 2b |
| Route with different ends | C WE2.9, 2B.7, 2B.8, M2.6; H Ex.2.6, 2.2.3, 2.2.4; O 12.5 Ex2c, 12.5B 1b, 1c, 4c, 6b |
| Number of visits | C WE2.8b; H 2.2.7iii; O 12.5 Ex2b, 12.5B 5c |
| Whole travelling salesperson chain with a conclusion | C M2.8, M2.12; O 12.6 Ex5, 12.6B 3 |
| Path in a tree, centre of a tree, bottleneck | O 12.4B 2c, 3c, 5 |

Exam styles with no matching textbook row (J, from the rows in both case files): route inspection with an unknown length (L1-55, L2-7, L2-17, L2-29(b)(ii)); nearest neighbour on an algebraic table (L1-26, L2-11).

## 6. Exam chains, every entry counted

141 entries: 23 current (133 marks), 60 legacy 1 (608 marks), 58 legacy 2 (564 marks). Each entry is in exactly one family (J). Counts and marks were computed by script from the three records.

| Code | Family (J) | Current | Legacy | All | Current marks | All marks | Entries |
|---|---|---:|---:|---:|---:|---:|---|
| ST-1 | Minimum spanning tree found, nothing changed afterwards | 2 | 22 | 24 | 9 | 189 | C-2, 21; L1-2, 4, 7, 10, 21, 24, 27, 29, 32, 35, 39, 42, 46, 50, 53; L2-2, 6, 15, 23, 28, 31, 34 |
| ST-2 | Spanning tree, then a change, a model question or a further use | 4 | 11 | 15 | 23 | 132 | C-3, 5, 14, 16; L1-13, 15, 48; L2-37, 40, 44, 47, 48, 50, 53, 55 |
| ST-3 | Maximum spanning tree | 2 | 0 | 2 | 15 | 15 | C-7, 12 |
| ST-4 | Reasoning about spanning trees, no algorithm run on a given network | 0 | 4 | 4 | 0 | 29 | L1-25; L2-16, 20, 25 |
| RI-1 | Route inspection, closed route only, all lengths known | 4 | 17 | 21 | 23 | 161 | C-6, 10, 20, 22; L1-1, 6, 8, 14, 22, 30, 40, 45, 51, 59; L2-9, 13, 24, 26, 35, 56, 57 |
| RI-2 | Route inspection with different ends or a changed network or rule | 2 | 9 | 11 | 15 | 95 | C-8, 11; L1-11, 17, 34, 44; L2-21, 29, 32, 52, 58 |
| RI-3 | Route inspection with an unknown length | 0 | 3 | 3 | 0 | 22 | L1-55; L2-7, 17 |
| TSP-1 | Travelling salesperson bounds, all distances given (table or complete network) | 4 | 23 | 27 | 25 | 296 | C-1, 9, 17, 23; L1-3, 5, 12, 16, 23, 33, 38, 47, 49, 52, 54, 56, 57; L2-5, 8, 14, 18, 27, 30, 33, 49, 51, 54 |
| TSP-2 | Travelling salesperson on a road or flight network, or shortest distances found first | 1 | 7 | 8 | 7 | 96 | C-13; L1-9, 18, 31, 43, 60; L2-10, 22 |
| TSP-3 | One-way travelling salesperson | 0 | 7 | 7 | 0 | 67 | L1-20, 28, 36, 41; L2-1, 4, 36 |
| TSP-4 | Bounds only read, or algebraic table | 1 | 2 | 3 | 1 | 25 | C-4; L1-26; L2-11 |
| MX-1 | Spanning tree and route inspection in one entry | 0 | 5 | 5 | 0 | 63 | L1-19, 37, 58; L2-3, 12 |
| MX-2 | Route inspection (or full inspection) with a travelling salesperson or round-tour part | 1 | 6 | 7 | 13 | 100 | C-19; L2-38, 39, 41, 42, 45, 46 |
| X-DC | Outside DB: network flows | 2 | 0 | 2 | 2 | 2 | C-15, 18 |
| X-DA | Outside DB: graph theory only, no weights | 0 | 2 | 2 | 0 | 13 | L2-19, 43 |
| | **All** | 23 | 118 | 141 | 133 | 1305 | |

DB entries: 137 (1290 marks). L1-22 is counted although its diagram is missing from the pack.

### What the chains look like (J)

Current shape first. The legacy column shows other styles that real questions used; it is not what current papers do. Where a current question turns a result into a time, cost or amount of fuel, it prints the speed, price or rate needed; C-7 prints no rate, only two totals to work it out from.

| Family | Current entries | Legacy entries |
|---|---|---|
| ST-1 | find the minimum tree with no algorithm named and no order asked: draw it, then give its total (C-2); or one unscaffolded "least cost, fully justify" part from a part-filled From/To table (C-21) | run a named Prim or Kruskal showing the order of arcs, give the length, draw the tree. Add-ons: the number of arcs for n nodes (L1-27, L1-32, L1-39, L2-34); the last edge Prim adds from another start (L1-2, 4, 10, 21, 29); particular edges in Kruskal's order (L1-2, L1-46); a second minimum tree, or how many others (L1-7, L1-35, L1-53); why Prim suits a table (L2-28) |
| ST-2 | find the connector, then: a link is ruled out, state the effect (C-3; C-16, which first asks for the cost and why the real cost differs; in both the link is not in the tree); or give one limitation of the network built (C-5). C-14 runs differently: why six paths are the fewest, the fewest trees to remove, then one of two possible new paths, free, and how to adapt | find the connector, then one of: a member removed (L1-13, L1-15) or made a leaf (L2-37); a link forced in (L1-48, L2-48) or forbidden (L2-47); some costs halved (L2-50, L2-55); the greatest length outside the connector (L2-48); a use of the tree: longest path against a time limit (L2-40), distances from one node and a swap to meet a limit (L2-53), two arcs added to make a round tour and its length (L2-44) |
| ST-3 | keep the most valuable links (maximum tree), total them, say why an estimate may differ (C-7, C-12); C-7 also estimates the cost of removing the links left out, from the printed total length of all the links and the printed cost of removing all of them (no rate is given); C-12 also asks the effect of losing a link on the tree and the total | none |
| ST-4 | none | no algorithm run on a given network: smallest and largest possible minimum tree from a list of weights, and a graph to fit a total (L1-25); arc and cycle counts in general graphs, and a graph to fit a total (L2-16); the length of a tree in a layout of rows, then a formula (L2-20); why a graph is not complete, the least its tree could be, why that may not be met, a graph to fit a total (L2-25) |
| RI-1 | the closed route in one main part, odd nodes and pairings not asked for separately ("fully justify" in C-6, C-10 and C-20, not in C-22(b)), with a context use: enough fuel or not (C-6, network total printed and 4.5 litres available); a rule on lamp spacing with a printed 25 m limit, checked with the street total, not the walk (C-10, total printed and the number of lamps given); least time, then why the real time may differ (C-20, total not printed: finding it has its own mark); why some table entries are starred, then least time (C-22, total not printed) | often first why each arc cannot be used just once (L1-14, 40, 45, 59; L2-13, L2-35); then the length, with add-ons: write the route (L1-45, L2-13, L2-35), visit counts (L1-1, 6, 8, 14, 22, 40, 59), number of pairings (L1-59, L2-13, L2-26), extra edges to make the graph Eulerian (L2-24), classify graphs (L2-9), a shortest path by algorithm first (L2-56, L2-57) |
| RI-2 | closed answer first, network total printed (C-8(a) also prints a 7:00 pm start and wants a clock time to the nearest minute), then the ends relaxed: C-8(b) asks only for an explanation of how this cuts the time; C-11(b) asks for the new length, and (c) why the closed one might be preferred | closed, then a fixed end and free ends (L1-11, 17, 34, 44); or a changed network or rule: a new link and its largest whole-number length (L2-29), a road cleared once each way, then a drawing without lifting the pen (L2-32), roads removed and added, then count odd nodes and pairings (L2-52), which points can start, on lines with semicircles (L2-21), each road twice or once each way (L2-58) |
| RI-3 | none | a given closed-route total fixes an unknown length that has a printed upper limit on it (L1-55); the routes between the two odd nodes are written in terms of x, a value of x is given, and one route is proved never to be the one to repeat, whatever x is (L2-7: no value or range of x is asked for; x > 0.5 is given); a condition that one route is second shortest bounds x, then the least distance in terms of x and a route (L2-17) |
| TSP-1 | nearest neighbour from a named start for an upper bound, then a lower bound by deleting a named node (C-1, 9, 17, 23); then judge a claim (C-1, C-17, C-23) or nothing more (C-9). C-23 adds a comment on the bounds against a time taken and why the model may not apply. No current part asks the value of a given tour | value of a given tour (the same tour from another start, L1-3, L1-23); why a tour gives an upper bound; nearest neighbour; delete one node or several (L1-52, L2-27, L2-33) and take the largest, a further bound sometimes given (L1-47; L2-27 prints two of the six); an interval or a claim; sketch the bound's arcs and comment (L1-3, 12, 16, 33, 49); why a tour is optimal (L2-51); some include a minimum connector part (L2-14, L2-27, L2-49, L2-51, L2-54); L1-38 adds one-way times and counting |
| TSP-2 | nearest neighbour from a named start straight on a drawn road network, no table, turned into a time with a printed 30-minute stop at each place; then a road is closed: the effect, with a reason (C-13) | complete a table of shortest distances (L1-9, 18, 31, 60; L1-43 from flight times), justify one (L1-18), nearest neighbour on it, the real route (L1-9, 18, 31, 60), sometimes bounds and an interval (L1-9, L1-18, L1-43); some open by reading given bounds (L1-31, L1-43). Or stay on the network: minimum tree, a lower bound and why it is not attained (L2-10), a minimum tree, nearest neighbour going back through visited places, a deletion bound and an interval (L2-22) |
| TSP-3 | none | values of given directed cycles, or give an example of a tour (L1-20, 28, 36, 41); nearest neighbour reading along rows; why it is an upper bound; a better bound with an order forced (L1-28, L1-41, L2-4) or the other direction (L1-20, L1-36); several starts (L2-36); count tours (L2-1) |
| TSP-4 | choose the best bounds from given pairs (C-4) | an algebraic table: inequalities from nearest neighbour choices fix a whole number x and the tour length (L1-26, L2-11) |
| MX-1 | none | a spanning tree part, then a route inspection on the same network (L1-19, L1-37, L1-58, L2-12; L2-3 adds a shortest distance and two removed arcs) |
| MX-2 | route inspection turned into a time (network total printed); then, for a walker on the same network, a lower bound with the minimum connector of the other nodes **printed**, so only the two arcs at the start are added; an upper bound by nearest neighbour, which equals it; a comparison of the two return times, with a stated time spent at each place visited, and an assumption (C-19) | nearest neighbour and a lower bound that meets it, then why at least four roads must be repeated on a complete graph (L2-38); inspection, then a nearest neighbour tour proved shortest by forced arcs (L2-39); six odd nodes under a restriction, minimum connector, a round-trip bound that is not attained (L2-41); a cheapest cycle, then inspection with a free finish (L2-42); inspection, then a short route through every junction (L2-45); inspection, nearest neighbour, a forced-arc proof, delays (L2-46) |

### Demands that cut across families (J)

An entry can appear in several rows.

| Demand | Current | Legacy | All | Entries |
|---|---:|---:|---:|---|
| A change to the network or the rules, with its effect asked | 7 | 27 | 34 | C-3, 8, 11, 12, 13, 14, 16; L1-11, 13, 15, 17, 20, 28, 34, 41, 44, 48; L2-3, 4, 21, 29, 32, 37, 39, 41, 42, 44, 47, 48, 50, 52, 53, 55, 58 |
| Why the real value may differ, a limitation, an assumption or a reason in context | 9 | 0 | 9 | C-5, 7, 11, 12, 16, 19, 20, 22, 23 |
| Use of bounds: best bound, interval, optimality, judging a claim | 5 | 34 | 39 | C-1, 4, 17, 19, 23; L1-3, 5, 9, 12, 16, 20, 28, 31, 33, 36, 38, 41, 43, 47, 49, 52, 54, 56, 57; L2-4, 5, 8, 10, 18, 22, 30, 33, 38, 39, 41, 46, 49, 51, 54 |
| Conversion to time, cost, fuel or days, or comparison with a limit | 11 | 7 | 18 | C-6, 7, 8, 10, 13, 16, 19, 20, 21, 22, 23; L2-4, 36, 40, 45, 46, 53, 54 |
| Route inspection where start and finish may differ | 2 | 6 | 8 | C-8, 11; L1-11, 17, 34, 44; L2-32, 42 |
| Write out a route-inspection route | 0 | 14 | 14 | L1-45; L2-7, 12, 13, 17, 21, 29, 32, 35, 39, 45, 52, 56, 57 |
| Number of times a node is passed | 0 | 8 | 8 | L1-1, 6, 8, 14, 22, 40, 59; L2-46 |
| Count pairings, tours or spanning trees | 0 | 8 | 8 | L1-35, 38, 59; L2-1, 13, 16, 26, 52 |
| One-way distances, or a road needed once each way, anywhere in the entry | 0 | 11 | 11 | L1-20, 28, 36, 38, 41; L2-1, 4, 32, 36, 50, 58 |
| Shortest-distance table to complete, or a shortest path on its own | 0 | 8 | 8 | L1-9, 18, 31, 43, 60; L2-3, 56, 57 |
| Explain why arcs must be repeated, or cannot each be used just once | 0 | 12 | 12 | L1-14, 40, 45, 59; L2-7, 13, 17, 35, 38, 39, 41, 45 |
| Sketch the arcs of a lower bound and comment | 0 | 5 | 5 | L1-3, 12, 16, 33, 49 |
| Show an answer is shortest by another argument (forced arcs, cases, tree not a path) | 0 | 3 | 3 | L2-39, 41, 46 |

## 7. Diagrams and representations

| Representation | Features that matter | Seen in |
|---|---|---|
| Weighted network drawing | not to scale; crossing arcs with no node, including a path under a bridge; curved arcs, double arcs, a loop; a lattice of unit arcs | C p2-3, H p22, O p361; C-8, C-11, C-23; L2-3, L2-29 |
| Plan of a real place (roads, paths, pipes, rails, ropes, pitch lines with semicircles) | the network has to be read from the picture; in some textbook items lengths must be deduced (O 12.5B 1a, 6a), come from radii (C 2B.5) or are not given (H 2.4.5); C-19 prints all its lengths | O 12.5B 1, 6; H 2.4.5; C 2B.5; C-19; L2-21 |
| Points with coordinates or spacings | arcs built from geometry, sometimes with a direction of slope; rows of plants at fixed spacings | H 2.1.7; L2-20 |
| Table of weights | dash or blank for no arc; symmetric unless one-way; "from" rows; current papers also give a part-filled triangle (C-21) or asterisks for no link (C-22); legacy also a triangular distance chart (L2-23) | C p2, H p23, O p362; C-1, C-3, C-21, C-22; L2-23 |
| Table with algebraic entries | inequalities between entries | L1-26, L2-11 |
| Degrees and odd-to-odd distances only | route inspection with no drawing | C 2B.8 |
| Sorted arc list with ticks and crosses | Kruskal evidence | C p3-4, H p25 |
| Order list or table of arcs chosen | Prim evidence | C p6, H p24, O p366 |
| Prim on a matrix | rows struck, columns arrowed or numbered, entries circled | C p6-8, O p368 |
| Nearest neighbour table | columns struck, circled entries | C p18 |
| Nearest neighbour results table | start node, tour, total | O p382 |
| Pairing table: pairing, shortest route, length, total | C p13 and H p30 set the pairings out as lists | O p375, p378 |
| Network with repeated arcs added | curved second arc | H p29, p31; O p375 |
| Complete network of shortest distances | polygon with all diagonals | H p33-34, O p381 |
| Tree walked twice with shortcuts dashed | | O p385 (see defect D14) |
| Drawing the answer on printed points | | L2-50 |

## 8. Errors and pitfalls

### 8.1 From examiner reports

| Error | Entries whose report says so |
|---|---|
| Order of arcs not shown, so no evidence of the method | L1-7, L1-9, L1-15, L1-32, L1-35, L1-37, L1-42, L1-48, L1-53, L2-2, L2-10, L2-23, L2-28 |
| No evidence of the algorithm (shortest path or route inspection) | L2-57, L2-58 |
| Not making clear which algorithm was used (no order of arcs was asked) | C-21 |
| Wrong algorithm used | L2-10, L2-15, L2-34, L2-50 |
| Vertex or weight named, or vertices listed, when arcs were asked | L1-2, L1-4, L1-10, L1-21, L2-48 |
| Tree left unlabelled | L1-7, L1-37, L1-39, L1-42, L1-46, L1-50 |
| Mistakes in drawing the tree | L2-6 |
| A wrong arc taken into the tree, a cycle made, or too few arcs | C-1, C-2, C-3, C-5, C-7, C-21; L1-21, L1-27, L1-32, L1-37, L1-39, L1-56, L1-58 (a tree expected to make a cycle); L2-2, L2-10, L2-22, L2-23 |
| Arithmetic slips | C-21; L1-11, L1-16, L2-10, L2-17, L2-18 |
| Wrong value for the largest possible minimum tree (65 given; see the wording point in 9.1) | L1-25 |
| Minimised when the maximum was wanted | C-7 |
| After a change: started again, re-priced the old tree, or removed too few arcs | L1-13, L1-15, L2-50, L2-55 |
| Earlier working not reused (another algorithm run from scratch) | L1-46 |
| Direct arc taken as the shortest path between odd nodes | L1-40, L1-44, L1-59, L2-29, L2-32, L2-35 |
| Distances between odd nodes, or the pair totals, worked out wrongly | C-6, C-10, C-19; L1-8, L1-14, L1-17, L1-22, L1-34 |
| Odd nodes misidentified | L1-6, L1-37 |
| Wrong path chosen for the repeat | L2-7, L2-12, L2-17 |
| Vertices counted as edges, a repeated edge left out, or new odd vertices not noticed after edges are removed | L2-3 |
| Shortest-distance table filled in wrongly | L1-31, L1-43, L1-60 |
| Pairings wrong, missing or not justified | C-8, L1-45, L1-51, L2-13, L2-26, L2-52, L2-57, L2-58 |
| Visit counts wrong (L1-6 and L1-40 tie this to ignoring the repeats; L1-1 to not using degree ÷ 2) | L1-1, L1-6, L1-8, L1-14, L1-22, L1-40 |
| Fixed or free ends not handled | L1-11, L1-17, L1-34, L1-44 |
| Counting tours or pairings | L1-38, L1-59 |
| No route written, or none matching the chosen pairing | L1-45, L2-13 |
| Tour not returned to the start | C-1, L1-5, L1-23, L1-28, L1-33, L1-38, L1-41, L1-47, L2-4 |
| Another method in place of nearest neighbour or in place of a tree | C-1, C-3, C-9, L1-5, L1-15, L1-33, L1-52, L2-8, L2-14, L2-18, L2-36 |
| Lower bound: arcs not identified | L1-3, L1-5, L1-12, L1-18, L1-33 |
| Lower bound: wrong arcs added (twice the shortest; two shortest in the whole network; included the deleted node) | L1-47, L1-49, C-19, L2-18 |
| Lower bound: tree length alone given, or a second node deleted | L1-9 |
| Strict inequalities in the final interval | L1-47, L1-52, L1-57, L2-8 |
| Meaning of bounds not understood, or the weaker bound chosen | L1-36, L1-38, L1-41, L1-43, L1-47, L1-49, L1-52, L1-56, L2-4, L2-5, L2-27 |
| The point missed that lower-bound arcs which are not a tour mean the optimum is larger | L1-3, L1-12 |
| Equations written where inequalities were needed | L1-26 |
| Substituting values treated as a proof for every x | L2-7 |
| "Can be improved" where only "might" is true (schemes differ: 9.3) | L1-5, L1-28, L1-54, L1-57 |
| Why a bound is not a tour: "not Eulerian" given instead | L2-10 |
| From and To confused in one-way tables | L1-36, L1-38, L2-4 |
| Table question answered from the diagram, or order hidden in table working | L1-5, L1-9, L1-12, L1-18, L1-28, L1-31, L1-36 |
| A later part treated as unrelated to the earlier work | L1-54, L1-58 |
| Extra arcs added to the tree's length instead of giving the round tour's length | L2-44 |
| Not seeing that the greatest tolled length is everything outside the minimum connector | L2-48 |
| Actual route not expanded from the shortest-distance answer | L1-9, L1-18, L1-60 |
| Units or "pm" missing; comment not tied to the model; no clear conclusion | C-3, C-5, C-8; C-7; C-10 |
| Walk length used where the street total was needed (called the most common error there) | C-10 |
| Not saying that the walk is 615 m because the two bounds are equal (most lost a mark) | C-19 |
| Costing the tracks kept, not those removed | C-7 |
| Looking for an Eulerian cycle | C-6 |
| A relaxed condition answered without saying that less distance is travelled | C-8 |
| Nearest neighbour started at the wrong place | C-9 |
| Real-world reason not relevant to the model | C-5, C-19 |

Reports are missing for C-11 to C-17, C-22, C-23 and for L2-37, 38, 39, 41, 45, 47, 49, 53, 54, 56.

### 8.2 Warnings printed in the books

| Warning | Where |
|---|---|
| Show the working; give the tree (drawn or listed) and its total | C p3, O p363, p371 |
| The shortest route between two nodes may not be the direct arc | C p12 |
| Show every pairing, not only the best | C p13 |
| Do not write out a route unless asked | C p12 |
| Repeated arcs need not be travelled one after the other | H p28 |
| Kruskal is awkward on a table because cycles are hard to check | O p366 |
| Kruskal suits a computer less well than Prim, because cycles must be checked | H p26 |
| Nearest neighbour is not Prim | C p18, H p36 |
| Nearest neighbour need not give the best tour, and can get stuck on an incomplete network | C p18, H p36-37, O p384 |
| A lower bound need not be attainable | H p34 |
| A practical network may have no Hamiltonian cycle and may break the triangle inequality | O p380 |
| The lower bound method is for complete networks | C p20, H p34 |

## 9. Printed defects and source conflicts

### 9.1 Exam packs: defects that change a number or whether it can be solved

| Entry | Defect |
|---|---|
| C-12 | scheme says two tunnels weigh 3.0; the figure shows 2.0 |
| C-19 | scheme's distance list prints B-H 195 for B-E |
| C-8 | scheme concludes 7:36 pm where 35.33 minutes rounds to 7:35; both are allowed |
| L1-22 | the network diagram is missing from question and scheme: unsolvable |
| L1-26 | the question calls ACDEBA a "unique minimum" tour; at x = 8 it is 72, but ABDECA is 71. It is the unique nearest neighbour result, not the minimum; x = 8 and 72 stand |
| L1-41 | scheme prints the legs of LONL as 35, 40, 25 beside the total 95; the first leg is 30 |
| L1-43(b)(ii) | scheme 8⅓; the times add to 8¼ |
| L1-57 | scheme's main lower bound 103 uses one arc twice; 104, printed beside it, is correct |
| L1-9 | scheme matrix has 23 where the question table has 22 (tree unaffected) |
| L2-7(d) | scheme turns 13 < 2x − 1 into x < 7; it should be x > 7 |
| L1-52(b), L1-54(d), L1-56(b); L2-5(c), 8(b), 10(b), 14(c), 18(c), 22(c), 54(c) | a weaker lower bound (twice the shortest arc) printed or accepted beside the two-arc one |
| L2-10(b)(ii) | scheme counts 4 single nodes after joining A to T twice; there are three (four is the count with A joined once) (J) |
| L2-16(b)(ii) | (n − 1)! where the distinct cycles number (n − 1)!/2 (J) |
| L2-9 | scheme omits the answer 9 for one graph |
| L2-13, L2-15, L2-24, L2-45, L2-53, L2-54 | slips in scheme working: two values swapped; 5.15 for 51.5; wrong pair label; total 41 for 39; 7+7+21 for 7+7+7; first term 25 for 45 |
| L2-19 | scheme's graph does not match the matrix |
| L2-20(b) | layout not fixed: 34 or 38 (J) |
| L2-30 | scheme gives minutes, question kilometres |

Other wording and layout slips are recorded in the entries (current: C-3, C-13, C-14, C-16, C-20; the legacy lists are in their records).

**A wording point, not a defect:** L1-25 asks about a "graph". The scheme's 60 needs repeated edges allowed **and loops not allowed** (J). With loops the largest minimum tree would be 65 (8, 10, 10, 11 as loops), the answer the report calls wrong; on a simple graph it would be 46, and 53 could not be made. A built question must state both conditions.

**Where an exhaustive search goes further than the scheme** (not defects): C-17 the claim of 134 miles is in fact false (true least 133); C-23(c) a 52-minute tour is in fact impossible (true least 53). Each scheme answers from the bounds alone.

### 9.2 Books

| Book, page | Defect |
|---|---|
| C p13 | network total printed 93, arcs add to 94; closed route 115 not 114, open 100 not 99 |
| C p15 | a shortest distance printed 20 is 19 (the argument still holds) |
| C p20, p23 | the two arcs that rejoin the deleted node are called a "minimum connector", against the book's own definition (C p3) |
| C p18 | working tables show 14 where the matrix has 12 |
| C p20 | reason for the lower bound has the inequality the wrong way round: the two tour arcs at a node total **no less than** the two cheapest |
| C p22 | 2C.6a asks for a Hamiltonian cycle in a network with none (possibly deliberate, J) |
| C p22 | 2C.7c asks why cost might exceed an upper bound; within the model it cannot (J) |
| C p27 | an empty diagonal cell; two quoted upper bounds cannot be reproduced |
| H p25 | Kruskal asked "starting from" a town |
| H p27 | 2.1.7 says 16 pipes; 19 downhill pairs, 16 only if three are left out (J) |
| H p36 | says a nearest neighbour run cannot return to its start; the arc exists and gives 546 |
| H p33-34 | a figure number used twice; wrong figure references |
| O p362, p370 | a network with two minimum trees is asked for "the" tree (D3) |
| O p365 | islands problem: the labels invite two shore nodes (£432), but the text implies one (£354, J), which makes the direct shore-to-shore crossing a loop (D4) |
| O p371 | a Prim order list drops its second arc (D6) |
| O p372 | "the spanning tree" after two have been found; the answer depends on which (D8) |
| O p377 | visits rule stated without its condition (D9) |
| O p379 | a premise in 12.5B 4b could not be justified (D13) |
| O p381 | the key point gives (n − 1)!/2 tours for "a network with n nodes", leaving out "complete" (D19) |
| O p384-385 | **upper bound example is internally inconsistent** (arc BC is 1 in the figure and 10 in the working): do not use it (D14) |
| O p361 | Kruskal's stopping test is loose (D15) |
| O p387 | "no lower bound forms a tour, so the optimum is greater" needs every tie checked (D18) |

The full lists, with smaller slips, are in [books-notes.md](books-notes.md) and [books-notes-oxford.md](books-notes-oxford.md).

### 9.3 Conflicts between sources

| Point | Positions |
|---|---|
| TSP and "tour" | section 3 |
| Lower bound on incomplete networks | stated for complete networks (C p20, H p34), then applied to incomplete ones (C WE2.13, 2C.4, M2.5; H Ex.2.8, 2.3.1, 2.3.3; O 12.6A 8 has the same values on the shortest-distance network); the current C-19 also does this, and its conclusion holds (roadmap 2.4) |
| Converting practical to classical | taught by Hodder and Oxford, not Cambridge |
| Prim on a table | Cambridge and Oxford teach it; Hodder does not |
| Number of odd nodes | a legacy report (L1-37) says at most four on that specification; O p376 says the same unless extra information; legacy L2-41 and L2-38 use six and eight where the structure avoids listing every pairing; the books use six (C 2B.6-2B.8, H 2.2.7, O 12.5B 5 and 6) and count pairings for eight or more (C 2B.9); the current wording sets no limit |
| Twice the minimum tree as an upper bound | O p384 states it without condition; the L2-27 report expects it; the L2-54(d) scheme gives it no method mark (a shorter tour had been found there). (J) On a table that breaks the triangle inequality, as L2-54's does, it bounds closed routes with revisits, not necessarily Hamiltonian cycles |
| Counting one-way or two-way cycles | (n − 1)!/2 in O p381; L2-16's scheme takes (n − 1)! |
| "May" or "can" be improved | schemes mostly print "may"; L1-33(a)(iii) accepts "can" once a shorter tour is known; the L2-5(a)(ii) scheme prints "can be improved" as the wording that earns the mark. "May" stays the correct wording (J) |
| Path in a minimum spanning tree | the L2-12 report faults candidates for not using the tree to find the least extra distance; the tree path A to I is 20 and the shortest is 19. A tree path need not be shortest |
| Kruskal's stopping test | the L2-31 report says to continue until every vertex is included, which is wrong: in L2-15 all eight are included after five arcs, in three separate pieces. O p361 is similarly loose (D15) |

## 10. Limits of this folder

- One reader made each exam record and each case file. Two rounds of audit by agents then compared them with the sources; the second-round changes were checked once, and the fixes from that check were covered by the final check.
- No answers to textbook exercises were supplied; computed answers are this folder's own.
- Exam packs print no series, year or level.
- Families and demand tags are judgements; another reader could move borderline entries (for example between ST-2 and MX-2 for L2-44).
- chains.md, styles.md, condensed.md and chapter-ends.md were checked by agents. The final check found no blocker; its small fixes are not rechecked.
