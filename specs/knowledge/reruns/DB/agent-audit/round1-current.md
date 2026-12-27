# DB audit, round 1, part: current

Fresh-context audit of the specification pages, the current exam pack, `exam-record-current.md`, and the statements in `roadmap.md`, `catalogues.md`, `coverage.md` and `guide.md` that rest on them. Page numbers are PDF pages (`Q` = C.pdf, `S`/`R` = Cm.pdf). Graded by the addendum of `audit-criteria.md`.

**Verdict: return for correction (1 blocker).**

No blocker was found in the record's answers, mark totals, question transcriptions or AS/A level scope. All 23 entries were re-transcribed from the page images and re-solved by script; answers, tie statements, pairing totals, bounds, brute-force optima, page locators and the counts 23 / 133 marks / 21 DB (131) / family marks all agree with the record.

## Blockers

### B1. Three family "usual shapes" describe the legacy form, not how the current papers ask

Location: `catalogues.md` section 6, "What the chains look like", rows ST-1, TSP-1, TSP-2. Related: `roadmap.md` section 2.4, "To solve a practical problem, first make the complete network of shortest distances...".

The three rows cite only legacy entries, and each shape is wrong for every current member of the family. The current specification leads, so a question built from these rows would take the wrong shape.

| Row | What the row says | What the current members do |
|---|---|---|
| ST-1 (C-2, C-21) | run Prim or Kruskal showing the order, give the total, draw the tree; follow-up on the other algorithm | No algorithm named, no order asked. C-2 (Q p2): draw the minimum tree of a drawn network (3), then its total (1). C-21 (Q p20): one unscaffolded 5-mark part, minimum cost from a part-filled table, "fully justify" (S p18 wants the tree stated as minimum or an algorithm evident). |
| TSP-1 (C-1, C-9, C-17, C-23) | value of a given tour, nearest neighbour, delete a node, conclude | No "value of a given tour" part. Nearest neighbour from a named start (2), lower bound by deleting a named node (3), then none (C-9) or short comment parts (C-1 one mark; C-17 one mark, about a journey whose length is stated; C-23 three one-mark parts). |
| TSP-2 (C-13) | complete a shortest-distance table, nearest neighbour, expand to the real route | No table and no expansion. C-13 (Q p12, S p11): nearest neighbour run directly on the drawn incomplete road network, turned into a time with stop times (5), then a road is removed and the effect on the bound is asked (2). |

Suggested correction: in each row give the current shape first (as above) and the legacy shape after it, marked "legacy". In roadmap 2.4 add that the conversion to shortest distances is book and legacy practice: C-13 and C-19(b)(ii) run nearest neighbour straight on the drawn network and do not ask for it.

## Discrepancies

| # | Location | Finding and check | Correction |
|---|---|---|---|
| D1 | exam record, C-11 givens | "curved arcs with multiple edges and a loop": the pendant has no multiple edge. Q p10 has 15 single arcs plus the loop at B; no pair of nodes is joined twice (A-C goes via B or via D; G-I is one arc beside the path G-H-I). | "curved arcs and a loop". |
| D2 | roadmap 2.1 | "two nodes may be joined by two arcs (C-8, C-11...)": only C-8 (the two E-F roads) shows this. | Cite C-8 only; keep C-11 for the loop. |
| D3 | roadmap 2.2, "When the network changes" | "an arc in the tree is removed ... (C-3, L2-47)": the arc C-3 removes (H-U) is **not** in the tree (BU, NU, HN, LN), so C-3 is an example of the bullet above. The current tree-arc case is C-12(c): CF is in the maximum tree, total 29 falls to 28.5. | Move C-3 (and C-16) to the first bullet; cite C-12(c) in the second. |
| D4 | roadmap 2.5 | "Say why the real answer may differ (... C-22 ...)": C-22(a) asks why some table entries are starred, not why a real value differs. "judge a claim or limit (C-6, C-8, ...)": C-8 judges no claim or limit. | Remove C-22 from the first list; move C-8 to "find a time". |
| D5 | catalogues 6, ST-3 and RI-1 shapes | ST-3 omits the second half of C-12 (tunnel removed, effect on tree and total). RI-1 says "conversion and decision (C-6, C-10, C-20)": C-20 has no decision (time, then why it may differ), and C-10's decision uses the street total, not the route. | Add the removal to ST-3; split the RI-1 endings. |
| D6 | roadmap 2.1; catalogues 7, "Table of weights" | "A dash or blank means no direct arc": C-22 marks absent links with `***` (dashes only on the diagonal) and asks what the marks mean. C-21 gives a part-filled, one-triangle From/To table. Neither form is recorded. | Add both forms. |
| D7 | catalogues 7 | "Drawing the answer on printed points ... C-2": C-2 prints no points, only "in the space below". "some lengths must be deduced ... C-19": every length on C-19 is printed. | Drop C-2 from that row; qualify the deduced-lengths wording. |
| D8 | catalogues 8.1, row 1 | "Order of arcs not shown ... C-21": no order is asked, and R p24 says students were not explicit about which algorithm they used. | Give C-21 its own wording. |
| D9 | catalogues 8.1 and roadmap 5 | Current report errors missing: C-10(b) using the walk length instead of the street total (called the most common, R p23); C-19(c)(i) not saying the walk is 615 m because the bounds are equal (most lost a mark, R p24); C-7(b) costing the tracks kept (R p23); C-5(a)(i) Kruskal users choosing a non-optimal arc or making a cycle (R p22); C-6 trying to find an Eulerian cycle (R p22); C-8(b) not saying less distance is travelled (R p23); C-9(a) wrong starting point (R p23). | Add rows. |
| D10 | roadmap 3 | "Kruskal for a diagram or list; Prim for a table" (J): R p22 on C-5 (a drawn network) says Prim was the most successful and Kruskal users did worse; S p10 also uses Prim on a drawn network. | "Either on a diagram or list; Prim on a table." |
| D11 | roadmap 2.4 table; catalogues 3 | Not recorded: current schemes ask for the "Hamiltonian cycle" from nearest neighbour (C-1, C-9, C-13, C-17, C-19) and C-23(c) speaks of the optimal Hamiltonian cycle, although C-1 says each town "at least once". | Add the scheme usage to the current row. |
| D12 | roadmap 7 | "DB assumes all of these", a list including isomorphism: DB does not use it, and it is DA7, which the AS pages omit (AS p1 lists DA1, 2, 3, 5, 6). | Remove isomorphism, or mark DA4 and DA7 as A level only. |
| D13 | exam record, C-5 | "Equal weights occur (75, 95, 100) but all are used": there are also equal weights 105, 125, 135 and 145, and at 125 one arc (CE) is used and the other (XB) is not because it closes a cycle. The tree is still unique. | Reword. |
| D14 | exam record, "Scheme conventions" | The code list includes NB; no page of Cm.pdf prints it. | Delete NB. |
| D15 | roadmap 4 | "Current papers set the problem in context ... ask for a full justification, a conversion and a comment": C-4 is essentially context-free, and many entries (C-2, C-4, C-9) have none of the last three. | Say "often". |

## Checked and found right

- Scope: AS p1-2 (printed 21-22) and spec p1 (printed 28) word DB1-DB5 identically; no algorithm, size or odd-node limit; no shortest path statement.
- Printed defects claimed for C-3, C-8, C-12, C-13, C-16, C-19, C-20 (and C-14, labelled judgement) are real. No unlisted defect affecting a number was found.
- "All seven current route inspection entries have four odd nodes": true. "No Prim or Kruskal named": true. Current word counts in catalogues 3: reproduced (node 8, arc 11, vertex 1, edge 0, spanning tree 2).
- "Maximum spanning trees only in the current pack": no legacy question text found asking for one (text search only).
- C-17 (true least 133) and C-23 (true least 53): confirmed by exhaustive search. C-19's bound of 615 also holds for walks that revisit (spanning tree on shortest distances is still 510).
- Reports exist for C-1 to C-10 and C-18 to C-21 only; report percentages in the record match R p22-24.

## Coverage

Viewed as page images: spec.pdf p1, AS.pdf p1-2, C.pdf p1-22, Cm.pdf p1-24, with zooms of the figures of C-6, C-8, C-10, C-11, the C-16 scheme wording and the C-19 scheme formula. Read: exam-record-current.md, roadmap.md, catalogues.md, coverage.md, guide.md.

Not checked: the legacy packs and textbooks (other auditors' parts), except a text-layer search of L1.pdf and L2.pdf for the current-against-legacy contrasts in roadmap 4; statements resting only on those sources; books-notes and case files; manifest.json and sources.json. Not opened: correction-register.md, other agent-audit files, Git history, DB-networks and first-pass folders. Nothing in the current part is unread.
