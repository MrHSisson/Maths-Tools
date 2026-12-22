# MA audit: exam side and specification (sonnet-exam)

Page references are PDF pages of the private sources. Every finding was checked against the page image (or recomputed, where stated).

## BLOCKERS (1)

**B1. roadmap.md §2 Stage 6: "With two unknown powers there are still three equations (WE 2.9(c), OB-4, C-19(b))."**
- Wrong as a rule, and wrong for one of its own examples. C-19(b) is v ∝ gᵃhᵇ, with no M. The scheme (Cm p10) prints two equations only: 1 = a + b and −1 = −2a.
- The same holds for the other exam entries with two unknown powers. C-9(b) has no M (Cm p5: 2α = 1, −2α + β = 0). In C-6(b) the M equation is 1 = 1 (Cm p4). Recomputed.
- WE 2.9(c) and OB-4 do involve M. I did not check their pages, but the algebra of their forms in cases.md gives three equations.
- Effect: a lesson, card or worked solution built from this would expect a third equation that does not exist in the exam cases.
- Suggested: "With two unknown powers there may be three equations (WE 2.9(c), OB-4) or only two, when M is absent or cancels (C-6(b), C-9(b), C-19(b))."

## DISCREPANCIES (21)

Most serious first.

1. **exam-record.md, L1-2, Report column.** It says "some gave MLT⁻² as the dimensions of the whole expression and lost the A mark (printed that way...)". The report (L1m p12, zoomed) prints **(5/2)MLT⁻²**. The 5/2 has been dropped, so the row says the correct answer lost the mark. catalogues E18 has it right. Suggested: "some gave (5/2)MLT⁻² and lost the A mark"; delete "printed that way".
2. **exam-record.md, C-10(a).** "B1 AO1.1b"; the scheme (Cm p5, zoomed) prints AO 1.2.
3. **catalogues §7.3, last paragraph.** C-16 is listed among the "show" parts. It is "Use dimensional analysis to find the dimensions of k" (C p6). It has an R1, but it is not a "show" part.
4. **catalogues §2, command words.** "determine" omits C-14(b) ("Determine the values of a, b and c", C p5). "express ... in terms of" (L1-8(b), L1 p3) is not listed.
5. **catalogues §5.2, shared contexts.** "Leaking tank (C-19, OB-6, H-3)" omits L1-4 (L1 p2: tank with a hole in the bottom). "Pendulum" omits C-18(b) (C p6). The trajectory context of C-7 (same kind of setting as H-6 and 2B-10) is not listed.
6. **catalogues §7.1 E14 (units used for dimensions).** The C-16 report (Cm p13) records no student using units; it only warns what such a student would score. The C-3, C-5, C-9 and C-10 reports (Cm pp12–13) do record unit use (rare) and are not listed.
7. **catalogues §7.1 and exam-record.md: report points missing.**
   - C-10 report: errors "in simplifying the indices"; C-10 is not in E8.
   - C-5 report: "minor algebraic errors".
   - L1-4 report: a few could not form the equation with the right indices.
   - L1-10(a) report: a few did not use MLT⁻² for force.
   - The report cells for L1-10(a) and L1-13 are blank although reports exist (L1m p13).
8. **catalogues E17.** "Dimensions of a quantity or of k omitted". The C-6 report says *incorrect* dimensions for a quantity, or *omitting* those of k.
9. **roadmap §4, "In order of how often the reports return to them".** The order is wrong. Group 3 (dimensionless language, E11–E13) covers C-2, C-5, C-9, C-18 (4 entries). Group 4 (units or notation, E14–E15) covers C-3, C-6, C-16, C-17, L1-1, L1-4 (6 entries on the catalogue's own lists). Swap them, or drop the ranking claim.
10. **roadmap §2 Stage 2.** "most often g, force, power and density" is unsupported. Power comes from one report (C-1) and density from one (C-3). Energy (C-16, "the most common error") is left out.
11. **roadmap §2 Stage 6: two marking generalisations.**
    - "Schemes reward a dimensional equation with most dimensions right, then three equations, then the values." A mark for three equations appears in only 7 of the 17 power-finding parts (C-13(b), C-14(b), C-18(b), L1-3, L1-5, L1-7(b), L1-9(b)). Others have two equations (C-9(b), L1-6, L1-8(b)) or no equations mark (C-2(b), C-3, C-6(b), C-10(b), C-17, C-19(b), L1-10(b)).
    - "saying so earns a mark" (P14) holds for C-19(a), L1-6 and L1-8(a). L1-5 and C-13(b) also have a zero power and give no such mark.
12. **Omitted method (roadmap Stage 5, catalogues, cases T5).** The C-9 and C-16 reports (Cm p13) both show finding [k] by setting [k] = MᵅLᵝTᵞ and solving for the powers. The folder only gives "make the constant the subject or solve for [constant]".
13. **Omitted general examiner advice (catalogues §7.3, roadmap §3).**
    - The C-7 report states generally that in dimensional analysis questions students "must use dimensions and not units". The folder ties it to C-7 alone.
    - The C-17 report warns that future questions may require dimensional notation; this is not recorded.
14. **Unlisted printed defects (catalogues §8.2, coverage.md).**
    - L1m p7, L1-8(b): the line prints T¹ = L^(a+c) × M⁰ × **T⁻²**; it should be T^(−2c) (zoomed at 250 dpi).
    - L1 p4, L1-13: the Sun's mass is printed **mₗ** (letter l, confirmed in the text layer) while the formula uses m₁.
    - Possible only: the L1-8 report formula (L1m p12) looks like 2π√(1/g) rather than √(l/g); it is a low-resolution bitmap.
    - Oddity: the C-9 report's part (b) paragraph blames errors on gt², which is not in part (b)'s formula (the folder repeats it faithfully).
15. **exam-record.md, Legacy locator line.** "p7 L1-7(b), 8(a); p8 L1-8(b), 9": L1-8(b) starts on L1m p7 and runs onto p8.
16. **exam-record.md, C-2(b) report cell.** "slips only in index manipulation": the report also mentions an occasional, rare misconception about the dimensions of the quantities.
17. **exam-record.md, C-13(b) report cell.** "g drops out (b = 0)" sits in the Report column, but C-13 has no report.
18. **exam-record.md, last bullet.** "with C-9 and C-10 written up in part": both reports cover both parts (Cm p13). Delete the phrase.
19. **cases.md T7, closing line.** "in the three sets (current, Legacy 1)": there are two.
20. **catalogues §9.** "The exam files are compilations without paper dates, apart from the two reprints marked 2008 and 2009." The dates are printed on the textbook reprints (C2 pp24–25), not in the exam files.
21. **exam-record.md, L1 mark labels.** L1-10(b)'s second mark is a follow-through (printed A1√) and is recorded as plain A1. The list of L1m labels omits A1√ and B2,1.

## Checked and found correct

- Specification: the MA1 and MA2 wording is identical on the AS and A-level pages, and neither mentions units.
- All 33 questions re-solved from the question pages; the answers in exam-record.md and in the C-/L1- rows of cases.md agree with mine.
- Marks, AO codes and unit instructions compared row by row; only the items above differ.
- Counts recomputed: 20 + 13 entries; 29 + 18 parts; 64 + 74 = 138 marks; 13 + 13 reports.
- catalogues §5: all 33 entries are in the right family. F1 4/4, F2 4/15, F3 8/30, F4 6/29, F5 8/47, F6 2/9, F7 1/4. (F6 note: C-9's two parts are independent of each other.)
- catalogues §5.1: 14 entries with three unknown powers and 3 with two; the zero-power and fractional-power lists are correct.
- catalogues §6 and the K totals in exam-record.md recount correctly.
- The §8.2 scheme rows (C-10(b), C-19(a), C-9(b), L1-11) are real.
- L1-5 and L1-6 match Cambridge MP13 (AQA 2009) and MP16 (AQA 2008). L1-6 differs only trivially ("a sea" for "the sea", no unit after g).

## Coverage

**Pages viewed as images (all):** spec.pdf p1; AS.pdf p1; C.pdf pp1–7; Cm.pdf pp1–14 (p1 is blank); L1.pdf pp1–4; L1m.pdf pp1–13 (p1 is blank). Zoomed crops of Cm p5 and L1m pp7 and 12. C2.pdf pp24–25, for the reprint claim only.

**Rows and sections checked:**
- exam-record.md: every row and the notes.
- cases.md: every C-n and L1-n entry in T1–T7, the T8 exam statement and the exam count.
- catalogues.md: §2 command words and exam letters; §3 where it cites Cm or L1m; §5, §6, §7.1, §7.3; the exam rows of §8.2; the specification line and §9's exam-file sentence.
- roadmap.md: every exam claim.
- coverage.md: the exam and specification lines only.

**Not checked:** textbook content (C2 apart from pp24–25, H9, O7), textbook rows and IDs, catalogues §1, §4, §7.2 and §8.1, correction-register.md, guide.md, other audit reports, and Git history.
