# DE critical path analysis: exam record, legacy pack

Status: two agent audit rounds, an agent chain check and a later independent audit (1 blocker, 10 discrepancies, applied). No person has approved it.

## Sources and conventions

| Item | Value |
|---|---|
| Questions | L1.pdf, 49 pages, all viewed as page images. |
| Schemes and reports | L1m.pdf, 69 pages, all viewed as page images. p1 blank; schemes pp2-63; examiner reports pp64-69. |
| Count | 33 entries, 463 marks (sum of the question-page totals, recounted by script). |
| Entry ids | L-n, where n is the printed question number (pack order). |
| Series, year, level, paper code | None found on any question, scheme or report page. No entry can be dated or assigned to AS or A level. |
| Topic label (J) | All 33 are critical path analysis (DE). None is mainly another Decision topic. |
| Mark-code key | None printed. M, A, B, E, ft / F, cao, cso, CAO, CSO, SC, SC2, SCA, Sca, NMS, OE, EE, ee and e.e. are recorded as printed. |
| Dependency conditions | No scheme prints a dependent-mark symbol or says one mark depends on another, except the items listed under "Special conditions" (for example L-22 (b)). |
| Working order | Every part solved from the question and figure before L1m.pdf was opened (script: earliest starts, latest finishes, floats, histograms, exhaustive search for limited-worker times, with no activity split, and for speed-ups). |

Page references: "Q p" = L1.pdf page, "S p" = L1m.pdf scheme page, "R p" = L1m.pdf report page.

**Layout used throughout.** Networks are activity-on-node (L-33 also prints an activity-on-arc version). Each box is a label over three cells: earliest start, duration, latest finish (L-31 prints two rows of figures above each box; L-33 uses circles of early and late starts). Schemes often print only earliest start and latest finish.

**Givens notation.** `C3<A,B` means activity C, duration 3, immediate predecessors A and B. No `<` means no predecessor. Where the question gives a diagram, the list was read from its arcs.

**Times notation.** `A 0/11 (3)` means earliest start 0, latest finish 11, float 3. These are own computed values; "Scheme agrees" says whether the printed scheme matches.

**No-working rule.** Only two parts print one: L-4 (d), and L-2 (d), where the scheme says the new time 51 scores 3/3. No other part says what a right answer with no working earns; do not infer one.

## Disagreements with the schemes and printed defects (summary)

Wrong in the scheme (checked by script and by hand):
- **L-25 (c):** the scheme's speed-ups (B 2, J 1, K 1; £79 000) leave path A-D-G-J-L at 25 weeks, not 24. A correct cheapest plan for 24 weeks is A 1, B 2, J 1, K 1, costing £91 000.
- **L-5 (d):** the levelled chart says B and D may be interchanged. They cannot: E needs B and C and starts at day 8, and with D first B would finish at day 14. The I and H interchange is valid.
- **L-17 (a):** the scheme network has no arc from B to F, although F follows B (its earliest start of 6 for F depends on it).
- **L-27 (a):** the scheme network appears to print K's latest finish as 8½, the same as its earliest start; it is 9½ (poor glyphs).
- **L-19 (a):** the scheme network prints F's latest finish as 13; it is 22.
- **L-26 (a):** the scheme network omits the arcs E-G and F-H.
- **L-33 (a):** the scheme network does not join G to the finish node.
- **L-28 (a):** the scheme network prints I as 14 and 28; it is 28 and 30.
- **L-29 (a):** the scheme network prints C's earliest start as 5; it is 1.
- **L-19 (d), L-21 (c), L-26 (c), L-27 (e), L-29 (e):** the printed cascade chart does not match the scheme's own network (details in the entries).
- **L-28 (c):** the second method is printed misleadingly ("back 4 days" for F and G); it works only with F moved 6 days and G 4 days, which the small print under the letters says.

Other printed defects are recorded in entries L-5, L-11, L-12, L-15, L-18, L-19, L-20, L-21, L-23, L-24, L-26, L-27, L-28, L-29, L-30, L-31 and L-32 (some are in the report comment only).

Near-duplicate pair: L-1 and L-23 use almost the same network and durations (L-1 adds activity K and gives both I and J the predecessors G and H).

## Index

| Id | Subject | Features (J) | Marks | Q p | S pp | R p |
|---|---|---|---|---|---|---|
| L-1 | 11-activity network, hours | passes, precedence table, float, histogram, 2 and 1 workers | 13 | 1-2 | 2-3 | 64 |
| L-2 | 12 activities, hours | passes, float, two overruns | 9 | 3 | 4 | 64 |
| L-3 | 10 activities, days | unknown box values, two critical paths, histogram, levelling | 14 | 4-5 | 5-6 | 64 |
| L-4 | 14-activity construction project | passes, cascade, range for an unknown duration | 14 | 6-7 | 7-8 | 64 |
| L-5 | decorating, 12 activities with workers | passes, float, histogram, levelled histogram | 14 | 8-9 | 9-11 | 64-65 |
| L-6 | cleaning, 12 activities | passes, greatest float, latest-start cascade | 13 | 10-11 | 11-13 | 65 |
| L-7 | 10 activities | passes, float, latest-start histogram | 13 | 12-13 | 14-15 | 65 |
| L-8 | construction, 12 activities | passes, cascade, one delay | 13 | 14-15 | 16-18 | 66 |
| L-9 | 10 activities with workers | passes, histogram, levelling with explanation | 14 | 16-17 | 18-19 | 66 |
| L-10 | decorating from a table | complete network, passes, one delay | 12 | 18-19 | 20-21 | 66 |
| L-11 | building with workers | complete network, passes, histogram, levelling | 15 | 20-21 | 21-23 | 66 |
| L-12 | 11 activities | passes, cascade, one delay | 12 | 22-23 | 24-25 | 67 |
| L-13 | building from a table, weeks | complete network, passes, three critical paths | 11 | 24-25 | 26-27 | 67 |
| L-14 | building, 11 activities | precedence table from diagram, passes, greatest float | 10 | 25-26 | 27-28 | 67 |
| L-15 | building with workers | complete network, passes, floats, histogram, 3 workers | 18 | 27-28 | 29-31 | 67 |
| L-16 | construction from a table | complete network, passes, floats, latest-start cascade | 14 | 28-30 | 31-33 | 67 |
| L-17 | cleaning from a table, hours | complete network, passes, explain critical, start-to-start lag | 16 | 30-31 | 34-35 | 67 |
| L-18 | 13 activities | passes, float, overruns | 11 | 31-32 | 36 | 67 |
| L-19 | building, 12 activities | passes, greatest float, cascade, overruns | 13 | 32-33 | 37-38 | 68 |
| L-20 | building, 11 activities | passes, spare activities, histogram, 2 workers | 12 | 33 | 39-40 | 68 |
| L-21 | 13 activities | passes, non-critical list, cascade, 2 workers | 12 | 34 | 41-42 | 68 |
| L-22 | driveway from a table | draw network, minimum time, cascade | 9 | 35 | 43 | 68 |
| L-23 | 10 activities, hours | precedence table, passes, latest-start Gantt, 2 workers | 13 | 36-37 | 44-45 | 68 |
| L-24 | small building project with workers | draw network, passes, floats, histogram | 13 | 37-38 | 46-47 | 68 |
| L-25 | 12 activities, weeks | passes, speeding up at a cost | 13 | 38-40 | 47-48 | 68 |
| L-26 | 12 activities, days | passes, Gantt, at most two at once | 11 | 41 | 48-49 | 69 |
| L-27 | flat interior, trades, days (some half) | draw network, passes, cascade, choose an extra tradesman | 20 | 42-43 | 50-51 | 69 |
| L-28 | self-build with workers | draw network, passes, histogram, 18-worker levelling | 20 | 43-44 | 52-53 | 69 |
| L-29 | building from a table | draw network, passes, cascade, histogram, 3 workers | 20 | 44-45 | 54-55 | 69 |
| L-30 | 11 activities, weeks | draw network, passes, speeding up at a cost | 19 | 45-46 | 56-57 | 69 |
| L-31 | society programme from a table | draw network, all four times, floats, cascade, helpers | 19 | 46-47 | 58-60 | 69 |
| L-32 | garden renovation | draw network, passes, spare activities, 2 workers | 17 | 47-48 | 60-61 | 69 |
| L-33 | 8 activities | draw network, passes, complete cascade, levelling to 5 people | 16 | 48-49 | 62-63 | 69 |

## Entries

### L-1 (13 marks) · Q p1-2 · S p2-3 · R p64

Givens (diagram, hours, one worker per activity): `A8; B5; C3<B; D6<A,C; E1<C; F7<B,C; G4<D,E; H6<E,F; I12<G,H; J9<G,H; K1<I,J`
Own times: finish 34; critical BCFHIK; A 0/11 (3); B 0/5; C 5/8; D 8/17 (3); E 8/15 (6); F 8/15; G 14/21 (3); H 15/21; I 21/33; J 21/33 (3); K 33/34.
Scheme agrees on all boxes.
The diagram draws B to F although C (which follows B) also precedes F, so B is implied; the scheme's table in (b) still lists B, C for F with no bracket (S p2), unlike L-23(a), which brackets it.

| Part (marks) | Ask and given aids | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF for every activity, on the figure | forward pass, then backward pass from 34 | M1 forward pass right at two of D, E, F; A1 all ES right; M1 backward pass right at both G and H (ft); A1 all LF right | times used in b-g |
| b (2) | complete the precedence table from the diagram | A -, B -, C B, D A,C, E C, F B,C, G D,E, H E,F, I G,H, J G,H, K I,J | B1 six or more right; B1 all right | |
| c (1) | critical path | BCFHIK | B1 | used in e |
| d (1) | float of E | 6 | B1 (6 hours) | |
| e (3) | resource histogram, earliest starts, on a 0-40 by 0-5 grid | heights: 2 from 0-8, 3 from 8-9, 2 from 9-18, 1 from 18-21, 2 from 21-30, 1 from 30-34 | M1 their critical activities and 3 others shown; A1 critical activities and 3 others right; A1 all right, floats shown are condoned | |
| f (1) | minimum time with two workers | 34 | B1 | |
| g (1) | minimum time with one worker | 62 (sum of durations) | B1 | |

Own check: agrees. For f, a two-worker schedule finishing at 34 exists (exhaustive search).
Report (p64): many scored full marks. In e some students left "holes" in blocks and others had the right profile but did not say which activity each block was.

### L-2 (9 marks) · Q p3 · S p4 · R p64

Givens (diagram, hours): `A6; B5; C9; D5<A,B,C; E4<A,D; F1<D; G12<B,C,D; H6<E,F; I4<F,G; J12<H,I; K7<H,I; L6<I,G`
Own times: finish 42; critical CDGIJ; A 0/9 (3); B 0/9 (4); C 0/9; D 9/14; E 14/24 (6); F 14/24 (9); G 14/26; H 18/30 (6); I 26/30; J 30/42; K 30/42 (5); L 30/42 (6).
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF on the figure | two passes; finish 42 | M1 forward pass right at D, E, F, G; A1 all; M1 backward pass right at H, I, G (ft); A1 all | floats for c, d |
| b (1) | critical path | CDGIJ | B1, that path only | |
| c (1) | float of E | 24 − 14 − 4 = 6 | B1ft on their latest − earliest − 4 | |
| d (3) | new minimum time if H and K each overrun by 10 hours | path CDEHK becomes 9+5+4+16+17 = 51 | E1 H's effect is a delay of 4; B1 K's is a further delay of 5; B1 new time 51. The scheme says 51 alone scores 3 of 3 | |

Own check: agrees; new critical path CDEHK (scheme does not name it).
Report (p64): many scored full marks on a-c; in d students missed the effect of both overruns together and what it did to the critical path.

### L-3 (14 marks) · Q p4-5 · S p5-6 · R p64

Givens (diagram, days, several boxes pre-filled): `A3; B4; C6; D9<A,B; E6<B,C; F5<B,C; G1<D; H4<D,E; I5<E,F; J1<G,H,I`; workers A4 B2 C3 D4 E2 F4 G3 H3 I5 J6 (table, p5).
Own times: finish 18; critical BDHJ, CEIJ; A 0/4 (1); B 0/4; C 0/6; D 4/13; E 6/12; F 6/12 (1); G 13/17 (3); H 13/17; I 12/17; J 17/18.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | three unknown box entries (x = ES of D, y = ES of I, z = LF of D) | x = 4, y = 12, z = 13 | B1 each | |
| b (2) | the critical paths | BDHJ and CEIJ | M1 first correct path; A1 second, and no others | used in d |
| c (2) | activity with largest float, and the float | G, 3 | B1; B1 | |
| d (5) | histogram, earliest starts, unlimited workers, activities identified | heights by day 0-18: 9,9,9,5,7,7,10,10,10,10,10,6,9,11,8,8,8,6 | M1 one of their critical paths at correct height and durations; A1 B, D, H, J and C, E, I right with durations; M1 one more activity right (the scheme's marker is A, days 0-3); A1 two (F, days 6-11); A1 all (G, days 13-14). Withhold the first A1 earned if it is not clear which activities are on at each time; withhold another A1 for "holes" | used in e |
| e (2) | only 9 workers: new earliest start of J and the least extra time | J starts 22; extra 5 days | B1; B1; both "assuming activities continuous" | |

Own check: agrees; exhaustive search gives 23 days as the least with 9 workers (no splitting).
Report (p64): a: almost every candidate right. b: most found both paths but several added paths that were not critical. c: most right. d: usually right; a few left holes or had a block of wrong height or width; a correct profile without activity names did not get full marks. e: levelling hard for many; only the best found both answers.

### L-4 (14 marks) · Q p6-7 · S p7-8 · R p64

Givens (diagram, days; ES 0 pre-filled at A-D): `A7; B5; C5; D6; E3<B; F4<B,C,D; G6<A,E; H2<E,F; I5<F; J2<D; K5<G,H; L4<H,I; M3<I,J; N2<K,L,M`
Own times: finish 21; critical BEGKN, DFILN; A 0/8 (1); B 0/5; C 0/6 (1); D 0/6; E 5/8; F 6/10; G 8/14; H 10/14 (2); I 10/15; J 6/16 (8); K 14/19; L 15/19; M 15/19 (1); N 19/21.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF on the figure | two passes | M1 forward pass, one slip condoned (follow through); A1 all; M1 backward pass, same condition; A1 all | |
| b (3) | critical paths and minimum time (answer lines given) | BEGKN and DFILN; 21 days | M1 first path; A1 second and no others; B1 21 | used in c |
| c (5) | cascade (Gantt) diagram, earliest starts, on a 0-25 grid | slack: A 7-8, C 5-6, H 12-14, J 8-16, M 18-19 | blocks or bars allowed. M1 one of their critical paths right (ft their path); A1 B, D, E, F, G, I, K, L, N right; M1 three of A, C, H, J, M with right start and duration; A1 three with right slack; A1 all five with right slack | |
| d (2) | J now lasts x days (x at least 3), project time unchanged: a second inequality for x | x ≤ 16 − 6 = 10 | M1 for using J's latest minus earliest; A1 cao x ≤ 10. x < 11 is condoned for SC2; **no working: x ≤ 10 gets M1 A1** | |

Own check: agrees.
Report (p64): a: almost all right. b: almost everyone found one path, most both. c: care needed, preferably a ruler; the most common error was leaving out slack; others drew latest starts; some split J in two so the chart looked like a histogram. d: students with wrong times for J were given credit for an inequality from their values (the scheme itself prints only cao); quite a large number did not use J's latest finish minus earliest start.

### L-5 (14 marks) · Q p8-9 · S p9-11 · R p64-65

Givens (table of durations and workers plus diagram, days): `A2; B5<A; C6<A; D7<A; E9<B,C; F4<C,D; G3<E,F; H2<G; I3<G; J2<H; K3<H,I; L1<J,K`; workers A6 B3 C5 D2 E5 F2 G4 H4 I5 J3 K2 L4.
Own times: finish 27; critical ACEGIKL; A 0/2; B 2/8 (1); C 2/8; D 2/13 (4); E 8/17; F 9/17 (4); G 17/20; H 20/23 (1); I 20/23; J 22/26 (2); K 23/26; L 26/27.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF on the figure | two passes; finish 27 | M1 forward pass, up to one slip ft; A1; M1 backward, same; A1 | |
| b (3) | (i) critical path (ii) float of D | ACEGIKL; 13 − 2 − 7 = 4 | B1; M1 their 13 − their 2 − 7; A1 4 days | used in c |
| c (4) | histogram, earliest starts, activities identified | heights: 6 (0-2), 10 (2-7), 7 (7-13), 5 (13-17), 4 (17-20), 9 (20-22), 8 (22-23), 5 (23-24), 2 (24-26), 4 (26-27) | M1 A C E G I K L with right durations and heights (M for one slip, A for all right); B1 D, B, F right with no holes; B1 H, J right with no holes; withhold the final mark earned if activities are not identified | used in d |
| d (3) | only 8 workers: levelled histogram and least extra time | 3 days (finish 30) | B1 D, B, F handled (ft 1 slip); B1 H, J handled (ft 1 slip); B1 3 days, CAO | |

Valid alternatives: I and H may be interchanged, and the scheme says other possibilities exist. The printed chart is feasible (checked by hand). Own search gives 30 days as the least.
Printed defect (S p11): the chart also marks B and D as interchangeable. They are not: E needs B and C and starts at day 8, and with D on days 2-9 B would run on days 9-14.
Report (p64-65): a, b(i): almost all right. b(ii): a few did not know the float calculation. c: usually right; a few left gaps or overhangs, or a wrong height or width; most identified activities. d: a few could not fit F before G; several orders after G were possible; the common mistake was starting K before H had finished.

### L-6 (13 marks) · Q p10-11 · S p11-13 · R p65

Givens (diagram, days; ES 0 pre-filled at A-C): `A3; B1; C2; D5<A,B; E3<B; F4<B,C; G2<D; H4<D,E; I6<E,F; J5<G,H; K6<H,I; L1<J,K`
Own times: finish 19; critical ADHKL, CFIKL; A 0/3; B 0/2 (1); C 0/2; D 3/8; E 1/6 (2); F 2/6; G 8/13 (3); H 8/12; I 6/12; J 12/18 (1); K 12/18; L 18/19.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF on the figure | two passes | M1 earliest starts, one slip condoned + ft; A1; M1 latest finishes, same; A1 | |
| b (3) | critical paths and minimum time | ADHKL, CFIKL; 19 days | B1 one path; B1 second and no others; B1 19 days | used in d |
| c (2) | activity with greatest float and its value | G, 13 − 8 − 2 = 3 | M1 ft their greatest-float activity; A1 cso, values at G must be right | |
| d (4) | cascade with **latest** starts | B 1-2, E 3-6, G 11-13, J 13-18; slack drawn before each | M1 one of their critical paths right; A1 all eight of A, D, H, K, L, C, F, I; M1 three of B, E, G, J with right duration and latest start (slack may be missing); A1 cso all four with slack | |

Own check: agrees.
Report (p65): a: almost all right. b: most found both paths; a surprising number did not state the minimum time (a value in the last box was not enough). c: students with wrong times were credited for identifying their own activity. d: omitted slack was the most common error; many drew B, E, G, J as early as possible despite the bold "late"; some split G.

### L-7 (13 marks) · Q p12-13 · S p14-15 · R p65

Givens (diagram, days): `A4; B2; C5; D3<A,B; E5<A,B; F4<B,C; G6<C; H6<D,E,F; I1<F,G; J2<H,I`; workers A2 B2 C3 D2 E3 F2 G1 H3 I5 J2.
Own times: finish 17; critical AEHJ, CFHJ; A 0/4; B 0/4 (2); C 0/5; D 4/9 (2); E 4/9; F 5/9; G 5/14 (3); H 9/15; I 11/15 (3); J 15/17.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i) (2) | earliest starts | forward pass | M1 at least 4 right other than zeros; A1 all | |
| a(ii) (2) | latest finishes | backward pass from 17 | M1 up to one error + follow through; A1 all | |
| b (1) | float of G | 3 | B1ft on their G values | |
| c (3) | critical paths and minimum time | AEHJ, CFHJ; 17 | B1 first path; B1 second and no others; B1 time, must be stated | used in d |
| d (5) | histogram with **latest** starts, activities identified | heights by day 0-17: 5,5,7,7,6,5,7,7,8,4,4,4,4,4,8,2,2 | M1 one of their critical paths at correct heights; A1 A E H J and C F (H J) right; M1 one of B (2-4), D (6-9), G (8-14), I (14-15) right with height; A1 two; A1 all with no slack shown. "Holes" penalise the first A1 earned; withhold the first A1 earned if activities are not identified | |

Own check: agrees.
Report (p65): a: almost all right. b: more than half right. c: most found both paths; a surprising number omitted the time. d: quite a few left gaps; most identified activities; some ignored "late"; others mixed it up with a Gantt chart and added dotted slack.

### L-8 (13 marks) · Q p14-15 · S p16-18 · R p66

Givens (diagram, days; ES 0 pre-filled): `A4; B3; C2; D3<A; E4<A,B; F5<B,C; G8<D,E; H6<E,F; I2<F; J2<G,H; K5<H,I; L2<J,K`
Own times: finish 21; critical AEHKL, BFHKL; A 0/4; B 0/3; C 0/3 (1); D 4/9 (2); E 4/8; F 3/8; G 8/17 (1); H 8/14; I 8/14 (4); J 16/19 (1); K 14/19; L 19/21.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF | two passes | M1 ES with one slip follow through; A1; M1 LF same; A1 | |
| b (3) | critical paths and minimum time | AEHKL, BFHKL; 21 | M1 one path; A1 both, no extras; B1 21 | used in c, d |
| c (3) | cascade, earliest starts | slack: C 2-3, D 7-9, G 16-17, I 10-14, J 18-19 | B1 A, B, E, F, H, K, L right; M1 four of C, D, G, I, J with right start and duration; A1 all five with slack | |
| d(i) (2) | I now takes 9 days: effect on earliest starts of K and L | K 17, L 22 | B1 K (or "delayed by 3" if their network had 14); B1 L (or "delayed by 3" if it had 19) | |
| d(ii) (1) | delay to completion | 3 days | B1 | |

Own check: agrees (new finish 24).
Report (p66): very high scoring. a: latest finishes sometimes wrong. b: some spoiled answers with a third path; some listed critical activities instead of paths and scored no marks for this. c: quite a lot showed wrong slack for C, D, G, I or J; slack overlapping another activity was not accepted. d: answered well; some did not give the new start day for K or L.

### L-9 (14 marks) · Q p16-17 · S p18-19 · R p66

Givens (diagram, days): `A3; B5; C2<A; D4<A,B; E7<B; F5<C,D; G2<D; H8<D,E; I6<F,G; J2<I,G,H`; workers A3 B3 C4 D2 E3 F4 G1 H2 I2 J5.
Own times: finish 22; critical BDFIJ, BEHJ; A 0/5 (2); B 0/5; C 3/9 (4); D 5/9; E 5/12; F 9/14; G 9/14 (3); H 12/20; I 14/20; J 20/22.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i) (2) | earliest starts | forward pass | M1 one slip condoned with FT; A1 | |
| a(ii) (2) | latest finishes | backward from 22 | M1 same; A1 | |
| b (3) | critical paths and minimum time | BEHJ, BDFIJ; 22 | B1 B1 the two paths, no others; B1 22 days | used in c |
| c(i) (4) | histogram, earliest starts, activities identified | heights: 6 (0-3), 7 (3-5), 5 (5-9), 8 (9-11), 7 (11-12), 6 (12-14), 4 (14-20), 5 (20-22) | B1 one of BEHJ or BDFIJ fitted (withheld if activities not clearly indicated); B1 the other critical path; B1 A and C; B1 F and G with no gaps | used in c(ii) |
| c(ii) (3) | only 6 workers: explain the overrun, say which activities are delayed, give the least extra time | C cannot start until day 5; E delayed to day 7; F starts day 14; H, I, J move; extra 5 days | E1 the problem at C (starts day 5, E delayed to day 7; or C starts day 12); E1 E to day 7 and F not before day 14 (C-at-12 schedule: F starts day 14); B1 5 days | |

Valid alternative: the scheme accepts C started at day 12, with E running days 5–12 (not 7–14, which would overlap C and need 7 workers) and F starting at day 14. Own search: 27 days is the least with 6 workers, so extra 5.
Report (p66): a: almost all right. b: a number of even very able candidates added the extra path BDHJ. c(i): quite a few left gaps; most identified activities. c(ii): explanations often muddled; a common mistake was delaying activities such as G that need not move; the best gave new start times for every delayed activity; very few could justify 5 days.

### L-10 (12 marks) · Q p18-19 · S p20-21 · R p66

Givens (precedence table with durations, days; A-E boxes and arcs pre-drawn): `A5; B3; C2; D4<A,B; E1<B,C; F2<D; G9<E; H1<F,G; I6<H; J5<H; K2<I,J`
Own times: finish 22; critical BEGHIK; A 0/7 (2); B 0/3; C 0/3 (1); D 5/11 (2); E 3/4; F 9/13 (2); G 4/13; H 13/14; I 14/20; J 14/20 (1); K 20/22.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | complete the activity network | add F-K with arcs | M1 SCA, attempted with 3 more activities; A1 up to 2 slips (boxes or connections); A1 correct, missing arrows condoned if order is clear | used in b-d |
| b(i) (2) | earliest starts | forward | M1 up to 1 slip ft; A1 | |
| b(ii) (2) | latest finishes | backward from 22 | M1 up to 1 slip ft; A1 | |
| c (2) | minimum time and critical path | 22 days; BEGHIK | B1 22, must be stated, not only in the K box; B1 path and no others | |
| d(i) (2) | F takes 4 days longer: new earliest starts of H and I | H 15, I 16 | M1 for H their F start 9 + (2 + 4); A1 both | |
| d(ii) (1) | least delay to completion | 2 days | B1; "24 days" as the new completion time condoned | |

Own check: agrees.
Report (p66): earliest starts usually right; latest finishes of D, B, A sometimes wrong; quite a few forgot to state the time; a few gave a delay of 1 day, others gave 24 (the new completion time) as the delay.

### L-11 (15 marks) · Q p20-21 · S p21-23 · R p66

Givens (table with durations and workers; A-F boxes pre-drawn): `A3; B8<A; C7<A; D8<B,C; E10<C; F3<C; G3<D,E; H6<F; I2<G,H`; workers A5 B2 C3 D4 E2 F3 G4 H1 I3.
Own times: finish 25; critical ACEGI; A 0/3; B 3/12 (1); C 3/10; D 11/20 (1); E 10/20; F 10/17 (4); G 20/23; H 13/23 (4); I 23/25.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (2) | complete the network | add G, H, I and arcs | M1 G, H, I placed; A1 lines with arrows right | b-e |
| b (4) | ES and LF | two passes | M1 forward pass, no more than 1 error FT; A1; M1 backward, same; A1 | |
| c (2) | critical path and minimum time | ACEGI; 25 | B1; B1 | |
| d (4) | histogram, earliest starts, activities identified | heights: 5 (0-10), 7 (10-11), 9 (11-13), 7 (13-19), 2 (19-20), 4 (20-23), 3 (23-25) | B1ft their critical activities; B1 the block for 0 to 10; B1 the block 10 to 11; B1 all right with labels, CSO | used in e |
| e (3) | only 7 workers: explain the overrun, which activities are delayed, least extra time | clash at day 11; delay D by 2, then G and I by 1; extra 1 day | M1 the problem (F, or day 11); A1 D delayed 2, then G and I by 1; B1 1 day | |

Own check: agrees (26 days is the least with 7 workers).
Printed defect: the scheme network labels its right-hand cell "latest start time"; the values are latest finishes.
Report (p66): network usually right; almost all right on times, path and minimum; many histograms wrong, mostly between days 10 and 12 (blocks not complete); most labelled activities, following earlier reports.

### L-12 (12 marks) · Q p22-23 · S p24-25 · R p67

Givens (diagram printed twice on p22, days): `A4; B2; C3<A; D6<A,B; E4<B; F4<C,D; G5<D; H7<D,E; I5<F,G; J3<G,H; K2<I,J`
Own times: finish 22; critical ADGIK, ADHJK; A 0/4; B 0/4 (2); C 4/11 (4); D 4/10; E 2/10 (4); F 10/15 (1); G 10/15; H 10/17; I 15/20; J 17/20; K 20/22.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | ES and LF | two passes | M1 ES up to 2 errors ft; A1; M1 LF up to 2 errors ft from K; A1 | |
| b (3) | critical paths and minimum time | ADGIK, ADHJK; 22 | B1 B1 the paths, withheld if an extra path such as ADGJK is given; B1 22, must be stated, not only in a box | c, d |
| c (3) | cascade, earliest starts | slack: B to 4, C 7-11, E 6-10, F 14-15 | B1 A, D, G, H, I, J, K; B1 two of B, C, E, F with slack, or all four without; B1 all with slack, withheld if slack not shown dotted etc | |
| d (2) | C takes 5 days longer: effect on other earliest starts and on the minimum time | F cannot start before 12; I before 16 (K moves 1); minimum 23 | E1 F after 12 (or 2 days later) and I after 16 (or 1 day later); B1 23 days | |

Valid alternative layouts: the scheme shows a bars-on-critical-line chart and a one-row-per-activity chart.
Own check: agrees.
Report (p67): some gave only one of the two critical paths; quite a large number gave ADGJK as a third path; several forgot to state 22. Cascade caused few problems; the main loss was ignoring slack. Explanation not always adequate (F after 12, I and K delayed one day, so 23). Printed defect: both remarks say part (c); the explanation is part (d).

### L-13 (11 marks) · Q p24-25 · S p26-27 · R p67

Givens (table, weeks; A-D and a third box pre-drawn, the third unlabelled): `A2; B1; C3<A; D2<A,B; E4<B; F1<C; G3<C,D,E; H5<E; I2<F,G; J3<H,I`
Own times: finish 13; critical ACGIJ, BEGIJ, BEHJ; A 0/2; B 0/1; C 2/5; D 2/5 (1); E 1/5; F 5/8 (2); G 5/8; H 5/10; I 8/10; J 10/13.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | complete the network | | M1 SCA attempted; A1 up to 2 slips (boxes or arrows); A1 correct | b-d |
| b (2) | earliest starts | forward | M1; A1 | |
| c (2) | latest finishes | backward from 13 | M1; A1 | |
| d (4) | minimum time and critical paths | 13 weeks; ACGIJ, BEGIJ, BEHJ | B1 time; B1 each path | |

Own check: agrees.
Report (p67): network usually right and times almost all right; even some very able candidates did not see there were three critical paths.

### L-14 (10 marks) · Q p25-26 · S p27-28 · R p67

Givens (diagram, days): `A2; B1; C3<A,B; D5<B; E3<B; F5<C; G3<D; H4<D,E; I4<F,G; J5<G,H; K1<I,J`
Own times: finish 16; critical BDHJK; A 0/3 (1); B 0/1; C 2/6 (1); D 1/6; E 1/6 (2); F 5/11 (1); G 6/10 (1); H 6/10; I 10/15 (1); J 10/15; K 15/16.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (2) | complete the precedence table (A, B filled) | C A,B; D B; E B; F C; G D; H D,E; I F,G; J G,H; K I,J | M1 up to 2 slips; A1 all | |
| b (4) | ES and LF | two passes | M1 starts, up to 1 slip with FT; A1; M1 finishes, up to 1 slip, FT their 16; A1 CSO | |
| c (2) | critical path and minimum time | BDHJK; 16 | B1; B1 | |
| d (2) | greatest float and its value | E, 2 | B1ft; B1ft | |

Own check: agrees.
Report (p67): quite a few gave F a latest finish of 10, not 11, and so 5 at C and 2 at A; this was treated as a single error.

### L-15 (18 marks) · Q p27-28 · S p29-31 · R p67

Givens (table with durations and workers; A-E boxes pre-drawn): `A2; B4<A; C6<A; D8<B,C; E3<C; F2<D; G4<D,E; H6<D,E; I2<F,G,H`; workers A3 B2 C1 D3 E2 F2 G2 H1 I3.
Own times: finish 24; critical ACDHI; A 0/2; B 2/8 (2); C 2/8; D 8/16; E 8/16 (5); F 16/22 (4); G 16/22 (2); H 16/22; I 22/24.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | complete the network | | M1 SCA; A1 almost correct (up to 2 slips); A1 all | b-g |
| b (2) | earliest starts | | M1; A1 (no further wording) | |
| c (2) | latest finishes | | M1; A1 (no further wording) | |
| d (2) | critical path and minimum time | ACDHI; 24 | B1; B1 | |
| e (2) | float of each non-critical activity | B 2, E 5, F 4, G 2 | M1 at least 3 activities and the float of one right (ft); A1ft from their times | |
| f (4) | histogram, earliest starts | heights: 3 (0-6), 1 (6-8), 5 (8-11), 3 (11-16), 5 (16-18), 3 (18-20), 1 (20-22), 3 (22-24) | M1 histogram right up to day 11 (printed "Histogram ≤ 11"; reading is J); A1 correct; M1 rest as histogram, start activities generally right; A1 all | g |
| g (3) | only 3 workers: explain the overrun with levelling, least extra time | E moved after D; F moved to 20-22; extra 3 days | M1 the D/E clash solved by E after D; A1 the 16-18 clash with F solved by moving F to 20-22; B1 must overrun by E's duration, 3 days | |

Own check: agrees (27 days least with 3 workers).
Printed defect: g says the project "will overran".
Report (p67): a-e very well done. In f some histograms were not histograms at all (rectangles piled on each other); candidates were expected to identify activities. In the levelling part many found the extra time but explanations were often incomplete.

### L-16 (14 marks) · Q p28-30 · S p31-33 · R p67

Givens (table, days; A, B, C partly drawn; grid for the chart): `A2; B5<A; C8<A; D8<B; E10<B; F4<B; G7<C,F; H4<D,E; I3<G,H`
Own times: finish 24; critical ABEHI; A 0/2; B 2/7; C 2/14 (4); D 7/17 (2); E 7/17; F 7/14 (3); G 11/21 (3); H 17/21; I 21/24.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | complete the network | | M1 SCA; A1 almost correct (2 slips); A1 correct | b-f |
| b (2) | earliest starts | | M1; A1 all | |
| c (2) | latest finishes | | M1; A1 all | |
| d (1) | critical path | ABEHI | B1 | |
| e (2) | float of non-critical activities | C 4, D 2, F 3, G 3 | M1 at least one float right; A1 all | |
| f (4) | cascade with **latest** starts | C 6-14 (space 2-6); D 9-17 (7-9); F 10-14 then G 14-21 (7-10) | B1ft their critical path on the chart; M1 one other activity (no slack, or earliest start, condoned); A1 two other non-critical; A1 all | |

Own check: agrees.
Report (p67): a few could not find floats; the main chart fault was no slack, or slack drawn after the activity although "late" was asked; G's dependence on both F and C should have been shown but was not penalised.

### L-17 (16 marks) · Q p30-31 · S p34-35 · R p67

Givens (table, hours; A, B, C pre-drawn): `A4; B6; C7<A,B; D9<C; E10<C; F3<B; G6<D,E; H5<F,G; I3<G; J2<H,I`
Own times: finish 36; critical BCEGHJ; A 0/6 (2); B 0/6; C 6/13; D 13/23 (1); E 13/23; F 6/29 (20); G 23/29; H 29/34; I 29/34 (2); J 34/36.
Scheme box values agree.
Printed defect (S p34): the scheme network omits the arc from B to F.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | complete the network | | M1 SCA; A3, −1 ee | b-e |
| b (2) | earliest starts | | M1; A1 all | |
| c (2) | latest finishes | | M1; A1 all | |
| d(i) (1) | shortest completion time | 36 hours | B1ft | |
| d(ii) (3) | critical activities and how they are recognised | B C E G H J; earliest start + duration = latest finish | M1 SCA; A1 all; E1 the reason | |
| e(i) (2) | I cannot start until 3 hours after H **starts**: new earliest start of I, with reason | 29 + 3 = 32 | M1 (3 extra hours on a link H to I, or a new 3-hour activity between them); A1 32 | e(ii) |
| e(ii) (2) | revised shortest time | J starts 35; 37 hours | M1 I becomes critical and J's earliest start becomes 35; A1 37 | |

Own check: agrees.
Report (p67): high scoring; the explanation in d(ii) was not always clear; only the weakest failed e.

### L-18 (11 marks) · Q p31-32 · S p36 · R p67

Givens (diagram, days): `A5; B7<A; C6<A; D5<A; E4<B,C; F4<C,D; G1<E,F; H2<G; I3<G; J7<H; K6<H,I; L7<I; M3<J,K,L`
Own times: finish 30; critical ABEGILM; A 0/5; B 5/12; C 5/12 (1); D 5/12 (2); E 12/16; F 11/16 (1); G 16/17; H 17/20 (1); I 17/20; J 19/27 (1); K 20/27 (1); L 20/27; M 27/30.
Scheme agrees, reading M as following J, K and L.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i) (2) | earliest starts | | M1 A1 forward pass | |
| a(ii) (2) | latest finishes | | M1 A1 back pass | |
| b (1) | critical path | ABEGILM | B1 | |
| c (1) | the activity with float above 1 day | D | B1 | |
| d (2) | C overruns 3 days: project overrun | C takes 9, E starts 14; overrun 2 | M1; A1 2 days. **SC: 32 scores ½** | |
| e (3) | C and F both overrun 3 days | F starts 14; finish 35; overrun 5 | M1 A1; A1 5 days. **SC: 35 scores 2/3** | |

Own check: agrees. Read literally (no arc from K to M), K would have float 4 and (c) would have two answers, D and K, instead of one; this supports reading K as preceding M.
Printed defects (question figure, p31): the arrows on the arcs from J and L to M point from M back to J and L; **no arc from K to M is drawn**. The scheme network has the same arrows and no K to M arc, but gives K latest finish 27, which treats K as preceding M.
Report (p67): a significant number failed d and e; some got them right by adding the overruns to their figure.

### L-19 (13 marks) · Q p32-33 · S p37-38 · R p68

Givens (diagram, days): `A6; B3; C5; D4<A,B; E8<B,C; F4<D; G9<D,E; H5<E; I11<F,G,H; J3<I; K5<I; L12<J,K`
Own times: finish 50; critical CEGIKL; A 0/9 (3); B 0/5 (2); C 0/5; D 6/13 (3); E 5/13; F 10/22 (8); G 13/22; H 13/22 (4); I 22/33; J 33/38 (2); K 33/38; L 38/50.
Scheme network agrees except one box.
Printed defect (S p37): the scheme network prints F's latest finish as 13; it is 22 (13 would give float −1, against F as the greatest float, 8, in (c)).

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i), a(ii) (2+2) | earliest starts; latest finishes | finish 50 | M1 A1 forward; M1 A1 back | |
| b (1) | critical path | CEGIKL | B1 | |
| c (1) | activity with greatest float | F (8) | B1 | |
| d (3) | Gantt (cascade) diagram; no start rule stated | earliest starts with floats | M1 a Gantt diagram; B1 floats included; A1 correct apart from floats | |
| e(i) (3) | D and J overrun 5 days each: new minimum time | D finishes 15, G starts 15, J starts 35, L starts 43, finish 55 | E1 D's 5 days puts G back 2; M1 J starts at 35 (OE); A1 L at 43 and finish 55 | |
| e(ii) (1) | new critical path | ADGIJL | B1 | |

Own check: agrees.
Printed defects: the scheme's Gantt chart (p38) is drawn inaccurately against its own network (for example K shown 33-40 and L 40-50 instead of 33-38 and 38-50; G from about 11, not 13). The report entry for this question goes on to talk about a stage/state table and dynamic programming, which belongs to some other question.
Report (p68): a significant number lost marks in d through inaccurate diagrams or drawing a histogram; e discriminated well.

### L-20 (12 marks) · Q p33 · S p39-40 · R p68

Givens (diagram with arcs without arrowheads, read left to right, days; one worker per activity): `A4; B4<A; C6<A; D4<B; E6<C; F4<C; G6<D,E; H2<D,E; I4<F; J2<H,I; K4<G,J`
Own times: finish 26; critical ACEGK; A 0/4; B 4/12 (4); C 4/10; D 8/16 (4); E 10/16; F 10/16 (2); G 16/22; H 16/20 (2); I 14/20 (2); J 18/22 (2); K 22/26.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i), a(ii) (2+2) | earliest starts; latest finishes | | M1 A1 forward; M1 A1 back | |
| b (1) | critical path and minimum time | ACEGK; 26 | B1 both | |
| c (1) | one activity overruns 4 days without delaying the project: which could it be | B, D (float 4) | B1 | |
| d (3) | resource histogram; no start rule stated | earliest starts: 1 (0-4), 2 (4-10), 3 (10-12), 2 (12-16), 3 (16-18), 2 (18-20), 1 (20-26) | M1 A2, −1 EE | |
| e(i) (2) | two workers: new minimum time with reason | 28: one worker takes the critical path; the other's work means J ends at 24, overrun 2 | B1 28; E1 the reason | e(ii) |
| e(ii) (1) | split of activities | ACEGK and BDF(H)IJ | B1; H may go to either worker | |

Valid alternative: H on either worker (as printed). Own search: 28 least.
Printed defects: in the scheme histogram (S p40) the axis label 18 prints as 8 (the heights are right); the question states no start rule for the histogram; the report's last sentence is garbled.
Report (p68): some drew a Gantt chart instead of a histogram in d; in e(ii) marks were lost by not saying clearly who did which task, and quoting the critical path from b did not earn the mark.

### L-21 (12 marks) · Q p34 · S p41-42 · R p68

Givens (diagram with arcs without arrowheads, days): `A3; B2<A; C1<A; D4<B,C; E5<B,C; F3<D; G6<D,E; H2<E; I4<F,G; J7<G,H; K7<I; L4<I,J; M4<J`
Own times: finish 27; critical ABEGIK, ABEGJL, ABEGJM; A 0/3; B 3/5; C 3/5 (1); D 5/10 (1); E 5/10; F 9/16 (4); G 10/16; H 10/16 (4); I 16/20; J 16/23; K 20/27; L 23/27; M 23/27.
Scheme network agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i), a(ii) (2+2) | earliest starts; latest finishes | finish 27 | M1 A1; M1 A1 | |
| b (1) | non-critical activities | C, D, F, H | B1 | |
| c (3) | Gantt (cascade) diagram; no start rule stated | earliest starts with floats | M1; A2, −1 EE | |
| d(i) (2) | two workers, each able to do any activity in the stated time: new minimum time | 31 (4 extra) | M1 the extra falls at K, L, M; A1 31 | d(ii) |
| d(ii) (2) | allocation | scheme: A B D F H I K and C E G J L M | B1; B1 OE | |

Own check: 31 agrees (exhaustive search), and the printed split is feasible: A 0-3, B 3-5, C 3-4, D 5-9, E 5-10, F 9-12, G 10-16, H 12-14, I 16-20, J 16-23, K 20-27, L 23-27, M 27-31.
Printed defect: the scheme chart (p42) draws L and M at 26-30; its network gives 23-27.
Report (p68): a significant number lost marks in c through inaccurate diagrams or drawing a histogram.

### L-22 (9 marks) · Q p35 · S p43 · R p68

Givens (table with activity names, days): `A7; B6; C3<A; D3<B; E2<C,D; F2<E; G5<F; H1<G`
Own times: finish 20; critical ACEFGH; A 0/7; B 0/7 (1); C 7/10; D 6/10 (1); E 10/12; F 12/14; G 14/19; H 19/20.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | construct the network | two chains A-C and B-D joining at E, then E-F-G-H | M1 A2, −1 EE | b, c |
| b (2) | minimum completion time | 20 | M1 A1; the M1 is noted as earned in a | |
| c (4) | cascade, earliest starts | slack: B 6-7, D 9-10 | M1 A3F, −1 EE | |

Own check: agrees. Critical path ACEFGH (not asked).
Report (p68): marks lost in the final part by not showing float times; full marks regularly gained in the answer book where timings were clear. The scheme's M1 for b "earned in (a)" is a dependency condition as printed.

### L-23 (13 marks) · Q p36-37 · S p44-45 · R p68

Givens (diagram, hours): `A8; B5; C3<B; D6<A,C; E1<C; F7<B,C; G4<D,E; H6<E,F; I12<G; J9<G,H`
Own times: finish 30; critical ADGI, BCDGI, BCFHJ; A 0/8; B 0/5; C 5/8; D 8/14; E 8/14 (5); F 8/15; G 14/18; H 15/21; I 18/30; J 21/30.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (2) | precedence table from diagram | A -, B -, C B, D A,C, E C, F (B,) C, G D,E, H E,F, I G, J G,H | B2,1 with −1 EE; the B in F's row is bracketed (optional) | |
| b (4) | ES and LF | finish 30 | M1 A1 forward; M1 A1 back | c, d |
| c (1) | critical activities | all except E | B1 | |
| d (4) | Gantt diagram with **latest** starts | only E has float: drawn 8-13 dashed, bar 13-14 | M1 A3F, −1 EE | |
| e (2) | two workers, each able to do any activity on their own in the stated time: minimum overrun | 1 hour | M1 the problem with D, E, F; A1 overrun 1 | |

Own check: agrees (31 least; also forced by 61 hours of work for two people).
Printed defect (J): the diagram draws both B to F and B to C to F, so B is not an immediate predecessor of F in the strict sense; the scheme brackets it. Scheme network arcs have no arrowheads.
Report (p68): most scored at least 10 of 13; mistakes were in d (first time latest starts had been asked), often at E; some did not show start and finish times accurately; those using graph paper did not lose accuracy marks.

### L-24 (13 marks) · Q p37-38 · S p46-47 · R p68

Givens (table with durations and workers; graph paper): `A3; B4<A; C2<A; D3<B; E11<D; F4<D; G5<C,D; H2<F,G; I2<E,H`; workers A4 B2 C1 D2 E4 F2 G2 H1 I4.
Own times: finish 23; critical ABDEI; A 0/3; B 3/7; C 3/14 (9); D 7/10; E 10/21; F 10/19 (5); G 10/19 (4); H 15/21 (4); I 21/23.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (3) | construct the network | | M1 SCA; A2, −1 EE | b-e |
| b (2) | earliest starts | | M1 forward pass; A1 all | |
| c (2) | latest finishes | | M1 back pass; A1 all | |
| d (2) | float of each non-critical activity | C 9, F 5, G 4, H 4 | B1F all four letters; B1 four correct floats | |
| e (4) | histogram, earliest starts | heights: 4 (0-3), 3 (3-5), 2 (5-10), 8 (10-14), 6 (14-15), 5 (15-17), 4 (17-23) | M1; M1 SCA; A3F, −1 EE | |

Own check: agrees. Critical path ABDEI, finish 23.
Printed defect: the codes printed for e (M1, M1, A3F) add to 5 for a 4-mark part.
Report (p68): most drew activity-on-node diagrams successfully; e was the weak part, with a significant number drawing a Gantt chart.

### L-25 (13 marks) · Q p38-40 · S p47-48 · R p68

Givens (diagram printed sideways, arcs without arrowheads, weeks): `A3; B4; C2<A,B; D4<A; E4<B; F5<C,D,E; G6<D; H8<E; I5<F,G,H; J8<G; K6<H; L5<I,J,K`
Own times: finish 27; critical BEHKL; A 0/4 (1); B 0/4; C 4/12 (6); D 3/8 (1); E 4/8; F 8/17 (4); G 7/14 (1); H 8/16; I 16/22 (1); J 13/22 (1); K 16/22; L 22/27.
Scheme network agrees.
Speed-up data (p39): maximum reduction (weeks) and cost per week: A 1, £12 000; B 2, £20 000; C 1, £10 000; F 1, £14 000; J 3, £15 000; K 4, £24 000. Aim: finish as soon as possible.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i), a(ii) (2+2) | earliest starts; latest finishes | finish 27 | M1 A1 start times; M1 A1 finish times | |
| b (1) | critical path and shortest time | BEHKL; 27 | B1 | c |
| c(i) (2) | revised minimum time (a blank copy of the network is offered) | 24 (limited by BEHIL: B at most 2) | M1 24; A1 path BEHIL | c(ii) |
| c(ii) (5) | for each of the six activities: speed up or not, by how much, with reason | **own:** B by 2, K by 1, J by 1, A by 1; C, F not | scheme: B1 leave A, C, F (not critical); B1 B by 2 (critical); B1 J by 1 (becomes critical); B1 B1 K by 1 and the reason (printed "non crit") | c(iii) |
| c(iii) (1) | total extra cost | **own: £91 000** | scheme: B1 £79 000 | |

**Disagreement (scheme wrong).** After B −2 the path A-D-G-J-L is 3+4+6+8+5 = 26 weeks, so it needs 2 weeks off to reach 24: J 1 with A 1 (£27 000) or J 2 (£30 000, total £94 000). J by 1 alone leaves 25 weeks. Cheapest total: B £40 000 + K £24 000 + J £15 000 + A £12 000 = £91 000. K is on the critical path BEHKL, so the scheme's "non crit" for K is also wrong. Checked by trying every combination of reductions.
Report (p68): most scored full marks on a and b; c discriminated; candidates found the new minimum but did not apply it well to critical and non-critical activities.

### L-26 (11 marks) · Q p41 · S p48-49 · R p69

Givens (diagram with arcs without arrowheads, days): `A5; B3<A; C6<A; D4<A; E8<B,C; F7<C,D; G9<E,F; H10<E,F; I15<G; J8<G,H; K13<H; L7<I,J,K`
Own times: finish 50; critical ACEGIL; A 0/5; B 5/11 (3); C 5/11; D 5/12 (3); E 11/19; F 11/19 (1); G 19/28; H 19/30 (1); I 28/43; J 29/43 (6); K 29/43 (1); L 43/50.
Scheme network values agree.
Printed defect (S p48): the scheme network draws only the crossing lines E-H and F-G; the arcs E-G and F-H, both in the question figure (Q p41), are missing.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i), a(ii) (2+2) | earliest starts; latest finishes | finish 50 | M1 A1 starts; M1 A1 finishes | |
| b (1) | critical path | ACEGIL | B1 | |
| c (3) | Gantt diagram; no start rule stated | earliest starts with floats | M1; A2F, −1 e.e. | |
| d (3) | at most two activities at once: new minimum time | B, C, D overlap costs 1; I, J, K costs 6: 50 + 1 + 6 = 57 | M1 the problem is with B, C, D and I, J, K; A1 the minimum extra comes from B and J; B1 57 | |

Own check: 57 agrees (exhaustive search). Scheme side note: B + D − C = 1, J + K − I = 6.
Printed defect: the scheme chart (p49) is drawn only roughly (for example I shown from 30, not 28, and G 20-30 instead of 19-28).
Report (p69): d was the hardest question on the paper; some errors on the backward pass; graph paper encouraged.

### L-27 (20 marks) · Q p42-43 · S p50-51 · R p69

Givens (table with activity, tradesman, predecessors, days): `A2; B1<A; C1.5<A; D1<B,C; E1<D; F1<E; G0.5<E; H1<E; I1<E; J2<G,H,I; K1<F,J; L0.5<I,J; M0.5<K,L` (A's predecessor cell is left blank.) Trades: A builder; B, G electrician; C, I plumber; D, E plasterer; F, K decorator; H, J joiner; L tiler; M cleaner.
Own times: finish 10; critical ACDEHJKM, ACDEIJKM; A 0/2; B 2/3.5 (0.5); C 2/3.5; D 3.5/4.5; E 4.5/5.5; F 5.5/8.5 (2); G 5.5/6.5 (0.5); H 5.5/6.5; I 5.5/6.5; J 6.5/8.5; K 8.5/9.5; L 8.5/9.5 (0.5); M 9.5/10.
Scheme agrees apart from one box.
Printed defect (S p50): the scheme network appears to print K's latest finish as 8½, the same as its earliest start; it should be 9½ (the latest start of M). The glyphs are poor.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | construct the network | | M1 SCA; A3, −1 each independent error | b-f |
| b (3) | earliest starts | | M1; A2, −1 EE | |
| c (3) | latest finishes | finish 10 | M1; A2, −1 EE | |
| d (2) | critical activities and shortest time | A C D E H I J K M; 10 days | B1; B1 | f |
| e (3) | cascade, earliest starts | | M1 SCA; A2f, −1 EE | |
| f (5) | one extra worker: electrician (cuts electrical work 50%), plumber (plumbing 25%) or joiner (joinery 20%); which, and new minimum | electrician: 10 (B, G not critical); plumber: 9⅝; joiner: 9⅗ → joiner | M1 electrician saves ¾ day on B, G; A1 plumber ⅜ day on C (I); M1 joiner ⅖ day on (H), J; A1 use the joiner, electrical work is not critical; cao 9⅗ | |

Own check: agrees. Two critical paths: ACDEHJKM and ACDEIJKM.
Printed defects: the scheme network shows no line for several links (B-D, D-E, E-F, J-K, J-L) and its fractions are hard to read; the scheme chart (p51) is inaccurate and shows no floats (for example J about 6¾-8 instead of 6½-8½).
Report (p69): nearly all marks on the first five parts; f challenging, with a number of correct solutions linking the new data to the critical path.

### L-28 (20 marks) · Q p43-44 · S p52-53 · R p69

Givens (table with durations and workers): `A2; B6<A; C12<A; D12<B; E16<B; F4<B; G10<C,F; H4<E; I2<D,G,H`; workers A8 B4 C4 D8 E4 F6 G6 H4 I8.
Own times: finish 30; critical ABEHI; A 0/2; B 2/8; C 2/18 (4); D 8/28 (8); E 8/24; F 8/18 (6); G 14/28 (4); H 24/28; I 28/30.
Scheme agrees apart from one box.
Printed defect (S p52): the scheme network prints activity I as 14 and 28 (the figures in G's box); it should be earliest start 28, latest finish 30.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a(i) (4) | construct the network | | M1 A3, −1 each independent error | rest |
| a(ii) (3) | earliest starts | | M1; A2, −1 EE | |
| a(iii) (3) | latest finishes | | M1; A2, −1 EE | |
| a(iv) (2) | critical path and shortest time | ABEHI; 30 | B1 (answers on the diagram allowed); B1 | |
| b (4) | histogram, earliest starts | heights: 8 (0-8), 22 (8-12), 16 (12-14), 18 (14-20), 10 (20-24), 4 (24-28), 8 (28-30) | M1 SCA; A3, −1 EE | c |
| c (4) | only 18 workers: why rescheduling is needed, two ways | days 8-12 need 22; move D (float 8) 4 days later; or F 6 days later and G 4 days later | B1 must reduce by 4 workers over that stretch; B1 C and E cannot move (not enough float); B1 D back 4 days; B1 F (6 days) and G (4 days) back | |

Valid alternatives: any feasible pair of reschedules (the question asks for two). Both printed ways checked: D at 12; F at 14 with G at 18.
Printed defects (p53): "12 → 8" reads as days 8 to 12; "D back 4 days to 8" is garbled (D moves from day 8 to day 12); the line "F and G back 4 days" needs the small print (F 6 days, G 4 days). Moving F by only 4 still needs 22 workers on days 12-14.
Report (p69): standard question; network used as a working diagram; c a good discriminator with only the best justifying fully.

### L-29 (20 marks) · Q p44-45 · S p54-55 · R p69

Givens (table with activity names, days; one worker per activity from f): `A1; B4<A; C7<A; D3<B; E9<B; F7<B; G6<C,D; H3<E; I2<F,G,H`
Own times: finish 19; critical ABEHI; A 0/1; B 1/5; C 1/11 (3); D 5/11 (3); E 5/14; F 5/17 (5); G 8/17 (3); H 14/17; I 17/19.
Scheme network agrees apart from one box.
Printed defect (S p54): the scheme network prints C's earliest start as 5; it is 1 (C follows only A, which takes 1).

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | construct the network | | M1 A3, −1 each independent error | b-g |
| b (3) | earliest starts | | M1 A2 | |
| c (3) | latest finishes | finish 19 | M1 A2 | |
| d (2) | critical path and shortest time | ABEHI; 19 | B1; B1 (allowed marked on the diagram) | |
| e (4) | cascade, earliest starts | A 0-1, B 1-5, C 1-8, D 5-8, E 5-14, F 5-12, G 8-14, H 14-17, I 17-19 | M1 A3F, −1 EE | |
| f (2) | histogram of workers per day | 1 (0-1), 2 (1-5), 4 (5-8), 3 (8-12), 2 (12-14), 1 (14-19) | M1 A1 | g |
| g (2) | only 3 workers: allocate to finish in the shortest time | scheme: ABEHI; CG; DF | M1; A1 | |

Own check: network and histogram agree; 3 workers can still finish in 19.
Note on g: the printed split works if C runs 1-8, D 5-8, F 8-15 and G 8-14.
**Printed defects:** the scheme's cascade (p55) is wrong: it starts A as lasting 2, shows B 2-6, D 6-8, H 14-16, I 16-18 and a total of 18, against the network's total of 19. The question has a stray mark after b and says "workers requires" in f.
Report (p69): nearly all marks in the first four parts; g too challenging.

### L-30 (19 marks) · Q p45-46 · S p56-57 · R p69

Givens (table, weeks): `A3; B4; C2<A; D3<B; E5<C,D; F6<C; G7<D; H4<E,F,G; I6<G; J8<F; K3<H,I,J`
Own times: finish 23; critical BDGIK; A 0/4 (1); B 0/4; C 3/6 (1); D 4/7; E 7/16 (4); F 5/12 (1); G 7/14; H 14/20 (2); I 14/20; J 11/20 (1); K 20/23.
Scheme agrees.
Speed-up data (p46): cost per week and minimum duration: E £5000, 1; I £4000, 4; J £3000, 5.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | construct the network | | M1 A3, −1 each independent error | rest |
| b (3) | earliest starts | | M1 A2 | |
| c (3) | latest finishes | finish 23 | printed as M1 A1 | |
| d (2) | critical path and shortest time | BDGIK; 23 weeks | B1 path; 23 printed with "B1B2" | e |
| e(i) (4) | which activities to speed up, by how much, with reasons | I by 2; J by 1; E not | E1 leave E (float 4); E1 hurry I by 2 (critical); E1 hurry J by 1 more (critical); E1 no more because of H | |
| e(ii) (1) | revised minimum time | 21 weeks | B1 | |
| e(iii) (2) | additional cost | 2 × 4000 + 3000 = £11 000 | M1; A1 | |

Own check: agrees (21 weeks, £11 000 is the cheapest, every combination tried).
Printed defects: c is worth 3 but only M1 A1 is printed; d is worth 2 and the codes read B1 then "B1B2"; the scheme labels the cost as (ii) although it is (iii).
Report (p69): e challenging; candidates needed to ask whether a speed-up shortens the project and what it does to other activities.

### L-31 (19 marks) · Q p46-47 · S p58-60 · R p69

Givens (table with task names, days; graph paper): `A3; B13<A; C12<A; D21; E6<D; F10<B,C,E; G7<F; H4<E; I3<G,H`
Own times: finish 47; critical DEFGI; A 0/14 (11); B 3/27 (11); C 3/27 (12); D 0/21; E 21/27; F 27/37; G 37/44; H 27/44 (13); I 44/47.
Scheme agrees where legible.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | construct the network | | M1 attempt with all 9 activities, starting at A and D, finishing at I; A3, −1 EE | b-e |
| b (6) | all of earliest and latest starts and finishes; indicate and state the critical path | DEFGI; 47 | M1 upper figures are earliest times, shown by labels; A1 all (forward scan); M1 lower figures latest, by labels; A1 all; A1F A1F path stated and shown, ft the candidate's labels if upper and lower figures match | c, d |
| c (2) | float of every activity | A 11, B 11, C 12, D 0, E 0, F 0, G 0, H 13, I 0 | B2, −1 EE | |
| d (5) | cascade diagram; minimum number of helpers (one per activity) | 3 helpers | M1 all activities and a suitable time scale; A3, −1 EE; B1 3 (can be earned on its own) | e |
| e (2) | one helper lost before the start: least delay and how | 1 day: A and B early, then C straight after B | B1 1 day; E1 the method (OE with B and C in sequence instead of together) | |

Valid alternative: any schedule that keeps to two helpers, does B and C one after the other and still finishes in 48 days, for example B then C straight after A with F from day 28. Own search: 2 helpers need 48; 1 helper 79.
No start rule is stated for the cascade in (d). Printed defects: no cascade diagram is printed; the scheme network's small figures are broken glyphs and it draws no line from H to I.
Report (p69): routine question, nearly all marks scored.

### L-32 (17 marks) · Q p47-48 · S p60-61 · R p69

Givens (table with task names, days): `A2; B2<A; C3<A; D2<B; E3<C; F2<C; G3<D,E; H1<D,E; I2<F; J1<H,I; K2<G,J`
Own times: finish 13; critical ACEGK; A 0/2; B 2/6 (2); C 2/5; D 4/8 (2); E 5/8; F 5/8 (1); G 8/11; H 8/10 (1); I 7/10 (1); J 9/11 (1); K 11/13.
Scheme agrees.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (4) | construct the network | | M1 A3, −1 each independent error | rest |
| b (3) | earliest start times (the question says "each event") | | M1 A2 (A2, −1 EE) | |
| c (3) | latest finish times ("each event") | finish 13 | printed "A1A2" (A2, −1 EE) | |
| d (2) | critical path and shortest time | ACEGK; 13 days | B1; B1 (allowed marked on the diagram) | e, f |
| e (2) | one activity overruns 2 days with no effect: which | B, D | B1 B1 | |
| f(i) (2) | two workers, each solely responsible for their activities: minimum time with reason | 14 days; K held up 1 day | B1; B1 | f(ii) |
| f(ii) (1) | split | **own:** ACEGK and BDFIHJ | scheme: ACEGK and BDFIJH, B1 | |

Own check: 14 agrees (exhaustive search). The second worker's list is an allocation, not necessarily in time order: H must still be done before J.
Printed defects: the table's activity letters are not level with their rows (11 letters, 11 rows); c's codes have no method mark.
Report (p69): too many candidates computed each time by a full algorithm instead of working on their network.

### L-33 (16 marks) · Q p48-49 · S p62-63 · R p69

Givens (table, days; then people): `A3; B1; C1<B; D4<A; E5<A,C; F2<B; G2<F; H2<D,E`; people A3 B2 C2 D2 E3 F1 G1 H4.
Own times: finish 10; critical AEH; A 0/3; B 0/2 (1); C 1/3 (1); D 3/8 (1); E 3/8; F 1/8 (5); G 3/10 (5); H 8/10.

| Part (marks) | Ask | Steps and answer | What the scheme awards | Carries forward |
|---|---|---|---|---|
| a (5) | draw an activity network | | marked with b (codes total 11). The printed column is offset (S p62): the first M1 has no note and "Sca" sits above the A1; pairing uncertain, likely (J) M1 Sca, A1 single start and finish, A3 −1 each error | b-d |
| b (6) | forward and backward pass, minimum time, critical activities | 10 days; A, E, H | M1 A1 forward pass; M1 A1 backward pass; B1, A1 for the time and critical activities (which code goes with which is not labelled) | c, d |
| c (3) | complete a cascade chart (A and B given, rows in a fixed order G F C B D H E A), earliest starts | C 1-2, D 3-7, E 3-8, F 1-3, G 3-5, H 8-10 | M1 A2, −1 each error | d |
| d (2) | at most 5 people, finishing on time: new start times of D, F, G | D 4, F 2, G 8 | B2 (−1) | |

Printed defect (S p62): the scheme's activity-on-node network draws no line from G to the finish node, although a single start and finish is credited.
Accepted alternatives: the scheme prints both an activity-on-node network (early and late **starts**) and an activity-on-arc network (event times, one dummy from the end of A to the start of E).
Own check: agrees; an exhaustive search finds only one schedule within 5 people and 10 days, with exactly these starts.
Report (p69): many scored at least 14 of 16; slips in the backward pass, particularly for B; a few drew every activity from time zero in c; far fewer got d.

## Special conditions, collected

Every SC, no-working, follow-through, withholding and dependency-type condition printed, by part. "−1 EE" and similar deduction rules are in the entry tables.

| Part | Condition as applied |
|---|---|
| L-1 (a) | second M1 is "ft" |
| L-1 (e) | M1 uses "their" critical activities; floats shown are condoned |
| L-2 (a) | backward M1 is ft |
| L-2 (c) | B1ft on their latest − earliest − 4 |
| L-2 (d) | 51 alone scores 3/3 |
| L-3 (d) | M1 uses their critical path; withhold first A1 earned if activities unclear; withhold another A1 for holes |
| L-3 (e) | answers assume activities are continuous |
| L-4 (a) | one slip condoned (follow through), each pass |
| L-4 (c) | ft their critical path |
| L-4 (d) | x < 11 condoned for SC2; NMS x ≤ 10 gets M1 A1; A1 is cao |
| L-5 (a) | up to one slip ft, each pass |
| L-5 (b)(ii) | M1 uses their 13 and their 2 |
| L-5 (c) | withhold final mark earned if activities unclear |
| L-5 (d) | ft 1 slip on both B1; 3 days CAO |
| L-6 (a) | one slip + ft, each pass |
| L-6 (c) | M1 ft their activity; A1cso, values at G correct |
| L-6 (d) | M1 one of their critical paths; slack may be omitted for second M1; final A1cso |
| L-7 (a)(ii) | up to one error + follow through |
| L-7 (b) | B1ft |
| L-7 (c) | time must be stated explicitly |
| L-7 (d) | holes penalise first A1 earned; withhold first A1 earned if activities unclear |
| L-8 (a) | one slip follow through |
| L-8 (d)(i) | "delayed by 3 days" accepted if the network had 14 (K) and 19 (L) |
| L-9 (a) | one slip condoned with FT |
| L-9 (c)(i) | withhold first B1 if activities not clearly indicated |
| L-10 (a) | SCA; missing arrows condoned if sequence clear |
| L-10 (b) | up to 1 slip ft |
| L-10 (c) | time must be stated, not only in the box |
| L-10 (d) | M1 uses their F start; new completion time 24 condoned for the delay |
| L-11 (b) | no more than 1 error FT |
| L-11 (d) | B1ft their critical activities; last B1 CSO |
| L-12 (a) | up to 2 errors ft (latest finishes ft from K) |
| L-12 (b) | withheld if an extra path is given; time must be stated |
| L-12 (c) | withhold if slack not shown |
| L-13 (a) | SCA |
| L-14 (b) | up to 1 slip with FT; FT their 16; final A1 CSO |
| L-14 (d) | B1ft twice |
| L-15 (a) | SCA |
| L-15 (e) | ft their times |
| L-16 (a) | SCA |
| L-16 (f) | B1ft their critical path; no slack or earliest start condoned for the M1 |
| L-17 (a), (d)(ii) | SCA |
| L-17 (d)(i) | B1ft |
| L-18 (d) | SC: 32 scores ½ |
| L-18 (e) | SC: 35 scores 2/3 |
| L-19 (e)(i) | OE |
| L-20 (e)(ii) | H on either worker |
| L-21 (d)(ii) | OE |
| L-22 (b) | M1 earned in (a) |
| L-22 (c), L-23 (d), L-24 (e), L-29 (e) | A3F |
| L-24 (a), (e) | SCA on an M1 |
| L-24 (d) | B1F for the four letters |
| L-26 (c) | A2F |
| L-27 (a), (e) | SCA |
| L-27 (e) | A2f |
| L-27 (f) | cao on the final time |
| L-28 (a)(iv) | answers on the diagram allowed |
| L-28 (b) | SCA |
| L-29 (d), L-32 (d) | allowed marked on the diagram |
| L-33 (a) | "Sca" printed, on M1 or A1 (pairing uncertain, see entry) |
| L-31 (b) | A1F A1F ft the candidate's labels provided upper and lower figures match |
| L-31 (d) | helper count can be earned independently |
| L-31 (e) | OE with B and C sequential |

Parts with no entry here print no such condition.

## Coverage

- Read: L1.pdf pp1-49 and L1m.pdf pp1-69, all as page images, with higher-resolution zooms where lines, small figures or charts were in doubt. Nothing unread.
- Not checked: bar-by-bar geometry of every printed scheme chart and network beyond what is said above; small dense glyphs in L-27 and L-31 scheme networks were read against own computed values, not independently.
- Histogram heights given as "own" were computed by script; where the scheme prints a chart they were compared by eye.
