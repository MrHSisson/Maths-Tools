# DB Networks: current exam record and specification

Status: built by one agent; not audited.

Sources: `spec.pdf` (A level, one page, printed page 28; 7367 PDF page 27), `AS.pdf` (AS Further Mathematics 7366, version 1.2, 11 January 2018, printed pages 21-22), `C.pdf` (questions, 22 pages), `Cm.pdf` (mark schemes and examiner reports, 24 pages). Page numbers below are PDF page numbers unless marked printed: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report.

Every entry was solved from the question pages before any scheme page was opened, by script (all nearest neighbour ties followed, all optimal spanning trees listed, all pairings of odd nodes, and the true shortest tour by brute force). Judgements are marked (J). Questions are described in our own words. People in questions are not named.

**Series, year and level:** neither `C.pdf` nor `Cm.pdf` prints a series, year or paper level on any page. No entry can be dated, or assigned to an AS or A level paper, from the pack. Weak clue, not a date (J): some schemes print assessment objective codes as `1.1b` (S p2-14) and others as `AO1.1b` (S p14-21).

**Scheme conventions:** `Cm.pdf` prints no general marking guidance and no key to its codes (M1, A1, B1, A1F, B1F, E1, E1F, R1, PI, CAO, CSO, FT, NB). Where an entry says "scheme silent", the page says nothing on that point. In particular no page states what a correct answer with no working earns, unless an entry says so.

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

**Valid alternatives:** none for the cycle or tree (no ties). Every start gives a different-sized bound (A 111, B 110, C 115, D 124, E 111, F 111; script), which this question does not ask. True shortest tour 108 (brute force): A B C E D F A.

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
- Equal weights occur (75, 95, 100) but all are used, so the tree is unique (script).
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
