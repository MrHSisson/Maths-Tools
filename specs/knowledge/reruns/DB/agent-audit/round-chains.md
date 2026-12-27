# DB Networks: chain check (chaincheck1)

Checked: `chains.md` and `styles.md`, against every page of C.pdf, Cm.pdf, L1.pdf, L1m.pdf, L2.pdf and L2m.pdf viewed as images. Page numbers are PDF pages.

**Verdict: accept.** No blockers. Twelve discrepancies, all small wording or grouping points.

## Blockers

None.

## Discrepancies

1. **chains.md, L1-19(b).** Says "from A back to A". The question (L1 p20) only asks for a route that returns to its starting place; no start is named. Correction: "shortest route along every path, returning to the start".
2. **chains.md, L1-19(a)(i).** Says "Prim from A showing the order". The question (L1 p20) asks for Prim from A to find the least length; it does not ask for the order. Correction: remove "showing the order".
3. **chains.md, chain 7.** Says the report calls minimising by far the most common mistake. The report (Cm p23) puts two errors together as the most common: minimising, or including one wrong arc. Correction: name both.
4. **chains.md, To settle 6.** The suggestion is two marks "only for a longer sum with units (C-7, C-12)". C-5(a)(ii) contradicts it: nine arcs, units needed, one mark. The arcs are also already listed in part (a)(i) of C-7 and C-12, so "already listed" does not separate the two groups. Correction: keep the difference as real, and suggest one mark, or two when a method mark is wanted.
5. **chains.md, To settle 9.** The list of questions that need units is incomplete. C-5(a)(ii) (hours), C-16(a)(i), C-21, C-7(b) and C-8(a) (pm) also need them, and C-19 condones missing units (report). Correction: add these, or say "for example".
6. **chains.md, To settle 10.** This is about rounding inside one question (C-8), not a place "where current questions differ", as the heading says. The arithmetic is right. Correction: move it to chain 13's own requirements, or widen the heading.
7. **styles.md, whole chains, row 1 (chains 1 to 6).** "Then explain or adapt" is not true of chain 1 (C-2) or chain 2 (C-21), which have no such part. Correction: "sometimes followed by a comment or a change".
8. **styles.md, whole chains, row 5 (chains 15 to 18).** "Nearest neighbour, delete a place, then use the two bounds" is not true of all four. Chain 15 (C-4) only chooses the best bounds. Chain 16 (C-9) has no judgement part. Correction: "one or more of".
9. **styles.md, "Shortest closed route along every arc".** "Shared: compare the three pairings" is not true of L2-3(b)(i), L2-7(c), L2-12(b)(i), L2-17(c) and L2-21(a). Each has only two odd vertices, so one pair (L2m pp4, 10, 18, 23, 27). L2-41 has six. Correction: "pair the odd nodes in the cheapest way".
10. **styles.md, L1-59(a)(ii)** is under "Legacy, route as well". It asks for the length and the number of visits to each vertex, not a route. Correction: move it to "length only", and name it under "Count visits".
11. **styles.md, L2-10(b)(ii)** is under "Sketch the arcs of the lower bound and comment". It asks for an explanation only; no sketch is asked for (L2 p9). Correction: say so beside it, or rename the group "Say whether the arcs make a tour".
12. **styles.md, counts across questions.** "The legacy ones usually give 4" (nearest neighbour) and "Nearly always 2 marks" (why it is an upper bound) are counts across questions, which the rules leave out. They do not set marks, because the opening paragraph sends the reader to the chain. Correction: delete both; the bracketed marks already show it.

## Checked and correct

- **Placement.** All 23 current questions, 60 L1 entries and 58 L2 entries are placed exactly once (script).
- **Current chains, all 20.** Parts, order, givens, asks, marks and what each mark is for agree with the question and scheme, mark by mark, apart from item 3. No added condition was found. Weights match the pictures. Trees, route inspections and bounds were recomputed and agree.
- **Legacy entries, all 118.** Every mark, code and answer agrees with the scheme. Every ask agrees with the question, apart from items 1 and 2. Part marks add to every printed total.
- **Defects reported in the schemes.** All those claimed in chains.md are really there, including missing or extra codes, garbled marks, doubled arcs and wrong totals.
- **L2 answers recomputed.** Trees, route inspections, nearest neighbour tours and deletion bounds for 29 L2 questions, from weights read off the pages. All agree with chains.md. One note, not an error: for L2-10(b)(i), 95 uses the two shortest direct roads from A (7 and 14), as the scheme does. Using shortest distances (A to N is 13) gives 94.
- **Other-topic table.** C-15, C-18, L2-19 and L2-43 belong there, with correct marks.
- **To settle 1 to 5, 7 and 8.** Each difference is real.
- **styles.md.** Every bracketed mark matches chains.md, and no part is listed twice in one group's tables (script).
- **General rules.** No general marking rule was found in chains.md outside the suggested choices in the To settle table.

## Not checked

- `catalogues.md`, `roadmap.md`, the legacy records, the correction register and the other audit reports were not opened for this check. So the statement that the legacy records hold the weights was not tested.
- L2 answers not in the recomputation above were checked against the scheme by reading, not recomputed by script.
- L1-22's network is missing from our copy, so its answers could not be checked.

No page of the six files is unread.
