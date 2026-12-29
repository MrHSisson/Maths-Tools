# DE Critical path analysis: exam chains

Status: built by one agent from the page images of every question, scheme and report page; checked once by another agent (no blocker, 9 discrepancies, applied; those fixes checked later). No person has approved it.

- A chain is what one real question did: its parts in order, with their marks. Every chain here rests on **one** current question, because no two current questions share the same asks. Where a wider grouping was possible, the narrower one was taken.
- Marks are guide marks taken from the papers. They are not backed by the exam board.
- Current questions set the parts, the order and the marks. Legacy questions only add variations.
- "What each mark is for" gives only what that question's scheme awards, in our own words. It is not a general rule for other questions. Letters are as printed: M method, A accuracy, B stand-alone, E explanation, R reasoning, F follow through.
- No question prints a series, year or level. "A level only" is our judgement (J), from the specification: Gantt charts, histograms and levelling (DE5, DE6) are not in the AS.
- `C4<A,B` means activity C, duration 4, immediately after A and B. No `<` means nothing comes before it. ES is the earliest start and LF the latest finish. `A 0/7` means ES 0, LF 7. Float is LF − ES − duration.
- Boxes have the letter on top and ES, duration, LF below. Any other layout is said in the chain.
- C-17 is a Networks question. It has no chain here and is listed [near the end](#questions-that-belong-to-other-decision-topics).

## Contents

| Chain | Set-up | Current | Legacy | Total marks |
|---|---|---|---|---:|
| 1. Missing values in a small network | Part-filled boxes, circle one | C-10 | none | 2 |
| 2. Duration of an activity on a critical path | Part-filled boxes, circle one | C-13 | none | 1 |
| 3. Which statement is always true? | Tick one of four | C-11 | none | 1 |
| 4. Which histogram is correctly levelled? | Histogram given, tick one of four | C-8 | none | 1 |
| 5. Times, then a possible delay to one activity | Drawn network | C-1 | none | 5 |
| 6. Critical path, then the effect of doubling one duration | Completed network | C-6 | none | 3 (scheme 4) |
| 7. Times, completion time, critical activities, judge a claim | Drawn network | C-5 | none | 7 |
| 8. Times, critical activities, choose one activity to shorten by a fixed amount | Drawn network | C-9 | none | 6 |
| 9. Times, cut one activity to a fixed length, a limitation | Drawn network | C-16 | none | 7 |
| 10. Times, one float, Gantt chart | Drawn network | C-2 | none | 6 |
| 11. Times, critical path, Gantt chart, one activity removed | Drawn network | C-7 | none | 8 |
| 12. Build the network with times, judge a completion claim | Table | C-3 | none | 6 |
| 13. Build the network with times, then lengthen one activity | Table | C-12 | none | 6 |
| 14. Table from a network, times, first task, clock times, a second set of tasks | Part-filled table and drawn network | C-15 | none | 9 |
| 15. Critical path, histogram, limited workers | Completed network with workers | C-4 | none | 7 |
| 16. Build the network, times, critical paths, histogram, effect of limited workers | Table | C-14 | L-11 | 10 |

---

## 1. Missing values in a small network

**Set-up.** Three activities in part-filled boxes. A and B both come immediately before C. This chain rests on one question.

**Boxes (C-10).** A: ES 0, duration 5, LF y. B: ES 0, duration 7, LF z. C: ES x, duration 8, LF 15.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Boxes above. Circle the value of x from 5, 7, 8, 12 | 1 | B1: 7 | C-10(a) |
| (b) | Boxes above. Circle the value of y from 5, 7, 8, 15 | 1 | B1: 7 | C-10(b) |

**This chain's own requirements**
- Each part is a circle question, so the choice is the whole answer.
- z is printed in B's box but nothing asks for it (it is 7).
- There is no examiner report for this question in our copy.

**Other current forms.** None.

**Legacy variations.** None that match. L-3(a) asks for three unknown box values without options (see Legacy-only styles).

---

## 2. Duration of an activity on a critical path

**Set-up.** Three activities in a line, A then B then C, stated to be part of the critical path. This chain rests on one question.

**Boxes (C-13).** A: 0, 10, 10. B: 10, d, 20. C: 20, 30, 50 (ES, duration, LF).

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Boxes above; A, B, C is part of the critical path. Circle the statement about d from 0 < d < 10, d = 10, 10 < d < 20, d = 20 | 1 | B1: d = 10 | C-13 |

**This chain's own requirements**
- The stated critical path matters: without it the boxes would only show that d is at most 10.

**Other current forms.** None.

**Legacy variations.** None.

---

## 3. Which statement is always true?

**Set-up.** Four statements about activity networks and no diagram. This chain rests on one question.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Tick the statement that is always true: every network has exactly one critical path; every critical activity has a non-zero float; the first activity on a critical path has ES zero; a delay to a critical activity may not delay the project | 1 | B1: the third | C-11 |

**This chain's own requirements**
- The tick is the whole answer.
- There is no examiner report for this question in our copy.

**Other current forms.** None.

**Legacy variations.** None.

---

## 4. Which histogram is correctly levelled?

**Set-up.** A resource histogram with every activity at its earliest start, then four candidate histograms two workers high. No precedence table is given. A level only (J). This chain rests on one question.

**Histogram (C-8).** Twelve activities, one worker each, weeks from start to finish: A 0–10, B 0–5, C 0–5, D 10–20, E 10–17, F 10–15, G 20–30, H 20–25, I 30–40, J 30–40, K 30–40, L 40–45. The critical path is ADGJL.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| whole | Histogram above; only two workers are available. Tick the correctly levelled histogram out of four | 1 | B1: the second option (it finishes at 50 weeks) | C-8 |

**This chain's own requirements**
- The wrong options fail in two ways. Options 1 and 4 swap the durations of E and F. Options 3 and 4 start K at 27, before its earliest start of 30.
- The report says students were caught by option 3, the shortest, which breaks the order of the activities.

**Other current forms.** None.

**Legacy variations.** None.

---

## 5. Times, then a possible delay to one activity

**Set-up.** A drawn network of 10 activities, in days. ES 0 is printed for A and B. This chain rests on one question.

**Network (C-1).** `A3; B2; C4<A; D3<A,B; E5<A,C,D; F10<D; G2<C,E; H4<D,E,F; I3<F; J2<G,H,I`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network above. Fill in every ES and LF | 3 | M1: ES right for C, D, E and F. A1: every ES. B1: every LF. The project takes 22 days | C-1(a) |
| (b) | Network above. The duration of E will go up by as much as 7 days. Explain whether the minimum completion time goes up | 2 | M1: the float of E is 4 (may be implied by "5 or more", "4 or fewer", or a possible rise of up to 3 days). R1: a rise of 5 or more days increases the completion time, or a rise of 4 or fewer does not | C-1(b) |

**This chain's own requirements**
- C-1(b): the answer depends on the size of the rise. A bare yes or no does not earn R1.
- The report says wrong LFs were the main loss in (a), and that many found the float in (b) but struggled to use it.

**Other current forms.** None.

**Legacy variations.** None that match. Most legacy delays are by a stated amount; L-4(d) has an unknown duration and asks how large it can be with the project time unchanged (see Legacy-only styles).

---

## 6. Critical path, then the effect of doubling one duration

**Set-up.** A network of 11 activities, in days, with every ES and LF printed. This chain rests on one question.

**Network (C-6).** `A7; B6; C5; D8<A,B; E3<D; F6<B; G4<B,C; H2<E; I3<F,G; J5<G; K10<H,I,J`

**Printed times (C-6).** A 0/7, B 0/7, C 0/11, D 7/15, E 15/18, F 6/17, G 6/15, H 18/20, I 12/20, J 10/20, K 20/30.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network and times above. Write down the critical path | 1 | B1: ADEHK and no other | C-6(a) |
| (b) | Network and times above. The duration of G is doubled, from 4 to 8. Deduce the effect, if any, on the ES and LF of each of I, J and K | 2 on the paper, 3 in the scheme | M1: works out the effect on the ES of I and of J, or says that G is still not critical (may be implied by the A1). B1: says outright that the ES and LF of K do not change. A1: the ES of I and of J become 14, and their LFs do not change | C-6(b) |

**This chain's own requirements**
- C-6(b): the paper prints 2 marks. The scheme awards 3, and the report speaks of the full 3 marks (see To settle, 1).
- C-6(b): each of I, J and K needs a statement for ES and for LF, including the ones that do not change. The report says bullets or a small table worked best, and that vague answers lost marks.
- The scheme and report number this question 7, and chain 11's question 6. The paper has them the other way round.

**Other current forms.** None.

**Legacy variations.** None that match. L-8(d) and L-12(d) ask for the effect of a longer activity on earliest starts, after a cascade diagram.

---

## 7. Times, completion time, critical activities, judge a claim

**Set-up.** A drawn network of 10 activities, in days, with no times filled in. Three activities (H, I, J) end the project; there is no single last box. This chain rests on one question.

**Network (C-5).** `A12; B6; C8<A; D4<A,B; E8<B; F10<C,D; G12<D,E; H6<F; I4<F,G; J8<G`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above. Fill in every ES and LF | 3 | M1: ES right for H or for J. A1: every ES. B1: every LF (an added end activity of zero length is condoned) | C-5(a)(i) |
| (a)(ii) | Network above. Write down the minimum completion time | 1 | B1F: 36 days, following through (units may be missing) | C-5(a)(ii) |
| (b) | Network above. Write down the critical activities | 1 | B1: A, C, D, F, G, H, J and no others | C-5(b) |
| (c)(i) | Network above. The claim is that the minimum completion time of any project is the sum of the durations of its critical activities. Show that it fails for this project | 1 | E1: the sum, 60, compared with 36 | C-5(c)(i) |
| (c)(ii) | The claim in (c)(i). Describe a situation in which it is true | 1 | E1: all the critical activities lie on a single critical path | C-5(c)(ii) |

**This chain's own requirements**
- C-5(b) asks for activities, not paths. There are two paths, ACFH and ADGJ.
- C-5(c)(i): both numbers are needed. The report says usually only one was given.
- C-5(c)(ii): the report says the usual failures were a situation where the claim is false, or a confused description.

**Other current forms.** None.

**Legacy variations.** None.

---

## 8. Times, critical activities, choose one activity to shorten by a fixed amount

**Set-up.** A drawn network of 13 activities, in weeks. ES 0 is printed for A, B and C. L and M both end the project. This chain rests on one question.

**Network (C-9).** `A4; B6; C5; D5<A,B; E4<B; F5<B,C; G4<D,E; H5<E,F; I6<G; J7<G,H; K5<H; L5<I,J; M4<J,K`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above. Fill in every ES and LF | 3 | M1: ES right for E, G and H. A1: every ES. B1: every LF (an added end activity is condoned). The project takes 28 weeks | C-9(a)(i) |
| (a)(ii) | Network above. Write down the critical activities | 1 | B1: B, F, H, J, L and no others | C-9(a)(ii) |
| (b) | Network above. The duration of one activity can be cut by 2 weeks. Which activity gives the largest cut in the completion time? Give a reason | 2 | M1: J. R1: cutting J by 2 weeks cuts the project by 2 weeks (28 to 26) | C-9(b) |

**This chain's own requirements**
- C-9(b): the scheme's R1 needs only the effect of J. The report says fewer than half explained that every other activity saves at most 1 week (see To settle, 6).
- C-9(a)(i): the report says the best answers added an end activity.

**Other current forms.** Chain 9 cuts one activity to a fixed length instead, gives 3 marks for the choice, and needs a comparison.

**Legacy variations.** None that match. L-25, L-27 and L-30 speed up a project under costs or by adding a worker.

---

## 9. Times, cut one activity to a fixed length, a limitation

**Set-up.** A drawn network of 11 activities for a building project, in hours, with no times filled in. J and K both end the project. This chain rests on one question.

**Network (C-16).** `A5; B4; C2; D3<A,B; E4<B,C; F4<C; G3<D; H6<E; I4<E,F; J2<G,H; K3<H,I`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network above. Fill in every ES and LF | 2 | B1: every ES. B1: every LF. The project takes 17 hours | C-16(a) |
| (b) | Network above. The duration of one activity can be cut to 1 hour. Which one should be chosen to make the completion time as short as possible? Give a reason | 3 | M1: works out the effect of cutting one activity. M1: compares the effect for each critical activity. R1: E, from correct reasoning (E gives 14 hours, B 15, H 15, K 16) | C-16(b) |
| (c) | The network models a building project. State one limitation and explain how it affects the project | 2 | B1: a limitation in context. E1: how it affects the time or the money (for example, moving between activities is ignored, which would delay later ones) | C-16(c) |

**This chain's own requirements**
- C-16(b): each activity is cut *to* 1 hour, not *by* 1 hour. The critical path BEHK is never asked for, but the comparison needs it.
- C-16(c): the question's wording puts the limitation in the project. A limitation of the network as a model seems meant (J).
- There is no examiner report for this question in our copy.

**Other current forms.** Chain 8 cuts one activity by a fixed amount, for 2 marks.

**Legacy variations.** None that match. No legacy question asks for a limitation.

---

## 10. Times, one float, Gantt chart

**Set-up.** A drawn network of 10 activities, in days. ES 0 is printed for A and B. A blank Gantt grid runs from 0 to 40 days. Part (b) is A level only (J). This chain rests on one question.

**Network (C-2).** `A6; B8; C14<A; D16<A,B; E12<B; F8<C; G8<C,D; H6<D,E; I8<E; J3<F,G,H,I`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above. Fill in every ES and LF | 2 | B1: every ES. B1: every LF. The project takes 35 days | C-2(a)(i) |
| (a)(ii) | Network above. Write down the float of F | 1 | B1: 4 days (units may be missing) | C-2(a)(ii) |
| (b) | Network above. Every activity starts as early as possible. Draw a Gantt chart on the grid | 3 | M1: all 10 activities shown and labelled. A1: the 4 critical activities (B, D, G, J) right, on separate rows or all on one row. A1: fully correct, with every float shown | C-2(b) |

**This chain's own requirements**
- C-2(b): the last mark needs floats: A 2, C 4, E 4, F 4, H 2, I 4.
- The report says the main loss in (b) was a chart like a histogram with no floats.

**Other current forms.** Chain 11 has the same three asks in its first three parts, but wants the critical path instead of a float, and then removes an activity.

**Legacy variations.** None that match. L-6 and L-16 ask for floats and a cascade diagram, but with latest starts.

---

## 11. Times, critical path, Gantt chart, one activity removed

**Set-up.** A drawn network of 11 activities, in weeks. ES 0 is printed for A, B and C. A blank Gantt grid runs from 0 to 60 weeks. Part (b) is A level only (J). This chain rests on one question.

**Network (C-7).** `A12; B17; C16; D11<A,B; E12<B,C; F7<D,E; G5<D,E; H6<F,G; I8<F,G; J9<F,G; K4<H,I,J`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Network above. Fill in every ES and LF | 2 | B1: every ES. B1: every LF. The project takes 49 weeks | C-7(a)(i) |
| (a)(ii) | Network above. Write down the critical path | 1 | B1: BEFJK | C-7(a)(ii) |
| (b) | Network above. Every activity starts as early as possible. Draw a Gantt chart on the grid | 3 | M1: all 11 activities shown and labelled. A1: the 5 critical activities right, on separate rows or all on one row. A1: fully correct, with every label and float (a float of 5 for A is condoned if its LF was given as 17) | C-7(b) |
| (c) | Network above. F is no longer needed. Explain the effect on the minimum completion time | 2 | B1: G becomes critical, or H, I and J start 2 weeks earlier (may be implied by an ES of 34). B1: the time falls by 2 weeks, or to 47 weeks | C-7(c) |

**This chain's own requirements**
- C-7(a)(i): A's LF is 18, not 17. The report names this as the most common loss.
- C-7(b): the floats are A 6, C 1, D 1, G 2, H 3, I 1. Missing floats were the most common loss.
- C-7(c): G was alongside F, so the saving is 2 weeks, not the 7 weeks F took. The report says the right new time without enough explanation scored one mark.
- The scheme and report number this question 6.

**Other current forms.** Chain 10 starts in the same way but asks for one float and stops after the chart.

**Legacy variations.** None that match. L-8 and L-12 give the same first parts, but an activity takes longer instead of being removed.

---

## 12. Build the network with times, judge a completion claim

**Set-up.** A table of 10 building activities with durations in days and immediate predecessors. The boxes for A and B are drawn. A manager runs the project with a team of builders, whose number is not given. This chain rests on one question.

**Table (C-3).** `A1; B1; C10<A; D2<A; E5<B,D; F6<E; G1<E; H1<F; I2<F; J4<C,G,H,I`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above. Draw the activity network, with every ES and LF | 4 | M1: at least 9 activities and at least 4 correct connections. A1: the whole network right (arrows may be missing). A1: every ES, on the correct network. A1: every LF. The project takes 20 days | C-3(a) |
| (b) | Table above. The manager claims that the project can be finished in 20 days. Comment on the claim | 2 | E1F: compares their minimum time with 20 and comments. E1: a reason why the claim may fail, or the condition it needs (activities can run at the same time, there are enough builders, or no critical activity A, D, E, F, I, J is delayed) | C-3(b) |

**This chain's own requirements**
- C-3(b): 20 days is exactly the minimum, so agreeing with the claim is only half the answer. The report says very few got both marks.

**Other current forms.** Chain 13 builds a network with times for the same 4 marks, split differently.

**Legacy variations.** None that match.

---

## 13. Build the network with times, then lengthen one activity

**Set-up.** A table of 12 activities with durations in weeks and immediate predecessors. A key shows the box layout. No boxes are drawn. This chain rests on one question.

**Table (C-12).** `A10; B5; C12<B; D8<A; E4<C,D; F3<C,D; G7<C,D; H8<E,F; I6<G; J15<G; K5<H,I; L4<K`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Table above. Draw the activity network, with every ES and LF | 4 | M1: A to G with correct arcs. A1: every activity and arc (an added end activity of zero length is condoned). B1: every ES, on the correct network. B1F: every LF, following through their ES. The project takes 40 weeks | C-12(a) |
| (b) | Table above. The duration of C goes up by 3 weeks. Find the new minimum completion time | 2 | M1: uses the float of C (1 week) or changes their network (may be implied by 42). A1F: 42 weeks, following through their 40 (units may be missing) | C-12(b) |

**This chain's own requirements**
- C-12(b): the project grows by 2 weeks, not 3, because C has a float of 1.
- There are two critical paths, ADGJ and ADGIKL. Neither is asked for.
- There is no examiner report for this question in our copy.

**Other current forms.** Chain 12 has the same first part.

**Legacy variations.** None joined. L-10 is the closest: it completes a part-drawn network, asks for the time and the critical path, then lengthens an activity. Its extra part and its asks about later starts keep it separate.

---

## 14. Table from a network, times, first task, clock times, a second set of tasks

**Set-up.** Preparing a meal, in minutes, starting at 6:30 pm. A drawn network and a table with four predecessor cells blank. This chain rests on one question.

**Network (C-15).** `A1; B18<A; C1<B; D10; E12<D; F1<C,E; G4; H12<G; I2<F,H`. A weigh the rice, B cook it, C drain it, D chop vegetables, E fry them, F combine rice and vegetables, G prepare a sauce, H boil it, I serve. The table leaves blank the predecessors of E, F, H and I.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Drawn network above. Complete the immediate predecessors in the table | 1 | B1: E after D; F after C and E; H after G; I after F and H | C-15(a)(i) |
| (a)(ii) | Network above. Fill in every ES and LF | 2 | B1: every ES. B1: every LF. The meal takes 25 minutes | C-15(a)(ii) |
| (b)(i) | Network above. Which activity must be started first so that the meal is served as early as possible? Fully justify the answer | 2 | B1F: D, from their network (follow through only for A, D or G). E1F: it is critical, or has zero float | C-15(b)(i) |
| (b)(ii) | Network above, starting at 6:30 pm. Find the earliest time the meal can be finished | 1 | B1F: 6:55 pm, which is 6:30 pm plus their minimum time (pm or the like must be shown) | C-15(b)(ii) |
| (c)(i) | Spring rolls are added: 15 seconds to switch on the oven, 10 minutes for it to heat, 15 seconds to load it, 8 minutes to cook, 30 seconds to move the spring rolls to a dish. J is switch on and heat, K is load and cook, L is move. Complete the durations and immediate predecessors | 1 | B1: J 10.25 minutes, none; K 8.25 minutes, after J; L 0.5 minutes, after K (seconds are condoned) | C-15(c)(i) |
| (c)(ii) | Network above, starting at 6:30 pm, and J, K, L from (c)(i). Find the latest time to switch on the oven so that the rolls are served with the meal | 2 | M1: their minimum time and 19 minutes, in consistent units. A1: 6:36, correct answer only (pm may be missing) | C-15(c)(ii) |

**This chain's own requirements**
- C-15(b)(ii) must show pm; C-15(c)(ii) need not.
- C-15(c)(ii): 6:36 comes from 25 − 19 = 6, so the rolls are ready when serving **ends**. Counting to when serving starts (23 minutes) gives 6:34, which the scheme does not accept (see To settle, 7).
- The report says some gave a length of time where a clock time was needed.

**Other current forms.** None.

**Legacy variations.** None that match. L-1, L-14 and L-23 also complete a table from a network, then go on differently.

---

## 15. Critical path, histogram, limited workers

**Set-up.** A network of 11 activities, in days, with every ES, LF and number of workers printed. Two blank histogram grids: 0 to 100 days and 8 workers high, then 0 to 100 days and 4 workers high. Parts (b) and (c) are A level only (J). This chain rests on one question.

**Network (C-4).** `A8; B10; C8; D14<A,B; E10<B,C; F16<D; G16<D,E; H18<E; I12<F,G; J14<G,H; K6<I,J`

**Workers (C-4).** A 3, B 2, C 1, D 3, E 2, F 3, G 1, H 2, I 1, J 3, K 4.

**Printed times (C-4).** A 0/10, B 0/10, C 0/12, D 10/24, E 10/22, F 24/42, G 24/40, H 20/40, I 40/54, J 40/54, K 54/60.

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a) | Network and times above. Write down the critical path | 1 | B1: BDGJK and no other | C-4(a) |
| (b) | Network, times and workers above. The project is to take the minimum time, with every activity at its earliest start. Draw a resource histogram on the first grid | 3 | M1: at least 10 labelled activities. A1: A to E right. A1: fully correct (heights 6 for days 0–8, 2 to day 10, 5 to 24, 6 to 38, 4 to 52, 3 to 54, 4 to 60) | C-4(b) |
| (c) | Network and workers above. Only four workers are available. Use the second grid to find the minimum completion time | 3 | M1: a histogram in which A, B and C are not all on at once. A1: a fully correct, labelled, levelled histogram. A1: 96 days (units may be missing) | C-4(c) |

**This chain's own requirements**
- C-4(c): the scheme shows one arrangement. Others also take 96 days, for example A with C from day 0, then B on days 8–18. The scheme says nothing about them.
- The report says marks were lost in (b) for overhanging blocks, for ideas from floats, and for wrong start or finish times.

**Other current forms.** Chain 16 builds the network first and gives 2 marks for the histogram.

**Legacy variations.** None that match. L-5 and L-9 start from a network with no times and ask for the extra time.

---

## 16. Build the network, times, critical paths, histogram, effect of limited workers

**Set-up.** A table of 12 activities with durations in days and immediate predecessors. Each activity needs one team member. The boxes for A, B and C are drawn. Two blank histogram grids run from 0 to 75 days. Part (c) is A level only (J). This chain rests on one current question.

**Table (C-14).** `A7; B6; C15; D9<A,B; E8<D; F6<C,D; G7<C; H14<E; I17<F,G; J9<H,I; K8<I; L12<J,K`

| Part | What is asked, and what is given | Marks | What each mark is for | Source |
|---|---|---:|---|---|
| (a)(i) | Table above. Draw the activity network | 2 | M1: at least 10 labelled activities and 4 connections. A1: fully correct (arrows may be missing) | C-14(a)(i) |
| (a)(ii) | Table above. Fill in every ES and LF | 3 | M1: ES right for E, F and G. A1: every ES. B1: every LF. The project takes 60 days | C-14(a)(ii) |
| (b) | Table above. Write down the critical path or paths | 1 | B1: ADFIJL and CGIJL and no others | C-14(b) |
| (c)(i) | Table above, one team member per activity. The project is to take the minimum time, with every activity at its earliest start. Draw a resource histogram | 2 | M1: a consistent vertical scale, at least 10 labelled regions and a correct critical path along the bottom (floats are condoned, overhangs are not). A1: correct (heights 3 for days 0–6, 2 to day 16, 3 to 22, 2 to 38, 1 to 39, 2 to 47, 1 to 60) | C-14(c)(i) |
| (c)(ii) | Table above, one team member per activity. Two team members are assigned to the project. Explain the effect on the minimum completion time. A second grid may be used | 2 | M1: A and B cannot be done together (may be implied by the second grid or by a rise of 6 days). R1: the time goes up to 66 days | C-14(c)(ii) |

**This chain's own requirements**
- C-14(b): the question allows for more than one path. The report says slips in (a)(ii) led to one or three.
- C-14(c)(i): the scheme wants a critical path along the bottom, but the report calls that good practice and not necessary (see To settle, 2).
- C-14(c)(ii): the paper does not say "only" two. The scheme reads it that way. A new version should say "only".
- C-14(c)(ii): A and B cannot run together because C must also run. Other 66-day arrangements exist.

**Other current forms.** None.

**Legacy variations**
- **L-11** (15 marks): 9 activities, days, `A3; B8<A; C7<A; D8<B,C; E10<C; F3<C; G3<D,E; H6<F; I2<G,H`, workers A 5, B 2, C 3, D 4, E 2, F 3, G 4, H 1, I 3; boxes A to F drawn. (a) [2] complete the network: M1 G, H and I placed, A1 the arcs with arrows. (b) [4] ES and LF: M1 A1 for each pass, with one slip followed through in each. (c) [2] critical path and minimum time: B1 ACEGI, B1 25. (d) [4] histogram at earliest starts, activities named: B1 their critical activities, B1 days 0–10, B1 days 10–11, B1 all right and labelled. (e) [3] only 7 workers: explain why the project overruns, say which activities are delayed, and give the least extra time: M1 the problem (F, or day 11), A1 D delayed by 2 then G and I by 1, B1 1 day.
- L-11 differs in three ways: activities need different numbers of workers, the critical path comes with the time, and the last part asks which activities are delayed.
- L-15 is close but also asks for every float, so it is in Legacy-only styles.

---

## Legacy-only styles

These 32 legacy questions do not match a current chain. They show other things that have been asked. **They do not change the wording, order or marks of any current chain.** Each question appears once, under the feature that sets it apart. Networks and full working are in the [legacy record](exam-record-legacy.md). Marks are in square brackets. "Passes" means filling in every ES and LF. Codes are as printed; "−1 each error" is the scheme's own deduction.

### Unknown values

- **L-3** (14): 10 activities, days, with workers, some boxes filled. (a) [3] three unknown box values: B1 each for 4, 12, 13. (b) [2] critical paths: M1 one of BDHJ, CEIJ, A1 the other and no more. (c) [2] activity with the largest float, and the float: B1 G, B1 3. (d) [5] histogram, earliest starts, activities named: M1 one of their critical paths, A1 both, M1 one more activity, A1 two, A1 all; an A1 is lost if activities are unclear, and another for holes. (e) [2] only 9 workers: B1 J now starts at 22, B1 5 extra days.
- **L-4** (14): 14 activities, days. (a) [4] passes: M1 A1 each, one slip condoned. (b) [3] critical paths and time: M1 one of BEGKN, DFILN, A1 the other and no more, B1 21. (c) [5] cascade diagram, earliest starts: M1 one of their critical paths, A1 all critical activities, M1 three others, A1 three with slack, A1 all five with slack. (d) [2] J now takes x days, x ≥ 3, and the project time is unchanged; find another inequality for x: M1 uses the latest finish less the earliest start of J, A1 x ≤ 10. The bare answer scores both; x < 11 is condoned.

### Latest starts instead of earliest

- **L-6** (13): 12 activities, days. (a) [4] passes: M1 A1 each, one slip condoned. (b) [3] critical paths and time: B1 one of ADHKL, CFIKL, B1 the other and no more, B1 19. (c) [2] activity with the greatest float and its value: M1 theirs, A1 G and 3. (d) [4] cascade diagram, **latest** starts: M1 one of their critical paths, A1 all critical activities, M1 three of B, E, G, J, A1 all with slack.
- **L-7** (13): 10 activities, days, with workers. (a) [2, 2] passes: M1 A1 each. (b) [1] float of G: B1ft 3. (c) [3] critical paths and time: B1 one of AEHJ, CFHJ, B1 the other and no more, B1 17, stated. (d) [5] histogram, **latest** starts, activities named: M1 one of their critical paths, A1 all critical activities, M1 one of B, D, G, I, A1 two, A1 all with no slack shown.
- **L-16** (14): 9 activities from a table, days. (a) [3] complete the network: M1 an attempt, A1 up to two slips, A1 right. (b), (c) [2, 2] passes: M1 A1 each. (d) [1] critical path: B1 ABEHI. (e) [2] float of each non-critical activity: M1 one, A1 all (C 4, D 2, F 3, G 3). (f) [4] cascade diagram, **latest** starts: B1ft their critical path, M1 one other activity, A1 two, A1 all.
- **L-23** (13): 10 activities, hours. (a) [2] precedence table from the network: B2, −1 each error. (b) [4] passes: M1 A1 each. (c) [1] critical activities: B1 all except E. (d) [4] Gantt diagram, **latest** starts: M1 A3F, −1 each error. (e) [2] two workers, each able to do any activity on their own in the stated time: M1 the problem is at D, E and F, A1 an overrun of 1 hour.

### Activities that take longer or start later

- **L-2** (9): 12 activities, hours. (a) [4] passes: M1 A1 each. (b) [1] critical path: B1 CDGIJ. (c) [1] float of E: B1ft 6. (d) [3] H and K each overrun by 10 hours; new minimum time: E1 H causes a delay of 4, B1 K a further 5, B1 51. The bare 51 scores 3.
- **L-8** (13): 12 activities, days. (a) [4] passes: M1 A1 each, one slip followed through. (b) [3] critical paths and time: M1 one of AEHKL, BFHKL, A1 the other and no more, B1 21. (c) [3] cascade diagram, earliest starts: B1 critical activities, M1 four of the other five, A1 all with slack. (d)(i) [2] I now takes 9 days; effect on the earliest starts of K and L: B1 K 17, B1 L 22 (a delay of 3 accepted for each). (d)(ii) [1] delay to the project: B1 3 days.
- **L-10** (12): 11 activities from a table, days, part drawn. (a) [3] complete the network: M1 three more activities, A1 up to two slips, A1 right. (b) [2, 2] passes: M1 A1 each. (c) [2] time and critical path: B1 22, stated, B1 BEGHIK. (d)(i) [2] F takes 4 days longer; new earliest starts of H and I: M1 their start of F plus 6, A1 15 and 16. (d)(ii) [1] least delay to the project: B1 2 days.
- **L-12** (12): 11 activities, days. (a) [4] passes: M1 A1 each, up to two errors followed through. (b) [3] critical paths and time: B1 B1 ADGIK and ADHJK, held back if an extra path such as ADGJK is given, B1 22, stated. (c) [3] cascade diagram, earliest starts: B1 critical activities, B1 two of B, C, E, F with slack or all four without, B1 all with slack. (d) [2] C takes 5 days longer; effect on other earliest starts and on the time: E1 F after 12 and I after 16, B1 23 days.
- **L-17** (16): 10 activities from a table, hours. (a) [4] complete the network: M1 A3, −1 each error. (b), (c) [2, 2] passes: M1 A1 each. (d)(i) [1] time: B1ft 36. (d)(ii) [3] critical activities and how to recognise them: M1, A1 BCEGHJ, E1 earliest start plus duration equals latest finish. (e)(i) [2] I cannot start until 3 hours after H **starts**; new earliest start of I, with a reason: M1 the 3-hour gap, A1 32. (e)(ii) [2] new time: M1 I becomes critical and J starts at 35, A1 37.
- **L-18** (11): 13 activities, days. (a) [2, 2] passes: M1 A1 each. (b) [1] critical path: B1 ABEGILM. (c) [1] the activity with a float of more than 1 day: B1 D. (d) [2] C overruns by 3 days; overrun of the project: M1, A1 2 days (32 scores 1). (e) [3] C and F both overrun by 3 days: M1 A1, A1 5 days (35 scores 2).
- **L-19** (13): 12 activities, days. (a) [2, 2] passes: M1 A1 each. (b) [1] critical path: B1 CEGIKL. (c) [1] activity with the greatest float: B1 F. (d) [3] Gantt diagram, no start rule: M1 a Gantt diagram, B1 floats, A1 the rest right. (e)(i) [3] D and J each overrun by 5 days; new time: E1 G is put back 2 days, M1 J starts at 35, A1 L starts at 43 and the finish is 55. (e)(ii) [1] new critical path: B1 ADGIJL.

### Limited workers

- **L-1** (13): 11 activities, hours, one worker each. (a) [4] passes: M1 A1 each. (b) [2] precedence table from the network: B1 six right, B1 all. (c) [1] critical path: B1 BCFHIK. (d) [1] float of E: B1 6. (e) [3] histogram, earliest starts: M1 their critical activities and three others shown, A1 those right, A1 all right. (f) [1] time with two workers: B1 34. (g) [1] time with one worker: B1 62.
- **L-5** (14): 12 decorating activities, days, with workers. (a) [4] passes: M1 A1 each, one slip followed through. (b) [3] critical path, then the float of D: B1 ACEGIKL, M1 their times for D, A1 4 days. (c) [4] histogram, earliest starts, activities named: M1 A1 critical activities, B1 D, B, F, B1 H, J; one mark is held back if activities are not named. (d) [3] only 8 workers; levelled histogram and least extra time: B1 D, B, F, B1 H, J, B1 3 days.
- **L-9** (14): 10 activities, days, with workers. (a) [2, 2] passes: M1 A1 each, one slip condoned. (b) [3] critical paths and time: B1 B1 BEHJ and BDFIJ and no others, B1 22. (c)(i) [4] histogram, earliest starts, activities named: B1 one critical path, B1 the other, B1 A and C, B1 F and G with no gaps. (c)(ii) [3] only 6 workers; explain the overrun, name the delayed activities, give the least extra time: E1 the problem at C, E1 E to day 7 and F not before day 14 (with C started at day 12 instead: F starts day 14), B1 5 days. The two schedules are separate: C days 5–7 with E 7–14, or E 5–12 with C 12–14; C at 12 with E still running at 14 would need 7 workers.
- **L-15** (18): 9 activities from a table, days, with workers, part drawn. (a) [3] complete the network: M1 an attempt, A1 up to two slips, A1 right. (b), (c) [2, 2] passes: M1 A1 each. (d) [2] critical path and time: B1 ACDHI, B1 24. (e) [2] float of each non-critical activity: M1 one right of at least three, A1ft all (B 2, E 5, F 4, G 2). (f) [4] histogram, earliest starts: M1 to day 11, A1 right, M1 the rest, A1 right. (g) [3] only 3 workers; explain the overrun with levelling, give the least extra time: M1 E after D, A1 F moved to days 20–22, B1 3 days.
- **L-26** (11): 12 activities, days. (a) [2, 2] passes: M1 A1 each. (b) [1] critical path: B1 ACEGIL. (c) [3] Gantt diagram, no start rule: M1 A2F, −1 each error. (d) [3] **at most two activities at once**; new time: M1 the problem is at B, C, D and at I, J, K, A1 the least extra comes from B and J, B1 57.
- **L-28** (20): 9 self-build activities from a table, days, with workers. (a)(i) [4] draw the network: M1 A3, −1 each error. (a)(ii), (iii) [3, 3] passes: M1 A2 each. (a)(iv) [2] critical path and time: B1 ABEHI, B1 30. (b) [4] histogram, earliest starts: M1 A3, −1 each error. (c) [4] only 18 workers; explain why activities must move, and give two ways that **keep the finishing time**: B1 four workers too many, B1 C and E cannot move, B1 D back 4 days, B1 F back 6 days and G back 4.
- **L-33** (16): 8 activities, days, with people. (a) [5] draw the network and (b) [6] passes, time and critical activities: the codes are printed out of line, so which mark goes with which part is uncertain; the answers are 10 days and A, E, H. (c) [3] complete a cascade chart, earliest starts, with A and B given: M1 A2, −1 each error. (d) [2] at most 5 people, **finishing on time**; new starts of D, F and G: B2, −1 each error, 4, 2 and 8.

### Sharing the work between named workers

- **L-20** (12): 11 activities, days, one worker each. (a) [2, 2] passes: M1 A1 each. (b) [1] critical path and time: B1 ACEGK and 26. (c) [1] an activity overruns by 4 days without delaying the project; which could it be: B1 B, D. (d) [3] histogram, no start rule: M1 A2, −1 each error. (e)(i) [2] two workers; new time with a reason: B1 28, E1 the reason. (e)(ii) [1] who does what: B1 ACEGK and BDFIJ, with H given to either.
- **L-21** (12): 13 activities, days. (a) [2, 2] passes: M1 A1 each. (b) [1] non-critical activities: B1 C, D, F, H. (c) [3] Gantt diagram, no start rule: M1 A2, −1 each error. (d)(i) [2] two workers, each able to do any activity in the stated time; new time: M1 the extra comes at K, L, M, A1 31. (d)(ii) [2] who does what: B1 ABDFHIK, B1 CEGJLM, or an equivalent allocation (OE) that still finishes in 31.
- **L-29** (20): 9 activities from a table, days, one worker for each activity (stated in (f)). (a) [4] draw the network: M1 A3, −1 each error. (b), (c) [3, 3] passes: M1 A2 each. (d) [2] critical path and time: B1 ABEHI, B1 19. (e) [4] cascade diagram, earliest starts: M1 A3F, −1 each error. (f) [2] histogram of workers each day: M1 A1. (g) [2] only 3 workers; share the work to finish in the shortest time: M1 A1 ABEHI, CG, DF.
- **L-31** (19): 9 activities from a table, days, one helper for each activity (stated in (d)). (a) [4] draw the network: M1 all nine, starting at A and D and ending at I, A3, −1 each error. (b) [6] **all four times** (earliest and latest start and finish) and the critical path: M1 A1 earliest, M1 A1 latest, A1F A1F DEFGI. (c) [2] float of **every** activity: B2, −1 each error. (d) [5] cascade diagram and the least number of helpers: M1 all activities and a scale, A3, −1 each error, B1 3. (e) [2] one helper is lost; least delay and how: B1 1 day, E1 C straight after B.
- **L-32** (17): 11 activities from a table, days. (a) [4] draw the network: M1 A3, −1 each error. (b), (c) [3, 3] passes: M1 A2 for earliest, and "A1A2" printed for latest. (d) [2] critical path and time: B1 ACEGK, B1 13. (e) [2] an activity overruns by 2 days with no effect; which could it be: B1 B, B1 D. (f)(i) [2] two workers, each completely responsible for the activities they take; time with a reason: B1 14, B1 K is held up a day. (f)(ii) [1] who does what: B1 ACEGK, and B, D, F, I, H, J.

### Speeding the project up

- **L-25** (13): 12 activities, weeks. (a) [2, 2] passes: M1 A1 each. (b) [1] critical path and time: B1 BEHKL and 27. (c)(i) [2] six activities can be cut, each with a limit and a cost per week; new minimum time: M1 24, A1 the path BEHIL. (c)(ii) [5] for each of the six, whether to cut it, by how much, and why: B1 leave A, C, F, B1 B by 2, B1 J by 1, B1 B1 K by 1 and why. (c)(iii) [1] extra cost: B1 £79 000. **The scheme is wrong in (c)(ii) and (c)(iii)**; see the warnings below.
- **L-27** (20): 13 activities from a table that names a trade for each, days (some half days). (a) [4] draw the network: M1 A3, −1 each error. (b), (c) [3, 3] passes: M1 A2 each. (d) [2] critical activities and time: B1 all but B, F, G and L, B1 10 days. (e) [3] cascade diagram, earliest starts: M1 A2f. (f) [5] add one worker: an electrician (cuts electrical work by 50%), a plumber (25%) or a joiner (20%); which, and the new time: M1 A1 the electrician's and plumber's savings, M1 the joiner's, A1 the joiner, because electrical work is not critical; then cao 9⅗ days (no code letter printed).
- **L-30** (19): 11 activities from a table, weeks. (a) [4] draw the network: M1 A3, −1 each error. (b), (c) [3, 3] passes: M1 A2, and only "M1 A1" printed for (c). (d) [2] critical path and time: BDGIK and 23; the codes printed are B1, then B1B2, for 2 marks. (e)(i) [4] E, I and J can be cut at a cost per week, down to a least duration; which, by how much, and why: E1 leave E, E1 I by 2, E1 J by 1, E1 no more because of H. (e)(ii) [1] new time: B1 21. (e)(iii) [2] extra cost: M1 A1 £11 000.

### Network and times, then one more thing

- **L-13** (11): 10 activities from a table, weeks, part drawn. (a) [3] complete the network: M1 an attempt, A1 up to two slips, A1 right. (b), (c) [2, 2] passes: M1 A1 each. (d) [4] time and critical paths: B1 13, B1 each for ACGIJ, BEGIJ, BEHJ.
- **L-14** (10): 11 activities, days. (a) [2] precedence table from the network: M1 up to two slips, A1 all. (b) [4] passes: M1 A1 each, one slip followed through. (c) [2] critical path and time: B1 BDHJK, B1 16. (d) [2] activity with the greatest float and its value: B1ft E, B1ft 2.
- **L-22** (9): 8 driveway activities from a table, days. (a) [3] draw the network: M1 A2, −1 each error. (b) [2] time: M1 A1 20, with the M1 noted as earned in (a). (c) [4] cascade diagram, earliest starts: M1 A3F, −1 each error.
- **L-24** (13): 9 activities from a table, days, with workers. (a) [3] draw the network: M1 A2, −1 each error. (b), (c) [2, 2] passes: M1 A1 each. (d) [2] float of each non-critical activity: B1F the four letters, B1 the floats (C 9, F 5, G 4, H 4). (e) [4] histogram, earliest starts: the printed codes, M1, M1 and A3F, add to 5.

### Warnings before using a legacy scheme

- **L-25(c):** the printed cuts leave the project at 25 weeks, not 24. The cheapest cuts that reach 24 are A by 1, B by 2, J by 1 and K by 1, costing £91 000.
- **L-5(d):** the scheme says B and D can be swapped. They cannot. I and H can.
- **L-28(c):** the scheme's main line says F and G move back 4 days. F must move 6 and G 4.
- **Wrong or missing in the printed networks:** L-17 (no arc from B to F), L-18 (two arrows reversed and no arc from K to M, in the question's diagram as well as the scheme's), L-19 (LF of F), L-26 (no arcs E to G or F to H), L-27 (LF of K; no lines B to D, D to E, E to F, J to K or J to L), L-28 (the times of I), L-29 (ES of C), L-33 (G not joined to the finish).
- **Inaccurate printed charts:** L-19, L-21, L-26, L-27, L-29. Redraw them from the network.

## Questions that belong to other Decision topics

| Entry | Topic | Parts and marks | What each mark is for |
|---|---|---|---|
| C-17 (current) | Networks (DB), minimum spanning tree | whole [3]: a table of distances in metres between five villages A, D, E, H, I (AD 2000, AE 4000, AH 750, AI 5500, DE 2500, DH 2250, DI 4000, EH 3000, EI 1250, HI 4250). Find the least length of cable that connects them all | M1: treats it as a minimum spanning tree by listing or drawing 4 labelled arcs (initials are condoned). A1: the correct 4 (AH, EI, AD, DE). B1: 6500 m, with units |

C-17 names no algorithm and has no examiner report in our copy. It is not in the Networks chains, which use a different question pack. No legacy entry belongs mainly to another topic.

## To settle with you

No question prints a series or year, so "the most recent" cannot decide any of these. Each chain keeps its own question's marks until you choose.

| No. | Chain | Where they differ | Suggested choice |
|---:|---|---|---|
| 1 | 6, the effect on I, J and K | The paper prints 2 marks. The scheme awards 3, and the report speaks of the full 3 marks | 3 marks, 4 in all: the scheme names three separate things to earn, and the report agrees |
| 2 | 16, the histogram | The scheme wants a critical path along the bottom. Its own report says this is not necessary, and chain 15's scheme does not ask for it | Do not require it. Teach it as good practice |
| 3 | 5, 7, 8 and 16 against 9, 10, 11 and 14, filling in every ES and LF | C-1, C-5, C-9 and C-14 give 3 marks (a method mark for some ES, then all ES, then all LF). C-2, C-7, C-15 and C-16 give 2 (all ES, all LF). The size of the network does not explain it | Keep each chain's own marks. For a new question, 3, because it credits a pass that starts well and then slips |
| 4 | 12, 13 and 16, building the network with times | C-3 and C-12 give 4 marks in one part; C-14 gives 5 in two. The method mark is 9 activities and 4 connections in C-3, 10 and 4 in C-14, and A to G fully right in C-12. Only C-12 follows through wrong ES into LF | Keep each chain's own. For a new question, C-3's method mark, with C-12's follow through |
| 5 | 15 and 16, drawing a histogram | C-4 gives 3 marks and C-14 gives 2. C-14 condones floats for its method mark; C-4's report counts ideas from floats as a loss | Keep each chain's own. For a new question, 3 marks, and no floats on a histogram |
| 6 | 8 and 9, choosing an activity to shorten | C-9 gives 2 marks and needs only the effect of the chosen activity. C-16 gives 3 and needs every critical activity compared | Keep each chain's own marks, but always show the comparison in the working. C-9's report wanted it too |
| 7 | 14, the oven time | "Served with the meal" can mean ready when serving starts (6:34) or when it ends (6:36). The scheme accepts only 6:36 | In a new version, say which. In this one, keep 6:36 |
