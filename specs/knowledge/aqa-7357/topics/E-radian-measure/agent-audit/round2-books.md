# Round 2 audit: textbooks

Fresh-context agent audit of the E radian measure folder against C, H, HQ and HS (codes as in guide.md). The folder was not edited. This is an agent audit, not independent approval.

**Verdict: accept. 0 blockers, 7 discrepancies.**

## Blockers

None found.

## Discrepancies

| # | Location | What is wrong | Source page or working | Correction |
|---|---|---|---|---|
| 1 | roadmap.md 2.11; books-notes.md (key statements; "Where the books differ") | Says Hodder calls the approximations "very good" for −0.1 to 0.1 on p12 **and p15**. | Only H p12 says "very good". H p15 (key point 5) prints −0.1 ⩽ θ ⩽ 0.1 as the range where the approximations can be used. | Cite p12 for "very good". Say p15 gives the range as part of the key point. In roadmap section 3 add "H p15 states ±0.1" beside "θ small". The range itself is already recorded, so nothing built changes. |
| 2 | catalogues.md section 6 (closing paragraph); books-notes.md "Figures that are not to scale" | "Two Cambridge figures are drawn visibly off their labels (C p33, p43)" is incomplete. | Measured on 200 dpi crops: C p34 Ex7E Q5, angle PAQ labelled 45°, drawn about 60°. C p41 MP5, labelled π/6 (30°), drawn about 38°. C p41 MP7, given as 1.4 rad (80°), drawn about 104°. C p42 MP8, labelled 0.5 rad (29°), drawn about 46°. | Add these four and drop the count "two". The printed data are unaffected. |
| 3 | catalogues.md section 6 (same paragraph) | "Three are wrong in substance (C-D9, C-D14, C-D21)" leaves out C-D1, which the folder records as a wrong figure label. | C p5, WE7.4a figure: the curve is labelled sin(θ − π) = 0.6, which is false. | "Four", adding C-D1. |
| 4 | catalogues.md 5.3, "Prove or disprove: 5" | Counts the two printed Cambridge proofs but not the matching Hodder ones, although 5.1 counts all four as "Printed proof or derivation". | H p11 introduces the sin and tan argument with "To prove this result"; H p12 derives the cos result. | Make it 7, adding H proof (sin, tan) and H proof (cos), or say that only the Cambridge printed proofs are counted. |
| 5 | books-notes.md, printed defects | Two small print slips are not listed. | C p20, WE7.11: "θ = 2π **and** t = 3", where the line above has "when". HS p6, Q10(ii) guidance: "12 − 2 × 3) = 6" has an unmatched bracket. | Add both as minor. No value is affected. |
| 6 | books-notes.md, C-D3 | The side note is in quotation marks but is not verbatim. | C p12 prints "RHS", not "right-hand side". | Quote as printed, or remove the quotation marks. |
| 7 | roadmap.md 2.3, "Exact means a surd or fraction (H p5)" | True to the H p5 box, but too narrow for the topic if used as a definition. | The same books accept exact answers containing π: H p8 (4π, 4π + 12, 12π), C p33 (96π − 72√3), H Ex2.2 Q5. Roadmap section 4 already says to keep π. | Add "or a multiple of π, for angles, arcs and areas". |

## Points attacked that held

- **Owner's decision** (degrees exact values are GCSE; radian measure is A2): labelled as the owner's in guide, roadmap 1.1 and catalogues section 2, referred to as such in roadmap 2.3 and cases C BYS1, and kept apart from the specification wording. No row or scope label contradicts it.
- **Scope quotations** in roadmap 1.1 match the statements in `chapters.json` for E1 to E5, E7 and E9. They remain a summary, as the folder says.
- **Conditions**: radians for rθ, ½r²θ and the segment formula; cos θ ≠ 0; inverse domains and ranges; arcsin(sin x) = x only on [−π/2, π/2]; a, b > 0 marked (J); segment formula for θ > π giving the major segment. All correct.
- **HQ Q14**: the data are contradictory and the HS answers are wrong. Recomputed: radius 10 and width 4 gives arc 15.50, perimeter 37.21, area 47.44. Radius 10 and arc 15 gives small radius 6.834, width 3.67, perimeter 35.50, area 41.63. The outer arc is 3.10 or 3.00 rad, under π in both.
- **C Ex7D Q17**: both readings recompute (25.17 and 23.09).
- **H Ex2.2 Q10**: the crossing-path geometry gives angle POA of about 42.7°, as stated.
- **H Ex2.3 Q6**: 0.24 for θ tested at 2 d.p.; the window near 0.2683 is real.
- **C Ex7F Q13a**: 0.244, 0.662 and 0.173 recompute with the error relative to the true value.
- **Listed defects**: every listed printed defect (C-D1 to C-D21, H-D1 to H-D9) and every listed copy fault was found on its page.

## Usability from the folder alone

| Question | Answerable? |
|---|---|
| Where each book starts, and the order | Yes: catalogues section 1 |
| Formulas and their conditions | Yes: roadmap sections 2 and 3; catalogues section 4 (see discrepancy 1) |
| Key vocabulary | Yes: catalogues section 3 |
| Question styles | Yes: catalogues section 5, for textbooks only |
| How students go wrong | Yes, from the books' warnings, flawed solutions and labelled judgement. No examiner evidence, as the folder states. |

## What was checked

- **Pages**: all 67 viewed as images. C 44 at 100 dpi (pp.9 and 24 confirmed blank by pixel values), H 15 and HS 6 at 100 dpi, HQ 2 as enlarged half pages. Zoomed at 200 dpi: figures on C p18, p34, p35, p41 (two) and p42.
- **Rows**: all 274 compared with print for given, ask, conditions and page, and pages compared with rows for omissions. No worked example, exercise question, prompt or practice question is missing.
- **Maths**: every row's result reworked. By script: segments and chords, Ex7E Q4, HQ Q7, Q12 and Q14, percentage errors, error bounds, the MP21b integral and the implicit roots. The rest by hand, including the small-angle expansions. Sketch rows were checked by key points, not by drawing. Proof and explanation rows were checked by argument.
- **Counts, by script**: 274 unique rows; the group totals by book; every row in exactly one style, with the style counts matching their lists; local links resolve; defect codes match across files. The 5.3 lists and exercise totals were counted by hand.
- **Statements**: every statement and citation in roadmap and catalogues that rests on the books; books-notes, chapter-ends, guide and coverage read in full.

## What was not checked

- The AQA specification and formula booklet are not among the sources. The claim that the small-angle results are given in the exam was confirmed only as printed at C p36.
- Support Sheet 7, Extension Sheet 7, the Gateway section and textbook answer pages were not supplied.
- The mark scheme for the rest of HQ Q13(i), for Q13(ii) and for Q14 is not in HS.
- File hashes and the account of how the folder was made (render settings, earlier scripts) were not verified.
- correction-register.md, the round 1 report, the first-pass folder and Git history were not opened, so whether earlier fixes were applied was not tested.
