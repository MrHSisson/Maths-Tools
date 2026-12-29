# DE chain check (round-chains)

Fresh auditor. Checked `chains.md` and `styles.md` as they stand at commit e9a354c. Nothing in the folder was edited; nothing committed.

**Verdict: accept. No blockers. 9 discrepancies.**

## Blockers

None.

## Discrepancies

| No. | Where | What is wrong | Evidence | Suggested correction |
|---:|---|---|---|---|
| 1 | styles.md, "Fill in every earliest start and latest finish", Differences | "Three current networks have no single last activity (C-5, C-9, C-12)". There are four: C-16 ends with both J and K | C.pdf p23 (no arc leaves J or K); Cm.pdf p17 gives both a latest finish of 17 | "Four current networks ... (C-5, C-9, C-12, C-16)". Add "J and K both end the project" to chain 9's set-up, as chains 7 and 8 do |
| 2 | chains.md, L-27 | "names a trade for each, half days" reads as the unit. The table is in **days**, with some durations of 0.5 and 1.5. The answers 10 and 9⅗ in the same entry are in days | L1.pdf p42; recomputed 10 days | "13 activities from a table that names a trade for each, days (some half days)" |
| 3 | chains.md, L-29 and L-31 | A given is missing. L-29(f) says each activity needs one worker, and L-31(d) says each needs one helper. Without it, L-29(f), L-29(g), L-31(d) and L-31(e) cannot be answered | L1.pdf p44 and p47 | Add "one worker each" to L-29 and "one helper each" to L-31, as L-1 and L-20 have |
| 4 | chains.md, L-21(d) and L-23(e) | The same given, stated there as each worker being able to do any activity (L-23: on their own) in the stated time, is missing | L1.pdf p34 and p37 | Add "each worker can do any activity alone in the stated time" (L-21 says "in the stated time" but not "alone") |
| 5 | styles.md, "Judge a claim, justify a choice or criticise the model" | "No legacy question asks any of these", and the "Legacy: none" row, are false for justifying a choice. L-25(c)(ii) and L-30(e)(i) ask for justification, and L-27(f) asks for an explanation of which worker to use | L1.pdf p40, p43, p46 | "No legacy question asks for a claim to be judged or a limitation. L-25(c)(ii), L-27(f) and L-30(e)(i) ask for a choice to be justified; they are listed under Choose what to shorten" |
| 6 | chains.md, chain 5, Legacy variations | "Legacy delays are by a stated amount" is false for L-4(d): the new duration is an unknown x and the student finds its largest value. That is the closest legacy relative of C-1(b), because both compare an unstated rise with the float | L1.pdf p7; L1m.pdf p8 (x ≤ 10) | "Most legacy delays are by a stated amount; L-4(d) has an unknown duration and asks how long it can be" |
| 7 | styles.md, "Choose what to shorten", Shared | "Only a critical activity can help" holds for the first cut only. When several activities may be cut, one that was not critical can have to be cut too. In L-25, A and J start with a float of 1, and 24 weeks cannot be reached without cutting J | Exhaustive search of every allowed set of cuts: least time 24; cheapest A1, B2, J1, K1 at £91 000; next A0, B2, J2, K1 at £94 000 | "A cut helps only while the activity is critical. After one cut another path may become critical, and then it must be cut as well" |
| 8 | chains.md, Warnings, "Wrong or missing in the printed networks" | L-27 is listed for the latest finish of K only. The scheme's network also shows no arc out of J: J to K and J to L are both missing | L1m.pdf p50 at 300 dpi. Table on L1.pdf p42 has K after F and J, L after I and J | "L-27 (LF of K; no arcs from J to K or J to L)" |
| 9 | chains.md, L-27(f) and L-30(d) | Mark codes tidied without saying so. The last mark of L-27(f) has only "cao" printed, not A1. L-30(d) prints "B1" and then "B1B2" against a total of 2, and the entry gives no codes | L1m.pdf p51 and p56 | L-27(f): "cao (no code printed)". L-30(d): "codes printed B1, then B1B2, for 2 marks" |

Two optional notes, not findings:
- The reversed arrows and the missing K to M arc in L-18 are in the **question's** diagram too (L1.pdf p31), not only the scheme's. The warning sits under "before using a legacy scheme".
- To settle 4 could add that C-3 and C-14 excuse missing arrows, while C-12's scheme does not mention them. C-14's method mark says 4 connections, C-3's says 4 *correct* connections.

## "To settle" items

| No. | Real? | Checked against |
|---:|---|---|
| 1 | Yes | Paper prints 2 (total 3); scheme gives M1 B1 A1 (total 4); report says "full 3 marks". C-6 and C-7 are swapped in the scheme and report, as stated |
| 2 | Yes | The C-14 scheme requires a critical path along the bottom; its report says it is not necessary; the C-4 scheme does not ask for it |
| 3 | Yes | 3 marks in C-1, C-5, C-9, C-14; 2 marks in C-2, C-7, C-15, C-16 |
| 4 | Yes | Method marks as stated. Only C-12 follows ES through into LF |
| 5 | Yes | 3 marks against 2; C-14 condones floats for M1; C-4's report lists ideas from floats as a loss |
| 6 | Yes | C-9's R1 needs only J's effect; C-16's second M1 compares each critical activity |
| 7 | Yes | 25 − 19 = 6 gives 6:36; 23 − 19 = 4 gives 6:34. The scheme's A1 is correct answer only |

The suggestions follow from the pages. I found no further clash that needs a decision.

## What was confirmed

- **Current chains 1 to 16:** every part, its order, givens, ask, marks and mark code match the paper and scheme. No condition was found that the scheme does not state. Every network, table, worker number and printed time was read from the page image and recomputed: times, floats, critical paths and histogram heights all agree.
- **Recomputed claims:** C-1 float of E 4; C-6 effect of doubling G; C-7 47 weeks without F; C-9 only J saves 2; C-12 42 weeks; C-16 E 14, B 15, H 15, K 16.
- **Limited workers, by exhaustive search:** C-4 96 days (4 workers); C-14 66 days (2), and overlapping A with B gives 68 at best, so the chain's reason is sound. L-1 34, L-3 23, L-5 30, L-9 27, L-11 26, L-15 27, L-20 28, L-21 31, L-23 31, L-26 57, L-28 30, L-29 19, L-31 48 with 2 and 47 with 3, L-32 14, L-33 10. All agree.
- **C-17:** correctly listed under Networks; tree and 6500 m right.
- **Legacy entries:** all 33 placed exactly once (L-11 in chain 16, 32 in Legacy-only styles). Part marks in every entry add up to the printed total. Asks, answers and mark splits match except as listed above.
- **Warnings:** L-25 (scheme's cuts leave 25 weeks), L-5(d), L-28(c), L-32(f)(ii), and the other network and chart defects are real.
- **Groupings:** reasonable. L-11 fits chain 16, and its differences are stated.
- **styles.md:** the parts of each question add up to its paper total, and no part is listed twice (C-17 is left out, as intended). Table entries match their asks.
- **Creep:** no general marking rule and no count across chains, apart from the wrong count in discrepancy 1.
- **Scope label:** DE5 and DE6 are on the A-level page and not on the AS pages, so "A level only (J)" is right.

## Coverage

Viewed as images: all of C.pdf (24), Cm.pdf (21), L1.pdf (49), L1m.pdf (69), spec.pdf (1), AS.pdf (2). Pages were viewed at about 100 dpi; the L-20 question network and the L-18 and L-27 scheme networks were zoomed.

Not done: the four textbook chapters were not opened. The rest of the folder (roadmap, catalogues, cases, exam records) was not checked. Small printed Gantt charts were judged by eye, not measured. The other audit reports and the correction register were not opened.
