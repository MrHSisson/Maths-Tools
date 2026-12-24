# DA audit, round 1: textbooks

Part audited: C1, H1, O12, O28; `cases.md`, `books-notes.md`, and textbook-based statements in `roadmap.md` and `catalogues.md`. Nothing in the folder was edited. Nothing was committed.

**Verdict: return for correction.** 2 blockers. The exercise results themselves held up.

## Blockers

### B1. Planarity: showing a graph IS planar by Kuratowski is missing, and the folder steers against it
- **Where:** roadmap 2.10 (last bullets: failing to find a subgraph does not show planarity, so draw it), roadmap 2.9 and section 3 ("Is it planar"), catalogues section 5 (Kuratowski style: only "name the subdivision").
- **What is wrong:** the books ask students to show planarity by Kuratowski and accept a written argument: C1 WE1.23a p18-19, C1 Ex1C Q11a p22, H1 E1.11 p19, H1 Ex1.5 Q2 and Q3(i) p20 (Ex1.5 Q1 also needs it for its planar cases). A counting argument is a complete proof. The folder records these asks in `cases.md` but gives no method for them, so a build would offer only "redraw it".
- **Correction:** add the style and the valid argument. A subdivision of K5 needs at least 10 edges and five vertices of degree at least 4. A subdivision of K3,3 needs at least 9 edges and six vertices of degree at least 3. If both are ruled out on those grounds, the graph is planar. When they are not ruled out, checking only direct subgraphs is not enough.
- **Related, unrecorded:** the printed solutions of C1 WE1.23a and H1 E1.11 check only direct subgraphs, or one reduction, and then declare the graph planar. That argument is incomplete. H1's version reaches a false conclusion (H1-D10); add a note on the method.

### B2. Isomorphism: the definition has no multiplicity condition
- **Where:** roadmap 2.11 (definition) and catalogues F-22 ("keeps every adjacency").
- **What is wrong:** for multigraphs, "joined exactly when" is not enough. The two graphs of C1 Ex1C Q5 p21 have the same edge count (7) and degree list (2,2,4,6). They satisfy the folder's definition, checked by script, yet they are not isomorphic, which is what the exercise asks students to show. H1 E1.7 and H1 Ex1.4 Q1 also test multigraphs.
- **Correction:** matched pairs must be joined by the **same number** of edges, and matched vertices must have the same number of loops. Add "number of edges between a matched pair" to the list of ways to disprove.
- **Unrecorded printed defect:** O28 p857 gives the same adjacency-only definition. Its matrix sentence on the same page is the correct test.

## Discrepancies

### False or weak claims about the books
1. **C1's second-year badge (the stated "trap") is false.** Section 3 (p16) has no Y2 badge on planarity or Euler. The badge and its green bar start at the Kuratowski paragraph on p18 and cover isomorphism. Ex1C Q1, Q3, Q4, Q6 and Q7 are unbadged. C1 agrees with the specification. Remove the claim from roadmap section 1, catalogues section 1 (C1 row) and books-notes (C1 order, item 4). This does not change scope.
2. **Claimed printed defects that are not defects:**
   - C1-D3: the column is cut off by a scroll box in this web capture, not by the book.
   - C1-D13: the book defines the vertices as states at the **start** of a crossing, so leaving out the finished state is deliberate.
   - O28-D7: the outside face is also bounded by edges. The claim also conflicts with the reasoning of H1-D11.
   - O12-D6: the side box is a loose gloss, not a false statement.
   - O12-D8: the junction diagram lets the solver work out the conflicts; this is weak even as (J).
   - H1-D4 rests on judgement and is not marked (J).
3. **H1-D8 is only half the problem.** "Otherwise look for K5" (H1 p17) is also unsafe: K3,3 plus one edge inside a part is not bipartite, is non-planar, and has no K5 subdivision.

### Statements in the roadmap and catalogues
4. Roadmap 2.7: the Eulerian definition sentence ("there is a closed trail using every edge once") lacks "connected". The C1 MP9 graph has such a trail (the 26 non-isolated vertices are connected and all even) but is not Eulerian. The same applies to semi-Eulerian.
5. Roadmap 2.8: "Kₙ has (n − 1)!/2 different cycles" should say **Hamiltonian** cycles.
6. Roadmap 2.8: the ways to show a graph is not Hamiltonian omit a cut vertex (needed for C1 Ex1B Q8b and O12 Ex12.2A Q4a) and unequal parts of a bipartite graph.
7. Roadmap 2.4: a subdivision that adds a vertex is **never** a subgraph of the original, not "in general not".
8. Roadmap 2.5: K_m,n needs "joined **exactly once**" for the mn count.
9. Roadmap section 3: "look for K₅ or K_{3,3}" should be "a subdivision of".
10. Roadmap section 1, catalogues section 1 and books-notes (H1): H1 does not simply begin with journeys. Its p1 introduces vertex and edge from a town graph; walks and trails follow on p2.
11. Catalogues 8.2: the E ≤ 3V − 6 warning is printed on O28 **p860** (again in the p862 margin), not p859.
12. Catalogues section 5:
    - "C1 Ex1C Q3-7" includes Q5, which is an isomorphism question.
    - O28 Ex28.1B Q2 is counting, not "draw to order".
13. Catalogues section 7: C1 Ex1C Q4 is a drawn graph to redraw, not a dot template.
14. Catalogues section 3, missing locators: O28 p856 also defines simple, subgraph, bipartite and Hamiltonian cycle; O12 p346 also uses isomorphic.
15. Catalogues 2.2: O12 p348 has no directed-graph or network content (range "pp.348-355").
16. Catalogues 9.1 ("defects that affect the mathematics") omits H1-D1 (false gloss of "connected") and O28-D1 (false face rule).
17. `cases.md`, O12 12.1B Q2: the result "One direct fare 15 beats by 12" is garbled. It should say the direct fare of 15 is beaten by a route costing 12.

## Checked, and agreed

- All 190 rows in `cases.md` are present. Group and book counts match by script (76, 55, 41, 18). No numbered example, exercise, mixed question or activity is missing.
- Exercise results re-solved: **no wrong answer found.** Most drawn graphs and matrices used in degree, Eulerian, Hamiltonian, planarity and isomorphism rows were re-encoded from the page images and checked with my own script. The rest were worked by hand.
- The printed C1 knight tour was extracted from the page and verified (closed, 64 squares).
- Confirmed real: H1-D10, H1-D6, O12-D1, O12-D2, C1-D6 (including that also moving AD fixes it), C1-D11, C1-D9, C1-D2, C1-D8, C1-D7, H1-D1, D2, D3, D5, D7, D9, O12-D3, D4, D5, D7, O28-D1, D2, D3, D5.
- Also checked and accepted as minor or judgement calls: C1-D1, D4, D5, D10, D12, H1-D11, O28-D4, D6, D8.
- The AS / A level scope table matches the specification pages.
- No Ore's theorem in the four extracts, and no edge-bound formula outside O28: both folder statements hold.

## Coverage

- **Viewed as images:** C1 pp.1-27, H1 pp.1-21, O12 pp.345-359, O28 pp.855-863, the two specification pages and the AS page. Doubtful figures were zoomed.
- **Not audited:** statements resting on the exam packs (C-n, L-n, examiner reports, families, marks, counts), including L-59 where it supports the cycle-counting convention. Those packs and the two exam records were not read.
- **Single instance only:** for open-ended asks (draw, give an example) I checked that the recorded instance is valid, not every possible answer.
- **By eye or standard result, not by script:** the C1 WE1.18 cube cycle and the Platonic-solids investigation.
- Not opened: the correction register, other audit files, the first pass, the older DA folder, Git history.
