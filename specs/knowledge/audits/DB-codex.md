# DB independent audit — partial

Locations are relative to `specs/knowledge/reruns/DB/`. Page numbers refer to the original PDF positions in the private index. Q means question paper.

## Blockers — return for correction

- **BLOCKER · Route inspection.** `catalogues.md:103` says 2k odd nodes require at least k repeated arcs. This needs a closed route. L2 Q pp26–27, scheme pp36–37, question 32(b), has two odd vertices and a complete traversal with no repeats. With free distinct ends and 2k ≥ 2 odd vertices the guaranteed minimum count is k − 1. With prescribed ends count the vertices of incorrect parity first and halve that count. This is a bound on extra traversals, not their weight. Keep the correct rule at `roadmap.md:67–76`.

## Discrepancies

- **DISCREPANCY · L1-6(a).** `chains.md:542`, L1 Q p6, scheme p9. The ordinary final A1 requires the first five marks. The scheme also awards a special two marks for 160 with M0. That separate route is absent.
- **DISCREPANCY · L1-23(b–c).** `chains.md:383`, L1 Q p23, scheme pp33–34. The B1F in (b) requires both method marks in (a). In (c) the method mark allows doubling the shortest arc, the four-edge B1 can include S, and the accuracy follow-through uses two distinct shortest arcs at the candidate’s deleted vertex. Keep 425 as the intended answer.
- **DISCREPANCY · L2-32(b).** `chains.md:562`, L2 Q p27, scheme p37. The first E1 is for any two of the three observations and the second for the third. A complete route alone also earns E2, for example FABFEBCEDC.
- **DISCREPANCY · Necessity of shortest distances.** `catalogues.md:108`, compare Cambridge p20 and Oxford p386. Shortest-distance closure guarantees the deletion bound for walks. “Only” overstates necessity for an individual network. In a complete four-node network with one edge 3 and the other five 1, that edge has a shorter detour, yet each deletion gives 2 + 2 = 4 and no covering closed walk costs less than 4. The safe construction in the roadmap still works.

## Second pass

C-11 (Q p10, scheme p9) gives 240 + 44 closed and 240 + 22 open. C-21 (Q p20, scheme p18) gives 150 + 310 + 370 + 520 + 680 = 2030 m and £1218. L1-57 (scheme pp81–82) really prints both 103 and 104. L2-47 (scheme pp52–53) replaces BC 20 with AF 22. The two network-flow questions C-15 and C-18 correspond to DC C-12 and C-13.

## What I checked and did not check

- **Source integrity.** All 42 Drive SHA-256 values matched the topic manifest. I used Drive metadata for this comparison.
- **Chains.** Screened 23 current entries and 118 legacy entries against the inventory for presence and ordered allocations. Compared extracted mark codes with scheme text and inspected selected givens, award conditions, alternatives and follow-through. Some legacy rows group subparts and some scheme text interleaves columns. I did not resolve every code difference or independently verify every given, diagram and award condition.
- **Methods and coverage.** Reviewed the topic split (DB1–5 at both levels), screened roadmap and catalogue claims and compared exam identifiers with the chain lists. Checked the specific examples above. I did not verify every universal claim, method citation or reported source defect against the page image, or finish an exercise-by-exercise search for missing types, methods and representations. The findings are provisional.
