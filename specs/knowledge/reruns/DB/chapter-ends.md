# DB Networks: chapter openings, mixed practice and summaries

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

Read from the page images on 27 Dec 2026, in our own words. Textbook sources add styles and shape the At a Glance; they have no AQA mark scheme and do not outrank exam questions. No marks are given to textbook questions. (J) marks a judgement.

Pages: **C** = Cambridge chapter 2, "Networks" (PDF page of C2.pdf, p1-28). **H** = Hodder chapter 2, "Networks" (printed p22-42; H2a.pdf and H2b.pdf). **O** = Oxford sections 12.3-12.6 (printed p360-391; O12.pdf). Every page of the four files was viewed. Oxford sections 12.1 and 12.2, the Oxford chapter opening and any Oxford review pages were not supplied. None of the files supplies answers.

Families: **DB1** language of networks, **DB2** spanning trees, **DB3** route inspection, **DB4** travelling salesperson bounds, **DB5** modelling (roadmap.md section 2). Where a mixed question is close to an exam chain family, its id from catalogues.md section 6 follows (ST spanning tree, RI route inspection, TSP travelling salesperson). That second match is a judgement (J).

## How the books open

**Cambridge, the chapter (C p1).** A photograph, four aims under "In this chapter you will learn how to" (model with networks; use spanning trees to optimise a network; solve route inspection problems; find and interpret upper and lower bounds for the travelling salesperson) and a "Before you start" table. The table asks for the Chapter 1 terms cycle and tree, with one two-part check question on a four-node graph. No aim mentions evaluating or refining a model (DB5).

**Cambridge, the sections.** Each goes straight into numbered Key points, with no lead-in story.

| Section | Opens on | Key points, in order | Exercise |
|---|---|---|---|
| 1, spanning trees | C p2 | network as a weighted graph; nodes and arcs; directed arcs and the weighted matrix; spanning tree and minimum connector (p3); Kruskal (p3); Prim (p5); Prim on a table (p6) | 2A, p9-11 (10 questions) |
| 2, route inspection | C p12 | route; route inspection, also called the Chinese postman; Eulerian network or doubled arcs; different start and finish (p13) | 2B, p14-16 (9 questions) |
| 3, travelling salesperson | C p17 | least weight Hamiltonian cycle, with a note that there is no general method so bounds are found; nearest neighbour; best upper bound and tour (p19); deletion lower bound (p20); best lower bound (p21) | 2C, p21-22 (9 questions) |

Along the way: "Rewind", "Fast forward", "Tip", "Common error" and "Did you know" boxes, and one "Work it out" task in which the reader judges three worked attempts (C p8-9).

**Hodder, the chapter (H p22).** A quotation and an opening puzzle: the shortest closed route through the four nodes of a small five-arc network. No objectives and no check of earlier knowledge.

| Section | Opens on | How it opens |
|---|---|---|
| 1, the language of networks | H p22 | nodes and arcs replace Chapter 1's vertices and edges; weight; table of weights (p23) |
| 2, the minimum connector | H p23 | a story about a cable company; removing the heaviest arcs, then Prim (p24) and Kruskal (p25); Exercise 2.1, p26-27 (7 questions) covers sections 1 and 2 |
| 3, route inspection | H p27 | the Chinese postman name; a recall of the Chapter 1 gritting lorry and Eulerian graphs; cases by number of odd nodes (p28); Exercise 2.2, p32-33 (7 questions) |
| 4, the travelling salesperson | H p33 | a recall of Hamiltonian cycles; visit every node at least once; classical against practical and the conversion; upper bound, lower bound and nearest neighbour (p34-35); tour improvement (p36); Exercise 2.3, p38-39 (7 questions) |

Side notes, numbered Activities and Discussion points run through the text.

**Oxford, the sections.** Each opens with a banner (section number, title, photograph) and a "Fluency and skills" half, then a "Reasoning and problem-solving" half with a numbered "Strategy" box. Key point boxes are in the first half; only 12.5 has one in the second. No objectives or prerequisite check on the supplied pages.

| Section | Opens on | How it opens |
|---|---|---|
| 12.3, Kruskal | O p360 | from sub-graphs and trees to the spanning tree; n − 1 arcs; minimum spanning tree |
| 12.4, Prim | O p366 | why Kruskal is awkward from a table, so Prim |
| 12.5, route inspection | O p374 | the history of the Chinese postman name, then the problem statement |
| 12.6, travelling salesman | O p380 | a story about a round of sales visits |

Needed first: graph theory (cycle, tree, Eulerian and Hamiltonian).

## How they are summed up

- **Cambridge (C p23): "Checklist of learning and understanding".** Restates the key points: network, nodes, arcs, directed arcs, matrix; spanning tree, minimum connector and total weight; Kruskal or Prim; route inspection, with Eulerian, doubled arcs and semi-Eulerian for different ends; travelling salesperson as the least Hamiltonian cycle; nearest neighbour for an upper bound (smallest is best); deletion lower bound (largest is best); a tour may repeat nodes. Kruskal's and Prim's steps are not repeated; the lower-bound steps are. Nothing covers modelling.
- **Hodder (H p42): "Learning outcomes" (5) and "Key points" (7).** The outcomes run in the order of DB1 to DB5, ending with evaluate, modify and refine models. The key points: network as a weighted graph; minimum connector by removing heaviest arcs, Prim or Kruskal; route inspection sorted by odd nodes into Eulerian, semi-Eulerian or neither; travelling salesperson as at least one visit and a return; classical against practical with the conversion; lower bound method and nearest neighbour; computers may use tour improvement.
- **Oxford: no section or chapter summary on the supplied pages.** The Key point and Strategy boxes are the only summaries.

Common to all three: a network is a weighted graph; a minimum spanning tree by Kruskal or Prim; route inspection by odd nodes, pairings and repeated shortest paths; a nearest neighbour upper bound and a deletion lower bound, keeping the smallest upper and the largest lower.

Where they differ: the travelling salesperson is a Hamiltonian cycle in Cambridge, "at least once" in Hodder, and "visit every node and return" split into classical and practical in Oxford, which says "salesman".

## Cambridge Mixed practice 2 (12 questions, C p24-28)

Coloured difficulty circles with no key on the supplied pages. Questions 8 and 9 are credited as past AQA questions (2013 and 2015).

| Q | Page | Shape of the question, in order | Family |
|---|---|---|---|
| 1 | 24 | Four-node distance table, multiple choice: weight of the minimum spanning tree | DB2 · ST-1 |
| 2 | 24 | Three-node table, multiple choice: total weight of the network, counting each arc once | DB1 |
| 3 | 24 | Eight-node network, total given: list the degrees; shortest closed route from a named node | DB3 · RI-1 |
| 4 | 24-25 | Five-node table: a minimum spanning tree and its weight | DB2 · ST-1 |
| 5 | 25 | Same network as 4: nearest neighbour from a node; lower bound by deleting a node | DB4 · TSP-1 |
| 6 | 25 | A design with eleven points and no weights, different fixed start and finish: show every point is passed twice | DB3 · RI-2 |
| 7 | 25 | Five-node network: a minimum connector; show it is not unique | DB2 · ST-1 |
| 8 | 25-26 | Six places, complete table of times: time of a given order; why it is an upper bound; nearest neighbour; deletion lower bound; why a claimed time is impossible | DB4, DB5 · TSP-1 |
| 9 | 26 | Eight towns, salting roads: Prim from a named town showing the order; draw the tree; cost; cost again with a road impassable | DB2, DB5 · ST-2 |
| 10 | 26-27 | Four-node "from" table with entries x and 2x and one one-way arc: find x from the least total weight that connects the nodes | DB2 · no exam family |
| 11 | 27 | Six-node "from" table with two one-way arcs, totals given (107 undirected, 150 for all): least route using every arc, closed; then ending elsewhere | DB3 · RI-2 |
| 12 | 27-28 | Eight stations, table of fares with letter codes: nearest neighbour; pick the best upper bound from quoted values; deletion lower bound; pick the best lower bound; conclude | DB4 · TSP-1 |

By main family: DB1 one (2), DB2 five (1, 4, 7, 9, 10), DB3 three (3, 6, 11), DB4 three (5, 8, 12).

## Hodder Exercise 2.4, the closing mixed set (7 questions, H p39-41)

Hodder has no chapter review and no "mixed practice" heading. Exercise 2.4 is the last exercise, sits under no new section and runs across route inspection and the travelling salesperson, so it is read here as the mixed set (J). It has no spanning tree question. Questions 6 and 7 are marked MEI, another board.

| Q | Page | Shape of the question, in order | Family |
|---|---|---|---|
| 1 | 39 | Number of pairings for 4, 6, 8 and 20 odd nodes | DB3 (counting) |
| 2 | 39 | Seven-node road network: list the odd nodes; why not Eulerian; shortest closed route and its length | DB3 · RI-1 |
| 3 | 39-40 | One-way table of cleaning times between five flavours: build a network and explain why it is a travelling salesperson problem; nearest neighbour; test a claim that another start is better | DB4, DB5 · TSP-3 |
| 4 | 40 | Depot and four towns, capacity forcing two vehicles, with a hint to add an artificial depot | DB4 extension: vehicle routing, outside the specification wording (J) |
| 5 | 40-41 | Mooring-rope diagrams with no weights: orders of the nodes; why Eulerian or not; a closed route; two open routes | DB3 · RI-2 |
| 6 | 41 | Six cities, one-way fares plus departure taxes: nearest neighbour and show it is not least; number of tours; table of total costs; a pair whose cheapest route changes; whether tax changes the best tour | DB4, DB5 · TSP-3 |
| 7 | 41 | One-way changeover costs between five colours: why like a travelling salesperson; nearest neighbour from each start; an order with a stated cost; why the deletion bound fails | DB4 · TSP-3 |

By main family: DB3 three (1, 2, 5), DB4 four (3, 4, 6, 7).

## Oxford: no mixed practice supplied

The supplied pages have no chapter review, assessment or mixed exercise, and they end with Exercise 12.6B on p391. Each section has a fluency exercise (A) and a reasoning exercise (B) on its own method. Question rows are in cases-oxford.md.

| Exercises | Pages | Questions | Family | Where it reaches further |
|---|---|---|---|---|
| 12.3A, 12.3B | 362, 364-365 | 4, 4 | DB2 | 12.3B: a forced road (2b); a tree read as a chain of translations and why direct may be better (3b, 3c); a network drawn from a picture (4a) |
| 12.4A, 12.4B | 370, 372-373 | 4, 5 | DB2 | 12.4B: a path in the tree and where to put a station (2c); longest path in the tree (3c); a limit of the model (4d, 4e); maximum spanning tree for lorry limits, tagged "Full A Level" by the book (5) |
| 12.5A, 12.5B | 376-377, 378-379 | 4, 6 | DB3 | 12.5B: lengths deduced from a plan (1, 6); changed or free start and finish (1, 4, 6); six odd nodes (5, 6) |
| 12.6A, 12.6B | 387-389, 390-391 | 9, 7 | DB4 | 12.6A 3-6 and 12.6B 3b, 5a use a spanning tree for an upper bound; 12.6B sets scheduling, nest box and knight's move contexts (3, 4, 7) |

## What this changes

- **Families:** none added or removed. Every mixed question falls in DB1-DB5 or at an edge already noted: one-way tables, vehicle routing, counting pairings, shortest path.
- **Mixing:** no question in either mixed set asks for two of spanning tree, route inspection and travelling salesperson; C M2.4 and M2.5 are separate questions on one network. Neither mixed set asks for a maximum spanning tree.
- **Styles worth having (J):** find an unknown weight from a total (C M2.10); route inspection with no weights, judged by visit counts (C M2.6) or by the orders of the nodes and at most two repeated arcs (H 2.4.5); choose the best bounds from quoted values and conclude (C M2.12); explain why a claimed value is impossible (C M2.8); solve again after a road closes (C M2.9); read a finished tree as a chain, a path or a site (O 12.3B 3, 12.4B 2c and 3c).
- **Order:** all three books go spanning trees, then route inspection, then the travelling salesperson.
- **For the At a Glance:** Hodder's end pages are the closest model, being one short page that matches DB1-DB5. Cambridge's checklist is a second, with modelling to be added.
