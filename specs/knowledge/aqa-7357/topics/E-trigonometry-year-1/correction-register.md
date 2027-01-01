# E trigonometry, Year 1: correction register

Status: two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved.

Defects printed in the sources are listed in [books-notes.md](books-notes.md) and [catalogues 8](catalogues.md). This register is for faults found in this folder.

## Found at synthesis

| ID | File and place | Wrong | Right | Done |
|---|---|---|---|---|

## Audit findings: round 1 ([report](agent-audit/round1-books.md))

Each was checked on the source pages concerned before it was applied. No finding was rejected outright; one item inside D1 was not taken.

| ID | File and place | Wrong | Right | Done |
|---|---|---|---|---|
| D1 | † marks in the three cases files; definition; counts | Mark applied unevenly; no stated test | Test defined (cases.md, roadmap 1.1; J) and applied to all 329 rows: 101 marked, up from 68. Not taken: C10 MP10 Q14c-i, which asks only how many values cos θ takes and needs no value at any angle. Plain sketches and decimal calculator questions stay unmarked | Yes |
| D2 | guide, roadmap 1.1 and 6, cases.md, catalogues 2, rows | Owner's decision narrowed without saying how | Said outright: standard value GCSE, the symmetry or any-angle step to a negative, obtuse or over-90° angle new in AS (J); open point for the owner. Rows retagged AS (J): C10 Ex10A Q2, C11 Ex11B Q8, Ex11C Q5, Q6, MP11 Q1, Q8. (J) added to H6 Ex6.2 Q4 and Ex6.3 Q1 | Yes |
| D3 | cases-cambridge | C10 D2 GCSE but the same identity AS elsewhere; C11 MP11 Q12b AS but its neighbours GCSE | D2 now AS (J); Q12b GCSE (J). Same slip also in C11 MP11 Q14a, now GCSE (J) | Yes |
| D4 | books-notes differences; roadmap 2.2; catalogues 8.3 | Cambridge said to leave signs to the picture | Key point 10.1 names the coordinates, so the books agree | Yes |
| D5 | chapter-ends, Hodder close | Outcomes said to follow the AS specification wording; not a source | Claim removed | Yes |
| D6 | books-notes, catalogues 8.2 | Two slips in S6 p6 not listed | Added as SD-5 and SD-6 (48 defect codes now). The other S6 pages were looked over for the same kind; none added | Yes |
| D7 | roadmap 2.8, 3, 4; catalogues F19 | Only 180° − θ tested | Test both; none if sin θ > 1 (J) | Yes |
| D8 | roadmap 5.3 | C10 Ex10F Q6 listed as a quadratic root out of range | Listed separately as a factor with no root | Yes |
| D9 | roadmap 5.1; cases rows C10 WIO10, C11 WIO11.1 | Two flawed solutions read as one | Each error tied to its own solution | Yes |
| D10 | cases-hodder, H6 Ex6.3 Q7 | p19-20 | p19 | Yes |
| D11 (found while fixing) | books-notes HD-7, catalogues 8.2, cases-hodder | HD-7 named only Q7(i); Q7(vi) has the same fault | Checked on H6 p19: both are in θ with the interval in x; both named | Yes |

## Audit findings: round 2 ([report](agent-audit/round2-books.md))

Each was checked on the source pages concerned before it was applied; none was rejected. The blocker fix was [rechecked by a fresh-context agent](agent-audit/recheck-blocker.md) and passed. Its two optional improvements are applied: a CD-31 flag in catalogues 5.2, and the sign check in the further trigonometry roadmap, section 4.

| ID | File and place | Wrong | Right | Done |
|---|---|---|---|---|
| B1 (blocker) | cases-cambridge C10 WE10.6; books-notes; catalogues 8.1; roadmap 2.4, 4, 5.2 | Marked "Print right", but tan x = 2 is impossible for 90° < x < 180° | Row says no x satisfies the conditions; new code CD-31 with both possible intended versions; roadmap states the sign condition and flags the citation. The audit checked the other one-ratio-and-range rows and found them possible | Yes (recheck passed) |
| D1 | cases-cambridge Ex11B Q4, Q5; books-notes; catalogues 8.2 | Bearings given as 015°, 055° without saying the print has 15°, 55° | Said in the rows; CD-32 | Yes |
| D2 | books-notes warnings and CD-5; catalogues 8.1 | Tip's "and vice versa" not listed as wrong | Added to CD-5 and the warnings table | Yes |
| D3 | cases-cambridge MP10 Q12; catalogues 1; chapter-ends | AQA 2014 label given to Q12 without doubt | Said unclear between Q11 and Q12 | Yes |
| D4 | cases-cambridge Ex11A Q2 | "One needs the angle sum" | Two, c(i) and c(ii) | Yes |
| D5 | roadmap 4 item 2 | No method for two angles and a side opposite neither | Third angle first, then the sine rule | Yes |
| D6 | roadmap 4 item 7 | "Another angle" by the sine rule may itself be obtuse | The angle opposite the shorter known side | Yes |
| D7 | roadmap 1.1, cases.md, catalogues 2 | Level tags of C11 MP11 Q5a, Q5b, Q7 and H6 Ex6.4 Q16(i) not covered by the stated reason | Reasons stated (H6 Ex6.4 Q16(ii) with (i)); no retag, so counts unchanged | Yes |
| D8 | books-notes CD-1, CD-29; catalogues 8.2; cases row WE10.12 | Page lists wrong | p10, p27 added and p23 removed from CD-1; p20 added to CD-29 | Yes |
| D9 | coverage | "Triple root"; worked-example check without the B1 miss | Order four; miss noted | Yes |

## Owner's decisions

| Date | Decision | Where it applies |
|---|---|---|
| Given in conversation (date not recorded) | All exact trig values in degrees are known from GCSE; radian measure is A2 | guide, roadmap 1.1, cases.md. Confirmed by the owner (1 January 2027): GCSE exact values go up to 90° only; past that is new in AS |
