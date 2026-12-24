# DA audit round 2: textbooks

Auditor: round2-books (agent, fresh context). Part: C1, H1, O12, O28; cases.md, books-notes.md, and every statement in roadmap.md and catalogues.md that rests on the textbooks. Graded by the 22 Dec 2026 addendum of audit-criteria.md.

**Verdict: accept. No blockers. 11 discrepancies and 4 notes.**

## Blockers

None.

## Discrepancies

1. **roadmap.md section 1, line 9 (and books-notes C1 "Layout" row).** "Only which vertices are joined matters" repeats the adjacency-only wording of C1 p3 and O12 p346. For graphs with multiple edges, how many edges join a pair matters too. The two graphs of C1 Ex1C Q5 join the same pairs after relabelling, yet differ (4 against 3 edges between the degree-4 and degree-6 vertices). Roadmap 2.11 and F-22 are correct, so the folder contradicts itself in one sentence. Correction: "which vertices are joined, and by how many edges". In books-notes, record C1 p3 and O12 p346 as the same slip as O28-D9; only O28 p857 is listed now.
2. **roadmap.md 2.11, "The books' wording ... is enough for simple graphs only".** Too wide. Only O28 p857 spells out an adjacency-only test. C1 p19 says "same structure" and H1 p13 asks for the same degrees and the same connections: vague, not adjacency-only, and both books apply it to multigraphs (C1 Ex1C Q5, H1 Ex1.4 Q1). Correction: limit the statement to O28 p857 and call the other two informal.
3. **roadmap.md section 3 ("Is it planar") and section 3.1 ("Planar", to show it).** The A-level route is given as ruling out both subdivisions "by counting" only. Counting alone does not settle the book's own example. C1 WE1.23a has 13 edges and six vertices of degree 3 or more, so $K_{3,3}$ is not excluded until the degree-2 vertex is removed and the possible sets of three are tested. H1 Ex1.5 Q1 graph 2 (11 edges, all six degrees at least 3) is the same. Section 2.10 has the full method. Correction: "by counting, or after removing degree-2 vertices by testing the six that are left (2.10)".
4. **roadmap.md 2.9 and section 3: a taught planarity method is missing.** H1 E1.3 pp.7-8 and Ex1.2 Q6 p9 find a Hamiltonian cycle, redraw it as the outline, then place the other edges inside or outside. It is in cases.md, but the roadmap says only "redraw it". Add it as one way to redraw, noting that it needs a Hamiltonian cycle.
5. **roadmap.md 2.9 or 2.10: a simplifying step is missing.** O28 p859 says edges to degree-1 vertices, multiple edges and loops can be set aside while drawing and added back. It is in books-notes only. The roadmap gives only the degree-2 step.
6. **books-notes.md O12 section, and catalogues F-16: a proof is missing.** O12 p349 proves Euler's formula by removing edges one at a time while V + F - E stays the same, on a graph with a loop and a double edge. No file mentions it. It is also direct book support for the formula holding with loops and multiple edges.
7. **catalogues.md F-4, "Books: none found".** H1 Ex1.5 Q8 p21 asks for a proof of this result in a handshake setting. Correction: cite it as an exercise. Its cases.md row (under Outside DA) should point to F-4 and L-40(b)(ii).
8. **books-notes.md line 247 and catalogues.md section 3, simple-connected row.** Both say H1 writes "simple connected" as two words. H1 p21, learning outcomes, prints the hyphenated "simple-connected graphs". The body and key point 7 use two words. Correction: "H1 uses both".
9. **cases.md, O12 12.1A Q1 row.** The Conditions cell says b and c need loops or multiple edges; the next cell says b, c and d cannot be simple. The second is right: four different degrees in a connected graph on 4 vertices would need a degree of 4 or more. Correction: "b, c and d".
10. **catalogues.md section 1 (C1 row) and books-notes.md line 31.** The second-year badge is listed for Ex1C Q2, Q5 and Q8-11 only. It is also on mixed practice Q4, Q6, Q7 and Q11 (pp.25-27). The rows in cases.md have the right level.
11. **books-notes.md, H1 printed defects: one omitted.** H1 Fig 1.40 (E1.10, p18) also darkens the line from 2 to A, although vertex 2 is not in the $K_{3,3}$ being picked out. The conclusion is not affected.

## Notes (no change required)

- H1 p2 defines a cycle as a closed path, but its path repeats no vertex at all, so read strictly a path cannot close. O12 and O28 allow the return to the start. The "Path" row of the comparison table could say this.
- C1 WE1.22b (C1-D5): besides counting cycles as faces, its count of five four-edge ones does not match the drawing, which has nine 4-cycles.
- The O12 strategy box is printed on p353 as well as p358.
- "Odd vertex" is also used at O12 p357, not only H1 p4 (catalogues section 3).

## Checked and found right

- **Printed defects.** Every defect listed in books-notes.md is real, including all eight under "Read first" (H1-D10, H1-D6, O12-D1, O12-D2, C1-D6, C1-D11, C1-D9, O28-D9).
- **cases.md.** All 190 rows compared with the page and with my own results. Row counts per group and book recounted by script and agree. The only wrong cell is discrepancy 9.
- **Enumerations by script.** Multigraphs with degrees 1,2,3,4 (16, 9 connected); 4,2,1,1 (6, 2 connected); 4,4,4 (7, 4 connected); trees on 4 to 6 vertices and those inside $K_{3,3}$ (2, 2, 3); self-complementary graphs on 4, 5, 6 vertices (1, 2, 0); regular graphs on 6 vertices; the game-cell graph (degrees 12, 18, 16, 0).
- **C1 knight's tour and cube cycle.** The tour was rebuilt from the page's line data, with two edges that the extraction missed read from the zoomed figure: one closed cycle of 64 squares. The cube cycle was traced by eye and is valid. A Hamiltonian cycle was found by script for all five Platonic solids, which coverage.md lists as unchecked.
- **Conditions tested on every simple graph with 2 to 7 vertices, no counterexample.** The "too few edges or high-degree vertices, so planar" rule; the necessary conditions for Hamiltonian; the tree conditions; E <= 3V - 6 and E <= 2V - 4 with their stated conditions; "degrees cannot all differ".
- **Conditions checked by reasoning.** Eulerian and semi-Eulerian with "connected"; Euler's formula with loops and multiple edges; bipartite and odd cycles; the degree-2 removal step; the warnings on "bipartite, so look for $K_{3,3}$"; the Eulerian and Hamiltonian conditions for $K_n$ and $K_{m,n}$; Kuratowski stated with "subdivision".
- **Scope.** DA4 and DA7 are A level only, on the specification page images.

## What was read, and what was not

- Viewed as images: C1 pp.1-27, H1 pp.1-21, O12 pp.345-359, O28 pp.855-863, and the three specification pages. The complex figures were zoomed. No page of this part is unread.
- Read in full: cases.md, books-notes.md, roadmap.md, catalogues.md, coverage.md, guide.md.
- Not checked: the exam packs, and statements resting only on them (exam citations, families, demand tags, report errors). A few legacy record entries were read to follow textbook-linked claims, not against the papers.
- Open-ended asks were checked for the one recorded instance, not for every possible answer.
- Not opened: correction-register.md, the other audit reports, Git history, DA-first-pass, decision/DA-graphs.
