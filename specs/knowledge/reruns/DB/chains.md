# DB Networks: exam chains

Status: written by one agent from the question and scheme pages; not yet checked by another. Not independently approved.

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
- (a) [5]: MARKS-L2-47A
- (b) [3]: MARKS-L2-47B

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
- C-7(a)(i): "maximise" is printed in bold. The report says that minimising was by far the most common mistake.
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
- C-8(a): the time is 35 min 20 s. The scheme's solution prints 7:36 pm and allows 7:35 pm, which is the nearest minute.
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
LEGACY-14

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
LEGACY-16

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
LEGACY-17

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

---

Unread at this point: legacy scheme pages. The legacy-only section, the belonging list and "To settle" are not yet written.
