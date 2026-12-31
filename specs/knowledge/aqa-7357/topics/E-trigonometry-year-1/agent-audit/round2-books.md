# E trigonometry, Year 1: audit round 2 (books)

A fresh-context agent. The correction register, the round 1 report, the first-pass folders and Git history were not opened. Nothing in the folder was changed apart from adding this file.

**Result: 1 blocker, 9 discrepancies. Verdict: return for correction of the blocker only.**

## Blockers

### B1. Cambridge Worked example 10.6 is impossible as printed, and the folder says "Print right"

- **Where:** [cases-cambridge.md](../cases-cambridge.md), row C10 WE10.6. No defect code in [books-notes.md](../books-notes.md) or [catalogues.md](../catalogues.md) section 8.
- **What is wrong:** C10 p10 gives tan x = 2 with 90° < x < 180° and finds cos x = −√5/5. In that interval sine is positive and cosine is negative, so tan x is negative. No such x exists. Read on an enlarged image: the 2 has no minus sign in the stem or in the working. The working squares, so it never meets the contradiction.
- **Why it blocks:** a worked example, or a question type "one ratio and a range", copied from a row marked "Print right" would set an impossible question and model wrong working. The roadmap also cites this example as the pattern for choosing a sign from a range (2.4).
- **Correction:**
  1. Add a defect code (next free is CD-31) to books-notes and to catalogues 8.1 ("Do not copy these"). Either tan x = −2 with the same range (answer −√5/5 stands), or tan x = 2 with 180° < x < 270° (answer also −√5/5). Which was meant is not known.
  2. Change the row's result to say no x satisfies the printed conditions.
  3. Add it to books-notes "Read first" and roadmap 5.2.
  4. In roadmap 2.4, state the condition: the sign of the given ratio must be possible in the stated quadrant or range (J), and flag the WE10.6 citation.
- **Whole family checked:** C10 Ex10C Q1, Q2, Q3a, Q3b, Q7, Q9; C11 MP11 Q10b; H6 WE6.5, Ex6.2 Q8, Q9, Q10, Q13 and Ex6.3 Q5 are all possible as printed.

## Discrepancies

| # | Where | What is wrong | Suggested correction |
|---|---|---|---|
| D1 | cases-cambridge, C11 Ex11B Q4 and Q5 | C11 p11 prints the bearings as 15° and 55°. The rows give 015° and 055° without saying they were changed | Note the print as a slip (bearings not in three figures), minor |
| D2 | books-notes, warnings table, C10 p6 | The tip says cosine is sine moved 90° left "and vice versa". Sine is cosine moved 90° **right**. The folder reports only the correct half and does not list the wrong half | Add to CD-5 (same error in words) |
| D3 | cases-cambridge, C10 MP10 Q12; catalogues section 1; chapter-ends | "Marked as an AQA 2014 question". The [AQA 2014] line does sit after Q12, but the margin icon that goes with the other three AQA questions (C10 Q6, C11 Q5, Q6) is beside **Q11**, not Q12. The label may belong to Q11 | Say the attribution is unclear between Q11 and Q12 |
| D4 | cases-cambridge, C11 Ex11A Q2 | "One needs the angle sum". Two do: c(i) and c(ii). In both, the lettered angle is opposite the unmarked side. The answers 50.9 and 54.4 are right | "two need the angle sum" |
| D5 | roadmap 4, "A triangle" | No entry for two angles and a side that is not opposite either (find the third angle first, then the sine rule), though the books set it: H6 Ex6.4 Q11(i), Q15(ii) and Ex6.5 Q7(i) | Add to item 2 |
| D6 | roadmap 4, item 7 | "Find another angle by the sine rule first ... so no choice between θ and 180° − θ is needed" holds only if that other angle is acute, for example when it is opposite the shorter of the two known sides, as in S6 Q16. With angles 88°, 91° and 1° it fails | Say "the angle opposite the shorter known side" |
| D7 | Level tags, C11 MP11 Q7 and H6 Ex6.4 Q16(i); C11 MP11 Q5a, Q5b | The first two are AS (J), but their given angles are 45°, 60° and 30° and neither has a second answer, so the reason given in catalogues 2 ("exact obtuse-angle work") does not cover them. Q5a and Q5b are built on 150° and tagged GCSE, while roadmap 1.1 says triangle rows built on 120° or 150° are AS. The decimal-answer distinction probably explains Q5, but 1.1 does not say so | Retag, or state the reason. Recount if retagged |
| D8 | books-notes CD-1 and CD-29 | The small ring for ≡ also appears on C10 p10 (WE10.6 side note) and p27 (Ex10G Q2); neither is in the CD-1 page list. No ring was seen on p23, which the list includes. The stray degree sign of CD-29 also appears on C10 p20 (WE10.12) | Correct the page lists |
| D9 | coverage, "Checks on the answers" | C10 Ex10G Q6 is said to have a triple root at 0. It is of order four: sin²x(1/cos x − 1) behaves as x⁴/2. The claim that worked examples were checked also needs B1 noted | Correct the wording |

## What was checked

**Pages.** All 87 pages rendered at 100 dpi and viewed: C10 30, C11 18, H6 31, Q6 2, S6 6. Enlarged: C10 p10, p19, p29 and C11 p11. All five SHA-256 starts match.

**Rows, pages to rows.** Every numbered exercise, mixed-practice and exam-practice question, worked example, activity and discussion point on the pages has a row. No omission found.

**Rows, recomputed from the printed questions.**

- 94 equation rows by an independent root finder over each printed interval, with open and closed ends and excluded values. All agree with the rows.
- All triangle, bearing, area, right-triangle, exact-value, calculator-value and symmetry rows by script. All answers agree; the two Ex11A Q2 angles need the angle sum (D4).
- Identities and simplifications at six angles by script, or by hand. All hold.
- Algebraic rows by hand: C11 Ex11B Q8, MP11 Q12 and Q14, H6 Ex6.2 Q5 and Q14, C10 MP10 Q14, Q6 Q18. All agree.
- Sketches, proofs and explain questions by reading only.

**Counts.** 329 rows, 329 distinct IDs. The section counts, the tables by book, group and level (113 GCSE, 215 AS, 1 A level), 101 †, 100 (J), the kinds table and every line of the style table recount exactly, with each row used once. The 48 defect codes match between books-notes and catalogues.

**Printed defects.** All 48 listed defects are real on the page. B1, D1, D2 and D8 are the unlisted ones found.

**Rules and conditions.** Every line of roadmap 2 to 5 and catalogues 3, 4, 6, 7 and 8 was read against the pages. B1, D5 and D6 are the only faults found.

**AS against A level.** All nine statements and their A level additions are quoted exactly from chapter E of chapters.json, and the AS page entries (E1, E3, E5, E7 only) are used correctly. No row needs radians, reciprocal functions, compound or double angles, or small angles. The owner's decision is stated the same way in the guide, roadmap, catalogues and cases, is labelled as not specification wording, and the reading for angles over 90° is marked as an open point. The conflict with the index's own E3 wording is stated. E8 against the books' proofs is marked (J).

## Not checked

- The AQA specification, GCSE specification and formula booklet: not sources. Scope was checked only against chapters.json.
- Whether AS papers set identity proofs, and any exam practice: no exam papers here.
- Which reading of Worked example 10.6 the publisher meant, and which question the AQA 2014 label belongs to.
- The correction register and the round 1 report, as instructed. Whether round 1 findings were all applied was not tested.
- Whether the † and (J) tags are the best judgement in every row. They were read for consistency with the stated definitions; D7 lists what stood out.
