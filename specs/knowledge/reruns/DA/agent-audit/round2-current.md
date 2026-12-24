# Round 2 audit: current pack and specification

Auditor: round2-current (fresh context). Scope: `spec.pdf`, `AS.pdf`, `C.pdf`, `Cm.pdf`; `exam-record-current.md`; every statement in `roadmap.md` and `catalogues.md` resting on current entries or the specification.

**Verdict: accept. 0 blockers, 6 discrepancies.**

## Blockers

None.

## Discrepancies

| # | Location | What is wrong | Source or working | Suggested correction |
|---|---|---|---|---|
| D1 | roadmap section 5 item 9; catalogues 8.1 row for C-25(b)(iii) | Both describe the error as removing vertices and edges from a redraw. That can be read as "leaving out N-flute is wrong", which the pack does not say. The reported mistake is offering the whole remaining bipartite graph (every edge among the other four players and instruments) in place of the separate one-to-one assignments. | Cm p23; scheme Cm p15; the entry's own note says the question does not state whether N-flute must be shown | "The leftover bipartite graph drawn instead of the two one-to-one assignments (C-25(b)(iii))" |
| D2 | record, printed-defects table, C-15 | Unlisted slip: the typical solution to (a) labels the working as being for graph J, but (a) is about an unnamed connected planar graph and J is only introduced in (b), where its planarity is still to be shown. The value 13 is unaffected. | C p10; Cm p8 | Add a row; the count of current defects becomes 9 (also in catalogues 9.1) |
| D3 | catalogues 9.1 | The guide and roadmap send readers to section 9 before copying anything from a scheme, but no current-pack item is named there. C-22(a) (typical argument does not show that fewer than 6 is impossible) and C-18(b) (two odd vertices offered as a reason) are faults of reasoning, not typing. | Cm pp.12, 9 | Add both rows |
| D4 | catalogues 8.1 | Reported errors on C-28 missing from the table: (b)(iv) two inequalities added or an earlier one repeated; (a)(i) wrong region or y = x not drawn; (a)(ii) wrong vertex. The entry record has them. | Cm p24 | Add one row for (b)(iv); one for (a), marked linear programming |
| D5 | catalogues section 3 | "Adjacent" has no row, although Ore's condition (C-27(c)) is printed in terms of vertices that are not adjacent, and C-18(a) and C-28(b)(iii) schemes use the word. The "bipartite" row also omits C-3(a) and C-4(b)(ii), both of which print the term. | C pp.2, 17; Cm pp.8, 17, 18 | Add an "adjacent" row (joined by an edge); add the two entries |
| D6 | catalogues section 7 | The one coordinate grid in the pack, partly drawn boundary lines to be completed and a region labelled, is not in the representations table. | C p17 | Add a row: C-28(a), belongs to linear programming |

## What was solved and compared

All 31 entries were solved from the question pages before the record was read. Every final answer in the record and in the schemes agrees with mine. Checked by script or by enumeration:

- C-1: 6 trails from A and 6 from C, none from B or D.
- C-4: the 4-cycle is the only Eulerian case, loops and multiple edges allowed; five semi-Eulerian graphs, one simple, so "four further" is right.
- C-11: six graphs for (a); (b) 54, 84, 32 and degree sum 168.
- C-8, C-22, C-23: unique minimum spanning trees of 84, 19 and 88; C-22(c) gives 15 for either new path.
- C-13: 14 edges, degrees 2, 2 and six 4s, exactly one K(3,3) subgraph; a planar connected simple graph with the same degrees exists.
- C-15: 20 edges, planar. C-24: 13 edges, planar, six odd vertices. C-18: the complement's six edges.
- C-19: whole-number vertex and face counts do force x and y to be whole; only the two printed cases survive.
- C-27: only AD and BD are non-adjacent, both sums 5; two Hamiltonian cycles.
- C-28: maximum 49.5; the largest x + y reached by a real graph is 11; all three pairs in (c)(i) are realisable; 11 graphs for (c)(ii).
- C-31: drawing 1 is the octahedron with two pairs doubled, drawing 2 is K5 with two pairs doubled, drawing 3 is K5 less one edge, drawing 4 has 12 edges and degrees 5, 5, 4, 4, 3, 3; only drawing 2 is non-planar.

Also checked:

- Every mark, mark code, AO code, page locator and report figure in the record against its page. Marks sum to 119; 21 entries have a report.
- All eight listed printed defects are real.
- Specification clauses, versions, dates and printed pages. AS has DA1, DA2, DA3, DA5, DA6 and not DA4 or DA7; the AS page ends after DB1. Scope is stated correctly in the roadmap, catalogues, guide and record.
- "Beyond AS" labels (C-13(b), C-13(c), C-16, C-19(b); C-31 possible) are consistent with the clauses and marked as judgement.
- Roadmap counts: 15 objective entries with 16 marks; 12 entries using Euler's formula; the five judged claims; the pages printing "Fully justify your answer".
- Current-pack column of the family table and of the demand table, entry by entry.
- Vocabulary claims: "trail", "cycle" and "traversable" are not printed in the question pack.
- Each condition in roadmap sections 2, 3 and 3.1 and facts F-1 to F-25 was tested for a counterexample as mathematics. None was found.

## Coverage

Viewed as page images: `spec.pdf` 2/2, `AS.pdf` 1/1, `C.pdf` 19/19, `Cm.pdf` 24/24 (page 1 blank).
Enlarged: question figures for C-7, C-8, C-10, C-13, C-14, C-15, C-24, C-26, C-31; scheme figures for C-3, C-8, C-15, C-18, C-25(b)(i), C-28(c)(ii). Other figures were read at page size.

Not checked: textbook pages and the legacy pack, and so the book and legacy citations inside the statements above; `cases.md`, `books-notes.md` and `exam-record-legacy.md`; the correction register and earlier audit reports, which were not opened.
