# DD round 2 audit: books A (C4 Cambridge ch.4, H3 Hodder ch.3)

Auditor: round2-books-a (fresh context). Nothing in the folder was edited except this file; nothing committed. (J) = my judgement.

Result: **2 blockers** (B1 clear, B2 borderline), **9 discrepancies**, 2 notes. cases.md: all 103 C4 and H3 rows recomputed, no wrong value found. The unit-column rule holds.

## Blockers

### B1. The gradient rule for a changing objective coefficient is false for many vertices
- **Where:** roadmap.md §2.6, "A coefficient as a parameter: the optimum stays at a vertex while the objective gradient lies between the gradients of the two edges meeting there". §3's row "Question about a changing coefficient: compare the objective gradient with the edge gradients" leans on it.
- **What is wrong:** it holds only when the region has one edge on each side of the vertical through the vertex (a top vertex when maximising with a positive y coefficient, as in C-10). At a left-most or right-most vertex, or where an edge is vertical, it gives the wrong range, often exactly the complement. Checked with exact fractions by comparing vertex values:

| Case | Vertex | Edge gradients | Rule gives | True range |
|---|---|---|---|---|
| C4 MP4 Q7 (p27), max kx + y | (4, 1.6) | 2/5 and −1 | −2/5 ≤ k ≤ 1 | k ≥ 1 |
| C4 WE4.7b (p10), max x + ky, k > 0 | (8/3, 8/3) | 1 and −2 | k ≥ 1/2 | 0 < k ≤ 1/2 |
| C4 Ex4B Q6 region (p13), max ax + 3y, a > 0 | (5, 0) | 0 and −1 | 0 < a ≤ 3 | a ≥ 3 |
| Roadmap §2.4's own example with P = ax + 3y, a > 0 | (9, 0) | 0 and −1 | 0 < a ≤ 3 | a ≥ 3 |

- **Contradiction inside the folder:** cases.md has the right answers for MP4 Q7 (k ≥ 1) and WE4.7b (k = 0.5). catalogues.md F6 allows "edge gradients or vertex values".
- **Correction:** state the test as "P at the vertex is at least P at each of its two neighbouring vertices, which gives two inequalities in the coefficient; this always works. For a top vertex with a positive y coefficient this is the same as the gradient lying between the two edge gradients (C-10). For a left-most or right-most vertex, or a vertical edge, it is not." Cite C4 WE4.7b, Ex4B Q6 and MP4 Q7 there; the bullet now cites only C-10. Amend the §3 row to "compare P with the two neighbouring vertices (or gradients, with care)".

### B2. Reading an initial tableau backwards: the constant is left out (borderline, one-line fix)
- **Where:** roadmap.md §2.8, "the objective row with its signs changed back gives P"; catalogues.md §4, the row "Initial tableau read backwards".
- **What is wrong:** when the objective row's value is not 0, P also has that constant. C4 MP4 Q8(a) (p27) is the one C4 or H3 question that asks for the formulation from a printed initial tableau. Its objective row is 1 0 2 −3 0 0 0 with value 23, so P = 23 − 2y + 3z. The rule as written gives −2y + 3z.
- **Also missing:** both places list book examples but not C4 MP4 Q8(a). They cite H3 Ex3.2 Q5(i) and Ex3.3 Q7(i), which only ask how the given tableau models the problem.
- **Why borderline:** the paragraph before says a constant goes in the value column, so a careful reader could recover it. The catalogue row stands alone.
- **Correction:** "…the objective row gives P = value − (its entries × variables)", and add C4 MP4 Q8(a) p27 in both places.

## Discrepancies

| # | Where | What is wrong | Evidence | Correction |
|---|---|---|---|---|
| D1 | catalogues §2.2, "Parameter or range for a coefficient … Inside DD2" | Lists C4 MP4 Q12, which is a Simplex question | pp28-29, flagged as second year; cases.md gives DD3, DD4 | Move Q12 out, or say "DD2; MP4 Q12 is DD3-DD4, A level only" |
| D2 | roadmap §2.6, §2.8, §2.11 | A follow-up type is missing: recover the pivot of an earlier iteration, then find k from a given maximum (C4 MP4 Q12). The roadmap never mentions the question | p28-29: the pivot row's own slack entry is 1/6, so the pivot was 6; then P = 4k − 12 = 8 gives k = 5 | Add: "the pivot was the reciprocal of the entry under that row's own slack" (first iteration) |
| D3 | roadmap §2.9 Ties; catalogues §4 and §9 | "H3 … state no rule" / "silent" on a column tie | H3 WE3.5 is a tie (−1, −1); its p49 note says y was one choice and any variable with a negative coefficient could be used | "H3 p49: either (its WE3.5 is a tie); O30 silent" (O30 not checked by me) |
| D4 | catalogues §5, C4 column | T10 "Simplex from a context" shows 2 | Only Ex4C Q10 is a contextual Simplex question in C4. My own assignment of the 72 rows matches every other C4 cell except T7, where I get 9 (WE4.15) not 8 | Recheck the C4 tags; probably T7 9 and T10 1, which also changes the All column to 9 and 18 |
| D5 | catalogues §4, "Vertex testing: C4 p10; O14 p437"; roadmap §2.4 | H3 and the main C4 statement are not cited | C4 KP4.3 p9 states the method; H3 p44 margin note states it and WE3.2 p45 uses it | Add C4 p9, H3 pp44-45 |
| D6 | roadmap §2.11 "Several optima" | Cites exam entries only, and omits the book questions that ask for this directly | C4 Ex4C Q8c p23; H3 Ex3.3 Q5(iv) p56 (why Simplex can give different solutions) | Add both |
| D7 | roadmap §2.5 or §2.12 | Missing follow-up: how to carry out a non-whole-number plan | H3 Ex3.3 Q5(iii) p56 (1.5 and 9 a week, so 3 and 18 over two weeks) | Add |
| D8 | cases.md Ex4C Q10 | "Needs z eliminated (J) before a tableau can be written" is too strong, and conflicts with roadmap §2.11 and books-notes | With z' = z − 4: max 3x + 2y + 0.1z' + 0.4; x + y + z' ≤ 8; 3x − 2y ≤ 0; the origin is feasible and the optimum is again 19.6 | "Needs z eliminated or shifted" |
| D9 | catalogues §2.2 | Two rows are short of book examples | "Minimisation by Simplex" omits C4 Ex4C Q9, MP4 Q14 and H3 WE3.7. "Shifted origin" omits C4 Ex4C Q10 | Add |

## Notes (no action needed)
- C4 Ex4B Q7 (p13) uses the objective of Ex4A Q4 (25x + 30y), a limit of 24, and the same four times in hours but with rows and columns swapped (1/3, 1/2 / 2/3, 1/4). This supports the 24-hour day assumed for C4-D5 (J). The two problems have different optima, (24, 32) and (40, 16), so Ex4B Q7 should not be used as the answer to Ex4A Q4.
- roadmap §2.10 cites KP4.7 for "never read a variable's value from the objective row". It is the Common error box after KP4.7 (p18).

## The two rewritten parts

**Unit-column rule (roadmap §2.10, catalogues §3 and §4, books-notes "Points to watch"): holds.**
- Ex4C Q7: the y and t columns are both 0, 0, 1 at the start. Taking the slack gives the origin. After the first pivot both have objective entry 1, so neither is basic, and the end point is x = 11, z = 70.
- Ex4C Q9: y and t are still identical unit columns at the end, value 7. Every split y + t = 7 is feasible with P = 3/2.
- No other printed or derived C4 or H3 tableau has two unit columns sharing a row, and none breaks "one basic variable for each constraint row".

**Follow-up types (roadmap §2.6, §2.8, §2.12):**
- Price rise or cost fall for an unmade product: correct. Final objective entries are 3/2 and 1/2 (H3 Ex3.2 Q5) and 33/2 (Ex3.3 Q7).
- Resource changes: correct. H3 Ex3.1 Q7 gives 71, 72, 72; Ex3.3 Q8 gives 333 1/3 then 375 m². Ex3.1 Q10(iii) is infeasible because x + y is at most 214 against 220.
- Redundant and critical constraints: correct (C4 Ex4A Q7, Q8; H3 Ex3.1 Q8).
- Faults found: B1, B2, D2, D6, D7.

## What was checked
- **Pages:** all 29 of C4 and all 15 of H3 viewed as images. Zoomed: the WE4.7c figure, the WE4.15 margin, the Ex4B Q1 picture, the three tableaux on C4 p21, and H3 Figure 3.3.
- **cases.md:** all 72 C4 rows and 31 H3 rows compared with the page and recomputed. Simplex problems were run by script with exact fractions over every admissible pivot path; integer problems by listing all points; the rest by hand. Counts confirmed: 72 rows for 62 items, 31 H3 rows, and 42 worked examples and starters across all books.
- **books-notes.md:** every statement read against the pages. All 15 C4 and 6 H3 printed defects are real, and I found no further defect that affects the mathematics. H3-D1 was confirmed both by the ray in the note and by (0, 10, 22) giving −56.
- **roadmap.md, catalogues.md, guide.md, coverage.md:** read in full; every statement resting on C4 or H3 checked. The style table was re-tagged for C4 and H3 only (H3 agrees in every cell).
- **Specification:** clause wording and the AS and A level split checked in the text layer of both pages, not as images.

## What was not checked
- Oxford (O14, O30) pages, rows and statements.
- Exam entries, their schemes and reports, and all counts over them. C-10 was read in the record only, to test B1.
- The random-problem script tests listed in coverage.md.
- correction-register.md and the other audit reports were not opened.
