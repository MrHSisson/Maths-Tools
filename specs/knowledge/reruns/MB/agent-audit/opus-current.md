# MB audit: current papers and specification (mb-o-current)

Part: current. Audited against the page images of spec.pdf, AS.pdf, C.pdf and Cm.pdf, with every answer recomputed. The other audit reports and the correction register were not opened.

**Result: 0 blockers, 13 discrepancies.** Verdict for this part: accept, with the discrepancies logged.

"Record" below means exam-record-current.md. C p and Cm p are PDF pages.

## Blockers

None found. The nearest candidates were D1, D3 and D5. Each is graded as a discrepancy because the correct content is stated elsewhere in the folder (named in the item).

## Discrepancies

**D1. A reported frequency is reversed by the word quoted.**
- Location: catalogues §8, E5, `C-16(b)(i) ("unusually")`; the same label in the record §6, ER-11.
- Problem: read alone, "unusually" says the error was rare. The report says "Unusually, errors were **often** seen with Newton's Law of Restitution" (v − u = e, 4e and −6e all seen). It was common on this question, which was surprising.
- Source: Cm p33, report 16.
- Correction, both places: `C-16(b)(i) (errors "often seen", which the report calls unusual)`.

**D2. The commoner failure on C-16(c) is missing from the catalogue.**
- Location: catalogues §8, E7 and E14.
- Problem: E7 lists C-16(c) only for using e = 0, which the report gives to "a small number". The report says it was "more common" to find general comments that did not relate to the question. The record has this (row C-16(c), ER-22). The catalogue does not, and E14 (vague explanations) omits C-16(c).
- Source: Cm p33, report 16.
- Correction: add to E14 `C-16(c) (general comments not about the question; "more common" than using e = 0)`.

**D3. S6 reads as if every two-dimensional collision of two bodies is A-level only.**
- Location: catalogues §2, S6: "Oblique collision of two bodies using momentum only | A-level (needs resolving)".
- Problem: resolving is needed only when velocities are given as speeds and angles. AS MB1 includes velocities "given as one or two dimensional vectors". C-5 is an oblique collision of two separate discs using momentum only, with no resolving. S2 and roadmap Stage 5 have this right, so the scope is not lost, but S6 alone would mislead.
- Source: AS.pdf p1 (MB1); C p2 (C-5).
- Correction: `Oblique collision of two bodies using momentum only, velocities given as speeds and angles | A-level only (needs resolving); the same collision with velocities given as vectors is S2 (C-5)`.

**D4. Two examiner-reported errors are missing from both error tables.**
- C-11(a): the most common error was squaring −5 incorrectly (Cm p32, report 11). The record row has it. ER-26 and catalogues E16 do not. Add `C-11(a) (−5 squared incorrectly, the most common error)` to both.
- C-13(a): of those who found the correct velocity, "some got into difficulties finding the impulse"; many quoted the impulse formula correctly but "found it difficult to apply" (Cm p32, report 13). The record row says "impulse difficult". ER-5, ER-25 and catalogues E9 and E22 do not carry it. Add `C-13(a) (formula quoted, hard to apply with components)` to ER-5 and E9.

**D5. The surface-friction explanation is not in the roadmap or the formulas and marking tables.**
- Location: roadmap Stages 3 and 7; catalogues §4 and §9.
- Problem: the only friction guidance there concerns walls (C-9(b), C-26(b)). C-31(c) (2 marks) requires the opposite conclusion for a rough horizontal surface: friction does not change the speed just after impact, because the collision is instantaneous. C-34(b) then uses friction acting before impact as the refinement. Catalogues §6 has only the word "friction" beside these entries. The full contrast is in the record §7.
- Source: Cm p27 (C-31(c)), Cm p29 (C-34(b)).
- Correction: add to roadmap Stage 3, `Friction from the horizontal surface: no effect on the speeds just after an instantaneous collision (C-31(c)); it can change the speeds with which the bodies arrive (C-34(b))`.

**D6. S8 calls C-26(b) qualitative.**
- Location: catalogues §2, S8: "current papers ask the effect of roughness only qualitatively (C-9(b), C-26(b))".
- Problem: C-26(b) is a numerical test. The scheme says "Numerical values must be stated" (5.36 against 4.49), as catalogues M6 itself records. Only C-9(b) is qualitative.
- Source: Cm p24.
- Correction: `current papers ask the effect of roughness in words (C-9(b)) and test for it numerically (C-26(b)); none computes a rough-wall impulse`.

**D7. Four current parts are missing from the chain shapes or sit under the wrong one.**
- Location: catalogues §6, "Chain shapes inside the families".
- C-7(a) and C-16(a) open a restitution chain by asking for the total momentum before impact, which the scheme then uses in the next part ("using their expression from part (a)", "using their answer from (a)"). No shape has this lead-in. Add `F3: total momentum before impact first, then used in the momentum equation | C-7(a), C-16(a)`.
- C-26(a), finding a numerical e from two speeds and two angles, is in no shape. Only C-26(b) is listed. Add `F7: e from the speeds and angles before and after | C-26(a)`.
- C-24(c), finding the speed after the wall from a given k, is not covered by "bounds on a constant". Extend that shape to `variable force at an oblique wall: impulse, bounds on a constant, then the speed after`.
- Source: C pp3, 8, 13, 14; Cm pp6, 12, 21, 24.

**D8. Two F6 shapes describe current entries loosely.**
- Location: catalogues §6, F6 rows.
- "Invert for a time from a target speed" lists legacy parts only, but C-15(b) is this task: speed rises from 1 to 4 m s⁻¹, find T.
- "Find impulse by integration, then velocity, mass or time" includes C-2, where the impulse (168 N s) is given and the upper limit T is found.
- Source: C pp1, 7.
- Correction: add `C-15(b)` to the first row, and note on the second `(C-2: impulse given, unknown upper limit)`.

**D9. M5 gives "Fully justify" a meaning that fits one part only.**
- Location: catalogues §9, M5.
- Problem: M5 says "Fully justify" means rejecting the negative root and showing limits and dt, citing C-15(a)(b). C-15(a) is a "Show that" part without the phrase. The phrase is printed on C-15(b), C-18(d), C-23(b), C-24(a), C-24(b) and C-26(b), where the requirements differ: a complete comparison, a range with both ends, a linked integral, bounds explained from e, and stated component values.
- Source: C pp7, 9, 12, 13, 14, with the schemes on Cm pp11, 14, 18, 20, 24.
- Correction: `"Fully justify" (C-15(b), 18(d), 23(b), 24(a)(b), 26(b)): give the deciding step in full; in C-15(b) that is stating why the negative root is rejected`. Put the dt and limits point (C-15(a), C-2(a)(i)) in M3 or a row of its own.

**D10. The reason for a strict lower end 0 < e is not stated with the rule.**
- Location: roadmap Stage 4, first two bullets; catalogues M4.
- Problem: the roadmap says to combine a direction condition with 0 ≤ e ≤ 1. For C-3(b) and C-24(b) the lower end is strict because the body is said to rebound. M4 prints 0 < e ≤ 1/14 and Stage 4 says to keep a strict end strict, so the result is right, but the reason is only in the record.
- Source: Cm p4 (R1 for 0 < e ≤ 1/14); Cm p20 (E1 "uses 0 < e").
- Correction: add to Stage 4, `If the body is said to rebound, e = 0 is excluded (C-3(b), C-24(b)); if the bodies may move off together, e = 0 is included (C-20(b))`.

**D11. An unlisted printed defect in the C-24(a) scheme.**
- Location: record §8.
- Problem: the A1 line prints ∫₀^0.1 kt²(0.1 − t)² dt = 1/3 000 000. With k in the integrand the value is k/3 000 000. Checked on a 220 dpi crop and recomputed: 0.1⁵/30 = 1/3 000 000.
- Source: Cm p20.
- Correction: add a PD row, `Cm p 20, C-24(a) A1 | "= 1/3000000" with k in the integral | k/3000000 | None on the answer`.

**D12. "Zeros at both ends fix constants" is true of one listed entry.**
- Location: catalogues §7, "Force given as a formula on an interval".
- Problem: the row cites C-19, 24, 29, 32 (and legacy entries). Among the current ones, the zeros fix a constant only in C-32(a) (b = 0.02). In C-19(b), C-29(b)(i) and C-32(c), k is fixed by the momentum change. In C-24, k is bounded by the range of e.
- Source: C pp10, 12, 15, 17.
- Correction: `the interval gives the limits; the zeros fix b in C-32(a); k comes from the momentum change`.

**D13. Small wording and list gaps.**
- Roadmap Stage 1, Exams: C-11 is listed under "impulse from a change of velocity or a constant force". In C-11 the impulse is given and the speed after is found (C p5). Correction: `impulse and momentum change on one body is the whole question in C-11 (impulse given), C-33 and L2-24`.
- Catalogues M9 (follow-through) omits C-23(b)(c), C-24(c), C-25(c)(ii), C-32(c) and C-34(a), all printed with an F code (Cm pp18, 19, 21, 23, 28, 29). Add them or write "for example".
- Catalogues M3 (printed results) omits C-25(a)(i), C-28(a) and C-34(a), each with a final R1 for a rigorous argument (Cm pp22, 25, 29). Same fix.
- Catalogues M7: C-9(a)(iii) also requires a positive magnitude (Cm p8). Add it.

## Counts recomputed and found correct

- Record §4: 84 rows, 216 marks. Row marks sum to each entry's printed total, and the number of scheme codes equals the marks in every row (script).
- Record §3: every question, scheme and report locator. Clause tags: MB1 17, MB2 16, MB3 16, MB4 10. Resolving entries: 5, carrying 53 marks.
- Catalogues §6: family memberships cover all 111 entries once. Parts per family (55, 29, 81, 8, 5, 45, 31, 9, 2, 4 = 269) and marks (216 / 285 / 326 = 827) agree with the pack inventory. Legacy membership was checked for arithmetic only.
- "Features across families": 16 entries with restitution, 10 with a variable force, 5 with speed and angle, 7 multiple choice.
- Roadmap §4 table, and the Stage 2 (48 of 111; 7 of 34), Stage 3 (95 of 216), Stage 6 and Stage 7 counts.

## Specification and scope

The MB1 to MB4 wording at both levels, the version lines and the printed page numbers match the images. The statement that resolving is the only difference between AS and A level is supported. S7 (oblique restitution between two spheres treated as outside the specification) is a labelled judgement. No current entry contradicts it: C-13 and C-18, the only oblique two-body entries given by speed and angle, use momentum only.

## Coverage

- Pages viewed as full images at 95 dpi: spec.pdf 1 of 1, AS.pdf 2 of 2, C.pdf 18 of 18, Cm.pdf 36 of 36. One higher-resolution crop was taken (Cm p20). No other symbol was in doubt at 95 dpi.
- Record rows checked against question, scheme and report: all 84 parts of C-1 to C-34, all 34 locator rows, ER-1 to ER-26, the §7 notes and PD-1 to PD-16. Every numerical and algebraic answer was recomputed by hand or script. All 84 agree with the scheme, and no wrong answer was found in the record.
- Roadmap and catalogues: every statement about scope, the specification, AS against A level and the current pack was checked.
- Not checked: legacy rows and legacy report claims, textbook rows and citations, cases.md, books-notes.md, and coverage.md beyond its current-pack figures. One reading order limit: the folder's record was read before the question pages, so the recomputation was not blind.
