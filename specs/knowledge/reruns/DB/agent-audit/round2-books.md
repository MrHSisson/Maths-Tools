# Round 2 audit: textbooks (DB)

Fresh reader. Scope: C2.pdf, H2a.pdf, H2b.pdf, O12.pdf; cases.md, cases-oxford.md, books-notes.md, books-notes-oxford.md; the roadmap and catalogues statements that rest on them.

**Verdict: accept, with 11 discrepancies logged. Blockers: none.**

## Blockers

None found.

## Discrepancies

1. **Locator, C WE2.1.** The example (network and matrix) is on C p2, not C p3. Affects cases.md (WE2.1 row and its section range), books-notes.md (representations, weight table) and catalogues section 7 (table of weights "C p3"; the network drawing is on p2 as well). Change to C p2.
2. **Printed defect not listed, C p20 (key point 2.16, repeated in the checklist on C p23).** The two arcs that rejoin the deleted node are called a "minimum connector", against the book's own definition on C p3. Add to books-notes.md and catalogues 9.2.
3. **cases.md, H 2.4.5(ii)(d).** Gives finishes D and B only. From C, finishing at E (repeat AD, BE) or F (repeat AD, BF) also needs only two repeated arcs. List them, or say "for example".
4. **cases.md, H 2.2.7.** Does not say that the network has six odd nodes (A, B, C, F, G, I), all 15 pairings open, with no restriction or symmetry offered. Add it.
5. **Six or more odd nodes in the books, catalogues 9.3 and roadmap 2.3.** Only the legacy entries and Oxford's remark are named. Textbook items with six are C 2B.6-2B.8, H 2.2.7 and O 12.5B 5 and 6; C 2B.9 counts pairings for more. Add them, so the range is not read as legacy only.
6. **Roadmap 2.3, start and finish table.** "Ends free, six or more" cites only O 12.5B 6b: add C 2B.7. "Start fixed, finish chosen" omits C 2B.8 and O 12.5B 4c.
7. **Roadmap 2.3, number of visits.** C M2.6 works only if the start and finish count as visits (A and F have degree 3 after repeats and are said to be visited twice). That is the opposite of C WE2.9, so Cambridge disagrees with itself. Add M2.6 beside WE2.9.
8. **cases-oxford.md, 12.5B 1a.** Says "one semicircular road". The book says crescent and gives 300 m; a semicircle on the 140 m side would be about 220 m. Change to "curved road (crescent), length given". The answers are unaffected.
9. **O p381, number of tours.** The printed key point says "a network with n nodes", without "complete"; only the sentence before it mentions the complete network. The folder's own statement has the condition and is right. Record the omission in the defects table.
10. **Catalogues section 4, twice the minimum tree.** "Used in" names only C 2C.9. The books also ask for it in O 12.6A 3-6 and 12.6B 3b and 5a.
11. **Catalogues section 5, examples only.** "Count" could add H 2.4.6(ii); "reverse" could add C 2C.6c-d; "route with different ends" could add O 12.5B 1b and C M2.6.

## Checked and found right

- Every solved value in both case files: spanning trees (totals and number of trees), route inspection (every pairing), nearest neighbour from every start with ties, deletion bounds at every node, optimum by full search, printed routes arc by arc. All agree with the pages.
- Oxford 12.5 and 12.6 values, including 4040/3980/3380, 128 with two best pairings, 880 with four, 1800/1640, bounds A63 B59 C72 D60 E55 F57, 950 and 980, 3520 and 3400, and the knight table with 16 and 15.
- Listed printed defects: Cambridge, Hodder and Oxford D1-D18 are all real. D14: with BC = 1 the tree is 11 and the start 22; with BC = 10 the results are 31, 28 and 27. D13: leaving out BG gives 3550 against 4050.
- Definitions, algorithms, strategy boxes, warnings and page locators in both notes files, apart from the items above.
- Row counts by script: 103 in cases.md (stated as 55 + 48) and 112 in cases-oxford.md. Exercise question counts 40, 28 and 43.
- Roadmap 2.3 general start-finish rule against every open-route item in the books; the 6 against 202 example.

## Coverage

- Viewed as images: C2.pdf p1-28; H2a.pdf (18 pages) and H2b.pdf (3); O12.pdf p1-32 (printed 360-391). Close zooms of the BC arc on O p384, the estate plan on O p378 and the nest-box plan on O p391.
- Recomputed by script: all Cambridge and Hodder items; Oxford 12.5 and 12.6. Oxford 12.3 and 12.4 were checked by hand from the page weights, not by script.
- Not checked: exam papers, schemes and reports. Exam entry numbers cited beside book statements were not opened. The correction register and the other audit reports were not read.
- The books supply no answers, so values rest on recomputation, not on an answer key.
