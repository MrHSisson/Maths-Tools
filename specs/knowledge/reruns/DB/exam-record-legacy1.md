# DB networks: exam record, legacy pack 1

Status: in progress (builder build-legacy1). Not audited, not approved.

## Sources and conventions

| Item | Value |
|---|---|
| Questions | L1.pdf, 60 pages. |
| Schemes and reports | L1m.pdf, 96 pages. p1 blank; schemes pp2-86; examiner reports pp87-96. |
| Entry ids | L1-n, where n is the printed question number (pack order). |
| Series, year, level, paper code | None printed on any question, scheme or report page. No entry can be dated or assigned to AS or A level. |
| Mark-code key | None printed. M, m, A, B, E, F/ft, CSO, CAO, PI, SC, SCA, AG, OE, ISW, EE and MR appear and are recorded as printed. |
| Working order | Every part solved from the question and figure (with scripts) before the scheme was opened. "Own check" says whether it agreed. |

Page references: "Q p" = L1.pdf page, "S p" = L1m.pdf scheme page, "R p" = L1m.pdf report page.

"No working" lines give what the scheme says an unsupported right answer earns. Where the scheme says nothing, the line says so; any inference is marked (J).

Topic labels are judgement (J) from what is asked: DB1 language of networks and tables of shortest distances; DB2 spanning trees; DB3 route inspection; DB4 travelling salesperson bounds; DB5 modifying a model.

## Entries

### L1-1: route inspection on a 3×3 village grid
DB3. 7 marks. Q p1; S p2; R p87.

Givens: villages A-I in a square grid, miles. AB 6.1, BC 7.4, AD 10.3, BE 9.7, CF 11.3, DE 7.2, EF 10.6, DG 13.2, EH 12.5, FI 14.1, GH 8.9, HI 6.7. Total 118 is stated. A driver based at A must cover every road and return.

**(a) 5 marks.** Ask: length of an optimal route from A.
Steps: odd vertices B, D, F, H. Three pairings, each distance a shortest path: BD 16.4 (BAD) + FH 20.8 (FIH) = 37.2; BF 18.7 (BCF) + DH 19.7 (DEH) = 38.4; BH 22.2 (BEH) + DF 17.8 (DEF) = 40. Length 118 + 37.2 = 155.2.
Scheme: M1 the three pairings stated; A2,1 three (two) correct totals; m1 118 + their smallest (PI by the final answer); A1 CSO 155.2 with all three totals correct.
No working: scheme gives no special case; a bare 155.2 cannot meet M1 or the CSO condition (J).

**(b) 2 marks.** Ask: times (i) E and (ii) I are visited. Each twice. B1, B1. Uses the pairing from (a): repeated edges BA, AD, FI, IH.

Report: (a) generally very high scoring with clear, accurate working, though "a surprising number" did not trust the stated total of 118. (b) caused more difficulty: "many" did not use visits = degree ÷ 2 and traced a route instead, with mixed success.
Own check: agrees.
Printed defect: S p2 prints a subtotal of 1 beside (b), which carries two B1 marks (the [7] total is right).

### L1-2: Prim and Kruskal on the same grid
DB2. 11 marks. Q p2; S pp3-4; R p87.

Givens: the L1-1 network. Context: resurface the least road so that every village can reach every other on a resurfaced road.

**(a) 7 marks.** Ask: (i) Prim from A showing edge order; (ii) length; (iii) draw the tree.
Steps: AB, BC, BE, ED, EF, EH, HI, HG. Length 69.1. Tree: A-B-C, D-E-F and G-H-I joined by B-E-H. No ties arise; the tree is unique (script).
Working expected: edges listed in selection order (scheme also lists lengths); labelled drawing.
Scheme: M1 Prim, first three correct, edges not lengths, no cycle; B1 8 edges; A1 EF fifth; A1 all correct; B1 69.1; M1 spanning tree, 9 vertices and 8 edges; A1 all correct with labels.
No working: the length is a separate B1; order marks need the edges listed (J).

**(b) 2 marks.** Ask: final edge Prim adds when started at (i) E, (ii) G. GH; EF. B1, B1.
Own working: from E: ED, EB, BA, BC, EF, EH, HI, HG. From G: GH, HI, HE, ED, EB, BA, BC, EF.

**(c) 2 marks.** Ask: first and last edge Kruskal includes. AB; EH. B1, B1.

Report: all three sections of (a) "invariably" correct and clearly presented. (b) more challenging: vertex answers (G, then F) "quite common" although edges were asked. (c) well answered, "very few" wrong.
Own check: agrees.

### L1-3: table of five offices, upper and lower bounds
DB4. 12 marks. Q p3; S pp4-6; R p87.

Givens: minutes, symmetric. AB 10, AC 16, AD 20, AE 8, BC 21, BD 15, BE 9, CD 10, CE 23, DE 17. Start and finish at E, visiting each office once.

**(a) 1 mark.** Ask: time of tour ACDBEA. 58. B1.
**(b) 1 mark.** Ask: a tour from E with the same time. EACDBE or its reverse. B1. Carries (a): rotate the cycle.
**(c) 4 marks.** Ask: nearest neighbour from E. E A B D C E = 8 + 10 + 15 + 10 + 23 = 66. No ties.
Scheme: M1 a tour; m1 all vertices visited; A1 correct order; A1 CSO 66. If M0, 66 scores SC2.
**(d) 4 marks.** Ask: lower bound by deleting E. Minimum spanning tree on A-D: AB 10, CD 10, BD 15 = 35; add the two shortest edges at E, EA 8 and EB 9. Bound 52.
Scheme: M1 spanning tree of 3 edges on A, B, C, D and 2 edges from E; A1 correct tree; A1 correct edges from E; A1 CSO 52. If M0, 52 scores SC2.
**(e) 2 marks.** Ask: sketch the edges giving the bound and comment. Edges AE, EB, AB, BD, DC. B1 sketch; E1 it is not a tour (or other sensible conclusion, e.g. the tour exceeds 52, or no solution from this).

Report: "several" students ignored the rubric and worked on the printed question. First three parts "usually" very well done. (d): most knew the method, but a "significant minority" lost marks by not saying which edges were used (letters needed, not only numbers). (e): "surprisingly few" saw that not being a tour mattered; "many" called the route optimal.
Own check: agrees. Own search: the true minimum is 58 (the tour in (a)).

### L1-4: Kruskal on a triangulated network of ten villages
DB2. 9 marks. Q p4; S pp6-7; R p87.

Givens: miles. AB 2.5, BE 3.9, EH 4.7, AD 3.2, DG 4.1, GJ 3.6, AC 3.1, CF 5.7, FI 5.4, BD 4.3, DE 4.4, EG 2.3, GH 5.0, HJ 3.4, CD 5.2, DF 5.8, FG 5.6, GI 3.7, IJ 2.9.

**(a) 7 marks.** Ask: (i) Kruskal showing order; (ii) length; (iii) draw.
Steps: EG, AB, IJ, AC, AD, HJ, GJ, BE, FI (GI, DG, BD, DE, EH, GH, CD are rejected before FI). 30.3. All weights differ, so the tree is unique.
Scheme: M1 Kruskal, first three edges correct, edges not lengths, no cycle; B1 9 edges; A1 AD fifth; A1 all correct; B1 30.3; M1 spanning tree, 10 vertices and 9 edges; A1 all correct with labels.
**(b) 2 marks.** Ask: last edge added by Prim from (i) A, (ii) F. FI; DA. B1, B1.
Own working: from A: AB, AC, AD, BE, EG, GJ, JI, JH, IF. From F: FI, IJ, JH, JG, GE, EB, BA, AC, AD.

Report: very high scoring, "many" full marks; "many" students list all edges in ascending order and tick or cross them without writing out the tree; "very few" left the drawing unlabelled; in (b) "a few" confused edges with vertices.
Own check: agrees.

### L1-5: table of six appointments, upper and lower bounds
DB4. 12 marks. Q p5; S pp7-8; R p87.

Givens: minutes, symmetric. AB 15, AC 11, AD 14, AE 27, AF 12, BC 13, BD 19, BE 24, BF 15, CD 10, CE 19, CF 12, DE 26, DF 15, EF 27. Round trip from A.

**(a) 1 mark.** Ask: time of ABCDEFA. 103. B1.
**(b) 2 marks.** Ask: why this is an upper bound. E1 it is a tour; E1 it may be improved.
**(c) 4 marks.** Ask: nearest neighbour from A. A C D F B E A = 11 + 10 + 15 + 15 + 24 + 27 = 102. No ties.
Scheme: M1 tour from A visiting at least 4 other vertices once; m1 all vertices; A1 correct order; A1 CSO 102. If M0, 102 scores SC2.
**(d) 4 marks.** Ask: lower bound by deleting A. Tree on B-F: CB 13, CD 10, CE 19, CF 12 = 54; add AC 11 and AF 12. Bound 77.
Scheme: M1 spanning tree on B, C, D, E, F and 2 labelled edges from A (edges, listed or drawn, not lengths); A1 correct tree; A1 correct edges; A1 CSO 77. If M0, 77 scores SC2.
**(e) 1 mark.** Ask: why 75 minutes is impossible. E1 the minimum is at least 77 (their bound, if above 75).

Report: a "significant number" ignored instructions and used the diagram in the question. (a) "almost invariably" correct. (b) first significant difficulty; most common misconception that the time could certainly be improved, and "many" did not say it was the time of a tour. (c) "usually" correct; common error not returning to A; redrawn tables "often" hid the order. (d) method known by most, but a widespread habit of giving numbers without edges cost "a significant number" of marks; "many" thought they needed a tour of B-F. (e) reason "widely known" but "often" poorly expressed.
Own check: agrees. Own search: true minimum 94.

### L1-6: police route inspection, twelve places
DB3. 7 marks. Q p6; S p9; R p88.

Givens: minutes. DE 11, EC 4, DF 6, DC 5, FG 5, DG 12, DK 3, DB 4, CB 5, GK 7, KB 9, BA 7, GH 6, GI 10, KI 4, BI 6, BL 4, HI 3, IL 6, IJ 12, LJ 5. Total 134 stated. Round trip from A.

**(a) 6 marks.** Ask: driving time of an optimal route. Odd vertices A, C, G, L: AL 11 (ABL) + CG 15 (CDKG) = 26; AC 12 (ABC) + GL 15 (GHIL) = 27; AG 21 (ABDKG) + CL 9 (CBL) = 30. Time 160.
Scheme: M1 the three sets of pairs; A1×3 one per total; m1 134 + their smallest; A1 CSO 160 (needs the first 5 marks). If M0, 160 scores SC2.
**(b) 1 mark.** Ask: appearances of B. 4. B1. Carries (a): B has degree 6, plus 2 from the repeated path ABL.

Report: method "widely" known, clear and accurate; "most common" errors were three or five odd nodes; 3 was "frequently seen" in (b) (6 halved, ignoring the repeats).
Own check: agrees.
Printed defect: the stem (Q p6) describes three police cars at A, E and J driving to an emergency at G, but no part asks about it; a shortest-path part appears to have been cut (J). Shortest times to G would be A 21, E 19, J 20 (own working, not asked).

### L1-7: Kruskal with two minimum spanning trees
DB2. 9 marks. Q p7; S pp9-11; R p88.

Givens: seven villages, hexagon with centre D, miles. BE 12, AB 17, BD 22, DE 6, EG 21, AD 10, DG 25, AC 8, CD 10, DF 26, FG 11, CF 16.

**(a) 5 marks.** Ask: Kruskal. ED 6, AC 8, AD or DC 10 (tie, one only), FG 11, BE 12, CF 16.
Scheme: M1 first 2 edges correct, no cycle, edges seen; A1 AD or CD third; A1 BE fifth; B1 6 edges; A1 all correct.
**(b) 1 mark.** 63. B1.
**(c) 3 marks.** Ask: draw both minimum spanning trees. Tree with AD and tree with CD. M1 spanning tree with 5+ edges; A1 one correct and labelled; A1 the other on a separate diagram.

Report: "almost always" very well answered; a "small minority" did not make the order clear or label diagrams.
Own check: agrees (exactly two trees).
Printed slip: R p88 places the diagrams in part (b); they are part (c).

### L1-8: police beat route inspection
DB3. 6 marks. Q p8; S p11; R p88.

Givens: minutes. AB 15, BC 7, CD 12, AE 14, BF 13, BG 8, CG 13, DH 14, EF 15, FG 15, GH 12, EI 13, FJ 8, JG 5, GK 13, HL 13, IJ 15, JK 7, KL 12. Total 224 stated. Round trip from A.

**(a) 5 marks.** Odd vertices C, E, H, K: CE 35 + KH 24 = 59; CK 25 + EH 40 = 65; CH 25 (CGH) + EK 30 (EFJK) = 55. Length 279.
Scheme: M1 three correct sets of pairs; A2,1 three (two) totals; M1 224 + their smallest (PI by 279); A1 CSO 279 with totals seen.
No working: no special case printed; the A1 requires the totals.
**(b) 1 mark.** Appearances of J: 3. B1.

Report: "wasn't answered very well" though zero scores were "very rare"; "less than half" got the required lengths right in (a); in (b) 2 was "the popular answer".
Own check: agrees.

### L1-9: school visits: table completion, both bounds, interval
DB4 (with DB1, DB2). 19 marks. Q pp9-10; S pp12-14; R p88.

Givens: network of seven schools, miles: AB 2, BD 3, AD 4, AC 6, DF 12, DE 4, EF 10, FG 20, CE 13, EG 19. Table 1 gives shortest distances except row and column E: AB 2, AC 6, AD 4, AF 16, AG 27, BC 8, BD 3, BF 15, BG 26, CD 10, CF 22, CG 32, DF 12, DG 23, FG 20.

**(a) 2 marks.** Ask: complete the table. E to A 8, B 7, C 13, D 4, F 10, G 19. B1 five correct; B1 all.
**(b)(i) 4 marks.** Nearest neighbour from B: B A D E F G C B = 2 + 4 + 4 + 10 + 20 + 32 + 8 = 80. M1 tour with at least 6 vertices; A1 all 7; A1 correct order; B1 80.
**(b)(ii) 2 marks.** Actual route: B A D E F G E C A B (G to C is GEC, C to B is CAB). M1 expands GC or CB; A1 both.
**(b)(iii) 1 mark.** Other starts gave 77, 77, 77, 76, 77, 76. Best upper bound 76. B1F, the smaller of 76 and their (b)(i).
**(c)(i) 4 marks.** Prim from A on Table 2 (E removed): AB 2, BD 3, AC 6, DF 12, FG 20. Matrix layout: circle chosen entries, cross out rows, number the columns 1-6 (A 1, B 2, D 3, C 4, F 5, G 6).
Scheme: M1 matrix form with 4+ circled values and 4+ lines; A1 C added fourth; B1 any 5 values circled; A1 all circled values and lines (or mirror image), order of vertices clear; omission of G's line condoned.
**(c)(ii) 3 marks.** Lower bound: 43 + two shortest edges at E (4 and 7) = 54. B1 43; M1 their 43 + 2 different edges from E; A1 54. SC: 54 with no working 2/3.
**(c)(iii) 1 mark.** Other deletions gave 50, 48, 52, 51, 56, 64. Best 64. B1.
**(d) 2 marks.** 64 ≤ T ≤ 76, which must be written in symbols. B1 B1.

Report: (a) "very few" errors. (b)(i): writing the tour under the table "usually" earned full marks; working only in the table "often" hid the order. (b)(ii): a "surprising number" repeated the (b)(i) tour. (b)(iii) "usually" correct. (c)(i) "poorly answered": "many" did not work on Table 2 and "few" showed the edge order. (c)(ii) worse: "many" gave the tree length as the bound; a "larger number" deleted a further vertex. (c)(iii) and (d) "quite well" by the majority.
Own check: agrees. Own search: true minimum 75.
Printed defect: the scheme matrix (S p13) shows 23 for CF and FC; the question table has 22. The tree is unaffected.

### L1-10: Prim on two clusters joined by one road
DB2. 9 marks. Q p11; S pp14-15; R p88.

Givens: miles. AB 6, BD 7, AD 4, AC 16, CD 18, DE 19, EF 20, FI 17, FG 21, EG 10, GI 12, EH 14, GH 24, HI 13. DE is the only link between the two halves.

**(a)(i) 4 marks.** Prim from A: AD, AB, AC, DE, EG, GI, IH, IF. M1 first 3 correct, 6+ edges, no cycles, edges not lengths; B1 8 edges; A1 GI sixth; A1 all.
**(a)(ii) 1 mark.** 97. B1.
**(a)(iii) 2 marks.** M1 spanning tree with 6+ edges; A1 all correct with labels.
**(b) 2 marks.** Last edge from (i) D: IF; (ii) H: AC. B1, B1.

Report: "almost always very well answered"; in (b) weaker students "often" confused edge and vertex.
Own check: agrees. No ties; unique tree.
