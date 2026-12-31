# E radian measure: round 1 audit, books

Fresh-context audit of the textbook folder against the four private PDFs (C, H, HQ, HS). Page numbers are PDF pages within each file.

**Verdict: accept. No blockers; 8 discrepancies to log and tidy.**

## Blockers

None found.

## Discrepancies

| # | Location | What is wrong | Source page or working | Suggested correction |
|---|---|---|---|---|
| 1 | cases.md row C WE7.7a; books-notes.md and catalogues 8 (not listed) | Unlisted printed error in the worked solution: the horizontal stretch for y = 4cos(x/3) is printed with scale factor 1/3. The row says only "Printed figure right". | C p17, confirmed on a 200 dpi zoom. The factor is 3 (period 2π becomes 6π, as the figure and part b show). | Add a defect code, list it with the answers not to copy, and say in the row that the printed stretch factor is wrong. |
| 2 | books-notes.md, catalogues 8 (not listed) | Unlisted figure error: on the graph of the shifted sine, the x-axis mark to the left of the origin is labelled −1. It sits one π/2 spacing to the left, so it should read −π/2. | C p18, WE7.8a figure, zoomed. Its distance from O equals the O to π/2 spacing; x = −1 would be about two thirds of that. | Add a defect code. |
| 3 | roadmap 5.2 (closing sentence); catalogues 7 (early rounding row) | C-D5 is given as an early-rounding slip. It is not: the printed intermediate values 1.91 and 4.37 already give 3.65 and 8.35, as books-notes C-D5 itself says. | C pp.19-20. Unrounded values are 3.649 and 8.351, so the printed 3.64 and 8.34 look like truncation or a mis-key (my reading). | Cite C-D6 only for early rounding; describe C-D5 as a wrong final figure. |
| 4 | roadmap 2.11 ("A quotient"); catalogues 2 (binomial row) | Ex7F Q7-12 are all given as quotients handled by the binomial expansion, and MP21 is included as a quotient. Q9 is a degrees conversion, Q10 is a square root and MP21 is a square root. | C p39, p43. | Quotients: WE7.18, Ex7F Q7, Q8, Q11, Q12, MP14. Roots: Ex7F Q10, MP21. |
| 5 | catalogues 6, circle with height arrow row | "Q10, Q12: angle from the downward vertical". Only Q12 marks an angle from the downward vertical; the Q10 diagram has a radius and a height above the x-axis, with no angle marked. | C p23. | Limit the note to Q12. |
| 6 | roadmap 1, table, Hodder cell for equations | It names only graphical solving (Ex2.1 Q7-8) and the HQ sheet. The Hodder chapter also asks for unknown angles in a stated interval by symmetry (Ex2.1 Q10, and Q1) and for an approximate root (Ex2.3 Q7). The rows are present in cases.md under other groups. | H p5, p6, p14. | Add these three to the cell. |
| 7 | cases.md row H Ex2.3 Q6; books-notes H-D3 | The result 0.24 holds only if the trial values of θ are themselves 2 d.p. numbers. If θ is free and the three values are compared after rounding, there is a very narrow window near θ = 0.26836 where all three round to 0.27. | H p14; recomputed by script. | State that θ is tested at 2 d.p. values. |
| 8 | books-notes.md, "Wording to watch", Ex7C Q6 | Locator "C p22": the question starts on p21 and only its graph is on p22 (cases.md has 21-22). | C pp.21-22. | Write pp.21-22. |

## What was checked

- **Pages:** all 67 viewed as images at 90 dpi (C 44, including the two blank pages 9 and 24; H 15; HQ 2; HS 6). Higher-resolution zooms: C p17, p18, p41; H p10, p14, p15.
- **Sources:** the four SHA-256 prefixes match guide.md.
- **cases.md:** all 274 rows read against print (given, asked, conditions, pages) and the numerical and algebraic results recomputed by hand, with a script for C Ex7B Q6, Ex7C Q7b-c, Ex7E Q4, Ex7F Q6b and Q13a, the two integrals, H Ex2.2 Q6 and Ex2.3 Q6. Sketch answers were checked by key points; no curves were plotted.
- **Omissions:** every worked example, exercise, mixed practice, proof, work-it-out, prompt and practice question found on the pages has a row.
- **Counts:** by script: 274 unique row IDs; the style table places each row once and its per-source counts match its ID lists; counts by book and by kind agree; exercise numbering is complete.
- **Printed defects:** every listed C-D and H-D item checked on the page or recomputed, including both readings of HQ Q14 and the garden figure angle. All held. Items 1 and 2 above are additions.
- **roadmap.md, catalogues.md, books-notes.md, chapter-ends.md, coverage.md, guide.md:** read in full; rules, conditions, "only" claims, page citations and AS or A level labels tested against the pages and chapter E of chapters.json.

## What was not checked

- correction-register.md (content), other agent-audit files, the first-pass folder and Git history: not opened, as instructed.
- The AQA specification and formula booklet: not sources, so scope was tested only against the statement summaries in chapters.json.
- Coverage.md's account of how the folder was built (zoom levels, scripts run): cannot be verified.
- Not every page citation in the vocabulary and diagram tables was re-opened one by one after the full read; they were checked against that read.
