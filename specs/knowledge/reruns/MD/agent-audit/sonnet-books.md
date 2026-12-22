# MD books audit (md-s-books)

Checked `cases.md`, `books-notes.md` and the book statements in `roadmap.md` and `catalogues.md` against full-page images of the textbook PDFs. Nothing in the folder was edited.

Counts: **1 BLOCKER, 2 DISCREPANCIES.**

## BLOCKERS

### B1. The level of μ friction is misreported: Cambridge also marks it A level

**Where**
- `catalogues.md` §2, MD-S1, "What the books say": "Used freely in Cambridge and Hodder; Oxford flags μ friction "Full A Level" (O p267)".
- `catalogues.md` §11, "Conflicts between books": "μ friction flagged A level in one book only".
- `books-notes.md`, conflicts table row 4: Cambridge "assumed from A-level mathematics (C4 p11)". This is too weak: it does not say the book marks it.
- Related: `roadmap.md` Stage 3 gives F = μR and v² ≤ μgr with no level mark, and §7 lists "friction" in the AS content with no μ caveat.

**What is wrong**
C4 p11 prints an A badge on the box about the coefficient of friction ("... if you have worked through A Level Mathematics Student Book 2, Chapter 18"). It also starts an A-level side-bar at Ex 4B Q6, which runs over the μ questions (Q6–Q9) and the Q10 that follows. `books-notes.md` itself lists Ex 4B Q6–10 as A level. So two of the three books mark μ as A level, not one, and Cambridge does not use it "freely". An AS question set built on this could ask for F = μR.

**Source** C4 p11 viewed (badge, side-bar and box); O p267 margin; H p161 has no label.

**Suggested correction**
- MD-S1: "Cambridge and Oxford mark μ friction as A level (C4 p11, Ex 4B Q6–10; O p267); Hodder uses it with no label (H p161)."
- MD-S1 reading: "μR is A-level content; an AS question gives friction as a force."
- §11: "flagged A level in two books (Cambridge, Oxford)".
- books-notes row 4, Cambridge: "marked A level (C4 p11 badge)".
- roadmap Stage 3 and §7: add that the μR form is A level and that AS questions give friction as a force. Say the same beside the F3 count in §7 where legacy μ entries (L1-3, L1-5, L1-10, L2-2, L2-11) sit in "AS content".

**Note on grade** The MD-S1 reading already says an AS question is "safest" giving friction as a force, so this is the one finding the main author could reasonably lower.

## DISCREPANCIES

### D1. C7-1 is not a dropped g

**Where** `books-notes.md` C7-1 ("g dropped in one line"); `cases.md` row C7 WE7.4a ("a working line drops g (C7-1)").

**What is wrong** C7 p9 prints 1.2(1 − cos θ) + 0.1u_P², then 0.12g(1 − cos θ) on the next line. 0.2g × 0.6 = 0.12g = 1.176, which is 1.2 to 2 s.f. g was evaluated and rounded in mid-working. A dropped g would have given 0.12. The books-notes "Should be" column (≈ 1.18) is right; the description is not.

**Source** C7 p9 viewed; recomputed.

**Suggested correction** books-notes effect: "0.12g evaluated and rounded to 1.2 in one line; the next line is back in g". Case row: "a working line rounds 0.12g to 1.2 (C7-1)".

### D2. Friction does appear before Oxford Example 9.2-1

**Where** `books-notes.md`, Oxford chapter 9, "Where the chapter starts": "no friction before Example 9.2-1".

**What is wrong** The §9.1 text names friction between tyres and road as the centripetal force (O p264). Ex 9.1B Q5 (icy bend, friction at most 250 N) and Q6 (turntable, slips when friction is 0.5 N) are on O p265, before Example 9.2-1 (p266). `cases.md` has both as rows 9.1B-5 and 9.1B-6.

**Source** O p264–265 viewed.

**Suggested correction** "friction as a given force appears from §9.1 (Ex 9.1B Q5–6); the coefficient of friction first appears in Example 9.2-1(b)".

## Checked and found sound

**Complete circle and leaving the circle**, each against its own case:

| Case | Folder statement | Book pages | Result |
|---|---|---|---|
| String | u² ≥ 5gr, v² ≥ gr at the top; strict T > 0 in Cambridge, ≥ in Oxford | C7 p9; O p767 | agrees |
| Rod, bead on wire or ring, tube | u² > 4gr; cannot leave; Oxford prints ≥ (O24-4) | C7 p11; O p766–767; H p297 (Eg 12.3, "just reaches the top", u² = 4gr) | agrees |
| Inside a surface | 5gr threshold; leaves when R = 0 above the centre's level | H p299–300; O p766, p768 | agrees |
| Outside a sphere or hump | R = 0, cos θ = v²/(gr); 2/3 from rest; (u² + 2ga)/(3ga) from speed u | C7 p16; H ch. 12; O p768–769, p777 Q18 | agrees, recomputed |
| String, three outcomes | u² ≤ 2gr, between 2gr and 5gr, ≥ 5gr | derived | recomputed, agrees |
| Hodder "ω² ≥ g/r throughout" | it is the condition for complete circles, not for staying on | H p299 | agrees with H12-2 |

**Other checks**
- Row counts: C4 86, C7 80, H7 54, H12 52, O9 79, O24 145, total 496.
- Exercise counts: C4 47, C7 38, H7 26, H12 14, O9 65, O24 100.
- Worked-example counts: 9 (+1 Work it out), 7 (+2), 8, 5, 4, 11.
- Printed defects were confirmed on the pages where rechecked, including O24-1 (10.2 m s⁻¹), O24-2 (BD = 2.19 m), O24-3 (Assessment Q17 does need the tangential component), H7-1, H12-1, H12-2 and H12-4 (135 m on H p158, 120 m on H p289).
- The six path diagrams (O p769) support the matching in row 24.3B-1.
- The g = 9.81 in the Cambridge reprint of L1-8 is printed (C4 p26).

No omission of an example, question type, condition or warning was found that would change what is built.

## Coverage

**Pages viewed** (rendered at about 90 dpi, with zooms where needed):

| PDF | Pages | Printed pages |
|---|---|---|
| C4 | 1–28 of 28 | chapter pages 1–28 |
| C7 | 1–29 of 29 | chapter pages 1–29 |
| H7a | 1–17 of 17 | H p155–171 |
| H7b | 1–3 of 3 | H p172–174 |
| H12 | 1–19 of 19 | H p289–307 |
| O9 | 1–14 of 14 | O p261–274 |
| O24 | 1–26 of 26 | O p753–778 |

**Rows** All 496 case rows were set against their pages, and numerical answers recomputed from the question data. `books-notes.md`, `roadmap.md`, `catalogues.md`, `coverage.md` and `cases.md` were read in full.

**Not checked**
- The exam records, and statements about papers, schemes, reports or the specification (other audit parts).
- The matching of the twelve reprinted AQA questions to their legacy IDs: only the year tags and the L1-8 data point were checked.
- `guide.md`, the correction register, other agents' reports and Git history (not opened).
