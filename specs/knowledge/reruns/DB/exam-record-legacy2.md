# DB networks: exam record, legacy pack 2

Built by build-legacy2. Sources: legacy pack 2 questions (L2.pdf, 50 pages) and its mark schemes and reports (L2m.pdf, 68 pages). The pages are private and are not copied here; everything below is in this record's own words.

Status: built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

## How to read this record

- Page references: **Q** = page of L2.pdf; **S** = page of L2m.pdf holding the scheme; **R** = page of L2m.pdf holding the report comment.
- Ids L2-1 to L2-58 follow pack order.
- **Series, year and level: none is printed** for any entry, on the question, scheme or report pages.
- Every question was solved from the question page before its scheme was read. **Check** lines say whether the scheme agrees.
- **(J)** marks a judgement of this record, not something printed.
- Mark codes are given as printed. In this export a code usually sits under the note it belongs to, and several schemes print fewer or more codes than the part has marks.
- **No working** says what a right answer without working earns, only where the scheme says.
- **Report** is given with part, proportion and qualifier as printed. "None" means no comment is printed for that entry.
- Legacy entries show question styles only. No marking rule is drawn from them.

## Entries

### L2-1 · travelling salesman, directed times · 8 marks · Q1, S2, R64

- **Givens:** directed network on 4 places in minutes. AB8, BA12, AC6, CA5, AD11, DA14, BC8, CB4, BD7, DB9, CD16, DC14.
- **(a)(i) [4]** Ask: nearest neighbour upper bound from A. Steps: A→C 6, C→B 4, B→D 7, D→A 14; total 31. Carries: the start A. Scheme: M1 a tour; M1 starts and ends at A; A1 order ACBDA; B1 31.
- **(a)(ii) [2]** Ask: how many tours there are. 3×2×1 = 6. Scheme: M1 product or listing, A1 6; a special case gives 1 mark for the answer 3.
- **(b) [2]** Ask: number of tours with n other places. n!. Scheme: M1 A1 for the factorial.
- **Report:** (a) well answered; in (a)(ii) many listed every tour; very few correct in (b), though many earned one mark by seeing a factorial was needed.
- **Check:** agrees. Printed defects: none found.

### L2-2 · minimum spanning tree (Prim) · 6 marks · Q2, S3, R64

- **Givens:** network of 8 towns (P, N, S, D, M, R, Y, L). P–N72, P–D56, P–M68, P–R69, P–L84, N–D13, N–S12, D–S11, D–R42, D–M20, S–M15, M–R31, M–Y46, R–L26, R–Y22, L–Y24.
- **(a) [5]** Ask: Prim from R, showing working; total length. Order: RY22, YL24, RM31, MS15, SD11, SN12, DP56; total 171. The tree is unique and there is no tie in the order. Carries: the edge set to (b).
- **Working expected:** list of arcs in the order added; a matrix version is allowed if the order of choice is shown.
- **Scheme:** B1 correct algorithm seen; M1 seven edges; B1 YL second; A1 all in correct order; A1 (printed after the note below). **No working / Kruskal:** M0 B1 A0 B1 B1F, at most 3 of 6 for the question.
- **(b) [1]** Draw the tree. B1 follow-through.
- **Report:** those who listed the arcs did well; common mistake was taking D–N where S–N is needed; some made a matrix first; candidates should know both versions of Prim, and with the matrix version must show the order of arcs.
- **Check:** agrees. **Printed defects:** the scheme's tree drawing is cut off at the foot of S3; code positions are offset from their notes.

### L2-3 · route inspection and spanning tree on a unit lattice · 10 marks · Q3–4, S4, R64

- **Givens:** triangular lattice of 16 vertices A to P with 33 edges, each of length 1; A is the left corner, P the right corner.
- **(a)(i) [1]** Shortest A to K: 3 (ABDK). B1.
- **(a)(ii) [2]** Minimum spanning tree length: 16 vertices so 15 edges, 15. M1 for n−1, A1.
- **(b)(i) [4]** Route inspection from A: odd vertices A and P; repeat a shortest A–P path of 3; 33+3 = 36. M1 (odd A, P), M1 (all edges plus repeats, above 30), A1 (all plus 3), B1 36.
- **(b)(ii) [1]** Edges used twice: AE, EL, LP. B1. Carries to (iii).
- **(b)(iii) [2]** AE and LP removed: odd vertices become E and L, one edge apart; 31+1 = 32. M1, A1 follow-through (their length − 2 + 1).
- **Report:** (a) well answered; (b)(i) good attempts although a significant number used 16+2 or 3; (b)(ii) common mistake was leaving out EL; (b)(iii) a good discriminator, candidates not seeing that E and L become the odd vertices.
- **Check:** agrees. Printed defects: none found.

### L2-4 · travelling salesman, cleaning times (directed) · 14 marks · Q4, S5–6, R64

- **Givens:** From/To table of 6 flavours B, L, O, P, R, S (minutes). Rows: B: L25 O20 P20 R27 S25. L: B15 O10 P11 R15 S30. O: B5 L30 P15 R20 S19. P: B20 L25 O15 R25 S10. R: B10 L20 O7 P15 S15. S: B15 L25 O19 P10 R20. Production repeats as a cycle and can start only with R or S.
- **(a)(i) [3]** Show nearest neighbour from S gives 85: S P O B L R S = 10+15+5+25+15+15. M1 a tour from S; M1 visits all the others (independent); A1 order.
- **(a)(ii) [4]** Same from R: R O B P S L R = 7+5+20+10+25+15 = 82. M1, M1, A1 order, B1 82.
- **Working expected:** read along the row of the current flavour (the table is not symmetric), take the least entry among unused flavours, and return to the start.
- **(b) [2]** Why upper bounds: each is an actual cycle; a better one may exist. E1 it is a tour, E1 it may be improved on.
- **(c) [5]** S first then R: improved upper bound. S R O B L P S = 20+7+5+25+11+10 = 78. This is **not** nearest neighbour: nearest neighbour after SR takes P from B and totals 107. M1 a tour starting SR or visiting all; A1 starts SRO; A1 starts SROB; A1 all correct; B1 78. Brute force (J): 78 is the best cycle containing S then R.
- **Report:** some did not notice the table is not symmetric and missed 85; a significant number did not close the tour (S, P, O, B, L, R), then repeated this in (a)(ii); (b) the worst answered part on the paper although standard bookwork; (c) attempted, but the majority obtained 107 and seemed unconcerned that it was larger than (a).
- **Check:** agrees. Printed defects: none found.

### L2-5 · travelling salesman, bounds · 13 marks · Q5, S6–8, R64

- **Givens:** symmetric table, office O and rooms 1–5. O–1..5: 44, 52, 54, 50, 48. 1–2..5: 56, 50, 54, 53. 2–3..5: 66, 62, 61. 3–4, 3–5: 64, 62. 4–5: 60.
- **(a)(i) [2]** Time for O-1-2-3-4-5-O: 338. M1 A1.
- **(a)(ii) [2]** Why an upper bound: it is a tour, it may be improved. E1, E1.
- **(b) [4]** Nearest neighbour from O: O 1 3 5 4 2 O = 330. M1 starts and ends at O; M1 visits all; A1 order; B1 330.
- **(c) [5]** Lower bound ignoring the office: minimum spanning tree of rooms 1–5 (13, 15, 14, 12: all joined to room 1) = 213; add the two shortest office links 44+48; 305. M1 A1 (four-edge tree), B1 213, M1 links from office, A1 305. Also accepted with M1 A1: 213 + 2×44 = 301 (weaker bound).
- **Report:** candidates could find upper and lower bounds; the weakness was understanding what they are; very few correct answers to (a)(i) (as printed; (J) the explanation in (a)(ii) seems to be meant).
- **Check:** agrees; true optimum 328 (J, brute force). Printed defects: none found beyond the report's part reference (J).

### L2-6 · minimum spanning tree (Kruskal) · 6 marks · Q6, S9, R64

- **Givens:** 10-town network. AB8, BE8, EH9, AD5, AC9, BD2, DE13, EG3, DG14, GH6, HJ4, GJ12, CD3, DF15, FG1, GI16, IJ5, CF7.
- **Ask:** Kruskal showing the order of choice, draw the tree, give its length. Steps: FG1, BD2, CD3 and EG3 (either order), HJ4, AD5 and IJ5 (either order), GH6, CF7; length 36. Unique tree.
- **Scheme:** M1 correct algorithm; A1 starts FG; A1 follow-through; A1 follow-through; B1 36; B1 drawing. **No method:** at most 3 of 6 (a 9-edge tree of length 36).
- **Report:** generally well done except by the very weakest; mistakes in the drawing of the tree.
- **Check:** agrees. Printed defects: none found.

### L2-7 · route inspection with an unknown length · 12 marks · Q6, S9–11, R64

- **Givens:** network of streets for a police patrol from B; x > 0.5. AE 7, AB 6, EB 2x−1, ED 4, DC x+2, BC 5. Odd vertices B and E.
- **(a) [1]** Why a B–E route must be repeated: B and E are odd. E1.
- **(b) [2]** The B–E routes and lengths: BE 2x−1; BAE 13; BCDE x+11. B2,1,0.
- **(c) [4]** x = 10: length and route. Repeat BAE (13): 53+13 = 66; for example B A E B C D E A B. B1 repeat BAE; M1 A1 66 (M1 for 53 plus a route); B1 route of the right number of letters (scheme example BAEDCBEAB).
- **(d) [5]** Show which route is never used: BCDE. Compare: x+11 < 2x−1 needs x > 12, x+11 < 13 needs x < 2; these cannot both hold. Scheme: M1 M1 inequalities (x<7 and x<12; x<7 and x>2; x>12 and x<2), A1, E1 not BCDE. Alternatives: M1 A1 that x ≤ 2 gives BE < BCDE, M1 A1 that x > 2 gives BAE < BCDE, E1; a full table of x = 1 to 11 earns M2 A2 E1; a special case, "Either 1/5 (no explanation of values)", gives only 1 of the 5 marks for substituting values with no explanation.
- **Carries:** (b)'s three expressions into (c) and (d).
- **Report:** a good discriminator; in (c) wrong choice of repeated route after substituting x = 10; (d) answered well only by the best; full marks needed an argument for every x, and a significant number substituted random values and thought that was a proof.
- **Check:** agrees. **Printed defects:** the scheme's line for BAE < BE turns 13 < 2x − 1 into x < 7; it should be x > 7 (S11). The conclusion is unaffected.

### L2-8 · travelling salesman, bounds · 10 marks · Q7, S11–12, R64

- **Givens:** symmetric table of 6 football grounds M, B, C, P, S, T. M: B19 C26 P32 S8 T31. B: C43 P21 S22 T36. C: P42 S19 T23. P: S36 T26. S: T27.
- **(a) [4]** Nearest neighbour from M: M S C T P B M = 116. M1 starts and ends at M; M1 visits all; A1 order; B1 116 (special case: 97 scores 2 of 4).
- **(b) [5]** Lower bound by deleting M: spanning tree on the other five BP21, SC19, BS22, CT23 = 85; two shortest from M 8 and 19; 112. M1 a spanning tree, A1 four edges, B1 85, A1 follow-through: main answer 85 + 8×2 = 101, "or" 85+8+19 = 112.
- **(c) [1]** 112 ≤ optimal ≤ 116. B1 follow-through; accepts 101 or 112 as the lower end.
- **Report:** a significant number scored all 10; common weaknesses were not applying nearest neighbour (an alphabetical tour); in (b) some built a tour from B round to B after deleting M and added 27; in (c) a number wrote strict inequalities, wrong because the bounds themselves are possible.
- **Check:** disagrees on the main answer in (b): the usual two-shortest-edges method gives 112, and 101 is only a weaker bound (J). Optimum 116 (J).
- **Printed defects:** the scheme writes the tree as a chain B→P→S→C→T, which is not the tree (the edges are BP, BS, SC, CT).

### L2-9 · Eulerian graphs and unit route inspection · 8 marks · Q8, S12–13, R65

- **Givens:** three graphs on vertices A to G. G1: AB, BC, CD, DE, EF, FA, BG, GC (8 edges). G2: G1 plus GF, GE (10). G3: G2 plus BF, CE (12).
- **(a) [4]** Which are Eulerian: G1 no (B, C odd; semi-Eulerian); G2 no (B, C, E, F odd); G3 yes. M1 B1 first graph (considering vertices), B1, B1.
- **(b) [4]** Shortest closed route length with unit edges: 9, 12, 12. M1/B1 (considering repeats), B1 10+2 = 12 (repeat BC and FE), B1 12+0 = 12; listing postman routes allowed.
- **Report:** well answered, many scoring all 8; for G1 many said semi-Eulerian, which was accepted; some listed routes when only lengths were asked and were not penalised.
- **Check:** agrees on the lengths. **Printed defects:** the scheme's line for G1 in (b) shows 8 edges with no repeat, so the answer 9 is missing.

### L2-10 · minimum spanning tree and lower bound · 10 marks · Q9, S14–15, R65

- **Givens:** road network on Lanzarote. SA23, ST19, SH23, SB44, AT7, AC14, TN6, TC8, NC10, NH24, NB20, CB22, HB21. A is Arrecife.
- **(a) [5]** Prim from A, show the final network: AT7, TN6, TC8, TS19, NB20, BH21; 81. B1 81; M1 correct Prim; A1 TS fourth; A1 NB fifth; B1 tree. **Kruskal or other:** at most 3 of 5 (M1 B1 B1).
- **(b)(i) [3]** Lower bound deleting A: tree without A is 81−7 = 74; two shortest from A are 7 and 14; 95. B1 follow-through 74; M1 74 + 2×7 "or" 74+7+14; A1 follow-through 88, "= 95".
- **(b)(ii) [2]** Why the bound cannot be achieved: the tree plus the two edges at A is not a single cycle (T would be joined to more than two places). E2,1: joining A to T twice does not give a tour, or four loose ends.
- **Report:** (a) routine, yet many lost marks by using Kruskal or showing only the final tree; a significant proportion of Prim users made careless errors; (b)(i) routine, with full marks available after an earlier error; (b)(ii) poorly answered, the vast majority saying the graph is not Eulerian instead of that no Hamiltonian cycle results.
- **Check:** disagrees on the main answer in (b)(i): 88 doubles the shortest edge; 95 is the standard bound (J). Optimum 112 (J).
- **Printed defects:** two different lower bounds printed together. In (b)(ii) the scheme counts 4 single nodes after joining A to T twice; there are three (S, C, H). Four is the count with A joined to T once; with A joined to T and to C there are two (S, H) (J).

### L2-11 · travelling salesman with algebraic distances · 11 marks · Q10, S15–16, R65

- **Givens:** symmetric table for planets M, J, S, N, P in terms of x: MJ 3x+6, MS x+24, MN 2x+17, MP 5x, JS x+4, JN 2x−3, JP 3x−2, SN x+13, SP 2x−1, NP x+6.
- **(a) [3]** J is nearest to M: x < 9 (against MS), x < 11 (against MN), x > 3 (against MP). B1 B1 B1, −1 for using equals signs; a special case covers reading J→M wrongly (B2).
- **(b) [3]** For an integer x the nearest neighbour tour is uniquely M J S P N M. At J, S beats N and P: x+4 < 2x−3 gives x > 7; x+4 < 3x−2 gives x > 3. M1 A1, A1.
- **(c) [5]** Hence x and the tour length: 7 < x < 9, so x = 8; 30+12+15+14+33 = 104. B1 x>3, B1 x<9, B1 x>7, B1 x = 8, B1 104 (2x > 6 ignored).
- **Carries:** inequalities from (a) and (b) into (c).
- **Report:** candidates were led through in stages; nearly all scored some marks and those who followed the instructions scored full marks.
- **Check:** agrees. **Printed defects:** the scheme's (b) prints the first comparison as x = 4 < (2x−3) instead of x+4.

### L2-12 · Prim and route inspection · 11 marks · Q11, S17–18, R65

- **Givens:** network of 9 towns A to I. DB4, DG1, BG6, BA8, BE8, GE7, GI6, AE7, EI16, AC6, CE9, EH8, IH7, CH9, CF8, HF11; total 121.
- **(a) [6]** Prim from A: AC6, AE7, EG7, GD1, DB4, GI6, IH7, CF8; length 46. M1 correct algorithm; A1 AE second; M1 eight edges; A1 DB fifth; A1 all correct; B1 46. **Kruskal or no working:** at most 3 of 6.
- **(b)(i) [4]** Optimal route inspection route from A, shortest distances by inspection: odd vertices A and I; repeat A B D G I = 19. M1 odd A, I (may be implied); A1 the 19 path; M1 121 plus their repeat; B1 a route (each vertex visited: A3, B3, C2, D2, E3, F1, G3, H2, I2).
- **(b)(ii) [1]** Length 140. B1.
- **Report:** (a) high marks, though a significant number of scripts had careless slips; in (b) candidates saw that A to I is repeated but did not use the tree from (a) to find the least extra distance. That advice is wrong here (J): the path A to I in the tree, A E G I, is 20, and the shortest path, A B D G I, is 19.
- **Check:** agrees. **Printed defects:** the scheme calls the repeated A–I path a minimum connector.

### L2-13 · route inspection and counting pairings · 10 marks · Q12, S18–19, R65

- **Givens:** gritting network. AB5, AC7, BC6, BD14, BE9, BF12.5, FE16, CD4.5, DE8; total 82.
- **(a)(i) [1]** Why each road cannot be travelled once only: there are odd vertices. E1; the scheme says that "Eulerian" alone is not enough.
- **(a)(ii) [6]** Odd vertices B, C, D, E. BC+DE = 14; BD+CE = 10.5+12.5 = 23; BE+CD = 13.5. Length 95.5; for example A B C D E F B E B D C A. M1 considering odd vertices; A2,1,0 three pairings; M1 82 plus their least; A1 follow-through 95.5; B1 route.
- **(b)(i) [1]** Pairings of 6 odd vertices: 15. B1.
- **(b)(ii) [2]** n odd vertices: (n−1)(n−3)…×3×1. M1 A1.
- **Report:** a disappointing number failed to pair the odd vertices correctly; a surprising number with the right length wrote no route; (b) the hardest part of the paper, only a few getting (b)(ii).
- **Check:** agrees. **Printed defects:** in the scheme's BD+CE line the two values are the wrong way round (BD 10.5, CE 12.5).

### L2-14 · minimum connector, nearest neighbour, lower bound from a table · 13 marks · Q13–14, S20–21, R65

- **Givens:** table of distances among 7 places R, C, Md, S, Mn, L, W (printed three times on Q13–14, two copies labelled as figures for working). RC3, RMd7, RS8, RMn6, RL5, RW4; CMd9, CS6, CMn8, CL7.5, CW6.5; MdS14, MdMn12, MdL11.5, MdW12; SMn13, SL12, SW11; MnL10, MnW9; LW8.
- **(a) [5]** Minimum connector: RC, RW, RL, CS, RMn, RMd; 31. M1 correct algorithm; M1 six edges; A1 uses C–S; A1 correct tree; B1 31.
- **(b) [4]** Nearest neighbour from R: R C S W L Mn Md R = 57. M1, M1, A1 full cycle, B1 57.
- **(c) [4]** Lower bound by deleting R, "from the connector in (a)": the tree on the other six must be found afresh: CS, CW, CL, CMn, CMd = 37; add 3+4; 44. M1 A1 the tree, M1 37+2×3 (37+3+4 allowed), A1 follow-through 43, then "= 44".
- **Working expected:** table method or a drawn network; the report says few drew the network.
- **Report:** candidates worked on the insert and only a few drew the network; a significant number used nearest neighbour in (a) and doubled the minimum connector in (b); (c) a good discriminator, with most marks still available after a numerical slip in the tree.
- **Check:** disagrees on the main answer in (c): 43 doubles the shortest edge; 44 is the standard bound (J). Optimum 57 (J), so (b) is optimal.
- **Printed defects:** (c) has a stray capital I after "lower bound", and its wording suggests deleting R from the tree of (a), which would not give a spanning tree of the rest; two lower bounds are printed together in the scheme.

### L2-15 · Kruskal · 6 marks · Q15, S21–22, R65

- **Givens:** 8-vertex network. AB8, AH12, AD8.5, BD5.5, BC7, HG6.5, HF13.5, DC9, DE9.5, GF9, GE13, FE6, CE11.5.
- **Ask:** Kruskal showing order, final tree and length: BD, FE, HG, BC, AB, (AD and DC rejected), GF, DE; 51.5.
- **Scheme:** M1 correct algorithm; A1 starts BD; A1 FE second; A1 HG third; B1 correct tree; B1 length. **Prim or no method:** up to 4.
- **Report:** generally well done, though some used Prim; not drawing the tree or not stating the length lost marks.
- **Check:** agrees on the tree. **Printed defects:** the scheme prints the length as 5.15 for 51.5.

### L2-16 · spanning trees and Hamiltonian cycles in general graphs · 7 marks · Q15, S22, R65

- **(a) [1]** Edges in a minimum spanning tree of a 4-vertex graph: 3. B1.
- **(b)(i) [1]** For the complete graph on n vertices: n−1. B1.
- **(b)(ii) [2]** Number of Hamiltonian cycles in the complete graph: (n−1)!/2 distinct cycles (J). Scheme: M1 A1 for (n−1)!.
- **(c) [3]** Sketch a connected 4-vertex graph with arc lengths 4, 4.5, 5, 6.5, 7, 8, 9 whose minimum spanning tree is 17. The only three of these totalling 17 with a tree are 4, 5, 8 (J), so 4.5 must close a cycle with 4 alone: two parallel arcs, or else be a loop (J). Each arc lighter than 8 must join vertices already joined by 4 and 5, so at least one of 6.5 and 7 is also a parallel arc or a loop (J). Seven arcs on four vertices cannot be a simple graph (at most six). Scheme codes: M1, M1 connected, A1 tree 17, A1 other arcs; the drawing has two parallel pairs, 4 with 4.5 and 5 with 6.5, then 7, 8, 9.
- **Carries:** (a) to (b)(i).
- **Report:** most made a reasonable attempt, very few scored full marks; many did not link (a) and (b)(i); in (c) many drew a correct tree but very few added the other arcs successfully.
- **Check:** disagrees on (b)(ii) if a cycle is counted once regardless of direction: (n−1)!/2 (J).
- **Printed defects:** (c) is worth 3 but four codes are printed; the wording does not warn that repeated edges are needed.

### L2-17 · route inspection with an unknown length · 6 marks · Q16, S23, R65

- **Givens:** network for a traffic warden, x > 0. AB14, AC 10+2x, AD13, BC12, BE12, BF29, CE10, CD13, ED12.5, DF31, two E–F arcs 16 and 13+x. Odd vertices A and E.
- **(a) [1]** Why part of A to E is repeated: A and E are odd. E1.
- **(b) [2]** A C E is the second shortest A–E route: 25.5 < 20+2x ≤ 26, so 2.75 < x ≤ 3 (at x = 3 it ties with A B E). M1 inequality with 20+2x; A1 2.75 < x ≤ 3, in words allowed, and x < 3 allowed; a special case gives 1 of 2 for stating x = 3 and x = 2.75.
- **(c) [3]** Least distance in x and a route: total of arcs 185.5+3x; repeat A D E (25.5); 211+3x; for example A B C A D C E B F E F D E D A (vertex visits: A3, D3, E3, B2, C2, F2). M1 185.5+3x; A1 211+3x; B1 route repeating ADE.
- **Carries:** (b) fixes which A–E route is shortest for (c).
- **Report:** many knew odd vertices mattered in (a) but elaborated vaguely, not penalised; most attempted (b), many with poor arithmetic; some did not link (b) and (c) and repeated ACE.
- **Check:** agrees (the scheme's route is valid). Printed defects: none found.

### L2-18 · travelling salesman, changeover table · 13 marks · Q17, S24–25, R66

- **Givens:** symmetric table for A to G. A–B..G: 13, 17, 18, 16, 15, 14. B–C..G: 19, 16, 18, 17.5, 16.5. C–D..G: 24, 22, 21.5, 22. D–E..G: 23, 22, 21. E–F, E–G: 20, 19. F–G: 18.
- **(a)(i) [2]** Total for A B C D E F G A: 131. M1 A1; 117, or a route stopping at G, earns B1.
- **(a)(ii) [2]** Why an upper bound: it is a tour, it may be improved. B1, E1.
- **(b) [4]** Nearest neighbour from A: A B D G F E C A = 127. M1 starts and ends at A; m1 visits all; A1 order; B1 127 (special case: 110, or the correct route ending at C, scores B2; if returning and getting 220, then B1).
- **(c) [5]** Lower bound ignoring A: tree on B to G (BD16, BG16.5, BF17.5, BE18, BC19) = 87; add 13 and 14; 114. Codes M1, A1 (five edges), B1 87, M1; main line 87+2×13 = 113 "or 87+13+14 = 114", follow-through.
- **Report:** candidates well prepared; most scored well, very few full marks; many vague answers and simple arithmetic errors in (a)(ii); in (c) many included A, and others made a cycle from B to B and added two shortest distances from B.
- **Check:** disagrees on the main answer in (c): 114 is the standard bound (J). Optimum 127 (J).
- **Printed defects:** (c) is worth 5 but four codes are printed; two bounds printed together.

### L2-19 · directed graph from a matrix · 4 marks · Q18, S25–26, R66

- **Givens:** From/To matrix on A to D, rows A: 0 2 1 0; B: 1 0 1 1; C: 1 1 2 2; D: 1 0 3 1.
- **(a) [3]** Draw the directed graph: A→B twice, A→C, B→A, B→C, B→D, C→A, C→B, two loops at C, C→D twice, D→A, D→C three times, one loop at D. B1 a directed graph partly correct; B1 the loops at C and D; B1 fully correct.
- **(b) [1]** Why directed: the matrix is not symmetric. E1.
- **Topic (J):** graphs and their matrices.
- **Report:** straightforward, but a number took the entries to be lengths and argued from unequal distances.
- **Check:** agrees with the answer to (b); disagrees with the scheme's drawing.
- **Printed defects:** the scheme's graph does not match the matrix: B–C has two arcs each way and C→D has one arc. At C it draws one circle carrying two arrow marks, which by the drawing's own convention probably means the two loops the matrix needs (J).

### L2-20 · shortest piping (spanning tree) for rows of plants · 9 marks · Q18–19, S26–27, R66

- **Givens:** plants 1 m apart in rows 2 m apart; water mains 5 m from the first plant. The picture shows rows of 8, 8, 8, 3, 3 (30 plants).
- **(a) [3]** Show 376 m for 365 plants (seven rows of 50 and one of 15): along rows 7×49+14 = 357, between rows 7×2 = 14, mains 5. M1, M1, A1.
- **(b) [1]** Least length for 30 plants: scheme 29+5 = 34 (one row). B1.
- **(c) [3]** m rows of n plants: m(n−1) + 2(m−1) + 5 = mn+m+3. M1 along rows or between rows; A1 the other; A1 cao.
- **(d) [2]** x plants in rows of 60: m = x/60, so 61x/60 + 3. M1 (or using (c)), A1 cao.
- **Carries:** (c) into (d).
- **Report:** a good discriminator, a number scoring full marks; only the most able handled the algebra in (d).
- **Check:** agrees on (a), (c), (d). (b) is ambiguous (J): 34 is right if the layout is free, but the picture's layout of 30 plants needs 38.
- **Printed defects:** the scheme prints "Mairs" for mains, and writes the (d) expression as 61n/60+3 although the question uses x.

### L2-21 · route inspection on pitch lines · 8 marks · Q19–20, S27–28, R66

- **Givens:** (a) a 50 by 20 rectangle A B C (top), F E D (bottom) with a centre line BE; AB, BC, FE, ED 25; AF, BE, CD 20. (b) the same with a semicircular goal line of radius 5 at each end: on AF, AP 5, PQ 10, QF 5 and arc PXQ; on CD, CR 5, RS 10, SD 5 and arc RYS.
- **(a) [3]** Start and finish at A: distance and a route. Odd B, E; repeat BE; 160+20 = 180; for example A B E B C D E F A. M1 A1 B1.
- **(b)(i) [2]** Which vertices are suitable starting points for a closed route: scheme B, E, P, Q, R, S (the odd vertices); B2, or B1 for four correct. (J) A closed route has the same length from any start, so every point is suitable.
- **(b)(ii) [3]** Optimal route and length: repeat BE 20, PQ 10, RS 10; 160+10π+40 = 200+10π ≈ 231.4. B1 route repeating PQ, RS, EB; M1 correct method (lengths); A1 cao 200+10π, AWRT 231.4.
- **Report:** candidates were expected to find and pair odd vertices; answered well, the majority scoring full marks.
- **Check:** agrees on (a) and (b)(ii); disagrees on (b)(i) (J). Printed defects: (b)(i) as worded does not ask for the odd vertices the scheme expects (J).

### L2-22 · spanning tree and travelling salesman on a network · 12 marks · Q20–21, S28–29, R66

- **Givens:** network of 8 towns. XY20, YZ11, YE3, YD10, XE14, XA9, ED8, EA14, AD19, AB11, BD5, BC4, CD4, DZ8, ZC11.
- **(a) [3]** Minimum spanning tree: XA9, AB11, BC4, CD4, DE8, DZ8, EY3; 47. M1 correct algorithm, A1, A1 cao 47.
- **(b)(i) [2]** Nearest neighbour from Z: Z D C B A X E Y Z = 64. M1 A1.
- **(b)(ii) [3]** From Y: Y E D C B A X, then Z is not joined to X, so return through visited towns: X E Y Z Y; 78. M1, M1 for going back through X E Y, A1 cao 78.
- **(c) [3]** Delete X: tree on the rest 38, plus 9 and 14 = 61. B1 38, M1 38+14+9, A1 follow-through; 38+2×9 = 56 allowed.
- **(d) [1]** 61 ≤ L ≤ 64. B1 follow-through.
- **Carries:** bounds from (b) and (c) into (d); the best upper bound is from (b)(i).
- **Report:** any suitable algorithm allowed in (a), with a number of careless slips; getting back to Y after X was demanding (printed as part (c)(i), meaning (b)(ii) (J)); the last two parts answered well.
- **Check:** agrees. Optimum 64 (J). **Printed defects:** the question calls both answers in (b) improved upper bounds although 78 is larger than 64; the multiplication sign in the scheme's alternative is garbled.

### L2-23 · Kruskal from a distance chart · 5 marks · Q21, S29–30, R66

- **Givens:** triangular chart for Bradford, Halifax, Harrogate, Huddersfield, Leeds, Wakefield. Br–Ha10, Br–Hg20, Ha–Hg30, Br–Hu12, Ha–Hu8, Hg–Hu32, Br–Le13, Ha–Le22, Hg–Le19, Hu–Le24, Br–Wa15, Ha–Wa22, Hg–Wa32, Hu–Wa14, Le–Wa12.
- **(a) [4]** Kruskal, showing working at each stage: Ha–Hu 8, Br–Ha 10, (Br–Hu rejected), Le–Wa 12, Br–Le 13, (Hu–Wa, Br–Wa rejected), Hg–Le 19.
- **(b) [1]** Length 62.
- **Working expected:** a sketch at each stage (the scheme draws five).
- **Scheme:** M1 correct algorithm, starting Ha–Hu; A1 Ha–Hu first; A1 Le–Wa next rather than a Huddersfield edge; A1 cao final tree. (b) B1 62.
- **Report:** not as well answered as corresponding questions in earlier years; working not shown was penalised; candidates must know the chosen edge need not join the tree so far; some had trees with only four edges.
- **Check:** agrees. **Printed defects:** the scheme's last sketch has no label on the Leeds node (S30).

### L2-24 · route inspection with four odd vertices · 6 marks · Q21–22, S31, R66

- **Givens:** network on A, B, C, D with AB8, AC5, AD4, BC7, DC10, BD5.5; all four odd.
- **(a) [2]** The pairings: AB+CD, AC+BD, AD+BC. B2 (B1 for two).
- **(b) [3]** Sums of shortest distances and route length: AB+CD = 8+9 = 17 (C to D through A); AC+BD = 5+5.5 = 10.5; AD+BC = 4+7 = 11; 39.5+10.5 = 50. B1 17 using 9; B1 both others; B1 follow-through 50.
- **(c) [1]** Least number of extra edges to make the graph Eulerian: 2. B1.
- **Carries:** (a) into (b).
- **Report:** answered well by the majority, many scoring full marks.
- **Check:** agrees. **Printed defects:** the scheme labels the 10.5 line AB+BD instead of AC+BD.

### L2-25 · spanning tree of a graph with given edge lengths · 6 marks · Q22, S31–32, R66

- **Givens:** a connected graph on 5 vertices with edge lengths 7, 7, 7, 9, 11, 12, 13, 15, 16.
- **(a) [1]** "Fully connected" is explained; why this graph is not: that needs 10 edges and there are 9. E1.
- **(b)(i) [1]** Least possible length of a minimum spanning tree: 7+7+7+9 = 30. B1.
- **(b)(ii) [1]** Why it may not be achievable: the three 7s may form a cycle. E1.
- **(b)(iii) [3]** Sketch a graph whose minimum spanning tree has length 34: make the three 7s a triangle, then 7+7+9+11. M1 the 7s form a cycle, M1, A1 9 and 11 form no cycle. **Valid alternative (J):** 7+7+7+13 = 34, with 9, 11 and 12 each closing a cycle; the scheme does not mention it.
- **Report:** discriminating; all could attempt it, very few correct answers to (b)(iii).
- **Check:** agrees. **Printed defects:** the scheme says "loop" where it means cycle.

### L2-26 · route inspection and counting pairings · 10 marks · Q22–23, S32–33, R66

- **Givens:** road network. GB12, GS10, GC4, BC8.5, BW11, SC4.5, SW18, CW5.5; total 73.5. Odd G, B, S, W.
- **(a)(i) [1]** The three pairings. B1.
- **(a)(ii) [4]** Shortest inspection distance: GB+SW = 22, GW+BS = 22.5, GS+BW = 19.5; 93. M1 A2 (A1 for one correct pair), B1 73.5+19.5.
- **(b) [2]** Pairings of 6 odd vertices: 15. M1 A1.
- **(c) [3]** n odd vertices: (n−1)(n−3)…×1. M1 A2 (A1 for the (n−3) factor, A1 for ending at 1).
- **Report:** candidates could start and pair the odd vertices but found the shortest pairing difficult; a few got (b); no fully correct answers to (c).
- **Check:** agrees. Printed defects: none found.

### L2-27 · spanning tree and repeated lower bounds · 10 marks · Q23, S33–34, R66

- **Givens:** symmetric table for A to F. AB22, AC26, AD16, AE30, AF26, BC20, BD32, BE10, BF12, CD34, CE16, CF16, DE34, DF32, EF8.
- **(a) [4]** Minimum spanning tree: EF, BE, CE or CF (tie), AD, AB; 72. M1 Prim or Kruskal; A3 for the edges, −1 each error.
- **(b) [6]** Deleting E and deleting F are given as 84; find the other four lower bounds: A 104, B 88, C 88, D 104. M1, M1 (method, for one and for all), A1 each; for example delete A: tree 8+10+16+32 plus 16+22.
- **Report:** any suitable algorithm allowed in (a); candidates should then have seen that twice the tree is an immediate upper bound, and the explanation of it was poorly answered; the last two parts were accessible to all.
- **Check:** agrees. Optimum 106 (J). **Printed defects:** "Kruskal" is misspelt in the scheme; the report mentions an upper bound of twice the tree and its explanation, but the printed question has no such part, so a part seems to be missing (J).

### L2-28 · Prim from a table · 7 marks · Q24, S34–35, R66

- **Givens:** symmetric table for A to F. AB3, AC5, AD10, AE13, AF19, BC4, BD7, BE13, BF23, CD7, CE10, CF22, DE17, DF18, EF9.
- **(a) [5]** Prim, showing working: AB3, BC4, then BD 7 or CD 7 (tie, either), CE10, EF9. M1 overall method, A1 BC, A1 BD or CD without a cycle, A1 CE, A1 cao.
- **(b) [1]** Length 33. B1.
- **(c) [1]** Why Prim rather than Kruskal for a table. The scheme's reason: loops are easier to detect. E1.
- **Report:** (a) and (b) well answered; weaker candidates showed no working in (a) and were penalised; candidates should know how the two algorithms differ and their merits, yet very few scored (c).
- **Check:** agrees. Printed defects: none found.

### L2-29 · route inspection in a theme park · 7 marks · Q24–25, S35, R66

- **Givens:** paths SI145, IR140, RW165, SC80, CI60, CR80 (a bridge), IW90 (under the bridge), CW80; total 840. Odd R and W.
- **(a)(i) [2]** Shortest inspection walk from R: repeat R C W (160, shorter than RW 165). M1, A1 must show that repeat; for example R I S C R W I C W C R.
- **(a)(ii) [1]** Length 1000. B1.
- **(b)(i) [2]** A new service path so every vertex is even: joins R and W. B1, E1.
- **(b)(ii) [2]** It makes the walk shorter; largest integer length: 840+l < 1000, so 159. M1 l < 160 (80+80), A1 159 (160 earns the special case B mark).
- **Carries:** (a)(ii) into (b)(ii).
- **Report:** well answered, though a number did not see the quickest R to W is through C; some missed that an integer was required.
- **Check:** agrees. Printed defects: none found.

### L2-30 · nearest neighbour upper bound · 4 marks · Q25, S36, R66

- **Givens:** distances in km among A to D: AB120, AC80, AD60, BC75, BD90, CD65.
- **(a) [3]** Tour from A by nearest unvisited town: A D C B A = 320. M1 A1, A1.
- **(b) [1]** Why an upper bound: it is a tour (it may be bettered). E1.
- **Report:** the majority scored a substantial number of marks, full marks rare.
- **Check:** agrees. Optimum 305, by A C B D A (J). **Printed defects:** the scheme gives the unit as minutes, the question as km.

### L2-31 · Kruskal from a table · 5 marks · Q26, S36, R67

- **Givens:** symmetric table for A to F. AB12, AC20, AD14, AE15, AF25, BC23, BD7, BE13, BF8, CD16, CE16, CF12, DE20, DF9, EF15.
- **(a) [4]** Kruskal: BD7, BF8, (DF9 rejected), AB12, CF12, BE13. M1 BD, BF; A1 evidence of method; M1 AB, CF, BE; A1 DF avoided. **Prim or inspection:** 3 of 5.
- **(b) [1]** Length 52. B1 follow-through.
- **Report:** the majority scored full marks; working at each stage must be shown for full marks. It also says to continue until every vertex has been included.
- **Check:** agrees. **Printed defects:** the report's stopping rule is wrong for Kruskal (J): every vertex can be included while the chosen edges are still in separate pieces (in L2-15 all eight are included after five edges, in three pieces). Stop at n − 1 edges.

### L2-32 · route inspection, gritting and drawing without lifting the pen · 9 marks · Q26–27, S36–37, R67

- **Givens:** network on A to F. AB5, AF8, BC4, BF9, BE13, CE7, CD3, DE3, FE5; total 57. Odd C and F.
- **(a)(i) [2]** Roads driven twice: C D E F (11). M1 any C–F route, A1 the shortest.
- **(a)(ii) [2]** A route from A, for example A B C D E F E D C E B F A. M1 route with C–F repeated, A1 follow-through.
- **(a)(iii) [3]** BE must now be cleared once each way: add a second BE; odd B, C, E, F; repeat BC and EF (new length 79 (J)); for example A B E B C D E C B F E F A. B1 two directed BE; M1 route with BE and EB; A1 with BC and EF repeated.
- **(b) [2]** Draw the graph without lifting the pen or repeating: exactly two odd vertices, so start at C and finish at F, or the reverse. E1 for any two of: start and finish may differ; only C and F are odd; start C finish F. The second E1 for the third. Alternative: write the whole trail, e.g. F A B F E B C E D C (E2).
- **Report:** candidates worked with the odd vertices but did not consider the shortest route joining them, the same difficulty arising in (a)(iii); (b) correctly answered.
- **Check:** agrees; the scheme's three routes are valid. Printed defects: none found.

### L2-33 · four lower bounds by deleted vertex · 11 marks · Q27, S38, R67

- **Givens:** Manchester, Liverpool, Sheffield, Birmingham: ML56, MS61, MB129, LS116, LB150, SB122.
- **Ask:** delete each town in turn; give the four lower bounds and the best. Delete M: tree LS, SB = 238, plus 56+61 = 355. Delete L: 183+56+116 = 355. Delete S: 185+61+116 = 362. Delete B: 117+122+129 = 368. Best 368.
- **Working expected:** a table of deleted town, tree, tree length, the two added links, bound.
- **Scheme:** M1 deletes each; M1 tree of the rest; A4 all trees, −1 each error; M1 adds the two shortest links; A3 follow-through; B1 follow-through 368.
- **Report:** the syllabus includes several methods for upper and lower bounds (it names shortcutting of spanning trees as one for lower bounds) and candidates are expected to know them all.
- **Check:** agrees. Optimum 389 (J). **Printed defects:** the question has a typing slip ("wide visit"); the report attaches shortcutting to lower bounds although it gives upper bounds (J).

### L2-34 · Prim for a cable network · 7 marks · Q27–28, S38–39, R67

- **Givens:** network of villages near Accrington: AS4, AR5, AP2, SR3, SW4, RW3, RP5, RH6, WH5, PH3.
- **(a) [1]** Edges in a minimum spanning tree on n vertices: n−1. B1.
- **(b) [5]** Prim with a sketch at each stage: AP2, PH3, AS4, SR3, RW3. No start vertex is stated (cable laid from Accrington (J)); no ties. M1, A1 second edge, A1 third follow-through, A1 fourth follow-through, A1 cao all.
- **(c) [1]** Length 15. B1.
- **Report:** well answered, many full marks; those who lost marks often used Kruskal; candidates must know both algorithms, their differences and merits.
- **Check:** agrees. **Printed defects:** Prim is printed as "Prior's???" in the scheme.

### L2-35 · route inspection, gritting · 10 marks · Q29, S39–40, R67

- **Givens:** network on A to G. AC2, AB1.5, CB0.5, CD4, CE3, DE0.75, DG2, EG1, EF1.5, FG2.5, BF0.75; total 19.5. Odd B, D, F, G.
- **(a) [2]** Why each road cannot be driven once only: odd vertices, so edges must be repeated. E1, E1.
- **(b) [2]** The pairings of B, D, F, G. M1 A1 (noted "any correct pair").
- **(c) [3]** Sums of shortest distances: BD+FG = 3+2.5 = 5.5 (BD by B F E D; FG direct or F E G); BF+DG = 0.75+1.75 = 2.5; BG+DF = 3.25+2.25 = 5.5. M1, A1 any correct pair, A1 (noted: 1.75 with three pairs listed).
- **(d) [3]** Route and length: repeat BF and D E G; 19.5+2.5 = 22; for example A B C D E F B F G E D G E C A. M1 route using BF and DG, A1, B1 22.
- **Carries:** (b) and (c) into (d).
- **Report:** (a) and (b) well answered, but candidates assumed the direct road is the shortest between odd vertices, giving numerical errors in (c); very few correct answers to (d).
- **Check:** agrees; the scheme's route is valid. Printed defects: none found.

### L2-36 · travelling salesman, ice cream changeover (directed) · 6 marks · Q30, S40, R67

- **Givens:** From/To table of times for Vanilla, Lemon, Orange, Raspberry, Coffee, Mint (columns in that order). V: – 40 35 35 42 40. L: 30 – 25 26 30 45. O: 20 45 – 30 35 34. R: 35 40 30 – 40 25. C: 25 35 22 30 – 30. M: 30 40 34 25 35 –. Starts at V and R are already known to take over three hours.
- **Ask:** find the other four nearest neighbour bounds, only one under 175. L: L O V R M C L = 175. O: O V R M C L O = 175 (the same cycle). C: C O V R M L C = 172. M: M R O V L C M = 175.
- **Ties:** from V, O and R both 35; it affects the start at V (190 or 194) (J).
- **Scheme:** M1 M1, then A1 for each of the four in correct order (any nearest neighbour use).
- **Report:** printed as the first time a scheduling question had been set; very structured; those who followed the instructions scored highly; a number were unsure of nearest neighbour and found four lower bounds by deleting a flavour.
- **Check:** agrees. Optimum 168 (J). **Printed defects:** the report says "colours" where the question has flavours.

### L2-37 · minimum connector for passing a message · 9 marks · Q30–31, S41, no report

- **Givens:** table of call costs (pence) among P to V. PQ30, PR50, PS45, PT30, PU35, PV60, QR40, QS40, QT80, QU70, QV55, RS45, RT80, RU70, RV70, ST35, SU60, SV60, TU30, TV60, UV50.
- **(a) [5]** Prim: least cost to tell everyone: PQ30, PT30, TU30, TS35, QR40, UV50 = 215p (unique). M1 PQ, PT; A1 TU; A1 ST; A1 QR, UV; B1 215p.
- **(b) [2]** Draw the network used. M1, A1 follow-through.
- **(c) [2]** Q cannot pass the message on, so Q must be an end: replace QR by SR45; 220p. M1 keeps PQ but not QR; A1 follow-through.
- **Carries:** (a) into (b) and (c).
- **Report:** none.
- **Check:** agrees. Printed defects: none found beyond an unexplained note "for cao: B2" beside the 215.

### L2-38 · travelling salesman bounds and route inspection on the complete graph · 16 marks · Q31–32, S42–43, no report

- **Givens:** symmetric table on 8 places P to W. PQ5, PR4, PS3, PT4, PU5, PV4, PW6, QR7, QS5, QT3, QU5, QV8, QW8, RS6, RT8, RU6, RV3, RW5, ST4, SU6, SV9, SW6, TU7, TV8, TW6, UV8, UW3, VW8.
- **(a)(i) [4]** Nearest neighbour from P: P S T Q U W R V P = 30. M1 PST, A1 QUW, A1 RVP, B1 30.
- **(a)(ii) [4]** Tree without P: QT3, RV3, UW3, TS4, QU5, RW5 = 23. M1 QT, RV, UW; A1 TS; A1 QU, RW; B1 23.
- **(a)(iii) [3]** Lower bound and what it shows: 23+3+4 = 30, equal to (a)(i), so that tour is optimal. M1, A1, A1.
- **(b)(i) [2]** Why at least four roads are repeated: all 8 vertices have degree 7 (odd); each repeated road repairs at most two. M1 A1.
- **(b)(ii) [3]** Total is 160; why 172 is possible: the roads of length 3, PS, QT, RV, UW, pair all eight odd vertices, adding only 12. M1, A1, A1.
- **Carries:** (a)(i) and (ii) into (iii).
- **Report:** none.
- **Check:** agrees. Printed defects: none found.

### L2-39 · route inspection and a forced travelling salesman tour · 16 marks · Q33–34, S43–44, no report

- **Givens:** network of paths between huts A to H: AB80, AC50, AH190, BC60, BD60, BF110, BE55, CE50, CG80, FE55, EG50, FG80, DF70, FH60, GH50; total stated 1100. Odd A, B, F, H.
- **(a)(i) [1]** Why some paths are repeated: odd vertices. B1.
- **(a)(ii) [4]** AB+FH = 140, AH+BF = 290, AF+BH = 310; length 1240. M1, A1 AB+FH, A1 the other two exceed 140, B1 1240.
- **(a)(iii) [3]** A route repeating AB and FH; scheme example A H F D B A C G H F B C E G F E B A. M1 A1 A1.
- **(b)(i) [3]** Nearest neighbour length 470: A C E G H F D B A. M1 A1, A1.
- **(b)(ii) [1]** Why a tour using AH is longer: 190 plus seven paths of at least 50 each is at least 540. B1.
- **(b)(iii) [2]** Without AH the tour must use AB, AC, DB, DF, HF, HG, leaving one way to finish (CE, EG). B1, B1.
- **(b)(iv) [2]** So the shortest tour is 470. One code printed without a number, then A1.
- **Carries:** (b)(i) to (iii) into (iv).
- **Report:** none.
- **Check:** agrees; 470 is the only cycle avoiding AH (J, brute force); the scheme's route is valid. **Printed defects:** an unlabelled dot sits midway along B–C (not a hut); one mark code lacks its number.

### L2-40 · minimum connector from a table · 10 marks · Q34, S45, R67

- **Givens:** walking times (minutes) among A to F: AB20, AC30, AD20, AE15, AF10, BC35, BD30, BE25, BF25, CD30, CE30, CF25, DE15, DF25, EF10.
- **(a) [5]** Prim from A: AF10, FE10, ED15, AB20, FC25; 80. M1 A1 AF, A1 EF, A1 DE and AB, A1 CF.
- **(b) [2]** Draw the tree. M1 A1 (times needed only from (c)).
- **(c) [3]** Every point can be reached from every other in under an hour along the tree: longest paths 55 (B–A–F–E–D and B–A–F–C), others shorter. M1 finds the maximal paths, A1, A1.
- **Carries:** tree from (a) into (b) and (c).
- **Report:** extremely well done.
- **Check:** agrees. Printed defects: none found.

### L2-41 · route inspection, minimum connector and a round tour · 16 marks · Q35, S46–47, no report

- **Givens:** rail network on stations P to W. PQ5, QR5, PS4, PU5, SQ3, QT4, RT4, RW5, ST5, SU5, SV5, TV6, TW4, UV2, VW2; total 64. Odd P, R, S, T, U, W.
- **(a)(i) [2]** Why at least three tracks are repeated: six odd vertices; pairing them needs at least three. B1 (odd vertices), B1; "odd vertices" alone earns just one B1.
- **(a)(ii) [5]** A shortest inspection that repeats PS or PU: repeat PS, RT and U–V–W (4+4+4); total 76. M1 pairs the six to include PS (or PU), A1 and A1 list pairings, A1 choice with the argument that no pairing can beat 4 per pair. Any sensible short-cut is allowed.
- **(b) [4]** Minimum connector: UV, VW, QS, PS, QT, RT, WT = 23, with the tree (unique). M1 A1 M1 A1.
- **(c)(i) [2]** Home is 25 miles from every station; a round trip visiting all stations is at least 25+25+23 = 73. M1.
- **(c)(ii) [3]** 73 is impossible because the only minimum connector is not a path; replacing QT by QR gives a path of 24, so 74: home P S Q R T W V U home. A1, B1 M1, A1 (codes as split on S47).
- **Carries:** (b) into (c).
- **Report:** none.
- **Check:** agrees. **Printed defects:** one code is printed "M!" for M1; the codes for (c) do not split 2 and 3 as the question does.

### L2-42 · nearest neighbour and route inspection on a two-price phone network · 10 marks · Q36, S47–48, R67

- **Givens:** 8 offices, each line 1p or 2p. AB2, AD2, AE1, BC1, BE1, BF2, BG2, CF1, CD2, CG2, CH2, DG2, DH2, EF2, FG2, GH1, EH2; total 29. 1p lines: AE, BE, BC, CF, GH.
- **(a)(i) [3]** A cycle through all 8 from A by nearest neighbour, here A E B C F G H D A (cost 11 (J)), with no tie at any step. M1, A1 A1.
- **(a)(ii) [1]** Why cheapest: it uses all five 1p lines (so 5+3×2). B1.
- **(b)(i) [4]** Route inspection from A: which lines are used twice. Odd A, B, C, G. Pairings: AB+CG = 4; AC+BG = 3+2 = 5; AG+BC = 4+1 = 5. Repeat AB and CG. M1, A1, A1, A1. **Valid alternative (J):** A to B costs 2 either directly or by A–E–B, so repeating AE, EB and CG is equally cheap; the scheme omits it.
- **(b)(ii) [2]** No need to return to A: repeat BC only (1p) and end at G. B1, B1.
- **Report:** (a) well done but, surprisingly, the majority seemed to struggle with the route inspection in (b).
- **Check:** agrees, with the alternative above. Printed defects: none found.

### L2-43 · spanning trees and isomorphism · 9 marks · Q37, S48, R67

- **Givens:** graph G: a square B, C, E, D with a triangle A, B, C on top; edges AB, AC, BC, BD, CE, DE. Two spanning trees are drawn: T1 = AC, BC, CE, DE; T2 = AB, AC, BD, DE.
- **(a) [6]** Draw three other spanning trees in which A and D have equal degree. Exactly three exist (J, by enumeration): {AB, BC, BD, CE}, {AB, BC, CE, DE}, {AC, BC, BD, CE}. M1 for subgraphs, A1 for each tree.
- **(b) [3]** For each, isomorphic to T1, T2 or neither: in the order listed T1, T2, T1. B1 each, follow-through on sensible trees.
- **Carries:** the trees of (a) into (b).
- **Topic (J):** graph theory (trees, isomorphism).
- **Report:** very good attempts at the three trees; only the best spotted the isomorphic pairs.
- **Check:** agrees. **Printed defects:** (a) is worth 6 but the codes add to 4.

### L2-44 · minimum connector from a table, then a round tour · 10 marks · Q38, S49, R67

- **Givens:** path lengths (m) among A to F, dash meaning no path: AC100, AD110, AE150, AF150, BC180, BD170, BE180, BF160, CD120, DE150, DF140, EF120.
- **(a) [5]** Least length to clear so all are linked, and which paths: AC, AD, DF, FE, FB; 630. M1, A1 AC, A1 AD and DF, A1 FE and FB, B1 630.
- **(b) [2]** Draw the connector: M1 A1 follow-through.
- **(c) [3]** Two more paths allowing a round tour, and its length: BC and DE give A C B F E D A = 820; BC and BE give A C B E F D A = 830. Scheme main answer BC, EB (830), or BC, DE (820) as harder to spot; notes that EC is not a path. M, A1, B1.
- **Carries:** tree from (a) into (b) and (c).
- **Report:** practically all made a reasonable effort at Prim on the table, most without error; drawing caused no problems; spotting the two paths was mixed, very few finding BC and DE; an easy final mark was lost by adding the two extra lengths to the connector's length instead of giving the tour's length.
- **Check:** agrees. The question does not ask for the shortest such tour, so both answer it (J); 820 is the shorter. **Printed defects:** a code is printed "M!".

### L2-45 · route inspection and a short tour of parking meters · 11 marks · Q38–39, S50, no report

- **Givens:** network with numbers of meters per road: AB5, AC8, AD7, BC6, CD6, BF5, BE7, CE8, ED6, DG6, FE9, EG11, FG10; total 94. Odd A, E, F, G.
- **(a)(i) [1]** Why some meters are passed twice: odd vertices. B1.
- **(a)(ii) [6]** Fewest meters passed more than once, and a route: AF+EG = 10+11 = 21 (AE+FG = 22, AG+EF = 22); for example A B F G E F B A D G E B C D E C A. M1, A1 two pairings, A1 third, B1 21, M1 A1 route.
- **(b) [4]** A route from A visiting every junction passing at most 50 meters: for example A B F G D E C A = 48 (J). Scheme example: nearest neighbour A B F E D C A, then go E–G–D to take in G, 50. M1 A1 M1 A1; any sensible route of at most 50, Hamiltonian or not.
- **Report:** none.
- **Check:** agrees; the scheme's route is valid. **Printed defects:** the scheme totals A B F E D C A as 41; the listed values 5+5+9+6+6+8 make 39 (and 39 − 6 + 17 gives its 50).

### L2-46 · route inspection, Hamiltonian cycles and relay delays · 18 marks · Q39–40, S51–52, R67

- **Givens:** network on 7 centres. PQ2, QR2, PS3, QS2, RS1, PT4, RV4, ST3, SV3, SU2, TU3, UV3, TV2; total 34. Odd P, Q, R, U.
- **(a) [5]** Shortest closed route using every link: PQ+RU = 2+3 = 5 (PR+QU = 8, PU+QR = 7); 39. B1 odd vertices, M1, A1, A1 pairings, A1 39.
- **(b) [4]** Nearest neighbour cycle from S: S R Q P T V U S = 16. M1 A1 A1, B1 16.
- **(c) [4 for the three parts]** (i) why any cycle through all centres uses a link of length at least 3: two links at U must be used. B1. (ii) why it uses a length-4 link: without PT and RV the network has a bottleneck at S. B1. (iii) hence 16 is shortest: at least 4+3+1+2+2+2+2 = 16. M1 A1.
- **(d)(i) [2]** 20 s delay at each intermediate centre, reach all centres from S: 16+6×20 = 136 s. M1, A1 follow-through (156 allowed).
- **(d)(ii) [3]** Use every link: 39+15×20 = 339 s. M1, A1 follow-through, A1 (359 allowed).
- **Carries:** (a) into (d)(ii); (b) and (c) into (d)(i).
- **Report:** very well done again; good working knowledge of route inspection and nearest neighbour, and results applied correctly in the final part.
- **Check:** agrees. Printed defects: "Eulerian" is misspelt in the scheme.

### L2-47 · Prim from a table and removing an edge · 8 marks · Q40, S52–53, no report

- **Givens:** symmetric table for A to F: AB23, AC17, AD19, AE18, AF22, BC20, BD24, BE23, BF21, CD24, CE19, CF23, DE20, DF24, EF24.
- **(a) [5]** Prim from A: AC17, AE18, AD19, CB20, BF21; 95. M1/A1, A1, A1, B1 95.
- **(b) [3]** BC cannot be used: after AC, AE, AD take BF and AF; the total rises by 2 (97). M1, A1, A1.
- **Carries:** (a) into (b).
- **Report:** none.
- **Check:** agrees. Printed defects: none found.

### L2-48 · minimum connector and tolled roads · 10 marks · Q41, S53–54, R68

- **Givens:** symmetric table for A to G (dash where no road): AB5, AC15, AG7, BC8, BF9, BG15, CD7, CE13, CG6, DE5, DF6, DG10, EF5, FG6; total 117.
- **(a) [5]** Minimum connector by Prim, and length: AB, AG, GC, GF, FE, ED = 34. Method implied by table working or order of choice. M1 A1 A1 A1, B1 34.
- **(b) [2]** Greatest length that can be tolled: everything outside the connector, 117−34 = 83. M1 A1; any sensible method.
- **(c) [3]** BG must be toll free: swap AG (7) for BG (15), connector 42, tolled 75. M1 (subtracting 15 anywhere earns it), A1, B1.
- **Carries:** (a) into (b) and (c).
- **Report:** most used the matrix method with very clear working on the insert; a few gave the connector as vertices in order of inclusion, which does not fix the edges; (b) very few saw it is the complement of the toll-free connector.
- **Check:** agrees. **Printed defects:** (b) is worth 2 but three codes are printed.

### L2-49 · travelling salesman bounds from a table · 11 marks · Q42, S54–55, no report

- **Givens:** symmetric table on P to V: PQ5, PR4, PS3, PT4, PU5, PV4, QR7, QS3, QT4, QU5, QV8, RS6, RT8, RU6, RV7, ST4, SU6, SV9, TU7, TV8, UV8.
- **(a) [4]** Nearest neighbour route from P: P S Q T U R V P = 34. M1 any appropriate method, A1 A1 A1.
- **(b) [3]** Minimum spanning tree of Q to V: QS3, QT4, QU5, UR6, RV7 = 25. M1 A1, A1. Four trees of length 25: QT or ST (4), with RU or RS (6) (J).
- **(c) [4]** Deduce 32 ≤ L ≤ 34: upper from (a); lower 25 plus the two shortest links from P, 3+4. B1, M1 A1, A1.
- **Carries:** (a) and (b) into (c).
- **Report:** none.
- **Check:** agrees. Optimum 33 (J). Printed defects: none found.

### L2-50 · minimum connector with directed costs · 12 marks · Q43–44, S55–56, R68

- **Givens:** table of costs (£) among A to H: AB12, AC8, AD9, BC6, BE10, CD10, CF10, DG12, EF11, EH20, FG18, FH18, GH14.
- **(a) [2]** Draw the network on printed points. M1 A1.
- **(b) [5]** Kruskal, least cost: BC6, AC8, AD9, BE10, CF10, DG12, GH14 = £69. M1, A1 BC AC AD, A1 BE and CF (either order), A1 DG GH, B1 69.
- **(c)(i) [1]** Costs of calls made by C are halved (direction now matters): halve the four entries in C's row. B1.
- **(c)(ii) [4]** A sends information: AC8, CB3, CD5 (instead of AD), BE10, CF5, DG12, GH14 = £57. M1 follow-through, A1 CB and CF, A1 CD for AD, B1 57.
- **Carries:** (b) into (c).
- **Report:** all could draw the network, helped by the printed points; a sizeable minority used Prim, not Kruskal; in (c) too many re-priced the same tree without seeing that CD now beats AD.
- **Check:** agrees. Printed defects: none found. The table's small figures need care (F–G and F–H are both 18).

### L2-51 · nearest neighbour, minimum connector and optimality · 12 marks · Q44–45, S56, R68

- **Givens:** symmetric table for D to J (also printed twice more for working): DE7, DF6, DG9, DH7, DI10, DJ8, EF11, EG6, EH12, EI10, EJ7, FG10, FH11, FI11, FJ12, GH13, GI11, GJ8, HI8, HJ12, IJ9.
- **(a) [4]** Nearest neighbour from D: D F G E J I H D = 53. M1 A1 A1, B1 53.
- **(b) [5]** Minimum spanning tree of E to J, with the tree: EG6, EJ7, HI8, IJ9, FG10 = 40 (the path F G E J I H). Kruskal or Prim. M1 A1 A1, B1 40, B1 drawing.
- **(c) [3]** Why (a) is optimal: lower bound 40+6+7 = 53 equals it. M1 A1, A1.
- **Carries:** (a) and (b) into (c).
- **Report:** nearest neighbour and Kruskal or Prim handled extremely well; (c) done well by a lot of candidates, who saw that the tree and the two shortest links at D do form a Hamiltonian cycle.
- **Check:** agrees. Printed defects: none found.

### L2-52 · route inspection, then a changed network · 7 marks · Q45, S57, R68

- **Givens:** holiday park paths: PQ45, PT20, TU25, UQ20, PS45, QR45, TW25, UV25, TX10, XW10, XV10, WV25, SW20, VR20; total 345. Odd P, Q, U, X.
- **(a) [5]** Shortest closed route from P and one route: pairings PQ+UX = 80, PU+QX = 100, PX+QU = 50; 395; for example P Q R V W S P T U Q U V X W T X T P. M1, A1 three sums, B1 395, M1 A1 route.
- **(b) [2]** WV removed and SR added: number of odd vertices and of pairings: 8, 105. B1, B1.
- **Report:** in (a) some were slip-shod, not showing that all pairings of the four odd vertices had been considered.
- **Check:** agrees; the scheme's route is valid. **Printed defects:** the scheme's total has a stray plus sign.

### L2-53 · minimum connector for gritting, then a distance condition · 12 marks · Q46, S58–59, no report

- **Givens:** symmetric table for towns A to H (dash = no road): AB10, AC9, AD5, AE7, AF6, AG7, BC7, BD8, BG8, BH9, CE7, CF8, CH8, DF9, DG9, EF8, EG9, EH7, FG6, FH9.
- **(a) [6]** Prim from A, the roads and total: AD5, AF6, FG6, AE7, then EC, CB, EH (all 7); 45. Ties among 7s (AG, AE, EH, and later BC) are resolved by what is already joined; the edge set is unique (J). M1 start AD, A1 AF, A1 FG, M1 dealing with the 7s, M1 (matrix method alternative); sub-totals 2, 2, 2.
- **(b) [3]** Graph of the connector and the A to B distance on it: A–E–C–B = 21. M1 A1, B1 follow-through.
- **(c) [3]** Change the plan so every town is under 15 miles from A: grit BD instead of BC; total 46 (A–D–B = 13). B1 A to B too long, M1 the swap, A1 (one extra mile).
- **Carries:** (a) into (b), (b) into (c).
- **Report:** none.
- **Check:** agrees. **Printed defects:** (a) is worth 6 but five codes are printed; (b) prints the sum as 7+7+21 where 7+7+7 = 21 is meant.

### L2-54 · connector, upper and lower bounds from a table · 14 marks · Q47, S59–60, no report

- **Givens:** symmetric table for A to E: AB45, AC60, AD50, AE90, BC67, BD25, BE80, CD50, CE70, DE35.
- **(a) [4]** Least cable to link all: AB, BD, CD, DE = 155. M1, A2, B1.
- **(b) [4]** The question defines a tour: start at a location, visit each other location once and only once, and return. A tour from A shorter than 270: for example nearest neighbour A B D E C A = 235. M1 A2, A1.
- **(c) [4]** Lower bound deleting E: tree of the rest 45+25+50 = 120, plus 35+70; 225. M1, A1 tree, M1, A1 the two links (2×35 allowed).
- **(d) [2]** Upper bound and why: any tour is one, 235. M1 A1; twice the connector earns M0.
- **Carries:** (b) into (d).
- **Report:** none.
- **Check:** agrees. **Printed defects:** the scheme's sum in (b) shows the first term as 25 although AB is 45 (the total 235 is right); the sub-total column shows 14 as one block.

### L2-55 · Prim for a phone tree, then halved costs · 9 marks · Q47–48, S60, R68

- **Givens:** table of call costs (pence) among A to G: AB80, AC20, AD95, AE10, AF20, AG10, BC70, BD45, BE60, BF70, BG80, CD80, CE60, CF25, CG25, DE70, DF80, DG90, EF25, EG15, FG30.
- **(a) [5]** Cheapest way to reach everyone from A, by Prim or otherwise: AE, AG, AC, AF, BE, BD = £1.65. Ties AE/AG and AC/AF can be taken in either order; the tree is unique. M1 (method implied by order), A1, M1 A1 B1.
- **(b) [4]** A's own calls now cost half: the effect, without rerunning the whole method: A's links halve and AB (40) replaces BE (60); £1.15. M1 A1 (first link not at A, BE, is beaten by AB), M1 A1; only halving the values from (a) earns M1.
- **Carries:** (a) into (b).
- **Report:** Prim usually very straightforward, but the matrix version upset many; even those right in (a) failed to see that (b) is an essentially different problem.
- **Check:** agrees. Printed defects: none found.

### L2-56 · shortest path and route inspection · 14 marks · Q48, S61–62, no report

- **Givens:** network AB4, AD5, AE6, BC5, BE1, BF4, CE5, CF2, DE2, DF2, EF1; total 37. Odd A, C, D, E.
- **Topic (J):** (a) and (b) shortest path; (c) route inspection.
- **(a) [7]** Shortest A to C by an "appropriate algorithm", not complete enumeration (none named; the scheme uses Dijkstra), with working and a short description of its steps: A B E F C = 8. Dijkstra: permanent order A 0, B 4, E 5 and D 5 (tie, either first), F 6, C 8; working values E 6 then 5, F 8 then 6, C 9 then 8. Scheme: M1 Dijkstra, A1 working values at E, A1 working values, A1 labels, B1 describes repeating and tracing back, B1 route, B1 length.
- **Working expected:** order box, final value box and crossed-out working values at each vertex.
- **(b) [3]** Shortest routes from A to the others: AB 4, AD 5, ABE 5, ABEF 6. M1 uses (a), A1, A1; alternative B1 B1 B1 for the routes to E and F and their lengths.
- **(c) [4]** Route inspection from A, with working and a short description of the steps: AD+CE = 5+3 = 8 (AC+DE = 10, AE+CD = 9); 45; for example A D A B C F E C F B E F D E A. M1, A1 AD repeated, A1 pairings, A1 length.
- **Carries:** (a) into (b), and into (c): distances from A come from (a); the question lets the others be found by inspection.
- **Report:** none.
- **Check:** agrees; the scheme's route is valid. Printed defects: none found.

### L2-57 · shortest path and route inspection · 11 marks · Q49, S62–63, R68

- **Givens:** network AC200, AB150, BC450, BF75, CD400, CF400, CE500, DE75, DG200, EF50, EG100, FG200; total 2800. Odd B, C, D, G.
- **Topic (J):** (a) shortest path; (b) route inspection.
- **(a) [5]** Shortest A to G showing the algorithm; the question states an answer alone earns no credit. Dijkstra order A, B 150, C 200, F 225, E 275 (from 700), D 350 (from 600), G 375 (from 425); route A B F E G = 375. M1, A1 working values, A1 labels, B1 route, B1 length.
- **(b) [6]** Why not Eulerian, all pairings, a route from A and its length: BC+DG = 350+175 = 525; BD+CG = 200+550; BG+CD = 225+400; 3325; for example A C A B C D E D G E G F E C F B A. B1 odd vertices, B1 each pairing (three), B1 route, B1 3325.
- **Carries:** paths found in (a) help the distances in (b) (J).
- **Report:** evidence of the algorithm often lacking in (a); only a minority considered all pairings in (b), as required.
- **Check:** agrees; the scheme's route is valid. Printed defects: none found.

### L2-58 · route inspection for delivery rounds · 9 marks · Q49–50, S63, R68

- **Givens:** estate roads: AB100, BC300, BE100, BH300, CD200, CE100, DF100, DG300, EF200, EH100, FG100, FI100, GI300; total 2300. Odd A, C, D, G.
- **(a) [4]** Shortest round for a delivery covering each road once or more, from A, by an appropriate algorithm: AC (A B E C, 300) + DG (D F G, 200) = 500 (AG+CD = 700, AD+CG = 900); 2800. M1 odd vertices, A2 repeats (may be implied), A1 2800.
- **(b) [3]** A postman walking each road twice: every vertex then even, so 2×2300 = 4600. M1 A1, B1 explanation.
- **(c) [2]** On a bicycle, going along each road once in each direction: is it further? No, 4600: the directed graph has as many ways in as out at every vertex. B1 (directed graph needed, still traversable), B1 (route or in-equals-out argument).
- **Carries:** (b) into (c).
- **Report:** most attempted and it discriminated well. (a): a surprisingly large proportion named or evidenced no algorithm, many seemed not to consider odd vertices and showed little computing of distances; removing AB (travelled out and back) was noted as a valid simplification. (b): adding the distance arc by arc with a correct route was accepted. (c): many saw it equals (b); some justified it by giving their route; some attempted the harder general argument.
- **Check:** agrees. **Printed defects:** "vertices" is misspelt in the scheme.

## Tallies and overall notes

- **Entries:** 58, L2-1 to L2-58, all solved and recorded.
- **Where this record disagrees with a scheme (J):** L2-8(b), L2-10(b)(i), L2-14(c), L2-18(c) (each prints a weaker lower bound, doubling the shortest edge, beside or before the two-edge figure); L2-16(b)(ii) ((n−1)! against (n−1)!/2 distinct cycles); L2-19(a) (scheme drawing does not match the matrix); L2-21(b)(i) (any start point serves a closed route).
- **Ambiguous or incomplete (J):** L2-20(b) (layout not fixed: 34 or 38); L2-27 (report refers to a part not on the printed question); L2-42(b)(i) (a second valid set of repeated lines); L2-44(c) (two valid answers, not asked for the shortest).
- **Topics (J):** most entries are spanning trees, route inspection or travelling salesman; graph and matrix ideas are L2-9, L2-19, L2-43; shortest path appears in L2-56(a)–(b) and L2-57(a); L2-20 is a connector in context.
- **Reports:** none printed for L2-37, 38, 39, 41, 45, 47, 49, 53, 54, 56.

## Coverage

All 50 pages of L2.pdf and all 68 pages of L2m.pdf (page 1 is blank) were viewed as images. Small tables and weights in doubt were enlarged. Nothing in this part is unread. Entry givens were transcribed by one reader and have not had a second check.
