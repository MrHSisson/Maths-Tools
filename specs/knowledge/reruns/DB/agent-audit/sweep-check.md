# DB: check of the conditions added in commit f4613cf

Scope: only the lines f4613cf changed in `chains.md`, `exam-record-legacy1.md` and `exam-record-legacy2.md`, judged from page images of the two legacy mark schemes.

## Verdict

No blocker. The added conditions are printed for the part they are on, with the right numbers, except for the items below. No general marking rule or cross-question count was found in the changed lines. Nothing already correct was found to have been removed.

## Findings (all discrepancies, all fixed)

| Where | What was wrong | Fix |
|---|---|---|
| chains L1-5 (d) | "arcs, not just lengths, listed or drawn" sat on the A mark for the tree; it is printed on the M mark, for the tree and the two arcs | moved to the M1 |
| chains L1-10 (a)(i) | "M1 first three arcs (six or more, ...)" read as if the first three arcs were six or more | "at least six arcs with the first three correct" |
| chains L1-22 (a) | "454 with no working or only a route" blurred the printed case, which is 454 with a route | reworded |
| chains L1-30, L1-40, L1-44, L1-45, L1-59 | "(A1 for two)" added where only "A2,1,0" is printed | gloss removed |
| chains L2-22 (c) | the 38 + 2 × 9 = 56 allowance sat after the A mark; it is printed with the M mark | moved to the M1 |
| chains L2-48 (b), (c) | "any sensible alternative approach" sat on one mark; the scheme says both marks in (b) and all three in (c) | reworded |
| exam-record-legacy2 L2-11 (c) | "2x > 6 ignored" sat on the B1 for 104; it belongs to the B1 for x > 7 | moved |

## Checked

- All 117 changed lines: 89 in `chains.md`, 21 in `exam-record-legacy1.md`, 7 in `exam-record-legacy2.md` (line counts from the commit's diff).
- L1m.pdf pages 2 to 86 and L2m.pdf pages 2 to 63, as images at 90 dpi.
- L2.pdf page 23 only (the table behind the tie in L2-27).

## Not checked

- L1.pdf, and the rest of L2.pdf: question wording was not re-read.
- The mark scheme's final report pages (L1m pages 87 to 96, L2m pages 64 to 68): no changed condition cites them.
- Lines the commit did not change, and whether the commit left out conditions that the schemes print.
- The correction register and the other files in `agent-audit/` were not opened.
