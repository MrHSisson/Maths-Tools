# DB audit, round 2: legacy pack 2

Auditor: round2-legacy2, fresh context. Part: L2.pdf, L2m.pdf, exam-record-legacy2.md, and the statements in roadmap.md and catalogues.md that rest on L2 entries. Nothing in the folder was edited.

**Result: 0 blockers, 17 discrepancies.** S = scheme page, R = report page, Q = question page, as in the record.

## Blockers

None found. Every transcribed weight, arc, table entry, mark total and final answer in the 58 entries agrees with the pages, and every numerical answer was recomputed.

Item 1 is the closest to a blocker: a generator built from that family line alone would miss the shape of one of its three questions. It is graded a discrepancy because the entry itself (L2-7) is correct and complete.

## Discrepancies in the catalogues and roadmap

1. **catalogues section 6, chains table, RI-3.** It says a given total or a comparison of routes "fixes or bounds an unknown length (L1-55, L2-7, L2-17)". False for L2-7: x is never fixed or bounded. The parts are: list the three B to E routes in terms of x; x is given as 10, find length and route; prove that one route is never the one to repeat, whatever x is (Q6, S10–11). L2-17 also ends with a least distance in terms of x and a route (Q16). *Correction:* describe L2-7 separately, and add L2-17's final part.
2. **catalogues section 6, demands, "Conversion ... or comparison with a limit": legacy 1 (L2-46 only).** L2-40(c) compares path times with 1 hour, L2-53(c) uses a limit of under 15 miles, L2-45(b) a limit of 50 meters. The ST-2 line in the same section itself calls L2-40 and L2-53 limit questions. *Correction:* add L2-40, 45, 53 (legacy 4, all 14), or narrow the label to conversions.
3. **roadmap section 2.3, start and finish table, "Ends free, two odd nodes": the exam entries cell is blank.** L2-32(b) is exactly this case (draw the network without lifting the pen or repeating; start at one odd vertex, finish at the other; Q27, S37). *Correction:* enter L2-32(b).
4. **roadmap section 2.4, "The exception", and the matching row in catalogues section 4.** Only L1 entries are cited. L2-10(b)(ii) asks directly why a tour equal to the deletion bound is impossible (Q9, S15, 2 marks). Recomputed: no tie at A (7, 14, then 23), the tree of the rest is unique, bound 95, optimum 112. It asks for an explanation, not a sketch. *Correction:* cite L2-10(b)(ii) in both places.
5. **catalogues section 8.1, missing report errors.** The table omits these, although the entries record most of them:
   - L2-2: a wrong arc taken into the tree (named as a common mistake), so it belongs in the row that lists only C-1, 2, 5; L2-23: trees with only four arcs for six towns.
   - L2-3: the vertex count used in place of the number of edges; one repeated edge left out; new odd vertices not noticed after edges are removed.
   - L2-7(c), L2-12(b), L2-17(c): the wrong path chosen for the repeat.
   - L2-44(c): the two extra arcs added to the connector's length, instead of giving the tour's length.
   - L2-48(b): not seeing that the greatest tolled length is the complement of the connector.
   - L2-57(a), L2-58(a): no evidence of the algorithm.
6. **catalogues section 8.1, "can be improved" row, and roadmap section 5.** Both list "can" as an error. The L2-5(a)(ii) scheme prints "can be improved" as the wording that earns the mark (S6), while S5, S24 and S36 print "may". A conflict between sources that is not recorded. *Correction:* note it in 9.3 or beside the row; "may" stays the correct wording.
7. **catalogues section 6, TSP-1 line, "some include a minimum connector part (L2-14, L2-49, L2-54)".** L2-27(a) (tree of all six towns) and L2-51(b) (connector of the six places without D) are missing. *Correction:* add them. In the TSP-2 line, L2-22 is described only by its nearest neighbour part; it also has a tree, a deletion bound and an interval.
8. **catalogues section 7, representations.** Legacy 2 forms are missing: the triangular distance chart (L2-23; the triangle form is credited to C-21 only), a path passing under a bridge (L2-29), pitch lines with semicircular arcs (L2-21), rows of plants (L2-20), a unit lattice (L2-3). *Correction:* add the chart to "Table of weights" and the others to the drawing or plan rows.
9. **catalogues section 6, "One-way distances anywhere in the entry".** L2-58 is included because each road is needed once each way. L2-32(a)(iii) has the same demand on one road, and its scheme requires the two arcs to be drawn directed (Q27, S37), but it is not listed. *Correction:* add L2-32 (11), or say why not.
10. **roadmap section 2.2, Prim on a table, "No cycle check is needed (O p366; L2-28)".** The L2-28 scheme says only that cycles are easier to detect (S35). The record paraphrases it as "cycles need no checking". The mathematics is right, but L2-28 does not say it. *Correction:* cite O p366 for the rule and give L2-28's actual reason.

## Discrepancies in exam-record-legacy2.md

11. **L2-12, report.** The report says candidates did not use the tree from (a) to find the least extra distance (R65), and the record repeats this without comment. In that tree the A to I path is A–E–G–I = 20; the shortest path is A–B–D–G–I = 19, as in the scheme. A path in a minimum spanning tree need not be a shortest path. *Correction:* flag it as a report error, and warn against the method.
12. **L2-31, report, "Printed defects: none found".** The report states Kruskal as continuing until every vertex has been included (R67). That stopping test is wrong. Counterexample in this pack: in L2-15 all eight vertices are included after five arcs (BD, FE, HG, BC, AB), but the graph is in three pieces. The roadmap flags the same looseness in Oxford (D15) and not here. *Correction:* record it.
13. **L2-10(b)(ii).** The scheme says there are 4 single nodes after joining A to T twice (S15). There are three (S, C, H); four is the count for the original tree with A joined once. With AT and AC there are two (S, H). The record repeats "four loose ends" unflagged. *Correction:* record as a printed defect.
14. **L2-7(d), special case.** The scheme's "Either 1/5 (no explanation of values)" (S11) is a mark, 1 out of 5, set against full marks for a complete table. The record reads it as "values such as 1 and 5". *Correction:* unexplained substitution earns 1 of 5.
15. **L2-19, printed defects.** "C has one loop" is not a safe defect. The scheme draws one circle at C with two arrow marks, and elsewhere in the same drawing one line with two arrow marks stands for two arcs (A–B, B–C, C–D). Read that way C has its two loops. The other two faults are real: B–C shows two arcs each way (matrix: one each), and C to D shows one arc (matrix: two). *Correction:* drop or qualify the loop claim.
16. **L2-16(c).** The record says 4.5 must be parallel to 4, or a loop, and lists the drawing's other lengths as if single. One such arc is not enough. Before 8 joins the fourth vertex, 4, 4.5, 5, 6.5 and 7 all lie on three vertices, which have only three pairs; so at least one of 6.5 and 7 must also be a parallel arc or a loop. The scheme's drawing has two parallel pairs: 4 with 4.5, and 5 with 6.5 (S22). *Correction:* state both.
17. **L2-49(b).** One tree is given with no mention of ties. There are four minimum spanning trees of length 25: QT or ST (4), with RU or RS (6). The length and the bound are unaffected. *Correction:* record the alternatives, as the runbook asks.

Too small to count: L2-14's table is times in minutes, not distances (Q14); L2-24's scheme also prints a plus sign where an equals sign is meant (S31); L2-39(b)(ii) asks for "more than" 540 while the scheme shows only "at least", and strictness needs the 60 and 70 at D; the L2-50 report adds that Kruskal is slightly easier than Prim when a network is given, which the record omits (R68).

## What was checked and held

- **Recomputed by script from arcs checked against the pages:** all minimum spanning trees and their number; every deletion bound; every nearest neighbour run, with ties and dead ends; every optimum marked (J), by exhaustive search, both once-only and with revisits allowed; every pairing sum and closed route length; L2-43's trees; L2-50(c)'s directed cost (57); L2-53(c)'s least total (46). By hand: the algebra in L2-7, 11, 17 and 20, both shortest path entries, and the validity of the written routes.
- **Printed defects:** all those claimed in the record and in catalogues 9.1 for L2 are real, apart from the loop in item 15.
- **Marks:** 58 entries, 564 marks; all totals match the pages, and part marks add to the totals.
- **Reports:** all 48 compared; the ten listed as missing are missing.
- **Families and demands:** row counts match their id lists by script. All L2 placements were read against the questions, and those not named above hold.
- **Roadmap rules resting on L2 entries** (network changes, forced leaf, odd node minimum repeats, start and finish rule, optimality arguments, tour counts): no counterexample found.
- **Word counts for legacy 2** in catalogues section 3: consistent with the text layer to within one. "Chinese postperson" also appears 6 times and is not mentioned.

## Coverage

- **Viewed as images:** all 50 pages of L2.pdf and all 68 pages of L2m.pdf (page 1 is blank). Zoomed: L2-19's scheme drawing, L2-42's network, L2-50's table, L2-52's network. The other diagrams were read at 90 dpi, where labels were clear.
- **Read in full:** exam-record-legacy2.md, roadmap.md, catalogues.md, coverage.md, guide.md.
- **Not checked:** statements resting only on the current pack, legacy pack 1 or the textbooks; the specification pages; family mark totals that include other packs; the case files, books notes, manifest.json and sources.json. The correction register, the other audit reports, Git history and first-pass folders were not opened.
