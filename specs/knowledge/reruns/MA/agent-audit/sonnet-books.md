# MA audit: textbooks (sonnet-books)

Scope: C2.pdf, H9.pdf, O7.pdf (every page) and spec.pdf, checked against cases.md textbook rows, catalogues.md §1, §2, §3, §4, §7.2, §8, §9, roadmap.md textbook claims and the coverage.md exercise map. Nothing in the folder was edited.

## BLOCKERS

None found.

## DISCREPANCIES

1. **catalogues §3.2, P13, "Condition or limit".** "radians and hertz both sit on T⁻¹" is wrong. Radians are dimensionless, as P2 and §3.1 of the same file say. C2 p14 compares radians **per second** (angular velocity) with hertz. roadmap Stage 8 words it correctly. Source page viewed. Correction: "radians per second and hertz both sit on T⁻¹".

2. **catalogues §8.1 X1, roadmap §5, cases T7 row WE 2.10(b).** The Cambridge claim is quoted without its condition. C2 p18 prints "for displacements through a **small** angle θ the periodic time is independent of θ and is also independent of m". The small-angle statement agrees with H p208 (k is about 2π for small θ and varies for larger swings). Only the attribution of it to dimensional analysis is unsupported. roadmap §5 ("should not be repeated") reads as if the statement itself were false. Source pages viewed. Correction: add "for small angles" to X1, roadmap §5 and the T7 row, and say that the fault is deducing it from dimensions.

3. **catalogues §8.2 and coverage "Source defects": a printed defect is missing.** L1m p8, L1-8(b), prints "T¹ = L^(a+c) × M⁰ × T⁻²". It should be T^(−2c). The next line, −2c = 1, is right. I extracted and enlarged the embedded equation image (L1m PDF page 7) to confirm it.

4. **cases T4 row OB-2 and catalogues §8: a further problem in a printed formula.** O p226 OB-2 prints R = π[(m+M)g + M²**y**g/((m+M)**x**)], with M accelerating over x and stopped over y. By mechanics (vertical fall, as g implies, the same model as L1-2 on L1 p1) the term is M²**x**g/((m+M)**y**). So x and y are swapped, as well as the extra π. The formula is still dimensionally consistent, so the set answer is unaffected. The row mentions only π. Recomputed. Correction: note the swap (J), so the formula is not reused as a true one.

5. **catalogues §3.1: quantities that are asked or used have no row.**
   - Mass per unit length (ML⁻¹) is the most useful omission: C2 p24 MP-12, exam L1-3, and error E5 names it.
   - Also absent: angular momentum ML²T⁻¹ (2B-7), Planck constant ML²T⁻¹ (2A-11), yank MLT⁻³ (2C-4), sievert L²T⁻² (2C-2).
   - cases.md has all of the exercise items. Source pages viewed.

6. **coverage.md exercise-to-K map: several tags are wrong or disagree with cases.md and the key printed above the map.** Checked against the question pages.
   - Activity 9.1 (H p205–206) is tagged K6 (convert units). It is a table of dimensions and units (K1; cases T1). Only Example 9.2 is K6.
   - 2C 10 is tagged K3 only, but (a) asks for the dimensions of acceleration (K1).
   - 2C 11 and 2C 12 are tagged K4 only, but each (a) asks for the dimensions of a force (K1).
   - Mixed 14 carries K3, but (a) and (b) are dimensions from a definition and a unit (K1; cases T1).
   - H Q11 carries K6, but no unit is converted.
   - 2B 9 is tagged K3, but cases has it in T1.
   - 2B 1 is tagged K2, but it only states the dimensions of expressions (cases T3).
   - 7.3B Q1 is tagged K2, K5, but it finds dimensions and tests no consistency (cases T5, so K3).
   - Smaller: Mixed 16 and 7.3B Q9 carry K5, but neither asks for any interpretation or use.

7. **coverage.md, heading above the Cambridge map.** It mentions "own solutions in the review column", but the table has no review column. Correction: delete the parenthesis.

8. **cases.md "every example, exercise question and exam part": two Hodder discussion tasks have no row.** H p201 asks the student to make up a similarly ridiculous mixed-units statement. H p203 asks for volume formulae and to show that each gives L³ (a T1 task). No other missing worked example, activity, exercise question or part was found. Source pages viewed.

9. **catalogues §7.2 (printed warnings): two are not listed here.** O p224 says "Dimensions are not the same as units". H p207 says a consistent formula is not necessarily right. The second is carried by P6 and the first by roadmap Stage 1, so only this list is incomplete.

10. **Minor wording.**
    - catalogues §1: the Cambridge "Before you start" list (indices, rearranging, simultaneous equations, proportion, radians, units) leaves out the area and volume question and the energy question (C2 p1–2, Q5 and Q11).
    - catalogues §8.2: optional extra defect. C2 p6 2A-11 calls λ = h/(mv) an "energy–frequency relationship", but it relates wavelength to momentum.

## Checked and found correct

- **cases.md textbook rows (T1–T8).** Every answer was recomputed and matches, including all parts of 2A, 2B, 2C, Mixed 2, WIO 2.1, the H examples and Exercise 9.1, and the O examples, 7.3A and 7.3B. The numerical values also match: k = 150, 36.7 s, 7.70, 6.72×10⁶, 0.2126 m³ s⁻¹, 0.113 cm, 1.54×10⁹, 2.98×10⁻¹⁹, A = 1.98, 98 mm, 52 J, 211 J, 0.3 N, 0.45 N, OB-10 k = 0.4. The page locators are right.
- **Counts.** 53 + 11 + 23 = 87 numbered questions. 2D has 24 quantities and Activity 9.1 has 20.
- **catalogues §1.** Sequences and page ranges are right.
- **catalogues §2, §3.** Definitions, locators, P1–P12 and P14 are supported. P14 was checked at C-19(a), L1-6 and L1-8(a). The dimensions attributed to Cm C-1, C-3, C-4, C-13, C-14 and C-18 are printed there.
- **catalogues §8.2.** Every listed defect is real: 2B-5 dots, WE 2.10(c), 2C-11(b), H-8(iv), H Ex 9.5(ii), OA-9, OA-12, OB-9, Cm C-9(b), C-10(b), C-19(a), L1m L1-11.
- **catalogues §8.1 X2–X5, §4, §9.** Supported. No textbook page prints exercise answers.
- **Specification.** The A-level and AS wording of MA1 and MA2 is identical and matches.
- **roadmap.md textbook claims.** Supported apart from item 2.

## Coverage

**Viewed as page images:**
- C2 PDF pages 1–25, with zooms of p12 (2B-5), p18 (WE 2.10c) and p19 (2C-11).
- H9 PDF pages 1–13 (printed 201–213), with a zoom of the density units on p212.
- O7 PDF pages 1–4 (printed 224–227).
- spec.pdf and AS.pdf.
- For the scheme claims in §3 and §8 only: Cm pp2–11; L1m pp2–12; L1 pp1–2.

**Rows checked:** all textbook rows of cases.md T1–T8, and the whole textbook part of the coverage.md exercise map.

**Not read or not checked:**
- C.pdf, L1 pp3–4, Cm p1 and pp12–14, L1m p1 and p13.
- exam-record.md (searched for L1-8 and defect notes only).
- Exam rows of cases.md, catalogues §5–§7.1 and §7.3, and exam counts, which are outside this part.
- correction-register.md, guide.md, other audit reports and Git history (not opened, as instructed).
