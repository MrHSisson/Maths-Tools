# DF changed-lines check of commit d6f49314

Status: agent check of the lines that commit changed. Nothing in the folder was edited apart from this report. Not an independent approval.

## Blockers

None found.

## Discrepancies

### D1. Which books remove dominated strategies first

- **Where (same claim three times).** roadmap.md section 3, "Order of the first two rows"; catalogues.md 9.4, row "Order of the first steps"; books-notes.md notation table, row "Order of the first steps" (H6 cell "Check dominance first (p98)", C6 cell "Not compared here").
- **What is wrong.** H6 does not remove dominated strategies before testing stability. H6 p94 introduces dominance as a simplification to make once no stable solution exists, before a mixed strategy is used. The "first step" wording on p98 (Example 6.4) is the first step of the mixed-strategy method. C6 also does stability (pp3-10) before dominance (from p11). Only the Oxford strategy boxes put dominance ahead of the stability test (O14 p450, p458; O30 p926).
- **Already in the folder.** catalogues.md section 1 gives the order C6, H6 and O14 use as stable solution, then dominance, which does not fit "the books remove dominated strategies first".
- **Suggested correction.** "The Oxford strategy boxes remove dominated strategies before testing stability (O14 pp450, 458; O30 p926). C6 and H6 (p94) test stability first." Put the same in the two table rows.
- **Why not a blocker.** The folder's own advice (test stability first) is unaffected.

## Notes (no change needed)

- catalogues.md errors table, "Graphs drawn, then the wrong pair of lines or point chosen": the L-15 and L-18 reports (R p63, p64) also describe a wrong or guessed pair. Both entries are already in the row above, which includes the wrong pair.
- correction-register.md, the C-3 row: the minimum of the column maxima is 1 from x = 1; what starts at x = 2 is that it differs from x. The record's own wording (exam-record-current.md) is right.

## Checked and agreeing

**By script**
- Textbook rows in cases.md: 164. DF4 51, DF5 63.
- The ten DF4 rows with nothing to remove (catalogues.md 2.1) are exactly the DF4 rows with no weakly dominated line, among the rows whose matrix the script could read. The four it could not read (C6 WE6.8, MP Q14; H6 Ex6.2 Q2, Q5) each have something to remove, going by their cases.md rows.
- Legacy play-safe ties, all 27 entries from the question pages: L-12, L-13, L-14(b), L-20, L-21(b), L-26, L-27, as stated. L-6 has none at the values of x tried.
- The DF3, DF4 and DF5 numbers in the catalogues.md 2.1 table agree with the clause labels in the entry indexes and cases.md (the labels themselves were not re-judged).
- Legacy printed-defects table: 30 rows.

**By page image**
- Legacy printed defects added or changed (L-15(c)(i), L-17(d)(i), L-18(c), L-19(a), L-19(b)(i), L-20(b), L-22(a), L-27(b)), and the changed report-based error rows (L-5, L-7, L-8, L-9, L-12, L-13, L-14, L-16, L-17, L-24, L-25).
- Ties accepted by schemes and reports: the list of entries is complete for weak dominance, and no exam matrix has two identical lines.
- Current scheme and report statements: C-2, C-3, C-5, C-8, C-10, C-12, C-14, C-15, C-18, C-19 where changed. L-25(c)(i) route without a graph. 17 legacy entries with three or more opposing lines.
- Textbook statements: reasons for "sum at most 1" (C6 pp17-18, H6 p102, O30 p923); O30 second form (pp924-925); H6-D6; H6 margin note on p92; value to the other player; definitions of pure strategy (O14 p452, O30 p921); dominance definition (O14 p448); saddle margins; O14 14.2B Q1b; O30 Ex30.2B Q1 and Q3; O14 14.3B Q3 (unflagged, DF6, three inequalities correct); C6 Ex6A Q4 and Q6 and the warning on p6; the full-A-level flags; strategy boxes (O14 p450, p458).

## Chain rows

The commit changed no chain row (chains.md was written later), so there was nothing to check for missing givens.

## Not checked

- chains.md and styles.md, and any line changed after d6f49314.
- api/_knowledgeTopics.ts (outside the folder).
- Not every page of the textbooks, schemes and reports was re-viewed: only the pages the changed lines rest on. The specification pages were not re-checked.
- The finding counts and coverage history in correction-register.md and coverage.md, which record other agents' work and have no source page.
- No other audit report was opened.
