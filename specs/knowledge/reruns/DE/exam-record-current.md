# DE Critical path analysis: current exam record and specification

Status: two agent audit rounds and an agent check of the chains, no blocker found in any; findings applied, the last fixes not yet checked. No person has approved it.

Sources: `AS.pdf` (AS Further Mathematics 7366, 2 pages), `spec.pdf` (A level 7367, 1 page), `C.pdf` (questions, 24 pages), `Cm.pdf` (mark schemes and examiner reports, 21 pages). Page numbers are PDF page numbers unless marked printed: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report. All 48 pages of these four files were viewed as page images; `Cm.pdf` p1 is blank.

Every entry was solved from the question pages before `Cm.pdf` was opened. Networks were recomputed by script (forward and backward pass, floats, every critical path), and the two levelling problems by exhaustive search (no splitting of activities). Judgements are marked (J). Questions are described in our own words. People and organisations named in questions are not named.

**Series, year and level:** none is printed on any page of `C.pdf` or `Cm.pdf`. The AS page header shows version 1.2, 11 January 2018, exams June 2018 onwards (AS p2). No entry can be dated or assigned to AS or A level from the pack. Some scheme tables print assessment objectives as `1.1b` (S p2-13) and others as `AO1.1b` (S p14-18) (J: possibly different papers; not a date).

**Scheme conventions:** `Cm.pdf` prints no general marking guidance and no key to its codes (M1, A1, B1, B1F, A1F, E1, E1F, R1, PI, CAO, FT, OE). No page says what a correct answer with no working earns unless an entry says so. "Scheme silent" means the page says nothing on the point.

**Numbering:** the scheme and report numbers 6 and 7 are swapped against the question paper. Scheme "6" and report "6" belong to question 7 (C-7); scheme "7" and report "7" belong to question 6 (C-6) (S p9-10, R p20; Q p9-11).

## Scope of DE1-DE6

Heading "3.5.5 DE: Critical path analysis". DE1-DE4 are on the AS pages (AS p1, printed 22: DE1; AS p2, printed 23: DE2-DE4). DE1-DE6 are on the A level page (spec p1, printed 30). DE5 and DE6 are therefore A level only.

| Clause | In our words | AS page | A level page |
|---|---|---|---|
| DE1 | Draw, use and read a precedence network with the activities on the nodes | AS p1 | spec p1 |
| DE2 | Find the earliest and latest times at which activities can start and finish | AS p2 | spec p1 |
| DE3 | Pick out the critical activities and critical paths, and the float of the other activities | AS p2 | spec p1 |
| DE4 | Improve the model and work out what follows from changes to a project | AS p2 | spec p1 |
| DE5 | Draw and read Gantt (cascade) charts and resource histograms | not listed | spec p1 |
| DE6 | Level resources by heuristic methods and solve problems with limited resources | not listed | spec p1 |

No algorithm or box layout is prescribed beyond activity-on-node (AS p1; spec p1). No levelling heuristic is named.

## Index of entries

Topic and clauses are judgements (J). A level only (J): any part needing DE5 or DE6.

| ID | Marks | Q p | S p | R p | Topic (J) | Clauses (J) |
|---|---:|---|---|---|---|---|
| C-1 | 5 | 1 | 2 | 19 | CPA: times; delay | DE2, DE3, DE4 |
| C-2 | 6 | 2-3 | 3-4 | 19 | CPA: times, float, Gantt | DE2, DE3, DE5 |
| C-3 | 6 | 4-5 | 5-6 | 19 | CPA: construct; claim | DE1, DE2, DE4 |
| C-4 | 7 | 6-7 | 6-7 | 19 | CPA: histogram, levelling | DE3, DE5, DE6 |
| C-5 | 7 | 8 | 8 | 19-20 | CPA: times; claim | DE2, DE3, DE4 |
| C-6 | 3 (scheme 4) | 9 | 10 | 20 | CPA: critical path; change | DE2, DE3, DE4 |
| C-7 | 8 | 10-11 | 9-10 | 20 | CPA: times, Gantt, removal | DE2, DE3, DE5, DE4 |
| C-8 | 1 | 12-13 | 11 | 20 | CPA: levelled histogram choice | DE5, DE6 |
| C-9 | 6 | 14 | 11-12 | 21 | CPA: times; shorten | DE2, DE3, DE4 |
| C-10 | 2 | 15 | 12 | none | CPA: missing box values | DE2 |
| C-11 | 1 | 15 | 12 | none | CPA: true statement | DE3, DE4 |
| C-12 | 6 | 16-17 | 13 | none | CPA: construct; delay | DE1, DE2, DE4 |
| C-13 | 1 | 17 | 14 | 21 | CPA: duration on a critical path | DE2, DE3 |
| C-14 | 10 | 18-20 | 14-15 | 21 | CPA: construct, histogram, two workers | DE1, DE2, DE3, DE5, DE6 |
| C-15 | 9 | 21-22 | 16 | 21 | CPA: meal; clock times; extension | DE1, DE2, DE3, DE4 |
| C-16 | 7 | 23 | 17 | none | CPA: times; shorten; limitation | DE2, DE3, DE4 |
| C-17 | 3 | 24 | 18 | none | **Minimum spanning tree (topic DB, not DE)** | DB2 |

17 entries. 88 marks as printed on the question paper (89 with the scheme's total for C-6); 85 DE, 3 DB.

**Box layout in the figures.** Each node is a box with the activity letter on top and three cells below: earliest start (ES), duration, latest finish (LF) (Q p1, 2, 8, 9, 10, 14, 23). C-4 adds a middle row for the number of workers (Q p6). No figure has cells for latest start or earliest finish. Below, `A(0,3)` means ES 0, LF 3.

---

## C-1 (5 marks). Fill in times; possible delay to one activity

Q p1; S p2; R p19.

**Givens.** Drawn network, days. Durations and immediate predecessors: A 3; B 2; C 4 (A); D 3 (A, B); E 5 (A, C, D); F 10 (D); G 2 (C, E); H 4 (D, E, F); I 3 (F); J 2 (G, H, I). ES 0 printed for A and B.

The drawn arcs include three that others imply (A to E, C to G, D to H).

**(a) 3 marks. Ask:** every ES and LF.
- Steps: forward pass (largest predecessor finish), then backward pass from 22 (smallest successor LF minus duration).
- A(0,3) B(0,3) C(3,11) D(3,6) E(7,16) F(6,16) G(12,20) H(16,20) I(16,20) J(20,22). Minimum time 22; critical path ADFHJ.
- Scheme (S p2): M1 correct ES for C, D, E and F; A1 all ES; B1 all LF.
- Carries forward: float of E to (b).

**(b) 2 marks. Ask:** E may take up to 7 days longer; does the minimum completion time go up?
- Float of E = 16 - 7 - 5 = 4. Up to 4 extra days changes nothing; 5, 6, 7 extra give 23, 24, 25. So it depends on the size of the increase.
- Scheme (S p2): M1 float 4, which may be implied by mentioning "5 or more", "4 or fewer", or a possible rise of up to 3 days; R1 the conclusion for one side (5 or more increases it, or 4 or fewer does not).
- **Report (R p19):** (a) nearly 90% got at least 2, about two-thirds all 3; most common error a wrong LF. (b) most found the float of 4; most struggled to explain the effect in terms of it.

**Working expected:** completed boxes; for (b) a written sentence quoting the float.

## C-2 (6 marks). Times, one float, Gantt chart

Q p2-3; S p3-4; R p19.

**Givens.** Drawn network, days: A 6; B 8; C 14 (A); D 16 (A, B); E 12 (B); F 8 (C); G 8 (C, D); H 6 (D, E); I 8 (E); J 3 (F, G, H, I). Blank Gantt grid 0-40 days, activities start as early as possible.

**(a)(i) 2 marks.** A(0,8) B(0,8) C(6,24) D(8,24) E(8,24) F(20,32) G(24,32) H(24,32) I(20,32) J(32,35). Minimum 35; critical path BDGJ.
- Scheme (S p3): B1 all ES; B1 all LF.

**(a)(ii) 1 mark.** Float of F = 32 - 20 - 8 = 4 days.
- Scheme: B1; units may be missing. Carries forward to (b).

**(b) 3 marks. Ask:** cascade diagram.
- Steps: a labelled bar from ES to ES + duration for each activity, with float shown (dashed) up to LF. Floats: A 2, C 4, E 4, F 4, H 2, I 4; B, D, G, J none.
- Scheme (S p4): M1 all 10 activities shown and labelled; A1 the 4 critical ones right, on separate rows or all on one row; A1 fully correct with all floats.
- **Layout:** any row order; the scheme figure gives one row per activity, solid bar with end ticks and dashed float (S p4). Critical activities may share a row (S p4).

**Report (R p19):** (a)(i) nearly 90% both marks; where both were lost it was often through misapplying the forward and reverse passes. (a)(ii) vast majority; no unit needed "in this series". (b) just over half all 3, nearly 90% at least 2; most common cause of losing marks was drawing a histogram-like diagram with no floats.

## C-3 (6 marks). Build the network from a table; 20-day claim

Q p4-5; S p5-6; R p19.

**Givens.** Table, days: A 1; B 1; C 10 (A); D 2 (A); E 5 (B, D); F 6 (E); G 1 (E); H 1 (F); I 2 (F); J 4 (C, G, H, I). Boxes for A and B are pre-drawn (Q p5). A team of builders; team size not given.

**(a) 4 marks. Ask:** draw the network and fill ES and LF.
- A(0,1) B(0,3) C(1,16) D(1,3) E(3,8) F(8,14) G(8,16) H(14,16) I(14,16) J(16,20). Minimum 20; critical path ADEFIJ.
- Scheme (S p5): M1 at least 9 activities and at least 4 correct connections; A1 all activities and connections right (arrows may be missing); A1 all ES on the correct network; A1 all LF.
- **Layout:** left to right, one box per activity; the scheme routes C and G straight to J. Any drawing with the same precedences is equivalent (J).

**(b) 2 marks. Ask:** comment on a claim that the project can be finished in 20 days.
- The minimum time is 20, so it is possible only if there are enough builders to start activities at their earliest times and nothing critical is delayed.
- Scheme (S p6): E1F states their minimum time, compares with 20 and comments; E1 gives a reason the claim may fail (simultaneous working not possible, not enough builders, delay to a critical activity A, D, E, F, I or J), or the matching condition needed for it to hold.
- Carries forward: minimum time from (a) (follow through).

**Report (R p19):** (a) over three-quarters got all 4; errors were mostly numerical ES/LF slips, not connections. (b) vast majority at least 1, very few both; many gave an invalid reason or none.

## C-4 (7 marks). Critical path, histogram, levelling to four workers

Q p6-7; S p6-7; R p19. A level only for (b), (c) (J).

**Givens.** Completed network, days, with workers per activity (duration; workers; predecessors): A 8; 3. B 10; 2. C 8; 1. D 14; 3; A, B. E 10; 2; B, C. F 16; 3; D. G 16; 1; D, E. H 18; 2; E. I 12; 1; F, G. J 14; 3; G, H. K 6; 4; I, J. Printed times: A(0,10) B(0,10) C(0,12) D(10,24) E(10,22) F(24,42) G(24,40) H(20,40) I(40,54) J(40,54) K(54,60), all checked by script. Blank histogram grids 0-100 days, height 8 (Figure 2) and 4 (Figure 3).

**(a) 1 mark.** BDGJK. Scheme (S p6): B1 that path and no other.

**(b) 3 marks. Ask:** histogram, every activity at its earliest start.
- Worker totals by day: 0-8: 6; 8-10: 2; 10-24: 5; 24-38: 6; 38-52: 4; 52-54: 3; 54-60: 4. Total work 292 worker-days.
- Scheme (S p7): M1 at least 10 labelled activities; A1 A to E right; A1 fully correct.
- **Layout:** labelled blocks, height = workers, width = duration, no gaps under a block; the vertical order of blocks is free (J). H is drawn stepped in the scheme (a different level for 20-24 and 24-38).

**(c) 3 marks. Ask:** minimum completion time with only four workers, using Figure 3.
- A (3) and B (2) cannot run together, which pushes everything back. Scheme order: B with C from 0; A 10-18; D 18-32; E 32-42; H 42-60 with G 42-58; F 60-76; J 76-90 with I 76-88; K 90-96. **96 days**, confirmed as the optimum by exhaustive search.
- Scheme (S p7): M1 histogram shows A, B and C not all at once; A1 fully correct labelled levelled histogram; A1 96 (units may be missing).
- **Valid alternatives:** other 96-day arrangements exist, e.g. A with C from 0, then B 8-18, D 18-32 and the rest unchanged (checked by script). The scheme shows one and is silent on others.
- **Bare answer:** scheme silent; by the wording, 96 earns the last A1 and the first two depend on the histogram (J).

**Report (R p19):** (a) virtually all. (b) just over one-third all 3, over two-thirds at least 2; losses from overhangs, float ideas, or wrong start/finish times. (c) just under one-third fully correct with 96; some did not see that A, B, C cannot run together with 4 workers.

## C-5 (7 marks). Times, critical activities, claim about adding durations

Q p8; S p8; R p19-20.

**Givens.** Drawn network, days: A 12; B 6; C 8 (A); D 4 (A, B); E 8 (B); F 10 (C, D); G 12 (D, E); H 6 (F); I 4 (F, G); J 8 (G). No single end node: H, I, J all finish the project. No ES printed.

**(a)(i) 3 marks.** A(0,12) B(0,8) C(12,20) D(12,16) E(6,16) F(20,30) G(16,28) H(30,36) I(30,36) J(28,36).
- Scheme (S p8): M1 ES of H or J; A1 all ES; B1 all LF. An added zero-length END activity is condoned.

**(a)(ii) 1 mark.** 36 days. Scheme: B1F follow through; units may be missing.

**(b) 1 mark.** Critical activities A, C, D, F, G, H, J (two critical paths, ACFH and ADGJ). Scheme: B1 all and no others.

**(c)(i) 1 mark. Ask:** show that "add all critical durations to get the minimum time" fails here.
- 12+8+4+10+12+6+8 = 60, not 36. Scheme (S p8): E1 the sum 60 compared with 36.

**(c)(ii) 1 mark. Ask:** a situation in which the claim holds.
- When all critical activities lie on one single critical path. Scheme (S p8): E1 exactly that.

**Carries forward:** (a) to (a)(ii), (b), (c)(i).
**Report (R p19-20):** (a)(i) overwhelming majority at least 2, errors in LF. (a)(ii) almost all. (b) just over half. (c)(i) about one-third; usually only one of the two values, no comparison. (c)(ii) about half; most common correct answer was the single-critical-path one; the usual failures were a situation in which the claim would not be true, or an incomplete or confused description.

## C-6 (3 marks on the paper; 4 in the scheme). Critical path; one duration doubled

Q p9; S p10 (printed there as 7); R p20 (as 7).

**Givens.** Completed network, days: A 7; B 6; C 5; D 8 (A, B); E 3 (D); F 6 (B); G 4 (B, C); H 2 (E); I 3 (F, G); J 5 (G); K 10 (H, I, J). Printed times: A(0,7) B(0,7) C(0,11) D(7,15) E(15,18) F(6,17) G(6,15) H(18,20) I(12,20) J(10,20) K(20,30), checked by script.

**(a) 1 mark.** ADEHK. Scheme: B1 that path and no other.

**(b) 2 marks on paper, 3 in scheme. Ask:** G doubles; effect on ES and LF of I, J and K.
- G = 8: ES of I rises 12 to 14, ES of J rises 10 to 14; LF of I and J stay 20; K stays ES 20, LF 30. Critical path unchanged.
- Scheme (S p10): M1 assesses the change through the ES of I and J, or says G stays non-critical; B1 says explicitly that K's ES and LF do not change; A1 ES of I and J become 14 and their LFs are unchanged.
- **Working expected:** a statement for each of I, J, K for both ES and LF.

**Printed defect:** paper gives (b) 2 marks and a total of 3 (Q p9); scheme awards 3 marks and totals 4 (S p10); the report speaks of "the full 3 marks" (R p20). Unresolved.
**Report (R p20):** (a) nearly all. (b) just under half got full marks; losses from vagueness and not stating each item asked; best answers used bullets or a small table.

## C-7 (8 marks). Times, critical path, Gantt chart, activity removed

Q p10-11; S p9-10 (printed there as 6); R p20 (as 6).

**Givens.** Drawn network, weeks: A 12; B 17; C 16; D 11 (A, B); E 12 (B, C); F 7 (D, E); G 5 (D, E); H 6 (F, G); I 8 (F, G); J 9 (F, G); K 4 (H, I, J). Gantt grid 0-60 weeks, earliest starts.

**(a)(i) 2 marks.** A(0,18) B(0,17) C(0,17) D(17,29) E(17,29) F(29,36) G(29,36) H(36,45) I(36,45) J(36,45) K(45,49). Minimum 49.
- Scheme (S p9): B1 all ES; B1 all LF.

**(a)(ii) 1 mark.** BEFJK. Scheme: B1.

**(b) 3 marks.** Bars from ES; floats A 6, C 1, D 1, G 2, H 3, I 1.
- Scheme (S p9): M1 all 11 activities shown and labelled; A1 the 5 critical ones right, separate rows or one row; A1 fully correct with all labels and floats, condoning a float of 5 for A if its LF was given as 17 in (a)(i).

**(c) 2 marks. Ask:** F is dropped; effect on minimum completion time.
- G (5, was parallel with the 7-week F) now controls: ES of H, I, J fall from 36 to 34; minimum falls 49 to 47 weeks; critical path becomes BEGJK.
- Scheme (S p10): B1 G becomes critical, or H, I, J start 2 weeks earlier (implied by ES 34 on the network); B1 minimum falls by 2 weeks, or to 47.

**Carries forward:** (a)(i) to (ii), (b), (c).
**Report (R p20):** (a)(i) nearly all at least 1; by far the most common loss was LF of A given as 17 not 18. (a)(ii) nearly all. (b) nearly 90% got the first two marks; most common loss was missing floats. (c) over half both marks; the correct new time without enough explanation earned one.

## C-8 (1 mark). Which histogram is correctly levelled for two workers

Q p12-13; S p11; R p20. A level only (J).

**Givens.** Earliest-start histogram, one worker each, weeks (start-finish): A 0-10, B 0-5, C 0-5, D 10-20, E 10-17, F 10-15, G 20-30, H 20-25, I 30-40, J 30-40, K 30-40, L 40-45. ADGJL is stated critical. No precedence table. Four candidate histograms of height 2 (tick one).

**Ask and steps.** Reject any option that changes a duration or starts an activity before its earliest start.
- Option 1: E and F have each other's durations (E 10-15, F 15-22): wrong.
- **Option 2: correct.** E 10-17, F 17-22, H 22-27, I 30-40, K 40-50 (drawn upper level 40-45, lower level 45-50); gap 27-30; finishes at 50.
- Option 3: part of K at 27-30, before its earliest start 30 (split 27-30, 40-47): wrong.
- Option 4: E and F swapped and K at 27-30: wrong.
- Scheme (S p11): B1 second option. **Bare answer** is the whole answer.
- **Report (R p20):** fewer students were correct; students were caught out by choosing option 3, the shortest, which ignores the precedence order. No quantity or percentage given for that choice.
- Note (J): the report's word for the option is "option 3"; option 3 ends at 47, option 4 also shows 47.

## C-9 (6 marks). Times, critical activities, choose an activity to shorten

Q p14; S p11-12; R p21.

**Givens.** Drawn network, weeks: A 4; B 6; C 5; D 5 (A, B); E 4 (B); F 5 (B, C); G 4 (D, E); H 5 (E, F); I 6 (G); J 7 (G, H); K 5 (H); L 5 (I, J); M 4 (J, K). Two end nodes, L and M.

**(a)(i) 3 marks.** A(0,7) B(0,6) C(0,6) D(6,12) E(6,11) F(6,11) G(11,16) H(11,16) I(15,23) J(16,23) K(16,24) L(23,28) M(23,28). Minimum 28.
- Scheme (S p11): M1 ES of E, G, H; A1 all ES; B1 all LF; an END activity condoned.

**(a)(ii) 1 mark.** B, F, H, J, L. Scheme: B1 all and no others.

**(b) 2 marks. Ask:** one activity can be cut by 2 weeks; which gives the biggest saving, with reason.
- J: new minimum 26 (saves 2). Cutting B, F, H or L saves 1; any other activity saves nothing (script).
- Scheme (S p12): M1 names J; R1 says a 2-week cut to J cuts the project by 2 weeks.

**Report (R p21):** (a)(i) most got 2, fewer than half all 3 (wrong LFs); best answers added an END node. (a)(ii) just over two-thirds; wrong critical activities usually followed from wrong times in (a)(i). (b) most chose J; fewer than half explained that every other activity saves at most 1 week.

## C-10 (2 marks). Missing values on a three-activity network

Q p15; S p12; no report.

**Givens.** A (ES 0, duration 5, LF y) and B (ES 0, 7, LF z) both precede C (ES x, 8, LF 15). Circle one option each.
- **(a) 1 mark.** x = max(5, 7) = 7 (options 5, 7, 8, 12). Scheme: B1.
- **(b) 1 mark.** y = 15 - 8 = 7 (options 5, 7, 8, 15). Scheme: B1.
- **Bare answer** earns the mark (circle question).

## C-11 (1 mark). Which statement is always true

Q p15; S p12; no report.

**Givens.** Four statements, tick one: every network has exactly one critical path; critical activities have non-zero float; the first activity of a critical path has ES 0; delaying a critical activity may not delay the project.
- Answer: the third. The first fails for C-5, C-12, C-14; the second and fourth contradict the meaning of critical (J).
- Scheme (S p12): B1. Bare answer is the whole answer.

## C-12 (6 marks). Build a network from a table; delay

Q p16-17; S p13; no report.

**Givens.** Table, weeks: A 10; B 5; C 12 (B); D 8 (A); E 4 (C, D); F 3 (C, D); G 7 (C, D); H 8 (E, F); I 6 (G); J 15 (G); K 5 (H, I); L 4 (K). A key shows the box layout (Q p17).

**(a) 4 marks.** A(0,10) B(0,6) C(5,18) D(10,18) E(18,23) F(18,23) G(18,25) H(22,31) I(25,31) J(25,40) K(31,36) L(36,40). Minimum 40; critical paths ADGJ and ADGIKL.
- Scheme (S p13): M1 A to G with correct arcs; A1 all activities and arcs (a zero-duration End condoned); B1 all ES on the correct network; B1F all LF, following through their ES.
- **Layout:** C and D both join E, F and G (six crossing arcs); J ends the project alongside L.

**(b) 2 marks. Ask:** C takes 3 weeks longer; new minimum time.
- C has float 1, so the project grows by 2: **42 weeks**.
- Scheme (S p13): M1 considers the float of C or amends their network (implied by 42); A1F 42, following through their 40; units may be missing.
- **Bare answer:** 42 implies the M1 (S p13).

## C-13 (1 mark). Duration on part of a critical path

Q p17; S p14; R p21.

**Givens.** A(ES 0, 10, LF 10), B(ES 10, d, LF 20), C(ES 20, 30, LF 50) in a chain stated to be part of the critical path. Circle: 0<d<10, d=10, 10<d<20, d=20.
- d = 20 - 10 = 10, since a critical activity has no float. Scheme: B1.
- **Report (R p21):** vast majority correct.

## C-14 (10 marks). Build network, critical paths, histogram, two workers

Q p18-20; S p14-15; R p21. A level for (c) (J).

**Givens.** Table, days, one team member per activity: A 7; B 6; C 15; D 9 (A, B); E 8 (D); F 6 (C, D); G 7 (C); H 14 (E); I 17 (F, G); J 9 (H, I); K 8 (I); L 12 (J, K). Figure 1 has boxes for A, B, C pre-drawn and is printed turned through 90 degrees (Q p19). Histogram grids 0-75 days.

**(a)(i) 2 marks.** Network as the table. Scheme (S p14): M1 at least 10 labelled activities and 4 connections; A1 all correct (arrows may be missing).

**(a)(ii) 3 marks.** A(0,7) B(0,7) C(0,15) D(7,16) E(16,25) F(16,22) G(15,22) H(24,39) I(22,39) J(39,48) K(39,48) L(48,60). Minimum 60.
- Scheme: M1 ES of E, F, G; A1 all ES; B1 all LF.

**(b) 1 mark.** ADFIJL and CGIJL. Scheme (S p14): B1 both and no others.

**(c)(i) 2 marks. Ask:** histogram at earliest starts.
- Heights: 0-6: 3; 6-16: 2; 16-22: 3; 22-38: 2; 38-39: 1; 39-47: 2; 47-60: 1.
- Scheme (S p15): M1 consistent vertical scale, at least 10 labelled regions, a correct critical path on the bottom row, floats condoned but no overhangs; A1 correct histogram.

**(c)(ii) 2 marks. Ask:** effect on the minimum time when two members are assigned to the project (the scheme's instruction reads this as only two members, S p15).
- A and B cannot both run beside C, so B follows A and the time rises from 60 to **66 days** (optimum by exhaustive search; e.g. A 0-7, C 0-15, B 7-13, D 13-22, G 15-22, F 22-28, E 22-30, I 28-45, H 30-44, J 45-54, K 45-53, L 54-66).
- Scheme (S p15): M1 notes A and B cannot be done together (implied by Figure 3 or a rise of 6); R1 states the time rises to 66.
- **Valid alternatives:** other 66-day arrangements exist (J).
- **Bare answer:** a stated rise of 6 implies the M1 (S p15).

**Printed points:** scheme (c)(i) M1 requires a critical path on the bottom row, but the report says this is not necessary, only good practice (S p15 against R p21): unresolved conflict. The scheme's worked explanation for (c)(ii) has an unclear closing clause about E, F and G (S p15). The question does not say "only" two members (Q p20), but the scheme's instruction does (S p15).
**Report (R p21):** (a)(i) nearly all. (a)(ii) many numerical slips, leading to one or three paths in (b). (c)(i) weaker: gaps under rectangles, Gantt charts drawn instead, floats shown. (c)(ii) only a few reached 66; the best used Figure 3 (not required).

## C-15 (9 marks). Preparing a meal; clock times; added food

Q p21-22; S p16; R p21.

**Givens.** Start 6:30 pm, minutes. Table: A weigh rice 1; B cook rice 18 (A); C drain 1 (B); D chop vegetables 10; E fry 12 (?); F combine 1 (?); G prepare sauce 4; H boil sauce 12 (?); I serve on plates 2 (?). Drawn network: A-B-C-F, D-E-F, G-H-I, F-I.

**(a)(i) 1 mark.** Missing predecessors: E: D. F: C, E. H: G. I: F, H. Scheme: B1.
**(a)(ii) 2 marks.** A(0,3) B(1,21) C(19,22) D(0,10) E(10,22) F(22,23) G(0,11) H(4,23) I(23,25). Critical path DEFI. Scheme: B1 all ES; B1 all LF.
**(b)(i) 2 marks. Ask:** which activity must start first for the earliest serving, with justification.
- D (chop vegetables): it starts the critical path (float 0); A and G have float 2 and 7.
- Scheme (S p16): B1F the activity from their network (follow through only if A, D or G); E1F says it is critical or has zero float.
**(b)(ii) 1 mark.** 6:30 + 25 = 6:55 pm. Scheme: B1F, 6:30 pm plus their minimum time; pm (or equivalent) must be shown.
**(c)(i) 1 mark. Ask:** durations and predecessors for switching on and heating the oven (J), cooking the rolls (K), moving them to a dish (L), given 15 s to switch on, 10 min heating, 15 s to load, 8 min cooking, 30 s to transfer.
- J 10.25 min (none); K 8.25 min (J); L 0.5 min (K). Scheme: B1; seconds condoned.
**(c)(ii) 2 marks. Ask:** latest switch-on time so the rolls are served with the meal.
- Chain length 19 min; 25 - 19 = 6, so **6:36 pm**.
- Scheme (S p16): M1 their minimum time and 19 in consistent units to find the float of the second project; A1 6:36 (CAO; pm may be missing).
- Note (J): this takes the rolls as needed when serving ends (25 min). Needing them when serving starts (23 min) would give 6:34; the scheme allows only 6:36.

**Carries forward:** (a)(i) to (ii); (a)(ii) to (b), (c)(ii).
**Report (R p21):** (a)(i) nearly all. (a)(ii) just under two-thirds error free; numerical slips carried through; some LF below ES. (b) many identified the first critical activity and explained it; a minority did not give a clock time, only the minimum completion time (the report calls it the time to start making the meal, although (b)(ii) asks when it can be finished). (c) majority got (c)(i) and at least 1 of (c)(ii); commonest error was not turning the second project's length into a start time.

## C-16 (7 marks). Times, shorten one activity to 1 hour, limitation

Q p23; S p17; no report.

**Givens.** Drawn network, hours: A 5; B 4; C 2; D 3 (A, B); E 4 (B, C); F 4 (C); G 3 (D); H 6 (E); I 4 (E, F); J 2 (G, H); K 3 (H, I).

**(a) 2 marks.** A(0,9) B(0,4) C(0,4) D(5,12) E(4,8) F(2,10) G(8,15) H(8,14) I(8,14) J(14,17) K(14,17). Minimum 17; critical path BEHK. Scheme: B1 all ES; B1 all LF.

**(b) 3 marks. Ask:** which single activity, reduced to 1 hour, gives the shortest project, with reason.
- Trial each critical activity: B gives 15, E gives 14, H gives 15, K gives 16. **E.** Non-critical activities leave 17.
- Scheme (S p17): M1 evaluates the effect of one reduction; M1 compares the effect for each critical activity; R1 E, clearly identified, from correct reasoning (typical answer: E gives 14, others 15 or more).

**(c) 2 marks. Ask:** one limitation of the model in context and its effect.
- Scheme (S p17): B1 a limitation in context; E1 how it affects time or money. Typical: travel or changeover time between activities is ignored, which would delay later activities and lengthen the project.
- **Alternatives (J):** not enough workers for simultaneous activities; uncertain durations (weather, delivery).

## C-17 (3 marks). Cable between five villages: minimum spanning tree (topic DB)

Q p24; S p18; no report. Not critical path analysis.

**Givens.** Complete distance table in metres for five villages A, D, E, H, I: AD 2000, AE 4000, AH 750, AI 5500, DE 2500, DH 2250, DI 4000, EH 3000, EI 1250, HI 4250.
**Ask:** minimum length of cable joining all five.
- Kruskal order: AH 750, EI 1250, AD 2000, (DH 2250 rejected, cycle), DE 2500. Prim from A: AH, AD, DE, EI. Total **6500 m**. No ties among chosen arcs; the tree is unique.
- Scheme (S p18): M1 treats it as a spanning tree by listing or drawing 4 labelled arcs (initials allowed); A1 the 4 correct arcs; B1 total with units.
- **Bare answer:** scheme silent; M1 and A1 are worded in terms of arcs listed or drawn. No algorithm is required by name.

---

## Printed defects and source points

| Where | Point |
|---|---|
| S p9-10, R p20 | Numbers 6 and 7 swapped against the question paper |
| Q p9 / S p10 / R p20 | C-6 (b): 2 marks and total 3 on the paper; 3 marks and total 4 in the scheme |
| S p15 / R p21 | C-14 (c)(i): scheme requires a critical path on the bottom row; report says not necessary |
| S p15 | C-14 (c)(ii): closing clause of the worked explanation is unclear |
| Q p19 | C-14 Figure 1 printed turned through 90 degrees |
| S p12 | In the C-9 (b) instruction the apostrophe after the activity letter overlaps the italic letter (printed, hard to see) |
| Q p15 | C-10: box z is labelled but no part asks for it (it is 7) |
| Q p23 | C-16 (c) asks for a limitation "in the building project", where a limitation of the model seems meant (J) |
| S p11, p14 | "activities each activity" in two instructions |
| R p19 | Full stop for comma after "However" in report 1 |
| R p21 | C-15: report describes (b)'s clock time as a start time; (b)(ii) asks for the finish |

No wrong numerical answer was found in the scheme: every network value, histogram and final answer agreed with the independent solutions.

## Limits

- Audited by agents, not independently approved (see the correction register). Figures read from 95 dpi page images, with 200-220 dpi zooms of Q p1, 2, 6, 8, 9, 10, 12, 13, 14, 21, 23; the other figures (the printed scheme networks and charts) were read at 95 dpi.
- Alternative levelled schedules are not listed exhaustively.
