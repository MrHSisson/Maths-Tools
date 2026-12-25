# DF audit, round 1: textbooks (C6, H6, O14, O30)

Scope: `cases.md`, `books-notes.md`, and what `roadmap.md`, `catalogues.md`, `coverage.md` and `guide.md` say about the books.

## Verdict

**Accept. No blockers found.** 16 discrepancies, all to be logged and fixed in a tidy-up.

## Blockers

None.

## Discrepancies (most important first)

1. **`cases.md`, H6 Ex6.2 Q4: the reduced matrix is wrong (p95).** The row says the full reduction is 3 × 3 (rows A, B, C). Once column D has gone, row A = (2, −1, 0) is strictly dominated by row C = (4, 0, 1). The full reduction is 2 × 3: rows B, C = 0 6 2 / 4 0 1, columns A, B, C. Maximin 0, minimax 2, value 8/5 and rows B 3/5, C 2/5 are right. The only wrong answer found in the 164 rows.
2. **Oxford 14.2's strategy has five steps, not six (p450).** `catalogues.md` section 1, `books-notes.md` (O14 sequence) and the `cases.md` row for 14.2 E3 say "six-step". The six-step strategy is the one in 14.3 (p458).
3. **`catalogues.md` 2.2 ("Three-dimensional graphs for three strategies ... H6 margin note") and `roadmap.md` section 7.** The H6 p92 margin note explains the name "saddle point" from surfaces in 3D geometry. It does not mention graphing three strategies, and no page of the four books does. `books-notes.md` describes the note correctly. Drop the 3D graph item or relabel it (J) with no book citation.
4. **`roadmap.md` 2.10: "subtract it now (O30 p926)".** The p926 strategy has no step for the constant. It is on p922 (text) and the margins of pp924, 928 and 930.
5. **n × 2 citations, `roadmap.md` 2.6 and `catalogues.md` 4.3 and 7.** The method in the row player's pay-offs (lowest point of the upper boundary) is printed on O14 p456. It is not on H6 pp99-100 or O14 pp459-460 (the latter negates and maximises). H6's "swap the roles" statement is on p98, not pp99-100. In `catalogues.md` 4.3 the upper-boundary form is marked (J), and section 7 cites only an exam entry; both can cite O14 p456.
6. **`books-notes.md`, "Where the books differ", solving for the column player: C6 given as "Negate and repeat".** C6 mentions reformulating, but its worked method uses the known value (pp15-16) and equates the column player's two expressions (pp16-17).
7. **C6 prints no exercise answers either.** `coverage.md` and `catalogues.md` section 10 name only H6, O14 and O30. The 29-page C6 extract has none.
8. **Book warnings missing.** `catalogues.md` 8.2 lists only C6, and omits C6's warning (p15) that a line can lie wholly above the lower boundary without its column being dominated (also absent from `books-notes.md` and `roadmap.md`). Also omitted: H6 p99 margin notes (state the probabilities; say a dominated strategy is never used) and the Oxford reminders (B's pay-offs are the negatives; subtract the constant).
9. **`catalogues.md` section 3:** "total gain on each play is zero" is in quotation marks against O14 p444, but those words are not printed there. The page says the sum of the gains on each play is zero.
10. **`roadmap.md` section 7:** "games that are not zero-sum (C6 p3 discussion)". p3 is about which games are two-person and simultaneous. The not-zero-sum material is on pp4, 6 and 8-9.
11. **`books-notes.md`, "What no book covers well": non-uniqueness.** O14 14.3B Q4 (p461) sets exactly this, with the graph and the whole family. Better: no book teaches it in its text.
12. **`catalogues.md` 9.1, O30-D4: "names the wrong two rows".** One row is wrong (A2 printed for A1); A3 is right. The corrected probabilities given are right.
13. **Style labels (J), `catalogues.md` sections 1 and 5.** C6 MP Q12 is under "not solved" but parts b and c solve it. "Solved by Simplex" includes C6 MP Q10 (no method asked; dominance leaves 2 × 2) and O30 Ex30.2A Q3c and Q3f (stable, no Simplex). The counts match the lists as filed.
14. **Small locators.** `catalogues.md` 4.3: the column player's value on the Oxford side is stated on p445, not p446. `catalogues.md` 2.2: the Simplex package remark runs onto C6 p18.
15. **`books-notes.md`, constant row: H6 "adds 3 and 2 where less would do".** Under H6's own rule (strictly positive) 3 and 2 are the smallest whole numbers. Less would do only for non-negative entries.
16. **`books-notes.md` and `catalogues.md` section 3, notation:** C6 also uses x for the column player's probability (pp16-17).

## Printed defects claimed: all confirmed real

- C6-D1 to D7: page checked; D1 and D3 recomputed; D2 confirmed on an enlarged sketch.
- H6-D1 to D5: D1 value 2/3 (proper swap −1/2); D2 every entry of the tableau recomputed, s3 should be 17/5 in two rows; D4 and D5 recomputed.
- O14-D1 to D9: D2 counterexample checked; D6 confirmed enlarged; D7 the only optimum is (1/2, 0, 1/2); D9 value 13/7.
- O30-D1 to D5: D2 alternative optima checked; D4 the printed pair guarantees −5/4 and (1/2, 1/2, 0) is also optimal; D5 the tableau recomputed, s2 should be 1/4.
- No further printed defect that changes mathematics was found. Trivial and unlisted: H6 p102 writes the objective with a lower-case p.

## Checked

- All 74 pages viewed as images: C6 29, H6 16, O14 18, O30 11.
- All 164 rows of `cases.md` against their pages (matrix, ask, conditions, answer). Matrices solved with an exact-fraction script (values, optimal strategies, weak dominance); C6 Ex6A Q9, H6 Ex6.4 Q7 and O14 14.2B Q2c also tested by script (whole-number or fixed-step values).
- Recounted by script: rows by book (56, 36, 47, 25), worked rows 38, the style table (each row listed once), textbook clause counts.

## Not checked

- Specification pages, exam packs, exam records, and every statement in the folder that rests on exam entries.
- Clause labels row by row (judgement; only their totals were recounted).
- `correction-register.md` was not opened.
