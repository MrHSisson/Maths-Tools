# DA chain check: round-chains

Fresh auditor. Scope: `chains.md` and `styles.md` against the current and legacy question, scheme and report pages, viewed as images. Nothing else in the folder was edited and no other audit report was opened. Graded with the addendum of `audit-criteria.md`.

**Verdict: one blocker (a one-line fix in chain 27), six discrepancies. After that fix, accept.**

## Blockers

| No. | Where | What is wrong | Source and working | Correction |
|---:|---|---|---|---|
| B1 | chains.md, chain 27, row (c)(i) (C-28(c)(i)) | A given is missing. The row gives only "eight edges and v + w = 4", but the question also says that the inequalities of (a)(i) apply to G. Those include y ≥ x, which part (b) never derives. | C p18, stem of (c); Cm p19. x + y = 6. Without y ≥ x, all of (1, 5), (2, 4), (3, 3), (4, 2), (5, 1) give a possible simple connected graph on seven vertices with eight edges (checked by script with v, w = 1, 3 or 2, 2). So a question built from the row has five ordered answers, while the A1 says "all three pairs, and no others". | Add to the ask: "The inequalities from (a)(i), including y ≥ x, are said to apply to G." Add a chain requirement: y ≥ x is what cuts the answers to three pairs. The report (Cm p24) says some answers broke one of the inequalities. |

## Discrepancies

| No. | Where | What is wrong | Source | Correction |
|---:|---|---|---|---|
| D1 | chains.md, L-56(a) | "by a stated algorithm" reads as if the question names one. It asks for a simple algorithm, not complete enumeration. Only the scheme names Dijkstra's. | L1 p35; L1m p50 | "by an algorithm of the student's choice, not by listing every route (the scheme uses Dijkstra's)" |
| D2 | chains.md, L-12(b) | The scheme's printed alternative is left out: M1 for degree sum 11x − 24 is even, so x is even, with x > 2; A1 for x ≤ 5, hence 4. This is the degree-sum route, and styles.md lists the part under that heading. | L1m p12 | Add the alternative |
| D3 | chains.md, L-14(c) | "with a fixed order" is too strong. Only E straight after F, and B some time before D, are fixed. | L1 p10; L1m p15 | "with E next after F, and B before D" |
| D4 | chains.md, chain 1, legacy variations | L-19(a)(ii) is the closest legacy ask (an inequality between vertices and edges of a connected graph, from n − 1) and is not mentioned. | L1 p15; L1m p21 | Add L-19(a) to the examples |
| D5 | styles.md, "Comment on someone's claim" | C-13(b) is listed, but nobody makes a claim there. The question asks for a comment on whether H is isomorphic to G. | C p8 | Say so, or keep it only under "Isomorphic or not" |
| D6 | styles.md, part lists | Some legacy parts that fit a heading are missing. Eulerian status: L-8(b)(ii), L-21(b)(i) [1], L-23(b)(iii) [1], L-39(a) [2], L-43(ii) [2]. Hamiltonian cycle written down: L-14(a) [2], L-51(b) [2], L-59(a) [3]. Isomorphic or not: L-50(b) [2]. Hamiltonian or not: L-39(b) [2], L-41(b)(ii) [2]. | L1 pages for each | Add them, or say the lists are examples |

Optional notes, not findings:
- To settle no. 1 could add that C-4's M1 needs a three-term quadratic, while C-19 has a separate M1 for expanding and simplifying.
- C-1(b)(i) gives one mark and C-18(b) two for "state, with a reason" on Eulerian status. C-1(a) has already asked for the degrees, and C-18(b) has three possible outcomes, so this is explained and need not go on the list.
- Outside my part: roadmap.md line 196, catalogues.md line 5, guide.md line 19 and coverage.md line 77 still say chains.md has not been written.

## Checked and correct

- **Chains 1 to 30, every row:** parts, order, givens, asks, marks, mark codes and the purpose of each mark, against C and Cm. All correct except B1. Totals match. C-1 to C-31 are each placed exactly once.
- **Reports:** every report statement quoted in the chains is on Cm p21 to 24. The "no report" notes are right (C-18 to C-24 and C-29 to C-31).
- **Answers re-solved:** all 31 current questions, including Euler equations (C-4, C-11, C-19, C-21), spanning trees and their changes (C-8, C-22, C-23), allocations (C-3, C-25), Ore pairs (C-27) and the linear programme (C-28).
- **Figures at high zoom:** C-31 edge by edge (first drawing is planar with two doubled edges; second is K₅ with both diagonals doubled; third and fourth are planar). C-10, C-13, C-14, C-15, C-24 and C-26 were checked from the page images.
- **Legacy entries:** L-1 to L-59 are each placed exactly once (L-33 and L-46 in chain 15, the other 57 in the legacy list). Part marks add to the printed total for all 57 listed entries (script), and for L-33 and L-46 by hand. Asks and the stated mark purposes match, except D1 to D3.
- **Printed defects named in chains.md are real:** L-12 sign, L-13 and L-30 needing multiple edges, L-26, L-28(b), L-30(c) codes, L-38(c)(iii), L-41(a), L-45(a) codes, L-49 (the scheme has a door between B and C; the plan has two odd vertices, so it is semi-Eulerian), L-57(b) (labels 5 and 7), L-58(c), L-59 (edges BQ and CR).
- **To settle, 1 to 6:** each difference is real and no earlier part explains it. They are suggestions for the user, not rules.
- **Rules and counts:** no general marking rule and no count across chains is stated as fact.
- **styles.md:** every chain appears once in the first table, every listed part and its marks is right, and the "shared" and "differences" lines hold for the parts listed, except D5.

## Coverage

Viewed as images: C p1 to 19, Cm p1 to 24, L1 p1 to 37, L1m p1 to 59 (all pages). Zoomed: C-31, L-39, L-49, L-59 questions; L-38, L-41 schemes.

Not checked: the textbooks; the rest of the folder, beyond a search for mentions of chains, C-28 and C-31; numerical answers to the legacy network questions that chains.md does not quote. The marks for legacy parts where chains.md gives no mark purpose were checked for total only.
