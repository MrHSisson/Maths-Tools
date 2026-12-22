# MC exam record: second-round audit (Opus)

Scope: `exam-record.md`, all 138 entries (C-1 to C-54, L1-1 to L1-44, L2-1 to L2-40).
Page numbers are PDF pages: C, L1, L2 = question packs; Cm, L1m, L2m = scheme and report packs.

**Result: 0 blockers, 15 discrepancies.** Every worked answer in the record agrees with my own solution. No row has a wrong method, part mark or total.

## BLOCKERS

None found.

## DISCREPANCIES

### Credit codes that differ from the scheme (not order)

1. **L1-11(b)(i), Codes.** The record says "M1A1 per tension, B1 for the ratio, then m1 A1". The scheme (L1m pp14–15, image) prints M1 A1 for the tension at A, A1 for the tension at B, B1 for the ratio, A1 for the combined equation, then m1 A1. There is one M1 for the tensions, not two.
   Correction: "M1A1 A1 B1 A1 m1 A1 (7)".
2. **C-30, Codes.** The record says M1 M1 M1 R1. The scheme (Cm p20, image) prints B1 M1 M1 R1; the first mark, for the impact speed, is B1.
   Correction: "B1 M1 M1 R1".
3. **C-17(c), Codes.** The record says M1 M1 B1 M1 B1 R1. The scheme (Cm p12, image) prints M1 M1 A1 M1 B1 R1.
   Correction: change the third code to A1.

### Incomplete answer or accepted response

4. **C-17(a), C-44(a) and C-44(b), final accuracy.** The record gives 2.31, 1.20 and 5.60 only. These questions use g = 10, and the schemes give the final answer to 1 sf: 2 m/s (Cm p11, "giving their answer to 1 sf"), and 1 m/s and 6 N (Cm p29, which condones AWRT 1.2 and 5.6). C-51 already records this point.
   Correction: add the 1 sf answers to both rows.
5. **C-46(b), accepted conclusion.** The record gives only "moving up". The E1 (Cm p32, image) also accepts the inference that, because of air resistance, the ropes are unlikely to become taut until she is moving down. The report (Cm p47) makes the same point.
   Correction: add the alternative. Also note a scheme slip: the typical solution (Cm p31) says the ropes become taut at 72.6 m. Recomputed, that is the free-flight maximum; they become taut at 72.4 m, as the record says.
6. **L2-15(a)(ii), graph.** The record says "increasing, labels 1, 7.07, T". The scheme graph (L2m p18, image) starts at 1, rises steeply, is nearly level in the middle, rises steeply again and ends at 7.07 at T. "Correct shape" is a separate B1; a sloping straight line earns only the "increasing" mark.
   Correction: add the shape and that condition.

### Printed defects the record and catalogues section 8.2 do not list

The record's answer is right in every case. The risk is only that someone copies the printed line.

7. **L2-28(b)(i), question.** L2 p15 (image, 200 dpi) prints the acceleration as 4gx/l with no minus sign. As printed it is not SHM. The scheme (L2m p42) and the record have −4gx/l, so the record corrects it silently.
   Correction: note the misprint in the row and in 8.2.
8. **L2-12(b)(i), scheme.** L2m p14 prints v = √50.7 = 7.12. Its own line 50.7 = v² + 19.2 gives √31.5 = 5.61, the printed answer. "½ × 2v" also lacks its square.
   Correction: note it.
9. **L2-18(c), scheme alternative.** L2m p23 prints h = 0.849… and "0.849… + 3 = 0.11 m". Recomputed: 0.0849 + 0.03 = 0.115 m, given as 0.11.
   Correction: note the unit slip.
10. **L2-4(c)(ii), scheme.** L2m p4 (image) prints x = (0.16 ± √(0.16² + 4 × 0.008))/2. For x² + 0.16x − 0.008 = 0 the first term must be −0.16. As printed the roots are 0.2 and −0.04; the correct positive root is 0.04.
    Correction: note the sign.
11. **L2-9(b)(ii), scheme.** L2m p11 (image) prints V = (392 sin5° ± √…)/2. The first term must be −392 sin5°. As printed the positive root is 62.4, not 28.3.
    Correction: note the sign.
12. **L1-24(c), scheme alternative.** L1m p36 (image) prints (−20 ± √…)/6 for 3d² − 20d − 20 = 0. It must be +20 to give the printed 7.55; as printed the positive root is 0.88. L1m p35 also prints "+ 800" where the work term 800d is needed.
    Correction: note both.
13. **L2-37(c), scheme.** L2m p54 (image) prints ω = 2π√(λ/ml). ω is √(λ/ml); the period that follows is right.
    Correction: note the stray 2π.

### Labels and small detail

14. **L2-32 and L2-38, Steps.** L2-32 says "damped (MD)". Damped oscillation is not circular motion. The same content in L1-8 is labelled I8, I11, and `mechanics/MC-work-energy-and-power/specification.md` line 29 puts all three entries under I8 and I11.
    Correction: use "damped oscillation (I8, I11)" in both rows.
15. **L2-24, scheme image.** Two of the renderings on L2m p36 show −128 instead of −1281. The page is already recorded as defective, so this is optional detail. The record's 18.9 m/s is right.

## Notes, not counted

- **Step tags (author's judgement).** C-28 and L1-18 are tagged K4 without K2, though both use an energy total that includes GPE and KE. L1-20, L1-42 and L1-44 likewise use GPE in an energy equation without a K2 tag. If K2 is added, the counts in catalogues section 6 change too.
- **L1-8(b).** Confirmed on the image: nine codes are printed against a total of 10, as the record says.
- Order of codes within a part was out of scope and was not checked.

## Coverage

- **Solved and compared:** all 138 entries, every part, by hand or in Python. Not reached: none. The scheme text was available while I worked, so this was not a blind solve.
- **Marks:** every part mark and total compared with the question pages.
- **Question pages viewed as images:** every page with a figure or diagram, including C-3, C-17, C-18, C-22, C-42, C-44, C-46 and C-53 and all Legacy 1 and 2 diagrams. Question pages without a figure were read from the text layer.
- **Scheme pages viewed as images:** all of them (Cm pp2–39, L1m pp2–62, L2m pp2–60). About half were viewed at reduced size, with unclear lines enlarged.
- **Credit codes:** compared for the rows that carry codes. Rows marked "marks only" and the Legacy 2 rows give no codes to check.
- **Examiner reports:** read from the text layer (Cm pp40–48, L1m pp63–70, L2m pp61–67); every report note in the record compared. No misattribution found.
- **Locators:** the first question page and first scheme page of all 138 checked by script; the end pages checked by eye. No mismatch.
- **Not read:** `correction-register.md` and the other reports in `agent-audit/`, as instructed. While searching for one entry's details I saw three lines of `audit-findings.md` (on L2-12 and L2-18); no finding here comes from them. The textbooks were not opened. `catalogues.md` was read only in part: sections 8 and 9 and part of section 6.
