# DC Network flows: current-specification exam record (C-1 to C-17)

Built by one agent from C.pdf (21 pages), Cm.pdf (18 pages), AS.pdf and spec.pdf, judged from page images. Every part was solved (by hand, then by a cut and flow script) before the scheme was read. Checked by agent audits (rounds 1 and 2), corrections applied; round 2 fixes not rechecked; not independently approved.

## Specification wording (read from the two specification pages)

| Clause | Wording as printed | AS (7366) | A level (7367) |
|---|---|---|---|
| DC1 | "Interpret flow problems represented by a network of directed arcs." | yes | yes |
| DC2 | "Find the value of a cut and understand its meaning." | yes | yes |
| DC3 | "Use and interpret the maximum flow-minimum cut theorem." | yes | yes |
| DC4 | "Introduce supersources and supersinks to a network." | yes | yes |
| DC5 | "Augment flows and determine the maximum flow in a network" | no | yes |
| DC6 | "Solve problems involving arcs with upper and lower capacities." | no | yes |
| DC7 | "Refine network flow problems including using nodes of restricted capacity." | no | yes |

AS.pdf: section 3.5.3, printed page 22. spec.pdf: section 3.5.3, printed page 29 (header: 7367, exams June 2019 onwards, version 1.1).
So augmentation, lower capacities and restricted nodes are A level only; cuts, the theorem and supersources and supersinks are both.

## How to read this record

- Page numbers: "q" = C.pdf, "s" = Cm.pdf scheme, "r" = Cm.pdf examiner reports.
- **No series, year, paper or level is printed on any of the 17 entries or their schemes and reports.** The "clauses" line of each entry is a judgement (J), and so is "A level only" drawn from it. No entry belongs mainly to another Decision topic.
- Arcs are written XY l,u (from X to Y, lower l, upper u) or XY u (upper only); "(f k)" is the printed initial flow k.
- Cut value = upper capacities of arcs from the source side to the sink side, minus lower capacities of arcs coming back.
- Mark codes are the scheme's: M, A, B, E, R; F = follow through.
- Reports exist for C-1 to C-7, C-9, C-13, C-14, C-15 only.

## Index

| ID | q pages | s page | r page | Marks | Content | Clauses (J) |
|---|---|---|---|---|---|---|
| C-1 | 1 | 2 | 16 | 1 | flow equals cut: conclude | DC3 |
| C-2 | 2 | 2 | 16 | 6 | supersource/sink nodes, cut with lower capacities, max flow claim | DC2, DC3, DC4, DC6 |
| C-3 | 3 | 3 | 16 | 7 | missing flows, upper bound from a cut | DC1, DC2, DC3 |
| C-4 | 4–5 | 4–5 | 16 | 8 | supersource/sink, augment, remove a pipe | DC3, DC4, DC5 |
| C-5 | 6 | 5 | 16 | 1 | identify sources | DC4 |
| C-6 | 7 | 5 | 16–17 | 5 | supersink in words, cut, judge claim | DC2, DC3, DC4, DC6 |
| C-7 | 8 | 6 | 17 | 4 | cut value, find a cut, deduce bound | DC2, DC3 |
| C-8 | 8 | 6 | none | 4 | two drawn cuts, add supersink | DC2, DC4 |
| C-9 | 9–10 | 7–8 | 17 | 10 | supersink with lower bounds, augment, prove, judge claim | DC2, DC3, DC4, DC5, DC6 |
| C-10 | 11 | 8 | none | 1 | cut with lower capacities (circle) | DC2, DC6 |
| C-11 | 12 | 8 | none | 1 | what a cut implies (circle) | DC2, DC3 |
| C-12 | 13 | 8 | none | 1 | sources and sinks (tick) | DC4 |
| C-13 | 14 | 8 | 17 | 1 | cut value with a backward arc (circle) | DC2 |
| C-14 | 15–17 | 9–10 | 18 | 10 | cut, potential increases, augment, upgrade a pipe | DC2, DC3, DC5 |
| C-15 | 17 | 11 | 18 | 6 | cut, deduction, supersource and supersink | DC2, DC3, DC4 |
| C-16 | 18–19 | 12 | none | 4 | all cuts, max flow, a maximal flow | DC2, DC3 |
| C-17 | 19–21 | 13–15 | none | 11 | forced flows, impossibility, augment, prove, restricted node | DC2, DC3, DC5, DC6, DC7 |

17 entries, 81 marks by printed totals. **Part marks do not add to the printed total in one entry only: C-17 (parts 9, total 11).**

---

## C-1 Matching flow and cut

q1, s2, r16. 1 mark. DC3 (J).
- **Given:** no diagram. A student has a correct flow of 36 m³ s⁻¹ and a correct cut of value 36 m³ s⁻¹.
- **Ask:** tick one of four statements about the maximum flow (less than 36, equal to 36, greater than 36, no conclusion).
- **Steps:** a flow is a lower bound, a cut an upper bound; they meet, so the maximum is 36.
- **Scheme:** B1 for the second box (equal to 36).
- **Report:** just under half of students got the mark.

## C-2 Chemical pipes with lower capacities

q2, s2, r16. 6 marks = 2 + 1 + 2 + 1. DC2, DC3, DC4, DC6 (J).
- **Given:** litres per second. AD 8,14; ED 1,19; ID 4,15; CA 12,25; CE 3,13; HE 10,21; HI 5,7; CB 4,17; CF 14,15; HF 0,16; HJ 6,9; BG 5,13; FG 7,17; JG 2,18.

**(a)** (2) Name the nodes to join to a supersource and to a supersink.
- Steps: sources have only arcs out: C, H. Sinks have only arcs in: D, G.
- Scheme: B1 for C and H; B1 for D and G.
- Report: over 90% got both marks; where lost, often A and B given for the supersource and I and J for the supersink.

**(b)** (1) Value of the cut {A,B,C,E,F,H} {D,G,I,J}.
- Steps: forward arcs AD 14, ED 19, BG 13, FG 17, HI 7, HJ 9; none come back. Value 79.
- Scheme: B1, 79 litres per second; missing units condoned.
- Report: over three-quarters got it; common mistakes were ignoring arc direction and so choosing the wrong one of lower and upper capacity.

**(c)(i)** (2) A manager has a flow of 79 and claims it is the maximum: decide, with full justification.
- Steps: flow 79 = cut from (b) 79, so by maximum flow-minimum cut the maximum is 79; claim correct.
- Carries forward: cut value from (b).
- Scheme: M1 compares 79 with their (b) value; R1 argument naming the maximum flow-minimum cut theorem and concluding the claim is correct.
- Report: found challenging; most linked the values but few used the theorem properly; many wrongly thought a lower cut might still exist and needed ruling out.

**(c)(ii)** (1) The manager also claims adding a supersource and supersink will raise the maximum flow: explain why not.
- Steps: the new arcs only feed and drain the old sources and sinks; the minimum cut is unchanged.
- Scheme: E1 for either the flows out of sources and into sinks not changing, or the minimum cut value not changing.
- Report: slightly better than (c)(i); most correct answers used the unchanged minimum cut.
- Check: feasible flows exist for every value 55 to 79, so 79 is attainable.
- Defect (reproduction): node J is partly clipped at the right edge of the figure.

## C-3 Missing flows and a bound

q3, s3, r16. 7 marks = 3 + 1 + 1 + 2. DC1, DC2, DC3 (J).
- **Given:** m³ s⁻¹, capacity with circled initial flow. SA 12 (f 10); SC 8 (f 8); SD 10 (f x); AB 8 (f 8); AC 4 (f 2); CB 6 (f z); BT 12 (f 12); CT 5 (f 3); CE 8 (f 8); DC 5 (f y); DE 4 (f 2); ET 10 (f 10).

**(a)** (3) Using source and sink flows, explain why x = 7.
- Steps: out of S = 10 + 8 + x = 18 + x; into T = 12 + 3 + 10 = 25; equate, x = 7.
- Scheme: M1 adds the sink arcs or the source arcs, or states the flow is 25; A1 both 25 and 18 + x; R1 says source total equals sink total and so x = 7.
- Report: about three-quarters got all 3; equating source and sink flows usually earned them, barring slips.

**(b)(i)** (1) y. Conservation at D: 7 = y + 2, y = 5. Scheme B1.
**(b)(ii)** (1) z. Conservation at B: 8 + z = 12, z = 4. Scheme B1.
- Report (b)(i) and (ii): over 90% got each mark. Check at C: in 2 + 8 + 5 = 15, out 4 + 3 + 8 = 15.

**(c)** (2) Prove the maximum flow is at most 27.
- Steps: cut {S,A,B,C,D,E} {T}: BT + CT + ET = 12 + 5 + 10 = 27; maximum flow cannot exceed any cut.
- Scheme: M1 the cut through BT, CT, ET; R1 argument using the maximum flow-minimum cut theorem that the maximum is at most 27; missing units condoned.
- Report: just over half found the cut of 27; very few of those then wrote a correct statement naming the theorem; commonest error was saying the maximum equals 27 from this one cut.
- Note: it is the only cut of value 27 and the maximum is in fact 27 (augment SACT 2 or SDECT 2 from the initial 25). The question asks only for the bound.

## C-4 Water pipes: supersource, augmentation, leak

q4–5, s4–5, r16. 8 marks = 2 + 4 + 2. DC3, DC4, DC5 (J).
- **Given:** Figure 1, litres per second, upper capacities and circled initial flow of 103. AD 25 (f 17); AC 18 (f 16); BC 28 (f 27); BE 35 (f 35); BG 10 (f 8); CD 29 (f 19); CE 26 (f 24); ED 39 (f 29); EG 31 (f 30); DF 33 (f 29); DG 36 (f 36). Figure 2 is the same network with no arrows or numbers, offered for working.

**(a)** (2) Add supersource S and supersink T on Figure 1.
- Steps: S to A and B, F and G to T, with arrows and capacities at least the sums at those nodes: SA 43 (flow 33), SB 73 (70), FT 33 (29), GT 77 (74).
- Scheme: B1 the four directed arcs; B1 a correct upper capacity on all four (the typical solution also shows the flows).
- Report: over half got both, over 85% at least one; common mistakes were no arrows, or upper capacities that would restrict the network.

**(b)** (4) Find the maximum flow by augmentation, listing paths in a two-column table (path, extra flow); Figure 2 optional.
- Steps: 103 + 7 = 110. Scheme's paths: SADFT 4, SBGT 2, SBCEGT 1.
- Alternative: SADCBGT 2 (CD and BC reversed), SADCEGT 1 (CD reversed), SADFT 4. Many other path sets work. Every one puts 4 more into F through DF, 2 more on BG and 1 more on EG, the only unsaturated arcs across the minimum cut.
- Minimum cut {S,A,B,C,D,E} {F,G,T}: DF 33 + DG 36 + EG 31 + BG 10 = 110.
- Scheme: M1 one correct path with its extra flow (may be on the diagram); A1 a second; A1 a third, no wrong paths, extras totalling 7; B1 110. S and T may be omitted from paths. A bare 110 matches only the B1 (J: it is listed as a free-standing mark).
- Report: about three-quarters got all 4; some started from zero flow; some chose paths wrongly.

**(c)** (2) With the network at maximum flow, pipe EG is shut; judge an engineer's claim that the maximum falls by 31.
- Steps: EG is in the minimum cut, so the cut drops to 79; nothing can be rerouted; fall is exactly 31; claim correct. Script: maximum without EG is 79.
- Scheme: E1 EG is saturated (at maximum) before the leak; R1 the 31 cannot be rerouted because BG, DG and DF are also saturated, or EG is in the minimum cut, then concludes the claim is correct.
- Report: under a fifth got both; most did not say EG was saturated or in the minimum cut; those who did tended not to argue why it cannot be rerouted.

## C-5 Which nodes join the supersource

q6, s5, r16. 1 mark. DC4 (J).
- **Given:** all capacities 42. AD, AC, GD, DI, CB, CE, BE, EF, FI, FH.
- **Ask:** tick one pair (A and B; A and G; G and H; H and I).
- **Steps:** A and G have no arcs in.
- **Scheme:** B1, A and G.
- **Report:** the vast majority were correct.
- Defect (reproduction): label B is partly clipped at the bottom of the figure.

## C-6 Geothermal pipes: new facility, cut, claim

q7, s5, r16–17. 5 marks = 2 + 1 + 2. DC2, DC3, DC4, DC6 (J).
- **Given:** gallons per second. AB 5,24; AE 6,12; AC 7,23; BD 0,14; BE 3,9; DE 6,9; DG 5,18; DH 2,21; CE 4,15; CF 3,28; FE 3,10; FG 7,15; FI 8,22; EG 1,30; GH 7,11; GJ 8,17; GI 2,15. Water enters at A and leaves through facilities at H, I, J.

**(a)** (2) All water is to pass a new check facility before leaving; say in network language how to change the network.
- Steps: add a supersink (the facility) with arcs from H, I and J.
- Scheme: E1 joined to H, I and J; B1 calls it a supersink.
- Report: just over three-quarters got both; leaving out the words sink or supersink was the commonest reason for loss.

**(b)** (1) Value of the cut {A,B,C,D,E} {F,G,H,I,J}.
- Steps: DH 21 + DG 18 + EG 30 + CF 28, minus FE lower 3 = 94.
- Scheme: B1, 94; missing units condoned.
- Report: about half got it; by far the commonest failure was mishandling the capacities on arc EF (the backward arc, printed F to E).

**(c)** (2) A trainee correctly finds cut {A,B,C,D,E,F} {G,H,I,J} = 106 and claims it is the maximum flow: judge.
- Steps: maximum ≤ any cut; 94 < 106 from (b), so the claim is wrong.
- Carries forward: value from (b).
- Scheme: B1 compares their (b) value, or another correctly found cut below 106, with 106; B1F concludes the claim is wrong from the comparison.
- Report: some found a different cut instead and still earned the marks; the report calls both marks follow through, so a wrong (b) above 106 could still earn both with sound reasoning; many left off the final conclusion.
- Note: the true minimum cut is {A,B,E} {rest} = 54 (AC 23 + BD 14 + EG 30, minus DE 6, CE 4, FE 3), and feasible flows run from 44 to 54. So neither 94 nor 106 is the maximum.
- Defect: the typical solution says gallons per **minute**; the question uses gallons per second (s5). The scheme table marks the second mark B1F only, while the report says both follow through (r17).

## C-7 Cut values and what they imply

q8, s6, r17. 4 marks = 1 + 1 + 2. DC2, DC3 (J).
- **Given:** m³ s⁻¹, upper capacities. AB 110; AC 140; DC 60; HC 60; HG 80; CB 120; CE 45; GE 55; GI 70; BF 150; EF 100; IF 50.

**(a)** (1) Value of {A,C,D,G,H} {B,E,F,I}: 110 + 120 + 45 + 55 + 70 = 400. Scheme B1, units condoned. Report: the vast majority got it; losses from adding slips or an extra arc.

**(b)** (1) Write down a cut of value 300.
- Steps: {A,B,C,D,E,G,H,I} {F}: 150 + 100 + 50 = 300.
- **Second valid answer:** {A,B,C,D,G,H,I} {E,F}: BF 150 + IF 50 + CE 45 + GE 55 = 300.
- Scheme: B1 for "the correct cut", showing only the first. **Disagreement: there are two cuts of value 300.**
- Report: three quarters got it; wrong cut or wrong cut notation.

**(c)** (2) Using (a) and (b), state what can be deduced about the maximum flow, fully justified.
- Steps: maximum ≤ 300, the smaller cut, by maximum flow-minimum cut.
- Scheme: B1F maximum cannot exceed the smaller of their (a) and 300 (strict inequality condoned here, equality not); E1F explanation referring to the theorem, with a weak inequality required.
- Report: harder and discriminating; the theorem had to be named and many did not; follow through helped those who lost (a) or (b).
- Note: the actual maximum is 275 (cut {A,B,C,D,H} {E,F,G,I}).

## C-8 Two drawn cuts and a supersink

q8, s6, no report. 4 marks = 1 + 1 + 2. DC2, DC4 (J).
- **Given:** m³ s⁻¹. AB 25; BE 20; AC 30; AD 40; CE 15; CF 35; EF 25; CG 10; GD 10. Two dashed curves labelled X and Y.

**(a)** (1) Value of cut X. It crosses AB, AC, AD ({A} against the rest): 95. Scheme B1; missing or wrong units condoned.

**(b)** (1) Value of cut Y. It crosses EF, CE, AC, AD ({A,B,E} against {C,D,F,G}); CE runs back from the sink side and counts nothing: 25 + 30 + 40 = 95. Scheme B1; units condoned.
- What differs: Y is a curve with a backward arc; a student adding 15 gets 110 (J).

**(c)** (2) Add a supersink T.
- Steps: D and F have no arcs out; DT at least 50, FT at least 60.
- Scheme: M1 identifies at least one sink (may be implied); A1 correct arcs with arrows and suitable weights (typical FT 60, DT 50).
- Note: maximum flow is 90 (cut {A,B}), not asked.

## C-9 Gas pipes with lower capacities

q9–10, s7–8, r17. 10 marks = 2 + 4 + 2 + 2. DC2, DC3, DC4, DC5, DC6 (J).
- **Given:** Figure 1, m³ s⁻¹, lower,upper with circled initial flow 73. SA 11,25 (f 23); SB 7,38 (f 33); SC 4,19 (f 17); DA 3,6 (f 6); AG 5,17 (f 17); AE 4,16 (f 12); DE 3,17 (f 7); EG 2,25 (f 9); EH 10,26 (f 10); BD 4,19 (f 17); BF 0,10 (f 10); BC 3,13 (f 6); DF 2,14 (f 4); CF 10,25 (f 23); FH 10,40 (f 37). Figure 2 is a blank copy for working.

**(a)** (2) Add supersink T.
- Steps: G and H are sinks. GT 7,42 (flow 26); HT 20,66 (flow 47): lower and upper are the sums of the arcs entering.
- Scheme: M1 two directed arcs from G and H; A1 correct lower and upper on both.
- Report: three quarters got at least one mark; capacities missing or wrong.
- Defect: the marking instruction names the new arcs "GT and GH" (s7); it means GT and HT.

**(b)** (4) Maximum flow by augmentation, with a path and flow table.
- Steps: 73 + 6 = 79. Scheme: SAEGT 2, SBDEGT 2, SCFHT 2.
- Alternative: SAEHT 2, SBDEHT 2, SCFHT 2. Many others work (some reverse DA); each carries 2 more on SA, BD and CF, the arcs of the minimum cut with room (BF is already full).
- Scheme: M1 one correct path with flow (may be on the diagram); A1 second; A1 third with no wrong paths; B1 the maximum, 79, **with units**. T may be omitted. A bare "79 m³ s⁻¹" matches only the B1 (J).
- Report: a quarter got all 4; units were needed for the last mark; a number started from zero flow, which breaks the lower capacities, and scored zero.

**(c)** (2) Prove the flow from (b) is maximum.
- Steps: cut {S,B,C} {A,D,E,F,G,H,T}: SA 25 + BD 19 + BF 10 + CF 25 = 79 = flow.
- Carries forward: flow from (b).
- Scheme: M1 identifies the correct minimum cut (T may be left out of the sink set); R1 compares it with the flow of 79 and concludes by naming or explaining the maximum flow-minimum cut theorem.
- Report: just under 20% got both; the cut was usually right (as sets or as cut arcs) but the theorem was not used.

**(d)** (2) Judge a trainee's claim that raising AG's upper capacity will raise the maximum flow because AG cannot currently take more.
- Steps: AG is not in the minimum cut, so the maximum stays 79; claim wrong (checked with AG unlimited).
- Scheme: M1 AG is not currently limiting the maximum; R1 says why and concludes the claim is wrong. Typical reason: flow into A is already at its maximum.
- Report: many argued AG could take no more even if enlarged, which is wrong since flow on AE could be redirected; better answers said AG is not in the minimum cut, or flow into A is at its maximum; the best ended by saying the claim is incorrect.
- Note (J): in the final flow SA (25) and DA (6) are both at upper capacity, so flow into A is indeed at its maximum, 31; "not in the minimum cut" is still the more complete reason.

## C-10 Cut with lower capacities (circle)

q11, s8, no report. 1 mark. DC2, DC6 (J).
- **Given:** AB 1,8; AD 3,7; AC 4,19; BE 0,10; BD 4,9; CD 2,11; CF 1,18; DE 3,9; DH 2,14; FD 7,7; EG 2,15; EH 0,16; FH 4,10; FI 3,11.
- **Ask:** value of {A,B,C,D,E} {F,G,H,I}; circle 56, 58, 63 or 70.
- **Steps:** CF 18 + DH 14 + EH 16 + EG 15 = 63, minus FD lower 7 = 56.
- **Scheme:** B1, 56.
- What differs: 63 is the answer if the backward lower capacity is ignored; 70 if it is added.

## C-11 What a cut implies (circle)

q12, s8, no report. 1 mark. DC2, DC3 (J).
- **Given:** cm³ s⁻¹. SA 40; SB 40; AC 20; BC 10; BD 20; BE 10; CT 20; DT 20; ED 5; ET 20; EF 5; FT 20; a dashed cut; its value is stated as 60.
- **Ask:** maximum flow M; circle M < 60, M ≤ 60, M ≥ 60 or M > 60.
- **Scheme:** B1, M ≤ 60.
- **Defect:** the cut is printed as {S, S, B} {C,D,E,F,T}; it should be {S, A, B} (q12).
- Note: the actual maximum is 50 (cuts {S,A,B,C} {D,E,F,T} and {S,A,B,C,D} {E,F,T}).

## C-12 Supersource and supersink (tick)

q13, s8, no report. 1 mark. DC4 (J).
- **Given:** PY 15; XP 7; XY 4; YU 5; VY 7; XQ 7; XZ 17; VZ 12; QZ 8; ZW 14.
- **Ask:** tick the correct pair of node sets (P,Q / U,V,W; U,V,W / P,Q; V,X / U,W; U,W / V,X).
- **Steps:** V and X have only arcs out; U and W only arcs in.
- **Scheme:** B1, supersource V, X and supersink U, W.

## C-13 Cut value with a backward arc (circle)

q14, s8, r17. 1 mark. DC2 (J).
- **Given:** cm³ s⁻¹, curved arcs with a dashed cut. SA 10; SB 10; SE 10; AC 5; BC 7; DB 6; BE 9; CT 10; DT 5; ED 5; ET 15.
- **Ask:** value V of {S,A,B} {C,D,E,T}; circle 25, 30, 31 or 37.
- **Steps:** AC 5 + BC 7 + BE 9 + SE 10 = 31; DB comes back and counts nothing.
- **Scheme:** B1, 31.
- **Report:** the vast majority were correct.
- What differs: 37 adds DB, 25 subtracts it.

## C-14 Water pipes: cut, residual network, upgrade

q15–17, s9–10, r18. 10 marks = 1 + 1 + 2 + 4 + 2. DC2, DC3, DC5 (J).
- **Given:** Figure 1, litres per second, upper capacities with circled initial flow 38. SA 12 (f 12); SB 18 (f 14); SC 17 (f 12); BA 8 (f 4); BC 3 (f 3); AD 19 (f 16); DE 13 (f 12); FE 5 (f 0); DF 12 (f 4); BF 5 (f 3); FG 14 (f 7); EG 15 (f 12); HG 3 (f 2); BH 4 (f 4); CH 16 (f 15); GT 28 (f 21); HT 18 (f 17). Figure 2 has a pair of opposite arrows on every arc, to be numbered.

**(a)(i)** (1) Value of {S,A,B,C} {D,E,F,G,H,T}: AD 19 + BF 5 + BH 4 + CH 16 = 44. Scheme B1, units not needed.
**(a)(ii)** (1) Say what this shows, in context. Maximum water flow through the pipes is at most 44 litres per second. Scheme B1F: meaning of their value in context, including units and pipes.
- Report (a): most reached 44 but relatively few gave its meaning in context; the commonest fault was answering in network words (arcs, nodes) without water, pipes or units.

**(b)(i)** (2) Mark potential increases and decreases on Figure 2.
- Layout: on each arc, the arrow pointing along the arc carries upper − flow, the opposite arrow carries the flow (lower capacities are zero).
- Values increase/decrease: SA 0/12, SB 4/14, SC 5/12, BA 4/4, BC 0/3, AD 3/16, DE 1/12, FE 5/0, DF 8/4, BF 2/3, FG 7/7, EG 3/12, HG 1/2, BH 0/4, CH 1/15, GT 7/21, HT 1/17.
- Scheme: M1 correct pairs on SA, SB, SC, GT, HT (reversed numbers condoned); A1 every arc correct.
- Report: answered well; common errors were numbers the wrong way round, or zero on every backward arrow as if starting from no flow.

**(b)(ii)** (4) Augment on Figure 2, list paths and flows in the table, update the arrows, state the maximum.
- Steps: 38 + 6 = 44. Scheme: SCHT 1, SBADFGT 3, SBFGT 1, SCBFGT 1 (CB against the arc).
- Alternative (three paths): SBADFGT 3, SCBFGT 2, SCHGT 1. Every solution carries 3 more on AD, 2 on BF and 1 on CH.
- Scheme: M1 one correct path and flow; A1 two; A1 at least three, with extras totalling 6; B1 the maximum (units not needed). A bare 44 matches only the B1 (J).
- Report: answered well, with 3, 4 or 5 paths; many used paths doubling back instead of short ones and lost marks when extras did not total 6.

**(c)** (2) One pipe is to be replaced by a larger one: which, and what effect?
- Steps: BF. With BF unlimited the maximum is 46; AD, BH or CH alone give only 45; no other pipe gives any rise. BF needs capacity at least 7 for the full gain of 2.
- Scheme: E1 BF should be upgraded; B1F new maximum is 2 more than their previous one (units not needed).
- Report: more demanding; relatively few linked (a) and (b) to the right pipe.

## C-15 Pipes with two sources and two sinks

q17, s11, r18. 6 marks = six parts of 1. DC2, DC3, DC4 (J).
- **Given:** cm³ s⁻¹. AB 7; DA 12; DF 16; FB 11; FC 7; FE 2; BC 21; CE 22; GF 4; GE 6; GH 11; JF 1; JG 9; JH 4.

| Part | Ask | Answer | Scheme (B1 each) |
|---|---|---|---|
| (a)(i) | value of {A,B,C,D,F,J} {E,G,H} | CE 22 + FE 2 + JG 9 + JH 4 = 37; {A,D,J} against the rest is also 37 (not asked) | 37 |
| (a)(ii) | deduction about maximum flow | maximum ≤ 37 | B1F, must show ≤ their cut value |
| (b)(i) | list the sources | D, J | both, exactly |
| (b)(ii) | add supersource S | SD ≥ 28, SJ ≥ 14 | directed arcs with at least those weights |
| (c)(i) | list the sinks | E, H | both, exactly |
| (c)(ii) | add supersink T | ET ≥ 30, HT ≥ 15 | directed arcs with at least those weights |

- Carries forward: (a)(i) into (a)(ii); the node lists into the drawings.
- Report (a): most got the cut, errors mainly numerical; only 51% interpreted it, many quoting the theorem generally without linking a cut to a bound.
- Report (b), (c): most found sources and sinks, commonest error a third node; fewer than half added the arcs correctly (missing arrows or capacities).
- Note: 37 is the maximum flow (not asked).

## C-16 All eight cuts, then a maximal flow

q18–19, s12, no report. 4 marks = 1 + 1 + 2. DC2, DC3 (J).
- **Given:** litres per second. SR 7; SQ 9; SP 15; PQ 6; QR 5; RT 12; QT 8; PT 10. A drawn cut is named as {S,P,R} {Q,T}. A table lists all 8 cuts with six values filled: {S} 31, {S,P} 32, {S,P,Q} 30, {S,P,R} 37, {S,Q,R} 35, {S,P,Q,R} 30.

**(a)** (1) Fill the two gaps: {S,Q}: SR 7 + SP 15 + QR 5 + QT 8 = 35. {S,R}: SP 15 + SQ 9 + RT 12 = 36. Scheme B1 for both.

**(b)** (1) Maximum flow with a reason: 30, the smallest of the eight cuts, by maximum flow-minimum cut. Scheme E1: deduces it for their table by the theorem, with reasoning.
- Carries forward: table from (a).

**(c)** (2) On a blank copy, show a flow on every arc giving the maximum.
- Steps: the arcs forced by the two cuts of 30: SR 7, QR 5, RT 12, QT 8, PT 10. Then SQ + SP = 23: (SQ, SP, PQ) = (9, 14, 4) or (8, 15, 5); non-integer mixtures also work.
- Scheme: B1 the five saturated flows; B1 a possible set for SP, SQ, PQ (both integer options shown).

## C-17 Lower and upper capacities, then a restricted node

q19–21, s13–15, no report. **Printed total 11; printed part marks are 1, 1, 1, 2, 1, 1, 2 = 9.** The scheme gives (c)(ii) three marks, not the printed 1, and totals 11. DC2, DC3, DC5, DC6, DC7 (J).

**First network** (litres per second): SA 3,7; SB 1,4; SC 1,3; AB 3,5; AD 4,5; DE 1,5; DT 3,4; CB 1,4; BE 0,1; BG 5,8; EF 2,8; FT 0,7; FG 2,4; CG 2,4; GT 6,10.

**(a)(i)** (1) A feasible flow exists; explain why AD is at its lower capacity.
- Steps: at most 7 enters A; at least 3 + 4 = 7 must leave; so SA 7, AB 3, AD 4.
- Scheme: E1, maximum into A against minimum out of A.

**(a)(ii)** (1) Explain why BE is at its upper capacity.
- Steps: AD = 4 and DT ≥ 3 with DE ≥ 1 give DT 3, DE 1; EF needs at least 2; so BE = 1.
- Carries forward: (a)(i).
- Scheme: E1, the same maximum-in, minimum-out argument at E.

**(b)** (1) Explain why a flow of 11 is impossible.
- Steps: a lower bound on the flow across the cut: AD 4 (its lower capacity) + BE 1 (forced, from (a)(ii)) + BG 5 + CG 2 = 12 > 11.
- The question asks only why 11 is impossible; it is the scheme's marking instruction that asks for a cut.
- Scheme: E1, an explanation using a cut; its cut is written {S,A,B,C} / {D,E,G,T}.
- Two other valid cuts need no forced value: {S,A,B,C,D,E} / {F,G,T}, flow at least DT 3 + EF 2 + BG 5 + CG 2 = 12; and {S,A,B,C,D,E,F} / {G,T}, flow at least DT 3 + FT 0 + FG 2 + BG 5 + CG 2 = 12. No arc runs back across either. With bare lower capacities the scheme's cut gives only 11.
- Alternative (node argument): SA 7, SC 3 and SB ≥ 2 force at least 12; not a cut argument, and the marking instruction asks for a cut (J: may not score).
- **Defect:** the scheme's cut leaves out node F (s13); the sink side should be {D,E,F,G,T}.
- Note: feasible flows are 12 to 13.

**(c) Second network.** Figure 1: SA 2,15; SC 5,16; AD 1,10; AB 4,4; CB 3,8; CF 6,7; BD 3,5; BE 4,11; DT 0,3; DE 1,4; ET 5,9; EF 2,3; FT 4,11. Figure 2, feasible flow 17: SA 5, SC 12, AD 1, AB 4, CB 5, CF 7, BD 5, BE 4, DT 3, DE 3, ET 5, EF 2, FT 9. Figure 3: paired arrows to number.

**(c)(i)** (2) Potential increases (upper − flow) and decreases (flow − lower).
- Values increase/decrease: SA 10/3, SC 4/7, AD 9/0, AB 0/0, CB 3/2, CF 0/1, BD 0/2, BE 7/0, DT 0/3, DE 1/2, ET 4/0, EF 1/0, FT 2/5.
- Scheme: M1 a value on both arrows of every arc with SA, SC, AB, BC and CF correct; A1 all correct.
- **Defect:** the scheme's diagram is missing three numbers: SC increase 4, DT decrease 3, FT increase 2 (s14, confirmed in the embedded image).

**(c)(ii)** (printed 1; 3 in the scheme) Augment on Figure 3, path and flow table, maximum flow.
- Steps: 17 + 5 = 22. Scheme: SADEFT 1, SCBET 3, SADBET 1 (BD against the arc).
- Alternative: SADBET 2, SCBET 2, SCBEFT 1. Every solution carries 4 more on ET and 1 more on EF.
- Scheme: B1 one path and flow; B1 two; B1 three or four **and** the maximum stated in context with units. A bare 22 scores nothing on this reading (J).

**(c)(iii)** (1) Prove the flow is maximum.
- Steps: cut {S,A,B,C,D,E} {F,T}: CF 7 + DT 3 + ET 9 + EF 3 = 22 = flow.
- Scheme: R1 only if the cut is shown, its value stated equal to the (c)(ii) flow, and the conclusion drawn from maximum flow-minimum cut.

**(c)(iv)** (2) Flow through node E is now limited to 9: effect on the maximum?
- Steps: E carries BE + DE (now 7), so only 2 more can pass; DT and CF are full, so the maximum is 19, down 3. Checked: cut {DT 3, node E 9, CF 7} = 19, and a feasible flow of 19 meeting all lower capacities exists.
- Scheme: R1 only 2 more can go through E given 7 already; R1 concludes the maximum is reduced to 19.
- Alternative: split E into two nodes joined by an arc of capacity 9 and take that cut (J: not mentioned by the scheme).
- Defect: the assessment objective for the second mark is printed "AO3.A" (s15). The question says "edge" for this network and "arc" elsewhere (q20; trivial).

---

## Printed defects, collected

| Entry | Where | Defect |
|---|---|---|
| C-2 | q2 | node J partly clipped |
| C-5 | q6 | label B partly clipped |
| C-6 | s5 | typical solution uses gallons per minute, not per second |
| C-9 | s7 | new arcs called "GT and GH" (means GT, HT) |
| C-11 | q12 | cut printed {S,S,B} (means {S,A,B}) |
| C-14 | r18 | report on (b)(i) speaks of upper and lower capacities; C-14 has upper capacities only |
| C-17 | q19–21 | part marks sum to 9, total 11; (c)(ii) shows 1, scheme gives 3 |
| C-17 | s13 | cut in (b) omits node F |
| C-17 | s14 | three residual values missing from the (c)(i) diagram |
| C-17 | s15 | "AO3.A" |

## Where this record differs from or goes beyond the scheme

- C-7(b): a second cut of value 300 exists; the scheme shows one.
- C-9(d): the scheme's typical reason (flow into A at maximum) is less complete than "AG is not in the minimum cut" (J).
- C-6: the network's real maximum is 54, well below both cuts in the question. C-7: 275. C-11: 50. None of these changes a marked answer.
- All other numerical answers agree with the schemes.

## Coverage

- C.pdf: pages 1–21 viewed. Cm.pdf: pages 1–18 viewed (page 1 is blank). AS.pdf and spec.pdf: viewed. Nothing unread.
- Zoomed for arrows, labels or missing values: q8, q12, q17, q19; s14. Other figures read at 95 dpi and cross-checked by conservation of initial flows or agreement with the scheme's values.
