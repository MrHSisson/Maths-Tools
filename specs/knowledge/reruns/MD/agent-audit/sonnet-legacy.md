# MD audit, part: legacy (auditor md-s-legacy, sonnet round)

Scope: the legacy exam record row by row, its report notes, and the statements in roadmap.md and catalogues.md about legacy papers.

**Result: 0 BLOCKERS, 14 DISCREPANCIES.** The legacy record rows (given/asked data, answers, scheme codes, report notes) agreed with the source pages. The findings are mainly in the citation lists built on top of the rows.

## BLOCKERS

None.

## DISCREPANCIES

### D1. Page locators (exam-record-legacy.md, the "q / s / r" locators)
Checked by script against the page text, after viewing the pages.
- Scheme ("s") locators give only the first page for many entries whose scheme runs on. Correct ranges:
  - L1m: L1-2 3–4; L1-6 6–7; L1-11 12–13; L1-12 13–14; L1-13 15–17; L1-18 21–22; L1-19 22–23; L1-20 23–24; L1-25 28–30; L1-26 30–31; L1-28 31–32; L1-29 33–34; L1-30 34–35.
  - L2m: L2-3 4–5; L2-4 5–6; L2-5 6–7; L2-6 7–8; L2-7 9–10; L2-8 10–12; L2-9 12–13; L2-10 13–15; L2-11 15–16; L2-12 16–18; L2-13 19–20; L2-14 21–22; L2-15 23–24; L2-16 24–27; L2-19 28–29; L2-21 31–33; L2-22 33–34; L2-23 34–35; L2-24 35–36; L2-25 36–37; L2-26 37–38; L2-27 38–39; L2-28 39–41; L2-29 41–42; L2-30 43–44.
- L1-4 question locator "p2" should be "p2–3" (L1 p3 holds part (b)).
- L2-16 report locator "p47" should be "p47–48" (part (c) comment is on L2m p48).

### D2. catalogues §10, "Conflict" row for L2-14(a)
It says the scheme accepts v² = u² + 2as "for a released ball directly below its start (a curved path)". C is not below the start. The ball is released from the horizontal, level with the centre O, and C is 5a below **O** (L2 question figure; L2m p21). roadmap §2 Stage 6 words it correctly.
Correction: "for a ball released level with the pivot, speed found directly below the pivot (a curved path)".

### D3. catalogues §10, "Force diagrams" row
"An arrow 'F towards centre' as an extra force scores nothing: L2-9(a), L1-28(c)(i)".
- L2m p12: in the L2-9(a) diagram F is the **friction** arrow (upwards). "F towards centre scores B0" means friction drawn towards the centre scores nothing, not an added "F towards centre" force. Report 9 names both errors: friction towards the centre, and an extra force opposite the normal reaction.
- The L1-28(c)(i) scheme prints only B1 with a diagram of T and mg. It has no statement about extra forces.
Correction: "Force diagrams: only real forces, correctly directed. L2-9(a): friction drawn towards the centre scores B0 (the report also names an added force)". Drop L1-28(c)(i) or cite it only as "T and mg only".

### D4. catalogues §9.1 E7 cites rows that do not show the error
E7 is "forces not considered at the slack or contact point; speed taken as zero; tension or reaction not set to zero; ...".
- L1-13(b)(ii): report says virtually all **did** set R = 0 but rarely solved the equation.
- L1-15(b): report says candidates knew the reaction is zero; the fault was resolving.
- L1-32(b): report says most knew R = 0; the fault was resolving the weight.
- L2-7(c): report says many knew N = 0; wrong (b) answers caused the trouble.
- L1-26(b): the fault was not finding v at C.
- L2-5(b): linking the energy and motion equations. L2-24(b): no force diagram. L2-16(c): no critical-condition error named.
Correction: keep L1-16(b), L1-26(a), L2-19(a) for the legacy part (plus C#18). Move L1-13(b)(ii) to "stopped early" (E4), L1-15(b) and L1-32(b) to E1. The record's own summary row "Taut or contact condition ignored or set up wrongly" (L1-15(b), L1-32(b)) has the same problem.

### D5. catalogues §9.1 E5 (energy) omits rows whose reports name an energy error
Missing: L1-13(b)(i) (height in the energy equation often wrong), L1-26(a) (kinetic energy taken as zero at the top, the very wording of E5), L2-10(b)(i) (energy terms double-counted; listed only under E6), L2-19(c) (report "As (b)": energy terms from different points mixed). Add all four.

### D6. catalogues §9.1 E2 (forces wrong or left out) omits
L2-1(b) and L2-3(b) (tension assumed to be mass × acceleration, so the weight is left out) and L1-19(b) (R = mv²/r, omitting mg cos 60°). All three are listed only under E1.

### D7. catalogues §9.1 E1 (resolving) omits
L1-15(b) (relatively few resolved in the correct direction), L1-32(b) (weight not resolved or resolved wrongly), L1-21(a) (resolved radially as R = mv²/a − mg, then altered). Add.

### D8. catalogues §9.1 E11 (accuracy and argument)
- Omits L1-21(a) (terms changed to match the printed result), L1-26(a) (dubious methods to add the missing ag), L1-29(a) ("arrived" at the printed result), L1-32(a) (working very dubious). The record's own summary row "Printed answer forced, faked or insufficiently justified" lists all four.
- L2-30(b) is "a few arithmetic errors" (report): this belongs in E13, not E11.
- L1-31(b): the report says some used the printed answer from (a). That is not an accuracy or argument fault in (b). The record summary lists L1-31(a) only.

### D9. catalogues §9.1 E14 (wrong value substituted)
- L1-5 does not belong. Report 5 names worry that the mass is missing, extra mg cos θ terms and failure to find R, not a wrongly substituted value. The same section already lists L1-5 under "Difficulties that are not one of these kinds".
- L1-26(b) is missing (v at C often not found; the record summary groups it with this kind).

### D10. catalogues §9.1 E8, L2-6(c) and "wrong direction of a radius change"
Report 6(c) (L2m, report on question 6) says there was a tendency to assume friction could be changed by changing the radius. It names no wrong direction of change and no inequality fault. No numbered current error in record §8 names a radius direction either (C#54 is the friction-range value, C#19 a reversed inequality).
Correction: delete "wrong direction of a radius change" and L2-6(c) from E8; record L2-6(c) as "friction thought to change with the radius" (E2 or E12).

### D11. roadmap §2 Stage 5 reports line
"only one string's component used (L1-12(a), L1-20(a))". For L1-20 the report's "component of only one string" is about resolving horizontally, which is part (b); (a)'s comment is that the vertical equation was not always right.
Correction: "(L1-12(a), L1-20(b))".

### D12. exam-record-legacy.md, "Repeats and near-repeats" paragraph
- "Looping inside a vertical track with reaction as a function of angle (L1-21, L2-26, L2-19)": L2-19 gives no reaction as a function of angle. It uses zero contact at the top C and speeds at B and C (L2 question; L2m p28–29). Remove L2-19 or reword to "looping inside a vertical track".
- The conical pendulum list (L1-1, L1-14, L1-18, L1-28, L1-31, L2-15, L2-29) omits L2-4 and L2-8, which catalogues §8 includes.

### D13. catalogues §8 figure table omits L1-9
L1 p6 shows a figure for L1-9 (swing: rope 2.4 m, 18° marked, dashed arc). It is in no row of the table. Add it to "Vertical circle with dashed path, marked angle or speed".

### D14. catalogues MD-S7 omits L2-14
"Legacy entries do: L1-13(a), L1-26(a), L2-19, L2-26(b); L2-5(a)". L2-14(b)(iii) also asks a condition to complete a circle: the string wraps on a peg and T > 0 at the top of the small circle gives d < 2a (scheme: "For complete vertical circle T > 0 at Q", L2m). §7.2 already puts L2-14 in F10. Add "L2-14(b)(iii)".

## Checked and found correct (no finding)
- Legacy counts: L1 32 entries, 80 part rows, 268 marks; L2 30 entries, 101 rows, 298 marks (script). Each entry's row marks match its printed total.
- catalogues §7: all 90 entries appear exactly once; legacy marks per entry, per-family legacy entry/row/mark columns and the family totals (F1–F4 26/130, F5–F11 64/584, F9–F11 36/343) match (script).
- "61 part rows in 47 entries ask to show or prove": 50 legacy rows in 38 entries plus 11 current in 9 (script, by wording).
- catalogues §6.1: the twelve Legacy 1 reprints, their Cambridge question numbers, AQA year tags and the g = 9.81 change (C4 pp26–28, C7 pp26–29 viewed).
- MD-S1 numerical-μ list, MD-S2, MD-S5, MD-S8 legacy entries, MD-C4 formula, the L2-28(b)(i) printed-answer defect (11mg/15 upward), L2-16, L2-27(b) and the code-count defects, and the report absences (L2-4, L2-23(d)).

## Coverage
- **Viewed as full-page images (about 90 dpi), every page:** L1.pdf pp1–21, L1m.pdf pp1–43, L2.pdf pp1–22, L2m.pdf pp1–49 (135 pages; L1m p1 and L2m p1 are blank). L1m p34 was also viewed enlarged. Page text was extracted only to search wording and check locators.
- **Also viewed, for §6.1 only:** Cambridge C4 pp26–28 and C7 pp25–29.
- **Read and checked:** exam-record-legacy.md, all rows L1-1 to L1-32 and L2-1 to L2-30, its counts, repeats paragraph, error summary and printed-defect table; roadmap.md and catalogues.md, for statements touching legacy papers. Main numerical answers were recomputed by script or by hand.
- **Not checked:** current-pack entries and current report numbering (used only for counts, show/prove rows and the E8 lookup); textbook claims and cases-based counts; cases.md, books-notes.md and coverage.md (not opened); AQA specification wording.
- Not opened: correction-register.md, anything else under agent-audit/, Git history. Nothing in the folder was edited apart from creating this report; nothing was committed.
