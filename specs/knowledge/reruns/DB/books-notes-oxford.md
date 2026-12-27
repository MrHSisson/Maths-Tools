# DB book notes: Oxford sections (O12)

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

Companion to cases-oxford.md. Page numbers are the printed ones (PDF page = printed page minus 359).
Definitions and algorithms are reworded here, keeping the book's terms; check the page before quoting.
(J) marks a judgement.

## What was supplied and read

- 32 pages, printed 360 to 391, all viewed as page images; figures and tables zoomed where a value mattered.
  The file has no text layer.
- Sections present: 12.3 Kruskal (360-365), 12.4 Prim (366-373), 12.5 route inspection (374-379),
  12.6 travelling salesman (380-391).
- Not in the file: sections 12.1 and 12.2, any chapter summary, review, end-of-chapter or assessment pages,
  and any answers. Exercise headings show an "answer sheet available" icon; no such sheet was supplied.
- Scope tag: one item only is banded "Full A Level": 12.4B question 5 (p373, maximum spanning tree by a
  modified Prim). Nothing else on these pages carries an AS or A level tag.

## Starting point

The first supplied page (360) starts from sub-graphs, cycles and trees and defines a spanning tree. It
assumes, without defining them here: graph, sub-graph, cycle, tree, complete graph K_n, weighted graph.
Later pages also assume Eulerian, semi-Eulerian, traversable, degree and distance matrix (the last first
appears at 12.3A question 4, p362). These presumably come from the unsupplied sections (J).

No shortest-path algorithm appears on these pages: every shortest route or shortest-distance table is
found by inspection. (J)

## Order of ideas

| Pages | Order |
|---|---|
| 360-361 | Spanning tree (connector); n−1 edges; minimum spanning tree; why an algorithm is needed; Kruskal; greedy |
| 361-365 | Kruskal on a drawn network; strategy; context problem with cost; exercises on networks, then matrices, then context (forced arc, translation chain, map of crossings) |
| 366-367 | Why Kruskal suits matrices badly; Prim on a drawn network |
| 368-369 | Prim on a distance matrix |
| 370-373 | Exercises; strategy; the park problem again by Prim; context (rail closure, tree as a bus network, signposting, junction network, lorry limits) |
| 374 | Route inspection (Chinese postman) statement; all nodes even; repeating arcs as adding arcs; two odd nodes |
| 375-376 | Algorithm for more odd nodes; four odd nodes example; number of pairings |
| 376-377 | Exercises; strategy; passes through a node |
| 377-379 | Open routes (semi-Eulerian); exercises in context |
| 380-381 | Travelling salesman; Hamiltonian cycle; classical against practical; conversion to a complete network |
| 381-383 | Number of tours; heuristic; nearest neighbour; on complete and then practical networks |
| 384-385 | Upper bound: any tour, twice the MST, short cuts |
| 385-387 | Lower bound by deleting a node; when a bound is optimal |
| 387-391 | Exercises; strategy; combined bounds; context (scheduling, nest boxes, knight's tour) |

## Definitions as given

| Term | Sense in the book | Page |
|---|---|---|
| Spanning tree, connector | Sub-graph that is a tree and contains every vertex | 360 |
| Spanning tree size | n vertices need n−1 edges | 360 |
| Network | Weighted graph | 360 |
| Minimum spanning tree (MST), minimum connector | Spanning tree of least total weight | 360 |
| Number of spanning trees of K_n | n to the power n−2 | 361 |
| Greedy algorithm | Takes the most advantageous choice at each stage without looking ahead | 361, 366 |
| Route inspection (Chinese postman) problem | Shortest route covering every arc at least once and returning to the start | 374 |
| Traversable | A network with all nodes even is traversable; route length is the total weight | 374 |
| Number of pairings of n odd nodes | (n−1)(n−3)...3×1: 1, 3, 15, 105 for 2, 4, 6, 8 | 376 |
| Passes through a node | Half the node's degree | 377 |
| Travelling salesman problem (TSP) | Visit every node and return in the least distance | 380 |
| Hamiltonian cycle (tour) | Closed path visiting every node | 380 |
| Classical TSP | Each node exactly once; minimum weight Hamiltonian cycle | 380 |
| Practical TSP | Revisits may be needed (no Hamiltonian cycle, or triangle inequality fails) | 380 |
| Number of tours | (n−1)!/2 in a complete network on n nodes | 381 |
| Heuristic algorithm | Finds a good solution, not necessarily the best | 382 |
| Bounds | lower bound ≤ T ≤ upper bound, T the optimal length; want the largest lower and smallest upper | 384 |
| Upper bounds | Length of any known tour; 2 × MST length, improved by short cuts | 384 |

Both "vertex/edge" (p360) and "node/arc" (p361 on) are used.

## Algorithms as printed

**Kruskal (p361).** 1 take the arc of least weight. 2 take the least remaining arc that makes no cycle with
those chosen. 3 if any nodes remain unconnected, repeat step 2. Equal choices: pick at random.

**Prim, drawn network (p366).** 1 any node starts the connected set. 2 take the least arc from a connected
node to an unconnected one; add arc and node. 3 repeat while unconnected nodes remain. Ties at random.

**Prim, distance matrix (p368).** 1 select the first node. 2 cross out its row and number its column.
3 find the least uncrossed entry in the numbered columns, circle it; its row is the next node. 4 repeat 2
and 3 until all nodes are chosen. Ties at random.

**Route inspection (p375).** 1 find the odd nodes. 2 list all pairings. 3 for each pairing find the shortest
routes between partners and their total. 4 take the smallest total. 5 repeat those arcs. Route length =
original total + repeated weights.

**Practical TSP (p380).** Build the complete network of shortest distances; solve the classical problem on
it; interpret the answer back on the real network.

**Nearest neighbour (p382).** 1 choose a start V. 2 go by the least arc to an unvisited node. 3 repeat
while unvisited nodes remain. 4 return to V. Ties at random, and the other choices may be rerun. It may be
run from every node; the computing start need not be where the traveller starts.

**Lower bound by deleting a node (p386).** 1 choose V. 2 take its two least arcs p and q. 3 delete V and its
arcs; find the MST weight m of what is left. 4 bound = p + q + m. 5 repeat with other nodes where possible;
the largest is the best.

**Optimality tests (p387).** A lower bound whose arcs form a tour is the optimum. If no lower bound forms a
tour, the optimum exceeds the best lower bound (see D18).

## Strategy boxes

| Page | For | Advice |
|---|---|---|
| 363 | Kruskal | Draw a clear graph if needed; show the order of arcs; answer in context |
| 371 | Prim | On a graph list the order of arcs; on a table number the columns to show order; answer in context |
| 377 | Route inspection | Odd nodes; shortest routes between all pairs of them; which arcs to add; answer in context |
| 389 | TSP | Make the complete network of shortest distances; nearest neighbour (any tour is an upper bound); short cuts on the MST (smallest upper bound); delete a node and use the MST (largest lower bound); answer in context |

## Warnings and limits the book states

- Trees: inspection works for small networks only (p361).
- Kruskal is awkward from a matrix because cycles are hard to check, and so ill suited to a computer (p366).
- Prim cannot form a cycle because it only takes arcs to unconnected nodes (p366).
- Pairings grow very fast; students are not expected to handle more than four odd nodes unless extra
  information cuts the work (p376). Two exercises here have six, using symmetry (12.5B questions 5 and 6).
- Open routes need the network made semi-Eulerian (p377).
- A practical network may have no Hamiltonian cycle and may break the triangle inequality, especially with
  travel times (p380).
- Checking every cycle is presented as the only sure method, and impractical (p381).
- Nearest neighbour gives an upper bound that need not be good (p384); twice the MST is usually poor (p384).

## Representations used

Drawn weighted networks (some with crossing or curved double arcs); distance matrices with dashes or blanks;
matrix working with struck rows, numbered columns and circled entries; ordered lists "1st, 2nd ..." with
weights; pairing table with columns Pairing, Shortest route, Length, Total; added arcs drawn as curves;
nearest neighbour table with Start node, Tour(s), Total weight; tree-walk sketches with dashed arrows for
short cuts; complete networks drawn as polygons with all diagonals; a picture map of islands; road and
estate plans; a logo; a chess board.

## Printed defects and cautions

| No. | Page | What is wrong | Effect |
|---|---|---|---|
| D1 | 360 | Sub-graphs with no cycle are called trees; without being connected they need not be | Definition slip |
| D2 | 360-361 | Terms switch from vertex and edge to node and arc with no statement that they match (J) | Vocabulary |
| D3 | 362, 370 | The 9-node network (12.3A 1c, 12.4A 1b) has two minimum spanning trees (AH or BH, total 307) but the question speaks of one | Answer not unique |
| D4 | 365 | Islands problem: the two shores are labelled separately, but the setting is an inlet and the text speaks of the mainland, so they are one node (£354). The direct shore-to-shore crossing (130) is then a loop that is never bought, which is the main modelling point. (Two shore nodes would give £432.) | Labelling invites a second reading; 354 intended (J) |
| D5 | 368 | The question's matrix already shows 1 above column A, and no start node is stated in words | Minor |
| D6 | 371 | Prim example list jumps from 1st to 3rd: the second arc, AF 240, is missing. The total 1490 m includes it | Wrong working as printed |
| D7 | 372 | The 6-town matrix sits under part a of 12.4B question 2 but is the data for b and c | Layout |
| D8 | 372 | Part c speaks of "the spanning tree" after b shows two; the best town for the station differs (E or C) | Answer depends on the tree |
| D9 | 377 | "Passes half n times through a node of degree n" holds for a closed route with n counted after repeats; it does not cover the two ends of an open route (J) | Condition missing |
| D10 | 376 | 12.5A question 2a has "which" twice | Typo |
| D11 | 378 | 12.5B question 1a has "will" twice; the plan is not to scale (a 500 m side is drawn shorter than a 140 m side) | Typo; diagram |
| D12 | 379 | 12.5B question 2b asks how long the journey will take, but only distances are given | Wording |
| D13 | 379 | 12.5B question 4b asks why the searcher might still walk path BG. Computed, leaving BG out shortens the closed walk from 4050 m to 3550 m, so no distance reason was found (J) | Premise unclear |
| D14 | 384-385 | Upper bound example: the network and the first short-cut sketch give BC = 1; the working text and last sketch give 10, while the subtractions use 1. With BC = 10 the trees (17) are right but the results should be 31 then 28 for the first tree and 27 for the second (best 27, not 18). With BC = 1 the tours 19 and 18 are right but the MST weighs 11, not 17, so the starting bound is 22, not 34. Neither value makes the example consistent | Serious: do not use this example as printed |
| D15 | 361 | Kruskal step 3 tests for "unconnected nodes"; every node can already touch a chosen arc while the chosen arcs are still in separate pieces. Stop at n−1 arcs, or when all nodes are joined to one another (J) | Stopping rule loose |
| D16 | 380 | "as efficiently a possible" for "as possible" | Typo |
| D17 | 381 | Checking all tours is called exponential order; the count given is factorial (J) | Terminology |
| D18 | 387 | "No lower bound forms a tour, so the optimum is greater" is safe only if every choice among equal arcs and equal trees is checked (J) | Condition missing |
| D19 | 381 | The key point says "a network with n nodes" has ½(n−1)! possible tours, without "complete"; only the sentence before it mentions the complete network | Condition missing |

Smaller notes, not defects: p375 has an unrecorded equal route for D to E (18); p389-390 Example 6 ends
with 16 < T ≤ 18 although every cycle of that network costs 18; p391 question 4b is true but the
alphabetical order is already optimal, so nothing can be saved.

## Differences to watch against the other books

Only this book was read for this file, so no comparison is made here. Points worth comparing: the matrix
convention for Prim (cross out rows, number columns); ties "at random"; the Kruskal stopping rule; whether
students are limited to four odd nodes; lower bound as p + q + m; the form of the optimal-length inequality,
including the strict "<" used at p390.
