# DB independent audit — partial

**Verification against main 125d395b.** Return for correction. Coverage remains partial.

Locations are relative to `specs/knowledge/reruns/DB/`. Page numbers refer to the original PDF positions in the private index. Q means question paper.

## Blockers — return for correction

- **BLOCKER · Route inspection.** `catalogues.md:103` says 2k odd nodes require at least k repeated arcs. This needs a closed route. L2 Q pp26–27, scheme pp36–37, question 32(b), has two odd vertices and a complete traversal with no repeats. With free distinct ends and 2k ≥ 2 odd vertices the guaranteed minimum count is k − 1. With prescribed ends count the vertices of incorrect parity first and halve that count. This is a bound on extra traversals, not their weight. Keep the correct rule at `roadmap.md:67–76`.

## Discrepancies

- **DISCREPANCY · L1-3 and L1-5.** `chains.md:572,417`, L1 Q pp3,5 and L1m pp5,7–8. In both (c) and (d) each scheme awards SC2 for the correct result when M0 is scored. These results are 66 and 52 for L1-3, 102 and 77 for L1-5. Keep the ordinary four-mark routes. The special cases are already recorded in `exam-record-legacy1.md:144,146,174,176`.

- **DISCREPANCY · L1-6(a).** `chains.md:542`, L1 Q p6, scheme p9. The ordinary final A1 requires the first five marks. The scheme also awards a special two marks for 160 with M0. That separate route is absent.
- **DISCREPANCY · L1-23(b–c).** `chains.md:383`, L1 Q p23, scheme pp33–34. The B1F in (b) requires both method marks in (a). In (c) the method mark allows doubling the shortest arc, the four-edge B1 can include S, and the accuracy follow-through uses two distinct shortest arcs at the candidate’s deleted vertex. Keep 425 as the intended answer.
- **DISCREPANCY · L2-32(b).** `chains.md:562`, L2 Q p27, scheme p37. The first E1 is for any two of the three observations and the second for the third. A complete route alone also earns E2, for example FABFEBCEDC.
- **DISCREPANCY · Necessity of shortest distances.** `catalogues.md:108`, compare Cambridge p20 and Oxford p386. Shortest-distance closure guarantees the deletion bound for walks. “Only” overstates necessity for an individual network. In a complete four-node network with one edge 3 and the other five 1, that edge has a shorter detour, yet each deletion gives 2 + 2 = 4 and no covering closed walk costs less than 4. The safe construction in the roadmap still works.

## Second pass

C-11 (Q p10, scheme p9) gives 240 + 44 closed and 240 + 22 open. C-21 (Q p20, scheme p18) gives 150 + 310 + 370 + 520 + 680 = 2030 m and £1218. L1-57 (scheme pp81–82) really prints both 103 and 104. L2-47 (scheme pp52–53) replaces BC 20 with AF 22. The two network-flow questions C-15 and C-18 correspond to DC C-12 and C-13.

## What I checked and did not check in the local verification pass

Retrieved 12 PDFs and rendered all 404 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 23 current entries (133 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. C-15 and C-18 are separately listed DC questions, one B1 each. The other 21 entries total 131. L1m pp5, 7–9 confirm the special cases below.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.
