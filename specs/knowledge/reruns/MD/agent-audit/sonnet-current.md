# MD audit, part: current (specification and current papers)

Auditor: md-s-current. Fresh context. Read-only on the audited files. Judged by `audit-criteria.md`, including the addendum (severity by effect on deployment).

**Result: 1 blocker, 7 discrepancies.** The current exam record matches the question, scheme and report pages row by row. The blocker is an AS / A level boundary statement in the catalogues and roadmap.

## BLOCKERS

### B1. μ friction: the folder says Cambridge uses it freely and that only one book flags it as A level. Both are false, and the AS grouping includes μ questions.

**Location.**
- `catalogues.md` §2, row MD-S1: "Used freely in Cambridge and Hodder; Oxford flags μ friction "Full A Level" (O p267)".
- `catalogues.md` §11, "Conflicts between books": "μ friction flagged A level in one book only".
- `catalogues.md` §7, "Totals by level of content", and `roadmap.md` §7: all of F1–F4 (26 entries, 130 marks) is counted as AS / MD1–MD3 content, and the AS column reads "one force or friction or an elastic string".

**What is wrong (source pages viewed).**
- Cambridge Ex 4B (C4 pp11–12) puts the "A" (A level only) badge and side bar on Q6 onwards. That covers every μ question in the exercise (Q6–Q9). A Rewind box above it says the coefficient of friction comes from A Level Mathematics Student Book 2.
- Cambridge Mixed practice 4 Q5 (C4 p23, μ = 0.6) also carries the A badge.
- The one unbadged μ question I saw is Mixed practice Q18 (p26), a reprinted past-paper question. I checked pp9–12 and Mixed practice pp23, 24, 26, 27, not every Cambridge page.
- Oxford says on O p267 that the coefficient of friction "is an A level topic".
- So two books flag it, not one. The folder's own `books-notes.md` (Cambridge "A" badge paragraph) already lists Ex 4B Q6–10 and Mixed Q5 as A level only.
- The F1–F4 AS total includes the six entries MD-S1 names as needing numerical μ: L1-3, L1-5, L1-10, L2-2, L2-9, L2-11 (4+6+10+7+8+7 = 42 marks).

**Why it matters.** A builder could put μ questions in an AS set. MD-S1's reading ("safest giving friction as a force") softens this but the two book statements and the AS totals say the opposite.

**Suggested correction.**
- MD-S1 books cell: "Cambridge marks its μ exercise questions A level only (C4 pp11–12 Ex 4B Q6–9; p23 MP4 Q5), though its reprinted past question MP4 Q18 is unbadged; Oxford states μ is an A level topic (O p267); Hodder uses it with no level label."
- §11: "μ friction flagged A level in two books (Cambridge, Oxford), not labelled in Hodder."
- §7 and roadmap §7: add "includes six legacy entries using numerical μ (L1-3, L1-5, L1-10, L2-2, L2-9, L2-11; 42 marks), which Cambridge and Oxford treat as A level; without them the AS-content group is 20 entries, 88 marks". In the roadmap AS column write "friction given as a force or found by equilibrium" in place of "friction".

## DISCREPANCIES

### D1. C-23 does not "demand" one significant figure
`catalogues.md` §10: "With g = 10, C-12(a) and C-23(a)(b) demand one significant figure". The C-23 scheme (Cm p15) condones AWRT 1.2 in (a) and AWRT 5.6 in (b). Only C-12(a) (Cm p6) prints no such allowance. The record §9 states this correctly.
**Correction:** "C-12(a) requires 1 s.f. with no allowance; C-23(a)(b) state 1 s.f. but condone AWRT 1.2 and 5.6."

### D2. Constant angular acceleration left out of the "Not MD here" list
`roadmap.md` §6: "banked tracks, gravitation laws and orbits beyond v = rω, and variable angular acceleration". This implies constant angular acceleration is MD content. The spec (p22, MD1) says constant speed, and MD-S4, roadmap Stage 9, MD-F14 and T15 all call constant angular acceleration outside the named content.
**Correction:** "tangential or angular acceleration, constant or variable (L2-17(b) is the one entry that asks it)".

### D3. Elastic energy is not in the three current entries cited
`roadmap.md` §6: "Hooke's law (MC4) and elastic energy (MC6) appear in C-13, C-17, C-24, L1-17 and L2-13". C-13, C-17 and C-24 use Hooke's law only; no part or scheme line uses elastic energy (C pp7–8, 10, 13; Cm pp7–8, 11–12, 16).
**Correction:** "Hooke's law (MC4) appears in C-13, C-17, C-24, L1-17 and L2-13; elastic energy (MC6) only in [the legacy entries that use it]". The legacy auditor or a later tidy-up should fill that from L1-17 and L2-13, which I did not open for this.

### D4. A quotation that is not the report's wording
`roadmap.md` Stage 8: C-9(a), "the single dominant issue". Cm p21 prints "A single issue dominated attempts at this question." The quoted words are the record §8 frequency column's paraphrase.
**Correction:** drop the quotation marks or quote the printed sentence.

### D5. C-7 is filed under E4, not E1
`roadmap.md` Stage 5: "wrong component (E1 in many parts, for example C-3(b), C-7, L2-29(a)(i))". `catalogues.md` §9.1 E1 lists C#3–C#5 only; the C-7 error (C#13, T cos θ = mrω²) is in E4.
**Correction:** add C#13 to E1 (and remove it from E4), or remove C-7 from the roadmap example.

### D6. C-21 does not support the μ inequality it is cited for
`roadmap.md` Stage 3: "so μ ≥ g/(rω²) (C-21, L2-9)", and `catalogues.md` MD-F9 "Exam entries that use it: … C-21". C-21 (C p12, Cm p14) has no coefficient of friction: it uses friction = weight and N = mrω².
**Correction:** cite C-21 for "friction = mg, N = mrω²" only, and L2-9 for the μ inequality.

### D7. Two small omissions in the current record
- §2 lists current friction entries as C-5, C-15, C-21, C-25 and leaves out C-28(d) (C p16). The catalogues include it. **Correction:** add C-28(d), "qualitative".
- The C-13 report (Cm p22) opens by saying it was the first time elastic strings and circular motion had been tested in a single question. Neither the record nor MD-S2 has this. **Correction:** add it to the C-13 report cell and, optionally, to MD-S2.

## Checked and found correct

- Specification wording MD1–MD6 (spec p22) and AS MD1–MD3 (AS p18), including the next AS heading 3.4; the record's and catalogues' quotations match.
- MD4–MD6 as A level only; no current entry asks a completion condition, banked tracks or a gravitation law; C-24 is the only current two-string entry; no level or year is printed on the current pack.
- All 28 current entries: question data, part marks, scheme codes and AO numbers, accepted values, report notes and report percentages; Q, scheme and report-start pages; answers recomputed by script (including C-17 root, C-16 angle 72.5°, C-18 both constants, C-25 both friction values).
- Errors C#1–C#55 against reports pp20–24, and each appears once in catalogues §9.1.
- Printed defects: C-16 scheme total 6 against 9; C-18 7.84 against 7.68; C-27(b) "T = sin 30°"; C-28(b) "AO1.b"; C-9(a) double full stop; C-25 report "than".
- Counts: 28 / 62 / 148; the level-group table (15, 3, 5, 5); the current column of families F1–F11; all §7.2 shape sizes and mark sums (90 entries, 714 marks, given the records' legacy marks); F9–F11 36 entries, 343 marks, current 5 entries, 45 marks; the 17 modelling entries' current members.
- MD-F6, F7, F11, F12, F13 and MD-C1 to C4 rederived.

## Coverage

**Read as page images:** spec.pdf 1 of 1; AS.pdf 1 of 1; C.pdf 16 of 16; Cm.pdf 24 of 24 (p19 also zoomed). For scope checks only: L2.pdf pp13–14; O9.pdf p7 (printed 267); C4.pdf pp9–14, 23, 24, 26, 27.

**Text read:** `roadmap.md`, `catalogues.md`, `exam-record-current.md`, `coverage.md`, `guide.md` in full; `books-notes.md` and `cases.md` only by search for friction and level labels; the MC folder's catalogues and record only by search, for the MC4 wording and the seven current cross-references.

**Not checked:** legacy rows and legacy report statements; textbook rows and book statements other than those named above; the roadmap's "61 part rows in 47 entries" (needs the legacy record recounted); legacy column of the family table beyond its arithmetic; that AS Further includes Hooke's law (the supplied AS page shows only MC7, so this rests on the MC folder's reading); identity of the MC-record matches by page comparison. `correction-register.md`, `agent-audit/` and Git history were not opened.
