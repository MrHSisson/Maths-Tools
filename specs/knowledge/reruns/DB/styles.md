# DB Networks: question styles

Status: written by one agent alongside [chains.md](chains.md); then checked once by one agent against every exam page (no blockers, 12 discrepancies, all applied); the fixes are not yet rechecked. Not independently approved.

This is a loose layer on top of the chains, for finding related questions. It is a judgement, not a rule, and it changes nothing in the chains. The first table groups whole chains that look alike. The sections after it gather single parts that keep coming back in different chains, with each part's own marks in square brackets. Marks differ from question to question, so take them from the chain you are building from.

## Whole chains by style

| Style | Shared | Chains | Current questions |
|---|---|---|---|
| Least total, sometimes with a comment or a change | Find a minimum spanning tree without being told an algorithm, sometimes followed by a comment or a change | 1 to 6 | C-2, C-21, C-3, C-16, C-5, C-14 |
| Greatest total, then a comment or a change | Keep the largest arcs in a maximum spanning tree, find the total, criticise the model | 7, 8 | C-7, C-12 |
| Closed route in context | Route inspection, then turn the length into fuel, time or a check | 9 to 12 | C-6, C-10, C-20, C-22 |
| Closed route, then free ends | Route inspection, then let the start and finish differ | 13, 14 | C-8, C-11 |
| Bounds for a round trip | One or more of: nearest neighbour, delete a place, use the two bounds. Chain 15 only chooses the best bounds; chain 16 has no judgement | 15 to 18 | C-4, C-9, C-1, C-17, C-23 |
| Upper bound in context | Nearest neighbour with a speed and stopping times, then a closed road | 19 | C-13 |
| Both kinds of route on one network | Route inspection for one person, bounds for another, then compare | 20 | C-19 |

## Parts that come back

### Find the least total that joins everything

**Shared:** A minimum spanning tree. In the current questions the algorithm is never named.

**Differences:** From a drawn network or a table; the total can be a length, a time, a cost or a number of trees. The legacy questions usually name Prim or Kruskal and ask for the order.

| Where | Parts |
|---|---|
| Current, drawn network | C-2(a) [3], C-5(a)(i) [2] |
| Current, table | C-21 [5], C-3(a) [3], C-16(a)(i) [4], C-14(b) [3] |
| Legacy, Prim on a drawn network | L1-2(a) [7], L1-10(a)(i) [4], L1-13(a)(i) [4], L1-19(a)(i) [5], L1-24(a) [6], L1-32(b)(i) [5], L1-35(a) [5], L1-37(a)(i) [5], L1-42(a) [5], L1-46(a) [4], L1-48(a) [5], L2-2(a) [5], L2-10(a) [5], L2-12(a) [6], L2-34(b) [5] |
| Legacy, Prim on a table | L1-9(c)(i) [4], L1-15(a)(i) [4], L2-28(a) [5], L2-37(a) [5], L2-40(a) [5], L2-47(a) [5], L2-48(a) [5], L2-53(a) [6], L2-55(a) [5] |
| Legacy, Kruskal | L1-4(a) [7], L1-7(a) [5], L1-21(a) [6], L1-27(b)(i) [5], L1-29(a) [5], L1-39(b)(i) [5], L1-50(a) [4], L1-53(a) [4], L1-58(a)(i) [5], L2-6 [6], L2-15 [6], L2-23(a) [4], L2-31(a) [4], L2-50(b) [5] |
| Legacy, no algorithm named | L2-14(a) [5], L2-22(a) [3], L2-27(a) [4], L2-38(a)(ii) [4], L2-41(b) [4], L2-44(a) [5], L2-49(b) [3], L2-51(b) [5], L2-54(a) [4] |

### Find the greatest total that keeps everything joined

**Shared:** A maximum spanning tree.

**Differences:** Tracks to keep, or metal to collect.

| Where | Parts |
|---|---|
| Current | C-7(a)(i) [2], C-12(a)(i) [2] |
| Legacy | none |

### State the total of the tree

**Shared:** Add the arcs already found.

**Differences:** One mark or two; some need units.

| Where | Parts |
|---|---|
| Current | C-2(b) [1], C-5(a)(ii) [1], C-7(a)(ii) [2], C-12(a)(ii) [2] |
| Legacy | L1-7(b) [1], L1-10(a)(ii) [1], L1-13(a)(ii) [1], L1-15(a)(iii) [1], L1-19(a)(ii) [1], L1-21(b) [1], L1-24(b) [1], L1-27(b)(ii) [1], L1-29(b) [1], L1-32(b)(ii) [1], L1-35(b) [1], L1-37(a)(ii) [1], L1-39(b)(ii) [1], L1-42(b) [1], L1-46(b) [1], L1-48(b) [1], L1-50(b) [1], L1-53(b) [1], L2-23(b) [1], L2-28(b) [1], L2-31(b) [1], L2-34(c) [1] |

### Explain how many arcs are needed

**Shared:** One fewer than the number of vertices.

**Differences:** The current question asks for a reason in context. The legacy ones ask for the number.

| Where | Parts |
|---|---|
| Current | C-14(a) [2] |
| Legacy | L1-27(a)(i) [1], L1-27(a)(ii) [1], L1-32(a)(i) [1], L1-32(a)(ii) [1], L1-39(a)(i) [1], L1-39(a)(ii) [1], L2-16(a) [1], L2-16(b)(i) [1], L2-34(a) [1] |

### Change the network, then find the effect on the tree

**Shared:** Work from the tree already found, not from the start.

**Differences:** The banned arc may or may not be in the tree; a free or cheaper arc may be added; a place may drop out.

| Where | Parts |
|---|---|
| Current, arc not in the tree | C-3(b) [2], C-16(b) [2] |
| Current, arc in the tree | C-12(c) [2] |
| Current, new free arc | C-14(c) [2] |
| Legacy, arc banned or forced | L1-48(d) [2], L2-47(b) [3], L2-48(c) [3] |
| Legacy, place lost or limited | L1-13(b) [2], L1-15(b) [2], L2-37(c) [2] |
| Legacy, costs change | L2-50(c)(ii) [4], L2-55(b) [4] |
| Legacy, extra condition | L2-53(c) [3] |

### Shortest closed route along every arc

**Shared:** Name the odd nodes, pair them in the cheapest way, add that to the total.

**Differences:** There may be one pair of odd nodes, three pairings to compare, or more; the total is given or has to be found; the length may be turned into time or fuel; some legacy questions also want the route.

| Where | Parts |
|---|---|
| Current, total given | C-6 [6], C-10(a) [4], C-8(a) [6], C-11(a) [4], C-19(a) [5] |
| Current, total not given | C-20(a) [5], C-22(b) [4] |
| Legacy, length only | L1-1(a) [5], L1-6(a) [6], L1-8(a) [5], L1-11(a) [5], L1-14(b) [5], L1-17(a) [5], L1-19(b) [6], L1-22(a) [6], L1-30 [5], L1-34(a) [6], L1-37(b) [6], L1-40(b) [5], L1-44(a) [6], L1-51 [4], L1-58(b) [4], L1-59(a)(ii) [7] (with the visits to each vertex), L2-3(b)(i) [4], L2-26(a)(ii) [4], L2-39(a)(ii) [4], L2-46(a) [5], L2-58(a) [4] |
| Legacy, route as well | L1-45(b) [6], L2-13(a)(ii) [6], L2-21(a) [3], L2-7(c) [4], L2-12(b)(i) [4], L2-17(c) [3], L2-35(d) [3], L2-45(a)(ii) [6], L2-52(a) [5], L2-56(c) [4], L2-57(b) [6] |

### Let the start and finish differ

**Shared:** Only one pair of odd nodes has to be repeated.

**Differences:** Explain the saving, or find the new length. The legacy questions also fix both ends or ask for the best starting points.

| Where | Parts |
|---|---|
| Current, explain | C-8(b) [2] |
| Current, find | C-11(b) [2] |
| Legacy, ends given | L1-11(b) [1], L1-17(b) [2], L1-34(b) [2], L1-44(b) [2] |
| Legacy, any ends | L1-11(c)(i) [1], L1-17(c)(i) [2], L1-34(c)(i) [2], L1-44(c)(i) [2], L2-42(b)(ii) [2] |
| Legacy, which starting points | L1-11(c)(ii) [1], L1-17(c)(ii) [1], L1-34(c)(ii) [1], L1-44(c)(ii) [1] |

### Upper bound by nearest neighbour

**Shared:** Go to the nearest place not yet visited, then return to the start.

**Differences:** C-13 also adds driving and delivery times in the same part. In some legacy questions the times depend on direction.

| Where | Parts |
|---|---|
| Current | C-1(a) [2], C-9(a) [2], C-17(a) [2], C-23(a) [2], C-19(b)(ii) [2], C-13(a) [5] |
| Legacy, same both ways | L1-3(c) [4], L1-5(c) [4], L1-9(b)(i) [4], L1-12(b) [4], L1-16(b) [3], L1-18(b)(i) [4], L1-23(a) [4], L1-31(c)(ii) [3], L1-33(a)(ii) [4], L1-38(a)(i) [4], L1-43(b)(iii) [4], L1-47(a)(ii) [4], L1-49(a)(ii) [4], L1-52(a)(ii) [4], L1-54(c) [4], L1-56(a) [4], L1-57(a)(i) [5], L1-60(b) [4], L2-5(b) [4], L2-8(a) [4], L2-14(b) [4], L2-18(b) [4], L2-22(b)(i) [2], L2-22(b)(ii) [3], L2-30(a) [3], L2-38(a)(i) [4], L2-39(b)(i) [3], L2-42(a)(i) [3], L2-46(b) [4], L2-49(a) [4], L2-51(a) [4] |
| Legacy, depends on direction | L1-20(b) [4], L1-20(d) [4], L1-28(b)(i) [3], L1-36(c) [4], L1-41(c)(i) [3], L2-1(a)(i) [4], L2-4(a)(i) [3], L2-4(a)(ii) [4], L2-36 [6] |

### Lower bound by deleting a place

**Shared:** A minimum spanning tree on the other places, plus the two different shortest arcs from the deleted one.

**Differences:** The deleted place may or may not be the start. In C-19 the length of the tree is given.

| Where | Parts |
|---|---|
| Current | C-1(b) [3], C-9(b) [3], C-17(b) [3], C-23(b) [3], C-19(b)(i) [2] |
| Legacy | L1-3(d) [4], L1-5(d) [4], L1-9(c)(ii) [3], L1-12(c) [4], L1-16(c) [4], L1-18(c) [5], L1-23(c) [5], L1-33(b)(i) [5], L1-38(a)(ii) [5], L1-43(b)(iv) [5], L1-47(b) [5], L1-49(b) [5], L1-52(b)(i) [3], L1-52(b)(ii) [3], L1-54(d) [4], L1-56(b) [5], L1-57(b) [5], L2-5(c) [5], L2-8(b) [5], L2-10(b)(i) [3], L2-14(c) [4], L2-18(c) [5], L2-22(c) [3], L2-27(b) [6], L2-33 [11], L2-54(c) [4] |

### Use the bounds to judge or conclude

**Shared:** The least total lies between the best lower bound and the best upper bound, ends included.

**Differences:** The current questions ask for a comment on a claim or a target. Most legacy ones ask for an interval.

| Where | Parts |
|---|---|
| Current, claim or target | C-1(c) [1], C-17(c) [1], C-23(c) [1] |
| Current, choose the best | C-4 [1] |
| Current, bounds that meet | C-19(c)(i) [3] |
| Legacy, claim | L1-5(e) [1], L1-54(e) [1] |
| Legacy, choose the best | L1-9(b)(iii) [1], L1-9(c)(iii) [1], L1-20(c) [1], L1-31(a)(i) [1], L1-31(a)(ii) [1], L1-36(d) [1], L1-43(a)(i) [1], L1-43(a)(ii) [1] |
| Legacy, interval | L1-9(d) [2], L1-31(b) [1], L1-47(c) [3], L1-52(c) [2], L1-57(c) [1], L2-8(c) [1], L2-22(d) [1], L2-49(c) [4] |
| Legacy, bounds that meet | L1-38(a)(iii) [1], L1-56(c) [1], L2-38(a)(iii) [3], L2-51(c) [3] |

### Say why it is an upper bound

**Shared:** It is a tour, and it may be improved.

**Differences:** No current question asks it on its own.

| Where | Parts |
|---|---|
| Current | none |
| Legacy | L1-5(b) [2], L1-28(b)(ii) [2], L1-33(a)(iii) [2], L1-41(c)(ii) [2], L1-54(b) [2], L1-57(a)(ii) [2], L2-4(b) [2], L2-5(a)(ii) [2], L2-18(a)(ii) [2], L2-30(b) [1], L2-54(d) [2] |

### Close a road on a tour

**Shared:** Find where the tour changes and by how much.

**Differences:** One current question only.

| Where | Parts |
|---|---|
| Current | C-13(b) [2] |
| Legacy | none |

### Comment on the model

**Shared:** One sensible reason in the context of the question.

**Differences:** A limitation, an assumption, why the real value differs, or why the model does not suit another situation. The reason must fit what was asked.

| Where | Parts |
|---|---|
| Current, real value differs | C-16(a)(ii) [1], C-12(b) [2], C-20(b) [1], C-23(d) [1] |
| Current, limitation of the method or result | C-5(b) [1], C-7(c) [1] |
| Current, assumption | C-19(c)(ii) [1] |
| Current, another situation | C-23(e) [1] |
| Current, reason for a choice or a gap | C-11(c) [1], C-22(a) [1] |
| Legacy | none |

### Turn a length into something else

**Shared:** Use a rate given in the question.

**Differences:** Fuel, time, cost or spacing. In several questions this is part of a longer single part, so only the separate ones are listed.

| Where | Parts |
|---|---|
| Current | C-7(b) [2], C-10(b) [2] |
| Legacy | L2-46(d)(i) [2], L2-46(d)(ii) [3] |

### Draw the tree

**Shared:** A clear diagram with every vertex labelled.

**Differences:** The current question gives 3 marks for the drawing alone and lets it stand as the whole answer. The legacy ones draw after listing the arcs. C-2(a) is listed under the first section too, so it is not repeated here.

| Where | Parts |
|---|---|
| Current | see C-2(a) above |
| Legacy | L1-7(c) [3], L1-10(a)(iii) [2], L1-13(a)(iii) [2], L1-15(a)(ii) [2], L1-19(a)(iii) [2], L1-21(c) [3], L1-24(c) [3], L1-27(b)(iii) [2], L1-29(c) [2], L1-32(b)(iii) [2], L1-35(c) [3], L1-37(a)(iii) [3], L1-39(b)(iii) [2], L1-46(c) [3], L1-48(c) [3], L1-50(c) [1], L1-53(c) [2], L1-58(a)(ii) [2], L2-2(b) [1], L2-37(b) [2], L2-40(b) [2], L2-44(b) [2], L2-53(b) [3] |

### Say which arc an algorithm adds at a given point

**Shared:** Use the finished tree and the order of the algorithm.

**Differences:** Last arc from a new start for Prim; first, last, seventh or eighth for Kruskal.

| Where | Parts |
|---|---|
| Current | none |
| Legacy, Prim | L1-2(b) [2], L1-4(b) [2], L1-10(b) [2], L1-21(d) [1], L1-29(d) [2] |
| Legacy, Kruskal | L1-2(c) [2], L1-37(a)(iv) [2], L1-46(d) [2] |

### Say why some arcs must be repeated

**Shared:** There are odd vertices.

**Differences:** 1 mark, or 2 when the consequence is wanted too.

| Where | Parts |
|---|---|
| Current | none on its own; the odd nodes are the first method mark of every current route inspection |
| Legacy | L1-14(a) [1], L1-40(a) [1], L1-45(a) [1], L1-59(a)(i) [1], L2-7(a) [1], L2-13(a)(i) [1], L2-17(a) [1], L2-35(a) [2], L2-38(b)(i) [2], L2-39(a)(i) [1], L2-41(a)(i) [2], L2-45(a)(i) [1] |

### Count or list the pairings of odd vertices

**Shared:** Every odd vertex is in exactly one pair.

**Differences:** List them for four, count them for six or eight, or give an expression for n.

| Where | Parts |
|---|---|
| Current | none |
| Legacy, list | L2-24(a) [2], L2-26(a)(i) [1], L2-35(b) [2] |
| Legacy, count | L1-59(b) [2], L2-13(b)(i) [1], L2-26(b) [2], L2-52(b) [2] |
| Legacy, expression | L2-13(b)(ii) [2], L2-26(c) [3] |

### Count visits to a vertex on the best route

**Shared:** Half the degree after the repeats are added, with care at the start.

**Differences:** One or two vertices, every vertex, or a total over all of them.

| Where | Parts |
|---|---|
| Current | none |
| Legacy | L1-1(b) [2], L1-6(b) [1], L1-8(b) [1], L1-14(c) [2], L1-22(b) [1], L1-40(c) [2], L1-59(a)(ii) [7] (same part as the length) |

### Total for a tour that is given

**Shared:** Add the arcs, with the return.

**Differences:** 1 or 2 marks. It is usually the first part of a bounds question.

| Where | Parts |
|---|---|
| Current | none |
| Legacy | L1-3(a) [1], L1-5(a) [1], L1-12(a) [1], L1-16(a) [1], L1-20(a) [1], L1-33(a)(i) [1], L1-36(a) [2], L1-36(b) [1], L1-38(b)(i) [1], L1-38(b)(ii) [1], L1-41(a)(i) [1], L1-41(a)(ii) [1], L1-47(a)(i) [2], L1-49(a)(i) [2], L1-52(a)(i) [1], L1-54(a) [1], L2-5(a)(i) [2], L2-18(a)(i) [2] |

### Say whether the arcs of the lower bound make a tour

**Shared:** See whether they make a tour.

**Differences:** If they do, the bound is the answer. If not, the best tour is longer. The first two rows ask for a sketch and a comment; L2-10(b)(ii) asks only for an explanation.

| Where | Parts |
|---|---|
| Current | none |
| Legacy, a tour | L1-16(d) [2], L1-33(c) [2], L1-49(c) [2] |
| Legacy, not a tour | L1-3(e) [2], L1-12(d) [2] |
| Legacy, not a tour, explanation only | L2-10(b)(ii) [2] |

### Complete a table of shortest distances, or give the actual route

**Shared:** The network is not complete, so a tour in the table may pass through a place twice.

**Differences:** Fill in the table first, or expand the tour afterwards.

| Where | Parts |
|---|---|
| Current | none |
| Legacy, table | L1-9(a) [2], L1-18(a)(ii) [2], L1-31(c)(i) [2], L1-43(b)(i) [2], L1-60(a) [3] |
| Legacy, route | L1-9(b)(ii) [2], L1-18(b)(ii) [2], L1-31(c)(iii) [2], L1-60(c) [2] |

Some legacy parts are too particular to group and are not listed here. They are in "Legacy-only styles" in [chains.md](chains.md).
