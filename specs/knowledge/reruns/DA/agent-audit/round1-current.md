# Audit round 1: current pack and specification

Fresh-context audit of `exam-record-current.md`, and of the `roadmap.md`, `catalogues.md`, `guide.md` and `coverage.md` statements that rest on current entries or the specification. Page numbers are PDF pages (`Q` = `C.pdf`, `S` / `R` = `Cm.pdf`).

## Verdict

**Accept with listed corrections. No blockers. 14 discrepancies.**

- All 31 entries were solved from the question pages. No answer differs from the record or from a scheme.
- AS and A level scope matches the two specification extracts: AS has DA1, DA2, DA3, DA5, DA6; A level adds DA4 and DA7.
- The record's figure descriptions, marks, totals (31 entries, 119 marks, 21 with a report), page locators, scheme credit and report figures match the pages.
- All 8 listed current-pack defects and disagreements are real. No further defect that changes the mathematics was found.

## Blockers

None.

## Discrepancies

D1 to D6 are wrong statements. D7 to D14 are missing or over-general items.

| # | Location | What is wrong | Source or working | Correction |
|---|---|---|---|---|
| D1 | roadmap 3, row "Is a claim right" | "all three steps are wanted (C-24(b))" is a general marking rule drawn from one entry. The runbook bans these. It does not hold elsewhere. **Borderline with blocker: fix first.** | S p3: C-4(b)(ii) credits a redraw (or two sets, or K2,2) and a conclusion, with no condition stated. S p2: C-1(b)(i) is one mark for the odd vertices with the verdict. S p14: C-24(b) has two marks, the condition, then applying it and concluding. | Drop "all three steps are wanted". Say what C-24(b) itself credits, or point to the entries. |
| D2 | roadmap 4 (objective items); catalogues 6, F1 row | "Each part applies one fact once" / "One fact applied once" is not true of several. | C-9 tests four properties of one matrix. C-20 needs Eulerian status and a Hamiltonian cycle together. C-10, C-16 and C-31 need each option ruled out. | "One-mark circle or tick items; several combine or compare properties (C-9, C-10, C-16, C-20, C-31)." |
| D3 | catalogues 6, F11 row | "allocation with reasons (C-3, C-25)". C-3 asks for no reasons. | Q p2, S p3: the two assignment lists are the whole answer. | "allocation (C-3); allocation with a definition and a reason (C-25)". |
| D4 | roadmap 4 and catalogues 6, "claims to be judged" | The list includes C-13(b), which prints no claim (it asks for a comment on isomorphism). It omits C-13(a)(ii), which prints a student's claim to be explained. | Q p8. | Add C-13(a)(ii). Take out C-13(b), or call the list "claims or comments". |
| D5 | catalogues 2.2, "Walk and path" row | C-22 is cited as a source of the graph term. It uses "path" for garden paths, an everyday word. | Q p13. | Remove C-22 from the row. |
| D6 | roadmap 6, first bullet; catalogues 9.2 | Whether an unqualified "graph" may have multiple edges is shown as open, on legacy evidence. The current pack settles it for C-11(a): two vertices with degree sum 6 cannot be simple, so every correct answer has loops or multiple edges. "Also allows more than one answer" understates this. | Q p7, S p5 (the scheme draws a triple edge). | State that C-11(a) requires a non-simple graph and its scheme draws one. |
| D7 | roadmap 4, legacy paragraph | "Definitions asked outright" is listed only as an older legacy style. The current pack also asks one. | C-25(a), Q p15. | Say the current pack asks for the bipartite definition. |
| D8 | roadmap 5 and catalogues 8.1 | Three report errors are missing. | R p21: C-3(b), some could not find the second assignment. R p22: C-14(b) was done less well than (a), possibly because "simple-connected" is more demanding than "tree". R p23: C-25(b)(iii), redrawing the graph with the N and flute vertices and their edges removed. | Add three rows. All three are already in the record. |
| D9 | catalogues 3 ("loop, multiple edge", "complete graph") and 7 (multiple edges as arcs) | Current uses are missing. | C-14 is drawn with a double, a triple and another double edge (Q p9). "Complete" is also asked at C-9 and C-18(a). | Add C-14 to the two multiple-edge rows; add C-9 and C-18(a) to the complete graph row. |
| D10 | catalogues 7, "Dot template" row | C-28(c)(ii) is omitted. | Q p18: Figure 2 is a seven-dot template. | Add it. A blank degree table (C-1(a)) and a table of v, e, f expressions (C-11(b), C-21) are also representations with no row. |
| D11 | catalogues 4, F-1 and F-8 "Exam" column | C-11 is missing from the degree-sum fact. The use "Eulerian, so every degree is even" (C-11(b), C-21), which drives two chains, is not cited under F-8. | S p6, S p11. | Add C-11 to F-1; add C-11(b) and C-21 to F-8. |
| D12 | roadmap 3, "Is it Hamiltonian" | "no simple degree test" leaves out that a question may supply Ore's theorem, which is a degree test. Section 2.8 is correct. | C-27(c), Q p17. | "no degree test unless the question gives one (Ore, C-27(c))". |
| D13 | roadmap 3, "Make it connected, Eulerian or Hamiltonian" | "count components and odd vertices": odd vertices do not decide the Hamiltonian case (J). | A cycle with one chord and K2,3 both have two odd vertices; the first is Hamiltonian, the second is not. Rests on legacy entries; maths check only. | For Hamiltonian, look at degree-1 vertices and bridges. |
| D14 | roadmap 2.2 | "A question often needs one of these properties named" cites one entry. | C-28(b) is the only current case cited. | "C-28(b) needs...". |

Also noticed, **not verified on pages** (legacy part): roadmap 2.3 says two exam questions use "path" for a trail that repeats vertices, while catalogues 3 adds L-48, L-53(d) and L-57 with "also". The legacy auditor or the fixer should make the two agree.

## Checks that passed

- **Figures, edge by edge.** C-1, C-7, C-8, C-10 (graph and four options), C-12, C-13, C-14, C-15, C-20, C-24, C-26, C-27 and C-31 (embedded image enlarged: graph 1 is planar with two doubled edges; graph 2 is K5 with two doubled edges). Scheme drawings for C-4, C-8, C-15(b), C-18(c), C-25, C-27(a), C-28(c)(ii) and C-31.
- **Recomputed by script.** C-4(c)(i): 1 simple and 4 non-simple semi-Eulerian graphs. C-11(a): 6 graphs. C-1: 6 trails from A and 6 from C. C-13: one K3,3 subgraph; non-isomorphic connected simple graphs with the same degrees exist, some planar. C-28(c): every (x, y) pair is realisable; 11 graphs for the (c)(ii) degrees. C-8, C-22, C-23: unique minimum trees (84, 19, 88), and 15 for either new path. C-27: two Hamiltonian cycles. Planarity for C-15, C-24, C-31. Mark total 119.
- **By argument.** C-19(a): x and y are forced to be integers by whole vertex and face counts. F-11 and F-14 conditions hold.
- **Counts.** F1 to F14 current counts and marks, the current demand-tag counts, the 12 entries using Euler's formula, the 4 run backwards, the 15 objective entries (16 marks) and the "Fully justify" pages all recount.
- **Vocabulary claims.** "trail" and "cycle" are not in the current question pack; "cycle" is in its schemes and reports; "path" appears in C-1(b)(ii) and, as an everyday word, in C-22.

## What was checked and what was not

**Viewed as page images:** `spec.pdf` 2/2, `AS.pdf` 1/1, `C.pdf` 19/19, `Cm.pdf` 24/24 (p1 blank apart from the footer). Zoomed crops where an edge or label needed it.

**Read in the folder:** `exam-record-current.md`, `roadmap.md`, `catalogues.md`, `guide.md`, `coverage.md` in full. The legacy record was only text-searched (for "Ore" and "path").

**Not checked:** textbook PDFs, the legacy packs, `exam-record-legacy.md` rows, `cases.md`, `books-notes.md`, and every roadmap or catalogue statement resting only on books or legacy entries. Not opened: `correction-register.md`, other audit reports, the earlier first pass, older topic drafts, Git history. Nothing was committed and no other file in the folder was edited.
