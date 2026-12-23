# MA audit: textbooks (opus-books)

Fresh-context audit of the snapshot folder against C2.pdf, H9.pdf, O7.pdf and spec.pdf. Judged from page images; every textbook answer recomputed.

**Result: 0 blockers, 14 discrepancies.** No textbook answer in cases.md is wrong, and no worked example, activity, exercise question or part is missing from it.

## BLOCKERS

None found.

## DISCREPANCIES

The first four are the ones worth fixing first, because a definition, an illustration or an example is wrong rather than incomplete.

1. **catalogues.md §3.2, P13 (condition column).** Says "radians and hertz both sit on T⁻¹". Radians are dimensionless. The page says angular velocity has dimension T⁻¹ with units *radians per second*, and frequency T⁻¹ with units hertz (C2 p14; also KP 2.4 p10). It contradicts P2 and the last row of §3.1; the roadmap (Stage 8) has it right. Not a blocker: the rule itself is right and two other places carry the correct wording. Correction: "radians per second and hertz both sit on T⁻¹".

2. **catalogues.md §2, "dimensional equation".** Defined as "the equation of powers" (O p226). On O p226 the dimensional equation is the line of dimensions, [Time, t] = MˣLʸ(L/T²)ᶻ; the equations in the powers (x = 0, y + z = 0, −2z = 1) come after it. C2 p17 uses the term the same way ("Write the dimensional equation": [P] = [R]^α[S]^β). Correction: "the formula rewritten with each quantity replaced by its dimensions", and add C2 p17.

3. **roadmap.md Stage 6, "With two unknown powers there are still three equations (WE 2.9(c), OB-4, C-19(b))".** True for WE 2.9(c) and OB-4 (recomputed: M, L and T all give an equation). False for C-19(b): v ∝ gᵃhᵇ has no mass, and the scheme writes two equations, 1 = a + b and −1 = −2a (Cm p10). H-3, MP-10(c), the second model in OB-6 and C-9(b) also give only two. Correction: drop C-19(b), and say there are three equations when M, L and T all appear and two when none of the quantities involves mass.

4. **catalogues.md §8.1 X1 and roadmap.md §5; also cases.md T7, WE 2.10(b).** They report Cambridge as saying T is independent of θ, without the printed qualifier. C2 p18 says it "for displacements through a small angle θ" and "for small angle displacements". H p208 agrees that k is approximately constant for small θ. The (J) point stands: this does not follow from dimensional analysis. Correction: quote the small-angle condition, so the entry reads "true for small angles, but not shown by this method".

5. **catalogues.md §8.1: a conflict between the books is not listed.** H says units come directly from dimensions: "derived directly from its dimensions" (p202), key point 3 and the learning outcome "use the dimensions of a quantity to determine its units" (p213). C2 KP 2.5 (p14) says it is not always possible to predict units from dimensions, and its checklist (p22) says flatly "You cannot predict units from dimensions". P13 and roadmap Stage 8 blend these without showing the disagreement. Correction: add a row.

6. **catalogues.md §3.2 P11 and roadmap.md Stage 7: a printed condition is missing.** H p208 says the units "look after themselves providing you are consistent with their use" when a constant is found from data and reused; Example 9.5 gives k/η = 0.025 "in cgs units" (p209). The questions rely on this: H-3 mixes 0.4 m and 60 cm; MP-11(c) and MP-17(d) use mm. Correction: add "use one consistent set of units throughout" with H p208.

7. **catalogues.md §2 and P2: Cambridge's numerical / physical constant distinction is missing.** C2 p14 calls λ, surface tension and G "physical constants", which have dimensions, against the "numerical constants" of KP 2.2 (p5). KP 2.4 (p10), "An angle has units but is dimensionless", and the matching checklist line (p22) are also not recorded, though they explain why "no units" is not the same as "dimensionless" (E11). Correction: add both.

8. **catalogues.md §3.1: quantities the sources use are missing from the table.** Mass per unit length ML⁻¹ (MP-12, L1-3; error E5 is about it), angular momentum ML²T⁻¹ (2B-7) and Planck's constant ML²T⁻¹ (2A-11). Dimensions recomputed. Mass per unit length matters most, since it is examined. Also, G's dimensions are cited only to Cm C-14, but C2 p24 (MP-9(c)) prints M⁻¹L³T⁻² as given.

9. **cases.md T1, rows 2D and Activity 9.1.** Both answers read "as catalogues §2". §2 is vocabulary; the dimensions table is §3.1. Correct both pointers.

10. **cases.md T1, row 2A-1.** "a, g: LT⁻²" reads as parts a and g, but part g is volume and acceleration due to gravity is part b (C2 p6). The values are right. Correction: "a, b: LT⁻²; c, d: MLT⁻²; …".

11. **catalogues.md §4, "the form is not written for the student", and cases.md T6.** The list leaves out O Ex 2 (stem: "Find a formula for t in terms of m, l and g"; the solution supplies the form, p226) and H Ex 9.5(i) ("Write down a formula for V as the product of unknown powers", p208). Add both, and note it in their T6 rows.

12. **cases.md: teaching tasks with no row.**
    - H p203 discussion point: find volume formulae and show each multiplies three lengths, so [Volume] = L³.
    - H p202 note: ∫y dx has dimensions L². The T3 exposition line cites only C2 p8 for integrals.
    - C2 p1–2 "Before you start" questions 1–11 are prerequisite checks. catalogues §1 mentions them, but the cases.md title says "every … exercise question" and its count of 87 does not say they are excluded.

13. **catalogues.md §8.2: further printed defects and ambiguities.**
    - C2 p18, WE 2.10(a) side note: "state a formula for A"; the formula stated is for T.
    - C2 p6, 2A-11: λ = h/(mv) is introduced as "the energy–frequency relationship"; it relates wavelength and momentum. The answer [h] = ML²T⁻¹ is unaffected.
    - C2 p19, 2C-13: h is called "a relative depth", which could be read as a ratio. The question only works if h is a length (recomputed: β = γ = −α/2 needs [h] = L). Put this under "Ambiguous".
    - O p226, OB-2: the case row says consistency cannot test the factor π. If the mass falls under gravity (J), energy and momentum give R = (m+M)g + M²gx/((m+M)y), so the printed y/x is also upside down, and consistency cannot see that either. Compare h/s in L1-2.
    - Trivial: C2 p14 prints the poiseuille symbol as "PI" (it is Pl); C2 p12 2B-7(c) "sometimes call"; C2 p25 MP-14(c) "though a medium".

14. **Locators and labels.**
    - cases.md T5, MP-7(a, b): part b is on C2 p24, so p23–24.
    - coverage.md source table: 2D is on p21 only; p22 is the rest of the checklist.
    - coverage.md, Cambridge heading: refers to a "review column" that the table does not have.
    - coverage.md, Mixed 15: "F = kρvᵝ…" has lost the power on ρ and the A^γ; it is F = kρ^αv^βA^γ (C2 p25).
    - coverage.md exercise map: Hodder and Oxford examples have rows; Cambridge WE 2.1–2.10 do not.

## Coverage

**Pages viewed as full-page images, all of them:** C2 pp1–25 (p7 is blank), H9 PDF pp1–13 (printed 201–213), O7 PDF pp1–4 (printed 224–227), spec.pdf p1. Zoomed: C2 p12 (2B-5, Work It Out), p14 (WE 2.6), p18 (WE 2.10(c)), p19 (whole page); H p211 (H-6), p212 (H-8(iv)); O p226 (OB-2).

**cases.md:** every textbook row in T1–T8 compared with its page and recomputed. That is all 87 numbered questions with their parts, WE 2.1–2.10, 2D, Work It Out 2.1, H Ex 9.1–9.5, Activity 9.1, the Hodder pendulum and O Ex 1–2. The power questions were solved as linear systems by script or by hand; the numerical answers (T7, T8) were recomputed and all agree. Counts 53 + 11 + 23 = 87 agree, as do 24 quantities in 2D and 20 in Activity 9.1.

**catalogues.md:** §1, §2 (textbook terms), §3.1, §3.2 P1–P14, §4, §7.2, §8.1, the textbook rows of §8.2 and §9 all checked. Every textbook defect already listed in §8.2 is real.

**roadmap.md:** every textbook claim checked. **coverage.md:** exercise map, textbook page table, textbook counts and textbook defect notes checked.

**Spec:** MA1 and MA2 wording matches spec.pdf, and its MA section does not mention units or conversion.

**Limits.** For the §3 claims that cite schemes or reports (Cm C-1, C-3, C-4, C-13, C-14, C-18, C-19; L1m L1-1, L1-6, L1-8), I read the PDF text layer, not images; they agree. Not checked: AS.pdf, exam rows of cases.md, exam-record.md, catalogues §5, §6, §7.1, §7.3, the exam rows of §8.2, and the exam claims in roadmap.md and coverage.md.
