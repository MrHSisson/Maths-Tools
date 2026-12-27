# DB Networks: current exam record and specification

Status: audited twice by agents; the second audit found no wrong number, mark split or claimed printed defect in this record. Not independently approved.

Sources: `spec.pdf` (A level, one page, printed page 28; 7367 PDF page 27), `AS.pdf` (AS Further Mathematics 7366, version 1.2, 11 January 2018, printed pages 21-22), `C.pdf` (questions, 22 pages), `Cm.pdf` (mark schemes and examiner reports, 24 pages). Page numbers below are PDF page numbers unless marked printed: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report.

Every entry was solved from the question pages before any scheme page was opened, by script (all nearest neighbour ties followed, all optimal spanning trees listed, all pairings of odd nodes, and the true shortest tour by brute force). Judgements are marked (J). Questions are described in our own words. People in questions are not named.

**Series, year and level:** neither `C.pdf` nor `Cm.pdf` prints a series, year or paper level on any page. No entry can be dated, or assigned to an AS or A level paper, from the pack. Weak clue, not a date (J): some schemes print assessment objective codes as `1.1b` (S p2-14) and others as `AO1.1b` (S p14-21).

**Scheme conventions:** `Cm.pdf` prints no general marking guidance and no key to its codes (M1, A1, B1, A1F, B1F, E1, E1F, R1, PI, CAO, CSO, FT). Where an entry says "scheme silent", the page says nothing on that point. In particular no page states what a correct answer with no working earns, unless an entry says so.

## Scope of DB1-DB5

The section is headed "3.5.2 DB: Networks" (spec p1; AS p1). The five statements are worded the same on the AS and A level pages, under the optional discrete mathematics application (AS p1, printed p21; AS p2, printed p22; spec p1, printed p28). So all of DB1-DB5 is listed for both AS and A level.

| Clause | In our words | AS page | A level page |
|---|---|---|---|
| DB1 | Know and use network vocabulary, with node, arc and weight given as examples | yes, AS p1 (printed 21) | yes, spec p1 (printed 28) |
| DB2 | Use spanning trees to solve problems of optimising a network | yes, AS p2 (printed 22) | yes, spec p1 |
| DB3 | Solve route inspection problems | yes, AS p2 | yes, spec p1 |
| DB4 | For the travelling salesperson problem, find upper and lower bounds and say what they mean | yes, AS p2 | yes, spec p1 |
| DB5 | Judge, change and improve models that are built on networks | yes, AS p2 | yes, spec p1 |

Notes on the wording (spec p1; AS p1-2):
- No algorithm is named: not Prim, Kruskal, nearest neighbour or route inspection pairing by that or any other name.
- DB2 says "optimisation", not "minimum", so maximum spanning trees are not excluded (C-7 and C-12 ask for them).
- Shortest path (Dijkstra) is not listed as a statement of its own on these pages.
- Neither page puts any limit on network size or on the number of odd nodes.

## Index of entries

Pages: question / scheme / report. Topic and clauses are judgements (J). Abbreviations: ST spanning tree, RI route inspection, TSP travelling salesperson, NF network flows (topic DC, not DB).

| ID | Marks | Q p | S p | R p | Topic (J) | Clauses (J) |
|---|---:|---|---|---|---|---|
| C-1 | 6 | 1 | 2 | 22 | TSP bounds, claim | DB4, DB5 |
| C-2 | 4 | 2 | 2-3 | 22 | ST, minimum, drawn | DB2 |
| C-3 | 5 | 2-3 | 3 | 22 | ST from a table; arc removed | DB2, DB5 |
| C-4 | 1 | 3 | 3 | 22 | TSP, best bounds | DB4 |
| C-5 | 4 | 4-5 | 4 | 22 | ST; limitation | DB2, DB5 |
| C-6 | 6 | 5 | 5 | 22 | RI, fuel | DB3, DB5 |
| C-7 | 7 | 6-7 | 6 | 23 | ST, maximum; cost estimate | DB2, DB5 |
| C-8 | 8 | 7 | 7 | 23 | RI, time; refinement | DB3, DB5 |
| C-9 | 5 | 8 | 8 | 23 | TSP bounds | DB4 |
| C-10 | 6 | 9 | 8-9 | 23 | RI; regulation check | DB3, DB5 |
| C-11 | 7 | 10 | 9 | none | RI, closed and open | DB3, DB5 |
| C-12 | 8 | 11-12 | 10 | none | ST, maximum; arc removed | DB2, DB5 |
| C-13 | 7 | 12 | 11 | none | TSP upper bound, time | DB4, DB5 |
| C-14 | 7 | 13 | 12 | none | ST from a table; zero-weight arc | DB2, DB5 |
| C-15 | 1 | 14 | 12 | none | NF: supersource, supersink | DC (not DB) |
| C-16 | 7 | 15 | 13 | none | ST from a table, cost | DB2, DB5 |
| C-17 | 6 | 16 | 14 | none | TSP bounds, claim | DB4, DB5 |
| C-18 | 1 | 17 | 14 | 23 | NF: value of a cut | DC (not DB) |
| C-19 | 13 | 18-19 | 15-16 | 24 | RI + TSP bounds | DB3, DB4, DB5 (uses a given ST length) |
| C-20 | 6 | 19 | 17 | 24 | RI, time | DB3, DB5 |
| C-21 | 5 | 20 | 18 | 24 | ST from a table, cost | DB2 |
| C-22 | 5 | 20-21 | 19 | none | RI from a table | DB3, DB5 |
| C-23 | 8 | 21-22 | 20-21 | none | TSP bounds, claims | DB4, DB5 |

23 entries, 133 marks. Primary topic count: ST 8 (C-2, 3, 5, 7, 12, 14, 16, 21); RI 6 (C-6, 8, 10, 11, 20, 22); TSP 6 (C-1, 4, 9, 13, 17, 23); RI with TSP 1 (C-19); network flows 2 (C-15, C-18).

---

## C-1 (6 marks). Tour of six towns from a distance table

Q p1; S p2; R p22. Series, year, level: not printed.

**Givens.** Complete table of shortest distances in miles between towns A to F: AB 16, AC 19, AD 22, AE 24, AF 18, BC 17, BD 14, BE 28, BF 23, CD 30, CE 21, CF 27, DE 15, DF 21, EF 25. The tour visits each town at least once, starts and ends at A, and is to be as short as possible.

**(a) 2 marks. Ask:** upper bound by nearest neighbour from A.
- Steps: from A take the nearest unvisited town each time, then return to A: A B D E C F A = 16+14+15+21+27+18 = 111.
- No ties at any step (script). Carries forward: nothing needed by (b).
- Scheme (S p2): M1 nearest neighbour from A shown by the first two arcs of the correct cycle; A1 111, units may be missing.

**(b) 3 marks. Ask:** lower bound by deleting A.
- Steps: minimum spanning tree on B to F: BD 14, DE 15, BC 17, DF 21 = 67; add the two shortest arcs at A, AB 16 and AF 18; bound 101.
- Scheme (S p2): M1 exactly four arcs, at least two of them in the minimum spanning tree; A1 tree total 67; A1F 101, following through their tree total.
- Carries forward: the bound to (c).

**(c) 1 mark. Ask:** judge a claim that the tour can be done in under 100 miles.
- 101 > 100, so the claim is false.
- Scheme (S p2): E1F compares their lower bound with 100 and comments; follows through from (b).

**Expected layout:** the cycle as a letter sequence with the sum of its arcs; the tree arcs listed with total, then the two arcs at A. **Bare answer:** scheme silent; both (a) and (b) method marks are worded in terms of arcs shown.

**Valid alternatives:** none for the cycle or tree (no ties). The bound depends on the start (A 111, B 110, C 115, D 124, E 111, F 111; script); this question asks only for A. True shortest tour 108 (brute force): A B C E D F A.

**Report (R p22):** (a) "just over three-quarters" got both marks; some left off the return arc, some built a spanning tree instead. (b) over 60% got all three; most common loss was a wrong arc in the tree. (c) just under two-thirds got the mark.

**Printed defects:** none found.

## C-2 (4 marks). Minimum spanning tree of a road network

Q p2; S p2-3; R p22.

**Givens.** Drawn network, villages A to G, distances in miles: AC 12, AB 15, AF 20, CB 14, CE 13, CD 22, BE 24, BF 18, DE 8, DG 23, EF 30, EG 19.

**(a) 3 marks. Ask:** draw the minimum spanning tree.
- Kruskal order: DE 8, AC 12, CE 13, CB 14, (AB 15 rejected, cycle), BF 18, EG 19.
- Prim from A: AC, CE, ED, CB, BF, EG.
- No ties among chosen arcs; the tree is unique (script).
- Scheme (S p2): M1 a tree with all vertices labelled and at least four correct edges; M1 a spanning tree, all vertices labelled, exactly 6 edges; A1 the correct tree, all labelled. The scheme's answer is a drawing.

**(b) 1 mark. Ask:** total length of the tree drawn.
- 84 miles.
- Scheme (S p3): B1F correct total for their tree; units may be missing.

**Working expected:** a drawn tree with every vertex labelled; no algorithm named or ordering asked. **Bare answer:** (a) is the drawing itself; (b) total alone earns B1F.

**Report (R p22):** (a) "vast majority" got all 3; common mistake was AB in place of BC, often scoring 2 of 3. (b) many gained the follow-through mark despite that error.

**Printed defects:** none found.

## C-3 (5 marks). Sewer pipes between five districts

Q p2-3; S p3; R p22.

**Givens.** Table of possible pipe lengths in miles between districts B, H, L, N, U: BH 3.3, BL 4.0, BN 2.9, BU 2.7, HL 3.6, HN 1.3, HU 1.7, LN 3.4, LU 4.3, NU 1.4. All districts to be joined, directly or not, with least total pipe.

**(a) 3 marks. Ask:** minimum total length.
- Recognise a minimum spanning tree. Prim from B: BU 2.7, UN 1.4, NH 1.3, NL 3.4. Kruskal: HN, NU, (HU rejected), BU, (BN, BH rejected), LN. Total 8.8 miles. Unique, no ties.
- Scheme (S p3; typical solution is Prim from B): M1 at least two correct arcs; A1 the four correct arcs; A1 8.8 miles, **units required**.
- Carries forward: the tree to (b).

**(b) 2 marks. Ask:** a survey rules out the direct H-U link; explain any effect on (a).
- H-U is not in the tree, so the minimum length is unchanged.
- Scheme (S p3): E1F H-U is not in their tree (or H and U are not directly connected in it), provided their tree has at least 3 correct arcs; E1 length does not change, same condition.

**Expected layout:** arcs listed in the order chosen (Prim on the table), then the sum. **Bare answer:** scheme silent; marks are worded in terms of arcs identified.

**Report (R p22):** (a) just under two-thirds got all three; faults were missing units, wrong arcs, or finding a Hamiltonian cycle. (b) over two-thirds got both; the main loss was imprecise language.

**Printed defects:** the stem says lengths "is shown" (agreement slip, Q p2).

## C-4 (1 mark). Best bounds for a travelling salesperson problem

Q p3; S p3; R p22.

**Givens.** Two correct lower bounds 15 and 19; two correct upper bounds 48 and 51. Tick one of four (lower, upper) pairs.

- Best lower bound is the larger (19), best upper bound the smaller (48).
- Scheme (S p3): B1 third box (19, 48).
- **Report (R p22):** just over 80% correct.
- **Printed defects:** none found.

## C-5 (4 marks). Electrical connections for car parks

Q p4-5; S p4; R p22.

**Givens.** Drawn network, supply X and nine car parks A to I; weights are installation hours, one connection at a time: XA 100, XB 125, XC 150, AB 135, BC 135, AE 115, BE 65, CE 125, AD 75, CF 145, DE 100, EF 145, EH 165, DG 95, EG 105, EI 95, FI 45, GH 75, HI 105 (19 arcs). Every car park to be connected to X, directly or not, in least total time.

**(a)(i) 2 marks. Ask:** which connections to install.
- Kruskal: FI 45, BE 65, AD 75, GH 75, DG 95, EI 95, DE 100, XA 100, (EG 105, HI 105, AE 115 rejected), CE 125. XB 125 is also rejected (X and B are already joined).
- Prim from X: XA, AD, DG, GH, DE, EB, EI, IF, EC.
- Equal weights occur and the tree is still unique (script): the pairs at 75, 95 and 100 are all used; the pairs at 105, 135 and 145 are all rejected; at 125, CE is used and XB would close a cycle.
- Scheme (S p4): M1 sets up a minimum spanning tree with 9 arcs, at least 5 correct; A1 the correct tree (given as an arc list).

**(a)(ii) 1 mark. Ask:** minimum total time.
- 775 hours.
- Scheme (S p4): B1F 775 hours, follows through their tree.

**(b) 1 mark. Ask:** one limitation, given that some car parks are only indirectly connected to the supply.
- If one connection fails, every car park fed through it loses supply.
- Scheme (S p4): E1 a valid limitation in context about how the network is connected.

**Expected layout:** list of 9 arcs. **Bare answer:** (ii) 775 hours alone meets the B1F wording; (i) is the list.

**Report (R p22):** (a)(i) over two-thirds got both; Prim from X did best, Kruskal users more often chose a non-optimal arc or made a cycle. (a)(ii) around 70%; losses from having too few arcs or leaving out "hours". (b) fewer than half; answers about too little electricity or delay in current did not score.

**Printed defects:** none found.

## C-6 (6 marks). Delivery van: is there enough fuel

Q p5; S p5; R p22.

**Givens.** Drawn network of 30 roads, junctions A to P, miles: AB 1.2, AE 1.2, AF 1.4, BC 0.7, BF 0.9, BG 1.5, CD 0.9, CG 1.1, CH 1.6, DH 0.9, EF 1.0, EI 0.8, EJ 1.5, FG 1.6, FJ 1.0, FK 1.4, GH 0.8, GL 0.8, HL 0.9, IJ 0.9, IM 0.6, IN 1.0, JK 1.0, JN 1.0, KL 0.6, KO 1.1, LP 1.1, MN 0.8, NO 1.0, OP 1.1. Total stated as 31.4 miles (checked). Every road at least once, closed route; 4.5 litres of fuel; 7.8 miles per litre; engine off while delivering.

**Ask (6 marks):** decide whether there is enough fuel, fully justified.
- Odd nodes A (3), G (5), J (5), O (3).
- Shortest distances: AG 2.7 (A B G), JO 2.0 (J N O), AJ 2.4 (A F J), GO 2.5 (G L K O), AO 3.9 (A F K O), GJ 2.4 (G L K J).
- Pairings: AG+JO 4.7; AJ+GO 4.9; AO+GJ 6.3. Least 4.7.
- Distance 31.4 + 4.7 = 36.1 miles; fuel 36.1 / 7.8 = 4.63 litres > 4.5 (range on 4.5 litres is 35.1 miles). Not enough.

**Scheme (S p5):** M1 sees it as route inspection and names A, G, J, O as odd (PI); M1 at least one correct pairing total; A1 all three totals correct; B1F their minimum distance, or the 35.1 mile range; B1F fuel needed, or compares their route with 35.1; E1F correct conclusion that the fuel is not enough to deliver and return to the start.

**Expected layout:** odd nodes; six shortest distances; three pairings with totals, least marked; total; comparison; sentence. **Bare answer:** scheme silent; the question demands full justification and only the first M mark is marked PI.

**Valid alternatives:** compare distances (36.1 > 35.1) or litres (4.63 > 4.5); both are in the scheme. The repeated roads are A-B-G and J-N-O.

**Report (R p22):** just under a third got all 6; almost 80% got at least 5. Virtually all found the odd nodes. By far the most common loss: 4.0 for A-O (A E I N O) instead of 3.9 (A F K O), losing the A1. Some tried to find an Eulerian cycle.

**Printed defects:** none found.

## C-7 (7 marks). Which access tracks to keep (maximum spanning tree)

Q p6-7; S p6; R p23.

**Givens.** Drawn network, site entrance E and turbines S to Z, 17 tracks in metres: ST 870, SE 960, TU 910, TV 750, TE 1000, UV 880, UW 680, UX 900, VW 780, VZ 790, VE 990, WX 820, WY 850, WZ 810, XY 890, YZ 800, EZ 920. Eight tracks kept so every turbine is reachable from E; nine removed. Total of all 17 given as 14.6 km (checked); removing all 17 would cost £87 600.

**(a)(i) 2 marks. Ask:** which eight tracks to keep to **maximise** the retained length.
- Maximum spanning tree. Kruskal from the top: TE 1000, VE 990, SE 960, EZ 920, TU 910, UX 900, XY 890, (UV 880, ST 870 rejected), WY 850.
- Prim from E: ET, EV, ES, EZ, TU, UX, XY, YW. No ties; unique.
- Scheme (S p6): M1 sets up a maximum spanning tree by listing 8 arcs, at least 4 correct; A1 the 8 correct arcs.

**(a)(ii) 2 marks. Ask:** total retained length.
- 7420 m.
- Scheme (S p6): M1 total of the 8 weights from their model; A1F correct length with units from their model.
- Carries forward to (b).

**(b) 2 marks. Ask:** estimate the cost of removing the other nine.
- £87 600 / 14.6 = £6000 per km; 14.6 - 7.42 = 7.18 km; cost £43 080.
- Scheme (S p6): M1 uses an average cost; A1F correct estimate with units, for their total length.

**(c) 1 mark. Ask:** why that model may not be accurate.
- Removal cost need not be proportional to length.
- Scheme (S p6): B1 comments on the limitation of costing by average per unit length.

**Expected layout:** 8 arcs listed or drawn (scheme shows both), sum with units. **Bare answer:** scheme silent; (a)(ii) has a method mark for totalling 8 arcs.

**Valid alternative:** (b) as 87 600 x (7180 / 14 600) gives the same value.

**Report (R p23):** (a)(i) nearly two-thirds got both; by far the most common error was minimising, or one wrong arc. (a)(ii) over 70% got both; follow-through let minimisers score. (b) three-quarters got both; common error was costing the tracks kept. (c) about half; common error was not referring to the model of (b).

**Printed defects:** none found.

## C-8 (8 marks). Gritter truck: finishing time, then a refinement

Q p7; S p7; R p23.

**Givens.** Drawn estate network, junctions A to Q, metres, with **two separate E-F roads of 300**: AB 250, BC 400, CD 300, AE 150, BF 250, BG 500, CG 250, DH 350, EF 300, EF 300, EI 350, FG 400, GH 325, FI 350, FJ 300, GK 300, GL 400, HL 150, IJ 350, JK 200, KL 400, IN 250, IO 350, JO 300, KP 300, LQ 250, NO 250, OM 300, MP 300, PQ 300. Total stated 9175 m (checked). Every road at least once, start and finish at the same junction, from 7:00 pm at 5 m/s.

**(a) 6 marks. Ask:** earliest finishing time to the nearest minute, fully justified.
- Odd nodes C (3), H (3), I (5), P (3).
- Shortest distances: CH 575 (C G H), IP 850 (I J K P), CI 1000 (C B F I), HP 700 (H L Q P), CP 850 (C G K P), HI 1075 (H G F I).
- Pairings: CH+IP 1425; CI+HP 1700; CP+HI 1925. Least 1425.
- Distance 9175 + 1425 = 10 600 m; time 10 600 / 5 = 2120 s = 35 min 20 s; finish 7:35 pm to the nearest minute.
- Scheme (S p7): M1 route inspection with C, H, I, P odd (PI); M1 at least one correct pairing total; A1 all three totals; M1 their minimum distance; M1 their time from it; A1 correct time, 7:35 pm or 7:36 pm allowed, "pm" required.

**(b) 2 marks. Ask:** how relaxing "start and finish at the same junction" could cut the time.
- Start at one odd node and finish at another, repeating only the cheapest remaining pair. Best: repeat C-H (575), start and finish at I and P: 9750 m, 1950 s, 850 m and 170 s less.
- Scheme (S p7): E1 start at one odd node and end at another (PI by naming two of the four), or say the network becomes semi-Eulerian; E1 so less distance and therefore less time. The scheme does not ask which two nodes or the new length.

**Expected layout:** as C-6, then distance, time, clock time. **Bare answer:** scheme silent; five of the six marks are worded in terms of working.

**Report (R p23):** (a) nearly 40% got all 6, two-thirds at least 5; common losses were leaving off "pm" or not stating all three pairing totals. (b) just over a quarter got both; the second mark needed a clear statement that less distance is travelled.

**Printed defects (S p7):** the typical solution calls the vehicle's distance that of a "traffic warden" "monitoring"; "short possible time" for "shortest"; it concludes 7:36 pm although 35.33 minutes rounds to 7:35 (both are allowed).

## C-9 (5 marks). Bread round: bounds from a table

Q p8; S p8; R p23.

**Givens.** Table of miles between five places, here A, B, C, D (the bakery, start and end) and E: AB 9.1, AC 10.0, AD 12.3, AE 17.1, BC 15.5, BD 17.8, BE 22.7, CD 2.4, CE 7.6, DE 8.0. The least round trip is x miles.

**(a) 2 marks. Ask:** upper bound for x by nearest neighbour from D.
- D C E A B D = 2.4+7.6+17.1+9.1+17.8 = 54.0. No ties.
- Scheme (S p8): M1 nearest neighbour from D shown by the first two arcs (PI by 2.4 + 7.6); A1 upper bound, 54 accepted.

**(b) 3 marks. Ask:** lower bound by deleting A.
- Minimum spanning tree on B, C, D, E: CD 2.4, CE 7.6, BC 15.5 = 25.5; two shortest at A: 9.1 and 10.0; bound 44.6.
- Scheme (S p8, with a drawn tree): M1 at least 2 arcs of the tree; A1 the tree on B, C, D, E; B1F lower bound from their tree plus the two shortest arcs at A.

**Expected layout:** cycle and sum; tree (drawn in the scheme), then the two arcs. **Bare answer:** scheme silent.

**Note.** True shortest round trip 52.1 (A B C D E A, brute force); the question asks no claim.

**Report (R p23):** (a) answered well; errors were not using nearest neighbour or starting elsewhere. (b) harder; some ran nearest neighbour again without A; best answers split the tree and the two arcs.

**Printed defects:** none found.

## C-10 (6 marks). Street lights: walking distance, then a regulation

Q p9; S p8-9; R p23.

**Givens.** Drawn village network, nodes A to Q, metres: ON 100, OP 75, PQ 75, QL 75, NM 150, MH 75, HG 100, LM 150, KL 100, KJ 125, LJ 100, JC 50, MC 175, CD 25, AC 50, AB 150, HI 125, ID 75, DE 150, EF 200, FG 125 (21 streets). Total stated 2250 m (checked). Lights are on one side only. B is a dead end.

**(a) 4 marks. Ask:** shortest closed walk x covering every street, fully justified.
- Odd nodes B (1), D (3), H (3), J (3).
- Shortest distances: BD 225 (B A C D), HJ 275 (H I D C J), BH 425 (B A C D I H), DJ 75 (D C J), BJ 250 (B A C J), DH 200 (D I H).
- Pairings: BD+HJ 500; BH+DJ 500; BJ+DH 450. Least 450. x = 2700.
- Scheme (S p8): M1 route inspection, B, D, H, J odd (PI); M1 at least five correct shortest distances; A1 correct distance for the correct pairing; A1F x from their pairing.

**(b) 2 marks. Ask:** 91 different lights counted; does the village meet a rule that the mean distance between neighbouring lights is under 25 m.
- 2250 / 91 = 24.7 m < 25, so yes. (Use the street total, not the walk.)
- Scheme (S p9): E1 evaluates using the total street length, or finds the least number of lights needed; R1 compares two comparable values and concludes it meets the rule.
- Valid alternative (scheme): minimum number of lights, 2250 / 25 = 90, and 91 exceeds it (J on the arithmetic; the scheme names the route without working it).

**Expected layout:** as C-6. **Bare answer:** scheme silent.

**Modelling note (J):** treating the mean gap as total length divided by number of lights ignores how lights sit at street ends.

**Report (R p23):** (a) two-thirds got all 4; most chose the right method but made numerical errors; follow-through mark still available. (b) a little under two-thirds computed a relevant value; most common error was using the answer to (a); some gave no clear comparison or conclusion.

**Printed defects:** none found.

## C-11 (7 marks). Wire pendant: closed strand, then open strand

Q p10; S p9. No report.

**Givens.** Drawn design with nodes A to I, lengths in mm, curved arcs and a loop (no pair of nodes is joined twice): loop at B 8; AB 15, BC 15, AD 15, DC 15, AE 10, CF 10, DE 18, DF 18, EG 12, FI 12, EH 20, FH 20, GH 13, HI 13, GI 26. Sum 240 mm (checked). The wire is one uncut strand, so some sections are doubled.

**(a) 4 marks. Ask:** least wire when starting and finishing at B, fully justified.
- Odd nodes A, C, G, I (all degree 3). The loop adds 2 to B.
- Shortest distances: AG 22 (A E G), CI 22 (C F I), AC 30, GI 26, AI 43, CG 43.
- Pairings: AC+GI 56; AG+CI 44; AI+CG 86. Least 44; length 284 mm.
- Scheme (S p9): M1 route inspection with the four odd nodes; M1 at least four correct shortest distances; A1 correct least pair; A1 284 mm, CSO, units may be missing or wrong.

**(b) 2 marks. Ask:** least wire for another pendant of the same design (no start or end fixed).
- Semi-Eulerian route: repeat only the cheapest pair, 22. Length 262 mm.
- Valid ends: start A and finish G (repeat C to I), or start C and finish I (repeat A to G).
- Scheme (S p9; answer gives A and G): M1 refines to semi-Eulerian by choosing suitable end nodes (PI); A1 262 mm, units may be missing or wrong.

**(c) 1 mark. Ask:** why the closed pendant of (a) might be preferred.
- Scheme (S p9): B1 a plausible reason for starting at B; its answer is that the pendant would be symmetrical.
- Other plausible reason (J): no loose wire ends at two different places.

**Expected layout:** as C-6. **Bare answer:** scheme silent; (a) accuracy mark is CSO.

**Printed defects:** none found.

## C-12 (8 marks). Mine tunnels (maximum spanning tree)

Q p11-12; S p10. No report.

**Givens.** Drawn network, entrance X and eight shafts A to H, estimated tonnes of metal per possible tunnel: GH 5.5, GD 2.0, GE 4.5, HF 2.0, HC 2.0, DE 4.0, EF 2.0, DA 3.0, DB 2.0, EB 3.0, EC 2.0, FC 2.5, AB 2.5, BC 3.5, AX 2.5, BX 3.0, CX 2.0 (17 arcs). Only 8 tunnels; every shaft reachable from X.

**(a)(i) 2 marks. Ask:** which tunnels give most metal.
- Kruskal from the top: GH, GE, DE, BC, then the three 3.0 arcs BX, DA, EB, (AB, AX rejected), FC 2.5. Prim from X: XB, BC, BE, EG, GH, ED, DA, CF. Unique.
- Scheme (S p10; answer by Prim from X): M1 maximum spanning tree with at least 4 correct labelled arcs; A1 the 8 correct arcs.

**(a)(ii) 2 marks. Ask:** estimate the maximum amount.
- 29 tonnes.
- Scheme (S p10): M1 totals their 8 arcs; A1F correct estimate with units from their model.

**(b) 2 marks. Ask:** why the real maximum may differ.
- The weights are estimates, so the true value may be higher or lower.
- Scheme (S p10): E1 the values used are estimates; E1 the true maximum may be more or less.

**(c) 2 marks. Ask:** effect of losing tunnel CF on (a)(i) and (a)(ii).
- F must join by EF or HF (both 2.0): two equally good trees, 28.5 tonnes, 0.5 less.
- Scheme (S p10): M1 evaluates removing CF from their model; A1 estimate falls by 0.5 to 28.5 tonnes, CAO, units may be missing.
- Valid alternative: either EF or HF (scheme names both).

**Expected layout:** arc list in order with weights. **Bare answer:** scheme silent.

**Printed defects (S p10):** the typical solution says EF and HF both have weight **3.0**; the figure shows 2.0 for each (Q p11), and only 2.0 gives the stated 28.5.

## C-13 (7 marks). Fuel tanker round: upper bound on a time

Q p12; S p11. No report.

**Givens.** Drawn road network (not complete), refinery O and stations A to F, miles: AB 13, AC 7, AE 14, BC 8, BF 15, BO 12, CE 13, CD 11, CF 12, DE 6, DF 6, EF 11, FO 10. 30 minutes at each of 6 stations; 40 mph. T is the least total time in minutes for the closed round.

**(a) 5 marks. Ask:** upper bound for T by nearest neighbour from O.
- O F D E C A B O = 10+6+6+13+7+13+12 = 67 miles. Driving 67/40 x 60 = 100.5 min; deliveries 180 min; bound 280.5 min.
- No ties. Running the algorithm on shortest distances gives the same cycle (script).
- Scheme (S p11): M1 correct cycle by nearest neighbour (B-O may be left out); A1 correct distance (PI); A1F total time from their distance; M1 delivery time for 6 stations (PI); A1 bound CAO.

**(b) 2 marks. Ask:** tankers cannot use road CE; effect on (a), with a reason.
- At E the nearest unvisited is now A: O F D E A C B O = 10+6+6+14+7+8+12 = 63 miles; bound falls by 6 to 274.5 min.
- Scheme (S p11): M1 CE was in the cycle and A is now nearest to E, so AE is used; A1 bound falls by 6 or becomes 274.5.

**Expected layout:** cycle, arc sum, two times added. **Bare answer:** scheme silent; A1 marks marked PI as shown.

**Note.** The true shortest closed route is 63 miles (O B C A E D F O, brute force over shortest distances) and does not use CE, so T is exactly 274.5 with or without the road. (a) is still a correct upper bound.

**Printed defects (S p11):** the typical solution speaks of "biofuel" deliveries and the scheme of a "depot"; the question says fuel and refinery.

## C-14 (7 marks). Widening garden paths

Q p13; S p12. No report.

**Givens.** Seven statues A to G. Table of trees to be removed to widen each direct path: AB 4, AC 7, BC 6, BD 2, BE 3, CE 3, CG 4, DE 4, DF 5, EF 3, EG 7, FG 6; a dash means no direct path.

**(a) 2 marks. Ask:** why six is the fewest paths to widen (so that all statues are served).
- Connecting 7 vertices needs a spanning tree, which has 7 - 1 = 6 edges.
- Scheme (S p12): B1 uses a model to explore the minimum number; E1 all statues must still be connected, so the minimum is 6. Its typical answer argues from one statue joined to all six others.

**(b) 3 marks. Ask:** fewest trees removed, fully justified.
- Prim from A: AB 4, BD 2, BE 3, EC 3 (equal with EF 3; either order), EF 3, CG 4. Total 19. Tree unique (script).
- Scheme (S p12): M1 a clear attempt at, for example, Prim on the table (PI); A1 the correct arcs; A1 total and a full justification naming a minimum spanning tree algorithm's use.

**(c) 2 marks. Ask:** one free new path, A-D **or** A-F, may be built; explain how to adapt (b).
- Put the free arc in the tree and delete the dearest arc on the cycle it makes: AB (4) in both cases (A-B-D or A-B-E-F). New total 15 either way.
- Scheme (S p12): M1 considers weights of tree arcs at A, D and F; A1 AB should be dropped as the largest of these, and AD or AF built. The new total is not asked or stated.

**Expected layout:** arcs in Prim order; total. **Bare answer:** scheme silent; (b) says "fully justify".

**Printed defects (S p12):** the typical answer to (a) (one statue joined to all others) does not show that six is needed in general (J).

## C-15 (1 mark). Supersource and supersink (network flows, DC)

Q p14; S p12. No report. Not a DB topic.

**Givens.** Directed pipe network with capacities: PY 15, XP 7, XY 4, XQ 7, XZ 17, QZ 8, VY 7, VZ 12, YU 5, ZW 14.

**Ask:** which nodes join the supersource and which the supersink (tick one).
- Sources (only outflow): V, X. Sinks (only inflow): U, W.
- Scheme (S p12): B1 supersource to V, X; supersink to U, W.

**Printed defects:** none found.

## C-16 (7 marks). Office telephone cabling

Q p15; S p13. No report.

**Givens.** Table of cable lengths in metres between offices E (Education), H (Housing), R (Refuse), P (Payroll), S (Social Care), T (Transport): EH 27, ER 13, EP 35, ES 16, ET 24, HR 29, HP 30, HS 22, HT 24, RP 26, RS 23, RT 17, PS 20, PT 40, ST 21. All to be connected; least cable; £8 per metre.

**(a)(i) 4 marks. Ask:** least total cost.
- Kruskal: ER 13, ES 16, RT 17, PS 20, (ST 21 rejected), HS 22. Prim from E: ER, ES, RT, SP, SH. 88 m, unique. Cost £704.
- Scheme (S p13): M1 spanning tree model with five labelled arcs listed or drawn (PI; initials allowed); M1 at least four correct arcs; A1 total length (PI by £704); A1F cost from their length, unit required.

**(a)(ii) 1 mark. Ask:** why the real cost is likely to differ.
- Scheme (S p13): E1 a plausible reason in context; its example is that telephones must also be bought.
- Other reasons (J): labour, routing round walls, spare cable.

**(b) 2 marks. Ask:** E cannot be joined directly to T; possible impact on (a)(i).
- E-T is not in the tree, so no change.
- Scheme (S p13): M1 E and T are not directly joined in their tree; A1 cost unchanged.

**Expected layout:** five arcs, total, cost. **Bare answer:** scheme silent; A1 for length is PI by the cost.

**Printed defects (S p13):** "Refuge Collection" for "Refuse Collection".

## C-17 (6 marks). Courier round from a table, and a claim

Q p16; S p14. No report.

**Givens.** Distances in miles, depot O and locations A to F: OA 18, OB 17, OC 15, OD 16, OE 19, OF 30, AB 29, AC 20, AD 25, AE 35, AF 21, BC 26, BD 30, BE 16, BF 14, CD 28, CE 31, CF 27, DE 34, DF 24, EF 28. L is the least closed round.

**(a) 2 marks. Ask:** upper bound by nearest neighbour from the depot.
- O C A F B E D O = 15+20+21+14+16+34+16 = 136. No ties.
- Scheme (S p14): M1 correct cycle (return to depot may be missing); A1 136.

**(b) 3 marks. Ask:** lower bound by deleting the depot.
- Tree on A to F: BF 14, BE 16, AC 20, AF 21, DF 24 = 95; two shortest at O: OC 15, OD 16; bound 126.
- Scheme (S p14): B1 minimum spanning tree on A to F (PI by 95); M1 the two least arcs at the depot (PI by 31 or 15 and 16); A1F their tree plus the two arcs.

**(c) 1 mark. Ask:** a round of 134 miles has been driven and is claimed to be the least possible; comment.
- From the bounds: 134 is itself an upper bound (better than 136) and at least 126, so the claim cannot be decided from (a) and (b).
- Scheme (S p14): B1F either 134 is only an upper bound which might be improved, or the claim may be right but more is needed to decide.

**Where we differ.** By brute force the true least round is **133** miles (O C A D F B E O), so the claim is in fact false. The scheme's answer is about what the bounds alone show.

**Expected layout:** cycle and sum; tree arcs, two depot arcs, sum. **Bare answer:** scheme silent; (b) values are PI.

**Printed defects:** none found.

## C-18 (1 mark). Value of a cut (network flows, DC)

Q p17; S p14; R p23. Not a DB topic.

**Givens.** Directed pipe network, capacities in cm^3 per second: SA 10, SB 10, SE 10, AC 5, BC 7, BE 9, DB 6 (from D to B), ED 5, DT 5, CT 10, ET 15. Cut {S, A, B} | {C, D, E, T}. Circle one of 25, 30, 31, 37.

- Forward arcs AC 5 + BC 7 + BE 9 + SE 10 = 31; DB runs backwards and is not counted.
- Scheme (S p14): B1 31. **Report (R p23):** vast majority correct.
- **Printed defects:** none found.

## C-19 (13 marks). Nature reserve: mowing route, then visiting signs (RI and TSP)

Q p18-19; S p15-16; R p24.

**Givens.** Drawn network, entrance A and signs B to I, 15 grass paths in metres: AB 45, AD 160, AE 210, AF 180, AG 60, AH 65, BC 50, BD 95, CD 60, DE 100, EF 90, FG 140, FI 75, GH 50, HI 85. Total 1465 m (checked).

**(a) 5 marks. Ask:** least time to mow every path and return to A at 7 km/h, fully justified.
- Odd nodes B, E, G, H (all degree 3).
- Shortest distances: BE 195 (B D E), BG 105 (B A G), BH 110 (B A H), EG 230 (E F G), EH 250 (E F I H), GH 50.
- Pairings: BE+GH 245; BG+EH 355; BH+EG 340. Least 245.
- Distance 1710 m; time 1.710 / 7 = 0.244 h = 14.7 min.
- Scheme (S p15): M1 route inspection with B, E, G, H odd (PI); M1 six distances, at least four correct (PI); A1 all three pairing totals; M1 their total distance; A1F time using 1465 m.

**(b)(i) 2 marks. Ask:** lower bound for a closed walk from A visiting every sign; the minimum connector of the eight signs is given as 510 m (checked: a minimum spanning tree on B to I is BC, GH, CD, FI, HI, EF, DE).
- Add the two shortest arcs at A: 510 + 45 + 60 = 615 m. Fully justify.
- Scheme (S p15): B1 the two entrance arcs; B1 615.

**(b)(ii) 2 marks. Ask:** upper bound by nearest neighbour from A.
- A B C D E F I H G A = 45+50+60+100+90+75+85+50+60 = 615 m. No ties.
- Scheme (S p15): M1 correct cycle (PI); A1 615.

**(c)(i) 3 marks. Ask:** using (a) and (b), show that the mower and the walker (5 km/h, 1 minute at each sign, starting together) return at about the same time; fully justify.
- Bounds are equal, so the walk is exactly 615 m. Time 0.615/5 x 60 + 8 = 7.38 + 8 = 15.4 min, against 14.7 min (about 43 s apart).
- Scheme (S p16): R1 justifies the optimal distance (bounds equal); M1 a correct time from their lower or upper bound; A1 compares the two times in the same units (0.256 h and 0.244 h, both about a quarter of an hour).

**(c)(ii) 1 mark. Ask:** one assumption used.
- Scheme (S p16): B1 a plausible assumption in context; its examples are constant rates with no breaks, or speeds unchanged whether or not the grass is cut.

**Carries forward:** (a) time and (b) bounds into (c)(i); (b)(i) and (b)(ii) together prove optimality.
**Expected layout:** as C-6 for (a). **Bare answer:** scheme silent; (b)(i) report says the two arcs had to be seen.

**Report (R p24):** (a) virtually all saw route inspection; a significant number slipped on E-H, most often 275, and could still score 4 of 5; missing units condoned where the unit was clear. (b)(i) the two arcs from A had to be shown; common error was the two shortest arcs of the whole network. (b)(ii) well answered by nearly all. (c)(i) most lost at least a mark by not saying the walk is 615 m because the bounds are equal; those with wrong (b) could score by timing both bounds. (c)(ii) many answers irrelevant; best were no extra distance from path to sign, or the mower not needing to be emptied.

**Printed defects (S p15):** the list of shortest distances prints "B-H: 195" where B-E is meant (B-H is listed again as 110). The (a) solution stops at hours, with no conversion or rounding.

## C-20 (6 marks). Traffic warden's round

Q p19; S p17; R p24.

**Givens.** Drawn town network, nodes A to J, metres: AB 110, BC 160, CD 75, AE 60, BF 60, CG 75, DH 65, EF 110, GH 80, FI 75, GJ 60, IJ 160. Bays on one side of each street only. Walking speed 4.8 km/h. No total given.

**(a) 5 marks. Ask:** least time, to the nearest minute, to walk every street and return to the start; fully justify.
- Odd nodes B, C, F, G. Shortest distances: BC 160, BF 60, BG 235, CF 220, CG 75, FG 295.
- Pairings: BC+FG 455; BF+CG 135; BG+CF 455. Least 135.
- Total of streets 1090 m; walk 1225 m; 1225 / 4800 x 60 = 15.3 min, so 15 min.
- Scheme (S p17): M1 route inspection with B, C, F, G odd (PI); A1 all three pairing totals; B1 total length 1090; M1 their minimum distance; A1 time to the nearest minute, CAO, units may be missing.

**(b) 1 mark. Ask:** why the real time may differ.
- Stopping to issue fines makes it longer.
- Scheme (S p17): E1 a plausible reason **and** its effect on the time.

**Expected layout:** as C-6, with the street total found by the solver. **Bare answer:** scheme silent.

**Report (R p24):** answered very well by the vast majority, most reaching 15 minutes by a correct method; (b) answered in context by the vast majority.

**Printed defects (S p17):** "short possible time" for "shortest".

## C-21 (5 marks). Rainwater pipes: least cost, no parts

Q p20; S p18; R p24.

**Givens.** Table of nine possible pipe routes in metres: RH 840, RG 810, RK 520, RC 370, CG 680, CK 610, DH 480, DG 310, GH 150 (R rainwater site; H, G, K, C, D other sites; C-H has a dash). Pipe costs 60p per metre.

**Ask (5 marks):** minimum cost of connecting all sites to R, fully justified.
- Kruskal: GH 150, DG 310, RC 370, (DH 480 rejected), RK 520, (CK 610 rejected), CG 680. Prim from R: RC, RK, CG, GH, GD. Unique.
- 2030 m x £0.60 = £1218.
- Scheme (S p18, drawn tree): M1 one correct weight; M1 at least 4 correct weights and no more than 5; A1 the correct tree, stated to be a minimum spanning tree (may be implied by clear use of Kruskal or Prim); A1 total weight, CAO, PI; A1F cost from their total with consistent unit.

**Expected layout:** algorithm named or clearly shown, arcs or tree, total, cost. **Bare answer:** the third mark needs the tree to be named a minimum spanning tree or an algorithm to be evident.

**Report (R p24):** over 75% scored 3 or more on what it calls an unscaffolded, new-style question; losses from arithmetic, wrong edges, and not being explicit about the algorithm.

**Printed defects:** none found.

## C-22 (5 marks). Cable routes: missing entries, then route inspection

Q p20-21; S p19. No report.

**Givens.** Table of pathway lengths in miles between districts B, G, H, O, U (all beside cycle tracks): BG 2.5, BO 4.3, BU 4.8, GH 3.1, GU 5.9, HO 6.7, HU 7.8, OU 2.1; B-H and G-O are marked with asterisks. Cycling speed 12 mph.

**(a) 1 mark. Ask:** a reason in context for the asterisks.
- No direct pathway is possible between those pairs.
- Scheme (S p19): E1 a plausible reason, such as there being no cycle path (its example: a river or housing in the way).

**(b) 4 marks. Ask:** least time in minutes to ride every pathway, closed route.
- Odd nodes B, G, H, O (degree 3; U is 4). Shortest distances: BG 2.5, BH 5.6 (via G), BO 4.3, GH 3.1, GO 6.8 (via B), HO 6.7.
- Pairings: BG+HO 9.2; BH+GO 12.4; BO+GH 7.4. Least 7.4.
- Total 37.2 (not given) + 7.4 = 44.6 miles; 44.6/12 x 60 = 223 minutes.
- Scheme (S p19): M1 route inspection with B, G, H, O odd (PI); M1 shortest distances between odd nodes, at least four correct, **or** correct values for the asterisk entries with clear reasoning; A1 minimum total distance, CAO; A1F time from their distance at 12 mph.

**Expected layout:** the network is read straight from the table; no drawing is asked for. **Bare answer:** scheme silent.

**Printed defects:** none found.

## C-23 (8 marks). Tour of five monuments on foot

Q p21-22; S p20-21. No report.

**Givens.** Drawn complete network on A to E (curved arcs, A-D crossing C-E), walking minutes for a typical tourist on a busy weekday morning: AB 15, AC 10, AD 16, AE 19, BC 13, BD 12, BE 11, CD 8, CE 15, DE 9. Visit all and return to the start.

**(a) 2 marks. Ask:** upper bound by nearest neighbour from A.
- A C D E B A = 10+8+9+11+15 = 53. No ties.
- Scheme (S p20): M1 correct cycle; A1 53.

**(b) 3 marks. Ask:** lower bound by deleting B.
- Tree on A, C, D, E: CD 8, DE 9, AC 10 = 27; at B: BE 11, BD 12; bound 50.
- Scheme (S p20, drawn): B1 the tree (or 27 seen); M1 the two shortest arcs at B; A1 their tree plus the two arcs.

**(c) 1 mark. Ask:** using (a) and (b), comment on whether a 52-minute tour could be possible.
- Scheme (S p20): R1 the optimum lies between 50 and 53, and nothing yet shows a tour under 53 exists, since the lower bound is not a Hamiltonian cycle.
- **Where we differ.** Brute force gives a true optimum of **53** (and no arc can be beaten by a longer path, so revisiting does not help): a 52-minute tour is in fact impossible for a typical tourist.

**(d) 1 mark. Ask:** the visitor takes 58 minutes; evaluate the answers to (a) and (b).
- Scheme (S p20): E1 refers to a plausible reason for taking longer than the typical tourist, such as walking more slowly, so the model does not apply to this person.

**(e) 1 mark. Ask:** why the model may not apply in the evening.
- Scheme (S p21): E1 a plausible reason why times would differ: less traffic (shorter), or more pedestrians (longer).

**Carries forward:** both bounds into (c) and (d).
**Expected layout:** cycle and sum; tree and two arcs (drawn in the scheme). **Bare answer:** scheme silent.

**Printed defects:** none found.

## Coverage

Read as page images: `spec.pdf` p1, `AS.pdf` p1-2, `C.pdf` p1-22, `Cm.pdf` p1-24 (p1 blank apart from the footer; p2-21 schemes; p22-24 reports). Higher-resolution crops were viewed for the figures of C-6, C-8 and C-19. Nothing in this part is unread.

Entries with no examiner report: C-11 to C-17, C-22, C-23.
