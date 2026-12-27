# DC network flows: legacy exam record

Status: built by one agent from the legacy packs; not yet audited.

## Sources, coverage and method

| Item | Value |
|---|---|
| Questions | L1.pdf, 63 pages. All 63 viewed. |
| Schemes and reports | L1m.pdf, 73 pages. All 73 viewed. Page 1 is blank; schemes pp2-64; reports pp65-73. |
| Entries | 36 (L-1 to L-36, pack order). |
| Series, year, level, paper code | None printed on any question, scheme or report page. No legacy entry can be dated or given a level. |
| Mark-code key | None printed. M, m, A, B, E, F/ft, OE, CAO, CSO, PI, SC, AG and "SCA" appear and are recorded as printed. |
| Examiner reports | 32 entries have one. None for L-30, L-31, L-32, L-34. |

Method: every part was solved from the question and figure before L1m.pdf was opened (maximum flows and all minimum cuts by script). "Own check" says whether that solution agreed. Scheme flow diagrams and path lists were checked for feasibility by hand where the entry says so; not every printed label on every scheme labelling diagram was checked.

Notation: "AB 10" is the arc A to B with capacity 10; "AB 8-10" is lower capacity 8, upper 10; "cut {S,A}" names the source-side set. The value of a cut with lower capacities is upper capacities of arcs crossing source to sink minus lower capacities of arcs crossing back (the convention every scheme here uses). Labelling diagram: each arc carries a forward number (spare, upper minus flow) and a backward number (flow minus lower), each with an arrow; a path's flow is taken off forward and added to backward.

Topic labels are judgement (J): **DC** for every entry except L-29 (**DA**, graphs).

## L-1 · Deductions from a flow and a cut; an impossible network (DC)
6 marks · Q p1 · scheme p2 · report p65

Givens: (a) three separate flow/cut pairs: flow 50 and cut 50; flow 35 and cut 50; flow 50 and cut 35. (b) 13-arc network with lower and upper capacities, source A, sink H: AB 5-8, AC 6-7, AD 7-10, BE 3-5, BF 2-3, CE 2-3, CF 2-3, CG 2-3, DF 4-5, DG 4-5, EH 6-7, FH 6-7, GH 6-7.

- **(a)** [4] Ask: what follows about the maximum flow in each case. Answers: maximum flow 50; 35 to 50 inclusive; impossible, so a mistake has been made. Scheme: (i) E1 for "max flow 50" or "min cut 50"; (ii) E1 E1 for the range (of max flow or min cut), only one E1 if the inequalities are strict; (iii) E1 for error or contradiction (OE).
- **(b)** [2] Ask: use one vertex to explain why no flow exists. Steps: compare the least flow in with the most flow out. F needs at least 2+2+4 = 8 in and can send at most 7 out. Scheme: M1 A1 for F with flow in at least 8 and flow out at most 7; the printed note reads "stating F and one of the flows".
- Report: (a)(i) "answered quite well"; (a)(ii) "many" failed to give a range; (a)(iii) "some" realised there was an error; (b) fully correct answers "rarely seen", "many" chose a vertex other than F.
- Own check: agrees.

## L-2 · Initial routes, labelling procedure, flow, cut (DC)
9 marks · Q pp2-3 · scheme pp3-4 · report p65

Givens: source A, sink H: AB 10, AC 12, AD 14, BE 8, BF 4, CE 2, CF 5, CG 4, DF 4, DG 11, EH 12, FH 8, GH 16 (litres per second). Figure 1: blank network beside a Route/Flow table with three routes filled in. Figure 2: arrowed blank network.

- **(a)** [1] Maximum flow along ABEH, ACFH, ADGH (least capacity on each): 8, 5, 11. Scheme: B1, all three.
- **(b)(i)** [5] From that initial flow of 24, label forward and backward values and augment until no path remains (+9). Carries (a). Scheme: M1 one correct route and flow (printed example ACEH 2); A1 at least one other (ACGH 4); A1 all correct, either ADFH 1 with ABFH 2, or ADFH 3; M1 forward and backward flows on the diagram; A1 all correct.
- **(b)(ii)** [2] Value 33 (B1) and a consistent flow on Figure 2 (B1, OE). The scheme's flow prints bracketed alternatives on AB, BF, AD and DF.
- **(c)** [1] List the arcs of a cut of value 33: BE, CE, FH, CG, DG (B1). Own check: the only minimum cut ({A,B,C,D,F}).
- Report: (a) "most" correct; (b)(i) "a significant number" gave no convincing diagram, backward arrows for existing flow and forward arrows for potential flow are "essential"; "a significant number" got 5 in (b)(i) but not both (b)(ii) marks; (c) "poorly" answered, "many" drew the cut and did not list its arcs.
- Alternatives: several maximum flows (BF + CF + DF = 8 with BF at most 2, CF at most 5, DF at most 3).
- Own check: agrees.

## L-3 · Reading a network with an initial flow (DC)
8 marks · Q p4 · scheme pp4-5 · report p65

Givens: arcs with capacity and circled initial flow (flow in brackets): AD 20 (x), AC 12 (12), BA 22 (20), BC 15 (y), DC 42 (z), EC 12 (12), EB 18 (16), ED 20 (18), EF 19 (17), EG 14 (13), FB 21 (17), GD 15 (13).

- **(a)** [1] Capacity of EF: 19 (B1).
- **(b)** [1] Source: E, all arcs leave it (B1). **(c)** [1] Sink: C (B1).
- **(d)** [3] Conservation at A, B, D: x = 8, y = 13, z = 39 (B1 each).
- **(e)** [1] Value of the initial flow: 76 (B1).
- **(f)** [1] Value of the cut through EB, EC, ED, EF, EG: 18+12+20+19+14 = 83 (B1).
- Report: full marks "rarely seen"; errors "common" in (e) and (f).
- Own check: agrees.

## L-4 · Two sources, three sinks, labelling from a given flow (DC)
11 marks · Q pp5-7 · scheme pp5-6 · report p65

Givens (capacity, initial flow): R1A 44 (32), R1B 12 (8), R2B 20 (10), R2C 32 (20), AT1 18 (18), AD 18 (14), BD 10 (6), BE 20 (12), CE 18 (12), CT3 8 (8), DT1 18 (12), DT2 8 (8), ET2 18 (14), ET3 20 (10). Initial flow 70.

- **(a)** [2] Add supersource S and supersink T with weighted arcs: capacities at least 56 (to R1), 52 (to R2), and at least 36, 26, 28 from T1, T2, T3. Scheme: B1 source side, B1 sink side ("at least" values accepted).
- **(b)(i)** [5] Labelling procedure from the initial flow on Figure 2, routes recorded in a table. Scheme: M1 initial diagram with forward/back values; A1 fully correct; M1 one correct path and flow; A1 at least one other; A1 all correct. Printed set: SR1ADT1T 4, SR1BDT1T 2, SR2CET3T 6, SR2BET2T 4, SR2BET3T 4 (+20). Note: ignore connections to S and T.
- **(b)(ii)** [2] Value 90 (B1) and a flow on Figure 3 (B1).
- **(c)** [2] List a cut of 90: AT1, DT1, DT2, ET2, ET3, CT3. Scheme: B1 cut shown (PI by a correct list), B1 (OE) the list.
- Alternatives: the other minimum cut is AT1, DT1, DT2, BE, CE, CT3.
- Report: "a significant number" put initial-flow values on the new arcs in (a); "a large number" started (b) from zero flow, built up to the given flow and stopped; "a significant number" got 5 in (b)(i) but not both (b)(ii) marks; (c) "poorly answered", "many" drew the cut and did not list it.
- Printed defects: the scheme's final-flow diagram (p6) has its arrows pointing from sinks to sources. The routes table named in (b)(i) with Figure 2 is printed beside Figure 3 (J: layout).
- Own check: agrees.

## L-5 · Lower and upper capacities: cut, complete a feasible flow, augment (DC)
14 marks · Q pp7-10 · scheme pp6-9 · report p65

Givens: SA 9-13, SC 7-9, SF 14-16, CA 3-4, AB 8-10, AD 4-5, CD 10-12, FC 4-7, FD 2-3, FG 6-7, DE 10-13, DG 5-8, BE 2-6, BT 3-4, ET 12-17, EG 1-3, GT 12-17 (litres per second); dashed cut Q crossing AB, DE, EG, GT. Figure 1: a feasible flow of 34 with DE and FG blank.

- **(a)** [2] Value of Q: 10+13+17-1 = 39 (EG runs back, take off its lower capacity). Scheme: M1 three values added and 1 taken off (one slip condoned); A1.
- **(b)(i)** [2] DE = 12, FG = 7 (conservation). B1 each.
- **(b)(ii)** [2] Forward and backward values on Figure 2 from that flow (forward/back: SA 3/1, AB 1/1, BT 0/1, SC 0/2, CA 0/1, AD 0/1, CD 1/1, DE 1/2, BE 1/3, ET 2/3, SF 1/1, FC 1/2, FD 1/0, FG 0/1, DG 2/1, EG 1/1, GT 2/3). Scheme: M1 at least 6 pairs correct with arrows; A1 all.
- **(b)(iii)** [4] Augment to the maximum (+3); paths in a table, diagram updated. Printed paths SABET 1, SFDGT 1, SACDGT 1 (the last goes back along CA). Scheme: M1 one correct path and flow; A1 all (triangle DEG may differ, affecting G, E, T); M1 one path augmented forward and back, only if the M1 in (b)(ii) was earned; A1 network correct.
- **(c)(i)** [1] 37 (B1). **(c)(ii)** [2] A flow of 37 on Figure 3: B2; two slips or omissions condoned; a correct feasible flow of 36 earns SC1.
- **(d)** [1] Cut of 37: AB, AD, CD, FD, FG, {S,A,C,F} (B1).
- Alternatives: three other minimum cuts, {S,A}, {S,A,B}, {S,A,B,C,F}; the scheme prints only one.
- Report: (a) "a large number of able candidates" could not value the cut, confusing upper and lower; (b)(i) "few" had trouble; (b)(ii) "many more" than before showed increases and decreases, those who did not lost these two marks and two in (b)(iii); (b)(iii) table and diagram helped, advice to keep the initial values readable; (c) a stated 36 with a matching flow got some credit; (d) "quite a few" read the cut off their final-flow diagram, where every cut is 37, instead of the original network.
- Own check: agrees. Scheme flow of 37 checked: conserved and within bounds.

## L-6 · Table of all cuts, max flow, then two capacities raised (DC)
16 marks · Q pp10-12 · scheme pp9-11 · report p66

Givens: SA 18, SB 7, SC 5, AT 12, AB 5, BT 10, BC 3, CT 8; a dashed cut. (b): SC and AT each raised by 4.

- **(a)(i)** [1] Show the drawn cut {S,B} is 36: 18 + 10 + 3 + 5 (AB runs back, adds 0). B1.
- **(a)(ii)** [3] Complete the 8-row cut table (5 given): {S,A,B} 30, {S,A,C} 32, {S,B,C} 36. B1 each.
- **(a)(iii)** [2] Maximum flow 29 with reason: equals the minimum cut. B1 value, E1 reason that names the minimum cut and says it is the maximum flow; B0 E1 if their minimum cut is below 29.
- **(a)(iv)** [1] A flow of 29: SA 17, SB 7, SC 5, AT 12, AB 5, BT 10, BC 2, CT 7 (or BT 9, BC 3, CT 8). B1 cao.
- **(b)(i)** [6] With the new capacities, start from the (a)(iv) flow, label, augment: SAT 1, SCT 1, SCBAT 2 (the last uses backward flow on BC and AB). Scheme: M1 4 pairs "correct" including SC and AT (ft their flow if 0 < flow < 30); A1ft all pairs (missing zeros condoned); m1 one correct flow in the table; A1 table correct (a weaker starting flow below 29 may still score it if it reaches 33); m1 one flow updated forward and back (ft); A1 all updated values including zeros.
- **(b)(ii)** [3] New maximum 33 (B1) and the flow: SA 18, SB 7, SC 8, AT 15, AB 3, BT 10, BC 0, CT 8 (or AB 2, AT 16, BT 9). M1 six flows read correctly from their labelling, needs M2 or M3 in (b)(i); A1 flow correct. SC: B1 if a correct flow of 33 is shown without a correct labelling procedure.
- Report: (a)(i) "many" showed the working; (a)(ii) "far fewer" got the three values; (a)(iii) "some" wanted the maximum cut, others wrote max flow at most min cut; (a)(iv) correct when max was 29, "some" exceeded a capacity; (b) "some" did not add the 4s; "many" still do not show both forward and backward values; original values should stay readable; partial credit for correct augmentation short of 33.
- Printed defect: the scheme prints a margin total of 2 beside the 1-mark (a)(iv) (p9). The cut table is otherwise consistent.
- Own check: agrees.

## L-7 · Super-source and super-sink, given routes, augment, cut (DC)
11 marks · Q pp13-14 · scheme pp11-12 · report p66

Givens (van loads per week): sources P, Q, R; sinks Y, Z: PU 12, QV 10, RV 8, RW 9, VU 7, VW 9, UY 10, UX 8, WX 5, WZ 10, XY 8, XZ 7.

- **(a)** [2] Add S and T with capacities: SP at least 12, SQ 10, SR 17; YT at least 18, ZT 17. Scheme: B1 S placed with arrows and capacities, B1 T.
- **(b)** [2] Maximum flow along SPUYT: 10; along SRVWZT: 8. B1 each.
- **(c)(i)** [2] Forward and backward values after those two routes: PU 2 and 10, UY 0 and 10 (B1); RV 0 and 8, VW 1 and 8, WZ 2 and 8 (B1). One B1 withheld if the arcs to S and T are not updated.
- **(c)(ii)** [4] Augment to 33. Printed table: SPUYT 10, "SRYWZT" 8, SPUXYT 2, SQVUXYT 6, SRWXZT 5, SRWZT 2 (other sets possible). Scheme: M1 two correct routes and flows; A1 all additional flows, total 33; M1 at least 4 arcs adjusted both ways; A1cso final values (needs the table A1); UY, UX, WX, WZ end saturated and backward values on XY and XZ total 13.
- **(d)** [1] Cut UY, UX, WX, WZ (B1). Own check: the only minimum cut.
- Report: (a) "most" correct; (b) "few" had trouble, "some" gave 9 for the second route (possibly misread) and were not penalised heavily if the final maximum was right; (c) "only a few" failed to show both directions; keep initial values readable; (d) those with a correct maximum "usually" found the cut.
- Printed defect: scheme table prints SRYWZT for SRVWZT (p12).
- Own check: agrees (33).

## L-8 · Two sources, one exit: cut, routes, labelling, vertex restriction (DC)
13 marks · Q pp15-16 · scheme pp12-14 · report p67

Givens (people per minute), sources A and G, sink X: AB 16, AC 8, CB 15, GC 7, GF 19, GH 36, HF 11, HE 24, FB 18, FD 12, BX 40, BD 16, DX 27, ED 6, EX 20; dashed cut crossing BX, DX, ED, HE.

- **(a)** [1] Cut value 40+27+0+24 = 91 (ED runs back). B1.
- **(b)** [3] ABDX 16, GFBX 18, GHEX 20. B1 each.
- **(c)(i)** [5] Labelling from that flow (54) to 85. Scheme: M1 one feasible route with extra flow; A1 two more routes, total flow at least 80; A1cso all routes, total 85; M1 forward and backward values, at least 8 arcs "correct", directions clear; A1cso augmented values. Printed set: GCBX 7, ACBX 8, GHFDX 11, GHEDBX 4, GFDBX 1 (GHEDBX goes back along BD).
- **(c)(ii)** [2] 85 (B1) and a flow (B1). Scheme flow: AB 16, AC 8, CB 15, GC 7, GF 19, GH 35, HF 11, HE 24, FB 18, FD 12, BX 38, BD 11, DX 27, ED 4, EX 20.
- **(d)** [2] Only 45 per minute may pass through B: new maximum 81. M1 "their" AB+CB+FB minus 45 (4 fewer); A1cao 81.
- Alternatives: four minimum cuts, source sides {A,G,H}, {A,C,G,H}, {A,F,G,H}, {A,C,F,G,H}. Own check of (d) by splitting B: 81.
- Report: (a) "many" wrong, usually subtracting 6 instead of adding 0; (b) "few" had trouble; (c) only the best saw the need to augment from D to B, "not many" passed 80, "very few" reached 85 with a fully correct diagram; (d) "most" saw the reduction of 4, "only the best" got the answer.
- Own check: agrees. Scheme flow and route table checked: total 85.

## L-9 · Cut table, max flow, then extra pipes (DC)
15 marks · Q pp16-19 · scheme pp15-17 · report p67

Givens (litres per minute): SA 38, SB 25, AT 22, AB 6, AC 12, BC 19, CT 34; dashed cut {S,C}. (b) adds BD 13, DC 8, DT 6.

- **(a)(i)** [1] Show the cut is 97: 38+25+34 with AC and BC back. B1 (AG), correct addition must be shown.
- **(a)(ii)** [4] Missing cut values: {S,A} 65, {S,B} 57, {S,B,C} 72, {S,A,B,C} 56. B1 each.
- **(a)(iii)** [2] 53 with reason minimum cut = maximum flow: B1ft (their least cut), E1.
- **(a)(iv)** [2] A flow of 53: AT 22, AC 12, BC 19, CT 31, AB = x, SA = 34+x, SB = 19-x, 0 to 4 for x. M1 their maximum on SA, SB or AT, CT; A1 all correct.
- **(b)(i)** [4] Label from the (a)(iv) flow and augment: SBDT 6, SABDCT 3. M1 initial forward and backward values (two slips condoned, ft); M1 one correct path and flow; A1 table totals 9; A1 final network correct with evidence of labelling.
- **(b)(ii)** [2] 62 (B1) and a flow (B1); the scheme also allows SA 38, AB 4, SB 24.
- Report: (a)(i) "most" managed it after crossing out; (a)(ii) only the best got all four; (a)(iii) "many" wrote inequalities instead of saying max flow equals min cut, "several" ignored the given 53; (b)(i) "only a few" omitted a direction, "some" started from zero instead of their flow; (b)(ii) correct maximum "usually" shown well.
- Own check: agrees. Minimum cuts unique ({S,A,B}; new network {S,A,B,C,D}).
- Printed defect: report has a garbled "This(ii)" (p67).

## L-10 · Lower capacities: cut, feasible flow, augment, minimum cut (DC)
14 marks · Q pp19-22 · scheme pp17-19 · report p68

Givens (litres per minute): SA 5-17, SC 6-14, AB 4-10, AC 4-5, BC 4-8, BD 1-1, BT 1-6, CD 7-13, CE 4-9, DE 2-6, DT 5-10, ET 10-15; dashed cut Q crossing AB, BC, BD, DT, ET. Figure 1: flow of 24 with BT, DE, ET blank.

- **(a)** [2] 10+10+15-4-1 = 30. M1 (one slip condoned if working shown), A1.
- **(b)** [2] BT 2, DE 3, ET 12. B1 any two, B1 all.
- **(c)(i)** [2] Forward and backward values: M1 at least 6 pairs (single arrow with number pairs condoned); A1 all (single-arrow pairs need a key).
- **(c)(ii)** [5] Augment to 28: SABT 2, SCDET 1, SACBT 1 (or SCBT 1; SACBT goes back along BC). M1 first path; A1 another; A1 all (other sets); M1 augmenting both directions, 6 pairs; A1 correct.
- **(c)(iii)** [2] A flow of 28: SA 15, SC 13, AB 10, AC 5, BC 4, BD 1, BT 5, CD 13, CE 9, DE 4, DT 10, ET 13 (alternative SA 14, SC 14, AC 4). M1 A1: at least 8 read correctly from their labelling with 24 < their maximum < 29.
- **(d)** [1] Cut AB, CB, CD, CE, {S,A,C}, provided their network carries 28 (one slip condoned). Question invites showing it on the network.
- Report: (a) "most" could not value the cut, "some" subtracted 9 for 5, others just added; (b) "almost everyone" full marks; (c)(i) "some" could not show increases and decreases from the initial flow; (c)(ii) "majority" found only two paths; 29 seen "quite often" (impossible); negative-flow augmentation is not expected; (c)(iii) partial credit for transfer; full marks need 28; (d) "very few" used saturated arcs; "many" read a cut off their flow diagram.
- Printed defect: the scheme prints B1B1 for the 1-mark (d) (p19).
- Own check: agrees; minimum cut unique.

## L-11 · Airport corridors: two arrival gates, one exit, vertex restriction (DC)
14 marks · Q pp23-25 · scheme pp19-21 · report p69

Givens (passengers per minute): RQ 42, RS 18, QV 31, QP 20, VP 53, SP 37, TS 17, TP 29, UV 35, UT 45; dashed cut around P and T.

- **(a)** [1] Arrival gates (sources) U and R (B1).
- **(b)** [1] Cut 45+53+20+37+0 = 155 (TS runs back). B1.
- **(c)** [2] UTSP 17, RQVP 31. B1 each.
- **(d)(i)** [6] Label from 48 and augment: RSP 18, RQP 11, UTP 28, UVP 22, UVQP 9 (the last goes back along QV), total 136. B1 initial values on those two routes both directions; M1 first new route; A1 another; A1 table; M1 attempt at both directions on the network; A1 all.
- **(d)(ii)** [2] 136 (B1) and a flow (B1, others possible): RQ 42, RS 18, QV 22, QP 20, VP 53, SP 35, TS 17, TP 28, UV 31, UT 45.
- **(e)** [2] At most 50 per minute through V: 133. M1 "their" maximum minus 3; A1.
- Report: (a) "most"; (b) "quite a few" wrong, common 138 and 172; (c) "usually" correct; (d) "only a few" omitted a direction; (d)(ii) 127 seen "far more often" than 136 because the last 9 needs flow reduced on a saturated arc; (e) correct when (d) was, others credited for taking 3 off or explaining rerouting.
- Own check: agrees; minimum cut unique ({Q,R,U,V}); restricted maximum 133 by splitting V.

## L-12 · Lower capacities, large network, two-route cut (DC)
16 marks · Q pp25-28 · scheme pp21-24 · report p69

Givens (litres per second): SA 30-36, SD 5-9, AB 26-30, DA 1-4, AE 6-9, DE 3-5, FD 0-3, EF 4-10, EG 8-14, FG 2-5, BE 10-17, BT 9-13, ET 8-12, GT 17-20; dashed cut C crossing AB, BE, ET, GT. Figure 1: flow of 40 with AE, EF, FG blank.

- **(a)** [2] 30-10+12+20 = 52. M1 A1; scheme states full marks for a correct answer without working.
- **(b)** [3] AE 9, EF 5, FG 4 (B1 each).
- **(c)(i)** [3] Forward/back: SA 2/4, AB 1/3, BT 1/3, SD 3/1, DA 0/3, AE 0/3, BE 0/7, DE 2/0, ET 1/3, FD 2/1, EF 5/1, EG 1/5, FG 1/2, GT 3/0. M1 at least 5 pairs; A1 10 pairs; A1 all.
- **(c)(ii)** [4] Augment by 4: SABT 1, SADET 1 (or SDET), SDFGT 1, SDEGT 1 (SADET and SDFGT use backward flow). M1 first path and flow; A1 table; M1 adjusting both ways; A1 correct.
- **(d)** [2] Flow of 44 on Figure 3: SA 36, SD 8, DA 3, AB 30, AE 9, BE 17, BT 13, DE 5, ET 12, EF 5, FD 0, EG 14, FG 5, GT 19 (or SA 35, SD 9, DA 4). M1 (up to 2 slips), A1.
- **(e)** [2] Minimum cut: M1 cut through their saturated arcs; A1 AB, AE, DE, DF (the arc FD), or BT, ET, EG, FG.
- Alternatives: a third minimum cut, {S,A,B,D}: AE, DE, FD, BE, BT.
- Report: (a) "most" wrong, "many" subtracted 17 for 10; (b) "almost everyone" full marks; (c) "some" could not show the values; "majority" found only 3 paths; (d) correct augmentation "usually" completed it; (e) "very few" used saturated arcs; "many" read a cut such as BT, ET, GT off the final flow.
- Own check: agrees.

## L-13 · Lakes to reservoirs: super nodes, cut, augment, one arc's flow (DC)
13 marks · Q pp28-30 · scheme pp25-27 · report p70

Givens (millions of litres per hour): sources P, Q; sinks U, V, W: PY 15, PX 7, QX 7, QZ 8, YX 4, YU 5, YV 7, XZ 17, ZV 12, ZW 14; dashed cut C crossing PY, YX, XZ, QZ.

- **(a)** [2] Add S, T and capacities (SP 22, SQ 15, UT 5, VT 19, WT 14): M1 positions, A1 values.
- **(b)(i)** [1] 15+0+17+8 = 40 (B1). **(b)(ii)** [1] maximum flow at most 40 (E1).
- **(c)** [2] SQZWT 8, SPYXZVT 4 (B1 B1).
- **(d)(i)** [2] Add S and T to Figure 3, show both directions after those routes: M1 three pairs, A1 all initial values.
- **(d)(ii)** [4] Augment to 37. Printed set: SPYUT 5, SPYVT 6, SPXZVT 7, SQXZWT 6, SQXYVT 1 (back along YX); many others. M1 two or more correct flows; A1 table adds to 37; M1 at least two augmented on the diagram; A1 final values (ZV, VT, ZW, WT can differ).
- **(e)** [1] Flow from Y to X at the maximum: 3 (B1). Own check: forced.
- Alternatives: minimum cuts through original arcs PY, PX, QX, QZ, or QZ, YU, YV, XZ.
- Report: (a) all knew the idea; very large capacities such as 100 "often caused problems", "some" wrongly used 20; 22 and 15 "usually the most successful"; (b) "quite a few" wrong, common 36; "several" said max flow equals this cut; (c) "usually" correct; (d) "most" showed both directions; do not obliterate the initial flow; (e) "some" gave the whole maximum flow, "very few" read the diagram correctly.
- Printed defect: the blank network for (d)(i) is captioned Figure 1 though the question calls it Figure 3 (p30).
- Own check: agrees.

## L-14 · Lower capacities with a fixed arc: cut, feasible flow, augment (DC)
13 marks · Q pp30-33 · scheme pp28-31 · report p70

Givens (litres per second): SP 18-25, SQ 4-8, SR 6-12, PU 12-17, PQ 6-8, UQ 9-11, QV 13-16, QR 8-8, RW 13-20, WV 5-7, VU 14-14, VT 4-8, UT 15-20, WT 8-11; dashed cut C crossing PU, UQ, QV, RW. Figure 1: flow of 32 with PQ, UQ, UT blank.

- **(a)(i)** [1] 17-9+16+20 = 44 (B1). **(a)(ii)** [1] maximum flow at most 44 (B1ft).
- **(b)** [3] PQ 7, UQ 10, UT 17 (B1 each).
- **(c)(i)** [2] Both-direction values: M1 5 pairs, A1 all.
- **(c)(ii)** [5] Augment by 7: SPUT 3, SQVT 2, SRWT 1, SRWVT 1. M1 one path adjusted on the network; A1 adjusting correct; M1 an additional flow in the table; A1 second flow; A1 all.
- **(c)(iii)** [1] Flow of 39 on Figure 3 (B1, several possible): SP 23, SQ 7, SR 9, PU 16, PQ 7, UQ 10, QV 16, QR 8, RW 17, WV 6, VU 14, VT 8, UT 20, WT 11.
- Report: (a) "about half" could not value the cut; (b) "almost everyone"; (c)(i) "some" could not show the values; (c)(ii) many correct solutions, same maximum; (c)(iii) correct augmentation "usually" led to 39.
- Own check: agrees; minimum cut VT, UT, WT (unique). Scheme flow checked: conserved and within bounds.

## L-15 · Oil pipelines: cut, initial routes, labelling, proof of maximum (DC)
15 marks · Q pp33-35 · scheme pp31-34 · report p71

Givens (millions of barrels per hour): SA 20, SD 16, SF 9, AB 10, AD 12, BD 4, EB 6, BT 15, DE 14, DF 7, FE 8, ET 17, FT 15; dashed cut C crossing BT, EB, DE, DF, SF.

- **(a)(i)** [1] 15+0+14+7+9 = 45 (B1). **(a)(ii)** [2] maximum flow at most 45: M1 "at most their value" or "less than 45", A1.
- **(b)** [2] SABT 10, SDET 14, SFT 9 (B1 one correct, B1 "two more correct"; may appear in the table).
- **(c)(i)** [6] Label from 33 and augment to 40: printed SADFT 6, SADFET 1 (several possibilities). M1 another route; A1 its flow; A1 one more route; A1 table complete, total 40; M1 used and potential flows on the network (double arcs allowed); A1 updated values ("strict").
- **(c)(ii)** [2] 40 (B1) and a flow (B1): SA 17, SD 14, SF 9, AB 10, AD 7, BD 0, EB 0, BT 10, DE 14, DF 7, FE 1, ET 15, FT 15.
- **(c)(iii)** [2] Prove maximal: M1 cut through saturated arcs (scheme lists AB, BD, DE, DF, SF; BD runs back and adds nothing); A1 cut shown to be 40 and linked to maximum flow.
- Report: (a) "a number" of errors, common 39; "several" thought max flow equals this cut; (b) "usually" correct; (c) "some" did not show both directions; "quite a few" found the cut but did not convince that it proves the maximum.
- Own check: agrees; minimum cut {S,A,D}, unique.

## L-16 · Lower capacities: feasible flow, augment, cut (DC)
14 marks · Q pp35-37 · scheme pp35-37 · report p71

Givens (litres per second): SM 3-9, SP 6-8, PM 2-3, MN 5-8, NP 3-6, NQ 0-4, NT 1-4, PQ 5-11, QT 8-12. Figure 1: flow of 10 with MN, PQ, NP, NT blank.

- **(a)** [4] MN 6, NT 2, PQ 7, NP 3 (B1 each).
- **(b)(i)** [6] Augment from that flow. M1 initial values as spare forward and backward; M1 flow augmentation used; A1 one path (e.g. SMNT 2); A1 all (SPQT 2); M1 amending values (needs the first M1); A1 final state with saturation at M and P.
- **(b)(ii)** [2] 14 (B1) and a flow (B1): SM 6, SP 8, PM 2, MN 8, NP 3, NQ 1, NT 4, PQ 9, QT 10.
- **(c)** [2] A cut of 14, described or drawn, on the original network: M1 through 2 of their saturated arcs, A1. Own check: SP, PM, MN with {S,M}: 8+8-2 = 14 (unique).
- Report: "most" completed the first network; working "rarely" shown properly in (b)(i), the two-arrow method recommended; for the cut "only a minority" used the original capacities.
- Printed defect: the scheme's final labelling diagram shows backward value 4 on SP where flow 8 minus lower 6 is 2 (p36).
- Own check: agrees.

## L-17 · Lower capacities: cut bound, feasible flow, augment (DC)
15 marks · Q pp37-39 · scheme pp37-39 · report p71

Givens (litres per second): SM 9-14, SQ 6-11, MN 2-5, MP 8-12, PN 4-8, PQ 3-7, QR 7-13, NR 3-6, NT 4-9, RT 10-16; dashed cut C crossing MN, PN, NR, RT. Figure 1: flow of 20 with MP, PN, QR, NR blank.

- **(a)(i)** [1] 5+8+16-3 = 26 (B1). **(a)(ii)** [1] maximum flow at most 26 (E1ft).
- **(b)** [4] MP 9, PN 5, NR 4, QR 12 (B1 each).
- **(c)(i)** [2] Both-direction values: M1 6 pairs, A1 all (scheme list: SM 2/3, MN 2/1, NT 5/0, MP 3/1, SQ 3/2, PQ 3/1, PN 3/1, QR 1/5, NR 2/1, RT 0/6).
- **(c)(ii)** [5] Augment by 4: SMNT 2, SQPNT 1, SQRNT 1 (back along PQ, NR). M1A1 adjusting flows on the network; B1 first path and flow; B1 second; B1 the rest.
- **(c)(iii)** [2] Flow of 24: SM 14, SQ 10, MN 5, MP 9, PN 6, PQ 3, QR 13, NR 3, NT 8, RT 16 (or MN 4, MP 10, PN 7; or MN 3, MP 11, PN 8). M1 6 flows, A1 all.
- Alternatives: minimum cuts {Q,S} and {Q,R,S}.
- Report: (a) "very few" were ready for lower capacities, correct value "rarely seen"; (b) "almost everyone"; (c)(i) "many" could not show the values; (c)(ii) augmentation "not widely understood"; (c)(iii) correct augmentation "usually" gave 24.
- Printed defect: scheme list prints "OM" for SM (p38).
- Own check: agrees.

## L-18 · School corridors: two sources, labelling, vertex restriction (DC)
16 marks · Q pp39-41 · scheme pp39-41 · report p71

Givens (pupils per minute), playgrounds A and G: AB 25, AD 17, AF 15, BD 32, EB 13, ED 12, GE 28, GD 13, GF 16, FD 35; dashed cut enclosing B and D. Blank and arrowed figures and the route table are printed before the question text.

- **(a)** [1] Assembly hall (sink) D (B1).
- **(b)** [1] 17+25+35+13+12+13 = 115 (B1).
- **(c)** [2] ABD 25, GED 12 (B1 B1).
- **(d)(i)** [6] Label from 37 and augment to 105: GFD 16, GD 13, AD 17, AFD 15, GEBD 7. M1 forward and backward values; M1 adjusting on the diagram; M1 routes and flows in a table; A1 one new route correct; A1 another; A1 all.
- **(d)(ii)** [2] 105 (B1) and a flow (B1): AB 25, AD 17, AF 15, BD 32, EB 7, ED 12, GE 19, GD 13, GF 16, FD 31.
- **(d)(iii)** [2] Cut AF, AD, BD, DE, DG, GF: M1 through 3 saturated arcs ("fairly generous"), A1.
- **(e)** [2] At most 15 per minute through E: 101. M1 reduce the maximum by their GE flow from 19 to 15; A1; a correct answer earns both.
- Report: (a) "usually" correct; (b) "a number" of errors; (c) "usually" correct; (d) "some" omitted a direction, "very few" found a matching cut; (e) "well answered" by most with the right maximum.
- Printed defects: the route table's first row reads ABC where ABD is meant (p40). The report refers to insert "Figure 4" and "Figure 5", which the pack numbers 1 and 2 (p71).
- Own check: agrees; minimum cut unique ({A,B,E,G}); restricted maximum 101 by splitting E.
