# DF: changed-lines check

## Blockers

None.

## Discrepancies

**D1. chains.md, L-2(c), in the touched chain entry: a printed condition is missing.**
L1m.pdf p5 gives the E1 for all three probabilities only if the previous A mark was scored. exam-record-legacy.md already says this.
Correction: "E1: D 0, E 4/5, F 1/5, needing the A mark."

## Checked

- Every DF line in the diff: books-notes.md, catalogues.md §4, chains.md L-2, the guide.md status line and roadmap.md §2.9.
- As page images: L1m.pdf pp3-5; C6.pdf pp17-18; H6 pp101-102; O30 pp922-925.
- By hand: the L-2 expressions, p = 2/5, value 3/5 and q = 4/5.
- By argument:
  - A total below 1 can be scaled up when the shifted value is positive.
  - With non-negative entries the value is 0 exactly when there is an all-zero column.
  - Such a game has a saddle point, so the §3 first test catches it.
  - Positive entries, or requiring a total of 1, removes the problem.
- C-2(b), C-10 and the R p24 report points: checked against exam-record-current.md only, because the current pack is not downloaded.
- Searched the DF files for unqualified "slack is zero" and "non-negative" wording. The remaining uses describe what a book does, or rely on the all-positive exam matrices.

## Not checked

- L-23's question page was not viewed (record only).
- The status line's report of an earlier audit: the register and earlier reports were not opened.
- Lines that did not change.
