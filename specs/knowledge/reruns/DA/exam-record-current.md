# DA Graphs: current exam record and specification

Status: built and audited by agents; a later Codex audit (27 Dec 2026) found two blockers; its fixes were checked by a fresh agent with no blocker left; not independently approved.

Sources: `spec.pdf` (A level 7367, version 1.1, 19 October 2017, printed pages 27-28), `AS.pdf` (AS 7366, version 1.2, 11 January 2018, printed page 21), `C.pdf` (questions, 19 pages), `Cm.pdf` (schemes and reports, 24 pages). Page numbers below are PDF page numbers: `Q p` = `C.pdf`, `S p` = `Cm.pdf` scheme, `R p` = `Cm.pdf` report.

Every answer here was solved from the question page and figure before the scheme was opened. Judgements are marked (J). Questions are described, not copied. People named in questions are replaced by "a student" or by initials.

**Series, year and level:** `C.pdf` and `Cm.pdf` print none on any page. No entry can be dated or assigned to an AS or A level paper from the pack itself. Two weak clues, neither a date (J): the AO codes are printed as `AO1.1a` style for C-25 to C-31 and as `1.1a` style for C-1 to C-24; the C-28 report (R p24) calls the specification "new".

## Specification clauses (spec p1-2; AS p1)

| Clause | Content (in our words) | AS | A level |
|---|---|---|---|
| DA1 | Language of graphs: vertex, edge, trail, cycle, connected, degree, subgraph, subdivision, multiple edge, loop | yes | yes |
| DA2 | Identify or prove properties, including Eulerian, semi-Eulerian, Hamiltonian | yes | yes |
| DA3 | Euler's formula for connected planar graphs | yes | yes |
| DA4 | Kuratowski's theorem to decide planarity | **no** | yes |
| DA5 | Complete and bipartite graphs, including adjacency matrices and the complement of a graph | yes | yes |
| DA6 | Simple graphs, simple-connected graphs, trees | yes | yes |
| DA7 | Recognise and find isomorphism between graphs | **no** | yes |

Cross-topic clauses that appear in this pack: DB1 (node, arc, weight), DB2 (spanning trees), DB5 (evaluate and refine network models), printed on spec p28. Linear programming (DD) appears in C-28(a); its clauses are not on the DA pages read here.

The word "path" is not in DA1's list (spec p27); "trail" and "cycle" are.

## Index of entries

Pages: question / scheme / report. "Beyond AS" means the scheme's route needs DA4 or DA7 (J); the pack prints no level.

| ID | Marks | Q p | S p | R p | Topic (J) | Clauses (J) | Beyond AS (J) |
|---|---:|---|---|---|---|---|---|
| C-1 | 3 | 1 | 2 | 21 | DA | DA1, DA2 | |
| C-2 | 1 | 1 | 2 | 21 | DA | DA6 | |
| C-3 | 4 | 2 | 2-3 | 21 | DA (bipartite, allocation) | DA5 | |
| C-4 | 10 | 2-3 | 3-4 | 21 | DA | DA2, DA3, DA5, DA6 | |
| C-5 | 1 | 3 | 4 | 21 | DA | DA3 | |
| C-6 | 1 | 3 | 4 | 21 | DA | DA5 | |
| C-7 | 1 | 4 | 4 | 22 | DA | DA1, DA2 | |
| C-8 | 4 | 5 | 5 | 22 | DB (spanning tree) | DB2 | |
| C-9 | 1 | 6 | 5 | 22 | DA | DA2, DA3, DA5, DA6 | |
| C-10 | 1 | 6-7 | 5 | 22 | DA | DA1, DA6 | |
| C-11 | 7 | 7-8 | 5-6 | 22 | DA | DA1, DA2, DA3 | |
| C-12 | 1 | 8 | 6 | 22 | DA | DA3 | |
| C-13 | 9 | 8-9 | 6-7 | 22 | DA | DA2, DA3, DA4, DA6, DA7 | yes (b, c) |
| C-14 | 2 | 9 | 7 | 22 | DA | DA1, DA6 | |
| C-15 | 3 | 10 | 8 | 23 | DA | DA3 | |
| C-16 | 1 | 11 | 8 | 23 | DA | DA4, DA5 | yes |
| C-17 | 1 | 11 | 8 | 23 | DA | DA3 | |
| C-18 | 7 | 11 | 8-9 | none | DA | DA2, DA5 | |
| C-19 | 8 | 12 | 10 | none | DA | DA3, DA4, DA5 | yes (b) |
| C-20 | 1 | 12 | 10 | none | DA | DA1, DA2 | |
| C-21 | 4 | 13 | 11 | none | DA | DA2, DA3 | |
| C-22 | 7 | 13-14 | 12 | none | DB (spanning tree) | DB2, DB5, DA6 | |
| C-23 | 7 | 14 | 13 | none | DB (spanning tree) | DB2, DB5 | |
| C-24 | 4 | 15 | 14 | none | DA | DA2, DA3 | |
| C-25 | 6 | 15-16 | 15 | 23 | DA (bipartite, allocation) | DA1, DA5 | |
| C-26 | 1 | 16 | 16 | 23 | DA | DA1 | |
| C-27 | 6 | 16-17 | 17 | 23 | DA | DA2, DA3, DA5 | |
| C-28 | 14 | 17-18 | 18-19 | 24 | DD (a) + DA (b, c) | DA1, DA2, DA6 | |
| C-29 | 1 | 19 | 19 | none | DA | DA1 | |
| C-30 | 1 | 19 | 19 | none | DA | DA3 | |
| C-31 | 1 | 19 | 20 | none | DA | DA3, DA4 | possibly (see entry) |

31 entries, 119 marks (summed by script). `Cm.pdf` p1 is blank apart from the footer.

---

## C-1 (3 marks) Degrees, Eulerian, semi-Eulerian

**Given.** Drawn graph, vertices A, B, C, D, edges AB, AC, AD, BC, CD (a triangle with a vertical line from the apex to the middle of the base).

### (a) 1 mark
- **Ask.** Fill a table with the degree of each vertex.
- **Steps.** Count edge ends: A 3, B 2, C 3, D 2.
- **Carries forward.** The degrees decide (b).
- **Scheme.** B1 (1.1b): all four degrees correct.
- **Report (R p21).** "Nearly all students" got the mark.

### (b)(i) 1 mark
- **Ask.** A claim that the graph is Eulerian: say whether it is right, with a reason.
- **Steps.** A and C have odd degree, so not Eulerian.
- **Scheme.** E1 (2.4): mentions the odd-degree vertices and concludes the statement is incorrect.
- **Report.** "Just under 90%".

### (b)(ii) 1 mark
- **Ask.** A second claim, that the graph can be drawn without lifting the pen or repeating an edge: write a route showing it is true.
- **Steps.** Exactly two odd vertices, so an Eulerian trail runs from A to C (or C to A). Example A B C A D C.
- **Alternatives.** 6 trails from A: ABCADC, ABCDAC, ACBADC, ACDABC, ADCABC, ADCBAC; their 6 reversals start at C (script).
- **Scheme.** B1 (1.1b): a correct route starting and ending at A and C. Printed example ABCDAC.
- **Report.** "Slightly more successful", "just over 90%".
- **Printed defect.** Question and scheme say "path"; the route must repeat vertices, so it is a trail (DA1 term).

## C-2 (1 mark) Fewest edges of a simple connected graph

- **Given.** Simple connected graph, n vertices, n at least 2. Circle one of: n − 1, n, n + 1, n(n − 1)/2.
- **Steps.** A tree is the smallest connected graph: n − 1.
- **Scheme.** B1 (1.1b): first option.
- **Report (R p21).** "Nearly three-quarters".

## C-3 (4 marks) Bipartite graph and allocation

**Given.** Table of which of five tasks V, W, X, Y, Z each of five people (A, G, J, S, T) can do: A: V, X, Y; G: W, Y; J: V, Z; S: V, W, X; T: Y. Each person gets exactly one task.

### (a) 2 marks
- **Ask.** Draw the bipartite graph.
- **Layout.** Two columns of five labelled dots, people and tasks; 11 edges.
- **Scheme.** M1 (1.1a): bipartite graph with both sets of five labelled and at least 5 correct edges. A1 (1.1b): fully correct and labelled.
- **Report.** "Nearly all" could translate the table; "over 90%" gave the correct graph.

### (b) 2 marks
- **Ask.** All ways of giving each person one task.
- **Order of choices.** Forced first: T can only do Y; so G takes W; Z can only go to J; A and S then share V and X.
- **Answer.** (A-V, G-W, J-Z, S-X, T-Y) and (A-X, G-W, J-Z, S-V, T-Y). Exactly two.
- **What carries forward.** The edges of (a).
- **Scheme.** M1 (1.1a): at least one correct assignment. A1 (1.1b): both and no others. No working is asked for: the two lists are the whole answer.
- **Report.** "Just under 70%" got both marks; most found one, "some struggled" with the second.

## C-4 (10 marks) Euler's formula with unknown n, then Eulerian / semi-Eulerian cases

**Given.** Connected planar graph G with n² vertices, 2n edges, 3n − 4 faces, n an integer.

### (a)(i) 3 marks
- **Ask.** Show n = 2.
- **Steps.** v − e + f = 2 gives n² − 2n + 3n − 4 = 2, so n² + n − 6 = 0, n = 2 or −3. Reject −3 (edges 2n and faces 3n − 4 would be negative).
- **Scheme.** B1 (1.2): recalls v − e + f = 2. M1 (3.1a): three-term quadratic in n. R1 (2.1): complete argument to n = 2, including the rejection.
- **Report.** "Just over half" got all 3; most formed the quadratic, fewer justified the rejection. Valid reasons: edges cannot be negative or faces at least 1. Some wrongly argued the vertex count could be negative (n² cannot).
- **Printed defect (S p3).** An unmatched ")" after "= 2" in the worked line.

### (a)(ii) 1 mark
- **Answer.** 4 vertices, 4 edges, 2 faces.
- **Scheme.** B1 (3.2a). **Report.** "Nearly all".

### (b)(i) 1 mark
- **Ask.** Draw G if it is Eulerian.
- **Steps.** Connected, 4 vertices, 4 edges, all degrees even: every degree is 2, so a 4-cycle.
- **Alternatives.** None up to isomorphism, even allowing loops and multiple edges (script). Any drawing of the 4-cycle.
- **Scheme.** B1 (1.1b): correct graph (square shown).
- **Report.** "Over 95%"; some drew no vertex dots and lost the mark.

### (b)(ii) 2 marks
- **Ask.** Judge a claim that the Eulerian G is also bipartite.
- **Steps.** A 4-cycle splits into two sets of opposite corners, each edge joining the sets: claim valid.
- **Scheme.** B1 (1.1b): redraws it as bipartite, or says the vertices form two distinct sets, or says it is isomorphic to K(2,2). A1 (2.3): concludes valid.
- **Alternatives.** The three B1 routes above; isomorphism wording is optional, so no A level content is required (J).
- **Report.** "Just over one-third" got both.

### (c)(i) 1 mark
- **Ask.** Draw G if it is semi-Eulerian.
- **Steps.** Exactly two odd vertices: a triangle with one pendant edge (degrees 3, 2, 2, 1).
- **Alternatives.** That is the only simple one. The question does not say G is simple: four further connected 4-vertex, 4-edge graphs with loops or multiple edges have exactly two odd vertices (script).
- **Scheme.** B1 (1.1b): correct graph (the triangle with pendant edge shown).
- **Report.** "Just under 90%"; errors: only three edges; four vertices and edges but all four degrees odd.

### (c)(ii) 2 marks
- **Ask.** Judge a claim that the semi-Eulerian G is a tree.
- **Steps.** G has a cycle (equivalently 4 edges on 4 vertices, or 2 faces); a tree has no cycle (3 edges on 4 vertices): not valid.
- **Carries forward.** (a)(ii) values.
- **Scheme.** M1 (1.1b): states G has a cycle, or has 4 vertices and 4 edges, or has 2 faces. A1 (2.3): explains why it is not a tree and concludes the claim is invalid.
- **Report.** "Over half" got at least 1; "just over a quarter" got both. Most spotted the cycle or two faces but did not say why that rules out a tree.

## C-5 (1 mark) Euler's formula recall

- **Ask.** Circle the correct formula from v + e + f = 2, v − e + f = 2, v − e − f = 2, v + e − f = 2.
- **Scheme.** B1 (1.2): v − e + f = 2.
- **Report (R p21).** "The vast majority".

## C-6 (1 mark) Edges of K(m,n)

- **Ask.** Circle from m/n, m − n, m + n, mn.
- **Answer.** mn.
- **Scheme.** B1 (2.2a).
- **Report.** "The vast majority"; "some" used a small diagram.

## C-7 (1 mark) Which drawing is semi-Eulerian

- **Given.** Four unlabelled graphs: (1) a triangle with a loop at two of its vertices; (2) a 4-cycle; (3) a 4-cycle with one diagonal; (4) a square with a centre vertex joined to all four corners.
- **Steps.** Count odd vertices: (1) 0, (2) 0, (3) 2, (4) 4. Answer (3).
- **Scheme.** B1 (1.1b): third box.
- **Report (R p22).** "The vast majority", "often" writing degrees on the diagrams.

## C-8 (4 marks) Minimum spanning tree from a drawn network

**Given.** Road network, villages A to G, 12 arcs in miles: AB 15, AC 12, AF 20, BC 14, BE 24, BF 18, CD 22, CE 13, DE 8, DG 23, EF 30, EG 19.

### (a) 3 marks
- **Ask.** Draw the minimum spanning tree.
- **Working.** Kruskal: DE 8, AC 12, CE 13, BC 14, (AB 15 rejected, cycle), BF 18, EG 19. Six arcs. All weights differ: no ties, unique tree (script).
- **Scheme.** M1 (3.4): tree with all vertices labelled and at least four correct edges. M1 (1.1a): spanning tree, all vertices labelled, exactly 6 edges. A1 (1.1b): the fully correct minimum tree, all labelled.
- **Right answer with no working.** The marks are all for the drawing; no algorithm order is required by the scheme.
- **Report (R p22).** "The vast majority" got 3; common error AB in place of BC, "often" 2 of 3.

### (b) 1 mark
- **Answer.** 84 miles.
- **Carries forward.** Their tree.
- **Scheme.** B1F (1.1b): correct total for their tree; units may be missing.
- **Report.** "Many" gained it by follow-through after using AB.

## C-9 (1 mark) Properties from an adjacency matrix

- **Given.** "Simple-connected" G, matrix on A to D giving edges AB, AC, AD, BC, CD (the C-1 graph). Tick one: tree, complete, Eulerian, planar.
- **Steps.** 5 edges on 4 vertices (not a tree); BD missing (not complete); A and C odd (not Eulerian); planar.
- **Scheme.** B1 (1.1b): planar.
- **Report (R p22).** "The vast majority".

## C-10 (1 mark) Which diagram is a simple connected subgraph

- **Given.** G on P to W, 13 edges: PQ, QR, RS, SP, PU, ST, RW, TU, TW, and two each of UV and VW. Four ring-shaped diagrams: (1) an 8-cycle P Q R S T U V W P; (2) the path P Q R S T U V W; (3) that path without ST; (4) the path P to W with UV and VW doubled.
- **Steps.** (1) uses WP, not in G. (3) is disconnected. (4) is not simple. Answer (2).
- **Scheme.** B1 (1.1b): the second diagram.
- **Report (R p22).** "The majority".

## C-11 (7 marks) Draw from degree sum; Euler's formula with unknown x

### (a) 1 mark
- **Ask.** Draw a graph on 2 vertices with degree sum 6.
- **Steps.** 3 edges.
- **Alternatives.** Six graphs up to isomorphism with loops and multiple edges (three parallel edges; one edge plus a loop at each end; two parallel edges plus one loop; one edge plus two loops at one end; and two disconnected ones: three loops at one vertex, or two loops at one and one at the other) (script).
- **Scheme.** B1 (1.1b): 2 vertices and 3 edges (three parallel edges shown). It does not ask for connected.
- **Report (R p22).** 90% got it; most common error was too many edges.

### (b) 6 marks
- **Given.** Planar Eulerian P with at least one vertex of degree x (positive integer); vertices 18(x − 1), edges x(5x + 1), faces 4x(x − 2).
- **Ask.** Sum of all degrees, fully justified.
- **Steps.** 1. Eulerian means connected, so v − e + f = 2. 2. 18x − 18 − 5x² − x + 4x² − 8x = 2 gives x² − 9x + 20 = 0. 3. x = 4 or 5. 4. All degrees are even in an Eulerian graph, so x is even: x = 4. 5. e = 84. 6. Degree sum 2e = 168. Check: v 54, e 84, f 32.
- **Scheme.** B1 (1.2): Euler's formula for connected planar graphs (may be implied). M1 (3.1a): equation in x from it, one sign error allowed. A1 (1.1b): both roots. E1 (1.1b): states all vertices of an Eulerian graph have even degree. M1 (2.2a): deduces x = 4. A1 (3.2a): 168.
- **Report.** "Most discriminating question on the paper"; "approximately one-quarter" got all 6; "nearly 90%" formed and solved the quadratic, fewer justified the single root.
- **Note.** The stem says planar, not connected; connectivity comes from "Eulerian", and the scheme does not say so.

## C-12 (1 mark) Faces of a drawn graph

- **Given.** The triangle-with-middle-line graph (4 vertices, 5 edges), called simple-connected. Circle 2, 3, 4 or 5.
- **Steps.** f = 2 − 4 + 5 = 3 (two triangles and the outer face).
- **Scheme.** B1 (1.1b): 3.
- **Report (R p22).** "Over 90%".

## C-13 (9 marks) Simple, Eulerian, isomorphism, non-planarity

**Given.** Drawn G, 8 vertices in two rows (top t1 to t4, bottom b1 to b4, left to right). Edges: t1t2, t1b1, b1b2, t2b2, t2b3, t2b4, b2t3, b2t4, t3t4, t3b3, t3b4, t4b3, t4b4, b3b4. So 14 edges; degrees t1 2, b1 2, the other six 4.

### (a)(i) 2 marks
- **Ask.** Is G simple? Reason.
- **Steps.** No loops and no multiple edges: simple.
- **Scheme.** M1 (1.1a): no multiple edges, or no loops. A1 (2.2a): both, then deduces simple.
- **Report.** "The majority" gave one reason; "less than half" gave both.

### (a)(ii) 2 marks
- **Ask.** Explain why G is Eulerian.
- **Steps.** Connected and every degree even.
- **Scheme.** M1 (2.4): connected, or all degrees even. R1 (2.1): argument using both conditions.
- **Alternative (J).** Writing an Eulerian cycle would also prove it; the scheme does not mention this.
- **Report.** "Nearly 90%" stated even degrees; "less than 10%" also stated connected.

### (b) 2 marks (DA7, beyond AS)
- **Ask.** H has degrees 2, 2, 4, 4, 4, 4, 4, 4. Comment on whether it is isomorphic to G.
- **Steps.** Same degree sequence as G; that is necessary, not sufficient, so H may or may not be isomorphic. A non-isomorphic connected simple graph with these degrees exists, and it can even be planar (script).
- **Scheme.** M1 (1.1a): the degrees are the same. A1 (2.2b): H may be isomorphic; must not be a definite statement.
- **Report.** "Just under three-quarters" saw the same degrees; "fewer than 25%" saw this does not settle it.

### (c) 3 marks (DA4, beyond AS)
- **Given.** v − e + f = 2 holds under conditions.
- **Ask.** Prove G does not meet them.
- **Steps.** The formula needs a connected planar graph. G is connected, so show it is not planar: {t2, t3, t4} and {b2, b3, b4} are joined in all nine pairs, a K(3,3) subgraph (the only one, script). By Kuratowski G is not planar.
- **Scheme.** B1 (1.2): formula only for (connected) planar graphs. M1 (3.1a): G is non-planar because it contains a subgraph isomorphic to K(3,3). R1 (2.1): refers to Kuratowski and concludes the conditions fail.
- **Note.** The scheme does not require the two vertex sets to be named.
- **Note (J).** Counting faces cannot work, and e ≤ 3v − 6 gives 14 ≤ 18, no contradiction.
- **Report.** "Approximately half" got one or more; the most common zero was a numerical face-counting attempt; those who spotted K(3,3) "typically" got all 3.

## C-14 (2 marks) Subgraphs that are trees or simple-connected

**Given.** Connected G on 4 vertices (P top left, Q top right, R bottom left, S bottom right): PQ twice, PR three times, PS, RQ, RS twice. Subgraphs A and B each have 4 vertices.
- **(a) 1 mark.** A is a tree with x edges: x = 3 (circle 3, 4, 5, 9). Scheme B1 (1.2): 3.
- **(b) 1 mark.** B is simple-connected with y edges; largest y: the distinct joined pairs PQ, PR, PS, QR, RS give 5 (circle 3, 4, 5, 9). Q and S are never joined, so not 6. Scheme B1 (1.1b): 5.
- **Report (R p22).** "Most" got (a); "fewer" got (b), possibly because "simple-connected" is more demanding than "tree".

## C-15 (3 marks) Euler's formula, then show planar by redrawing

### (a) 2 marks
- **Given / ask.** Connected planar graph, 9 vertices, 20 edges: use Euler's formula to find f.
- **Steps.** 9 − 20 + f = 2, f = 13.
- **Scheme.** M1 (1.1a): uses Euler's formula, or gets 13 without it. A1 (1.1b): correct f, CSO.
- **Right answer with no working.** 13 alone is named in the M1 line.
- **Report (R p23).** "The vast majority" used the formula; errors "often" from misquoting it.

### (b) 1 mark
- **Given.** J drawn on a 3 × 3 grid A to I: the 8 outer side edges, 8 edges from centre E to every other vertex, and diagonals DB, BF, DH, FH. Each of the four small squares has one crossing. A second figure gives the nine dots.
- **Ask.** Redraw J on the dots to show it is planar.
- **Steps.** Keep the side and centre edges; draw DB, BF, FH and HD as curves outside the square, past A, C, I and G.
- **Alternatives.** Many planar drawings exist (J); for example some could move a different edge of a crossing pair.
- **Scheme.** B1 (1.1b): J correctly drawn in planar form (the four-outer-curves drawing shown).
- **Report.** "More challenging than was anticipated": many partial attempts; "some" copied the figure unchanged, others omitted arcs.

## C-16 (1 mark) Graph containing K5

- **Given.** G has a subgraph isomorphic to K5. Tick what must be true: not connected, not Hamiltonian, not planar, not simple.
- **Steps.** K5 is non-planar, so G is. The other three fail for G = K5.
- **Scheme.** B1 (1.2): not planar.
- **Report (R p23).** "Nearly all".

## C-17 (1 mark) Faces by Euler's formula

- **Given.** Connected planar, 12 vertices, 18 edges. Circle 4, 8, 28, 32.
- **Answer.** 8. **Scheme.** B1 (1.1b). **Report.** "Nearly all".

## C-18 (7 marks) Adjacency matrix: complete, Eulerian, complement

**Given.** "Simple" G, 5 × 5 matrix on A to E: edges AB, AC, BC (a triangle) and DE (separate). No report.

### (a) 2 marks
- **Ask.** Use the matrix to explain why G is not complete.
- **Steps.** A complete graph has 1 in every off-diagonal place; for example row A, column D is 0.
- **Scheme.** M1 (1.1a): identifies a missing edge in the matrix. A1 (2.4): explains why G is therefore not complete.

### (b) 2 marks
- **Ask.** Eulerian, semi-Eulerian or neither, with reason.
- **Steps.** Disconnected, so neither. Trap: exactly two vertices (D, E) are odd.
- **Scheme.** M1 (2.4): explains G is not Eulerian by noting it is not connected, or that it has two vertices of odd degree. A1 (2.2a): neither.
- **Note (J).** "Two odd vertices" alone does not support "neither" (in a connected graph it gives semi-Eulerian); connectivity is the reason.

### (c) 3 marks
- **Ask.** Draw the complement of G.
- **Steps.** Join every pair not joined in G: AD, AE, BD, BE, CD, CE (this is K(3,2)). Degrees A 2, B 2, C 2, D 3, E 3.
- **Scheme.** M1 (1.1a): 5 vertices labelled A to E. M1 (1.1a): simple-connected 5-vertex graph with degrees 2, 2, 2, 3, 3. A1 (1.1b): fully correct.

## C-19 (8 marks) Euler's formula in two unknowns; K6 not planar

No report.

### (a) 6 marks
- **Given.** Connected planar graph: (x + 1)² vertices, 25 + 2x − 2y edges, (y − 1)² faces, x > 0, y > 0.
- **Ask.** All possible vertex, edge and face numbers.
- **Steps.** 1. (x+1)² − (25+2x−2y) + (y−1)² = 2. 2. Simplifies to x² + y² = 25. 3. Positive integer pairs (3, 4) and (4, 3); (5, 0) excluded. 4. (3,4): 16 vertices, 23 edges, 9 faces. (4,3): 25, 27, 4.
- **Integers (J).** The question does not state x, y are integers. They are forced: the vertex and face counts are whole numbers and x² + y² = 25 then has no other solution with those counts.
- **Scheme.** M1 (3.1a): uses Euler's formula. A1 (1.1b): correct equation in x and y. M1 (1.1a): expands and simplifies their equation. A1 (1.1b): the two integer pairs. A1 (3.2a): one correct set of numbers. A1 (3.2a): both sets and no others.
- **Right answer with no working.** The scheme does not say.
- **Printed defect (S p10).** First line of the typical solution reads "(x + 1²", missing ")".

### (b) 2 marks (DA4, beyond AS)
- **Ask.** Explain, fully justified, why K6 is not planar.
- **Steps.** K6 contains K5 (delete any vertex), so by Kuratowski it is not planar.
- **Alternatives.** Contains K(3,3) (scheme). 15 edges > 3 × 6 − 6 = 12 is also valid mathematics (J) but the scheme does not list it and its R1 asks for Kuratowski.
- **Scheme.** E1 (2.4): K6 has a subgraph K5, or K(3,3). R1 (2.1): rigorous proof with reference to Kuratowski's theorem.

## C-20 (1 mark) Eulerian and Hamiltonian together

- **Given.** 5 vertices, 6 edges: a pentagon with one side doubled. Tick: Eulerian and Hamiltonian; Eulerian not Hamiltonian; semi-Eulerian and Hamiltonian; semi-Eulerian not Hamiltonian.
- **Steps.** Degrees 3, 3, 2, 2, 2: semi-Eulerian. The pentagon is a Hamiltonian cycle.
- **Scheme.** B1 (1.2): semi-Eulerian and Hamiltonian. No report.

## C-21 (4 marks) Deduce x for an Eulerian planar graph

- **Given.** Connected planar Eulerian P with at least one vertex of degree x; vertices 3x + 6, edges x² + 8x, faces 2x² + 2.
- **Ask.** Deduce x, fully justified.
- **Steps.** 3x + 6 − x² − 8x + 2x² + 2 = 2 gives x² − 5x + 6 = 0, x = 2 or 3. Degrees are even, so x = 2 (v 12, e 20, f 10).
- **Scheme.** M1 (3.1a): uses Euler's formula (may be implied). M1 (1.1a): correct unsimplified equation. A1 (1.1b): two solutions, CAO. R1F (2.2a): x = 2 with the argument that only even x is possible for an Eulerian graph; follow-through on their odd and even roots.
- No report.

## C-22 (7 marks) Minimum spanning tree from a table, then a changed network

**Given.** Seven statues A to G joined directly or indirectly by paths; some paths to be widened. No report.

### (a) 2 marks
- **Ask.** Why at least six paths must be widened.
- **Steps.** All 7 statues must be connected by the wide paths; a connected graph on 7 vertices needs at least 6 edges (a spanning tree).
- **Scheme.** B1 (3.3): uses a model to explore the minimum number. E1 (2.4): explains all statues still need to be connected and reasons the minimum is 6.
- **Disagreement (S p12).** The typical solution argues from one statue joined to all others. The table allows no such star (no statue has more than five direct paths), and it would not show that no choice uses fewer than six. The tree in (b) shows that six are enough.

### (b) 3 marks
- **Given.** Table of trees to remove per path (dash = no path): AB 4, AC 7, BC 6, BD 2, BE 3, CE 3, CG 4, DE 4, DF 5, EF 3, EG 7, FG 6.
- **Ask.** Minimum number of trees removed, fully justified.
- **Working expected.** Prim on the table from A: AB 4, BD 2, BE 3, then CE 3 and EF 3 (tie, either order), then CG 4. Total 19. The tree is unique (script). Kruskal gives the same set: BD, BE, CE, EF, AB, CG (DE 4 rejected).
- **Scheme.** M1 (3.4): uses a model, such as a clear attempt at Prim in the table (may be implied). A1 (1.1b): correct arcs. A1 (1.1b): correct total 19 and full justification by a minimum spanning tree algorithm.
- **Right answer with no working.** 19 alone does not meet the last A1, which requires the algorithm; the scheme does not say what else a bare answer earns.

### (c) 2 marks
- **Given.** One new wide path with no trees removed may be built, either AD or AF.
- **Ask.** Explain how (b) is adapted to get the new minimum.
- **Steps.** Add the weight-0 arc; it makes a cycle (A-D-B-A, or A-F-E-B-A) whose heaviest arc is AB 4. Remove AB. New minimum 15, for either choice (script).
- **Carries forward.** The tree of (b).
- **Scheme.** M1 (3.4): considers the weights of the tree arcs at A, D and F. A1 (2.4): AB should not be used, as the largest weight of the arcs connected to A, D and F. The typical solution names AB as removed and AD or AF as built, and does not give 15.
- **Imprecision (S p12).** The A1 line says "all the arcs connected to A, D and F". That is true only of tree arcs; in the table AC 7, FG 6 and DF 5 are larger.

## C-23 (7 marks) Cable network: minimum spanning tree and cost

**Given.** Six offices: Education (E), Housing (H), Refuse Collection (R), Payroll (P), Social Care (S), Transport (T). Cable lengths in metres: EH 27, ER 13, EP 35, ES 16, ET 24, HR 29, HP 30, HS 22, HT 24, RP 26, RS 23, RT 17, PS 20, PT 40, ST 21. Cable costs £8 per metre. No report.

### (a)(i) 4 marks
- **Working.** Prim from E (or Kruskal): ER 13, ES 16, RT 17, PS 20, (ST 21 rejected by Kruskal), HS 22. Length 88 m, cost £704. No ties among chosen arcs; unique tree (script).
- **Scheme.** M1 (3.3): models as a spanning tree by listing or drawing five labelled arcs (may be implied; initials allowed). M1 (3.4): at least four tree arcs correct. A1 (1.1b): total length 88 (may be implied by £704). A1F (3.2a): their length turned into a cost, unit required.
- **Right answer with no working.** The scheme lets the first M1 and the A1 be implied; it does not say what a bare £704 earns overall.

### (a)(ii) 1 mark
- **Ask.** Why the real total cost is likely to differ.
- **Scheme.** E1 (2.4): a plausible reason in context. Example: telephones must also be bought.
- **Alternatives (J).** Labour, cable not running in straight lines, waste.

### (b) 2 marks
- **Given.** E cannot be joined directly to T.
- **Steps.** ET (24) is not in the tree, so the minimum length and cost are unchanged.
- **Scheme.** M1 (2.4): E is not directly joined to T in their tree. A1 (2.2a): the cost does not change.
- **Printed defect (S p13).** "Refuge Collection" for "Refuse Collection".

## C-24 (4 marks) Faces and a wrong semi-Eulerian claim

**Given.** Planar P drawn as a cube in perspective with one extra diagonal across the top face: 8 vertices, 13 edges. Degrees: the two ends of the diagonal 4, the other six 3. No report.

### (a) 2 marks
- **Steps.** f = 2 − 8 + 13 = 7.
- **Scheme.** M1 (1.1a): uses Euler's formula, or redraws with no crossings (may be implied). A1 (1.1b): 7 faces.

### (b) 2 marks
- **Ask.** Judge a claim that P is semi-Eulerian because it is connected with exactly two vertices of even degree.
- **Steps.** The condition is exactly two vertices of odd degree; P has six, so it is neither Eulerian nor semi-Eulerian. Claim wrong.
- **Scheme.** M1 (2.4): states the semi-Eulerian condition. A1 (2.3): applies it to P and concludes the claim is incorrect (typical solution: six odd vertices).

## C-25 (6 marks) Bipartite definition, musicians and instruments

### (a) 1 mark
- **Ask.** Define a bipartite graph.
- **Scheme.** B1 (AO1.2): two sets of vertices, with no connection between vertices of the same set.
- **Report (R p23).** "Most" gave two sets; a common omission was that vertices in the same set are not directly joined.

### (b)(i) 2 marks
- **Given.** J: bassoon, clarinet. K: bassoon, oboe, violin. L: clarinet, flute. M: clarinet, oboe, violin. N: flute, oboe, violin.
- **Ask.** Draw the graph. 10 vertices, 13 edges, two columns.
- **Scheme.** M1 (AO1.1a): 10 correctly labelled vertices (abbreviations allowed). A1 (AO1.1b): correct bipartite graph with all connections.
- **Report.** "The vast majority" used the hint from (a); best drawings had two vertical columns and ruled edges.

### (b)(ii) 1 mark
- **Given.** J on clarinet, K oboe, L flute, M violin.
- **Ask.** Explain from the graph why N has nothing to play.
- **Steps.** N's vertex is joined only to flute, oboe, violin, all taken (the free one is bassoon, to which N is not joined).
- **Scheme.** E1 (AO2.4): in graph language, N is not joined to bassoon, or is joined only to flute, oboe and violin.
- **Report.** "Many" did not refer to the graph or use graph terms.

### (b)(iii) 2 marks
- **Given.** N now plays flute.
- **Ask.** All subgraphs showing J, K, L, M each with a different instrument they can play.
- **Order of choices.** L must take clarinet; then J bassoon; K and M share oboe and violin.
- **Answer.** Two: (J-bassoon, L-clarinet, K-violin, M-oboe) and (J-bassoon, L-clarinet, K-oboe, M-violin), each drawn in the scheme with N-flute as well.
- **Scheme.** M1 (AO3.1b): at least one correct subgraph. A1 (AO1.1b): both and no others.
- **Note (J).** The question does not say whether to include N-flute; the scheme's drawings do.
- **Report.** "Nearly all" drew one, "most" both; one listed mistake was redrawing the graph with N and flute (and their edges) removed.

## C-26 (1 mark) Subdivision

- **Given.** D: two adjacent vertices, each with two further end vertices (6 vertices). Circle which of four letter-shaped graphs is a subdivision of D: an L (a path), an I (two 3-vertex bars joined by a path through one extra vertex), an N (a path), a K (one vertex of degree 4).
- **Steps.** A subdivision keeps two vertices of degree 3 and four ends: the I.
- **Scheme.** B1 (AO1.1b): the I shape.
- **Report (R p23).** "The vast majority".

## C-27 (6 marks) Draw from a matrix, faces, Ore's theorem

**Given.** Connected planar P, matrix on A to E: edges AB, AC, AE, BC, BE, CD, CE, DE (8 edges). Degrees A 3, B 3, C 4, D 2, E 4.

### (a) 1 mark
- **Scheme.** B1 (AO1.1b): correct labelled graph (the typical drawing has crossing edges; planarity of the drawing is not asked).
- **Report.** "Nearly all"; errors were a wrong adjacent pair, or letters used instead of dots for vertices.

### (b) 2 marks
- **Steps.** f = 2 − 5 + 8 = 5.
- **Scheme.** M1 (AO1.2): Euler's formula recalled. A1 (AO3.2a): 5 vertices and 8 edges identified and used to show f = 5.
- **Report.** "The majority" set out formula, variables and values.

### (c) 3 marks
- **Given.** Ore's theorem, stated in the question: a simple graph with n ≥ 3 vertices is Hamiltonian if every non-adjacent pair has degree sum at least n.
- **Ask.** Use it to prove P is Hamiltonian, fully justified.
- **Steps.** n = 5. Non-adjacent pairs are only AD and BD. 3 + 2 = 5 ≥ 5 for both. So P is Hamiltonian.
- **Alternative (J).** A cycle such as A B C D E A proves it directly, but the question requires Ore. Hamiltonian cycles: ABCDEA and ABEDCA (script).
- **Scheme.** M1 (AO3.1a): identifies AD and BD as not adjacent (may be implied). A1 (AO1.1b): degrees of A, B, D and both sums (working for A with B condoned). R1 (AO2.1): rigorous argument that the condition holds for both pairs with n = 5, so P is Hamiltonian.
- **Report.** "Many" saw only two pairs needed; common error was comparing with 3 instead of 5, losing the final mark. "Best" solutions named the theorem and concluded Hamiltonian.

## C-28 (14 marks) Linear programming leading into vertex degrees

### (a)(i) 2 marks (DD)
- **Given.** 1 ≤ x ≤ 6, 1 ≤ y ≤ 6, y ≥ x, x + y ≤ 11. Grid 0 to 20 with x = 1, x = 6, y = 1, y = 6 and x + y = 11 already drawn.
- **Steps.** Draw y = x. Region with corners (1,1), (1,6), (5,6), (5.5,5.5). x = 6 and y = 1 bound nothing beyond these.
- **Scheme.** M1 (AO1.1a): draws y = x. A1 (AO1.1b): correct region labelled or shaded (typical solution shades the rejected side).
- **Report (R p24).** "The majority" scored 2; most common error the wrong region; "some" omitted y = x.

### (a)(ii) 2 marks (DD)
- **Steps.** 5x + 4y: (5,6) 49, (5.5,5.5) 49.5, (1,6) 29, (1,1) 9. Maximum 49.5 (integers are not required here).
- **Scheme.** M1 (AO1.1a): correct value at (5,6) or (5.5,5.5). A1 (AO1.1b): 49.5.
- **Report.** "Less than half" scored 2; wrong vertex most common; best used an objective line.

### (b) graph set-up
Simple-connected G, seven vertices with degrees 1, 2, 3, v, w, x, y.

- **(b)(i) 1 mark.** Why x, y ≥ 1: connected, so no vertex has degree 0. Scheme B1 (AO1.2), must say "connected". Report: "nearly three quarters".
- **(b)(ii) 1 mark.** Why x, y ≤ 6: simple, so at most one edge to each of the other six. Scheme B1 (AO1.2), must say "simple". Report: "less than half"; errors included not referring to degrees or to the property.
- **(b)(iii) 2 marks.** Why x + y ≤ 11: if x = y = 6 both are joined to every other vertex, so every other vertex has degree at least 2, but one has degree 1. Scheme E1 (AO2.4): x and y cannot both be 6. R1 (AO2.1): completes to x + y ≤ 11. Report: "Only 6%" got both; "many" restated (b)(ii); "a significant number" left it blank.
- **(b)(iv) 1 mark.** Another constraint: x and y are integers. Scheme B1 (AO3.5b). Report: "10%"; errors were adding two inequalities or repeating one.

### (c)(i) 3 marks
- **Given.** G has 8 edges; the (a)(i) inequalities apply (so y ≥ x); v + w = 4.
- **Steps.** Degree sum 16, so 1 + 2 + 3 + 4 + x + y = 16, x + y = 6: (1,5), (2,4), (3,3). Each is realised by some simple connected graph (script).
- **Scheme.** M1 (AO2.2a): degree sum = 2 × 8 to get x + y. M1 (AO2.2b): sees several solutions and gives two correct pairs. A1 (AO1.1b): all three and no others; pairs written as coordinates condoned.
- **Report.** "Only a third" scored anything; "the vast majority" did not use the degree sum; answers not given as pairs, or breaking an inequality.

### (c)(ii) 2 marks
- **Given.** G is also semi-Eulerian. Seven unlabelled dots.
- **Steps.** 1 and 3 are already odd, so v, w, x, y are all even: v = w = 2, x = 2, y = 4. Degrees 1, 2, 2, 2, 2, 3, 4.
- **Alternatives.** 11 non-isomorphic connected simple graphs have these degrees (script). The scheme's drawing: two triangles sharing the degree-4 vertex, with a 2-edge tail from one other triangle vertex.
- **Carries forward.** (c)(i).
- **Scheme.** M1 (AO3.1): a connected graph with exactly 8 edges, or lists the degrees 1,2,2,2,2,3,4. A1 (AO3.2a): a correct graph with those degrees; check by counting degrees.
- **Report.** "More than half" got at least 1; "many" with 2 had not got full marks in (c)(i); most lost marks by too few or too many edges.
- **Printed defect (R p24).** "6% on students" for "6% of students".

## C-29 (1 mark) Degree sum

- **Given.** 5 vertices, 6 edges; circle 10, 11, 12, 15.
- **Answer.** 12. **Scheme.** B1 (AO1.1b). No report.

## C-30 (1 mark) Faces in terms of x

- **Given.** Connected planar, x vertices, 2x − 4 edges; circle x − 6, x − 2, 6 − x, 2 − x.
- **Steps.** f = 2 − x + 2x − 4 = x − 2.
- **Scheme.** B1 (AO1.1b). No report.

## C-31 (1 mark) Which drawing is not planar

- **Given.** Four unlabelled drawings: (1) 6 vertices whose joined pairs are the octahedron (each vertex joined to all but one), two pairs doubled; (2) 5 vertices with every pair joined, two pairs doubled (K5); (3) K5 with one edge missing; (4) a 6-vertex, 12-edge graph with degrees 5, 5, 4, 4, 3, 3.
- **Steps.** (2) contains K5. (1), (3), (4) are planar (script).
- **Scheme.** B1 (AO1.1b): the second drawing. No report.
- **Level (J).** Recognising K5 is Kuratowski (DA4) material; whether this was set at AS is not printed.
- **Note.** Drawings (1) and (2) contain double edges, so they are not simple; this does not affect planarity.

---

## Printed defects and disagreements (all entries)

| Where | Page | What |
|---|---|---|
| C-1(b)(ii) | Q p1, S p2 | "path" used for a route that must repeat vertices (a trail) |
| C-4(a)(i) | S p3 | unmatched ")" in the worked line |
| C-15(a) | Q p10, S p8 | typical solution labels its working "For graph J", but (a) is about an unnamed graph and J is introduced in (b); the value 13 is unaffected |
| C-18(b) | S p9 | M1 line offers "two vertices of odd degree" as a reason for not Eulerian, which does not itself give "neither" (J) |
| C-19(a) | S p10 | missing ")" in "(x + 1²" |
| C-22(a) | S p12 | typical argument does not prove that fewer than 6 is impossible (J) |
| C-22(c) | S p12 | "all the arcs connected to A, D and F" is true only of tree arcs |
| C-23 | S p13 | "Refuge Collection" |
| C-28 | R p24 | "6% on students" |

No final answer in any scheme differs from the independent solution.

## Coverage

Read as page images: `spec.pdf` 2/2, `AS.pdf` 1/1, `C.pdf` 19/19, `Cm.pdf` 24/24. Figures and the scheme diagrams were enlarged where an edge, weight or label was in doubt. Nothing in this part is unread. Not covered by this file: textbooks and the legacy pack.

Checks by script: degrees and trails (C-1), odd-vertex counts (C-7), spanning trees and uniqueness (C-8, C-22, C-23), planarity and subgraphs (C-13, C-15, C-24, C-31), degree-sequence and small-graph enumeration (C-4, C-11, C-28), complement (C-18), non-adjacent degree sums and Hamiltonian cycles (C-27), mark total.
