# DC audit, legacy part (dc-a1-legacy)

Verdict: **return for correction** (1 blocker). The legacy record itself is sound: every maximum flow, cut value and minimum cut I recomputed agrees with it.

## Blockers

### B1. Proof of maximum is badly under-counted (catalogues §2 DC3 row and §6)

Where: catalogues §2, DC3 legacy cell; §6 action incidence (TH) and the legacy part sequences; the §6 "typical shapes" line; roadmap §4 (cut count).

What is wrong:
- §2 says 17 legacy entries ask for a bound or a proof of maximum and "others ask at most for a cut". This is false. L-2, 4, 5, 7, 10, 12, 16, 18, 20, 28, 31 and 35 are outside the 17, and each asks for a cut in order to confirm, verify, prove or match the maximum. With them the figure is **29 of 35** (not L-3, 8, 11, 21, 23, 24).
- §6 gives TH ("conclude or prove the maximum") as 9 legacy entries. By that definition it is **25**:
  - explicit confirm, prove, justify or explain wording: L-2, 4, 6, 9, 15, 18, 20, 22, 25, 26, 27, 28, 30, 31, 32, 33, 34, 35, 36;
  - a cut equal to the maximum flow: L-5, 7, 10, 12, 16, 19.
- The sequences code most of these as plain FC, and L-30(c) and L-33(d) as D. A builder would conclude that the usual legacy chain ends "find a cut", not "show this flow is maximum with a cut".

Source: L1.pdf closing parts of the entries listed (for example pp3, 7, 41, 44, 55, 58, 62).

Correction: add TH (as well as FC where a cut is produced) to those parts; DC3 cell 29; TH 25; §6 typical chain to end "confirm the maximum with a cut of equal value". Roadmap §4 "18 ask to find or list a cut": L-15, 25 and 26 also need the student to produce one (21).

## Discrepancies

1. Catalogues §3, "'arc' throughout; C-17 also says 'edge'": false for legacy. "edge" is the word for an arc in L-2 to L-15 and L-17 to L-19 (17 entries). "node" does not appear in the legacy questions at all; they say "vertex" (found by text search of L1.pdf).
2. Roadmap §5 (cut values) and catalogues §8 (first row) cite L-14, and roadmap §5 also L-25, for backward-arc, upper/lower or direction errors. Both reports (pp70, 73) only say that cut values were often wrong and give no cause.
3. Catalogues §6, L-6 sequence: the capacity change (CC) opens part (b), so it comes before PL and AU, not after (compare the L-9 row).
4. Roadmap §2.1, entries asking for sources or sinks: L-18(a) is missing.
5. Roadmap §2 and the §3 method table have no line for argument questions: bounding one arc from the node totals (L-31(c)) or showing a supply pattern is impossible (L-33(e)). Catalogues codes them AB, but the roadmap never teaches the move.
6. Roadmap §5 and catalogues §8 miss two report warnings: each augmentation or path should be shown, not only the final flow (L-20, 21, 22, 24, 27 reports); augmenting only from the source side or the sink side in a network with several of each (L-23 report).
7. Record L-8: GFDBX also goes back along BD, not only GHEDBX.
8. Record L-22(e): does not say that a blank Figure 2 is supplied for the restricted flow (p47).
9. Record L-19 report line omits that the maximum was usually stated but not always shown correctly on the diagram (p72).

## Checked

- All 63 pages of L1.pdf and all 73 pages of L1m.pdf viewed as images; zooms on doubtful cut figures, arrows and labels. Report pages also read as extracted text.
- Maximum flow and minimum cuts computed independently for every numerical DC entry: all agree with the record. The recorded complete flows for L-6, 8, 10, 12, 14, 15, 16, 17, 18, 19, 22 and 26 pass bounds and conservation; L-21 and the path totals checked by hand.
- Record entries L-1 to L-36 compared row by row with question, scheme and report pages (marks, codes, givens, report summaries, page index). Totals 415 / 411 / 4 and 32 reports are right.
- Printed defects claimed in the legacy entries: those checked on the page are real, including L-28 (scheme values and final-flow arc EF), L-29 (drawing against matrix), L-33 and L-36 (route lists).
- "Sometimes the only way" backward steps (L-8, 11, 32): confirmed by computation.
- Catalogues §2 legacy column, §3, §6 (families, marks, incidence counts against the listed sequences), §7, §8 and §9 legacy citations; every legacy-based statement in the roadmap.

## Not checked

- Not every forward and backward number on the scheme labelling diagrams, nor every scheme final-flow diagram arrow by arrow.
- Current-pack (C-) entries, textbook statements, cases.md, books-notes.md, guide.md and coverage.md, even where a sentence also cites legacy entries.
