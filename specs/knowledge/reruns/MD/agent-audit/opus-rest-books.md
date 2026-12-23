# MD Opus audit, remaining part: textbooks (md-o2-books)

Scope: all seven textbook files (C4, C7, H7a, H7b, H12, O9, O24), `cases.md`, `books-notes.md`, and the statements in `roadmap.md` and `catalogues.md` that rest on them. Completes the earlier focused Opus audit. Every page was viewed as an image. Nothing outside this file was changed. Findings already in the other audit reports are not repeated.

**Count: 0 blockers, 6 discrepancies.**

## BLOCKERS

None.

## DISCREPANCIES

### D1. No supplied book page joins a vertical circle to a collision

- **Where:** roadmap Stage 9 ("vertical circles after a collision appear in the books"); roadmap, links to other topics, MB bullet ("some textbook problems (T14) join a collision to a vertical circle"); catalogues §6, paragraph under the table ("vertical circle joined to a collision"); cases T14 title ("collisions, projectiles, elastic strings").
- **What is wrong:** none of the 15 T14 rows, and no other question on the 136 supplied pages, has a collision. T14 has no elastic string either: every elastic-string row is a horizontal circle or a conical pendulum (T5). What the books do have is a vertical circle started by an **impulse** or a blow, and vertical circles joined to projectiles, pegs or a second particle.
- **Source (viewed):** impulse or blow: C7 p13 (Ex 7A Q6), O p771 (Ex 24.3B Q13, 50 N s), O p773 (Review Q13, "struck"), O pp775–776 (Assessment Q5, Q7). T14 rows: C7 pp20–23, O pp768–771, O p778. Cambridge points to a momentum and vertical-circle problem in its "Focus on" pages (C7 p6), but those pages are not in the files.
- **Why not a blocker:** all four places describe content outside the named specification or a cross-topic link. It would matter if a question style were built from them.
- **Correction:**
  - Stage 9: replace "vertical circles after a collision" with "vertical circles started by an impulse, or joined to a projectile, a peg or a second particle".
  - MB bullet: "C-9 starts from an impulse, and so do some textbook questions (C7 7A-6, O24 24.3B-13); no supplied book page joins a collision to a vertical circle."
  - Catalogues §6: replace "vertical circle joined to a collision" with "vertical circle joined to a peg or a connected particle".
  - T14 title: "(projectiles, pegs, impulses, connected particles)".

### D2. Cambridge is not strict everywhere at the complete-circle threshold

- **Where:** catalogues MD-C1, MD-C2 and §11 conflicts ("written strictly (Cambridge)"); books-notes, Cambridge ch. 7 formula note and conflicts row 3; cases row C7 7A-7.
- **What is wrong:** Cambridge's key points and worked examples are strict (C7 p9, p11), but its questions ask for a least value that is the boundary itself. Ex 7A Q7 (C7 p13) asks for "the minimum value of u" for a full circle on a light rod, and the row gives √(6g), which is u² = 4gr exactly, with no note. By the folder's own MD-C2 the particle only approaches the top at that speed. Mixed Q16(a) (C7 p28, a reprinted AQA question) asks for the least u, √(5ag), on a string.
- **Source:** C7 pp9, 11, 13, 28 viewed; recomputed 4g × 1.5 = 6g.
- **Correction:**
  - MD-C2, after "Cambridge strict (C7 p11)": "though Ex 7A Q7 (C7 p13) asks for a minimum u, whose answer √(6g) is the limiting value u² = 4gr".
  - Conflicts row 3, Cambridge cell: add "in the key points and examples; exercise questions still ask for a least u at the boundary (C7 p13 Q7, p28 Q16)".
  - Row 7A-7, last column: "u² = 4gr, a limiting value: strictly u > √(6g)".

### D3. Cambridge also covers constant angular acceleration, on pages not supplied

- **Where:** catalogues MD-S4 (books column) and books-notes conflicts row 2, which credit constant angular acceleration to Hodder only.
- **What is wrong:** C4 p9 sends the reader to "Focus on … Proof 1" for the angular versions of the constant-acceleration equations. The page is not in the files, so the detail cannot be checked, but Hodder is not the only series with it.
- **Source:** C4 p9 viewed.
- **Correction:** add to both: "Cambridge refers to a proof of the angular equations in its 'Focus on' pages (C4 p9; not supplied)".

### D4. Printed defect missing from the Cambridge ch. 7 list

- **Where:** books-notes, C7 printed defects (C7-1 to C7-11); catalogues §11, which gives the range.
- **What is wrong:** Ex 7B Q11 (stem p22, figure p23) says O_AB, O_BC, A, B and C "all lie on a vertical line". The figure has A and C off that line; only O_AB, B and O_BC are on it. The answers in the rows use the figure and are right. A solver who followed the stem could not use the 60° and 45° arcs.
- **Source:** C7 pp22–23 viewed; 5.42 m/s, 10.4 m/s and 36° recomputed from the figure.
- **Correction:** add "C7-12 | Ex 7B Q11, p22–23 | O_AB, O_BC, A, B and C all on a vertical line | only O_AB, B and O_BC (see the figure) | stem contradicts the figure", and change "C7-1 to 11" to "C7-1 to 12" in catalogues §11.

### D5. MD-F11 "Printed in" cites a question that does not give the relation, and has no bowl page

- **Where:** catalogues §4, MD-F11, "Printed in: C4 p25 (MP4-14); O pp759, 773, 777".
- **What is wrong:** C4 MP4-14 is a cone **and a string to the apex**, with θ to the horizontal, so it gives R = mg cos θ + (mv²/l) tan θ, not v² = rg/tan α. O p773 (Review Q14) is likewise a cone with a string and counterweight. The plain cone is at O p759 Q11 and O p777 Q16. The bowl relation in the same row has no page of its own.
- **Source:** C4 pp21, 25, H p173, O pp759, 762, 763, 773, 777 viewed.
- **Correction:** "Plain cone: O p759 Q11, O p777 Q16. Cone with a string: C4 p25 (MP4-14), O p763 Q8, O p773 Q14. Bowl or sphere: C4 p21 (4C-6), H p173 Q12, O p759 Q13, O p762 Q4, O p777 Q19."

### D6. The "Books" column of the figures table is wrong or short in four rows

- **Where:** catalogues §8.
- **What is wrong and correction (all pages viewed):**

| Row | Printed | Should be |
|---|---|---|
| Hollow cylinder ride | O, H | O only, and in words, not a figure (O p274 Assessment Q12; O p774 has a Wall of Death photograph). No Hodder page in the files has one |
| Two-string triangles | C4, O24 | add H7 (H p166 Example 7.6; H pp171, 173, 174) |
| Ring or hole with a hanging particle | C4, H7 | add O9 (p265) and O24 (p777 Q20) |
| Outside of a surface | C7 p16, H12 | add O24 (pp768, 770, 778) |

## CHECKED AND AGREED

- **Every textbook row.** All 496 rows were compared with their pages for data, wording and locator. Every numerical answer was recomputed and every proof or "show that" rederived. All agree, apart from the missing note in D2. C7 WE7.6(d) was compared with the book's own 4.5 rather than reworked.
- **The harder rows, rederived in full:** two beads on a rotating hoop (O24 24.2B-9), the governor (24.2B-11), cone and bowl with a counterweight (24.2B-8, 24.2B-10, Rev-14), ring on a rope (24.2B-1(b), 24.2B-6, As-21), elastic conical pendulum (24.2B-7, 24.2B-12, Rev-9), the engine on banked rails (24.1B-9, As-8), two particles on a cylinder (As-27), friction between two particles (O9 9.2B-3, As-15; O24 Rev-7).
- **The path-matching question (O24 24.3B-1).** The six diagrams were read at higher magnification: U is a swing below the centre, W a swing above it, X the full circle. The row's matches are right, and (e) is undetermined as stated.
- **Row counts** recounted by script: C4 86, C7 80, H7 54, H12 52, O9 79, O24 145, total 496; every cell of the catalogues §6 group table matches.
- **All listed printed defects** (C4-1 to 13, C7-1 to 11, H7-1 to 3, H12-1 to 4, O9-1 to 5, O24-1 to 5) are on the pages as described and the corrections are right.
- **Level labels:** Cambridge badges and AQA year tags; Oxford's "Full A Level" on Example 9.2-1(b), Ex 9.2B Q3 and Q7–11, Review Q15–16, Assessment Q10–15; none on O pp753–778; Hodder's difficulty bars and its "beyond the specification" banner on banking.
- **Earlier fixes in this part are right:** the level of μ, the wording of C7-1, friction as a given force before Oxford Example 9.2-1, the form tan θ = rω²/g, the bowl relation, the table-supported particle, the breaking tension, elastic string quadratic or linear, and the reworded H12-2.
- **Catalogues statements resting on the books:** §1 order and pages, §3 locators, §4 other "Printed in" locators, MD-S1 to S8 books columns (except D3), MD-C1 to C6 citations (except D2), §9.2, §11 book items.
- **Roadmap statements resting on the books:** Stages 1 to 8 and all cited book pages. Stage 9 is right except for D1.

## COVERAGE

| File | Pages viewed as images | Rows checked | Not checked |
|---|---|---|---|
| C4 | 1–28, all | 86 of 86 | — |
| C7 | 1–29, all | 80 of 80 | WE7.6(d) compared with the book's value only |
| H7a, H7b | H p155–174, all 20 | 54 of 54 | — |
| H12 | H p289–307, all 19 | 52 of 52 | — |
| O9 | O p261–274, all 14 | 79 of 79 | — |
| O24 | O p753–778, all 26 | 145 of 145 | — |

136 of 136 pages. Not reached, because they are not in the files: publisher answers, the Hodder note on p315, and the Cambridge "Focus on" pages. Open research tasks (for example the Wall of Death and planets investigations) have no answer to check. The exam records and the statements resting only on papers, schemes or reports belong to the other part and were not checked here.
