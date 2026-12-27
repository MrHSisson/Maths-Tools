# DB Networks: condensed families

Status: a proposal for Harry to change. Grouped by Claude from the exam chains; a script checked that every current networks question is in exactly one family, not that it is the right one. Built and checked by agents; the final check found no blocker. Its small fixes are not rechecked. Not independently approved.

A **family** is one idea a student has to use. A **chain** is one order of asks and marks inside it, kept for repeating a style; the parts and what each mark is for are in [chains.md](chains.md). Current questions decide the families, and every grouping is a judgement (J). One-markers is the exception to the one-idea rule: it is grouped by size. Marks are guide marks from the exam questions named. Textbook end-of-chapter styles add depth; they are not exam questions and carry no marks. Legacy-only styles are kept apart, near the end.

## Coverage: 21 of 21 current networks questions

| Family | Chains | Current questions |
|---|--:|--:|
| One-markers | 1 | 1 |
| Join everything for the least total | 6 | 6 |
| Keep the greatest total | 2 | 2 |
| Cover every arc and return | 4 | 4 |
| Cover every arc, then free the ends | 2 | 2 |
| Visit every place: bounds | 4 | 5 |
| Cover every arc and visit every place | 1 | 1 |
| **Total** | **20** | **21 of 21** |

The current pack has 23 questions. The other two, C-15 and C-18, are network flows (DC) and are not counted here.

## One-markers

A whole question worth one mark. Quick-fire.

- Chain 15 · Choose the best pair of bounds · C-4 · marks 1

**From textbooks:** Cambridge mixed practice 2 has multiple choice on the weight of a minimum spanning tree and on the total weight of a network (MP2 Q1, Q2).

## Join everything for the least total

See that "all joined, directly or not" means a minimum spanning tree, and find its total. C-2 names the tree.

Find it, no change to the network:

- Chain 1 · Draw the minimum spanning tree, then its length · C-2 · marks 4
- Chain 2 · Least cost of connecting everything, in one part · C-21 · marks 5
- Chain 5 · Which connections, least total time, one limitation · C-5 · marks 4

Find it, then change one link:

- Chain 3 · Least total length, effect of a banned link · C-3 · marks 5 (legacy in this chain: L2-47)
- Chain 4 · Least total cost, why the real cost differs, effect of a banned link · C-16 · marks 7
- Chain 6 · Why that many links, least total, adapt it for a free link · C-14 · marks 7

**From textbooks:** Cambridge mixed practice 2: a tree from a table or a drawing, a tree that is not unique, a road closed after the cost is found, and an unknown weight found from the total (MP2 Q4, Q7, Q9, Q10).

## Keep the greatest total

The same idea turned round: a maximum spanning tree.

- Chain 7 · Keep the greatest length, total, cost of removing the rest, criticise the model · C-7 · marks 7
- Chain 8 · Greatest yield, estimate it, why it may differ, effect of a lost link · C-12 · marks 8

**From textbooks:** none in the mixed sets. Oxford has one, in Exercise 12.4B (Q5).

## Cover every arc and return

Route inspection: name the odd nodes, pair them in the cheapest way, then use the length, or in C-10 the street total.

- Chain 9 · Is there enough fuel to cover every road? · C-6 · marks 6
- Chain 10 · Shortest walk along every street, then check a regulation · C-10 · marks 6
- Chain 11 · Least time to walk every street, why the real time may differ · C-20 · marks 6
- Chain 12 · Explain missing entries, least time along every pathway · C-22 · marks 5

**From textbooks:** the shortest closed route after listing degrees or odd nodes (Cambridge MP2 Q3; Hodder Exercise 2.4 Q2); how many ways to pair the odd nodes (Hodder Exercise 2.4 Q1).

## Cover every arc, then free the ends

Route inspection, then see that starting and finishing at different odd nodes saves distance.

- Chain 13 · Earliest finishing time, then relax the start and finish · C-8 · marks 8
- Chain 14 · Least closed length, least open length, why prefer the closed one · C-11 · marks 7 (legacy in this chain: L1-11, L1-17, L1-34, L1-44)

**From textbooks:** different ends with no weights, and one-way arcs with a different finish (Cambridge MP2 Q6, Q11); closed and open routes on mooring ropes (Hodder Exercise 2.4 Q5).

## Visit every place: bounds

The travelling salesperson problem: an upper bound by nearest neighbour, a lower bound by deleting a place, and what they show.

- Chain 16 · Upper bound, lower bound · C-9 · marks 5 (legacy in this chain: L1-23)
- Chain 17 · Upper bound, lower bound, judge a claim · C-1, C-17 · marks 6 and 6 (legacy in this chain: L1-5, L1-54)
- Chain 18 · Both bounds, comment on a target time, evaluate against a real time, criticise the model · C-23 · marks 8
- Chain 19 · Upper bound for a total time, effect of a closed road · C-13 · marks 7

**From textbooks:** both bounds; why a claimed time is impossible; best bounds picked from quoted values, then a conclusion (Cambridge MP2 Q5, Q8, Q12); times or costs that depend on direction (Hodder Exercise 2.4 Q3, Q6, Q7).

## Cover every arc and visit every place

Tell the two kinds of route apart on one network, and compare them.

- Chain 20 · Least time over every path, both bounds, compare two people, an assumption · C-19 · marks 13

**From textbooks:** none in the mixed sets.

## One-mark parts inside longer questions

These belong to the chains above and are not counted again. They are listed apart because each can be asked on its own as a quick question (J). Most need the earlier part's answer or the context.

| Ask | Parts, each worth 1 mark |
|---|---|
| State the total of a tree already found | C-2(b), C-5(a)(ii) |
| Compare a claim or a target with the bounds | C-1(c), C-17(c), C-23(c) |
| Say why the real value may differ | C-16(a)(ii), C-20(b), C-23(d) |
| Give a limitation, an assumption, or why the model may not carry over | C-5(b), C-7(c), C-19(c)(ii), C-23(e) |
| Give a reason in context for a choice or a gap in a table | C-11(c), C-22(a) |

## Legacy-only additions

No current question in our collection asks these in the same way. They add styles and change nothing above. The groups are those in chains.md, "Legacy-only styles", where the parts are written out. "Nearest family" is a judgement (J).

| Addition | Legacy questions | Nearest family |
|---|---|---|
| Spanning tree by a named algorithm, its length and a drawing | L1-2, L1-4, L1-7, L1-10, L1-21, L1-24, L1-27, L1-29, L1-32, L1-35, L1-39, L1-42, L1-46, L1-50, L1-53, L2-2, L2-6, L2-15, L2-23, L2-28, L2-31, L2-34 | Join everything for the least total |
| Spanning tree, then a change to the network or a use of the tree | L1-13, L1-15, L1-48, L2-37, L2-40, L2-44, L2-48, L2-50, L2-53, L2-55, L2-20 | Join everything for the least total |
| Reasoning about possible spanning trees | L1-25, L2-16, L2-25 | Join everything for the least total |
| Closed route over every arc | L1-1, L1-6, L1-8, L1-14, L1-22, L1-30, L1-40, L1-45, L1-51, L1-59, L2-9, L2-13, L2-24, L2-26, L2-35, L2-56, L2-57 | Cover every arc and return |
| Route inspection with different ends or a changed network | L2-21, L2-29, L2-32, L2-52, L2-58 | Cover every arc, then free the ends |
| Route inspection with an unknown length | L1-55, L2-7, L2-17 | Cover every arc and return |
| Bounds from a table, both ways | L1-3, L1-12, L1-16, L1-33, L1-38, L1-47, L1-49, L1-52, L1-56, L1-57, L2-5, L2-8, L2-14, L2-18, L2-27, L2-30, L2-33, L2-49, L2-51, L2-54 | Visit every place: bounds |
| Bounds on a drawn road or flight network | L1-9, L1-18, L1-31, L1-43, L1-60, L2-10, L2-22 | Visit every place: bounds |
| Tours when the time depends on direction | L1-20, L1-28, L1-36, L1-41, L2-1, L2-4, L2-36 | Visit every place: bounds |
| Table with algebra in it | L1-26, L2-11 | Visit every place: bounds |
| Spanning tree and route inspection on one network | L1-19, L1-37, L1-58, L2-3, L2-12 | two families: Join everything for the least total; Cover every arc and return |
| Route inspection and a tour on one network | L2-38, L2-39, L2-41, L2-42, L2-45, L2-46 | Cover every arc and visit every place |

L1-22 cannot be used: its network is missing from our copy. L2-19 and L2-43 are graph theory (DA) and are left out.

## Notes

- Chains 1 to 6 share one idea, so they are one family. Splitting off the three with a changed link would also be reasonable (J).
- Chain 19 finds only an upper bound. It sits with the bounds because the method is nearest neighbour.
- C-16 is placed by its changed link. It also asks why the real cost differs.
