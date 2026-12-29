# DC Network flows: exam chains

Status: built by one agent from the exam pages; not yet checked by a second agent. Not independently approved.

A chain is a set of asks that a real exam question put in a set order. Use these to build new exam-style questions.

- **Marks are guide marks from exam-style questions. They are not exam board backed.**
- The parts, their order and their marks come from current-specification questions (C-1 to C-17). Legacy questions (L-1 to L-36) only show other styles. They never change the current order, wording or marks.
- "What each mark is for" follows that question's own mark scheme, in my words. M is for method, A for accuracy, B for a stand-alone result, E for an explanation and R for reasoning. F means the scheme follows through an earlier wrong value.
- Each chain has its own rules. Do not carry a rule from one chain to another.
- No series, year or level is printed on the papers, so "most recent" cannot be used to settle a difference.
- Where two groupings were possible I took the narrower one. This splits chains 1 and 2 (both say what a cut shows about the maximum), 3 and 4 (both circle the value of a cut), and 5 and 6 (both tick the nodes to join). As a result **every chain here rests on one current question**.
- Augmentation, lower capacities and restricted nodes are A level only in the specification. That affects chains 4, 12, 13, 14, 15, 16 and 17.
- XY 12 is an arc from X to Y with upper capacity 12. XY 5,12 has lower capacity 5 and upper capacity 12. (f 9) is a printed initial flow of 9. {S, A} {B, T} is a cut with S and A on the source side.
- One legacy entry, L-29, is graph theory (DA). It gets no chain and is listed near the end.

## Contents

| Chain | Set-up | Current | Legacy | Total marks |
|---|---|---|---|---:|
| [1. A flow and a cut with the same value](#1-a-flow-and-a-cut-with-the-same-value) | No diagram, tick a box | C-1 | none | 1 |
| [2. What does one cut say about the maximum?](#2-what-does-one-cut-say-about-the-maximum) | Cut value stated, circle | C-11 | none | 1 |
| [3. Value of a cut, upper capacities](#3-value-of-a-cut-upper-capacities) | One arc runs back, circle | C-13 | none | 1 |
| [4. Value of a cut, lower and upper capacities](#4-value-of-a-cut-lower-and-upper-capacities) | One arc runs back, circle | C-10 | none | 1 |
| [5. Which nodes join the supersource?](#5-which-nodes-join-the-supersource) | Tick a box | C-5 | none | 1 |
| [6. Which nodes join the supersource and the supersink?](#6-which-nodes-join-the-supersource-and-the-supersink) | Tick a box | C-12 | none | 1 |
| [7. Value of a cut, write down another, what follows](#7-value-of-a-cut-write-down-another-what-follows) | Pipes, upper capacities | C-7 | none | 4 |
| [8. Two drawn cuts, then a supersink](#8-two-drawn-cuts-then-a-supersink) | Pipes, upper capacities | C-8 | none | 4 |
| [9. Every cut in a table, the maximum, a flow that gives it](#9-every-cut-in-a-table-the-maximum-a-flow-that-gives-it) | Pipes, 8 possible cuts | C-16 | L-6, L-9 | 4 |
| [10. Cut and what follows, then sources and sinks](#10-cut-and-what-follows-then-sources-and-sinks) | Pipes, two sources and two sinks | C-15 | none | 6 |
| [11. Missing flows, then prove an upper limit](#11-missing-flows-then-prove-an-upper-limit) | Pipes with a part-given flow | C-3 | none | 7 |
| [12. Describe a new facility, value of a cut, judge a claim](#12-describe-a-new-facility-value-of-a-cut-judge-a-claim) | Pipes, lower and upper capacities | C-6 | none | 5 |
| [13. Nodes to join, value of a cut, judge two claims](#13-nodes-to-join-value-of-a-cut-judge-two-claims) | Pipes, lower and upper capacities | C-2 | none | 6 |
| [14. Supersource and supersink, augment, shut a pipe](#14-supersource-and-supersink-augment-shut-a-pipe) | Pipes with an initial flow | C-4 | none | 8 |
| [15. Supersink, augment, prove, judge a claim](#15-supersink-augment-prove-judge-a-claim) | Pipes with an initial flow, lower and upper capacities | C-9 | none | 10 |
| [16. Cut in context, potential changes, augment, upgrade a pipe](#16-cut-in-context-potential-changes-augment-upgrade-a-pipe) | Pipes with an initial flow | C-14 | none | 10 |
| [17. Forced flows, an impossible flow, then augment, prove, restrict a node](#17-forced-flows-an-impossible-flow-then-augment-prove-restrict-a-node) | Two networks, lower and upper capacities | C-17 | none | 11 |

---

## 1. A flow and a cut with the same value

**Set-up.** Water pipes, in words only. No diagram. Tick one of four statements. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | A student has correctly found a flow of 36 m³ s⁻¹ and a cut of value 36 m³ s⁻¹. Choose what is true of the maximum flow: less than 36, equal to 36, greater than 36, or no conclusion possible | 1 | B1: ticks "equal to 36" | C-1 |

**This chain's own requirements**
- C-1: the two values must match. The report says just under half of students got the mark.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-1(a) and L-27(a) also give a flow and a cut and ask what follows, but in more than one case and as written answers (see Legacy-only styles).

## 2. What does one cut say about the maximum?

**Set-up.** A drawn network of pipes with source S and sink T, and a dashed line across it. The value of the cut is stated. Circle one of four. This chain rests on one question.

**Arcs (C-11), cm³ s⁻¹.** SA 40, SB 40, AC 20, BC 10, BD 20, BE 10, CT 20, DT 20, ED 5, ET 20, EF 5, FT 20.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | The cut {S, A, B} {C, D, E, F, T} has value 60 cm³ s⁻¹ and the maximum flow is M cm³ s⁻¹. Choose what this implies about M, from M < 60, M ≤ 60, M ≥ 60 and M > 60 | 1 | B1: circles M ≤ 60 | C-11 |

**This chain's own requirements**
- C-11: both the strict and the weak inequality are offered. Only the weak one is right.
- C-11: the paper misprints the cut as {S, S, B}. Use {S, A, B}.
- C-11: the real maximum is 50, but this is not asked.
- There is no examiner report for C-11 in our copy.

**Other current forms.** None. **Legacy variations.** None as a whole question.

## 3. Value of a cut, upper capacities

**Set-up.** A drawn network of pipes with source S and sink T, and a dashed line across it. One arc crosses the cut from the sink side back to the source side. Circle one of four. This chain rests on one question.

**Arcs (C-13), cm³ s⁻¹.** SA 10, SB 10, SE 10, AC 5, BC 7, DB 6, BE 9, CT 10, DT 5, ED 5, ET 15.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | The cut {S, A, B} {C, D, E, T} has value V cm³ s⁻¹. Find V, from 25, 30, 31 and 37 | 1 | B1: circles 31 | C-13 |

**This chain's own requirements**
- C-13: DB runs back, so it adds nothing. The options include the value with DB added (37) and with it taken away (25).

**Other current forms.** None. **Legacy variations.** None as a whole question. A cut value opens many longer legacy questions.

## 4. Value of a cut, lower and upper capacities

**Set-up.** A drawn network of pipes. Every arc has a lower and an upper capacity, with no units given. One arc crosses the cut from the sink side back to the source side. Circle one of four. This chain rests on one question.

**Arcs (C-10).** AB 1,8; AC 4,19; AD 3,7; BD 4,9; BE 0,10; CD 2,11; CF 1,18; DE 3,9; DH 2,14; EG 2,15; EH 0,16; FD 7,7; FH 4,10; FI 3,11.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Find the value of the cut {A, B, C, D, E} {F, G, H, I}, from 56, 58, 63 and 70 | 1 | B1: circles 56 | C-10 |

**This chain's own requirements**
- C-10: FD runs back, so its lower capacity is taken away. The options include the value with it left out (63) and with it added (70).
- C-10: FD has the same lower and upper capacity, so this question does not test which of the two is used on the arc that runs back.
- There is no examiner report for C-10 in our copy.

**Other current forms.** None. **Legacy variations.** None as a whole question. L-5, L-10 and L-12 open with the same ask for 2 marks, from a drawn line; L-14(a)(i) and L-17(a)(i) ask it for 1 mark with lower capacities (see Legacy-only styles).

## 5. Which nodes join the supersource?

**Set-up.** A drawn network of pipes with capacities. There are two sources. Tick one of four pairs. This chain rests on one question.

**Arcs (C-5).** AC, AD, BE, CB, CE, DI, EF, FH, FI and GD, all with capacity 42.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | A supersource is added. Choose the nodes it is connected to, from A and B, A and G, G and H, H and I | 1 | B1: ticks A and G | C-5 |

**This chain's own requirements**
- C-5: the options include the two sinks (H and I) and pairs with only one source.
- C-5: the capacities are all equal and play no part.

**Other current forms.** None. **Legacy variations.** None as a whole question. L-11(a), L-22(a) and L-23(a)(i) ask for the source vertices as the first part of a longer question.

## 6. Which nodes join the supersource and the supersink?

**Set-up.** A drawn network of pipes with capacities. There are two sources and two sinks. Tick one row of a four-row table. This chain rests on one question. It is kept apart from chain 5 because both sets of nodes are needed.

**Arcs (C-12).** PY 15, QZ 8, VY 7, VZ 12, XP 7, XQ 7, XY 4, XZ 17, YU 5, ZW 14.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | A supersource and a supersink will be added. Choose the nodes each is connected to: P, Q with U, V, W; U, V, W with P, Q; V, X with U, W; or U, W with V, X | 1 | B1: ticks supersource V, X and supersink U, W | C-12 |

**This chain's own requirements**
- C-12: the options include the right sets the wrong way round.
- C-12: the sources are not on the left of the drawing, so the arrows have to be read.
- There is no examiner report for C-12 in our copy.

**Other current forms.** None. **Legacy variations.** None.

## 7. Value of a cut, write down another, what follows

**Set-up.** A drawn network of pipes with upper capacities. A, D and H are sources and F is the sink, but the question does not say so. This chain rests on one question.

**Arcs (C-7), m³ s⁻¹.** AB 110, AC 140, BF 150, CB 120, CE 45, DC 60, EF 100, GE 55, GI 70, HC 60, HG 80, IF 50.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Find the value of the cut {A, C, D, G, H} {B, E, F, I} | 1 | B1: 400 | C-7(a) |
| (b) | Write down a cut with value 300 m³ s⁻¹ | 1 | B1: the correct cut, {A, B, C, D, E, G, H, I} {F} | C-7(b) |
| (c) | Use the values from (a) and (b), 400 and 300, to state what can be deduced about the maximum flow. Full justification is asked for | 2 | B1F: the maximum cannot be more than the smaller of their (a) and 300. E1F: explains this with the maximum flow-minimum cut theorem, using "less than or equal to" | C-7(c) |

**This chain's own requirements**
- C-7(a): missing units are condoned.
- C-7(b): a second cut, {A, B, C, D, G, H, I} {E, F}, also has value 300. The scheme shows only the first.
- C-7(c): for the first mark "less than" is condoned but "equals" is not. The second mark needs the weak inequality. The report says the theorem has to be named.

**Other current forms.** None.

**Legacy variations.** None as a whole question. L-33(b) values a drawn cut and then asks for a lower one, inside a longer question.

## 8. Two drawn cuts, then a supersink

**Set-up.** A drawn network of pipes with upper capacities, crossed by two dashed curves labelled Cut X and Cut Y. A is the source. D and F are the sinks, but the question does not say so. This chain rests on one question.

**Arcs (C-8), m³ s⁻¹.** AB 25, AC 30, AD 40, BE 20, CE 15, CF 35, CG 10, EF 25, GD 10. Cut X crosses AB, AC and AD. Cut Y crosses AC, AD, CE and EF, with A, B and E on the source side.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Find the value of Cut X | 1 | B1: 95 | C-8(a) |
| (b) | Find the value of Cut Y | 1 | B1: 95 | C-8(b) |
| (c) | Add a supersink T to the network | 2 | M1: identifies at least one sink, which may be implied. A1: the correct arcs, with arrows and suitable weights (the scheme shows DT 50 and FT 60) | C-8(c) |

**This chain's own requirements**
- C-8(a), (b): missing or wrong units are condoned.
- C-8(b): CE runs back across Cut Y and adds nothing.
- C-8(c): the scheme does not define "suitable". 50 and 60 are the totals that can enter D and F.
- There is no examiner report for C-8 in our copy.

**Other current forms.** None. **Legacy variations.** None with these asks. L-21(a), L-24(a), L-25(a) and L-32(a) open with two drawn cuts, then go on to flows.

## 9. Every cut in a table, the maximum, a flow that gives it

**Set-up.** A small drawn network of pipes with source S and sink T. One cut is drawn and named as {S, P, R} {Q, T}. A table lists all 8 possible cuts, with some values missing. A blank copy with arrows is given for the last part. This chain rests on one current question.

**Arcs (C-16), litres per second.** PQ 6, PT 10, QR 5, QT 8, RT 12, SP 15, SQ 9, SR 7.

**Table (C-16), source side only.** {S} 31; {S, P} 32; {S, Q} blank; {S, R} blank; {S, P, Q} 30; {S, P, R} 37; {S, Q, R} 35; {S, P, Q, R} 30.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Complete the table of 8 cuts, with six values filled in | 1 | B1: both missing values, 35 for {S, Q} and 36 for {S, R} | C-16(a) |
| (b) | State the value of the maximum flow, with a reason | 1 | E1: uses the maximum flow-minimum cut theorem on their table and explains it (30, the smallest cut) | C-16(b) |
| (c) | Show on the blank copy a possible flow along each arc that gives this maximum of 30 | 2 | B1: the five full arcs, SR 7, QR 5, RT 12, QT 8, PT 10. B1: a possible set for SP, SQ and PQ (15, 8, 5 or 14, 9, 4) | C-16(c) |

**This chain's own requirements**
- C-16(a): one mark covers both values.
- C-16(b): one mark covers the value and the reason together.
- C-16(c): augmentation is not asked for. More than one flow is right.
- There is no examiner report for C-16 in our copy.

**Other current forms.** None.

**Legacy variations.** Two legacy questions make the same three asks, with an extra part before them and a changed network after them. The marks differ, so keep the current ones.
- **L-6**, arcs AB 5, AT 12, BC 3, BT 10, CT 8, SA 18, SB 7, SC 5, litres per second:
  - (a)(i) [1] show that the drawn cut {S, B} {A, C, T} is 36: B1. (a)(ii) [3] fill three gaps in the table of 8: B1 each for 30, 32, 36. (a)(iii) [2] maximum flow with a reason: B1 29, E1 it equals the minimum cut. (a)(iv) [1] a flow that gives it: B1.
  - (b) SC and AT each go up by 4. (b)(i) [6] start from the flow in (a)(iv), show potential increases and decreases, and augment with a table of paths: M1 four pairs including SC and AT, A1 all pairs, M1 one correct flow in the table, A1 the table, M1 one flow updated both ways, A1 all updated values. (b)(ii) [3] new maximum and the flow: B1 33, M1 six flows read from their labels, A1 the flow.
- **L-9**, arcs AB 6, AC 12, AT 22, BC 19, CT 34, SA 38, SB 25, litres per minute:
  - (a)(i) [1] show that the drawn cut {S, C} {A, B, T} is 97: B1 with the addition shown. (a)(ii) [4] fill four gaps in the table of 8: B1 each for 65, 57, 72, 56. (a)(iii) [2] maximum flow with a reason: B1 53, following their least cut, E1 minimum cut equals maximum flow. (a)(iv) [2] a flow that gives it: M1 their maximum leaving S or entering T, A1 all correct.
  - (b) BD 13, DC 8 and DT 6 are added. (b)(i) [4] start from the flow in (a)(iv) and augment with a table of paths: M1 initial forward and backward values, M1 one path and flow, A1 a table adding to 9, A1 the final network with evidence of labelling. (b)(ii) [2] new maximum and a flow: B1 62, B1 the flow.

## 10. Cut and what follows, then sources and sinks

**Set-up.** A drawn network of pipes with upper capacities, two sources and two sinks. Nothing says which nodes are sources or sinks. This chain rests on one question.

**Arcs (C-15), cm³ s⁻¹.** AB 7, BC 21, CE 22, DA 12, DF 16, FB 11, FC 7, FE 2, GE 6, GF 4, GH 11, JF 1, JG 9, JH 4.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Find the value of the cut {A, B, C, D, F, J} {E, G, H} | 1 | B1: 37 | C-15(a)(i) |
| (a)(ii) | State what can be deduced about the maximum flow (from the cut of 37) | 1 | B1F: maximum flow is less than or equal to their cut value | C-15(a)(ii) |
| (b)(i) | List the nodes which are sources | 1 | B1: D and J, both and no others | C-15(b)(i) |
| (b)(ii) | Add a supersource S to the network | 1 | B1: directed arcs to D and J, with weights at least 28 and at least 14 | C-15(b)(ii) |
| (c)(i) | List the nodes which are sinks | 1 | B1: E and H, both and no others | C-15(c)(i) |
| (c)(ii) | Add a supersink T to the network | 1 | B1: directed arcs from E and H, with weights at least 30 and at least 15 | C-15(c)(ii) |

**This chain's own requirements**
- C-15(a)(ii): the weak inequality has to be seen. The report says many wrote about the theorem in general and did not link the cut to a limit.
- C-15(a)(i): GF runs back and adds nothing.
- C-15(b)(ii), (c)(ii): larger weights are accepted. The report gives missing arrows and wrong capacities as the common mistakes.

**Other current forms.** None. **Legacy variations.** None as a whole question. L-23(a)(i), (ii) ask for the sources and the sinks; L-13(b)(i), (ii), L-14(a) and L-17(a) ask for a cut value and what follows.

## 11. Missing flows, then prove an upper limit

**Set-up.** A drawn network of pipes with source S and sink T. Uncircled numbers are capacities and circled numbers are an initial feasible flow. Three of the flows are x, y and z. This chain rests on one question.

**Arcs (C-3), m³ s⁻¹.** AB 8 (f 8), AC 4 (f 2), BT 12 (f 12), CB 6 (f z), CE 8 (f 8), CT 5 (f 3), DC 5 (f y), DE 4 (f 2), ET 10 (f 10), SA 12 (f 10), SC 8 (f 8), SD 10 (f x).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | By considering the flows at the source and the sink, explain why x = 7 | 3 | M1: adds the flows into T, or out of S, or states the flow is 25. A1: both 25 and 18 + x. R1: says the total out of the source equals the total into the sink, and so x = 7 | C-3(a) |
| (b)(i) | State the value of y (x = 7 is known from (a)) | 1 | B1: 5 | C-3(b)(i) |
| (b)(ii) | State the value of z | 1 | B1: 4 | C-3(b)(ii) |
| (c) | Prove that the maximum flow is at most 27 m³ s⁻¹ | 2 | M1: finds the cut through BT, CT and ET. R1: a full argument with the maximum flow-minimum cut theorem that the maximum is at most 27 | C-3(c) |

**This chain's own requirements**
- C-3(a): the value 7 is given, so the argument earns the marks.
- C-3(c): the proof uses capacities, not the initial flow. Missing units are condoned.
- C-3(c): the report's commonest error was saying the maximum is 27 because of this one cut. The question only asks for "at most".

**Other current forms.** None.

**Legacy variations.** None with these asks. L-3 and L-23 also find missing flows, but then ask for other things (see Legacy-only styles).

## 12. Describe a new facility, value of a cut, judge a claim

**Set-up.** A drawn network of water pipes in a power station, with lower and upper capacities. Water enters at A and passes through one of three facilities at H, I and J before going back to the river. This chain rests on one question.

**Arcs (C-6), gallons per second.** AB 5,24; AC 7,23; AE 6,12; BD 0,14; BE 3,9; CE 4,15; CF 3,28; DE 6,9; DG 5,18; DH 2,21; EG 1,30; FE 3,10; FG 7,15; FI 8,22; GH 7,11; GI 2,15; GJ 8,17.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | All the water must have a final check at a new facility before it goes back to the river. Using the language of networks, explain how the network could be changed to include it | 2 | E1: the new facility is joined to H, I and J. B1: says the new facility is a supersink | C-6(a) |
| (b) | Find the value of the cut {A, B, C, D, E} {F, G, H, I, J} | 1 | B1: 94 | C-6(b) |
| (c) | A trainee correctly finds that the cut {A, B, C, D, E, F} {G, H, I, J} is 106, and claims that the maximum flow is 106 gallons per second. Comment on the validity of the claim | 2 | B1: compares their value from (b) with 106, or finds another cut below 106 and compares it. B1F: concludes from the comparison that the claim is wrong | C-6(c) |

**This chain's own requirements**
- C-6(a): the answer is in words. The report says leaving out "sink" or "supersink" was the commonest reason to lose a mark.
- C-6(b): FE runs back, so its lower capacity, 3, is taken away. Missing units are condoned.
- C-6(c): the scheme marks only the second mark as follow through, but the report says both are.
- C-6(c): the report says many left out the closing sentence that the claim is wrong.
- C-6: the scheme's worked answer says gallons per minute. The question uses gallons per second.
- C-6: the real maximum is 54, so neither cut in the question is the smallest.

**Other current forms.** None. Chain 13 is close, but its first claim is right and it has a second claim about the supersource and supersink. **Legacy variations.** None.

## 13. Nodes to join, value of a cut, judge two claims

**Set-up.** A drawn network of pipes carrying chemicals in a factory, with lower and upper capacities. There are two sources and two sinks, and the question does not name them. This chain rests on one question.

**Arcs (C-2), litres per second.** AD 8,14; BG 5,13; CA 12,25; CB 4,17; CE 3,13; CF 14,15; ED 1,19; FG 7,17; HE 10,21; HF 0,16; HI 5,7; HJ 6,9; ID 4,15; JG 2,18.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | A supersource and a supersink are to be connected. Determine which nodes should connect to each | 2 | B1: C and H for the supersource. B1: D and G for the supersink | C-2(a) |
| (b) | Find the value of the cut {A, B, C, E, F, H} {D, G, I, J} | 1 | B1: 79 | C-2(b) |
| (c)(i) | A manager finds a flow of 79 litres per second and claims it is the maximum. Explain whether the claim is correct. Full justification is asked for | 2 | M1: compares 79 with their cut value from (b). R1: a full argument that names the maximum flow-minimum cut theorem and concludes that the claim is correct | C-2(c)(i) |
| (c)(ii) | The manager also claims that adding a supersource and a supersink will increase the maximum flow. Explain why this is wrong | 1 | E1: the flows out of the sources and into the sinks do not change, or the value of the minimum cut does not change | C-2(c)(ii) |

**This chain's own requirements**
- C-2(a): the nodes are only named. Nothing is drawn and no capacities are asked for.
- C-2(b): no arc runs back across this cut, so only upper capacities are used. Missing units are condoned.
- C-2(c)(i): the flow has to match the cut in (b). The report says many thought a smaller cut still had to be ruled out. It does not.

**Other current forms.** None. **Legacy variations.** None.

## 14. Supersource and supersink, augment, shut a pipe

**Set-up.** Figure 1 is a drawn network of water pipes with upper capacities and a circled initial feasible flow of 103. There are two sources and two sinks, not named. Figure 2 is the same network with no arrows or numbers, and may be used for working. This chain rests on one question.

**Arcs (C-4), litres per second.** AC 18 (f 16), AD 25 (f 17), BC 28 (f 27), BE 35 (f 35), BG 10 (f 8), CD 29 (f 19), CE 26 (f 24), DF 33 (f 29), DG 36 (f 36), ED 39 (f 29), EG 31 (f 30).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Add a supersource S and a supersink T to Figure 1 | 2 | B1: directed arcs from S to A and B, and from F and G to T. B1: a correct upper capacity on all four (the scheme shows SA 43, SB 73, FT 33, GT 77) | C-4(a) |
| (b) | Using flow augmentation from the initial flow of 103, find the maximum flow. Paths must be shown in a table with columns for the path and the extra flow | 4 | M1: one correct path with its extra flow, which may be on the diagram. A1: a second correct path and extra flow. A1: a third, with no wrong paths and extra flows adding to 7. B1: 110 | C-4(b) |
| (c) | With the flow at its maximum of 110, pipe EG leaks and is turned off. An engineer claims the maximum will fall by 31 litres per second. Comment on the validity of the claim | 2 | E1: EG is full before the leak. R1: the 31 cannot be sent another way because BG, DG and DF are full too, or because EG is in the minimum cut, and concludes that the claim is correct | C-4(c) |

**This chain's own requirements**
- C-4(a): the report gives missing arrows, and capacities that would hold back the flow, as the common mistakes.
- C-4(b): S and T may be left out of the paths. The scheme's paths are SADFT 4, SBGT 2 and SBCEGT 1. Other sets work.
- C-4(b): the report says some started again from zero flow.
- C-4(c): the claim is correct. The report says fewer than a fifth got both marks.

**Other current forms.** None.

**Legacy variations.** None with these asks. L-4 starts the same way, then asks for the flow on a diagram and a matching cut (see Legacy-only styles).

## 15. Supersink, augment, prove, judge a claim

**Set-up.** Figure 1 is a drawn network of gas pipes with source S, lower and upper capacities, and a circled initial feasible flow of 73. There are two sinks, not named. Figure 2 is the same network with no arrows or numbers, and may be used for working. This chain rests on one question.

**Arcs (C-9), m³ s⁻¹.** AE 4,16 (f 12); AG 5,17 (f 17); BC 3,13 (f 6); BD 4,19 (f 17); BF 0,10 (f 10); CF 10,25 (f 23); DA 3,6 (f 6); DE 3,17 (f 7); DF 2,14 (f 4); EG 2,25 (f 9); EH 10,26 (f 10); FH 10,40 (f 37); SA 11,25 (f 23); SB 7,38 (f 33); SC 4,19 (f 17).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Add a supersink T to Figure 1 | 2 | M1: two directed arcs, from G and H to T. A1: a correct lower and upper capacity on both (the scheme shows GT 7,42 and HT 20,66) | C-9(a) |
| (b) | Using flow augmentation from the initial flow of 73, find the maximum flow. Paths must be shown in a table with columns for the path and the flow | 4 | M1: one correct path with its flow, which may be on the diagram. A1: a second correct path and flow. A1: a third, with no wrong paths. B1: 79, clearly stated with units | C-9(b) |
| (c) | Prove that the flow found in (b), 79, is the maximum | 2 | M1: finds the correct minimum cut, {S, B, C} {A, D, E, F, G, H, T}. R1: compares its value with the flow of 79 and says the flow is maximum, naming or explaining the maximum flow-minimum cut theorem | C-9(c) |
| (d) | A trainee claims that a larger upper capacity on AG will increase the maximum flow, because the flow through AG cannot be increased at present. Comment on the validity of the claim | 2 | M1: AG is not what limits the maximum. R1: explains why, and concludes that the claim is wrong | C-9(d) |

**This chain's own requirements**
- C-9(a): the scheme's note calls the new arcs GT and GH. It means GT and HT.
- C-9(b): T may be left out of the paths. The scheme's paths are SAEGT 2, SBDEGT 2 and SCFHT 2. Other sets work.
- C-9(b): the report says starting from zero flow scored nothing, because zero breaks the lower capacities.
- C-9(c): T may be left out of the sink side. The report says the cut can be given as sets or as a list of arcs.
- C-9(d): the scheme's reason is that the flow into A is already at its maximum. The report also accepts that AG is not in the minimum cut. Saying AG could take no more even if it were larger is wrong, because flow in AE could be moved to AG.

**Other current forms.** None.

**Legacy variations.** None with these asks. The legacy questions with lower capacities have no supersink and no claim (see Legacy-only styles).

## 16. Cut in context, potential changes, augment, upgrade a pipe

**Set-up.** Figure 1 is a drawn network of water pipes in a manufacturing complex, with upper capacities and a circled initial feasible flow of 38. S is the source and T is the sink. Figure 2 has a pair of opposite arrows on every arc, with no numbers. This chain rests on one question.

**Arcs (C-14), litres per second.** AD 19 (f 16), BA 8 (f 4), BC 3 (f 3), BF 5 (f 3), BH 4 (f 4), CH 16 (f 15), DE 13 (f 12), DF 12 (f 4), EG 15 (f 12), FE 5 (f 0), FG 14 (f 7), GT 28 (f 21), HG 3 (f 2), HT 18 (f 17), SA 12 (f 12), SB 18 (f 14), SC 17 (f 12).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Calculate the value of the cut {S, A, B, C} {D, E, F, G, H, T} | 1 | B1: 44 | C-14(a)(i) |
| (a)(ii) | Explain, in the context of the question, what can be deduced from the answer to (a)(i), 44 | 1 | B1F: what their value means in context, with units and pipes (the maximum flow of water through the pipes is at most 44 litres per second) | C-14(a)(ii) |
| (b)(i) | Using the initial flow of 38, show on Figure 2 the potential increase and decrease in the flow along each arc | 2 | M1: the correct pair on SA, SB, SC, GT and HT, with reversed numbers condoned. A1: the correct pair on every arc | C-14(b)(i) |
| (b)(ii) | Use flow augmentation on Figure 2 to find the maximum flow. Paths must be shown in a table and the numbers on Figure 2 changed. A line is given for the maximum | 4 | M1: one correct path and flow. A1: two correct paths and flows. A1: at least three, with flows adding to 6. B1: states the maximum (44) | C-14(b)(ii) |
| (c) | The maximum is to be increased by replacing one pipe with a larger one. Explain which pipe should be upgraded, and deduce the effect on the maximum flow of 44 | 2 | E1: pipe BF should be upgraded. B1F: the new maximum is 2 more than their old one (46) | C-14(c) |

**This chain's own requirements**
- C-14(a)(i), (b)(ii), (c): missing units are condoned. In (a)(ii) units are needed.
- C-14(a)(ii): the report's commonest error was an answer about arcs and nodes, with no water or pipes.
- C-14(b)(i): the number along the arrow is the capacity minus the flow. The number against it is the flow.
- C-14(b)(ii): the scheme's paths are SCHT 1, SBADFGT 3, SBFGT 1 and SCBFGT 1, the last going back along BC. Other sets work. Changing the numbers on Figure 2 is asked for but has no mark of its own.
- C-14(c): AD, BF, BH and CH are all in the only minimum cut. Only BF gives a rise of 2. Each of the others gives 1.

**Other current forms.** None.

**Legacy variations.** None with these asks. L-15 and L-19 also open with a cut and what follows from it (in L-13 it is part (b)), then build the starting flow from named routes (see Legacy-only styles).

## 17. Forced flows, an impossible flow, then augment, prove, restrict a node

**Set-up.** Two separate drawn networks of pipes, each with source S, sink T, and lower and upper capacities. The first is used in (a) and (b). The second is used in (c), with three figures: the capacities, a feasible flow of 17 on its own copy, and a copy with a pair of opposite arrows on every arc. This chain rests on one question.

**First network (C-17), litres per second.** AB 3,5; AD 4,5; BE 0,1; BG 5,8; CB 1,4; CG 2,4; DE 1,5; DT 3,4; EF 2,8; FG 2,4; FT 0,7; GT 6,10; SA 3,7; SB 1,4; SC 1,3.

**Second network (C-17), litres per second, with the feasible flow of 17.** AB 4,4 (f 4); AD 1,10 (f 1); BD 3,5 (f 5); BE 4,11 (f 4); CB 3,8 (f 5); CF 6,7 (f 7); DE 1,4 (f 3); DT 0,3 (f 3); EF 2,3 (f 2); ET 5,9 (f 5); FT 4,11 (f 9); SA 2,15 (f 5); SC 5,16 (f 12).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | First network, which has a feasible flow from S to T. Explain why AD must be at its lower capacity | 1 | E1: explains it from the most that can flow into A and the least that can flow out (both 7) | C-17(a)(i) |
| (a)(ii) | First network. Explain why BE must be at its upper capacity | 1 | E1: explains it from the most that can flow into E and the least that can flow out | C-17(a)(ii) |
| (b) | First network. Explain why a flow of 11 litres per second is impossible | 1 | E1: explains it with a cut (the scheme states a minimum flow of 12 across its cut, which uses BE = 1 from (a)(ii); 12 is more than 11) | C-17(b) |
| (c)(i) | Second network, with the feasible flow of 17. Show on the third figure the potential increase and decrease in the flow along each arc | 2 | M1: a value on both arrows of every arc, with SA, SC, AB, CB and CF correct. A1: every value correct | C-17(c)(i) |
| (c)(ii) | Second network. Use flow augmentation on the third figure to find the maximum flow. Paths should be shown in a table and the numbers on the figure changed | 3 (printed as 1) | B1: one correct path and flow. B1: two correct paths and flows. B1: three or four correct paths and flows, with the maximum clearly stated in context with units (22 litres per second) | C-17(c)(ii) |
| (c)(iii) | Second network. Prove that the flow found in (c)(ii), 22, is the maximum | 1 | R1: a full proof. It has to show the cut, say its value equals the flow from (c)(ii), and conclude by the maximum flow-minimum cut theorem | C-17(c)(iii) |
| (c)(iv) | Second network. The flow through node E is now restricted to 9 litres per second. Interpret the effect on the maximum flow of 22 | 2 | R1: 7 already flows through E at first, so only 2 more can. R1: concludes that the maximum is reduced to 19 | C-17(c)(iv) |

**This chain's own requirements**
- C-17: the printed part marks add to 9 but the printed total is 11. The scheme gives (c)(ii) 3 marks and totals 11, so 3 is used here.
- C-17(a)(ii): this uses AD = 4 from (a)(i), which makes DT 3 and DE 1.
- C-17(b): the scheme's cut leaves out node F. It should be {S, A, B, C} {D, E, F, G, T}. It also uses BE = 1 from (a)(ii). The cut {S, A, B, C, D, E} {F, G, T} also gives at least 12 and needs nothing from (a).
- C-17(c)(i): the number along the arrow is the upper capacity minus the flow. The number against it is the flow minus the lower capacity. The scheme's diagram has three numbers missing (SC increase 4, DT decrease 3, FT increase 2).
- C-17(c)(ii): the scheme's paths are SADEFT 1, SCBET 3 and SADBET 1, the last going back along BD. Other sets work.
- C-17(c)(iii): the scheme's cut is {S, A, B, C, D, E} {F, T}, with value 7 + 3 + 9 + 3.
- C-17(c)(iv): DT and CF are already full, so nothing can go round E. The scheme works from the 17 at the start: 17 + 2 = 19.
- There is no examiner report for C-17 in our copy.

**Other current forms.** None.

**Legacy variations.** None with these asks. L-1(b) and L-27(b) ask why no flow is possible. L-8, L-11, L-18, L-21 and L-22 restrict a vertex. L-5, L-10, L-12, L-14, L-16 and L-17 augment with lower capacities. All are in Legacy-only styles.

---

## Legacy-only styles

No current question in our collection asks these in the same way. The number in square brackets is the mark for that part. The capacities of every network are in the [legacy exam record](exam-record-legacy.md) under the same id. "Labelling" means writing the potential increase and decrease on each arc and changing them for each path. "SCA" is printed beside some marks and never explained in our copy.

**What follows from a flow and a cut, and an impossible network**
- **L-1**: (a) [4] what follows about the maximum flow from a flow of 50 and a cut of 50, a flow of 35 and a cut of 50, and a flow of 50 and a cut of 35: E1 it is 50, E1 E1 from 35 to 50 inclusive (E1 only for strict inequalities), E1 there is an error. (b) [2] lower and upper capacities, from A to H; use one vertex to explain why no flow is possible: M1 A1 at F at least 8 flows in and at most 7 flows out.

**Read a network with a part-given flow**
- **L-3**: capacities with a circled initial flow, three of them x, y and z, in litres per second. (a) [1] capacity of one edge: B1 19. (b) [1] source: B1 E. (c) [1] sink: B1 C. (d) [3] x, y, z: B1 each for 8, 13, 39. (e) [1] value of the initial flow: B1 76. (f) [1] value of the cut through five named edges: B1 83.

**Flows along named routes, label, augment, flow, cut**
- **L-2**: pipes from A to H, litres per second. (a) [1] greatest flow along each of three named routes: B1 8, 5, 11. (b)(i) [5] take these as the initial flow and augment by labelling: M1 one correct route and flow, A1 at least one other, A1 all, M1 forward and backward flows on the diagram, A1 all correct. (b)(ii) [2] maximum and a flow: B1 33, B1 the flow. (c) [1] list the edges of a cut of the same value: B1.
- **L-7**: three warehouses, two outlets, van loads per week. (a) [2] add a super-source and super-sink with capacities: B1 for S, B1 for T. (b) [2] greatest flow along two named routes: B1 10, B1 8. (c)(i) [2] potential increases and decreases on those routes: B1 for each route, with one withheld if the arcs at S and T are not changed. (c)(ii) [4] augment: M1 two correct routes and flows, A1 all the extra flows, giving 33, M1 at least four edges changed both ways, A1 all final values. (d) [1] a cut of the same value: B1.
- **L-13**: two lakes, three reservoirs, millions of litres per hour. (a) [2] add a super-source and super-sink with capacities: M1 positions, A1 values. (b)(i) [1] value of a drawn cut: B1 40. (b)(ii) [1] what follows about the maximum: E1 at most 40. (c) [2] greatest flow along two named routes: B1 8, B1 4. (d)(i) [2] potential increases and decreases: M1 three pairs, A1 all. (d)(ii) [4] augment: M1 two or more correct flows in the table, A1 a table adding to 37, M1 at least two flows shown on the diagram, A1 final values. (e) [1] flow in one named edge at the maximum: B1 3.
- **L-15**: oil pipelines, millions of barrels per hour. (a)(i) [1] value of a drawn cut: B1 45. (a)(ii) [2] what follows about the maximum: M1 at most their value, or less than 45, A1 at most 45. (b) [2] greatest flow along three named routes: B1 one correct, B1 the other two. (c)(i) [6] augment by labelling: M1 another route, A1 its flow, A1 one more route and flow, A1 the table, giving 40, M1 potential and used flows on the network, A1 all updated values. (c)(ii) [2] maximum and a flow: B1 40, B1 the flow. (c)(iii) [2] prove it is the maximum: M1 a cut through full arcs, A1 shown to be 40 and linked to the maximum flow.
- **L-19**: corridors in a building, people per minute. (a)(i) [1] value of a drawn cut: B1 38. (a)(ii) [2] what follows about the maximum: M1 less than their cut, A1 at most 38, with nothing for "equals". (b) [2] greatest flow along two named routes: B1 9, B1 13. (c)(i) [6] augment by labelling: M1 the flows from (b) on the network, M1 A1 the first new flow, M1 A1 the second, A1 the third. (c)(ii) [2] maximum and a flow: B1 the flow, B1 37. (c)(iii) [2] a cut of the same value: M1 tries a cut through full arcs, A1 correct.
- **L-26**: two suppliers, three outlets, van loads per week. (a) [2] add a super-source and super-sink with capacities: M1 S and W, A1 all five arcs. (b) [2] greatest flow along two named routes: B1 10, B1 6. (c)(i) [6] augment: M1 starts with the two routes, M1 SCA, A1 AC, A1 SA, A1 SB, B1 the final flow. (c)(ii) [2] prove it is the maximum: M1 48, A1 a minimum cut of 48.

**Routes and labelling, then a restricted vertex**
- **L-8**: college corridors, two teaching areas to one exit, people per minute. (a) [1] value of a drawn cut: B1 91. (b) [3] greatest flow along three named routes: B1 each for 16, 18, 20. (c)(i) [5] augment by labelling: M1 one correct route and extra flow, A1 two more, with a total of at least 80, A1 all, with a total of 85, M1 at least eight pairs of forward and backward values, A1 all changed values. (c)(ii) [2] maximum and a flow: B1 85, B1 the flow. (d) [2] at most 45 can pass through one vertex; new maximum: M1 finds 4 fewer from their flow into it, A1 81.
- **L-11**: airport corridors, two gates to passport control, passengers per minute. (a) [1] name the gates (the sources): B1. (b) [1] value of a drawn cut: B1 155. (c) [2] greatest flow along two named routes: B1 17, B1 31. (d)(i) [6] augment by labelling: B1 potential increases and decreases for the two routes, M1 a new route and flow, A1 another, A1 the table, M1 tries forward and backward flows on the network, A1 all correct. (d)(ii) [2] maximum and a flow: B1 136, B1 the flow. (e) [2] at most 50 can pass through one vertex; new maximum: M1 their maximum less 3, A1 133.
- **L-18**: school corridors, two playgrounds to a hall, pupils per minute. (a) [1] name the hall (the sink): B1. (b) [1] value of a drawn cut: B1 115. (c) [2] greatest flow along two named routes: B1 25, B1 12. (d)(i) [6] augment by labelling: M1 forward and backward flows, M1 changes them, M1 routes and flows in the table, A1 one new route, A1 another, A1 all. (d)(ii) [2] maximum and a flow: B1 105, B1 the flow. (d)(iii) [2] a cut of the same value: M1 through three full arcs, A1 correct. (e) [2] at most 15 can pass through one vertex; new maximum: M1 takes off 4, A1 101.

**Start from a printed flow with upper capacities only**
- **L-4**: two reservoirs, three towns, with an initial flow of 70. (a) [2] add a supersource and supersink with weights: B1 at least 56 and 52, B1 at least 36, 26 and 28. (b)(i) [5] augment by labelling: M1 initial forward and backward flows, A1 the full diagram, M1 one path and flow, A1 at least one other, A1 all. (b)(ii) [2] maximum and a flow: B1 90, B1 the flow. (c) [2] list the edges of a cut of the same value: B1 the cut, B1 the list.
- **L-23**: capacities with the initial flow in brackets, two of them x and y. (a)(i) [1] sources: B1. (a)(ii) [1] sinks: B1. (b)(i) [1] value of the initial flow: B1 100. (b)(ii) [1] x: B1 14. (b)(iii) [1] y: B1 34. (c) [6] augment to a flow of 122: B1 122, M1 the initial diagram, M1 SCA, A1 one flow, M1 a second flow, A1 all correct. The real maximum is 124, so do not call 122 the maximum.
- **L-30**: (a) [2] find a cut of 16: M1 A1. (b)(i) [2] a printed flow of 13; find a path through only one other vertex that raises it to 14: M1 A1 SCT 1. (b)(ii) [2] a further path that raises it to 16: M1 A1 SABCT 2. (c) [1] how do you know 16 is the maximum: B1 no flow is more than any cut. (d) [3] one arc is to be enlarged to allow a flow of 19; which, and why: B1 AT, M1 it must be in the minimum cut, A1 it must also be in the cut of 17.
- **L-32**: (a)(i) [1] and (a)(ii) [1] values of two drawn cuts: B1 30, B1 25. (b) [3] four missing flows in a printed flow: M1 A1 YZ 5 and XZ 0, A1 WX 5 and SW 15. (c) [4] two paths of value 5 that can both be added: M1 A1 for each. (d) [2] how do you know there are no more paths: M1 the total is 25, A1 no flow can be more than the cut of 25.

**Lower and upper capacities, with a flow to complete and then augment**
- **L-5**: litres per second. (a) [2] value of a drawn cut: M1 three values added and one taken away, A1 39. (b)(i) [2] two missing flows in a feasible flow of 34: B1 12, B1 7. (b)(ii) [2] potential increases and decreases: M1 at least six pairs, with arrows, A1 all. (b)(iii) [4] augment: M1 one path and flow, A1 all, M1 one path changed both ways, only if the M1 in (b)(ii) was earned, A1 the network. (c)(i) [1] maximum: B1 37. (c)(ii) [2] a flow: B2, or 1 for a flow with up to two slips or a correct flow of 36. (d) [1] a cut of the same value: B1.
- **L-10**: litres per minute. (a) [2] value of a drawn cut: M1 with one slip condoned if working is shown, A1 30. (b) [2] three missing flows in a feasible flow of 24: B1 any two, B1 all. (c)(i) [2] potential increases and decreases: M1 at least six pairs, A1 all. (c)(ii) [5] augment: M1 first path and flow, A1 another, A1 all, M1 six pairs changed both ways, A1 correct. (c)(iii) [2] a flow of 28: M1 A1. (d) [1] a cut of the same value: the scheme prints two B1 codes beside a 1-mark part.
- **L-12**: litres per second. (a) [2] value of a drawn cut: M1 A1 52, with full marks for the answer alone. (b) [3] three missing flows in a feasible flow of 40: B1 each for 9, 5, 4. (c)(i) [3] potential increases and decreases: M1 at least five pairs, A1 ten pairs, A1 all. (c)(ii) [4] augment: M1 first path and flow, A1 the table, M1 changes flows both ways, A1 correct. (d) [2] a flow of 44: M1 with up to two slips, A1. (e) [2] a cut of the same value: M1 through their full arcs, A1 correct.
- **L-14**: litres per second; two arcs have the same lower and upper capacity. (a)(i) [1] value of a drawn cut: B1 44. (a)(ii) [1] what follows about the maximum: B1F at most 44. (b) [3] three missing flows in a feasible flow of 32: B1 each for 7, 10, 17. (c)(i) [2] potential increases and decreases: M1 five pairs, A1 all. (c)(ii) [5] augment: M1 one path shown on the network, A1 correct, M1 an extra flow in the table, A1 a second, A1 all. (c)(iii) [1] a flow of 39: B1.
- **L-16**: litres per second. (a) [4] four missing flows in a feasible flow of 10: B1 each for 6, 2, 7, 3. (b)(i) [6] augment: M1 initial spare and backward flows, M1 uses augmentation, A1 one flow, A1 all, M1 changes the values, only if the first M1 was earned, A1 the final position. (b)(ii) [2] maximum and a flow: B1 14, B1 the flow. (c) [2] a cut of the same value: M1 through two of their full arcs on the original network, A1 described or drawn.
- **L-17**: litres per second. (a)(i) [1] value of a drawn cut: B1 26. (a)(ii) [1] what follows about the maximum: E1F at most 26. (b) [4] four missing flows in a feasible flow of 20: B1 each for 9, 5, 4, 12. (c)(i) [2] potential increases and decreases: M1 six pairs, A1 all. (c)(ii) [5] augment: M1 A1 changes on the network, B1 first path and flow, B1 second, B1 the rest. (c)(iii) [2] a flow of 24: M1 six flows, A1 all.

**Augment from zero flow, then a cut**
- **L-20**: one-way roads, cars per 5 minutes. (a) [4] augment from zero: M1 SCA, A1 first flow, A1 second flow, B1 40. (b) [1] a cut of the same value: B1. (c) [2] which two vertices a new road should join to allow more than 50: B1 at most 50 can leave A, B1 the same at J, so join A to J.
- **L-22**: garden pipes, cm³ per second. (a) [1] sources: B1. (b) [1] sink: B1. (c) [2] value of a drawn cut: M1 the sum, A1 180. (d)(i) [4] augment from zero: M1 SCA, M1 one complete flow, A1 the final flow. (d)(ii) [1] why it is the maximum: no answer is printed. The scheme prints only these three codes for the 5 marks in (d). (e) [2] at most 20 can pass through one vertex; new maximum by inspection: M1 their maximum less 10, A1 170.
- **L-24**: drainage pipes, m³ per minute. (a) [3] values of two drawn cuts: B1 42, M1 A1 48. (b) [7] augment from zero: M1 SCA, M1 one flow, M1 a second flow, A1 the first correct, A1F the second, A1 all correct, B1 28.
- **L-27**: (a) [2] what follows from a cut of 25 and a flow of 25, and from a cut of 25 and a flow of 15: E1 25, E1 from 15 to 25 inclusive. (b) [2] lower and upper capacities; use one vertex to explain why no flow is possible: M1 at least 7 flows into F, A1 at most 5 flows out. (c)(i) [5] a second network with upper capacities only; augment from zero: M1 SCA, M1 A1 one complete flow, A1 a second, A1 all. (c)(ii) [1] a cut of the same value: B1 any cut of 17.
- **L-28**: one-way roads, cars per hour. (a) [6] augment from zero and show the final flow: M1 AB or AC started, A1 both correct, A1 BE and CG, A1 GH and EH, A1 all, B1 the final flow. (b) [2] a minimum cut of the same value: M1 A1 700. The scheme's final diagram breaks the flow rule at E and F, so do not copy it.
- **L-31**: (a) [5] augment from zero: only four A1 codes are printed, for paths adding to 14. (b) [2] a cut that confirms it: M1 A1. (c)(i) [1] show at most 6 can flow in SE: B1 from the most that can leave E. (c)(ii) [2] show that if AC is full, at most 1 can flow in SC: M1 at most 5 can pass through C, A1 so at most 1. (c)(iii) [2] deduce that AC is not full in any maximum flow: M1 A1 at most 13 could leave S, less than 14.
- **L-33**: two factories, three supermarkets, lorry loads per day. (a) [2] add a supersource and supersink with capacities: M1 the vertices, A1 the arcs. (b)(i) [1] value of a drawn cut: B1 31. (b)(ii) [2] find a lower cut: M1 A1 30. (c) [6] augment from zero to a flow of 30: M1 A1 the first path, A1 A1 A1 A1 the rest. (d) [2] how can you be sure it is the maximum: M1 all flows are at most all cuts, A1 so at most 30. (e) [3] show the supermarkets cannot each get 10: M1 BT1 must carry 10, A1 so BT2 carries nothing, A1 so at most 9 reaches T2. The scheme's last path in (c) starts from the wrong factory.
- **L-34** (the question does not say where to start): two sources. (a) [2] add a super-source with capacities: M1 S and two arcs, A1 at least 10 and 11. (b) [5] augment to a flow of 20: M1 A1 A1 A1 A1 beside five paths. (c) [3] use a cut to explain why 20 is the maximum: M1 the cut, A1 its value is 20, A1 so no flow is more than 20.
- **L-35**: (a) [4] augment from zero: M1 A1 A1 A1 beside four paths, giving 7. (b) [2] a cut that proves it is the maximum: M1 a cut of 7, A1 so the flow is the maximum.
- **L-36**: one-way roads, cars per hour. (a) [6] augment from zero and show the flow: M1 A1 A1 A1 A1 beside the paths, B1 650, with at most 3 for the final flow alone. (b) [2] a cut of the same value: M1 A1. (c) [3] a new underpass from C to T; augment by 50 and show no more is possible: B1 a path, M1 A1 a cut of 700. The scheme's paths in (a) do not add to 650, so do not copy them.

**Flows by inspection**
- **L-21**: school fire drill, three classrooms to three exits, pupils per minute. (a) [2] values of two drawn cuts: B1 330, B1 420. (b) [3] show a flow of 300: M1 A1 A1. (c)(i) [1] at most 120 can pass through I; new maximum: B1 120. (c)(ii) [2] instead, at most 120 can pass through H: M1 the most through H is 150, A1 270.
- **L-25**: ten vertices from A to J. (a) [2] values of two drawn cuts: B1 40, B1 35. (b) [2] find a flow of 30 by inspection: M1 A1. (c) [2] one arc is blocked; new maximum and a flow: M1 the flow, A1 20. (d)(i) [2] a different arc is blocked instead; new maximum and a flow: M1 the flow, A1 25. (d)(ii) [2] show this is the maximum: M1 tries a cut, A1 a correct cut, with minimum cut equal to maximum flow. The scheme's flow for (d)(i) sends 30 out of A, so do not copy it.

---

## Questions that belong to other Decision topics

These are in the DC exam packs but test another topic, so they are not in any chain here.

| Entry | Topic | What it asks | Marks |
|---|---|---|---|
| L-29 | DA graphs | (a) [3] draw a directed graph from a matrix: B1 a directed graph with one correct, B1 the loops, B1 all correct. (b) [1] explain from the matrix why it must be directed: E1 the matrix is not symmetrical. The scheme's drawing does not match the matrix, so do not copy it | 4 |

---

## To settle

These are places where current questions differ and no earlier part explains it. The papers are not dated, so the most recent one cannot decide. My suggestion is in the last column.

| No. | Chain | Where they differ | Suggested choice |
|---:|---|---|---|
| 1 | 17, marks for augmenting | The question prints 1 mark for (c)(ii). The scheme gives 3, and the total of 11 only works with 3 | 3 marks |
| 2 | 14 to 17, marks for augmenting | C-4, C-9 and C-14 give M1 A1 A1 for the paths and a separate B1 for the maximum. C-17 gives B1 B1 B1, with the maximum inside the last one | M1 A1 A1 B1 (C-4, C-9, C-14) |
| 3 | 14 to 17, units on the maximum | C-9 and C-17 need them. C-14 condones leaving them out. C-4 does not say | Ask for units in the question, and need them only then |
| 4 | 15 and 17, proving the maximum with a cut | C-9 gives 2 marks, one for the cut and one for the argument. C-17 gives 1 mark for all of it | 2 marks (C-9) |
| 5 | 8, 10, 14 and 15, drawing a supersource or supersink | C-4 gives 2 marks for both together, one for the arcs and one for the capacities. C-9 gives 2 for a supersink alone, split the same way. C-8 gives 2 for a supersink alone, but the first is for finding one sink. C-15 gives 1 for each drawing, after a separate mark for listing the nodes | One mark for directed arcs, one for capacities (C-4, C-9). Use the C-15 split only when the nodes are listed first |
| 6 | 7 and 10, "less than" instead of "less than or equal to" | C-7 condones it for the first mark but not the second. C-15 does not allow it | Need "less than or equal to" (C-15). It is the point being tested |
| 7 | 16 and 17, the first mark for potential increases and decreases | Both need five named arcs correct. C-14 condones the two numbers being reversed. C-17 does not mention it and needs a value on every arrow | Five arcs correct, with reversed numbers condoned (C-14) |
| 8 | 7, a cut with value 300 | The scheme shows one cut, but two are right | Accept both |
| 9 | 7, 15, 17 and C-2, citing the theorem | C-2(c)(i) and C-7(c) need a reference to it, C-9(c) accepts naming or explaining it, C-17(c)(iii) concludes by it | Name it and say why it applies |

Pages viewed for this file: every page of the current questions, schemes and reports, every page of the legacy questions, and every legacy scheme page. The legacy examiner reports were not opened, so nothing here rests on them.
