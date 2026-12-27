# DB networks: exam record, legacy pack 2

Built by build-legacy2. Sources: legacy pack 2 questions (L2.pdf, 50 pages) and its mark schemes and reports (L2m.pdf, 68 pages). The pages are private and are not copied here; everything below is in this record's own words.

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
- **Valid alternatives (J):** other shortest paths and repeat sets of the same length exist on the lattice; the question's (b)(ii) wording expects AE, EL, LP.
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
- **(d) [5]** Show which route is never used: BCDE. Compare: x+11 < 2x−1 needs x > 12, x+11 < 13 needs x < 2; these cannot both hold. Scheme: M1 M1 inequalities (x<7 and x<12; x<7 and x>2; x>12 and x<2), A1, E1 not BCDE. Alternatives: M1 A1 that x ≤ 2 gives BE < BCDE, M1 A1 that x > 2 gives BAE < BCDE, E1; a full table of x = 1 to 11 earns M2 A2 E1; substituting only values such as 1 and 5 without explanation is covered by a special case.
- **Carries:** (b)'s three expressions into (c) and (d).
- **Report:** a good discriminator; in (c) wrong choice of repeated route after substituting x = 10; (d) answered well only by the best; full marks needed an argument for every x, and a significant number substituted random values and thought that was a proof.
- **Check:** agrees. Printed defects: none found.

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
- **Printed defects:** two different lower bounds printed together.
