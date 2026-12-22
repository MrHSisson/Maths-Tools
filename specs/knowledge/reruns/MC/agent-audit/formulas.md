# MC formula and rule layer: audit by "formulas"

Scope: catalogues.md §3 (FM1–FM18), §8 (notes and printed defects), roadmap.md statements of rules and conditions. Nothing in the folder was edited. "Checked" means I viewed the source page image or recomputed from the question text.

## BLOCKERS

**B1. Resistance laws: the list of printed laws is wrong, and it hides a quadratic-drag, constant-power family that Oxford prints three times.**
- Where: catalogues.md FM10 ("R = kv² (L1-40, differential equation); R = k v^(3/2) (C1 1D Q13)"); roadmap.md Stage 6 ("Resistance laws printed: constant, kv …, kv² in a differential-equation item, k v^(3/2) in one Cambridge exercise").
- What is wrong: Oxford 7.1B prints non-DE items with other laws. I viewed printed p214 (PDF 11) and p215 (PDF 12).
  - Q16: resistance v²/4 N per 1000 kg, 450 000 kg train, maximum power 1125 kW, greatest speed.
  - Q17: R = kv², power 75 W at 24 km h⁻¹, find k.
  - Q15: resistance 600 + v² N with engine power 1.5v kW, so the drive is constant and the power is not.
  - Q18 is R = kv (O p215).
  - C-15(d) of the exam also asks the student to propose R = kv².
- Effect: anyone building from the folder would conclude kv² never appears with P = Fv, and that power is always a fixed value. Oxford asks for the maximum speed from P = kv³ and for P varying with v.
- Fix: add to FM10 "R = kv² with P = Fv for a steady or maximum speed (O 7.1B Q16, Q17)" and "R = a + bv² with P ∝ v (O Q15)". Reword the roadmap line so it does not say kv² is DE-only.

**B2. FM6 (GPE = mgh) has no condition and fails on H5 Example 5.18.**
- Where: catalogues.md FM6 and roadmap Stage 4 (GPE = mgh, conservation "when only gravity and elastic forces do work"). FM3 does not mention the inverse-square variable force either.
- Source (viewed H5 printed p115–116, PDF 25–26): when gravity changes with distance, the work is W = ∫(GMm/r²)dr and GPE = −GMm/r (zero at infinity). Example 5.18 solves a missile problem with it. Exercise 5.3 Q12–13 are flagged "require A level content" on p116. Catalogues §4.2 mentions only "Q15 inverse-square force" and does not put this in any FM row.
- Recomputed: Example 5.18 gives u² = 2gRh/(R+h); with mgh it would give u² = 2gh, so the FM6 rule fails on a printed example.
- Scope note: none of the 138 exam entries uses it. I searched the C, L1 and L2 text layers for "Earth", "GM" and "inverse" and found nothing.
- Fix: state in FM6 that mgh holds for constant g near the surface. Add the variant GPE = −GMm/r and ∫k/x² for varying gravity, labelled H5 only, no exam entry.

## DISCREPANCIES

1. **FM10 / roadmap Stage 6, kv entry list is incomplete.** The list "C-10, C-38, C-41, C-50, L2-3, L2-5, L2-34" omits further entries I read in the question text with a kv resistance: C-15 (Model 2), C-52 (36v), L1-10 (25v), L1-28 (30v), L1-41 and L1-43 (40v), L2-9, L2-24 (30v), L2-40 (35v). Add them or say "for example".
2. **FM9 variant line, C-15.** C-15 gives the acceleration (4.9 at 10 m s⁻¹) and asks for R. It does not "find acceleration at a given speed". Roadmap/§5.1 F11 repeats the "max speed → k → acceleration" order, which C-15 reverses (R from a, then max speed). Recomputed: D = 51000/10 = 5100, R = 5100 − 4900 = 200, v = 255; kv model k = 20, v = √2550.
3. **Roadmap Stage 6 steady-speed rule.** "D = R plus the weight component up a slope" omits the downhill case: C-52 (36v² − 1200g sin5.2° v − 90000 = 0, recomputed v = 66.9) and L1-28(c) (D + mg sin3° = 30v, recomputed 59.3) have D = R − mg sinθ. FM9 has ∓, so only the roadmap needs fixing.
4. **FM12 omits the condition "light" (massless).** C5 p7 says "an important assumption is that the elastic string or spring is light"; every exam stem says "light". The catalogue states it only as vocabulary.
5. **FM3 omits the conditions that F is parallel to the motion and a function of displacement.** C5 p3: "if the force is always parallel to the motion"; O p206. H5 Exercise 5.3 also has a force varying with time (a 3 kg particle, force rising linearly from 0 to 2 N over 1 s, find KE). That is an impulse item, not ∫F dx, and is not recorded.
6. **FM7 omits "constant force".** C1 KP 1.7 is headed "When the force applied is constant"; O p207 states the same.
7. **FM13 anchor for compressed springs is wrong.** H8 p176 gives vocabulary (thrust, compression), not energy. The source for "a spring stores energy when compressed" is C5 KP 5.4 (p10, viewed) and H8 p188 ("The result is the same for … compressing a spring", viewed). C-29 (λ = 1600 from 4 J at 5 cm compression, recomputed) is the exam case.
8. **FM14 page range.** C5 Proof 1 is wholly on PDF p9 (not pp8–9). O 7.2B Q7 (viewed p222) asks for the "mean tension × extension" form, which supports the area route credited in L1-42/44. H8 p188 also derives ½kx² by integration from the natural length. The L1-3/L1-20 requirement of limits (L1m3 SC1 with no limits; L1m26 "must include limits from integral") is correct as stated.
9. **FM16 anchor.** C5 WE 5.11(b) completes the square. It does not do "equilibrium extension, then energy". The books' examples of that sequence are C5 WE 5.6 (p8, a = 0 gives T = mg), WE 5.18 (p20, 0.75mg·x/0.8 gives x = 0.4, then energy, 2.7 m s⁻¹) and exam L1-20(b)(iii). Cite those.
10. **FM2 and FM8 anchors.** H5 p104 (Fs cosθ, marked A level; viewed) and H5 p108 (power) are not cited, so FM2 and FM8 omit one of the three series. Not a content error.
11. **FM12 / H8 Ex 8.2.** The cut, series and parallel items are named as locators only. The rules are not stated: cutting halves l so k doubles at the same λ; series gives equal tensions and added extensions; parallel gives shared load. I viewed the H8 Ex 8.2 text layer (a spring cut in two, stiffness of each part).
12. **FM15 lists are not exhaustive.** They omit L1-39 (smooth slope, release, slack, rises further), L1-24, L1-6/12/15 (horizontal) and C-46 (two ropes, EPE of both). Say "for example".
13. **catalogues §7.2 locator.** The "by/against" remark (O p207) is in the body text, not the margin (viewed O p207).
14. **catalogues §4.1 C1 WE 1.16** still reads "water raised 8 m per minute". Print: 1500 litres per minute raised 8 m. This was already flagged earlier and is still not fixed.
15. **Roadmap Stage 3 / FM5.** C-39(a) also stipulates "by using an energy method", as do C-9(b), C-25(a)(b) and L1-31(b), but is not in the FM5 list (stem checked).

## What I checked and found correct (no finding)

- Page anchors by page image: C1 KP1.5–1.6 p10, KP1.7 p15, KP1.8 p16, WE1.15 and 1.16 on p15; C5 KP5.1 p3, KP5.2 p7, KP5.3 and Proof 1 p9, KP5.4–5.5 p10, KP5.6 p15, WE5.17–5.18 pp19–20; O p206 (Full A Level panel marks the angled-force paragraph, the cosθ key point and Example 1(c); the variable-force key point and Example 1(b) are outside it); H5 pp92, 100, 104, 115–116; H8 pp176, 188.
- Hooke compression and extension: C5 WE 5.4 (0.847 m) and KP5.2 agree with FM12.
- C1 WE 1.15 printed defect (250 000 W for a 25 kW rating, so 125 kJ not 1250 kJ) is real. C5 WE 5.11(b) has "8.8g" and a wrong completed square; the numbers (0.8624 = 0.8·9.8·0.11) support the catalogue. WE 5.17(b) omits F in the resultant line, as stated. C5 5A Q7: mass 960 kg, W = 5X − 4X² + 2X³/3 has first zero at X = 3 − √1.5, so rest-to-25 m s⁻¹ is impossible at that point, as stated. H8 Ex 8.4 Q9 gives a lower bound (T = 2mg(l+e)/e, decreasing, equals 8mg/3 at e = 3l), as stated.
- Scheme defects: C-50(a) prints 30×40 = 120 (should be 1200); C-9(c)(ii) scheme text agrees.
- Recomputed worked answers that rules rely on, all agree with the Record:
  - C-3, C-5 (30 J), C-7 (75e = 19.6(sin30° + 0.3cos30°), 0.1986), C-13, C-18 (3.89, 5.32, 6.65), C-24 (A = 21300), C-25 (103.2 J, 0.44 m)
  - C-28, C-29, C-34, C-37, C-38/41/50 (D = P/v, 1200 N, 0.975 m s⁻²), C-40 (3200 J), C-46, C-51 (λ = 25, 0.16, v² = 3.6), C-54 (d = 1.4, net pull 4.8 N < 10.184 N)
  - L1-24(c), L1-26(c)(d), L1-35, L1-37, L1-42, L1-44(b)(iii), L2-3, L2-5, L2-12, L2-34, L2-40
- FM17 matches O 7.2B Q6 and Q11 exactly (momentum conservation, equal and opposite when starting from rest, common velocity at maximum extension, e² = m₁m₂u²a/((m₁+m₂)λ)). Q6 and Q11 are outside the Full A Level panel (Q12–14 are inside).
- FM18 and §8.3: friction over the distance moved, not the extension (L1m66, L1m68, L2m61 report text confirmed), C-3(c) F = 7.5 N over 2 m, L2-12(c) 3.528 J, C-54 static case.
- FM14: scheme wording at L1m58 and L1m61 ("Or area under a straight line = average force × distance") and reports L1m69–70 are as stated.
- FM13 "both forms required": Cm p40 confirmed.
- FM2 L1-33 report L1m68 "30° to the vertical" confirmed. L1-17 PE = 4·9.8·5 sin20° = 67.0 J equals the cos70° form.

## Coverage statement

Read or checked:
- catalogues.md §1, §3, §4, §5, §7.2, §8, §9; roadmap.md in full; exam-record.md in full (all 138 rows read); audit-findings.md.
- Text of exam questions: C-1 to C-54 pages 1–8, 11, 12, 14–24 (the entries bearing on the formulas); L1 pages 2–21 in part; L2 pages 1–2, 5–6, 11–13, 16–17, 20. Cm pp6, 35, 40; L1m pp3, 26, 58, 61, 63–70; L2m p61.
- Page images viewed: C5 pp3, 5, 7–12, 15–16, 18–20; C1 pp15, 19; O pp2, 3, 11, 12, 19, 20; H5 PDF 2, 10, 14, 25, 26; H8 PDF 2, 14; the C question images for C-4/5 and C-40/41. Text layers read: C1 and C5 (full text, formulae missing), H52, H53, H82, H84 (OCR, rough).

Not read or not checked:
- H5 PDF 3–9, 11–13, 15–24, 27–29; H8 PDF 3–13, 15–26; O pp1, 4–10, 13–18 as images. That is where the 7.1A and 7.2A exercises and the Hodder worked examples 5.2–5.7 and 5.12–5.17 sit. I therefore did not build a case table from every textbook worked example and exercise item, and a formula variant that appears only in those pages could still be missing.
- I did not re-verify the AQA specification clauses (AS/A-level wording about cosθ and resolving) because those PDFs are not in my source set.
- Scheme page images other than Cm 6 and 35 were not viewed. L2 scheme credit codes were not checked.
- H5 5.2 Q9–10 and 5.3 Q12–13 (A-level flags) were not worked.
- Exam entries not named in an FM row (for example C-6, C-11, C-12, the circular and SHM families) were not re-solved.
