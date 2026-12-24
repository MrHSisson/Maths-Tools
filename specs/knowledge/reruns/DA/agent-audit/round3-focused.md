# DA round 3: focused check of methods, add/remove-edge claims and the owner's method

Scope: the "how to do or show" rows, method lists, add/remove-edge and least/greatest claims in roadmap.md (2.8 to 2.11, 3, 3.1, 3.2) and the matching catalogues.md rows (F-rows, F9 and F13 chain descriptions, question styles).

**Result: 1 blocker, 5 discrepancies.** The add-edge and least/greatest tables and the owner's method held up under script.

## Blocker

**B1. "Counting faces" is stated to be unable to rule out planarity, and the how-to table leaves out a textbook method that does.**
- Location: roadmap 2.10 ("Counting faces does not prove non-planarity"); roadmap 3.1, Planar row, "To rule it out" ("counting faces does not work").
- What is wrong: the edge bound is a face-counting argument and does prove non-planarity. O28 pp.859-860 derive E ≤ 3V − 6 and E ≤ 2V − 4 from face counts and use them on K₅ and K₃,₃. O28 Example 2(a), pp.861-862, asks for exactly this (non-planar from the numbers of edges and vertices) on a 6-vertex, 13-edge graph. The 3.1 row offers only a Kuratowski subgraph. This also clashes with catalogues F-18, which says breaking a bound proves non-planar. A lesson or checker built from the roadmap would reject a correct textbook answer.
- What is true in the current wording: counting faces in one's own drawing of a non-planar graph proves nothing (C-13(c) report), and C-13's graph (14 edges, 8 vertices) does not break the bound.
- Suggested correction, both places: "Counting the faces of a drawing does not prove non-planarity (C-13(c) report). The edge bound does when it is broken: simple planar, V ≥ 3, E ≤ 3V − 6 (bipartite 2V − 4); meeting it proves nothing (O28 pp.859-862; F-18; beyond the DA wording (J); no scheme in either pack lists it, and C-19(b) asks for Kuratowski)."

## Discrepancies

**D1. H1 E1.11 is used as evidence for the wrong thing.**
- Location: catalogues F-25 ("ruling out only the direct subgraphs is not enough (H1-D10)"); roadmap 2.10, the H1 E1.11 bullet, which follows the point about subdivisions; catalogues section 5 also lists E1.11 as a model "argue that there is none" without flagging it.
- Check: the first graph of E1.11 (p19) contains K₃,₃ **directly**, sets {A,C,E} and {B,D,F} (page and script; books-notes H1-D10 gives the same sets). The book missed a direct subgraph. It is not an example of a hidden subdivision.
- Correction: drop the H1-D10 citation from F-25. In 2.10 say the book missed a K₃,₃ that is there directly. For "direct subgraphs are not enough", use the folder's own example (K₃,₃ with one edge subdivided).

**D2. Ruling out K₅ is incomplete when counting fails.**
- Location: roadmap 2.10 ("If exactly six vertices are then left…", and step 5 of the owner's method); section 3 and 3.1 ("testing the six that are left").
- The six-vertex sentence speaks only of K₃,₃. K₅ with one pendant edge, after the reduction, still has six vertices, no K₃,₃, and is non-planar through K₅. So both graphs must be tested. Loops and repeated edges should be deleted first: otherwise K₅ with one edge subdivided, and one half of that edge doubled, passes both direct tests. By script over every simple graph on six vertices with no degree-2 vertex, testing both K₅ and K₃,₃ as subgraphs is then enough.
- Step 5 gives no method when five or more vertices have degree 4 or more (for example the planar 6-vertex, 12-edge graph of C1 WE1.20). Say that drawing it, or the six-vertex test where it applies, is then needed.
- Sections 3 and 3.1 should say the six-vertex test applies only when exactly six are left.

**D3. "Can it have these degrees" (section 3) has no argument for lists that pass both checks.**
- C1 MP5 (degrees 1, 3, 3, 3; in cases.md): even sum and within the limits, yet no simple connected graph. C-28(b)(iii) needs the same idea.
- Add: passing the checks is not enough; a vertex of degree n − 1 joins every other vertex, so k such vertices force every degree to be at least k.

**D4. Section 3.1, "To show it", leaves out writing the route or the count the exams use.**
- Semi-Eulerian and Eulerian: writing a trail is also a proof, and C-1(b)(ii) asks for one.
- Tree, "To rule it out": also "the edge count is not n − 1" (accepted by the C-4(c)(ii) scheme as recorded).

**D5. Wording in 2.10.** "Extra degree-2 vertices" means degree 2 **in the subgraph**. In the whole graph the vertices along a path may have higher degree. Say so.

## Claims tested that held

- **3.2 adding edges** (connected; Eulerian with multiple edges; semi-Eulerian; Hamiltonian, all three cases; tree). Brute force over every simple graph up to 7 vertices: no counterexample. The quoted values for L-15, L-16, L-38 and L-51 agree with the question drawings; L-38 simple Eulerian 4 and the K₄ case are right.
- **3.2 removing edges:** sound by argument.
- **Least and greatest:** L-13 gives 39, then 46 simple, 60 multi, 65 with loops; L-13(c) 53 and the targets of L-22, L-30 and L-32 are attainable as stated. The two-shortest / shortest / none statement and the 3n − 6, n − 1 and route lower bounds are right.
- **Owner's method:** steps 1 to 4 are valid. The stated limit is right: the subdivided K₃,₃ is non-planar and the neighbour test fails at every vertex. With the pendant edge added, the new vertex has degree 3, is a main vertex of no subdivision, and deleting it leaves a planar graph.
- **2.10 counts and reductions:** the degree and edge minima; removing degree-2 vertices preserves planarity (script, up to 7 vertices); both bipartite shortcuts are unsafe as said; C1 WE1.23a is complete as said.
- **2.9:** the Hamiltonian-cycle redrawing method (H1 pp.7-9), including "no split means not planar"; setting loops, multiple edges and pendant edges aside (O28 p859).
- **3.1 other rows,** F-10, F-11 (script), F-14, F-23, F-24, F-25's counting rule, the Hamiltonian obstructions, and the 2.11 ways to disprove isomorphism, against the entry records and cases.md rows.

## Checked and not checked

- **Read in full:** roadmap.md, catalogues.md, cases.md, exam-record-current.md, exam-record-legacy.md from the defects list and L-1 onwards.
- **Page images viewed:** O28 pp.859-862; H1 pp.7-9, 13, 17-20; C1 pp.16-19, 21; O12 pp.357-358; L1 pp.9-12, 26, 33; L1m pp.35, 36, 45.
- **Not viewed:** all other pages, including the whole of the current pack and its schemes, and the L-13, L-15 and L-16 scheme pages. Claims about those rest on the entry records.
- **Scripts:** the graph atlas stops at 7 vertices; multigraph starting graphs were not enumerated for the add-edge rules.
- **Independence:** the earlier audit reports in agent-audit/ were not opened. A search across the folder's .md files did print two lines of correction-register.md (on H1 E1.11 / C1 WE1.23a and the H1 search advice). D1 rests on the page and a script, not on those lines.
