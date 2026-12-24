# DA round 4: final check of the lines changed by commit 7b3c094

Fresh-context check of the changes to roadmap.md, catalogues.md, books-notes.md, chains.md and styles.md. Nothing else was edited or committed.

**Verdict: return for correction.** Two blockers, each a one-line fix.

## Blockers

**B1. roadmap.md, section 3, row "Can it have these degrees".** The new rule says that k vertices of degree n − 1 force **every** degree to be at least k. This is false when k = n. In K₄ all four vertices have degree 3, so k = 4, yet every degree is 3. A script over the small graphs finds that the complete graphs are the only failures. A check built from this line would reject the degree list of any complete graph.
Fix: "force every **other** vertex to have degree at least k". The example 1, 3, 3, 3 (C1 MP5, p25) still fails.

**B2. chains.md, Legacy-only styles, L-54** (L1 pp34-35, scheme L1m p47). The row says "one vertex of degree m, five of degree 2m". The stem fixes **which** vertex has degree m (A), and says m is a **positive** integer.
- The row quotes 10 graphs for (c). That needs A to be fixed. With "one vertex" the count is 60 (checked by script).
- Without "positive", m = 0 is also even, so (a) does not follow as written.
- The mention of A in the (b) marking is only a hint.

Fix: "A has degree m and B to F have degree 2m, where m is a positive integer".

## Discrepancies

1. **roadmap.md 2.10, step 5.** The example is wrong. The C1 WE1.20 drawing (p16) has degrees 5, 5, 4, 4, 3, 3. Only **four** vertices have degree 4 or more, so K₅ is ruled out at once. The statement it illustrates is right. Use the octahedron instead: six vertices of degree 4, 12 edges, planar (J).
2. **roadmap.md 2.10, reduction bullet.** It covers exactly six vertices left and more than six, but not five or fewer. Then the graph is non-planar only if it is K₅.
3. **roadmap.md section 3 ("Is it planar") and 3.1 ("Planar").** "Vertex by vertex" reads as ruling out both subdivisions. Step 5 of 2.10 says it has no K₅ test when five or more vertices have degree 4 or more.
4. **roadmap.md 3.1, Eulerian and semi-Eulerian.** "Or write a trail using every edge once" does not show connectedness if there is an isolated vertex. Add "in a connected graph".
5. **chains.md, L-27** (L1 pp19-20). The given "every edge has length 1" is set in (a) and carries into (b). It changes every answer in (b) and is missing from the row. This is the same kind of given that the commit added to L-28. No number is quoted in the row, and it is a networks (DB) question.
6. **chains.md, L-28(b) and L-27(b)(i).** The route must start **and finish** at A. L-28 says only "from A", and L-27 does not mention A.
7. **chains.md, a part's own given left out** (not carried from a stem or an earlier part):
   - L-31(b): the table is symmetrical with zeros on the leading diagonal.
   - L-48(c): the paths run from 51 to 61.
   - L-57(c) and (d): the two states are all on and all off. "Between two states" would not give the same counts for any pair.
   - L-12(b): the degree list is described only as "in terms of x".

## Checked and found right

- **Legacy givens added by the commit** agree with the page: L-13, L-19 (also in chain section 1), L-22, L-25, L-28, L-30, L-32, L-37, L-40, L-43, L-48 and L-54 (incomplete, see B2). So do the L-14(c) order, the L-56(a) wording and Dijkstra (scheme p50).
- **Carried givens in the other legacy part rows:** nothing further beyond B2 and discrepancy 5.
- **C-28(c)(i) and (ii)** (C pp17-18, Cm pp19 and 24): the added givens and the y ≥ x bullet are right. The script gives the three pairs.
- **C-13 edge-bound note** (C pp8-9, Cm pp7 and 22): 14 edges on 8 vertices, within 18.
- **H1-D10** (H1 p19): the first graph has all nine edges between {A, C, E} and {B, D, F}. The roadmap, catalogues and books-notes wording is right.
- **C1 WE1.23a** (pp18-19) and the degree-2 advice.
- **Edge bounds** (O28 pp859-862).
- **Six-vertex test:** 45 graphs on six vertices with no vertex of degree 2, no counterexample. The K₅ with a pendant edge and the subdivided K₃,₃ examples are right.
- **styles.md:** each added part and its mark agrees with the question page. The L-8 split is on scheme pp8-9. L-39 is on scheme p36 and L-59 on pp52-53.
- **Status lines and pointers** to chains.md and styles.md.

## Coverage

- **Viewed as images:** L1 all 37 pages; L1m pp8, 9, 36, 47, 50, 52, 53; C pp1, 8, 9, 17, 18; Cm pp7, 10, 19, 22, 24; C1 pp16, 18, 19, 25; H1 p19; O28 pp859-862. C1 p16 was also zoomed.
- **Text layer only:** a search of C, Cm and L1m for planarity and edge-bound wording. L1m is partly images, so "no scheme lists the edge bound" was not proved for the legacy pack. Only the planarity schemes listed above were viewed.
- **Not read:** all other pages of those files, O12, spec.pdf and AS.pdf.
- **Not opened:** the correction register, earlier audit reports, DA-first-pass and decision/DA-graphs. The only history used was commit 7b3c094.
- **Not checked:** unchanged lines, except where a legacy chain row was tested for missing givens.
