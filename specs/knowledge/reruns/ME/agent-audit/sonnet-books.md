# ME audit, part: books (auditor me-s-books)

Status: complete. 0 blockers, 8 discrepancies.

## BLOCKERS

None found.

## DISCREPANCIES

### Cambridge ch 8 (C8a, C8b: all 57 pages viewed)

- **catalogues.md §4, row Q-TF** ("inclined pull or push (WE8.33, 8E-14 to 16)"). Only WE8.33 and 8E-14 have an inclined force. 8E-15 and 8E-16 apply a **horizontal** force at a top corner (C8 pp 46-47, figures viewed); cases.md rows 8E-15 and 8E-16 say horizontal. Correct to: "Horizontal force (WE8.32, 8E-15, 8E-16); inclined pull or push (WE8.33, 8E-14)".
- Otherwise no findings in this chapter's case rows. The books-notes §1.7 defects on pp 16, 26, 27, 33 and 43 were re-checked on the page images in the final pass and are correct.

### Cambridge ch 9 (C9: all 32 pages viewed)

- No findings. All C9 rows recomputed (moments, couples, vector moments, ladders, roller, groove cylinder); the printed defects listed in books-notes §2.7 confirmed on the pages (including WE 9.7, 9.10, 9.13(a), 9.16 and Mixed Q11).

### Hodder ch 10 (H10a, H10b: all 28 pages viewed, print pp 217-244)

- No findings. All H10 case rows recomputed against the pages (Ex 10.1-10.3, Examples 10.1-10.8, discussion points, experiments) and the books-notes section 3 claims and printed defects (including p240 "29.5 N" for 24.5 N and the mu = 0.9 / 0.4 clash in Example 10.7) confirmed. 31 numbered questions confirmed. Slide-or-topple comparisons and the toppling / sliding conditions (p238-239) match.

### Hodder ch 11 (H11a, H11b: all 44 pages viewed, print pp 245-288)

- books-notes.md §4.4, last bullet: "A trap the text does not flag (J): for a region symmetric about the x-axis the strip height is 2y ... (11.5 Q1(b), (c), Q5)". The book does flag it for Q1(c): p283 prints "(Take care over the length of the strip.)" (page checked). Correction: "A trap the text flags only once, at 11.5 Q1(c) on p283 ('Take care over the length of the strip') and not at Q1(b) or Q5 (J): ...".
- All 132 H11 rows recomputed against the pages (point-mass and composite rows by hand, integrals, grid laminae and suspension/toppling angles by script): no wrong answer. Every question 11.1 Q1-10, 11.2 Q1-13, 11.3 Q1-10, 11.4 Q1-12, 11.5 Q1-13 (58) and Examples 11.1-11.18 has a row. Toppling/sliding rows (E11.15, E11.16, 11.4 Q8, Q9, Q12(v)) match pp 274-279; the sliding condition is recorded only where the book gives it or is marked (J). books-notes §4.3 standard results and §4.7 printed defects confirmed on the pages (incl. p249 unit mix, p252 9 degrees for 8.5, p266 figure number, p277 "minimum" for maximum, p279 "similar").

### Oxford ch 25 (O25: all 34 supplied pages viewed, print pp 779-799 and 802-814)

- **cases.md row O E25.3-3** ("6 m by 4 m rectangle with a 2 m by 1 m hole at the centre"). The hole is not at the centre: corner S of the 2 m by 1 m hole PQRS is at the lamina's centre (3, 2), so the hole spans x 3 to 5, y 1 to 2 and its own centre is (4, 1.5) (p791, figure and working viewed). A centred hole would leave G at (3, 2), which contradicts the row's answer (2.91, 2.05). Correct to: "6 m by 4 m rectangle with a 2 m by 1 m hole that has one corner at the centre (hole centre (4, 1.5))".
- **cases.md row O E25.3-2** (part b answer "(3.33, 2.17)") and **books-notes.md §5.7** (not listed). The y-value is a rounding error carried from the book: p791 prints 118.7 rho and 2.17 because it uses 14.1 x 4.27. Unrounded, (18 x 2 x 1.5 + 4.5 pi x (3 + 4/pi) + 4.5) / (36 + 4.5 pi + 4.5) = 118.91 / 54.64 = 2.176, so 2.18 to 3 s.f. (recomputed). Correct the row to (3.33, 2.18) and add to §5.7: "p791, Example 2(b): y = 2.17 printed; 2.18 from unrounded values".
- **catalogues.md §3.2, row S15** (removed part), locator "O p790". p790 has no removal (it is Example 2, a composite with two densities). The removal is Example 3 on p791 (both pages viewed). Correct to "O p791".
- **roadmap.md, suspension paragraph** ("Hodder and Oxford have no suspension section of their own: it sits inside exercises on composite bodies, integration and mixed work"). Both teach it, not only set it: Hodder works it in Examples (e.g. Example 11.14(ii), pp 272-273), and Oxford has Example 2(b) (pp 786-787) and, on p797, an explanation, a boxed key point and Example 3 (pages viewed). Correct to: "Hodder and Oxford have no separately headed suspension section: Hodder teaches it through worked examples, and Oxford in Example 2 (p786-787) and, with a key point and Example 3, inside 25.4 (p797-798)".
- **books-notes.md §6, "Reprints and near-repeats"**. One Oxford near-repeat is missing: Assessment Q3 (p811) uses the data of 25.2B Q1 (p787: 2, 4, 6, 9 kg at the vertices, AB 5, BC 3) and adds suspension from A. Add it (the printed "5 cm" is already in §5.7).
- **coverage.md, known gaps** ("Any Exercise 25.5A and the end of section 25.5 Example 1 are unread"). Example 2 of section 25.5 is also on the missing pp 800-801 (the examples seen are 1, 3, 4, 5), as books-notes §5.1 and catalogues §9 say. Add "Example 2".

All 178 Oxford case rows were recomputed against the pages (figure rows against the figures, those on pp 781 and 783 at 130 dpi): apart from the two rows above, no wrong answer and no wrong condition. All 130 numbered questions (25.1A to 25.5B, Review 13, Assessment 29) and the worked examples on the supplied pages have rows. The printed defects in books-notes §5.7 were confirmed, including the wrong worked answer on p804 (correct M = -27i - j, 27.0 N m). The statements that Oxford has no toppling teaching section on the supplied pages (only the p808 summary line), that suspension is taught at p787 and p797, and that no row has a continuously varying density were confirmed.

### Cross-book statements (catalogues.md, roadmap.md, coverage.md)

- No further findings. Recounted by script from cases.md: 570 rows (C8 132, C9 72, H10 56, H11 132, O 178) and every family count in catalogues §4 matches. The question totals in coverage.md add up (73 + 54 + 31 + 58 + 130 = 346). The toppling (S29), sliding (S30, S31), suspension (S27) and weighting rules (S14: length for wire, area for lamina, surface area for shell, volume for solid, times density or thickness) carry the conditions the pages support.

## Coverage

**Pages viewed as full-page images (all of my part, 195 pages):** C8a pp 1-32, C8b pp 33-57, C9 pp 1-32, H10a and H10b print pp 217-244, H11a and H11b print pp 245-288, O25 print pp 779-799 and 802-814.

**Rows checked:** all 570 rows of cases.md, recomputed by hand or script against the pages (proof, discussion and open-task rows checked by reasoning against the page).

**Folder text checked against the books:** books-notes.md (book sections and differences); the textbook statements, locators and counts in catalogues.md, roadmap.md and coverage.md. Catalogue locators were not each re-opened as images in the final pass: some Cambridge and Hodder ones rest on the chapter passes and on a text search of the page transcripts.

**Not checked:** Oxford print pp 800-801 (not supplied); exam papers, schemes, reports and the specification (not my part), so exam-entry ids and report claims in the catalogues and roadmap were not checked. correction-register.md, other files under agent-audit/ and Git history were not opened.

**Totals:** 0 blockers, 8 discrepancies.
