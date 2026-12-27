# DB audit, round 1: legacy pack 1 (round1-legacy1)

**Verdict: return for correction.** 2 blockers, 10 discrepancies. Nothing in the folder was edited except this file; nothing was committed.

"S p" = L1m.pdf scheme page, "R p" = L1m.pdf report page, "Q p" = L1.pdf page.

## Blockers

### B1. The "comment on the lower-bound arcs" step and its conclusion are missing
- **Where:** roadmap.md section 2.4 "Conclusions" (lines 106-111); catalogues.md section 6 chain row TSP-1; section 8.1.
- **Wrong:** five of the 13 legacy-1 TSP-1 entries (L1-3, 12, 16, 33, 49) ask for a sketch of the arcs giving the lower bound and a comment on it. No chain row describes that step. The roadmap gives only the "they form a tour, so optimal" outcome. In L1-3(e) and L1-12(d) the arcs do not form a tour and the expected conclusion is that the optimal tour is longer than the bound; L1-12(d) requires a strict inequality, together with the "not a cycle" reason. The roadmap says to use ≤ at both ends "since either bound may be attained", with no exception.
- **Source:** S pp5-6 and p17; R p87 (L1-3: very few saw why it mattered, many called the route optimal) and p89 (L1-12: very few gave the explanation). Neither report error is in catalogues.md section 8.
- **Correction:** add the step to the TSP-1 row. Add the rule: if the bound's arcs are not a tour, and no equally cheap choice of arcs is one, the optimum is strictly greater than the bound. Keep ≤ for a general interval. Add both report errors.

### B2. L1-47(c): a given is missing, so the answer and mark description are wrong
- **Where:** exam-record-legacy1.md, L1-47; TSP-1 chain row.
- **Wrong:** part (c) gives a second lower bound of 45 miles (deleting F) and asks for the smallest interval using it with (a) and (b). The record omits it, states 44 ≤ T ≤ 51 with follow-through mark "44", and says "Own check: agrees".
- **Source:** Q p47; S p71 gives 45 ≤ T ≤ 51, with the lower end the larger of 45 and the candidate's (b), and the upper end the smallest of their (a) values. Recomputed: the true optimum is 50.
- **Correction:** fix the givens, answer, marks and own-check line. Add to the TSP-1 shape "a further lower bound is given; take the larger".
- **Grading note:** the roadmap's general rule (take the largest lower bound) is right. I grade this a blocker because it is a missing given in a row that chains will be built from. Read as a single-row slip it would be a discrepancy.

## Discrepancies

1. **L1-39(b)(i), record:** the step list opens GI, EI, AB, BD. Correct order: GI, AB, EI, BD (the record's own "Order note" says so).
2. **L1-48, record and catalogues 9.1:** the special case "15 with no working (M1, A0)" is not a misprint. 15 = 40 − 25, the result of adding AE and removing AC instead of CE, and the S p71 method-mark note names both arcs. Remove the claimed defect from the entry, the record header list's reason, and the catalogues 9.1 row (L1-48 keeps its other real slip, "AB or 20").
3. **L1-58(b), record:** the two rejected pairings are 85 and 85, not 80 and 85.
4. **Units, record givens:** L1-21 is minutes (record: miles); L1-23 is seconds (record: metres); L1-27 states no unit (record: miles); L1-29 is kilometres (record: miles).
5. **L1-46 is not a change question.** Part (d) asks for positions in Kruskal's order for the same tree. Roadmap section 5 (first bullet) and catalogues 8.1 ("After a change") cite it as redoing work after a change. The report (R p95) says many started Kruskal from scratch instead of using earlier working.
6. **"Wrong algorithm used" (L1-39, L1-42), catalogues 8.1 and roadmap section 5 (L1-39):** both reports (R p94) say only a few scripts used the wrong algorithm, as praise. Remove these as evidence of a common error.
7. **Catalogues demand table, "A change to the network or the rules":** omits L1-28(c) (improved tour under new ordering constraints), the same style as L1-41, which is listed. Legacy becomes 26 and All 33.
8. **Report errors missing from catalogues 8.1 and roadmap section 5:**
   - counting tours or pairings: L1-38 (n!/2 more popular than the right answer), L1-59(b) (poorly answered);
   - L1-25 (near-universal wrong value for the largest minimum tree);
   - fixed or free ends: L1-44 is absent (parts (b), (c) poorly answered);
   - tour not returned: L1-28 and L1-41 absent;
   - order of arcs: L1-35 absent;
   - L1-26: equations written where inequalities were needed.
9. **Chain rows omit routine steps.**
   - RI-1: "explain why each arc cannot be used exactly once" opens L1-14, 40, 45 and 59 (4 of 10 legacy-1 RI-1 entries). It appears in no chain or demand row.
   - TSP-1: "give the same tour from another starting node" (L1-3(b), L1-23(b)) is absent.
10. **L1-25 as a scheme defect (record header, catalogues 9.1):** the computed facts are right (simple graph: maximum 46, 53 impossible; exhaustive script). But the question says "graph", not "simple graph", so repeated edges are allowed in normal usage and the scheme's 60 and 53 stand (J). Do not list it among defects; keep a note that a built version must say whether repeated edges are allowed.

Also minor: catalogues section 3 gives 78 uses of "spanning tree" in the legacy-1 question file; the text layer gives 83 in all three extraction modes. The other counts I ran match.

## What I checked

- All 60 question pages and all 96 scheme/report pages viewed as images (90 dpi, two up); one scheme list zoomed.
- Network figures on 18 pages without a full stated total re-rendered at 140 dpi and compared edge by edge with the record givens. No weight or edge errors found. Other network givens also sum to the printed totals.
- Every solvable entry recomputed by hand; minimum spanning trees (including tie counts) and the record's optimal-tour claims for L1-3, 5, 9, 12, 18, 20, 23, 28, 33, 36, 41, 47, 52, 54, 57 checked by exhaustive script. All agreed except as above.
- Record mark descriptions compared with scheme pages entry by entry, and report summaries with R pp87-96. No further mismatch found.
- Record mark total (608) against question-page totals; legacy-1 family counts and marks (60, 608); legacy-1 demand lists against the question pages.
- Printed defects claimed for legacy 1: all confirmed except the L1-48 special case (item 2). The unexplained "248" in L1-58 is printed as described.

## Not checked

- L1-22 cannot be solved or checked (no diagram).
- Current and legacy-2 records, textbook case files, and the non-legacy-1 halves of combined rows and counts.
- Table and flight-network transcriptions, and figures already confirmed by a stated total, were not re-rendered at high zoom.
- correction-register.md, other audit reports, Git history, DA-first-pass and DB-networks were not opened.
