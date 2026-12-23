# MA audit: exam side and specification (opus-exam)

Audited: the snapshot of `roadmap.md`, `catalogues.md`, `cases.md`, `exam-record.md`. Every finding was checked on the page image or recomputed, as stated. Nothing in the folder was edited.

## BLOCKERS

None found.

All 33 question statements, all answers, the seven family memberships, every entry count and mark total, and the specification wording are right. The findings below are errors in single rows, or in the wording and frequency of the error lists.

## DISCREPANCIES

### Worth fixing first

1. **exam-record.md, L1-2, Report column: the report is misread, and the row says a correct answer lost a mark.**
   - Folder: "some gave MLT⁻² as the dimensions of the whole expression and lost the A mark (printed that way…)".
   - Source: L1m p12, zoomed to 250 dpi. "A small number of candidates gave **5/2** MLT⁻² as their simplified result … lost the accuracy mark". The 5/2 is a small image. MLT⁻² is the answer the scheme gives the A1 for (L1m p3).
   - The row contradicts catalogues E18, which has it right. Not a blocker, because E18 and roadmap Stage 4 use the correct version.
   - Correction: "a small number left a number in front, (5/2)MLT⁻², and lost the A mark". Delete the bracketed explanation.

2. **catalogues §7.3, "set question by question. It is not one rule", and roadmap §3, "varies from scheme to scheme": a printed general rule is left out.**
   - Cm p12 (C-7 report): "In questions about dimensional analysis students **must** use dimensions and not units, so only L, M and T … are acceptable. No marks can be scored if SI units are used". The C-7 row in §7.3 gives this as if it were about C-7 only.
   - Cm p13 (C-16 report) ties the requirement to the question asking for dimensional analysis. The C-17 report says units were accepted because the question did not, and that "future questions may make this requirement". The C-9 report says units "scored zero marks".
   - What does vary is the partial credit (C-5, C-6(b) and C-16 condone units for one mark).
   - Correction: state the general rule first, then the table as variation in partial credit. Add the C-9 report line.

3. **exam-record C-5 and catalogues E11: a condoned answer is missing.**
   - Cm p3, C-5 B1: "States or clearly uses [2π] = 1 or is dimensionless. **Condone no units.**"
   - The folder records "no units" only as an error (C-2(a), Cm p12). The record's closing findings name C-5 among the evidence that "no units" is not the same as "dimensionless".
   - Correction: add the condone to the C-5 row and to E11 ("lost the mark in C-2(a); condoned for 2π in C-5"). Drop C-5 as evidence about "no units"; its report is about "a constant".

4. **catalogues §8.2: a printed scheme defect is missing (L1m L1-8(b)).**
   - L1m p7, zoomed: the line reads T¹ = L^(a+c) × M⁰ × **T⁻²**. It must be T^(−2c). The next line, −2c = 1, is right. Recomputed.
   - Correction: add a row to §8.2 and a note in the L1-8(b) record row.

5. **roadmap §4, "In order of how often the reports return to them (J)": items 3 and 4 are the wrong way round on the folder's own lists.**
   - Distinct entries, counted from §7.1: E1–E7 = 12; E8–E10 = 9; E11–E13 = 4 (C-2, C-5, C-9, C-18); E14–E15 = 6 (C-3, C-6, C-16, C-17, L1-1, L1-4), or 5 without C-16 (see item 6).
   - Correction: swap 3 and 4, or drop the frequency claim.

6. **catalogues E14 (units used for M, L, T): C-16 is not a reported error, and the reported rarity is missing.**
   - The C-16 report only warns what would happen ("any student using standard units would at best score 1 mark", Cm p13). It does not say students did it.
   - The current reports call units rare: C-3 "very rare", C-5 "very few", C-6 "a very small number", C-9 "exceptionally rare", C-10 "very few cases". Only C-17 and L1-1 say "some".
   - Correction: mark C-16 as a warning, and add the rarity.

7. **roadmap Stage 2, "most often g, force, power and density (E1 to E5)": not supported for power and density.**
   - From the reports: g has 3 entries (L1-2, L1-4, L1-5). Force has 4 (L1-3, L1-7, L1-10, L1-12). Power has 1 (C-1, where "the vast majority" were right; the same for C-8). Density has 1 (C-3), no more than energy (C-16) or angular speed (C-18).
   - Correction: "g and force in several reports; power, impulse, density, energy and angular speed in one each".

### Error lists against the reports

8. **catalogues E8 (index laws) omits C-10.** The report says "errors in simplifying the indices or solving the resulting equations" (Cm p13). The C-10(b) record row omits this as well.

9. **catalogues E6 (or E4) omits L1-10(a).** "Only a few candidates did not use MLT⁻² as the dimension of force" (L1m p13).

10. **exam-record, two Report cells are blank although reports exist.** The file says all 13 L1 entries have reports.
    - L1-10(a): see item 9.
    - L1-13: "Most candidates knew that the dimension of a force was MLT⁻², and they were then usually successful" (L1m p13).
    - C-10(a) is also blank; the report says "many good responses … especially part (a)" (Cm p13).

11. **catalogues E17 misreads C-6.** The report says "using **incorrect** dimensions for one of the quantities … or omitting the dimensions of k" (Cm p12). Only k was omitted. Correction: E17 = "dimensions of k omitted"; add the wrong-quantity part of C-6 to E5.

12. **Smaller report points missing from §7.1.**
    - L1-4: a small number could not form the dimensional equation with the right indices (L1m p12).
    - C-5: minor algebraic errors (Cm p12).
    - L1-7 and L1-9: a small minority were unfamiliar with dimensional analysis itself (L1m p12, p13).

13. **exam-record quantifiers changed.** C-18(a): "Many did not know ½ is dimensionless"; the report says "a number of students" (Cm p14). L1-12: "Some … some"; the report says "a few … a few" (L1m p13).

### Marks, codes and locators

14. **exam-record C-10(a): AO code.** The row says B1 AO1.1b. Cm p5 prints AO **1.2**.

15. **exam-record L1-8(a), (b): letters differ from the scheme.**
    - The scheme column says "no M on the left so a = 0". L1m p7 prints T¹ = L^a × M^b × (LT⁻²)^c and "so **b** = 0", then a = ½, c = −½ (p8). `cases.md` T6 uses b = 0, so the two files disagree. The maths is right.
    - In (b) the first M1 is for the dimensional equation and the first m1 is for equating indices. The row gives M1 for equating indices.

16. **exam-record, scheme page list.** L1-8(b) starts on L1m p7 (its M1 and first m1 are there) and ends on p8. The list gives p8 only.

17. **exam-record C-16, scheme condition missing.** For the M1, "Their expression must contain M, L and T" (Cm p9).

18. **exam-record, last bullet: "with C-9 and C-10 written up in part".** The reports cover both parts of each (Cm p13). Delete the phrase.

### Lists and wording

19. **catalogues §2, command words.** "determine" omits C-14(b), "Determine the values of a, b and c" (C p5). "express" is missing: L1-8(b), "express T in terms of l, g and k" (L1 p3).

20. **catalogues §7.3, last paragraph.** C-16 is listed as a "show" part, but it says "find the dimensions of k" (C p6). It does carry an R1, as does C-6(b). C-12 is a "show" part with an R1. Correction: "R1 marks for a complete argument: C-6(b), C-9(a), C-12, C-14(a), C-15, C-16, C-18(a)".

21. **catalogues §3.1, volume rate of flow: marked "asked", so by the section's rule the dimensions are the author's own working.** L1m p8 prints the left side of L1-9(b) as L³ × T⁻¹. Correction: "printed L1m L1-9(b); not stated in the question".

22. **cases.md, line after T7: "the three sets (current, Legacy 1)".** There are two sets.

23. **catalogues §8.2, two optional additions.**
    - The C-10 report's example of a wrong equation has MT⁻² on the left, where v is LT⁻¹ (Cm p13, zoomed). The report comments only on the + signs, so this may be the student's error or a misprint. Do not reuse the line as an example with a single error.
    - The L1-10(a) scheme writes mM/r² where the question has m₁m₂/r² (L1m p9, L1 p4).

## What was checked and found right

- **Specification.** MA1 and MA2 are quoted exactly and are identical in both PDFs. Neither page mentions units or conversion under MA.
- **Answers.** All 47 parts were worked independently. The 17 power-finding parts, and David's model in C-19(a), were also solved with exact fractions in a script. All agree with the folder and the schemes.
- **Families (§5).** Every entry is in a family whose description fits it.
  - Entries: F1 4, F2 4, F3 8, F4 6, F5 8, F6 2, F7 1 = 33.
  - Marks: 4 + 15 + 30 + 29 + 47 + 9 + 4 = 138. The split by set (20 entries, 64 marks; 13 entries, 74 marks) is right.
  - Optional note: L1-8 opens with "show T does not depend on m", and L1-6 includes "show β = 0". The F4 row could say so, as the F3 row does for C-7.
- **§5.1 and §5.2.** 14 entries with three unknown powers and 3 with two, the zero-power list and the fractional-power list are right. L1-5 = MP-13 and L1-6 = MP-16 were confirmed on C2 pp24–25.
- **§6 and the K totals.** 9 (10), 4 (15), 15 (43), 17 (65), 2 (5) = 47 parts, 138 marks. Both per-paper splits are right.
- **§3 rows citing Cm or L1m.** Power, impulse, density, stiffness, G, moment of inertia, P6 and P14 are supported.
- **§8.2 exam-scheme rows.** All four are real: C-10(b), C-19(a) (zoomed), C-9(b), L1-11.
- **Roadmap exam claims.** The family table, "17 entries and 89 marks", "65 marks", 26 reports, no conversion and no numerical constant asked for are right. Items 2, 5 and 7 are the exceptions.

## Coverage

**Pages viewed in full as images (100 dpi):** spec.pdf 1/1, AS.pdf 1/1, C.pdf 7/7, Cm.pdf 14/14, L1.pdf 4/4, L1m.pdf 13/13. That is 40 of 40 (Cm p1 and L1m p1 are blank apart from the footer). Zoomed at 250 dpi: Cm p10 (C-19), Cm p13 (C-10), L1m p7 (L1-8), L1m p12 (L1-2, L1-8). Also viewed: C2 pp24–25, only for the two repeat claims.

**Rows checked:** every row of exam-record.md and its closing sections; every C-n and L1-n row in cases.md T1–T7, plus the exam statements under T7, T8 and Counts; catalogues §2 (command words, exam letters), §3 rows citing Cm, L1m or exam entries, §5, §6, §7.1, §7.3, the exam-scheme rows of §8.2; the specification paragraph; every exam claim in roadmap.md.

**Not checked:** textbook rows and claims (C2, H9, O7) apart from MP-13 and MP-16, including the textbook contexts named beside exam entries in §5.2; catalogues §1, §4 (textbook side), §7.2, §8.1; the textbook tables in coverage.md. The record's statement that each entry was solved before its scheme was opened cannot be verified. No other file in this directory was read.
