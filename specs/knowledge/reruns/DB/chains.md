# DB Networks: exam chains

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

A chain is a set of asks that a real exam question put in a set order. Use these to build new exam-style questions.

- **Marks are guide marks from exam-style questions. They are not exam board backed.**
- The parts, their order and their marks come from current-specification questions (C-1 to C-23). Legacy questions (L1-1 to L1-60, L2-1 to L2-58) only show other styles. They never change the current order, wording or marks.
- "What each mark is for" follows that question's own mark scheme, in my words. M is for method, A for accuracy, B for a stand-alone result, E for an explanation and R for reasoning. F means the scheme follows through an earlier wrong value.
- Each chain has its own rules. Do not carry a rule from one chain to another.
- No series, year or level is printed on the papers, so "most recent" cannot be used to settle a difference. All five parts of the Networks specification are listed for both AS and A level.
- Where two groupings were possible I took the narrower one. This splits chains 2 to 4 (all find a least total from a table), 7 and 8 (both keep the largest arcs), 9 to 11 (all are closed routes over every arc) and 16 to 18 (all find both bounds). The one exception is chain 17, where two questions share the same three asks and the same marks but the claims are of different kinds.
- Two current entries, C-15 and C-18, are network flows (DC), and two legacy entries, L2-19 and L2-43, are graph theory (DA). They get no chain here. They are listed near the end.
- Weights are written as arc then number, so AB 16 means 16 between A and B.

## Contents

| Chain | Set-up | Current | Legacy | Total marks |
|---|---|---|---|---:|
| 1. Draw the minimum spanning tree, then its length | Drawn road network | C-2 | none | 4 |
| 2. Least cost of connecting everything, in one part | Part-filled table | C-21 | none | 5 |
| 3. Least total length, effect of a banned link | Table | C-3 | L2-47 | 5 |
| 4. Least total cost, why the real cost differs, effect of a banned link | Table | C-16 | none | 7 |
| 5. Which connections, least total time, one limitation | Drawn network | C-5 | none | 4 |
| 6. Why that many links, least total, adapt it for a free link | Table with gaps | C-14 | none | 7 |
| 7. Keep the greatest length, total, cost of removing the rest, criticise the model | Drawn network | C-7 | none | 7 |
| 8. Greatest yield, estimate it, why it may differ, effect of a lost link | Drawn network | C-12 | none | 8 |
| 9. Is there enough fuel to cover every road? | Drawn network, total given | C-6 | none | 6 |
| 10. Shortest walk along every street, then check a regulation | Drawn network, total given | C-10 | none | 6 |
| 11. Least time to walk every street, why the real time may differ | Drawn network, no total | C-20 | none | 6 |
| 12. Explain missing entries, least time along every pathway | Table with gaps, no total | C-22 | none | 5 |
| 13. Earliest finishing time, then relax the start and finish | Drawn network, total given | C-8 | none | 8 |
| 14. Least closed length, least open length, why prefer the closed one | Drawn design, total given | C-11 | L1-11, L1-17, L1-34, L1-44 | 7 |
| 15. Choose the best pair of bounds | Tick one of four | C-4 | none | 1 |
| 16. Upper bound, lower bound | Table | C-9 | L1-23 | 5 |
| 17. Upper bound, lower bound, judge a claim | Table | C-1, C-17 | L1-5, L1-54 | 6 |
| 18. Both bounds, comment on a target time, evaluate against a real time, criticise the model | Drawn complete network | C-23 | none | 8 |
| 19. Upper bound for a total time, effect of a closed road | Drawn network, not complete | C-13 | none | 7 |
| 20. Least time over every path, both bounds, compare two people, an assumption | Drawn network, total given | C-19 | none | 13 |

---

## 1. Draw the minimum spanning tree, then its length

**Set-up.** A drawn network of roads joins seven villages A to G. Weights are miles. No algorithm is named. This chain rests on one question.

**Weights (C-2).** AB 15, AC 12, AF 20, BC 14, BE 24, BF 18, CD 22, CE 13, DE 8, DG 23, EF 30, EG 19.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Road network above. Draw the spanning tree of least total length | 3 | M1: a tree with every vertex labelled and at least four correct edges. M1: a spanning tree with every vertex labelled and exactly 6 edges. A1: the fully correct tree, labelled (AC, BC, CE, DE, BF, EG) | C-2(a) |
| (b) | Find the total length of the tree drawn in (a) | 1 | B1F: the correct total for their tree (84 miles) | C-2(b) |

**This chain's own requirements**
- C-2(a): the marks are for the drawing. No order of choosing the edges is asked for, and all three marks need labels.
- C-2(b): follows through their tree. Missing units are condoned.
- C-2(a): the report says a common mistake was AB (15) in place of BC (14), which often still scored 2.

**Other current forms.** None.

**Legacy variations.** None. The legacy questions that draw a tree and total it all name Prim or Kruskal, or give marks for the order (see Legacy-only styles).

## 2. Least cost of connecting everything, in one part

**Set-up.** A rainwater collection site R is to be joined by pipes to five other sites, directly or not. A part-filled From/To table gives nine possible routes in metres. Pipe costs 60p a metre. No algorithm is named and there are no parts. This chain rests on one question.

**Weights (C-21).** RH 840, RG 810, RK 520, RC 370, CG 680, CK 610, DH 480, DG 310, GH 150. C to H has a dash.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Nine possible routes in metres, 60p a metre, no need to join a site directly to R. Find the least cost of connecting all the sites to R. Full justification is asked for | 5 | M1: sets up the model and finds one correct weight. M1: at least 4 correct weights, and no more than 5 given. A1: the correct minimum spanning tree (RC, RK, CG, DG, GH), clearly stated to be one, or clear evidence of Kruskal or Prim. A1: total 2030 m, correct answer only (may be implied). A1F: their total turned into a cost with a consistent unit (£1218) | C-21 |

**This chain's own requirements**
- C-21: the third mark needs the words "minimum spanning tree" or a visible algorithm. The report says some lost marks for not being clear about which algorithm they used.
- C-21: a second-mark answer must not list more than five weights.
- C-21: the report calls this an unscaffolded, new-style question.

**Other current forms.** Chain 4 also finds a least cost, but goes on to two more parts.

**Legacy variations.** None.

## 3. Least total length, effect of a banned link

**Set-up.** Five districts are to be joined by sewer pipes, directly or not, using the least total length. A full table gives the possible pipe lengths in miles. No algorithm is named. This chain rests on one current question.

**Weights (C-3).** BH 3.3, BL 4.0, BN 2.9, BU 2.7, HL 3.6, HN 1.3, HU 1.7, LN 3.4, LU 4.3, NU 1.4.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above, every district joined directly or not. Find the least total length of pipe | 3 | M1: at least two correct arcs. A1: the four correct arcs (BU, NU, HN, LN). A1: 8.8 miles, with units | C-3(a) |
| (b) | H and U can no longer be joined directly. Explain the effect, if any, on the answer to (a) | 2 | E1F: HU is not in their tree, or H and U are not directly joined in it. E1: the least length does not change. Both need a tree with at least three correct arcs | C-3(b) |

**This chain's own requirements**
- C-3(a): the last mark needs the units. The report names missing units as a loss.
- C-3(b): the banned link is not in the tree, so nothing changes. Choose the link with care: H to U is short (1.7) and would have made a cycle with HN and NU.
- C-3(b): the report says the main loss was imprecise language.

**Other current forms.** Chain 4 has the same last ask with 2 marks, after a cost.

**Legacy variations.** L2-47 has the same two asks, but names Prim's algorithm and its starting point, gives five marks for the first part, and bans a link that is in the tree.
- (a) [5]: a full table of pipeline lengths in miles between six stations. Use Prim's algorithm from A to find the least total length to keep open so that all stay linked. M1 and A1 for AC and AE, A1 for AD and BC, A1 for BF, B1 95.
- (b) [3]: BC is faulty and must not be used. By how much does the least total go up? M1 keeps AC, AE and AD, then A1 A1 for using AF and BF, an increase of 2.

## 4. Least total cost, why the real cost differs, effect of a banned link

**Set-up.** Six offices must be joined by telephone cable, directly or not, using the least total length. A full table gives lengths in metres. Cable costs £8 a metre to install. No algorithm is named. This chain rests on one question.

**Weights (C-16).** Offices E, H, R, P, S, T. EH 27, ER 13, EP 35, ES 16, ET 24, HR 29, HP 30, HS 22, HT 24, RP 26, RS 23, RT 17, PS 20, PT 40, ST 21.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Table above, £8 a metre. Find the least total cost of installing the cable | 4 | M1: models it as a spanning tree by listing or drawing five labelled arcs (may be implied). M1: at least four correct arcs of the minimum tree (ER, ES, RT, PS, HS). A1: total length 88 m (may be implied by £704). A1F: turns their length into a cost, with its unit | C-16(a)(i) |
| (a)(ii) | Suggest why the total cost of the telephone network is likely to be different from (a)(i) | 1 | E1: a plausible reason in context, such as having to buy telephones | C-16(a)(ii) |
| (b) | E can no longer be joined directly to T. Explain the possible impact on the answer to (a)(i) | 2 | M1: E and T are not directly joined in their tree. A1: the cost does not change | C-16(b) |

**This chain's own requirements**
- C-16(a)(i): the £ sign is needed for the last mark. Initials are accepted for the offices.
- C-16(b): the banned link (24) is not in the tree, so nothing changes.
- There is no examiner report for C-16 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 5. Which connections, least total time, one limitation

**Set-up.** A drawn network shows a power supply X and nine car parks A to I. Each arc is a possible connection, and its weight is the hours needed to install it. Connections are installed one at a time. Each car park must be joined to X, directly or not. This chain rests on one question.

**Weights (C-5).** XA 100, XB 125, XC 150, AB 135, AD 75, AE 115, BC 135, BE 65, CE 125, CF 145, DE 100, DG 95, EF 145, EG 105, EH 165, EI 95, FI 45, GH 75, HI 105.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above, one connection at a time, least total time. Determine which connections to install | 2 | M1: sets up a minimum spanning tree with 9 arcs, at least 5 correct. A1: the correct tree (XA, AD, DG, GH, DE, BE, EI, FI, CE) | C-5(a)(i) |
| (a)(ii) | Find the least total time to install them | 1 | B1F: 775 hours, following through their tree | C-5(a)(ii) |
| (b) | After installation some car parks are only indirectly joined to X. Give one limitation of the installation | 1 | E1: a valid limitation in context, about how the network is connected, such as one failed connection cutting off more than one car park | C-5(b) |

**This chain's own requirements**
- C-5(a): it matters that connections go in one at a time. That is why the times are added.
- C-5(a)(i): the network has equal weights, but only one minimum tree.
- C-5(a)(ii): the report says leaving out "hours" lost the mark, as did having too few arcs.
- C-5(b): the report says answers about too little electricity, or a delay in the current, did not score.

**Other current forms.** None.

**Legacy variations.** None.

## 6. Why that many links, least total, adapt it for a free link

**Set-up.** A garden has seven statues A to G joined by paths, directly or not. Some paths are to be made wider. A table gives the number of trees to remove for each path, and a dash means no direct path. This chain rests on one question.

**Weights (C-14).** AB 4, AC 7, BC 6, BD 2, BE 3, CE 3, CG 4, DE 4, DF 5, EF 3, EG 7, FG 6.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Seven statues. State why six is the least number of paths to widen | 2 | B1: uses a model to explore the least number. E1: explains that every statue must still be connected, and reasons that the least number is 6 | C-14(a) |
| (b) | Table above. Find the least number of trees to remove. Full justification is asked for | 3 | M1: uses a model, such as a clear attempt at Prim's algorithm in the table (may be implied). A1: the correct arcs (AB, BD, BE, CE, EF, CG). A1: the correct total, 19, fully justified by a minimum spanning tree algorithm | C-14(b) |
| (c) | One new wide path can be built with no trees removed, either A to D or A to F. Explain how the answer to (b) can be adapted to find the new least number | 2 | M1: considers the weights of the tree arcs at A, D and F. A1: explains that AB should not be used, as the arc with the largest weight | C-14(c) |

**This chain's own requirements**
- C-14(b): the last mark needs the algorithm shown as well as the total.
- C-14(b): CE and EF are equal and can be chosen in either order. The tree is the same.
- C-14(c): the scheme does not ask for the new total, which is 15 with either new path.
- C-14(c): the scheme says AB is the largest of all the arcs at A, D and F. That is true only of the arcs in the tree. A sounder reason is that the new path makes a cycle, and AB is the largest tree arc on it (J).
- C-14(a): the scheme's own example joins one statue to all the others. That shows six is enough, not that fewer is impossible. A sounder reason is that connecting seven vertices needs at least six edges (J).
- There is no examiner report for C-14 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 7. Keep the greatest length, total, cost of removing the rest, criticise the model

**Set-up.** A drawn network shows a site entrance E and eight wind turbines S to Z, joined by 17 access tracks with lengths in metres. Eight tracks are kept, so that every turbine can be reached from E, directly or not. The other nine are removed. This chain rests on one question.

**Weights (C-7).** ST 870, SE 960, TU 910, TV 750, TE 1000, UV 880, UW 680, UX 900, VW 780, VZ 790, VE 990, WX 820, WY 850, WZ 810, XY 890, YZ 800, EZ 920.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above, eight tracks kept, every turbine reachable from E. **Maximise** the length kept. Determine which tracks to keep | 2 | M1: sets up a maximum spanning tree by listing 8 arcs, at least 4 correct. A1: the 8 correct arcs (TE, VE, SE, EZ, TU, UX, XY, WY) | C-7(a)(i) |
| (a)(ii) | Find the total length of the eight tracks | 2 | M1: adds the 8 weights from their model. A1F: the correct length with units from their model (7420 m) | C-7(a)(ii) |
| (b) | All 17 tracks total 14.6 km, and removing all of them would cost £87 600. Use (a)(ii) to estimate the cost of removing the other nine | 2 | M1: uses an average cost. A1F: the correct estimate with units for their length (£43 080) | C-7(b) |
| (c) | Comment on why the modelling in (b) may not give an accurate estimate | 1 | B1: a limitation of using an average cost per unit length, such as cost not being proportional to length | C-7(c) |

**This chain's own requirements**
- C-7(a)(i): "maximise" is printed in bold. The report names two errors together as by far the most common mistake: minimising, or including an incorrect arc.
- C-7(b): the network is in metres and the total in kilometres, so a change of units is needed.
- C-7(b): the report says some gave the cost of the tracks kept.
- C-7(c): the comment must be about the model in (b). The report says about half scored.

**Other current forms.** None.

**Legacy variations.** None. No legacy question asks for a maximum spanning tree.

## 8. Greatest yield, estimate it, why it may differ, effect of a lost link

**Set-up.** A drawn network shows a mine entrance X and eight ventilation shafts A to H. Each arc is a possible tunnel, and its weight is the estimated tonnes of metal in it. Only 8 tunnels can be made, and every shaft must be reachable from X. This chain rests on one question.

**Weights (C-12).** AB 2.5, AD 3.0, AX 2.5, BC 3.5, BD 2.0, BE 3.0, BX 3.0, CE 2.0, CF 2.5, CH 2.0, CX 2.0, DE 4.0, DG 2.0, EF 2.0, EG 4.5, FH 2.0, GH 5.5.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above, 8 tunnels, every shaft reachable from X. **Maximise** the metal. Determine which tunnels to use | 2 | M1: sets up a maximum spanning tree by listing at least 4 correct labelled arcs. A1: the 8 correct arcs (BX, BC, BE, EG, GH, DE, AD, CF) | C-12(a)(i) |
| (a)(ii) | Estimate the greatest amount of metal | 2 | M1: adds the 8 weights from their model. A1F: the correct estimate with units from their model (29 tonnes) | C-12(a)(ii) |
| (b) | Comment on why the greatest amount may be different from (a)(ii) | 2 | E1: the values used are estimates. E1: the true greatest amount may be more or less | C-12(b) |
| (c) | The tunnel CF cannot be drilled. Determine the effect, if any, on (a)(i) and (a)(ii) | 2 | M1: evaluates removing CF from their model. A1: the estimate falls by 0.5 to 28.5 tonnes, correct answer only | C-12(c) |

**This chain's own requirements**
- C-12(b): two separate points are needed. Saying only that the weights are estimates earns one.
- C-12(c): here the lost link **is** in the tree, so the answer changes. EF or HF can replace it.
- C-12(c): missing units are condoned here, but (a)(ii) needs them.
- C-12(c): the scheme's solution gives EF and HF a weight of 3.0. The network shows 2.0, and only 2.0 gives 28.5.
- There is no examiner report for C-12 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 9. Is there enough fuel to cover every road?

**Set-up.** A drawn network of 30 village roads with 16 junctions A to P. Weights are miles. A van must use every road at least once. There are no parts. This chain rests on one question.

**Weights (C-6).** AB 1.2, AE 1.2, AF 1.4, BC 0.7, BF 0.9, BG 1.5, CD 0.9, CG 1.1, CH 1.6, DH 0.9, EF 1.0, EI 0.8, EJ 1.5, FG 1.6, FJ 1.0, FK 1.4, GH 0.8, GL 0.8, HL 0.9, IJ 0.9, IM 0.6, IN 1.0, JK 1.0, JN 1.0, KL 0.6, KO 1.1, LP 1.1, MN 0.8, NO 1.0, OP 1.1.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | All roads total 31.4 miles. The van starts and finishes at the same junction, has 4.5 litres of fuel, and uses 1 litre for 7.8 miles on average. No fuel is used while stopped. Determine whether it has enough. Full justification is asked for | 6 | M1: sees a route inspection problem and names the odd nodes A, G, J, O (may be implied). M1: at least one correct total for a pairing. A1: all three correct totals (4.7, 4.9, 6.3). B1F: their least total distance (36.1 miles), or the greatest distance on 4.5 litres (35.1 miles). B1F: the least fuel needed (4.63 litres), or compares their route with 35.1 miles. E1F: concludes that there is not enough fuel to make every delivery and get back | C-6 |

**This chain's own requirements**
- C-6: litres or miles can be compared. Both are in the scheme.
- C-6: all three pairing totals are needed for the A1.
- C-6: the report says by far the most common loss was 4.0 for A to O in place of 3.9. A network with two routes that are nearly equal tests this.
- C-6: the report says some tried to find an Eulerian cycle after finding the odd nodes.

**Other current forms.** None.

**Legacy variations.** None. Legacy closed-route questions stop at the length, or add other asks (see Legacy-only styles).

## 10. Shortest walk along every street, then check a regulation

**Set-up.** A drawn network of 21 village streets with junctions A to Q. Weights are metres. Street lights are on one side of each street only. A worker walks every street at least once to count the lights. This chain rests on one question.

**Weights (C-10).** AB 150, AC 50, CD 25, CJ 50, CM 175, DE 150, DI 75, EF 200, FG 125, GH 100, HI 125, HM 75, JK 125, JL 100, KL 100, LM 150, LQ 75, MN 150, NO 100, OP 75, PQ 75.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | All streets total 2250 m. The worker starts and finishes at the same junction, and the shortest possible walk is x metres. Find x. Full justification is asked for | 4 | M1: sees a route inspection problem and names the odd nodes B, D, H, J (may be implied). M1: at least five correct shortest distances between odd nodes. A1: the correct shortest distance for the correct pairing (450). A1F: x from their pairing (2700) | C-10(a) |
| (b) | The mean distance along a street between neighbouring lights must be less than 25 m. The worker counted 91 different lights. Determine whether the village meets this | 2 | E1: uses the total length of the streets, or finds the least number of lights needed. R1: compares two comparable values and concludes that the village meets the regulation | C-10(b) |

**This chain's own requirements**
- C-10(b): use the 2250 m of streets, not the walk. The report says using x was the most common error.
- C-10(b): the comparison and the conclusion must both be clear, here 24.7 < 25.
- C-10(a): two pairings tie at 500, and neither is the least.
- C-10(a): B is a dead end, so it is an odd node.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L1-30 and L1-51 ask only for a closed route like (a) (see Legacy-only styles).

## 11. Least time to walk every street, why the real time may differ

**Set-up.** A drawn network of 12 town streets with corners A to J. Weights are metres. Parking bays are on one side of each street only. A traffic warden walks every street at least once. The total length is not given. This chain rests on one question.

**Weights (C-20).** AB 110, AE 60, BC 160, BF 60, CD 75, CG 75, DH 65, EF 110, FI 75, GH 80, GJ 60, IJ 160.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | The warden starts and finishes at the same corner and walks at an average of 4.8 km/h when not issuing fines. Find the shortest possible time, to the nearest minute. Full justification is asked for | 5 | M1: sees a route inspection problem and names the odd nodes B, C, F, G (may be implied). A1: all three correct totals (455, 135, 455). B1: total length of the streets (1090 m). M1: their least total distance (1225 m). A1: 15 minutes, correct answer only | C-20(a) |
| (b) | Explain why the actual time to walk every street may be different from (a) | 1 | E1: a plausible reason and what it does to the time, such as stopping to issue a fine, which makes it longer | C-20(b) |

**This chain's own requirements**
- C-20(a): the street total is not printed, and finding it has its own mark.
- C-20(a): missing units are condoned. The answer must be to the nearest minute (15.3 rounds to 15).
- C-20(b): the reason alone is not enough. The effect on the time is needed too.

**Other current forms.** None.

**Legacy variations.** None.

## 12. Explain missing entries, least time along every pathway

**Set-up.** A table gives the lengths, in miles, of possible cable pathways between five districts. Two entries are marked *** instead of a number. All the pathways run beside cycle tracks. The total is not given and no network is drawn. This chain rests on one question.

**Weights (C-22).** BG 2.5, BO 4.3, BU 4.8, GH 3.1, GU 5.9, HO 6.7, HU 7.8, OU 2.1. B to H and G to O are marked ***.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above. Give a possible reason, in context, for the entries marked *** | 1 | E1: a plausible reason in context, such as there being no cycle path between the two districts | C-22(a) |
| (b) | An engineer cycles along every pathway, starting and finishing in the same district, at an average of 12 mph. Find the least time in minutes | 4 | M1: sees a route inspection problem and names the odd nodes B, G, H, O (may be implied). M1: at least four correct shortest distances between odd nodes, or correct values for the two *** entries (5.6 and 6.8) with clear reasoning. A1: least total distance, 44.6 miles, correct answer only. A1F: 223 minutes, from their distance at 12 mph | C-22(b) |

**This chain's own requirements**
- C-22(b): the network has to be read from the table, and the total (37.2 miles) has to be found. It has no mark of its own.
- C-22(b): two of the shortest distances go through a third district. These are the two *** entries.
- C-22(b): full justification is not asked for.
- There is no examiner report for C-22 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 13. Earliest finishing time, then relax the start and finish

**Set-up.** A drawn network of 30 estate roads with 17 junctions A to Q. Weights are metres. A gritter truck must use every road at least once. Two separate roads join E and F. This chain rests on one question.

**Weights (C-8).** AB 250, AE 150, BC 400, BF 250, BG 500, CD 300, CG 250, DH 350, EF 300, EF 300 (second road), EI 350, FG 400, FI 350, FJ 300, GH 325, GK 300, GL 400, HL 150, IJ 350, IN 250, IO 350, JK 200, JO 300, KL 400, KP 300, LQ 250, MO 300, MP 300, NO 250, PQ 300.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | All roads total 9175 m. The truck starts and finishes at the same junction, sets off at 7:00 pm, and averages 5 metres per second. Find the earliest finishing time to the nearest minute. Full justification is asked for | 6 | M1: sees a route inspection problem and names the odd nodes C, H, I, P (may be implied). M1: at least one correct total for a pairing. A1: all three correct totals (1425, 1700, 1925). M1: their least total distance (10 600 m). M1: their least time from that distance. A1: 7:35 pm or 7:36 pm, with "pm" | C-8(a) |
| (b) | Explain how a refinement to the requirement that the truck starts and finishes at the same junction could reduce the time | 2 | E1: start at one odd node and finish at another (may be implied by naming two of the four), or make the network semi-Eulerian. E1: less distance is travelled, so it takes less time | C-8(b) |

**This chain's own requirements**
- C-8(a): "pm" is needed for the last mark. The report names leaving it out as a common loss.
- C-8(a): the time is 35 min 20 s. The scheme's solution prints 7:36 pm and allows 7:35 pm, which is the nearest minute. In a new question use 7:35, or ask for the first whole minute by which the job is done if 7:36 is wanted (J).
- C-8(b): only an explanation is asked for. No new length or choice of ends is needed.
- C-8(b): the report says the second mark needs a clear statement that the distance is less.
- C-8: the scheme's solution calls the truck a traffic warden. That is a slip.

**Other current forms.** Chain 14 also relaxes the start and finish, but asks for the new length.

**Legacy variations.** None.

## 14. Least closed length, least open length, why prefer the closed one

**Set-up.** A drawn pendant design with nodes A to I, bent from one uncut strand of wire. Lengths are in millimetres. Some sections need a double length of wire. This chain rests on one current question.

**Weights (C-11).** A loop at B 8, AB 15, BC 15, AD 15, CD 15, AE 10, CF 10, DE 18, DF 18, EG 12, FI 12, EH 20, FH 20, GH 13, HI 13, GI 26.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | The lengths add to 240 mm. The strand starts and finishes at B. Find its least length. Full justification is asked for | 4 | M1: sees a route inspection problem and names the four odd nodes (A, C, G, I). M1: at least four correct shortest distances between odd nodes. A1: the correct least pairing from the three (44). A1: 284 mm, from correct working only | C-11(a) |
| (b) | Another pendant of the same design, with no start or finish stated. Find the least possible length | 2 | M1: makes the model semi-Eulerian by choosing suitable start and end nodes (may be implied). A1: 262 mm | C-11(b) |
| (c) | From the differences between the two pendants, state one reason for preferring the one in (a) | 1 | B1: a plausible reason for starting at B, such as the pendant being symmetrical | C-11(c) |

**This chain's own requirements**
- C-11(a) and (b): missing or wrong units are condoned.
- C-11(b): the question does not say that the start and finish can differ. Students have to see it.
- C-11(b): A to G and C to I are equally cheap (22), so the ends can be C and I, or A and G. The scheme shows A and G.
- C-11(a): the loop adds 2 to the degree of B, so B stays even.
- There is no examiner report for C-11 in our copy.

**Other current forms.** Chain 13 asks only for an explanation of the change.

**Legacy variations.** These four have the closed length and the free-ended length, in that order. Each adds a part with fixed ends in between, and one asking which ends to use. None asks why the closed one is preferred.
- **L1-11**: streets, 2430 m in total. (a) [5] round trip from B: M1 three sets of pairs, A2 three correct totals (A1 for two), m1 2430 plus their smallest, A1 2810 from correct working. (b) [1] start at H, finish at B: B1F 2770 (2430 plus their DF). (c)(i) [1] start and finish anywhere: B1F 2610 (2430 plus their least; needs the M1 of (a)). (c)(ii) [1] the possible starting points: B1 B and F only.
- **L1-17**: roads with some pairs of parallel roads, 150 km in total. (a) [5] from A back to A: M1 three sets of pairs in letters, A2,1 totals (A1 for two; 26 + 24 may be left unadded if called too big), m1 150 plus their smallest (may be implied), A1 182 from correct working. (b) [2] start at A, finish at C: M1 repeat FD (may be implied), A1 168; 168 unsupported scores 2 of 2. (c)(i) [2] start and finish anywhere: M1 repeat AF (may be implied), A1 160; 160 unsupported scores 2 of 2. (c)(ii) [1] the possible starting points: B1 C and D, both and only these.
- **L1-34**: estate roads, 1920 m in total. (a) [6] from A back to A: M1 the odd nodes A, B, C, D (may be implied, but all four mentioned), m1 three pairings, A2,1 totals (A1 for two), A1F repeat AD and BC (their shortest pairing; may be implied by adding 530 or by the paths listed in a route), B1 2450. (b) [2] start at A, finish at D: E1 repeat BC (may be implied by the path in a route, adding 270 or 2450 − 260), B1 2190; with no evidence 2190 scores the B1 only. (c)(i) [2] start and finish anywhere: E1 repeat AD (may be implied by the path in a route, adding 260 or 2450 − 270), B1 2180; with no evidence 2180 scores the B1 only. (c)(ii) [1] the possible starting points: B1 B and C (start B, finish C or reverse condoned).
- **L1-44**: roads with some pairs of parallel roads, 164 miles in total. (a) [6] from A back to A: B1 the odd nodes A, C, D, F (may be implied), M1 pairing, A2,1 totals, B1 repeat AC and DF (may be implied), B1 204. (b) [2] start at A, finish at C: B1 repeat DF (or subtract AC), B1 186. (c)(i) [2] start and finish anywhere: B1 repeat AF, B1 176. (c)(ii) [1] the possible starting villages: B1 C and D (may be given as the ends of a route).

## 15. Choose the best pair of bounds

**Set-up.** Two correct lower bounds and two correct upper bounds for a travelling salesperson problem. No network is given. Tick one of four pairs. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Lower bounds 15 and 19, upper bounds 48 and 51, all correct. Choose the best lower bound and the best upper bound, from the four possible pairs | 1 | B1: ticks 19 and 48 | C-4 |

**This chain's own requirements**
- C-4: the four choices are all the ways to pair one lower bound with one upper bound.
- C-4: the report says just over 80% were correct.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L1-31(a) and L1-43(a) open with the same idea from longer lists, for 1 mark each bound (see Legacy-only styles).

## 16. Upper bound, lower bound

**Set-up.** A full table gives distances in miles between a bakery D and four shops A, B, C and E. A baker makes all four deliveries. This chain rests on one current question.

**Weights (C-9).** AB 9.1, AC 10.0, AD 12.3, AE 17.1, BC 15.5, BD 17.8, BE 22.7, CD 2.4, CE 7.6, DE 8.0.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above. The least total distance, starting and finishing at D, is x miles. Use the nearest neighbour algorithm from D to find an upper bound for x | 2 | M1: the first two arcs of the correct cycle, which is D C E A B D (may be implied by 2.4 + 7.6). A1: 54.0, with 54 accepted | C-9(a) |
| (b) | By deleting A, find a lower bound for x | 3 | M1: at least 2 arcs of the minimum spanning tree. A1: the tree on B, C, D, E (CD, CE, BC). B1F: their tree plus the two shortest arcs from A (44.6) | C-9(b) |

**This chain's own requirements**
- C-9(b): the deleted place is not the start. The report says some ran nearest neighbour again without A.
- C-9(b): the report says the best answers kept the tree and the two arcs from A apart.

**Other current forms.** Chains 17 and 18 have the same first two asks and go on.

**Legacy variations.** L1-23 has the same two asks in the same order, with one short part between them.
- **L1-23**: a full table of times in seconds between six shops. All are visited before returning to the starting point. (a) [4] nearest neighbour from S for an upper bound: M1 a tour from any start, m1 every place once, A1 correct order, B1 450; if worked on a matrix, the order of selection must be shown. (b) [1] a tour starting at N with the same total: B1F the same cycle read from N, or its reverse; needs both method marks in (a). (c) [5] delete S for a lower bound: M1 a spanning tree plus two arcs from S, as arcs or a diagram and not just numbers (doubling the shortest arc is condoned for this mark), B1 a tree with four arcs, which may include S, A1 the minimum tree, A1F the two different shortest arcs from their deleted vertex (not one arc doubled), A1 425; 425 without the M1 scores 2 of the 5.

## 17. Upper bound, lower bound, judge a claim

**Set-up.** A full table gives the distances in miles between places. A round trip starts and finishes at a named place and visits all the others. Someone then makes a claim about the least distance.

**Weights (C-1).** AB 16, AC 19, AD 22, AE 24, AF 18, BC 17, BD 14, BE 28, BF 23, CD 30, CE 21, CF 27, DE 15, DF 21, EF 25.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above of shortest distances between six towns. Each is visited at least once, starting and finishing at A, with the least total distance. Use the nearest neighbour algorithm from A to find an upper bound | 2 | M1: the first two arcs of the correct cycle, which is A B D E C F A. A1: 111 | C-1(a) |
| (b) | By deleting A, find a lower bound | 3 | M1: exactly four arcs, at least two of them in the minimum spanning tree. A1: 67 for the tree (BD, DE, BC, DF). A1F: 101, following through the total of their spanning tree | C-1(b) |
| (c) | The claim is that the tour can be done in less than 100 miles. Comment on whether it is valid | 1 | E1F: compares their lower bound with 100 and comments on the claim | C-1(c) |

**This chain's own requirements**
- C-1: missing units are condoned in (a) and (b).
- C-1(a): the report says some left out the return to A, and some built a spanning tree.
- C-1(b): the report says the most common loss was a wrong arc in the tree.
- C-1(c): the lower bound settles it. 101 is more than 100, so the claim is wrong.

**Other current forms.** C-17 has the same three asks and the same marks. Its marks are split differently in (b), and its claim cannot be settled from the bounds.

**Weights (C-17).** Depot O and locations A to F. OA 18, OB 17, OC 15, OD 16, OE 19, OF 30, AB 29, AC 20, AD 25, AE 35, AF 21, BC 26, BD 30, BE 16, BF 14, CD 28, CE 31, CF 27, DE 34, DF 24, EF 28.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above. The least total distance to make all six deliveries, starting and finishing at the depot, is L miles. Use the nearest neighbour algorithm from the depot to find an upper bound for L | 2 | M1: the correct cycle, O C A F B E D O (the return to the depot may be missing). A1: 136 | C-17(a) |
| (b) | By deleting the depot, find a lower bound for L | 3 | B1: a minimum spanning tree on A to F (may be implied by 95). M1: the two least arcs at the depot (may be implied by 31, or by 15 and 16). A1F: their tree plus the two correct arcs (126) | C-17(b) |
| (c) | A round of 134 miles has been driven, and is claimed to be the least possible. Comment on the claim | 1 | B1F: 134 is an upper bound that might be improved, or the claim may be right but more information is needed | C-17(c) |

- C-17(c): the claimed distance lies between the two bounds, so they cannot settle it. The true least round is 133, which the question does not expect students to know.
- There is no examiner report for C-17 in our copy.

**Legacy variations.** Both have this chain's three asks in this order, after two short parts on a given tour. In both, the claim is a time below the lower bound, as in C-1.
- **L1-5**: a full table of times in minutes between six places, round trip from A. (a) [1] time for the tour ABCDEFA: B1 103. (b) [2] why that is an upper bound: E1 it is a tour, E1 it may be improved. (c) [4] nearest neighbour from A: M1 a tour from A through at least four other places, m1 every place, A1 correct order, A1 102 from correct working; if M0, 102 still scores SC2. (d) [4] delete A for a lower bound: M1 a spanning tree plus two named arcs from A (arcs, not just lengths, listed or drawn), A1 the tree, A1 the two arcs, A1 77 from correct working; if M0, 77 still scores SC2. (e) [1] why 75 minutes cannot be right: E1 the least time is at least 77, following through their bound if it is above 75.
- **L1-54**: a full table of times in minutes between five places, starting and finishing at A. (a) [1] time for ABCDEA: B1 33. (b) [2] why that is an upper bound: E1 a tour, E1 it may be improved. (c) [4] nearest neighbour from A: M1 a tour, M1 every place, A1 correct order, B1 25. (d) [4] delete A for a lower bound: M1 a spanning tree with three arcs, A1 15, M1 adds the two arcs 3 and 7, A1 25. (e) [1] why 20 minutes is impossible: E1 it is below a lower bound. The scheme also prints 21, from using the shortest arc twice. Do not copy that.

## 18. Both bounds, comment on a target time, evaluate against a real time, criticise the model

**Set-up.** A drawn network joins every pair of five city monuments A to E. Weights are the minutes a typical tourist takes to walk between them on a busy weekday morning. One visitor will walk to all of them and return to the start. This chain rests on one question.

**Weights (C-23).** AB 15, AC 10, AD 16, AE 19, BC 13, BD 12, BE 11, CD 8, CE 15, DE 9.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network above. Use the nearest neighbour algorithm from A to find an upper bound for the least time for the tour | 2 | M1: the correct cycle, A C D E B A. A1: 53 | C-23(a) |
| (b) | By deleting B, find a lower bound for the least time | 3 | B1: a minimum spanning tree on A, C, D, E (or 27 seen). M1: the two shortest arcs at B. A1: the sum of their tree and the two arcs (50) | C-23(b) |
| (c) | The visitor wants to finish in 52 minutes. Use (a) and (b) to comment on whether this could be possible | 1 | R1: the best time lies between 50 and 53, and nothing yet shows a tour under 53 exists, as the lower bound is not a Hamiltonian cycle | C-23(c) |
| (d) | The visitor takes 58 minutes. Evaluate the answers to (a) and (b) given this | 1 | E1: a plausible reason for taking longer than the typical tourist, such as walking more slowly | C-23(d) |
| (e) | Explain how this model for a typical tourist may not apply to walking in the evening | 1 | E1: a plausible reason why the times would be different in the evening, such as less traffic or more pedestrians | C-23(e) |

**This chain's own requirements**
- C-23(c): the target time lies between the two bounds. The mark needs the interval and the point that a tour is not known to exist.
- C-23(c): listing every tour shows that 53 is the least, so 52 is in fact impossible. The scheme only wants what the bounds show.
- C-23(b): the deleted place is not the start.
- C-23(d) and (e): the stem has to say who the times are for, and when. Both parts depend on it.
- C-23(e): the scheme accepts a reason for shorter or for longer times.
- There is no examiner report for C-23 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 19. Upper bound for a total time, effect of a closed road

**Set-up.** A drawn road network joins a refinery O and six service stations A to F. Not every pair is joined. Weights are miles. A tanker starts and finishes at O and delivers to all six. This chain rests on one question.

**Weights (C-13).** AB 13, AC 7, AE 14, BC 8, BF 15, BO 12, CD 11, CE 13, CF 12, DE 6, DF 6, EF 11, FO 10.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network above, 30 minutes at each of six stations, average driving speed 40 mph. The least total time, starting and finishing at O, is T minutes. Use the nearest neighbour algorithm from O to find an upper bound for T | 5 | M1: the correct cycle, O F D E C A B O (BO may be left out). A1: the correct distance, 67 miles (may be implied). A1F: the driving time from their distance, in minutes or hours (100.5 minutes). M1: the time for all six deliveries, in minutes or hours (180 minutes, may be implied). A1: 280.5, correct answer only | C-13(a) |
| (b) | Tankers cannot use the road CE. State, with a reason, the effect on the answer to (a) | 2 | M1: CE was in the cycle and A is now the nearest to E, so AE is used instead. A1: the bound falls by 6, or becomes 274.5 | C-13(b) |

**This chain's own requirements**
- C-13(a): nearest neighbour is run straight on the network. No table of shortest distances is asked for.
- C-13(b): the closed road is in the cycle, and closing it makes the bound smaller. That can happen because nearest neighbour does not always find the best tour.
- C-13: when choosing new weights, check that nearest neighbour can always go on and can get back to the start (J).
- C-13: the scheme calls the refinery a depot, and the fuel biofuel. These are slips.
- There is no examiner report for C-13 in our copy.

**Other current forms.** None.

**Legacy variations.** None.

## 20. Least time over every path, both bounds, compare two people, an assumption

**Set-up.** A drawn nature reserve has its entrance at A, information signs at B to I, and 15 grass paths with lengths in metres. One person mows every path. Another visits every sign on foot. This chain rests on one question.

**Weights (C-19).** AB 45, AD 160, AE 210, AF 180, AG 60, AH 65, BC 50, BD 95, CD 60, DE 100, EF 90, FG 140, FI 75, GH 50, HI 85.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | All paths total 1465 m. The mower starts at A, covers every path and returns to A, at 7 km/h. Find the least possible time. Full justification is asked for | 5 | M1: sees a route inspection problem and names the odd nodes B, E, G, H (may be implied). M1: six distances between odd nodes, at least four correct (may be implied). A1: all three correct pairings (245, 355, 340). M1: uses their shortest pairing to find the total distance (1710 m). A1F: the least time from their distance, using 1465 (0.244 hours) | C-19(a) |
| (b)(i) | The walker visits every sign, starting and finishing at A. The minimum connector of the eight signs is 510 m. Determine a lower bound for the distance walked. Full justification is asked for | 2 | B1: the weights of the two shortest arcs from A (45 and 60). B1: 615 m | C-19(b)(i) |
| (b)(ii) | Use the nearest neighbour algorithm from A to determine an upper bound for the distance walked | 2 | M1: the correct cycle, A B C D E F I H G A (may be implied). A1: 615 m | C-19(b)(ii) |
| (c)(i) | The walker takes one minute at each sign and walks at an average of 5 km/h. Both people start at A at the same time. Use (a) and (b) to show that they return at about the same time. Full justification is asked for | 3 | R1: justifies the best distance, as both bounds are 615 m. M1: a correct time from their lower or upper bound (0.256 hours). A1: shows the two times are about the same, compared in consistent units | C-19(c)(i) |
| (c)(ii) | State an assumption used in (c)(i) | 1 | B1: a plausible assumption in context, such as both working at a constant rate with no breaks | C-19(c)(ii) |

**This chain's own requirements**
- C-19(a): the time can be left in hours. The report says missing units were condoned when the unit was clear.
- C-19(a): the report says a significant number slipped on E to H, most often with 275 instead of 250.
- C-19(b)(i): the minimum connector is given, so no tree is found. The report says the two arcs from A had to be seen, and that a common mistake was the two shortest in the whole network.
- C-19(b) and (c)(i): the two bounds have to be equal, or the first mark in (c)(i) cannot be earned as the scheme has it. The report says most lost it by not saying so.
- C-19(c)(ii): the report says many answers were not relevant. It names walking no extra distance from path to sign as a good one.
- C-19(a): the scheme's list of distances prints B to H as 195. That is B to E. B to H is 110.

**Other current forms.** None.

**Legacy variations.** None. L2-46 is the closest: every link, then nearest neighbour, a proof that the cycle is shortest, and times with delays (see Legacy-only styles).

## Legacy-only styles

No current question in our collection asks these in the same way. The number in square brackets is the mark for that part. A bullet gives the asks and the totals; the weights of every network and table are in the two legacy exam records under the same id. The legacy questions often name Prim or Kruskal and give marks for which arc comes third or fifth. No current question does either.

**Spanning tree by a named algorithm, its length and a drawing**
- **L1-2**: nine villages on a drawn network, in miles. (a) [7] Prim from A showing the order, state the length, draw the tree: M1 first three arcs (arcs, not lengths; no cycle), B1 eight arcs, A1 EF fifth, A1 all, B1 69.1, M1 a spanning tree drawn, A1 all correct with labels. (b) [2] the last arc if Prim starts at E, and at G: B1 GH, B1 EF. (c) [2] the first and last arcs Kruskal adds: B1 AB, B1 EH.
- **L1-4**: ten villages on a drawn network, in miles. (a) [7] Kruskal showing the order, state the length, draw the tree: M1 first three arcs (arcs, not lengths; no cycle), B1 nine arcs, A1 AD fifth, A1 all, B1 30.3, M1 a spanning tree drawn, A1 all correct with labels. (b) [2] the last arc if Prim starts at A, and at F: B1 FI, B1 DA.
- **L1-7**: seven villages on a drawn network, in miles. (a) [5] Kruskal: M1 first two arcs (arcs seen, not lengths; no cycle), A1 AD or CD third, A1 BE fifth, B1 six arcs, A1 all. (b) [1] length: B1 63. (c) [3] draw both minimum spanning trees: M1 a spanning tree with at least five arcs, A1 one correct, A1 the other on a separate diagram, both labelled.
- **L1-10**: two clusters joined by one road, in miles. (a)(i) [4] Prim from A showing the order: M1 at least six arcs with the first three correct (arcs, not lengths; no cycle), B1 eight arcs, A1 GI sixth, A1 all. (a)(ii) [1] length: B1 97. (a)(iii) [2] draw: M1 at least six arcs, A1 all correct with labels. (b) [2] the last arc if Prim starts at D, and at H: B1 IF, B1 AC.
- **L1-21**: ten towns on a drawn network, in minutes. (a) [6] Kruskal showing the order: M1 at least six arcs (not just lengths; no cycle) in ascending order, one slip condoned, B1 nine arcs, A1 IJ third, A1 AB fifth, A1 BF seventh, A1 all. (b) [1] length: B1 112. (c) [3] draw: M1 at least seven arcs, A1 nine arcs, A1 all correct with labels. (d) [1] the last arc if Prim starts at B: B1 CG.
- **L1-24**: eleven villages on a drawn network, in miles. (a) [6] Prim from G, working at each stage: M1 Prim from any vertex (not Kruskal or a path) with at least eight arcs, B1 ten arcs, A1 HJ third, A1 BE fourth, A1 AC eighth, A1 all. (b) [1] length: B1 117. (c) [3] draw: M1 at least eight arcs, A1 ten arcs, A1 all correct with labels (the tree may be shown in (a)).
- **L1-27**: (a)(i) [1] number of arcs in a minimum spanning tree with 10 vertices: B1 9. (a)(ii) [1] with n vertices: B1 n − 1. (b)(i) [5] Kruskal on a drawn network with 10 vertices: M1 at least seven arcs (not lengths alone; no cycle) in ascending order, A1 BC second, A1 JI fourth, B1 nine arcs (may be earned in (b)(iii)), A1 all. (b)(ii) [1] length: B1 117.5. (b)(iii) [2] draw: M1 at least seven arcs, A1 correct with labels.
- **L1-29**: ten bus stops to be joined by cable, in kilometres. (a) [5] Kruskal showing the order: B1 nine arcs, M1 the right algorithm, A1 AJ fourth, A1 HG sixth, A1 all. (b) [1] least length of cable: B1 20.7. (c) [2] draw: M1 a connected tree with at least seven arcs, A1 correct. (d) [2] the last arc if Prim starts at A: M1 for BC, DF or EF, A1 EF (or its length 2.4).
- **L1-32**: (a)(i) [1] number of arcs in a minimum spanning tree with 11 vertices: B1 10. (a)(ii) [1] with n vertices: B1 n − 1. (b) (parts done together or out of order condoned) (b)(i) [5] Prim from A on a drawn network in miles: M1 Prim, A1 BD third, A1 CF fourth, A1 all, B1 ten arcs. (b)(ii) [1] length: B1 155. (b)(iii) [2] draw: M1 at least eight arcs and no cycle (any cycle loses the M1), A1 correct with labels. Two trees are possible and both are accepted.
- **L1-35**: nine villages on a drawn network, in miles. (a) [5] Prim from A: B1 eight arcs, M1 the right algorithm, A1 AI third, A1 BD fourth, A1 all. (b) [1] length: B1 84. (c) [3] draw: M1 a minimum spanning tree, B1 eight arcs, A1 all correct with labels (DF or GF in place of EF accepted). (d) [1] how many other spanning trees have the same length: B1 2.
- **L1-39**: (a)(i) [1] number of arcs in a minimum spanning tree with 10 vertices: B1 9. (a)(ii) [1] with n vertices: B1 n − 1. (b)(i) [5] Kruskal on a drawn network in miles: B1 nine arcs, M1 the right algorithm, A1 starts with GI, A1 IJ fifth, A1 all. (b)(ii) [1] length: B1 89. (b)(iii) [2] draw: M1 nine arcs, A1 correct.
- **L1-42**: ten places on a drawn network, in kilometres. (a) [5] Prim from A: M1 the right algorithm, B1 nine arcs, A1 DC third, A1 DE fourth, B1 all. (b) [1] length: B1 58.
- **L1-46**: eleven villages on a drawn network, in miles. (a) [4] Prim from A. The printed marks for this part are garbled and list more than four, so do not copy them; they name the method, BE third, ten arcs and all correct. Beside the method mark is printed "SCA Kruskal's (no method)". (b) [1] length: B1 100. (c) [3] draw: M1 ten arcs, A2 with 1 off for each error. (d) [2] the seventh and eighth arcs Kruskal adds: B1 DF, B1 HI.
- **L1-50**: nine vertices on a drawn network. (a) [4] Kruskal showing the order: M1 the right algorithm, A1 HI second, A1 (the only note by it is "may be implied"), A1 all; a Prim answer scores at most 3 of 6 (B1 eight arcs, B1 107, B1 the tree). (b) [1] weight: B1 107. (c) [1] draw: B1F with eight arcs.
- **L1-53**: seven villages on a drawn network, in miles. (a) [4] Kruskal: M1 the right algorithm, A1 FG second, B1 six arcs, A1 all. (b) [1] length: B1 34. (c) [2] told there are two minimum spanning trees, draw both: B1, B1F.
- **L2-2**: eight towns on a drawn network, in miles. (a) [5] Prim from one town, working at each stage, and the length. The printed marks are out of line with their notes; they cover the right algorithm, seven arcs, YL second, all in the correct order, and 171; Kruskal or no method scores at most 3 of 6 for the question. (b) [1] draw: B1F.
- **L2-6**: ten towns on a drawn network, in miles. whole [6] Kruskal showing the order, draw the tree, state the length: M1 the right algorithm, A1 starts with FG, A1F DC and EG in either order, A1F AD and JI in either order, B1 36, B1 drawing; with no method at most 3 of 6 (a nine-arc tree of length 36).
- **L2-15**: eight towns on a drawn network, in miles. whole [6] Kruskal, working at each stage, and the length: M1 the right algorithm, A1 starts with BD, A1 FE second, A1 HG third, B1 the correct tree, B1 51.5; Prim or no method scores up to 4. The scheme prints the length as 5.15.
- **L2-23**: a distance chart for six towns, in miles. (a) [4] Kruskal, working at each stage: M1 the right algorithm, A1 the shortest arc first, A1 the third arc is not joined to the first two, A1 all correct. (b) [1] length: B1 62.
- **L2-28**: a full table for six towns, in miles. (a) [5] Prim, working at each stage: M1 the method, A1 BC, A1 BD or CD, A1 CE, A1 all correct. (b) [1] length: B1 33. (c) [1] why Prim is normally used rather than Kruskal when the information is in a table: E1 cycles are easier to spot.
- **L2-31**: a full table for six towns, in miles. (a) [4] Kruskal, working at each stage: M1 BD and BF, A1 evidence of the method, M1 AB, CF and BE, A1 leaves out DF; Prim or inspection 3 of 5. (b) [1] length: B1F 52.
- **L2-34**: (a) [1] number of arcs in a minimum spanning tree with n vertices: B1 n − 1. (b) [5] a cable network, in miles; Prim with a sketch at each stage: M1 Prim, A1 second sketch, A1F third, A1F fourth, A1 all correct. (c) [1] length: B1 15.

**Spanning tree, then a change to the network or a use of the tree**
- **L1-13**: nine villages on a drawn network, in miles. (a)(i) [4] Prim from E showing the order: M1 at least six arcs with the first two correct (arcs, not lengths or vertices; no cycle), B1 eight arcs, A1 AB third, A1 all. (a)(ii) [1] length: B1 61. (a)(iii) [2] draw: M1 connected with at least six arcs, A1 correct with labels. (b) [2] one village, B, can no longer be used; find the least length joining the other eight: M1 removes BA and BE and reconnects with one arc, or gives a seven-arc tree without B (list or diagram, followed through from their drawing), A1 59, which alone scores 2 of 2.
- **L1-15**: a full table of message costs in pence between eight people. (a)(i) [4] Prim from A showing the order: M1 at least five arcs with the first four correct (arcs, not lengths or vertices; no cycle), B1 seven arcs, A1 CD or ED fifth, A1 all. (a)(ii) [2] draw: M1 at least five arcs, connected, no cycle (CD or ED), A1 correct with labels. (a)(iii) [1] least cost: B1 75. (b) [2] person H leaves; find the least cost for the rest: M1 removes H's three arcs and reconnects, or gives a six-arc tree without H (list or diagram), A1 70, which alone scores 2 of 2.
- **L1-48**: eleven rides to be joined by cable, on a drawn network in metres. (a) [5] Prim from A: M1 the right algorithm, B1 ten arcs, A1 BD third, A1 CE fourth, A1 all. (b) [1] length: B1 335. (c) [3] draw: B1 ten arcs, M1 and A1 for the tree. (d) [2] the arc AE must be included; find the extra length: M1 adds AE and removes CE or CA, A1 5; 15 with no working scores M1 A0.
- **L2-37**: a full table of phone call costs in pence between seven friends; P has news for all the others. (a) [5] Prim on the table for the least cost: M1 PQ and PT, A1 TU, A1 ST, A1 QR and UV, B1 215 (also noted "for cao: B2"). (b) [2] draw: M1 A1F. (c) [2] Q can receive the message but not pass it on; find the new least cost: M1 keeps PQ but not QR, A1F uses SR, 220.
- **L2-40**: a full table of walking times in minutes between six points. (a) [5] Prim from A: M1 A1 AF, A1 EF, A1 DE and AB, A1 CF. (b) [2] draw: M1 A1 (times not needed until (c)). (c) [3] only the paths in the tree are open; show every point can be reached from every other in under an hour: M1 looks at the longest paths, A1 A1 for the values, all under 60.
- **L2-44**: a table of path lengths in metres between six attractions, with gaps where there is no path. (a) [5] least total length to clear so that all are linked, and which paths: M1 method, A1 AC, A1 AD and DF, A1 FE and FB, B1 630. (b) [2] draw: M1 A1F. (c) [3] two more paths to clear so that a round tour of all six is possible, and its length: M1 A1 for the two paths, B1 830 with BC and EB, or 820 with BC and DE.
- **L2-48**: a table of road lengths in miles between seven towns, with gaps. (a) [5] Prim, and the length: M1 A1 A1 A1 for the arcs (Prim implied by table working or order of choice), B1 34. (b) [2] tolls go on some roads, but any two towns must still be joined by toll-free roads; find the greatest length that can be tolled: M1 everything outside the tree, A1 83 (both marks may be earned by any sensible alternative approach). Three codes are printed for two marks. (c) [3] the road BG must also stay toll free; find the new greatest length: M1 the tree must include BG (subtracting 15 anywhere earns it), A1 BG replaces AG, B1 75 (all three marks may be earned by any sensible alternative approach).
- **L2-50**: a table of costs in pounds between eight offices, with gaps. (a) [2] draw the network on printed points: M1 A1. (b) [5] Kruskal for the least cost of passing information from A to all: M1 method, A1 BC, AC and AD, A1 BE and CF, A1 DG and GH, B1 69. (c)(i) [1] costs from C are halved, but not costs to C; how should the table change: B1 halve the four numbers in the row for C. (c)(ii) [4] adapt (b) for the new least cost from A: M1 uses AC as before (follow-through), A1 CB and CF, A1 CD replaces AD, B1 57.
- **L2-53**: a table of road lengths in miles between eight towns, with gaps. (a) [6] Prim from A to choose the roads to grit, and the total: M1 starts with AD, A1 AF, A1 FG, M1 deals with the arcs of length 7, M1 the rest (or a matrix method), total 45. Five codes are printed for six marks. (b) [3] draw the tree and find the distance from A to B in it: M1 A1 for the tree, B1F 21. (c) [3] adapt it so that every town is under 15 miles from A: B1 A to B is too long, M1 BD replaces BC, A1 one mile more.
- **L2-55**: a full table of phone call costs in pence between seven people; A has news for all the others. (a) [5] Prim, or any method, for the least cost: M1 method (may be implied by the order), A1 M1 A1 for the arcs, B1 £1.65. (b) [4] calls to and from A are now half price; without repeating the whole algorithm, say how the answer changes and find the new cost: M1 A1 AB replaces BE, M1 A1 £1.15 (only halving the values from (a) earns just the M1).
- **L2-20**: plants 1 m apart in rows 2 m apart, with the mains 5 m from the first plant. (a) [3] show that 365 plants, in seven rows of 50 and one of 15, need 376 m of pipe: M1 M1 for the lengths, A1 all correct. (b) [1] least length for 30 plants: B1 34. (c) [3] an expression for m rows of n plants: M1 along or between the rows, A1 the other, A1 mn + m + 3. (d) [2] x plants, a multiple of 60, in rows of 60; show the length is ax + b: M1 substitutes x/60 rows (or uses (c)), A1 61x/60 + 3. In (b) the answer 34 is one long row; the picture's own layout of 30 plants needs 38. A new question must fix the layout.

**Reasoning about possible spanning trees**
- **L1-25**: a connected graph with five vertices and eight arcs of lengths 8, 10, 10, 11, 13, 17, 17 and 18. (a) [2] the least possible length of a minimum spanning tree: M1 four arcs, A1 39. (b) [2] the greatest possible length: M1 8, 18 and two others, A1 60. (c) [3] draw a graph whose minimum spanning tree has length 53: M1 a connected graph with five vertices and every arc numbered, A1 a tree of 53 (8, 11, 17, 17 or 8, 10, 17, 18), A1 the other arcs placed without changing it. The answers 60 and 53 need repeated arcs and no loops, which the question does not say. A new question must say it.
- **L2-16**: (a) [1] number of arcs in a minimum spanning tree with four vertices: B1 3. (b)(i) [1] for a complete graph with n vertices: B1 n − 1. (b)(ii) [2] number of Hamiltonian cycles in it: M1 a factorial, A1 (n − 1)!. (c) [3] a connected graph has four vertices and arcs 4, 4.5, 5, 6.5, 7, 8 and 9; sketch one whose minimum spanning tree has length 17: marks for a connected graph, a tree of 17 and the other arcs placed correctly, with four codes printed for three marks. Two warnings: (b)(ii) counts a cycle and its reverse as two, and (c) needs repeated arcs, which the question does not say.
- **L2-25**: a connected graph with five vertices and arcs 7, 7, 7, 9, 11, 12, 13, 15 and 16. (a) [1] told what "fully connected" means, explain why this graph is not: E1 it would need 10 arcs. (b)(i) [1] the least possible length of a minimum spanning tree: B1 30. (b)(ii) [1] why that may not apply: E1 the three 7s may form a cycle. (b)(iii) [3] sketch a graph whose minimum spanning tree has length 34: M1 the 7s form a cycle, M1 A1 for 9 and 11 forming none.

**Closed route over every arc**
- **L1-1**: roads between nine villages, 118 miles in total. (a) [5] shortest route from A back to A: M1 three sets of pairs, A2,1 totals (A1 for two correct), m1 118 plus their smallest (may be implied), A1 155.2 from correct working, all three totals correct. (b) [2] how many times E and I are visited: B1 2, B1 2.
- **L1-6**: roads between twelve places, 134 minutes in total. (a) [6] least time from A back to A: M1 three sets of pairs, A1 A1 A1 for the three totals, m1 134 plus their smallest, A1 160, which needs the first five marks; if M0, 160 scores SC2. (b) [1] how many times B appears: B1 4.
- **L1-8**: a police beat, 224 minutes in total. (a) [5] least time from A back to A: M1 three sets of pairs, A2 totals, M1 224 plus their smallest (may be implied), A1 279 with the totals seen. (b) [1] how many times J appears: B1 3.
- **L1-14**: a newspaper round, 1215 m in total. (a) [1] why each street cannot be walked just once from A back to A: E1 there are odd vertices ("not Eulerian" condoned). (b) [5] shortest route: M1 three sets of pairs, A2,1 totals (A1 for two), M1 1215 plus their smallest (may be implied), A1 1515 from correct working. (c) [2] how many times F and H appear: B1 3, B1 2.
- **L1-22**: thirteen towns, 384 minutes in total. (a) [6] least time from M back to M: E1 the odd vertices, M1 three sets of pairs, A2,1 totals (A1 for two), A1F 384 plus their shortest (may be implied), B1 454; 454 with no working, or 454 with a route, scores 2 of 6, a route without 454 nothing. (b) [1] how many times F appears: B1 4. The network is missing from our copy, so none of this could be checked. Do not build from it.
- **L1-30**: eleven towns, 308 minutes in total, with the least time from D to H given as 40. whole [5] least time from A back to A: B1 the odd vertices (may be implied), M1 pairing, A2,1 totals, B1 348.
- **L1-40**: roads near a bus station, 2090 m in total. (a) [1] why each road cannot be used just once: E1 odd vertices. (b) [5] shortest route from A back to A: M1 pairing, A2,1 totals, E1 repeat AI and BC (may be implied), B1 2590. (c) [2] a statue stands at each of the nine other places; how many times is a statue passed: M1 a total from 16 to 21, A1 18.
- **L1-45**: roads to be gritted, 87 miles in total. (a) [1] why each road cannot be used just once: E1 odd vertices. (b) [6] find a shortest route from A back to A and its length: M1 pairing, A2,1 totals, E1 repeat AF and DI (may be implied), B1 114, B1 a correct route.
- **L1-51**: paths between houses, 725 seconds in total. whole [4] least time from N back to N: M1 the odd vertices, A1 the least pairing, 65, E1 no other pairing is quicker, B1 790.
- **L1-59**: streets in metres, no total given. (a)(i) [1] why each street cannot be used just once: E1 odd vertices. (a)(ii) [7] length of a shortest route from A back to A, and how many times each vertex is visited: M1 pairing, A2,1 totals, B1 repeat CGD and EF, M1 a tour, A1 the visits, B1F 1850. (b) [2] another estate has six odd vertices; how many ways can they be paired: M1 A1 for 15.
- **L2-9**: three drawn graphs. (a) [4] say whether each is Eulerian, with a reason: M1 looks at the degrees, B1 B1 B1 for no, no, yes. (b) [4] every arc has length 1; find the length of a shortest closed route from A for each: marks for repeats and for 12 and 12 (listing the routes allowed). The scheme does not print 9 for the first graph and its marks add to three, so do not copy them.
- **L2-13**: roads to be gritted, in miles, with no total given. (a)(i) [1] why each road cannot be used just once: E1 odd vertices; "Eulerian" alone is not enough. (a)(ii) [6] find a shortest route from A back to A and its length: M1 the odd vertices, A2 totals, M1 82 plus their least, A1F 95.5, B1 route. (b)(i) [1] number of ways to pair six odd vertices: B1 15. (b)(ii) [2] an expression for n odd vertices: M1 A1 (n − 1)(n − 3)(n − 5)… × 1.
- **L2-24**: a network with four vertices, all odd. (a) [2] list the ways to put them in two pairs: B2, or B1 for two. (b) [3] the sum of shortest distances for each pairing, and hence the length of a shortest route: B1 17, B1 both others, B1F 50. (c) [1] the least number of extra arcs that would make it Eulerian: B1 2.
- **L2-26**: roads in miles, with no total given. (a)(i) [1] list the three ways to pair the four odd vertices: B1. (a)(ii) [4] shortest distance along every road, starting and finishing at the same point: M1, A2 totals (A1 for one correct pairing), B1 93. (b) [2] number of ways to pair six odd vertices: M1 A1 15. (c) [3] an expression for n odd vertices: M1, A2 (n − 1)(n − 3)… × 1 (A1 for the n − 3 factor, A1 for ending at 1).
- **L2-35**: roads to be gritted, in miles, with no total given. (a) [2] why each road cannot be used just once: E1 odd vertices, E1 so arcs must be repeated. (b) [2] list the pairings of the four named odd vertices: M1 A1 (noted "any correct pair"). (c) [3] the sum of shortest distances for each: M1, A1 one correct, A1 all (noted for the last: 1.75 with three pairs listed). (d) [3] hence a shortest route from A back to A, and its length: M1 repeats BF and DG, A1 route, B1 22.
- **L2-56**: a drawn network with no total. (a) [7] shortest route from A to C by an algorithm, with its steps described: M1 A1 A1 A1 for the working, B1 description, B1 route, B1 8. (b) [3] use that working for the shortest routes from A to the other vertices: M1 A1 A1 (M1 from their (a), A marks their ABEF and ABE; or B1 ABE, B1 ABEF, B1 lengths 5 and 6). (c) [4] shortest route along every arc from A back to A, its length and the steps used: M1 route inspection, A1 repeats AD, A1 pairings, A1 45. Parts (a) and (b) are shortest path, not Networks (DB).
- **L2-57**: roads in metres, with no total given. (a) [5] shortest route from A to G by an algorithm, where the answer alone earns nothing: M1 A1 A1 for the working, B1 route, B1 375. (b) [6] why the graph is not Eulerian, then a shortest route along every road from A back to A, using pairings, and its length: B1 odd vertices, B1 B1 B1 pairings, B1 route, B1 3325. Part (a) is shortest path, not Networks (DB).

**Route inspection with different ends or a changed network**
- **L2-21**: painting pitch lines, in metres. (a) [3] least distance from A back to A, and a route: M1 160, A1 180, B1 route. (b) the pitch now has a semicircle of radius 5 at each end. (b)(i) [2] which vertices are suitable starting points for a closed route: B2 for B, E, P, Q, R, S, or B1 for four. (b)(ii) [3] a shortest route and its length: B1 repeats PQ, RS and EB, M1 method, A1 200 + 10π (answers rounding to 231.4 accepted). Part (b)(i) is not sound, because a closed route has the same length from any start. Do not copy it.
- **L2-29**: paths in metres, one passing under another. (a)(i) [2] a shortest route from R back to R: M1, A1 it must show R to W through C. (a)(ii) [1] length: B1 1000. (b)(i) [2] which two places should a new path join so that no path is repeated: B1 R and W, E1 it makes the odd vertices even. (b)(ii) [2] the new walk is shorter than in (a)(ii); find the greatest whole-number length of the new path: M1 less than 160 (may be implied), A1 159; 160 earns a special-case B mark.
- **L2-32**: a snow plough based at A, roads in kilometres. (a)(i) [2] which roads should be driven twice: M1 any route from C to F, A1 C D E F. (a)(ii) [2] hence a route from A back to A: M1 a route from A back to A with C to F repeated, A1F complete route. (a)(iii) [3] the road BE must now be cleared once in each direction; redraw the network and find a new route: B1 two directed arcs, M1 a route from A back to A with both, A1 a correct route that repeats BC and EF. (b) [2] explain how the first network can be drawn without lifting the pen or repeating an arc: E1 for any two of three comments (the start and finish need not be the same; only C and F are odd; start at one and end at the other), E1 for the third; or E2 for a complete route alone, such as FABFEBCEDC.
- **L2-52**: paths in metres, with no total given. (a) [5] shortest distance along every path from P back to P, and a route: M1 the odd vertices, A1 the three sums, B1 395, M1 A1 route. (b) [2] one path is closed and another opened; state the number of odd vertices and how many pairings would be needed: B1 8, B1 105.
- **L2-58**: estate roads, 2300 m in total. (a) [4] least length from A back to A for one walk along each road: M1 the odd vertices, A2 repeats A to C and D to G (may be implied), A1 2800. (b) [3] a postman walks each road at least twice; find the least distance, with a reason: M1 A1 4600, B1 every vertex is then even. (c) [2] on a bicycle each road is used once in each direction; is it further: B1 it is still possible with directed arcs, B1 a route, or as many ways in as out at each vertex.

**Route inspection with an unknown length**
- **L1-55**: a drawn network in miles; the road DF is x with x < 13, and the shortest route from A back to A is 100 miles. whole [4] find x: E1 the odd vertices D and F (may be implied), B1 repeat x, or 13, or DF (may be implied), M1 2x + 82 = 100, A1 9.
- **L2-7**: five villages, times in minutes, x > 0.5. (a) [1] why a route from B to E must be repeated: E1 odd vertices. (b) [2] list the routes from B to E and their lengths in terms of x: B2 with 1 off for each error. (c) [4] x = 10; the length of a shortest route from B back to B, and a route: B1 repeats BAE, M1 A1 66 (M1 for 53 plus a repeat), B1 route (nine letters). (d) [5] whatever the value of x, which of the three routes should never be repeated: M1 M1 for inequalities comparing the routes, A1 all correct, E1 so never BCDE; also accepted: M1 A1 for x ≤ 2 giving BE < BCDE and M1 A1 for x > 2 giving BAE < BCDE, or a table for x = 1 to 11 (M2 A2 E1); substituted values with no explanation score 1 of 5. Four codes are printed for five marks.
- **L2-17**: roads in minutes, x > 0. (a) [1] why a section from A to E is repeated: E1 odd vertices. (b) [2] ACE is the second shortest route from A to E; find the range of x: M1 an inequality with 20 + 2x, A1 2.75 < x ≤ 3 (in words accepted; x < 3 allowed); giving x = 3 and x = 2.75 scores 1 of 2. (c) [3] the least distance in terms of x, and a route: M1 185.5 + 3x, A1 211 + 3x, B1 a route that repeats ADE (15 vertices).

**Bounds from a table, both ways**
- **L1-3**: five offices, in minutes, from E and back. (a) [1] time for a given tour: B1 58. (b) [1] a tour from E with the same time: B1, its reverse accepted. (c) [4] nearest neighbour from E: M1 a tour, m1 every office, A1 correct order, A1 66 from correct working; if M0, 66 still scores SC2. (d) [4] delete E for a lower bound: M1 a three-arc tree plus two arcs from E, A1 the tree, A1 the two arcs, A1 52 from correct working; if M0, 52 still scores SC2. (e) [2] sketch the arcs that give the bound and comment: B1 sketch, E1 it is not a tour, or another sensible conclusion such as tour > 52.
- **L1-12**: six shops, in minutes, from A and back. (a) [1] time for a given tour: B1 118. (b) [4] nearest neighbour from A: M1 a tour from A through at least four vertices, m1 every shop, A1 correct order, B1 143. (c) [4] delete A: M1 a tree plus two different arcs from A (tree as arcs not lengths; two lengths from A or their sum 26 condoned; no diagram needed), A1 the tree, A1 the two arcs, B1 100. (d) [2] sketch the arcs that give the bound and comment: B1 labelled sketch, E1 it is not a cycle, so every tour is more than 100; the one E1 needs both points, with a strict inequality.
- **L1-16**: five places, in minutes, from B and back. (a) [1] time for a given tour: B1 33. (b) [3] nearest neighbour from B for another upper bound: M1 a tour through every place, A1 correct tour, B1 41. (c) [4] delete C: M1 a tree plus two different arcs from C (drawn or listed), A1 the tree, A1 the two arcs, B1 33. (d) [2] sketch the arcs and comment: M1 the sketch (may be earned in (c)), A1 it is a tour, so it is the shortest.
- **L1-33**: five places, in minutes. (a)(i) [1] time for a given tour: B1 130. (a)(ii) [4] nearest neighbour from T: M1 a tour from T in letters, M1 every place, A1 correct order, B1 138. (a)(iii) [2] why that is an upper bound: E1 a possible tour, E1 it may be improved ("can" allowed here, as (i) is already less). (b)(i) [5] delete B: M1 a three-arc tree, A1 correct, m1 two arcs from B, A1 correct, A1 130 from correct working. (b)(ii) [2] why that is a lower bound: E1 a tour of that length may not exist, E1 it cannot be lowered. (c) [2] sketch the arcs and comment: B1 sketch, E1 it is a tour or optimal, or equals (a)(i).
- **L1-38**: (a) four places and a hotel G, in seconds, from G and back. (a)(i) [4] nearest neighbour from G: M1 a tour, M1 every place, A1 correct order, B1 620. (a)(ii) [5] delete G: M1 a tree plus extra arcs, m1 the tree attempted, A1 the tree correct, m1 two arcs from G, A1 620. (a)(iii) [1] a conclusion about the least time T: E1F T = 620 (their (a)(ii) ≤ T ≤ their (a)(i), if (a)(i) is not below (a)(ii)). (b) times that depend on direction, from G to three museums and back. (b)(i) [1] time for GIMVG: B1 92. (b)(ii) [1] time for GVMIG: B1 87. (b)(iii) [1] number of different tours: B1 6. (b)(iv) [1] number with n museums: B1 n!.
- **L1-47**: six shops, in miles, from A and back. (a)(i) [2] length of a given tour: M1 six values, A1 58. (a)(ii) [4] nearest neighbour from A: M1 a tour from A and back, M1 every shop, A1 correct order, B1 51. (b) [5] delete A: M1 deletes A, M1 a four-arc tree without A, M1 their tree plus 6 and 7, A1 44. Only four codes are printed for five marks. (c) [3] told that deleting F gives 45, find the smallest interval for the least length T: M1 uses inequalities, A1F 45 (the greater of 45 and their (b)), A1F 51 (the least of their tours in (a)). The report says a strict inequality lost marks.
- **L1-49**: five places, in minutes. (a)(i) [2] time for a given tour: M1 adds five numbers, A1 165. (a)(ii) [4] nearest neighbour from S: M1 a tour, M1 every place, A1 correct order, B1 205. (b) [5] delete B: M1 a tree plus two arcs, m1 three arcs in the tree, A1 the tree, m1 the arcs 25 and 50, A1 165. (c) [2] sketch the arcs and comment: B1F sketch (followed through only with the M1 of (b)), E1 it is a tour, so it is the shortest.
- **L1-52**: five villages, in kilometres. (a)(i) [1] length of a given tour: B1 42. (a)(ii) [4] nearest neighbour from A: M1 a tour, M1 every village, A1 correct order, B1 39. (b)(i) [3] delete A: M1 a three-arc tree, A1 correct, B1 36. (b)(ii) [3] delete G: M1 a three-arc tree, A1 correct, B1 32. (c) [2] the smallest interval for the least length T: B1F 36, B1F 39 (their larger bound in (b), their smaller tour in (a); 34 is also printed for the lower end). The scheme also prints totals of 34 and 31 from using the shortest arc twice. Do not copy them.
- **L1-56**: five cities, in miles, from LA and back. (a) [4] nearest neighbour from LA: M1 a tour, M1 every city (independent marks), A1 correct order (needs both), B1 745. (b) [5] delete LA: M1 the right method, A1 three arcs, A1 470, M1 adds 90 and 185, A1 745. (c) [1] a statement about the least length T: B1F T = 745 (or their (b) ≤ T ≤ their (a); 650 ≤ T ≤ 745 also printed). The scheme also prints 650, from using the shortest arc twice. Do not copy it.
- **L1-57**: six places, in minutes, from C and back. (a)(i) [5] nearest neighbour from C, route and time: M1 a tour, M1 every place, A1 F after A, A1 all correct (both need the start at C), B1 112; the six times summed to 112 without the letters score 4 of 5. (a)(ii) [2] why that is an upper bound: E1 a tour, E1 it may be improved. (b) [5] delete C: M1 a spanning tree, A1 four arcs (AB or FB), A1 77, M1 adds the two arcs from C, A1 104. (c) [1] an interval for the least time T: B1F 104 to 112, ends included. The scheme's first answer to (b) is 103, from using the shortest arc twice. Use 104.
- **L2-5**: an office and five rooms, in seconds, from the office and back. (a)(i) [2] time for a given tour: M1 A1 338. (a)(ii) [2] why that is an upper bound: E1 a tour, E1 it can be improved. (b) [4] nearest neighbour from the office: M1 starts and ends there, M1 every room, A1 correct order, B1 330. (c) [5] ignore the office for a lower bound: M1 A1 a tree with four arcs, B1 213, M1 adds 44 and 48, A1 305. The scheme also allows 301, from using the shortest arc twice. Do not copy it.
- **L2-8**: six grounds, in miles, from M and back. (a) [4] nearest neighbour from M: M1 starts and ends at M, M1 every ground, A1 correct order, B1 116; 97 scores 2 of 4. (b) [5] ignore M for a lower bound: M1 a spanning tree, A1 four arcs, B1 85, A1F 112. Four codes are printed for five marks, and the scheme's first answer is 101, from using the shortest arc twice. Use 112. (c) [1] inequalities for the total distance: B1F 112 to 116, ends included (from their (a) and (b); 101 also printed as the lower end).
- **L2-14**: seven towns, in minutes, from R and back. (a) [5] a minimum connector and its length: M1 the right method, M1 six arcs, A1 uses CS, A1 correct tree, B1 31. (b) [4] nearest neighbour from R: M1 method, M1 returns to the start, A1 all correct, B1 57. (c) [4] delete R for a lower bound: M1 A1 the new tree, 37, M1 adds the arcs from R, A1F 44. The scheme's first answer is 43, from using the shortest arc twice. Use 44. The question says to delete R from the tree in (a), but a new tree has to be found.
- **L2-18**: seven flavours, changeover times in minutes. (a)(i) [2] total for the order A to G and back to A: M1 A1 131; 117, or a route stopping at G, scores B1. (a)(ii) [2] why that is an upper bound: B1 a tour, E1 it may be improved. (b) [4] nearest neighbour from A: M1 starts and ends at A, m1 every flavour, A1 correct order, B1 127; special case: 110, or the correct route ending at C, scores B2; if returning and getting 220, then B1. (c) [5] ignore A for a lower bound: M1 a spanning tree, A1 five arcs, B1 87, M1 adds the arcs from A to their tree (follow-through). Four codes are printed for five marks, and the first answer is 113, from using the shortest arc twice. Use 114.
- **L2-27**: six towns, in miles. (a) [4] a minimum spanning tree: M1 Prim or Kruskal, A3 with 1 off for each error (either arc of the tie at C accepted). (b) [6] deleting E or F gives a lower bound of 84; delete each of the other four in turn: M1 M1 method, A1 A1 A1 A1 for 104, 88, 88 and 104.
- **L2-30**: four towns, in kilometres, from A and back. (a) [3] a tour by going to the nearest unvisited town, and its length: M1 A1 tour, A1 320. (b) [1] why that is an upper bound: E1 it is a tour that may be improved.
- **L2-33**: four cities, in kilometres. whole [11] delete each in turn for four lower bounds, and give the best: M1 deletes each, M1 finds a tree each time, A4 trees (1 off each error), M1 adds the two shortest arcs, A3F totals (1 off each error), B1F 368.
- **L2-49**: seven places, in miles, from P and back. (a) [4] nearest neighbour for one possible route: M1 (any appropriate method), A1 A1 A1. (b) [3] length of a minimum connector of the other six: M1 A1, A1 25. (c) [4] deduce that the least length L satisfies 32 ≤ L ≤ 34: B1 the upper end from (a), M1 A1 25 plus 3 plus 4, A1 the lower end.
- **L2-51**: seven places, in minutes, from D and back. (a) [4] nearest neighbour from D, and the time: M1 A1 A1 order, B1 53. (b) [5] a minimum connector of the other six, its length and a drawing: M1 A1 A1 arcs (Kruskal or Prim), B1 40, B1 drawing. (c) [3] why the route in (a) must be the shortest: M1 A1 40 plus 6 plus 7, A1 so 53 is best.
- **L2-54**: five locations, in miles. (a) [4] least length of cable to connect them: M1 method (Prim, matrix or graphical, or Kruskal), A2 arcs, B1 155. (b) [4] told what a tour is, find one from A of less than 270: M1 A2 the tour, A1 235. (c) [4] delete E for a lower bound: M1 A1 the tree, M1 A1 adds 35 and 70 (2 × 35 allowed), 225. (d) [2] give an upper bound and say why it is one: M1 A1 any tour is one, 235 (twice the minimum connector scores M0).

Doubled arcs: a lower bound should add the two different shortest arcs from the deleted place. The schemes for L1-52, L1-56, L1-57, L2-5, L2-8, L2-14, L2-18 and L2-54 also print or allow a weaker bound that uses the shortest arc twice, and so do L1-54 (chain 17), L2-10 and L2-22. No current scheme does.

**Bounds on a drawn road or flight network**
- **L1-9**: seven schools, a drawn network in miles and a part-filled table of shortest distances. (a) [2] complete the table: B1 five correct, B1 all. (b)(i) [4] nearest neighbour from B on the table: M1 a tour through at least six places, A1 all seven, A1 correct order, B1 80. (b)(ii) [2] the actual route, with every school passed: M1 expands GC or CB, A1 all correct. (b)(iii) [1] given the totals from the other six starts, the best upper bound: B1F 76 (the smaller of 76 and their (b)(i)). (c)(i) [4] Prim from A on the table with E removed, showing the order: M1 table form with at least four values circled and four lines crossed out, A1 C added fourth, B1 five values circled, A1 all correct (mirror image allowed, order of vertices clear, G's line may be left uncrossed). (c)(ii) [3] hence a lower bound: B1 43 (or the five values added), M1 their 43 plus two different arcs from E, A1 54; 54 with no working scores 2 of 3. (c)(iii) [1] given the other six lower bounds, the best: B1 64. (d) [2] what the bounds say about the least length T, in symbols: B1 64 at the lower end, B1 76 at the upper end, ends included.
- **L1-18**: six locations on a drawn network, in minutes, and a part-filled table. (a)(i) [2] explain why the least time from P to R is 40: E1 the route PUSR, E1 it is less than any other route, or than one other route quoted. (a)(ii) [2] complete the table: B1 six correct, B1 all. (b)(i) [4] nearest neighbour from Q on the table: M1 a tour, m1 every place, A1 correct order, B1 119. (b)(ii) [2] the actual route, with every place passed: M1 any expansion of TP or PR in their (b)(i) tour (may be implied), A1 all correct. (c) [5] delete Q: M1 a tree without Q plus two different arcs from Q (each drawn with vertices labelled, or listed), A1 UT or TS in a correct tree, B1 a labelled tree with four arcs, A1 the two arcs from Q, B1 83.
- **L1-31**: (a)(i) [1] the best of seven upper bounds: B1 40. (a)(ii) [1] the best of seven lower bounds: B1 40. (b) [1] interpret an upper bound of 55 and a lower bound of 45: B1 45 ≤ T ≤ 55. The report says "between" was too vague. (c) a drawn network of four towns, in kilometres, from A and back. (c)(i) [2] complete the table of shortest distances: B1 three correct, B1 all. (c)(ii) [3] nearest neighbour from A on the table: M1 a tour through every town, A1 correct order (or following their CD entry), B1 106. (c)(iii) [2] the actual route: M1 any expansion of their (c)(ii), A1 A B D B C B A.
- **L1-43**: (a)(i) [1] the best of five upper bounds: B1 7. (a)(ii) [1] the best of five lower bounds: B1 7. (b) a drawn network of flight times in hours between five cities, from F and back. (b)(i) [2] complete the table of least times: B1 any two correct, B1 the other two. (b)(ii) [1] an upper bound from a given route: B1. The scheme prints 8⅓, but the times add to 8¼. Use 8¼. (b)(iii) [4] nearest neighbour from F: M1 a tour, M1 every city, A1 correct order, B1 7. (b)(iv) [5] delete F: M1 a spanning tree, A1 three arcs, A1 correct, m1 adds two arcs from F, A1 6¾ (letters or numbers accepted for the tree); 6¾ with no working scores 2 of 5.
- **L1-60**: five towns on a drawn network, in kilometres, from C and back, and a part-filled table. (a) [3] complete the table of shortest distances: B3 with 1 off for each error. (b) [4] nearest neighbour from C on the table: M1 a tour from C and back, M1 every town, A1 all correct, B1 470. (c) [2] the actual route: M1 expands the tour, A1 C P C T C A E C.
- **L2-10**: seven towns on a drawn network, in kilometres. (a) [5] Prim from A for the least length of pipe, and draw it: B1 81, M1 Prim, A1 TS fourth, A1 NB fifth, B1 drawing; Kruskal or another method at most 3 of 5. (b)(i) [3] a tour from A and back; delete A for a lower bound: B1F 74, M1 adds two arcs from A, A1F 95. The scheme's first answer is 88, from using the shortest arc twice. Use 95. (b)(ii) [2] why a tour of that length is impossible here: E2 the arcs do not make a tour, or E1 for part of the reason.
- **L2-22**: eight towns on a drawn network, in miles. (a) [3] a minimum spanning tree and its length: M1 method, A1 tree, A1 47. (b)(i) [2] nearest neighbour from Z for an improved upper bound: M1 A1 64. (b)(ii) [3] nearest neighbour from Y: M1, M1 goes back through towns already visited, A1 78 (using XEY). (c) [3] delete X for a lower bound: B1 38, M1 adds 14 and 9, A1F 61 (38 + 2 × 9 = 56 allowed). (d) [1] inequalities for the least length L: B1F 61 to 64, ends included.

**Tours when the time depends on direction**
- **L1-20**: a one-way system between five places, in kilometres, from B and back. (a) [1] length of a given tour: B1 12.0. (b) [4] nearest neighbour from B: M1 a tour from B and back, m1 every other place once, A1 correct order (shown if worked only on a matrix), B1 13.5. (c) [1] the better upper bound: B1F 12.0 (their smaller; naming "part (a)" condoned). (d) [4] every direction is reversed; nearest neighbour from B again: the same four marks, 12.1.
- **L1-28**: six places, in minutes, times differ by direction. (a) [2] give an example of a Hamiltonian cycle here: M1 a closed route with no repeat (ABA or better, any start), A1 every place (a labelled diagram of a cycle accepted). (b)(i) [3] show that nearest neighbour from F gives 95: M1 a tour from F and back, m1 every place, A1 correct order (order of selection shown if only on a matrix). (b)(ii) [2] why that is an upper bound: E1 a tour ("it works" or "it is possible" accepted), E1 it may be improved ("could be improved" or "can't be worse" accepted, "can be improved" not). (c) [3] E is visited straight after F, and B before D; find an improved upper bound: M1 a tour that fits, A1 F E C A B D F, B1 88 (order of selection shown if only on a matrix).
- **L1-36**: four places, in minutes, times differ by direction, from A and back. (a) [2] length of ABCDA: M1 four numbers (in (a) or (b)), A1 64. (b) [1] length of ADCBA: A1 52. (c) [4] nearest neighbour from A: M1 a tour, M1 every place, A1 correct order, B1 66 (on a matrix: M1 three numbers, M1 a fourth, all in different rows and columns, A1 the numbers). (d) [1] the best upper bound of the three: B1F 52 (their lowest; naming the part accepted).
- **L1-41**: six places, in minutes, times differ by direction. (a)(i) [1] time for LNOL: B1 70. (a)(ii) [1] time for LONL: B1 95. (b) [1] give an example of a Hamiltonian cycle here: B1 any correct one. (c)(i) [3] show that nearest neighbour from S gives 145: M1 a tour, M1 every place, A1 all correct. (c)(ii) [2] why that is an upper bound: E1 a tour, E1 it may be improved. (c)(iii) [3] R is visited straight after S, and N before P; find an improved upper bound: M1 a tour that fits, A1 S R O L N P S, B1 138.
- **L2-1**: four places on a directed network, in minutes, from A and back. (a)(i) [4] nearest neighbour for an upper bound: M1 a tour, M1 starts and ends at A, A1 correct order, B1 31. (a)(ii) [2] number of different tours: M1 a product or a list, A1 6; the answer 3 scores 1. (b) [2] an expression for n other places: M1 a factorial, A1 n!.
- **L2-4**: cleaning times in minutes between six flavours; the cycle can start only with R or S. (a)(i) [3] show that nearest neighbour from S gives 85: M1 a tour from S, M1 every flavour, A1 correct order. (a)(ii) [4] nearest neighbour from R: M1 a tour from R, M1 every flavour, A1 correct order, B1 82. (b) [2] why each is an upper bound: E1 a tour, E1 it may be improved. (c) [5] S is followed by R; find an improved upper bound: M1 a tour that starts S R or visits all, A1 starts S R O, A1 starts S R O B, A1 all correct, B1 78. Nearest neighbour after S R gives 107, so (c) needs a search.
- **L2-36**: cleaning times in minutes between six flavours. whole [6] starting with two of them gives over three hours; use nearest neighbour from the other four, showing that only one total is under 175: M1 M1 method, A1 A1 A1 A1 for 175, 175, 172 and 175 (each for the correct order of letters by nearest neighbour).

**Table with algebra in it**
- **L1-26**: five points, distances in terms of an integer x, from A and back. The nearest point to A is C. (a)(i) [2] use AC and AB to show x < 10: M1 compares 2x − 4 with another distance from A, A1 correct working to the given answer. (a)(ii) [2] two more inequalities: B1 2x − 4 < 3x − 7, B1 2x − 4 < 4x − 14 (equivalents, including any table expression set greater than 0, allowed). (b) nearest neighbour from A gives the tour ACDEBA. (b)(i) [3] D comes straight after C; two more inequalities: M1 2x − 1 less than something (≤ condoned for this mark), A1 2x − 1 < 3x − 7, A1 2x − 1 < x + 8. (b)(ii) [4] find x: B1 x < 9 (may be earned in (b)(i)), M1 2x − 2 < 3x − 9 (≤ condoned), A1 x > 7, B1 8. (b)(iii) [2] the total distance: M1 8x + 8 with their integer, A1 72 only; 72 unsupported scores neither mark. The question calls the tour the unique minimum, but a shorter one of 71 exists. Say "the nearest neighbour tour" instead.
- **L2-11**: five planets, distances in terms of x, from M and back. (a) [3] J is nearest to M; find three inequalities: B1 B1 B1 (1 off for using =; reading J as M can still score B2). (b) [3] for one integer x, nearest neighbour gives the unique tour M J S P N M, and S comes straight after J; find two more: M1 A1 x + 4 < 2x − 3, A1 x + 4 < 3x − 2. (c) [5] hence x and the length of the tour: B1 x > 3, B1 x < 9, B1 x > 7 (2x > 6 ignored), B1 x = 8, B1 104.

**Spanning tree and route inspection on one network**
- **L1-19**: nine points in a park, 307 m in total. (a)(i) [5] Prim from A to find the least length: M1 Prim (not Kruskal or a path), at least six arcs with the first two correct (arcs, not lengths or vertices; no cycle), B1 eight arcs, A1 CH fifth, A1 EF sixth, A1 all. (a)(ii) [1] length: B1 137. (a)(iii) [2] draw: M1 at least six arcs and no cycle, A1 correct with labels. (b) [6] shortest route along every path, returning to the start (no start is named): E1 the odd vertices B, C, D, E, M1 three sets of pairs, A2,1 totals (A1 for two), A1F 307 plus their shortest (may be implied), B1 345; 345 with no M mark scores 2 of the last 5, a route without 345 none of them.
- **L1-37**: a ski resort, twelve points and a shop S, 1135 m in total. (a)(i) [5] Prim from S, working at each stage: M1 first four arcs (one slip allowed), B1 twelve arcs, A1 HG sixth, A1 EI ninth, B1 all. (a)(ii) [1] length: B1 391. (a)(iii) [3] draw: M1 at least ten arcs, A1 twelve arcs, A1 all correct. (a)(iv) [2] the seventh and eighth arcs Kruskal adds: B1 GF, B1 GH. (b) [6] shortest route along every edge, from L back to L: E1 the odd vertices (may be implied), M1 two correct sets of pairs, A3,2,1 totals (one per correct total), B1 1334.
- **L1-58**: lights on nine trees and the mains supply M, paths 264 m in total. (a)(i) [5] Kruskal for the least cable, and its length: B1 109, M1 the right algorithm, M1 nine arcs, A1 DE not chosen, A1 all (the two M marks are independent; both needed for either A; CE and FH in either order). (a)(ii) [2] draw: M1 nine arcs, A1 correct. (b) [4] with a table of shortest distances between A, B, H and I, the shortest route along every path from M back to M: B1 AB and HI, E1 rejects the other two pairings (or shows their values), M1 264 plus 39 (their totals), A1 303; printed special cases: "248 with no working 2/4" (248 is not the answer), and for a misread with odd set A, B, H, I, M, M1 repeat HB, A1 309.
- **L2-3**: a drawn grid of triangles with 16 vertices, every arc of length 1. (a)(i) [1] shortest distance from A to K: B1 3. (a)(ii) [2] length of a minimum spanning tree: M1 n − 1, A1 15. (b)(i) [4] length of a shortest route along every arc from A back to A: M1 the odd vertices, M1 all arcs plus repeats, A1 plus 3, B1 36. (b)(ii) [1] which arcs are used twice: B1 AE, EL, LP. (b)(iii) [2] AE and LP are removed; find the new length: M1 E and L are now odd, A1F 32.
- **L2-12**: nine towns, in miles, with no total given. (a) [6] Prim from A, working at each stage, and the length: M1 the right algorithm, A1 AE second, M1 eight arcs, A1 DB fifth, A1 all, B1 46; Kruskal or no working at most 3 of 6. (b)(i) [4] a shortest route along every road from A back to A: M1 A and I are odd (may be implied), A1 A B D G I, 19, M1 total plus their repeat, B1 route. (b)(ii) [1] its length: B1 140.

**Route inspection and a tour on one network**
- **L2-38**: eight towns, every pair joined, in miles. (a)(i) [4] nearest neighbour from P, and the length: M1 P S T, A1 Q U W, A1 R V P, B1 30. (a)(ii) [4] length of a minimum connector without P: M1 QT, RV and UW, A1 TS, A1 QU and RW, B1 23. (a)(iii) [3] deduce a lower bound and comment on (a)(i): M1 A1 23 plus 3 plus 4, A1 so 30 is the best possible. (b)(i) [2] every road must be covered from P back to P; why must at least four be repeated: M1 eight odd vertices, A1 so at least four arcs. (b)(ii) [3] the total is 160; how do you know a round trip of 172 is possible: M1 only 12 more, A1 the four roads of length 3, A1 they pair off all eight.
- **L2-39**: eight huts, paths 1100 m in total. (a)(i) [1] why some paths must be repeated: B1 odd vertices. (a)(ii) [4] shortest distance from A back to A: M1 the odd vertices, A1 AB and FH add 140, A1 the others add more, B1 1240. (a)(iii) [3] a route: M1 A1 A1. (b)(i) [3] nearest neighbour for a tour of length 470: M1 A1 tour, A1 total. (b)(ii) [1] why a tour with AH is longer than 190 + 7 × 50: B1 seven other paths, each at least 50. (b)(iii) [2] show that a tour without AH must use six named paths, and that there is only one: B1, B1. (b)(iv) [2] deduce that the tour in (b)(i) is the shortest: M1, A1.
- **L2-41**: eight stations, in miles. (a)(i) [2] why at least three tracks must be repeated: B1 six odd vertices, B1 pairing them takes three ("odd vertices" alone earns just one B1). (a)(ii) [5] which tracks to repeat, given that they include PS or PU: marks for the pairings, and for repeating PS, RT, UV and VW, with four codes printed for five marks (any sensible short-cut allowed). (b) [4] length of the minimum connector, with a drawing: M1 A1 M1 A1, 23. (c) home is 25 miles from every station. (c)(i) [2] use (b) to show a round trip is at least 73 miles. (c)(ii) [3] why 73 is impossible, and a round trip of 74. For (c) the codes are M1 for 50 + 23, A1 the connector is not a path, B1 M1 QR replaces QT, A1 the trip; they are not split 2 and 3.
- **L2-42**: eight offices on a drawn network, each line costing 1p or 2p. (a)(i) [3] nearest neighbour from A for a cycle through all eight: M1, A1 A1. (a)(ii) [1] why it is the cheapest: B1 it uses all the 1p lines. (b)(i) [4] each line is used at least once from A back to A; which are used twice: M1 the odd vertices, A1 A1 pairings, A1 AB and CG. (b)(ii) [2] the message need not end at A; which line is repeated and where does it end: B1 BC, B1 G. In (b)(i), AE and EB can be repeated in place of AB for the same cost.
- **L2-45**: a drawn network showing the number of parking meters on each road. (a)(i) [1] why some meters must be passed more than once: B1 odd vertices. (a)(ii) [6] the least number passed more than once, and a route from A back to A: M1 the odd vertices, A1 A1 pairings, B1 21, M1 A1 route. (b) [4] a route from A back to A through every junction that passes 50 meters or fewer: M1 A1 a first tour, M1 A1 adjusted to take in G (any sensible route of 50 or fewer accepted, Hamiltonian or not). The scheme gives 41 for a total that is 39.
- **L2-46**: a drawn network with seven vertices. (a) [5] length of a shortest closed walk using every arc: B1 the odd vertices, M1 A1 A1 pairings, A1 39. (b) [4] nearest neighbour from S for a cycle, and its length: M1 A1 A1 cycle, B1 16. (c) [4] three parts share these marks: (i) why every such cycle uses an arc of length 3, B1; (ii) why it uses an arc of length 4, B1; (iii) show that the cycle in (b) is the shortest, M1 A1. (d) the arcs are times in seconds, with a 20 second delay each time information is passed on. (d)(i) [2] least time to reach every centre from S and return: M1, A1F 136 (156 allowed). (d)(ii) [3] least time to use every link and return to S: M1 A1F method, A1 339 (359 allowed).

## Questions that belong to other Decision topics

These are in our networks pack, but the topic they test is another one. They have no chain here.

| Entry | Topic | Parts and marks | What each mark is for |
|---|---|---|---|
| C-15 (current) | Network flows (DC) | whole [1]: a network has sources V and X and sinks U and W. Tick the correct way to add a supersource and a supersink, from four | B1: supersource joined to V and X, and U and W joined to a supersink |
| C-18 (current) | Network flows (DC) | whole [1]: circle the value of a cut on a drawn network, from 25, 30, 31 and 37 | B1: 31 |
| L2-19 | Graph theory (DA) | (a) [3]: draw a graph from a 4 by 4 From and To table. (b) [1]: explain from the table why the graph must be directed | (a) B1 a directed graph, partly correct. B1 the loops. B1 all correct. (b) E1 the table is not symmetric. The scheme's own drawing does not match the table |
| L2-43 | Graph theory (DA) | (a) [6]: draw three other spanning trees of a graph with five vertices in which A and D have equal degree. (b) [3]: say whether each is isomorphic to either of two given trees, or to neither | (a) M1 subgraphs, A1 A1 A1 one for each tree; four codes are printed for six marks. (b) B1 B1 B1, followed through on sensible answers |

Some parts inside networks questions also belong elsewhere: L2-56(a) and (b) and L2-57(a) are shortest path, and L2-9(a) and L2-16(b)(ii) are graph theory.

## To settle

These are places where current questions differ and no earlier part explains it.

| No. | Chain | Where they differ | Suggested choice |
|---:|---|---|---|
| 1 | 9 to 14, 20, the middle marks of a route inspection | After the odd nodes: C-6 and C-8 give M1 for one pairing total and A1 for all three. C-20 gives one A1 for all three and no M1. C-10, C-11 and C-22 give M1 for four or five shortest distances, then an A1 for the least pairing or, in C-22, for the total distance. C-19 gives M1 for six distances with four correct, then A1 for all three totals | One M1 for a pairing total and one A1 for all three (C-6, C-8). It is the clearest to mark and shows that all pairings were compared |
| 2 | 11 and 12, finding a total that is not given | C-20 gives a B1 for it. C-22 gives no mark | Give the total in the question, as chains 9, 10, 13, 14 and 20 do. If it is left out, give the B1 (C-20) |
| 3 | 16 to 18, the 3 marks for a lower bound | C-1 gives M1 for four arcs with at least two right, A1 for the tree, A1F for the bound. C-9 gives M1 for two right arcs, A1 the tree, B1F the bound. C-17 and C-23 give B1 the tree, M1 the two arcs from the deleted place, and a final A mark | B1 tree, M1 two arcs, A1F bound (C-17). It gives one mark to each step |
| 4 | 16 to 20, the method mark for nearest neighbour | C-1 and C-9 give M1 for the first two arcs. C-13, C-17, C-19 and C-23 need the whole cycle. C-13 and C-17 allow the return to be missing; C-19 and C-23 do not say | The whole cycle, with the return allowed to be missing for the M1 (C-17) |
| 5 | 3 and 4, a banned link that is not in the tree | C-3 gives E1F E1 and needs at least three correct arcs. C-16 gives M1 A1 with no such condition | Keep the condition (C-3). Without it a wrong tree could earn both marks |
| 6 | 1, 5, 7 and 8, adding up the tree | C-2(b) and C-5(a)(ii) give 1 mark. C-7(a)(ii) and C-12(a)(ii) give 2, a method mark and an accuracy mark. The size of the sum and the units do not explain it: C-5 adds nine arcs and needs units | One mark (C-2, C-5), or two when a method mark is wanted (C-7, C-12) |
| 7 | 1 to 8, how much of the tree earns the method mark | Four of six arcs in C-2, two of four in C-3, five of nine in C-5, four of eight in C-7 and C-12, four of five in C-16, a clear attempt in C-14, and one correct weight in C-21 | Keep each chain's own number. For a new question, about half the arcs |
| 8 | 4, 8 and 11, why the real value may differ | C-16 and C-20 give 1 mark, but C-20 also asks for the effect on the time. C-12 gives 2 marks, for the values being estimates and for the answer being more or less | One mark for a reason alone (C-16). When the effect is wanted too, two marks and a question that asks for it |
| 9 | All, units | Units are needed in C-3(a), C-5(a)(ii), C-7(a)(ii), C-7(b), C-12(a)(ii), C-16(a)(i) and C-21, and C-8(a) needs "pm". Missing units are condoned in C-1(a) and (b), C-2(b), C-11(a) and (b), C-12(c), C-19(a) (from the report) and C-20(a) | Name the unit in the question and ask for it in the answer. Keep each chain's own rule for marking |

Nothing in our copy of the question or scheme pages is unread.
