# DB Networks: roadmap

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

A combined textbook view of the topic, in the order students meet the ideas. Page letters: **C** = Cambridge chapter (PDF page of the supplied file), **H** = Hodder chapter (printed page), **O** = Oxford sections (printed page). Exam entries are **C-n** (current pack), **L1-n** and **L2-n** (two legacy packs). Note that "C p3" is a Cambridge page and "C-3" is a current exam entry. (J) marks a judgement made in this folder. Counts and families are in [catalogues.md](catalogues.md); how questions are built and marked is in [chains.md](chains.md).

## 1. What the topic is

| Clause | In our words (spec p28; AS pp21-22) | AS | A level |
|---|---|---|---|
| DB1 | Use the language of networks, including node, arc and weight | yes | yes |
| DB2 | Solve network optimisation problems with spanning trees | yes | yes |
| DB3 | Solve route inspection problems | yes | yes |
| DB4 | Find and interpret upper and lower bounds for the travelling salesperson problem | yes | yes |
| DB5 | Evaluate, modify and refine models that use networks | yes | yes |

- The five statements are worded the same on the two specification documents, so no part of DB is A level only.
- No algorithm is named. DB2 says "optimisation", so a maximum spanning tree is inside it (C-7 and C-12 ask for one).
- A shortest path algorithm (such as Dijkstra) is not listed. Legacy entries L2-56 and L2-57 ask for one, naming no algorithm; no current entry does (J: outside current DB wording).
- No limit on network size or number of odd nodes is written. A legacy examiner report (L1-37) says the specification of that time allowed no more than four odd nodes; Oxford (O p376) says students will not be expected to handle more than four unless extra information cuts the work.
- Oxford tags one maximum spanning tree exercise "Full A Level" (O p373). The specification wording does not support an AS/A level split there (J).
- No page in any exam pack prints a series, year or level.

## 2. The ideas in order

### 2.1 The language of networks (DB1)

- A **network** is a weighted graph: each **arc** carries a number (distance, time, cost, capacity of a pipe to be widened, and so on), and arcs join **nodes** (C p2, H p22, O p360). Books also say **vertex** and **edge** for node and arc (C p2; O p360-361). Current papers mostly say node and arc; the legacy packs mostly say vertex and edge (word counts in [catalogues.md](catalogues.md), section 3).
- The same network can be given as a diagram or as a table: **weighted matrix**, **distance matrix** or **table of weights** (C p2, H p22, O p362). A dash or blank means no direct arc. In a directed table, rows are "from" and columns "to" (C p2).
- A diagram is not to scale, arcs may cross where there is no node, and two nodes may be joined by two arcs (C-8), and an arc may join a node to itself (a loop, C-11).
- A table may be only part filled: C-21 gives one triangle of a From/To table in which only one missing link (C-H) shows a dash and the other five missing pairs have no cell at all (six of the 15 pairs are missing), and C-22 marks a missing link with asterisks and asks why.
- The **direct arc need not be the shortest way** between its ends (C p12; reports on L1-59, L2-35).

### 2.2 Spanning trees (DB2)

- A **spanning tree** is a tree that includes every node; with n nodes it has n − 1 arcs (O p360; C-14(a), L1-27, L1-32, L1-39, L2-34). A **minimum spanning tree** (minimum connector) has the least total weight (C p3, H p23, O p360).
- Equal weights can give several minimum trees, all with the same total (C p6, H p26; L1-7, L1-53, L1-35).

| Method | Steps | Where | Watch for |
|---|---|---|---|
| Kruskal | Take arcs from least weight upwards; accept each arc that makes no cycle; stop when the tree spans every node (n − 1 arcs) | C p3, H p25, O p361 | The accepted arcs need not join up until the end (L2-23 report). O p361 (D15) and the L2-31 report word the stopping test loosely: stopping once every node is touched is wrong. |
| Prim on a diagram | Start at any node (usually named); repeatedly add the cheapest arc from a connected node to an unconnected one | C p5, H p24, O p366 | It looks from every node already connected, unlike nearest neighbour (C p18, H p36). |
| Prim on a table | Cross out the start node's row and mark its column; circle the smallest remaining entry in the marked columns; its row is the next node; repeat | C p6 (columns arrowed), O p368 (columns numbered); not in H | No cycle check is needed (O p366); the L2-28 scheme's reason for preferring Prim on a table is only that loops are easier to detect. Show the order of arcs (L2-2 report). |
| Delete heaviest arcs | Remove arcs from heaviest downwards while the network stays connected | H p23 only | |

- **Maximum spanning tree:** the same greedy methods taking the heaviest arc first (J; O p373 uses a modified Prim).
- **When the network changes** (J, checked by script on random small networks):
  - an arc not in the tree is removed: the minimum is unchanged (C-3, C-16);
  - an arc in the tree is removed: if the network stays connected, the total cannot fall, and stays the same only if another arc ties (L2-47); for a maximum tree it cannot rise (C-12(c): 29 falls to 28.5);
  - a new cheap or free arc becomes available (and need not be used): add it and drop the heaviest arc on the cycle it closes, if that arc is heavier than the new one; otherwise nothing changes (C-14(c): a free arc A-D or A-F replaces AB, and 19 becomes 15);
  - an arc outside the tree must be used: add it and drop the heaviest other arc on the cycle it closes (L1-48);
  - a node is removed: keep the surviving tree arcs and add one fewer arcs than the node's degree in the tree (L1-13, L1-15), if the rest is still connected;
  - a node may receive but not pass on, so it must be a leaf: take the minimum tree of the other nodes and add that node's cheapest arc (L2-37(c)), if the others stay connected without it.
- **Other uses of the tree** (legacy): the greatest total that can be left out while everything stays linked is the network total minus the minimum tree, and with a required arc, force it into the tree first (L2-48(b), (c)); find the longest path in the tree to check a time limit (L2-40(c)); alter the tree so that every node is within a set distance of one node (L2-53(c)); add two arcs to make a round tour and give its length (L2-44(c)).
- **A spanning tree is not every "connect" or "travel" answer.** A tree joins places; it is not a route through them (L1-15 and L1-58 reports). Nor is the path between two nodes inside a minimum tree necessarily the shortest path: in L2-12 the tree path from A to I is 20 and the shortest is 19, although the report suggests using the tree. A star from one source is a different, dearer design (C p8).

### 2.3 Route inspection (DB3)

The problem: the shortest route that covers every arc at least once, returning to the start if required (C p12, H p27, O p374). Also called the **Chinese postman** problem (legacy papers use that name).

- A node is **odd** or **even** by the number of arcs at it. There is always an even number of odd nodes (H p28).
- No odd nodes: the network is **Eulerian** (traversable); the route length is the total weight. Two odd nodes: **semi-Eulerian**; an open route from one odd node to the other covers each arc once (C p13, H p28).
- Otherwise some paths are repeated. For a closed route (C p13, H p29, O p375): list the odd nodes; find the **shortest** distance between each pair; list every pairing; add the cheapest pairing total to the network total.
- Four odd nodes have 3 pairings, six have 15, eight have 105; in general (n − 1)(n − 3)…3 × 1 (O p376; L1-59, L2-13, L2-26).
- A repeated path need not be travelled twice in a row (H p28); nodes inside it stay even (H p31).

**Start and finish (J: one rule that covers every case, checked by script against brute force).** For a route from s to t, list the nodes whose parity is wrong: the odd nodes, then add s and t to the list if absent and strike them if present (nothing changes when s = t). Add the cheapest pairing of that list to the total.

| Case | What it comes to | Exam entries of this kind |
|---|---|---|
| Closed route | pair all the odd nodes | C-6, C-8(a), C-10, C-11(a), C-19(a), C-20, C-22 and the other RI-1 entries |
| Fixed ends s and t | the rule above | L1-11(b), L1-17(b), L1-34(b), L1-44(b) |
| Ends free, two odd nodes | repeat nothing | L2-32(b) |
| Ends free, four odd nodes | repeat only the cheapest path between two odd nodes; start and finish at the other two | C-8(b), C-11(b), L1-11(c), L1-17(c), L1-34(c), L1-44(c) |
| Ends free, six or more odd nodes | pair all but two, choosing the cheapest such set | no exam entry (C 2B.7, O 12.5B 6b) |
| Start fixed, finish chosen | try every allowed finish. An even node can be best if the start is even | L2-42(b)(ii); C 2B.8, H 2.2.3, O 12.5B 4c |

- **More than four odd nodes is examined** (legacy) when a restriction or the structure of the network removes the need to list all 15 or 105 pairings: L2-41(a), six odd nodes (why at least three arcs are repeated, then the shortest closed route given that one of two named arcs is repeated), and L2-38(b), eight (why at least four roads are repeated, then why a given total can be reached). On a closed route with 2k odd nodes at least k arcs must be repeated, since one repeated arc changes the parity of only two nodes (J). This is not true of an open route: with distinct ends left free at least k − 1 arcs are repeated (2k ≥ 2), and with prescribed ends at least half the number of nodes of wrong parity (table above). Each counts extra traversals, not their weight (J). The books set six or more odd nodes too: C 2B.6-2B.8, H 2.2.7 and O 12.5B questions 5 and 6 have six, and C 2B.9 counts the pairings for eight or more.
- **Number of visits to a node:** half its degree after the repeats are added, for a closed route (C p13, O p377). At the two ends of an open route the degree is odd, and the sources differ on counting: one way counts the start or finish as a visit (round the half up); C WE2.9 asks how often the route passes through and does not count the end (round down; answer on C p14). C M2.6 does count them: its "every node visited twice" includes the two ends, so Cambridge is not consistent. On a closed route, whether the start and finish are one visit or two also depends on the wording (L1-59 counts both). A question has to say which it means (J).
- **Writing the route:** asked in 14 legacy entries and no current entry; many routes are valid (L1-45). C p12 advises not writing it unless asked.
- **Changes** seen in questions: a road now needed once each way (L2-32), a new link (L2-29), removed and added roads (L2-52), an unknown length (L1-55, L2-7, L2-17, and L2-29(b)(ii), the greatest whole-number length of a new link).

### 2.4 The travelling salesperson problem (DB4)

**The books do not agree on the words.** Read the question, not the label.

| Source | "Travelling salesperson problem" means | "Tour" means |
|---|---|---|
| Cambridge | a least weight **Hamiltonian cycle** (each node exactly once) (C p17) | a closed route through every node that **may revisit** (C p19) |
| Hodder | the shortest closed route visiting every node **at least once** (H p33); "classical" = exactly once, "practical" = at least once | another name for a Hamiltonian cycle (H p33) |
| Oxford | visit every node and return in least distance (O p380); classical = Hamiltonian cycle, practical = revisits allowed | a Hamiltonian cycle (O p380) |
| Current papers | a tour that visits each place at least once (C-1), or a round of visits or deliveries (C-9, C-13, C-17, C-19, C-23), from a table or a network; their schemes call the answer a Hamiltonian cycle | the whole round, revisits allowed where the question says "at least once" (C-1) |
| Legacy papers | visit every place and return; many say each other place once (L1-3, L1-12, L1-16, L1-38(a), L1-56), some at least once (L1-43(b)) | L2-54(b) prints its own: start at a location, visit each other location once and only once, and return |

**Classical and practical.** To solve a practical problem, first make the complete network of **shortest distances**, solve the classical problem on it, then turn the answer back into a real route (H p33, O p380; L1-9, L1-18, L1-31, L1-60; L1-43(b) does the first two steps and does not ask for the real route). Cambridge does not teach the conversion. This is book and legacy practice: the current entries C-13 and C-19(b)(ii) run nearest neighbour straight on the drawn network (in both, every step of the route is a direct arc).

**Upper bounds** (the length of some route that does the job; the best is the smallest):

- any route found that visits everything and returns (H p34, O p384; C p17 says any Hamiltonian cycle);
- **nearest neighbour:** from a chosen start, go to the nearest unvisited node each time, then return (C p17, H p35, O p382). Repeat from other starts and keep the smallest. On an incomplete network it can get stuck (C p18; L2-22(b)(ii)). With a tie, choose either; the other choice can give a different tour from the same start, so an answer need not be unique (O p382, O 12.6 Ex2);
- twice the minimum spanning tree, then shortcuts (O p384). On an incomplete network, or a table that breaks the triangle inequality, this bounds the route with revisits, not necessarily a Hamiltonian cycle (J: with three arcs of 1 from one node and every other arc 100, twice the tree is 6 and the shortest cycle is 202);
- **improvement** by shortcuts or swaps (C p19, H p36, O p384).

**Lower bound by deleting a node** (C p20, H p34, O p386): delete one node and its arcs; find a minimum spanning tree of the rest; add the **two** least weight arcs at the deleted node. The best is the **largest** over the nodes tried. The two arcs are different arcs, not the shortest twice (reports L1-47, L1-49). A question may print the length of the tree: C-19(b)(i) gives the minimum connector of the eight signs, so only the two arcs at the deleted node are added.

**When the bound is valid (J, checked by script).**

- On the complete network of shortest distances it bounds every closed route that visits every node.
- On an incomplete network it is guaranteed to bound Hamiltonian cycles only; a route with revisits can be shorter (H 2.3.1: best deletion bound 33, yet a closed walk of 30 exists).
- The complete network of shortest distances is what **guarantees** the bound for routes with revisits; a particular network without them may still satisfy it. With four nodes, one arc of 3 and five arcs of 1, the arc of 3 has a shorter detour, yet every deletion gives 4 and no closed route through all four nodes is shorter than 4 (J, checked by script).
- Both Cambridge (C p20) and Hodder (H p34) say the method is for complete networks, then use it on incomplete ones.
- C-19 is a current case: an incomplete drawn network and a walker who is not told to avoid revisits. Its conclusion holds, because deleting A on the network of shortest distances still gives 615 and the least closed walk is 615 (this folder's script). A built question of this kind needs the same check.

**Conclusions.**

- Write best lower ≤ optimal length ≤ best upper, with ≤ at both ends, since either bound may be attained (reports L1-47, L1-52, L1-57, L2-8). A question may supply a further lower bound; take the larger (L1-47(c)).
- **The exception:** if the arcs of a deletion bound are not a tour, and no equally cheap choice of arcs for that deleted node is one, the optimum is strictly greater than that bound (J). Legacy papers ask for a sketch of those arcs and a comment: not a tour, so the optimum is greater (L1-3(e); L1-12(d), which requires the strict inequality with the reason), or a tour, so optimal (L1-16(d), L1-33(c), L1-49(c)). L2-10(b)(ii) asks directly why a tour of the bound's length is impossible. The current C-23(c) scheme also notes that its lower-bound arcs are not a Hamiltonian cycle, but concludes only that a tour under 53 cannot be taken to exist, keeping the interval 50 to 53.
- **Other proofs that an answer is shortest** (legacy): using one long arc makes any tour too long, and without it the nodes of degree 2 force every arc (L2-39(b)); every cycle must use an arc of at least a certain length at one node, or across a bottleneck, which raises the bound (L2-46(c)); a "home legs plus tree" bound cannot be attained because the only minimum tree is not a path, so the answer is the next value up (L2-41(c)).
- If the two bounds are equal the route found is optimal among the routes the lower bound covers (C p20, H p37; C-19, L1-16, L1-38, L1-49, L1-54, L1-56; L1-56(c) asks for the conclusion). If the arcs of a lower bound themselves form a tour, it is optimal (O p387; L1-33(c), L2-51(c)).
- A claim below the best lower bound is impossible (C-1, L1-5, L1-54); a claim between the bounds is **not** thereby true. In C-17 and C-23 the bounds cannot settle the claim, although an exhaustive search does (this folder's check).
- A nearest neighbour answer is an upper bound because it is a real tour; it **might**, not must, be improvable (reports L1-28, L1-57). Two schemes differ: L1-33(a)(iii) accepts "can" because a shorter tour has already been found, and the L2-5(a)(ii) scheme prints "can be improved" as the wording that earns the mark.

**Counting tours.** A complete network on n nodes has (n − 1)!/2 different Hamiltonian cycles (O p381; L2-16). With one-way distances the two directions differ, giving (n − 1)! (L1-38, L2-1).

**Edge of the topic.** One-way (directed) travelling salesperson tables (L1-20, L1-28, L1-36, L1-38(b), L1-41, L2-1, L2-4, L2-36; H 2.4.3, 2.4.6, 2.4.7), the four-node tour improvement algorithm (H p36) and two-vehicle routing (H 2.4.4) are in the sources but not named in the specification. No current entry uses them.

### 2.5 Modelling (DB5)

DB5 rarely stands alone; it rides on the other clauses (J).

- Change the network or the rules and say what happens: a road closed, a link forced in, ends freed, one person unable to pass a message on (list in [catalogues.md](catalogues.md), section 6).
- Say why the real answer may differ: traffic, terrain, stopping time, unequal speeds, data that are estimates (C-7, C-12, C-16, C-20, C-23).
- State a limitation of the network built: one failed connection cuts off everything fed through it (C-5).
- State an assumption (C-19).
- Turn a length into a time, cost or amount of fuel (C-6, C-7, C-8, C-13, C-16, C-19, C-20, C-21, C-22), and then perhaps judge a limit (C-6) or show that two times are close (C-19). C-10 instead checks a mean spacing against a regulation.

## 3. Choosing a method (J)

| The question wants to | Model | Then |
|---|---|---|
| link all places as cheaply as possible (cables, pipes, roads to keep open) | minimum spanning tree | Kruskal or Prim on a diagram or list (the report on C-5, a drawn network, says Prim from the supply node did best); Prim on a table |
| keep the most valuable links that still connect everything | maximum spanning tree | greedy, heaviest first |
| go along every road, street or path | route inspection | odd nodes, shortest distances, pairings |
| visit every place and come back | travelling salesperson | upper bound, lower bound, interpret |
| visit every place without coming back, or reach everyone from one source | not one of the three standard models | a connector with a constraint (L2-37, L2-41), or enumeration |
| get from one place to another as quickly as possible | shortest path | by inspection inside DB; an algorithm only in legacy L2-56, L2-57 |

The quickest tell is **roads or places**: every arc means route inspection, every node with a return means travelling salesperson, every node with no journey means spanning tree.

## 4. How it is examined

Counts over every entry read (scripted; families are (J), see [catalogues.md](catalogues.md)).

| | Current | Legacy 1 | Legacy 2 |
|---|---:|---:|---:|
| Entries in the pack | 23 (133 marks) | 60 (608 marks) | 58 (564 marks) |
| of which DB | 21 (131 marks) | 60 | 56 (the other two are graph theory) |

Of the 21 current DB entries: 8 are spanning trees (C-2, 3, 5, 7, 12, 14, 16, 21), 6 route inspection (C-6, 8, 10, 11, 20, 22), 6 travelling salesperson (C-1, 4, 9, 13, 17, 23) and 1 joins route inspection to travelling salesperson (C-19).

What the current entries do that the legacy ones do less or not at all (J, from the same entries):

- Current papers often set the problem in context (C-4 has none) and do not name Prim or Kruskal anywhere (text search of the question file; all pages also viewed). Legacy papers often name the algorithm and ask for the order of arcs.
- Current papers ask for a full justification, a conversion (time, cost, fuel) and a comment on the model. 9 of 23 current entries ask why reality may differ, or for a limitation, assumption or reason; no legacy entry is tagged that way.
- All seven current route inspection entries (C-6, 8, 10, 11, 19, 20, 22) have exactly four odd nodes; legacy entries go to six and eight (section 2.3).
- Legacy papers ask more for the written route, the number of visits, the number of pairings or tours, one-way tables, a sketch of the lower-bound arcs, and other proofs of optimality.
- Both kinds ask about changed or forced situations. Maximum spanning trees appear only in the current pack (C-7, C-12).

## 5. How students go wrong

From examiner reports (entry IDs) and book warnings. The fuller list is in [catalogues.md](catalogues.md), section 8.

- **Spanning trees:** no order of arcs, so no evidence of the algorithm (L1-15, L1-35, L1-48, L1-53, L2-23); the wrong algorithm (L2-10, L2-15, L2-34, L2-50); minimising when the maximum is wanted (C-7); naming a node when an arc is asked (L1-2, L1-21); after a change, only rescaling the old tree (L2-50, L2-55); not reusing earlier working (L1-13, L1-46); a wrong value for the largest possible minimum tree (L1-25).
- **Route inspection:** using the direct road, not the shortest path (L1-40, L1-44, L1-59, L2-29, L2-32, L2-35); not showing all pairings (C-8, L1-51, L2-52, L2-57); wrong visit counts (L1-1, L1-6, L1-22; L1-6 and L1-40 tie this to ignoring the repeats); shortest distances between odd nodes worked out wrongly (L1-8, L1-14, L1-17, L1-22, L1-34, C-6, C-10, C-19); the wrong path chosen for the repeat (L2-7, L2-12, L2-17); not coping with freed or fixed ends (L1-11, L1-17, L1-34, L1-44); counting pairings or tours (L1-38, L1-59(b)); no route written (L2-13).
- **Travelling salesperson:** not returning to the start (C-1, L1-23, L1-28, L1-41, L2-4); wrong arcs for the lower bound (C-19, L1-47, L1-49, L2-18); giving the tree length as the bound (L1-9); strict inequalities (L1-47, L2-8); saying a tour "can" be improved (L1-57; but see section 2.4); not reading From and To (L1-36, L2-4); equations where inequalities were needed (L1-26); substituting values as if that proved a result for every x (L2-7).
- **Context:** missing units or "pm" (C-3, C-8); a comment that does not refer to the model (C-7); a comparison with no clear conclusion (C-10); using the walk length where the street total was needed (C-10); costing what is kept, not what is removed (C-7); not saying that equal bounds fix the length (C-19).

## 6. Points left open

- Which paper level each entry came from: not printed.
- Whether current DB expects any shortest path algorithm, directed tables or tour improvement: the specification wording does not name them, and no current entry asks (J).
- Six or more odd nodes: the current wording sets no limit; the current entries stay at four (legacy L2-41 and L2-38 have six and eight, section 2.3).
- The books' different meanings of "tour" and of the travelling salesperson problem (section 2.4): this folder records both and picks neither. Any material built from it should say which meaning it uses (J).
- Printed defects that affect answers: [catalogues.md](catalogues.md), section 9. In particular, do not use Oxford's upper bound example (O pp384-385): its figures contradict each other.

## 7. Neighbouring topics

- **DA Graphs:** vertex, edge, degree, Eulerian, semi-Eulerian, Hamiltonian, complete graphs. DB assumes all of these (C p1, H p27-33). Planarity and isomorphism (DA4, DA7) are A level only and DB does not need them. L2-19 and L2-43 are graph theory only.
- **DC Network flows:** directed networks with capacities. The current pack contains two such one-mark questions (C-15, C-18); they are not DB.
- **Algorithms elsewhere:** shortest path sits outside the DB wording (above).
