# Decision and Mechanics — final targeted review

Main `125d395b`. Return **DB and DC** for three local corrections. Close **DA, DD, DF, DG and MA–ME** at the targeted review level. No current exam answer needs changing for these three findings.

## Blockers for correction

| Topic and location under `specs/knowledge/reruns/` | Evidence and required condition |
|---|---|
| **BLOCKER** DB `catalogues.md:103` | L2 Q32(b) pp26–27, scheme pp36–37. Two odd nodes can be the endpoints with zero repeats. Require a closed route for the lower bound of k repeats from 2k odd nodes. With fixed endpoints count vertices with incorrect parity instead. |
| **BLOCKER** DC `roadmap.md:89,115`, `catalogues.md:80` | C-17 Q p19, scheme p13. A cut gives a lower bound. Its forward lower capacities sum to 11, yet conservation forces BE to carry 1. The true minimum is 12. [DC report](DC-codex.md) gives a feasible witness. |
| **BLOCKER** DC `roadmap.md:100` | C-14(c) Q pp15–17, scheme pp9–10. The limiting-cut method requires a cut avoiding the upgraded arc in the forward direction. A direct S→T arc has none. Its capacity increase raises the maximum by the same amount. This concerns extending the method beyond the printed example. |

## Discrepancies

The [DB report](DB-codex.md) records five local items, including special awards, follow-through and an alternative traversal. The [DF report](DF-codex.md) records two, covering the L-2(b) dependence and probability normalisation. The latter stays local because a non-negative game of value zero has an all-zero column, hence a saddle point caught by the stability test. If every column contained a positive entry, a uniform row mix would guarantee a positive value. Keep these items out of the blocker queue.

## Checks supporting closure

| Topic | Test and outcome |
|---|---|
| DA | Paired opposite arcs give a symmetric matrix. One link with a loop at each end gives degrees 3,3. Catalogue F-20 and roadmap line 227 now allow both. This agrees with DC L-29, where asymmetry proves direction. Euler’s formula remains AS. Kuratowski and isomorphism are A level additions. |
| DB | All five clauses are shared. The free-end rule at roadmap lines 67–76 survives the L2-32 test. DB C-15 and C-18 remain DC questions. |
| DC | Enumerated all 128 cuts of C-17’s first network and 256 of C-14. The strongest lower bound is 12 in the former. Only upgrading BF achieves 46 among the four candidates in the latter. AS cut arguments remain separate from augmentation, lower capacities and node limits. |
| DD | A zero ratio can leave production unchanged. Roadmap lines 90–91 now cover degeneracy and unbounded edges. Line 195 requires excluding better integer points. Simplex remains A level. |
| DF | DD C-11 and DF C-12 give 2.45 in each column for (0.25, 0.70, 0.05). Against fixed R2 the best response is A2 for 3. C-5’s missing probability is 5/12. These LP tasks need DF6. Graphical mixed strategies remain AS. |
| DG | The product of consecutive integers is always even despite odd polynomial coefficients. The repaired value test works. C-13 gives (k − 8)² = 1, hence 7 or 9. The finite search restriction and regular polygon condition now cover the infinite additive group and non-square rectangle exceptions. DG1–6 are shared, groups start at DG7. |
| MA | Both clauses are shared. C-9(b) can imply M1 from one exponent while losing B1 for units. C-17 has a different allowance. Oxford’s SI-unit task is now distinguished from conversion. |
| MB | A rough surface can reduce tangential speed even when normal restitution is 1. Catalogue P8 now covers this. MB C-21 agrees with MC C-30 on loss mgh(1 − e²) for a normal bounce. Two-dimensional vector notation alone does not require A level resolving. |
| MC | C-21 permits zero acceleration or balanced forces. C-53 and MD C-28 require both methods for follow-through. AS MC7 excludes required resolving. The angled work formula is added at A level. |
| MD | At u² = 5gr the top speed squared is gr and tension is zero there. Roadmap line 71 preserves completion at equality. C-27(b) requires both method marks for follow-through. AS stops at MD3. |
| ME | A 10 m arm at 30° gives a 5 m perpendicular distance. For 15 N the moment is 75 N m. Catalogue S1 now gives both correct forms. The two Oxford drawbridge graphs are present at cases line 778. ME is A level only. |

## What was and was not checked

Reused earlier audit evidence, including prior specification and scheme checks. Compared selected rules and corrections with current main, challenged the high-risk generalisations above, checked shared questions and marking exceptions, and tested unusual cases. The decision to close nine topics applies to this scope. DC’s ten PDFs matched Drive checksums in the prior pass. There is still no committed DC manifest to establish version identity.

No repeat file hashing, full mark-count pass, page-by-page visual inspection or exhaustive exercise search. No new audit of every legacy award or textbook attribution. No knowledge-base changes.
