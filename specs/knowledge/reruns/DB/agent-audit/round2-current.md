# DB round 2 audit: current pack and specification

Auditor: round2-current, fresh context. Graded by the addendum of audit-criteria.md.

Result: **1 blocker, 13 discrepancies.** The blocker is one missing clause in a chain row. No number, solution, mark split or claimed printed defect in exam-record-current.md was found wrong.

## Blocker

**B1. catalogues.md section 6, "What the chains look like", MX-2, current column (C-19).**
- Wrong: the row says the entry goes on to "lower and upper bounds for a walker on the same network" and leaves out a given. Part (b) prints the minimum connecting distance of the eight signs, 510 m, so the lower bound is only "add the two shortest arcs at the entrance" (510 + 45 + 60 = 615).
- Source: C.pdf p18 (b); Cm.pdf p15 gives (b)(i) two B marks, one for the two arcs and one for 615, and none for a tree.
- Effect: a question built from the row would ask for a spanning tree on eight nodes inside a 2-mark part. Nothing in roadmap.md or catalogues.md mentions the given; only the exam record does.
- Correction: "...then a lower bound for a walker, with the minimum connector of the other nodes given so that only the two arcs at the start are added; an upper bound by nearest neighbour, which equals it; ..."
- Grading note: this is an omission in one row, at the edge between the two grades. It is a blocker because C-19 is the only current entry in its family.

## Discrepancies

**Roadmap**

1. **Section 2.2, "When the network changes".** "An arc in the tree is removed: the total cannot fall" lacks "if the network stays connected". If the arc is a bridge, no spanning tree is left. The two node lines carry that condition; this one does not.
2. **Section 2.2, same list.** The change C-14(c) asks for is absent: a new cheap or free arc becomes available. Rule: add it and drop the heaviest arc on the cycle it closes, if that arc is heavier than the new one. Recomputed for C-14: A-D or A-F at weight 0 replaces AB (4), and 19 becomes 15 either way. The L1-48 line covers only an arc that must be used.
3. **Section 2.1, C-21.** "A dash where there is no link" is only partly true. Six nodes have 15 pairs and nine routes, so six links are missing. Only C-H has a dash; the other five (R-D, C-D, K-D, K-G, K-H) have no cell at all. The stem's "nine possible routes" settles it (C.pdf p20).
4. **Section 2.3 table, closed route row.** "C-6, C-10, C-20, C-22 and the other RI-1 entries" omits C-8(a), C-11(a) and C-19(a), which are also closed routes.
5. **Section 2.4, "The exception".** It says legacy papers ask about bound arcs that are not a tour. The current C-23(c) scheme also rests on it: the R1 wording says the optimum lies between 50 and 53 **and** that the lower bound is not a Hamiltonian cycle (Cm.pdf p20). Add C-23 here and in the matching row of catalogues section 4.
6. **Section 2.4, validity of the lower bound, and catalogues section 9.3.** C-19 is a current entry that uses the deletion bound on an incomplete drawn network, for a walker who is not told to avoid revisits. Neither place says so. The scheme's conclusion holds: on the shortest-distance network, deleting A still gives 615, and the least closed walk is 615 (script). Say this, so that a built question of this kind gets the same check.
7. **Section 2.4, "Classical and practical".** "In C-19 every step of the route is a direct arc" suggests C-13 differs. Every step in C-13 is also a direct arc, before and after the road is closed.
8. **Section 2.5, two lists.**
   - Conversion to time, cost or fuel lists C-6, 8, 10, 19. C-10 is a mean-spacing check, not such a conversion. C-7, 13, 16, 20, 21 and 22 are missing. The demand row in catalogues section 6 has the full set.
   - "Why the real answer may differ" includes C-5, which asks for a limitation of the installation (a failed connection cuts off others), not why the time would differ.
9. **Section 3, first row.** "Prim on a table (report on C-5)": C-5 is a drawn network. Its report says Prim from the supply node was the most successful method there (Cm.pdf p22). It says nothing about tables. Move the reference to the diagram case.

**Catalogues**

10. **Section 6, RI-1, current column.** "One 'fully justify' part" fits C-6, C-10 and C-20. C-22(b) does not print that instruction (C.pdf p21).
11. **Section 6, RI rows: givens and size of ask.** Neither summary file says when the network total is given. It is printed in C-6, 8, 10, 11 and 19, and not in C-20 or C-22; C-20 has a separate B1 for finding it (Cm.pdf p17). Also, C-8(b) asks only for an explanation, while C-11(b) asks for the new length; the RI-2 row treats them alike.
12. **Section 4, "n nodes has n - 1 arcs", used-in list, and roadmap section 2.2 first bullet.** Both omit C-14(a), the one current part that asks for exactly this fact.
13. **Section 8.1.** "A wrong arc taken into the tree" lists C-1, 2, 5. The reports on C-3, C-7 and C-21 say the same (Cm.pdf pp22-24). Numerical errors reported for C-10(a) and C-21 have no row.

Note, not counted: the C-14(c) scheme picks AB as the largest arc **at A, D or F**. The general rule is the largest arc **on the cycle formed**; the two agree here. The record uses the right rule but does not warn that the scheme's wording does not generalise.

## Checked and found right

- **Specification.** DB1 to DB5 are worded the same on both documents. No algorithm or size limit is named. DA4 and DA7 are absent from the AS pages. Printed pages 28, 21 and 22 are right.
- **All 23 entries.** Every weight, table entry, arrow, double arc and loop was compared with the page. All arc counts and stated totals agree.
- **Recomputed by my own script, from my transcription:**
  - minimum and maximum trees, with uniqueness (C-2, 3, 5, 7, 12, 14, 16, 21), and the changes in C-12(c) and C-14(c);
  - odd nodes, all six shortest distances and all three pairings (C-6, 8, 10, 11, 19, 20, 22), and the converted times, fuel and lengths;
  - nearest neighbour from every start, deletion bounds and the true optimum (C-1, 9, 13, 17, 19, 23), and C-13 with the road closed;
  - C-15 and C-18 by hand.
- **Claims that go beyond the scheme.** C-17: true least 133, so 134 is not least. C-23: true least 53, so 52 is impossible. C-13: true least 63 miles, with or without the closed road. All confirmed.
- **Marks.** Entry marks sum to 133, of which 131 are DB. Every mark code, follow-through and PI/CAO/CSO note matches the scheme. Every report statement in the record matches, including which entries have no report.
- **Claimed printed defects.** All are real: C-3, C-8, C-12 (3.0 for 2.0), C-13, C-14, C-16, C-19 (B-H for B-E), C-20.
- **Counts.** Current column of the family table (entries and marks), all current entries in the demand table, "exactly four odd nodes" for all seven route inspections, and the word counts (node 8, arc 11, vertex 1, edge 0, spanning tree 2, Prim and Kruskal 0).

## Coverage and limits

- Viewed as images: spec.pdf p1, AS.pdf pp1-2, C.pdf pp1-22, Cm.pdf pp1-24 (p1 is blank). Zoomed: the figures of C-6, 8, 12, 13, 19 and 23. The other figures were read at 95 dpi, where every label was clear.
- Read in full: exam-record-current.md, roadmap.md, catalogues.md, coverage.md, guide.md. In audit-criteria.md, only the opening and the addendum.
- Not checked: any statement resting on the legacy packs or the textbooks, including the legacy half of each current-against-legacy contrast; "7367 PDF page 27", because the supplied file is one extracted page.
- Not opened: correction-register.md, the other audit reports, Git history, first-pass folders, decision/DB-networks/.
