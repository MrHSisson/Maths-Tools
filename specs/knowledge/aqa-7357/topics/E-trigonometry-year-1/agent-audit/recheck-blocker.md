# E trigonometry, Year 1: recheck of the round 2 blocker (B1, Cambridge Worked example 10.6)

A fresh-context agent. Scope: this one fix, plus the same fault elsewhere in the three trigonometry folders. Nothing else was changed.

**Result: pass. The blocker is closed. No other row has the fault. Two optional improvements are listed below.**

## 1. The page

C10 p10, viewed as an image with the working enlarged, and checked against the PDF's text. The print gives tan x = 2 with 90° < x < 180°, with no minus sign in the stem or the working, and ends at cos x = −√5/5.

| Data | Angles found | cos x |
|---|---|---|
| tan x = 2, 90° < x < 180° (as printed) | none | none |
| tan x = −2, 90° < x < 180° | 116.57° | −√5/5 |
| tan x = 2, 180° < x < 270° | 243.43° | −√5/5 |

The finding is right, and so are both possible intended versions in CD-31. The page does not show which was meant.

## 2. Every mention in this folder

| Place | Verdict |
|---|---|
| cases-cambridge, row C10 WE10.6 | Right: says no x fits, gives both versions, "Do not copy (CD-31)" |
| books-notes, "Read first" and row CD-31 | Right |
| catalogues 8.1, row CD-31 | Right, and in the "Do not copy these" table |
| catalogues 5.2, "One ratio given, range or quadrant known" | A count of rows by style, not a recommendation. WE10.6 is listed there without a flag (optional improvement 1) |
| roadmap 2.4 | Right: states the sign condition and says not to copy the numbers |
| roadmap 4, "Another ratio from one ratio" | Right: checks the sign of the given ratio first |
| roadmap 5.2 | Right |
| coverage, checks and "Audit round 2" | Right; the counts agree (50 codes in both catalogues 8 and books-notes) |
| correction-register, B1 | Right |
| agent-audit/round2-books.md | Quotes the old "Print right" as the finding; correct as a record |

Nothing still calls the example right or recommends its data. The other uses of "10.6" are Key point 10.6 (CD-5), section 10.6 and a length of 10.6.

## 3. The same fault elsewhere

Each angle was found by script from the given ratio and range, and the recorded answers compared.

**One ratio given with a range, quadrant or word: all possible, with one angle each, and all recorded values agree.** The questions were also read on their pages, except C Ex8B Q1b(i), taken from its row.

- Year 1: C10 Ex10C Q1, Q2, Q3a, Q3b, Q7, Q9; C11 MP11 Q10b (angle in a triangle); H6 WE6.5; H6 Ex6.2 Q8, Q9, Q10, Q13; H6 Ex6.3 Q5 (three parts, sign of a second ratio). Q9 and Q13 have a letter, tested at 0.3.
- Further: C BYS1; C Ex8D Q6a, Q6b, Q6c; C Ex8B Q1b, Q1c; H6 E6.2; H6 Ex6.1 Q8, Q9, Q10 (tested at k = 3); H8 Ex8.2 Q3 (acute and obtuse); Q6 Q6.
- Radian: no question of this kind. The nearest is H Ex2.1 Q10 (two equal ratios and an interval); its three answers hold.

**Single-ratio equations with an interval:** 63 equations from the three folders' cases files were solved by script from the data in the rows (not re-read on the pages). Every one has solutions in its interval and matches the recorded answers. Not re-solved: C Ex7B Q5 and Q6 in the radian file, whose rows do not give the equations, and equations that need an identity, a factorisation or a shifted angle first.

## 4. Optional improvements (not blockers)

1. catalogues 5.2: add "(CD-31)" after C10 WE10.6, so a reader who takes a model from that list meets the warning. Other faulty questions, such as C11 Ex11B Q8 (CD-18), are also listed there without a flag, so this is the table's existing habit.
2. E-further-trigonometry roadmap, "Another ratio from one ratio": it does not carry the sign check now in the Year 1 roadmap. Its own cited questions are all possible.

## 5. To update now

The words "recheck pending" and "has not been rechecked" are out of date once this report is accepted. They are in every top-level file of this folder except sources.json, and in the course README (specs/knowledge/aqa-7357/README.md).
