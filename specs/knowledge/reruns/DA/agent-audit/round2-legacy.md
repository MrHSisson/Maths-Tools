# DA audit, round 2: legacy pack

Auditor: round2-legacy, fresh context. Part: `L1.pdf`, `L1m.pdf`, `exam-record-legacy.md`, and the statements in `roadmap.md` and `catalogues.md` that rest on legacy entries. Nothing in the folder was edited. Agent audit, not independent approval.

**Result: 1 blocker (one table row in the roadmap), 8 discrepancies. All 59 recorded solutions hold.**

## Blocker

**B1. roadmap.md section 3, row "Make it connected, Eulerian or Hamiltonian".**
The row sends the reader to "the odd vertices" for Eulerian and to "degree-1 vertices, bridges and cut vertices" for Hamiltonian. Only "connected" is told to count components. The row fails on every exam entry of its own family F9 (L-15, L-16, L-38, L-51), because all four start from a **disconnected** graph:

| Entry | Start | What the row points to | True least number |
|---|---|---|---|
| L-15(a) | four separate squares | no odd vertex; no degree-1 vertex, bridge or cut vertex: suggests 0 | Hamiltonian 4, Eulerian 4 |
| L-16(a) | three separate triangles | the same: suggests 0 | Hamiltonian 3, Eulerian 3 |
| L-38 | two separate triangles | the same: suggests 0 | Hamiltonian 2; Eulerian 2 (same pair twice), or 4 if simple |
| L-51 | a square and a separate segment | two odd vertices: suggests 1 (join them), which leaves it disconnected | Hamiltonian 2, Eulerian 2 |

Sources: question pp.10-12, 12, 26, 33; scheme pp.15-18, 35-36, 45; each value also argued independently.
Why a blocker: a question or tool computing its answer from this row would be wrong for the whole style. Mitigation: the F9 row in catalogues section 6 correctly says "count components and odd vertices", and the roadmap defines Eulerian as connected, so this is one row to fix, not a fault in the topic.
Suggested wording (J): "Count the components first, for all three. Connected: one fewer edge than the number of components. Eulerian: the result must be connected **and** have no odd vertex, so the added edges must join the components and leave every degree even. Hamiltonian: with k separate parts (k at least 2) at least k edges are needed, because the cycle enters and leaves each part; then look for degree-1 vertices, bridges and cut vertices."

## Discrepancies

1. **catalogues 4, F-2** cites L-43 as using "the number of odd vertices is even". It does not: L-43(i) uses the greatest degree 5, and (ii) counts odd degrees (scheme p39). The degree sum there is 6d + 16, even for every d. Cite L-40(a), L-12 (alternative) and L-54(a), which use the even degree sum.
2. **catalogues 8.1**, spanning-tree row: "a rejected edge included" for L-17. The report (p56) names FH, length 16. Kruskal is complete at CG, 15, so FH is never considered or rejected (the rejected edges are EG and HI). Say "an edge not in the tree (FH) included".
3. **exam-record L-25(b)**: "any 2- or 4-regular connected graph" is too wide unless "simple" is added. Counterexample: vertices a, b, c, d, e with ab three times, de three times, and ac, bc, dc, ec once each. It is connected and every degree is 4, but c is a cut vertex, so it has no Hamiltonian cycle, which the part requires.
4. **exam-record, numbered defect list** (headed "read before using any entry") leaves out defects recorded only inside entries: L-29 (two values in the opposite order to their labels, p29), L-30(c) (four codes for 3 marks, p30), L-48(c) (scheme answers only for length 4, p43), L-50(b) (note breaks off, p44). Add them or say that the list is not complete; the "21 items" in catalogues 9.1 then changes.
5. **catalogues 3, "path" row** omits two uses. L-57(d) asks for paths with "none repeated" about edges, so there the word does not by itself exclude repeats (the count is 6 either way). The L-34(a) and L-48(d) schemes call a cycle a "closed path" (pp.32, 43).
6. **Incomplete lists in catalogues 3 and roadmap 2.3**: L-22(c) also prints "Eulerian cycle"; L-50(b) also prints "simple connected"; L-58(c) also prints "isomorphic". None is claimed as "only".
7. **catalogues 8.1 misses reported difficulties**: L-42(a) cycle not closed back to the start (no marks lost, p58); L-21(a)(i) and (b)(ii) edge count and Eulerian condition the hardest parts (p56; the edge-count row cites only L-23); L-23(c)(iii) condition for a complete graph to be Eulerian often missed (p56); L-20(b) the three pairing totals thought equal (p56); L-14 order not shown when working on the matrix (p55).
8. **catalogues 6, F13 steps**: "take the cheapest or dearest allowed" does not say what is allowed. For the greatest minimum spanning tree with no loops, the shortest edge is always in the tree; if the graph must be simple the limit is lower again (L-13: 60 with multiple edges, 46 simple; the common wrong answer 65 ignores this). The entry has it; the lookup row should point to it.

## Printed defects: all real

All 21 numbered legacy defects were checked at their pages and hold. Checked at high zoom: L-59 figure (no B-Q, no C-R), L-49 plan (nine doors, none between B and C) (its scheme, read at normal size, adds B-C, and D-B is not an edge), L-58 scheme figures and label, L-38, L-41 and L-26 scheme figures. The L-57 map fails on 2-5 and 4-7, and swapping 5 and 7 repairs it.

## What was checked

- **Pages viewed as images:** `L1.pdf` 37 of 37; `L1m.pdf` 59 of 59 (p1 has no content).
- **Record:** all 59 entries read against question, scheme and report: givens, part marks, answers, codes, locators, report summaries. Index recounted by script: 59 entries, 424 marks, matching each entry; 52 reports, and the seven entries without one are right.
- **Recomputed by script from edge lists read off the figures:** every Prim, Kruskal, route-inspection and shortest-path length, and the best tours (nearest-neighbour steps and Dijkstra labels were traced by hand) (L-2, 3, 6, 7, 10, 14, 17, 18, 20, 24, 27, 28, 29, 35, 36, 47, 56) with pairings; printed trails and routes in L-29, 33, 35, 46, 53, 56; Hamiltonian cycles in L-42, 44, 47, 49, 53, 59; L-13 and L-22 over every simple graph; the 11 spanning trees of L-45; L-53(d) and L-57(c)-(d) path counts; the only K3,3 in L-58; and that L-11(b), L-19(c) and L-21(c) each have one simple answer up to relabelling (full orbit check).
- **By hand:** the remaining entries, including the maps in L-50 and L-57, and the ten graphs of L-54.
- **Catalogues and roadmap:** family membership and marks for all legacy entries; legacy demand-tag counts for Eulerian, Hamiltonian, tree, bipartite, matrix and complement; every legacy citation in sections 2.2, 3, 4, 6, 7, 8.1 and 9; every roadmap sentence citing an L entry.

## What was not checked

- Current-pack and textbook citations, except where a sentence also rests on a legacy entry.
- Whether each (J) demand tag is the best judgement; only the counts and obvious omissions were looked at.
- `correction-register.md`, other files in `agent-audit/`, Git history and the earlier passes were not opened.
