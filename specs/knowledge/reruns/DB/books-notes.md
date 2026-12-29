# DB Networks: book notes (Cambridge and Hodder)

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

Companion to `cases.md`. Wording is ours; steps keep the books' own structure. **C** = Cambridge chapter, page = page of C2.pdf (28 pages, no printed page numbers seen). **H** = Hodder chapter, printed page numbers 22-42 (PDF page + 21 across H2a.pdf and H2b.pdf). (J) = judgement. "Script" = checked by computer here. The Oxford chapter is not covered by these notes.

## Cambridge

### Starting point
- Chapter objectives (C1): model with networks, spanning trees, route inspection, upper and lower bounds for the travelling salesperson problem.
- Assumes Chapter 1 graph theory: cycle and tree (check question, C1), vertices and edges (C2), Eulerian and semi-Eulerian (C12-C14), Hamiltonian (C17).

### Order of ideas
1. Section 1 (C2-C11): network, nodes, arcs, directed arcs, weighted matrix; spanning tree and minimum spanning tree; Kruskal; a second tree; Prim on a diagram; Prim on a table; a star against a tree; error spotting; Exercise 2A.
2. Section 2 (C12-C16): route; Chinese postman problem; two odd nodes; four odd nodes and pairings; how often a node is passed; route with different ends; Exercise 2B; Königsberg note (C16).
3. Section 3 (C17-C23): travelling salesperson; nearest neighbour; stalling; best upper bound; shortcuts; tour; lower bound by deleting a node; best lower bound; Exercise 2C.
4. End: checklist (C23), Mixed practice 2 (C24-C28).

### Definitions, as printed
| Term | What the book says | Page |
|---|---|---|
| Network | a weighted graph: every edge carries a number (distance, cost, time) | C2 |
| Node, arc | the names for vertex and edge in a network | C2 |
| Directed arc | one-way; arcs may be directed or not | C2 |
| Weighted matrix | for a simple network (no loops or multiple arcs): each arc's weight, with a blank, dash or infinity for no arc; also called distance, cost or time matrix. In a directed network rows are "from", columns "to" | C2 |
| Weights | usually non-negative; need not be whole numbers unless the question says | C3 |
| Spanning tree | a tree joining all nodes | C3 |
| Minimum spanning tree (minimum connector) | a spanning tree of least total weight; total weight = sum of its arcs | C3 |
| Route | like a cycle or closed trail, but edges may repeat | C12 |
| Route inspection (Chinese postman) problem | a least weight route using every arc (history note: studied in 1960) | C12 |
| Travelling salesperson problem | a least weight cycle through all nodes of an undirected graph, that is a least weight **Hamiltonian cycle** | C17 |
| Tour | a closed route through every node that may pass through a node more than once | C19 |

### Algorithms and methods, as printed
- **Kruskal** (C3): list arcs in increasing order of weight; step 1, add a least weight arc that makes no cycle; step 2, stop when there is a spanning tree, otherwise repeat. Equal weights in any order; the whole list need not be written but must reach far enough to include every node (C3). Evidence of the method is the list with ticks and crossings-out, all on one diagram (C4).
- **Prim** (C5): start at any node (usually given); step 1, add a least weight arc from an included node to one not included; step 2, stop at a spanning tree, else repeat. Evidence is the arc list in order (C6).
- **Prim, table form** (C6): from the weight table of a connected graph: (1) cross out any one row and mark its column; (2) choose a least uncircled entry in the marked columns; (3) stop if there is none; (4) circle it, mark the column named by its row and cross out that row; (5) go to (2). Marked columns are nodes in the tree; circled entries are its arcs (C6). The worked layout uses arrows over marked columns and a side list of arcs (C7-C8).
- **Several minimum trees** can arise from the start node or the order of equal arcs (C6).
- **Route inspection** (C12-C14): a network on an Eulerian graph needs no repeats; otherwise double arcs as cheaply as possible to make it Eulerian. Two odd nodes: repeat the shortest path between them. Four: list all three pairings with their totals. Total = network total + cheapest pairing. A node is passed (degree after repeats) ÷ 2 times (C13).
- **Different start and end** (C13): leave two odd nodes, pair the other two as cheaply as possible; the route runs from one odd node to the other.
- **Nearest neighbour** (C17): from a chosen node, take the least weight arc to an unvisited node, repeat until all are visited, then close with the direct arc to the start if there is one. It can **stall** on an incomplete network (C18). Table layout: strike the columns of visited nodes and circle one entry in each row and column (C18).
- **Upper bound** (C17): any Hamiltonian cycle; the best is the smallest found (C19). Shortcuts or swaps can lower it; if the context allows revisits, a path through a visited node may be used (C19).
- **Lower bound** (C20): for a complete network, delete a node and its arcs, find a minimum spanning tree of the rest, add the two least weight arcs at the deleted node. The best is the largest found (C21). Equal bounds mean the upper bound's route is optimal; close bounds mean it is good (C20).

### Warnings and tips
- Show working for a minimum tree; draw the tree or list its arcs, **and** give the total (C3).
- Shortest paths between odd nodes are found by inspection; the direct arc may not be the shortest (C12).
- Show all the pairings, not only the cheapest (C13).
- Do not write out the route unless asked (C12).
- Nearest neighbour looks only from the latest node; Prim looks from every node already in (C18).

### Summary and end-of-chapter pages
Checklist of learning C23; Mixed practice 2 C24-C28 (questions 1-12; 8 marked AQA 2013, 9 marked AQA 2015). No answers to exercises in the file.

### Printed defects
| Page | Defect |
|---|---|
| C13 (WE2.8, WE2.9) | The network total is given as 93; the nine arcs add to **94**. The closed route is 115 (printed 114) and the open route 100 (printed 99). The pairings are right. |
| C15 (2B.6b) | Shortest B to F is stated as 20; B-D-G-F is **19**. The conclusion (totals over 30) still holds. |
| C18 (WE2.10) | All three working tables show 14 in row C, column A; the given matrix has 12. The answer is unaffected. |
| C20 | The reason given for the lower bound says the two tour arcs at a node total **no more than** the two cheapest arcs there. It must be **no less than**. |
| C20, C23 | The two arcs that rejoin the deleted node are called a "minimum connector" (key point 2.16 and the checklist), against the book's own definition of a minimum connector as a minimum spanning tree (C3). |
| C4 (WE2.2) | The list never shows the arc CF (5) being considered and rejected, although the crossings-out are described as the evidence (C4). |
| C12 | The "common error" box is overlapped by the next worked example's heading. |
| C15 (2B.8) | "Every route" where "every arc" is meant. |
| C22 (2C.6a) | Asks for the least Hamiltonian cycle of a network that has none; (J) possibly deliberate. |
| C22 (2C.7c) | Asks why the cost might exceed the upper bound; within the model the minimum cannot exceed the weight of a real circuit (J). |
| C21 (2C.3) | "How many different cycles" does not say through all four nodes (3, or 7 with triangles). |
| C24 (M2.1, M2.2) | "Distance network" where distance matrix or table is meant. |
| C27 (M2.12) | One cell on the diagonal of the fare table is empty. |
| C27 (M2.12) | Of the quoted upper bounds from other starts, £50.40 and £49.60 are not produced by nearest neighbour from any station, ties included (script). The lower bounds quoted do agree. |

## Hodder

### Starting point
- Opens with a puzzle: the shortest closed route through four nodes (H22).
- Assumes Chapter 1: vertices and edges, Eulerian and semi-Eulerian graphs (the gritting lorry, H27), an even number of odd nodes (H28), Hamiltonian cycle (H33). The running example is a Chapter 1 road graph with weights added (H22).

### Order of ideas
1. Language of networks and table of weights (H22-H23).
2. Minimum connector: remove heaviest arcs; Prim; Kruskal; Exercise 2.1 (H23-H27).
3. Route inspection: three categories by odd nodes; two odd; four or more odd under three end conditions; Activities 2.1-2.4; Exercise 2.2 (H27-H33).
4. Travelling salesperson: classical and practical; conversion; upper bound; lower bound; nearest neighbour; tour improvement; Exercise 2.3 (H33-H39).
5. Exercise 2.4, mixed (H39-H41); learning outcomes and key points (H42).

### Definitions, as printed
| Term | What the book says | Page |
|---|---|---|
| Node, arc | used in place of vertex and edge | H22 |
| Network, weight | a weighted graph, with a number on each arc (distance, time, cost) | H22 |
| Table of weights (distance matrix) | can represent a network such as Figure 2.1, which has no loops, multiple or directed arcs; convenient for a computer | H22 |
| Minimum connector | a spanning tree of minimum weight | H23, H42 |
| Route inspection (Chinese postman) | the shortest route covering every arc at least once, returning to the start if required | H27-H28, H42 |
| Eulerian / semi-Eulerian / neither | no / two / four or more odd nodes | H28 |
| Hamiltonian cycle, tour | visits every node exactly once and returns; "tour" is given as another name for it | H33 |
| Travelling salesperson problem | the shortest route visiting every node **at least once** and returning | H33, H42 |
| Classical / practical problem | classical: find a Hamiltonian cycle; practical: each node at least once | H33 |
| Upper bound | the length of any route found | H34 |
| Lower bound | a theoretical value the length cannot fall below; may not be attainable | H34 |
| Greedy | nearest neighbour takes the short-term best and does not look ahead | H36 |

### Algorithms and methods, as printed
- **Removing arcs** (H23): take arcs away from heaviest to lightest, keeping the network connected. No name given.
- **Prim** (H24): (i) start at any node; (ii) add the arc to the nearest node; (iii) add the arc from any collected node to the nearest new node, repeat; (iv) stop when all are collected. Either choice in a tie. **No table form is taught**, although Exercise 2.1 questions 3-4 give a table.
- **Kruskal** (H25): (i) shortest arc; (ii) next shortest that makes no cycle, repeat; either of equal arcs. Make the order of adding clear. No stopping rule is stated. Note: less suited to a computer than Prim because cycles must be checked (H26).
- Equal weights can give different trees with the same total (H26).
- **Route inspection** (H28-H29): no odd nodes: total of all arcs. Two odd: if ends may differ nothing is repeated, otherwise repeat the shortest path between them. More than two: three cases (return to start; free ends; a specified start or finish). To return: shortest distance for each pair of odd nodes, list every pairing, add the cheapest total to the network total.
- **Practical to classical** (H33): take the shortest distance (perhaps indirect) between every pair and build the complete network.
- **Upper bound** (H34): any route found; aim to reduce it.
- **Lower bound algorithm** (H34-H35, H37): isolate a node; take its two shortest arcs; add a minimum connector for the other nodes. Stated as only guaranteed to work on a complete network. Repeat with other nodes and keep the largest; if it equals the upper bound the solution is optimal (H37).
- **Nearest neighbour** (H35-H36): (i) start anywhere; (ii) add the shortest arc to a new node; (iii) repeat; (iv) return directly to the start; (v) repeat from other starts and keep the lowest. Stated as only guaranteed on a complete network. Result written as lower ≤ optimum ≤ upper (H36).
- **Tour improvement** (H36): for each run of four nodes, swap the middle two if the distance first-to-third plus second-to-fourth is less than first-to-second plus third-to-fourth.

### Warnings and notes
- The repeated arcs need not be travelled consecutively (H28).
- Nodes inside a repeated path stay even (H31).
- A lower bound need not be attainable (H34).
- Do not confuse Prim with nearest neighbour (H36).
- Nearest neighbour does not usually give the best solution (H36).

### Summary and end-of-chapter pages
Learning outcomes and seven key points H42; Exercise 2.4 (H39-H41) is the closing mixed exercise. Questions marked MEI or "MEI adapted" (another board): 2.1.6, 2.2.1, 2.4.6, 2.4.7. No answers to exercises in the file.

### Printed defects
| Page | Defect |
|---|---|
| H25 (Ex.2.3) | Kruskal is asked for "starting from Okehampton"; Kruskal has no start node. |
| H33 | The figure number 2.17 is used twice (the Exercise 2.2 road network and the three-node network). |
| H34 | The conversion sentence names Figures 2.18 to 2.19 and 2.19 to 2.20; it should be 2.17 to 2.19 and 2.18 to 2.20. |
| H36 | Says the nearest neighbour run from C (C L O B Y) cannot return to C. The arc Y-C (150) exists: the cycle closes with total 546. |
| H27 (2.1.7) | "16 possible pipes": there are 19 downhill pairs. 16 results only if the three that pass through the manhole are left out, which is not said (J). The requirement that the manhole connect to the sewer can be read as directly or not; direct only gives 310 m instead of 300 m. |

## Differences and conflicts between the two books

| Point | Cambridge | Hodder |
|---|---|---|
| "Tour" | closed route through every node, revisits allowed (C19) | another name for a Hamiltonian cycle (H33) |
| Travelling salesperson problem | least weight Hamiltonian cycle (C17); revisits only in a tip and the word "tour" (C19) | visit every node at least once (H33); classical and practical separated |
| Practical to classical conversion | not taught | taught (H33-H34) |
| Prim in table form | taught (C6-C8) | not taught |
| Removing heaviest arcs | not taught | taught first (H23) |
| Kruskal | list all arcs in order; ticks and crossings-out as evidence (C3-C4) | next shortest without a cycle; show the order (H25) |
| Route inspection with different ends | leave two odd nodes and pair the other two (C13) | three end cases, including one specified end (H29) |
| Closing nearest neighbour | by the direct arc if there is one; stalling described (C17-C18) | "return directly"; failure shown in examples (H36) |
| Improving an upper bound | shortcuts and switches (C19) | four-node swap algorithm (H36) |
| Best bounds | smallest upper (C19), largest lower (C21) | same (H35-H37) |
| Weight table name | weighted, distance, cost or time matrix (C2) | table of weights or distance matrix (H22) |
| Directed networks | introduced (C2); used in M2.10, M2.11 | not introduced with the table of weights (H22 only notes that Figure 2.1 has no directed arcs); used in 2.4.3, 2.4.6, 2.4.7 |
| Odd nodes | "odd-degree nodes" | "odd nodes", "odd vertices" |

### Both books: bounds on incomplete networks (matters for any question built on this)
- Both say the lower bound method is for complete networks (C20; H34), and both then use it on incomplete ones (C WE2.13, 2C.4, M2.5; H Ex.2.8, Ex.2.9, 2.3.1, 2.3.3). H also says nearest neighbour is only guaranteed on complete networks (H35) and then applies it to incomplete ones.
- On an incomplete network the deletion method is guaranteed to bound **Hamiltonian cycles** only, not routes that may revisit. In H 2.3.1 the best deletion bound is 33, but a closed route visiting all eight nodes has length **30** (A B C H C D E F G F E D A). On the Cambridge 8-node network the best Hamiltonian cycle is 36 and the best route with revisits is 34 (script). (J) To bound the practical problem, convert to the complete network of shortest distances first (H33).

## Representations met in the two books
| Representation | Encodes | Layout features that matter | Pages |
|---|---|---|---|
| Weighted network diagram | nodes, arcs, weights | crossing arcs without a node; curved arcs; weights beside their arc; not to scale | C2-C3; H22, H29 |
| Weight table / matrix | the same, one cell each way | dash for no arc; symmetric unless directed; "from" rows, "to" columns | C2, C27; H23, H41 |
| Sorted arc list | Kruskal order | ticks and strike-throughs | C3-C4; H25-H26 |
| Selection-order list | Prim order | arc with weight, ties noted | C6; H24 |
| Prim table | tree built on the matrix | rows struck, columns arrowed, entries circled | C7-C8 |
| Nearest neighbour table | visiting order | columns struck, circles | C18 |
| Pairing list | route inspection choices | each pairing with both path lengths and the total | C13; H30-H31 |
| Multigraph with repeats | repeated paths | drawn as a second, curved arc; odd nodes circled | H29, H31 |
| Degree table / distance list only | route inspection without a diagram | — | C15 |
| Scaled plan of points | network built from geometry, with a slope direction | spacings dimensioned | H27 |

## Outside, or at the edge of, AQA DB1-DB5 (J, for synthesis to check against the specification)
Tour improvement algorithm (H36); vehicle routing with an artificial depot (H 2.4.4); directed travelling salesperson tables (H 2.4.3, 2.4.6, 2.4.7); route inspection with one-way arcs (C M2.11); unknown-weight directed connector (C M2.10).

## Coverage
Cambridge: all 28 pages viewed as images, with zooms on figures. Hodder: all 21 pages viewed as images, with zooms on figures. Every worked example, activity and exercise question has a row in `cases.md`. The check questions are solved here; neither book's answers were available to compare against.
