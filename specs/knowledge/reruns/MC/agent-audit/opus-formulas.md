# opus-formulas: second-round audit of the formula and rule layer (22 Dec 2026)

Scope: catalogues.md section 3 (FM1-FM18), section 8, the rule statements in roadmap.md, and the worked-example rows they rest on. I did not open the other reports in this folder or correction-register.md. Nothing in the folder was changed except this file.

Result: **4 BLOCKERS, 25 DISCREPANCIES.** The core equations of all 18 notes are right. The blockers are one missing condition and formula (FM8), two example or question descriptions that would shape a generator wrongly, and one wrong A-level flag.

## BLOCKERS

**B1. FM8 and roadmap Stages 5-6: power of a force at an angle is missing.**
- Folder: "P = F v (F the driving force at that speed)". There is no condition that F acts along the motion, and Fv cosθ appears nowhere in catalogues.md, roadmap.md or s-register.md (searched).
- Source (page images): H5 p111 (H5b PDF 5) prints "the formula needed is power = Fv cos θ", with the margin panel "Problems on power which require a force to be resolved are in the A level content". O 7.1A Q14 (string at 60°, 45°, 30°; power at 2, 5, 4 m/s) and Q15 (F = (2x + 1) N at 30° to the x-axis, power at 5 m/s when x = 4), p209, are in a Full A Level panel. P = Fv gives 20 W for Q14(a); the correct value is 10 × 2 × cos 60° = 10 W.
- Correction: "P = Fv when F acts along the motion; P = Fv cosθ when F is at θ to the motion (A-level only; H5 p111, O 7.1A Q14-15)". Repeat in roadmap Stage 5. S96 covers only work ÷ time.

**B2. Section 4.1, C1 row; FM9; FM10; roadmap Stage 6: Cambridge WE 1.19 is misdescribed and its resistance law is missing from the lists.**
- Folder: WE 1.17-1.19 include "an engine on a slope"; FM9 cites WE 1.17-1.19 for D − R (∓ mg sinθ) = ma; FM10 and Stage 6 ("Resistance laws printed: ...") list constant, kv, kv², 600 + v² and kv^(3/2) only.
- Source (C1 PDF pp16-18, images): all three examples are on a horizontal road. WE 1.19 has resistance **k v^(1/2)**: 13.5 kW at 12.5 m/s with a = 0.45 gives k = 146, then maximum speed 28 m/s gives 22 kW. Chapter 1 has no slope power example. Slopes are in C5 section 4, which carries the A-level icon (WE 5.19-5.20, pp20-22).
- Effect: it puts slope resolving in an AS chapter, and a generator built from the closed list omits a law taught in a worked example (only s-register S61 has it).
- Correction: describe WE 1.19 as level road, R = k√v; add k v^(1/2) to FM10 and Stage 6; cite C5 WE 5.19, H5 Example 5.15 and O 7.1 Example 6 for the slope form of FM9, and say it is A-level (H5 p111 panel; AS MC7 wording). O Example 6 carries no flag of its own.

**B3. Section 4.2, "C1 1D ... MP1 Q17 a force-distance graph with vertices (0,0), (30,15), (150,15), (175,0)": it is a speed-time graph.**
- Source (C1 PDF p23, image): axes "speed (m s⁻¹)" and "time (seconds)"; the task is the engine power at t = 20 and t = 120 s and the brake power at t = 160 s, for a 1500 kg van with 225 N resistance.
- Effect: read as force-distance, the area would be work and the item would be filed under FM3. The real chain is gradient → F = ma + R → P = Fv. s-register S90 already describes it correctly, so the folder contradicts itself.
- Correction: "a speed-time graph ...; power at three instants".

**B4. Section 4.1, "O (viewed)" row: wrong A-level flag on the variable force.**
- Folder: Example 1 (b) and (c), "the last two flagged 'Full A Level'".
- Source (O pp206-207, images): only (c), the 60° force, is flagged. The variable-force part (b) is not. The row contradicts section 1, section 4.1a and roadmap Stage 2, which are right.
- Correction: "only (c) flagged 'Full A Level'".

## DISCREPANCIES

Printed defects missing from section 8.2 (all confirmed on the image and recomputed). D1 is the most important item in this list.
- **D1. C5 WE 5.10(b), p12:** prints a = 37 m s⁻². Its own line, 50 × 0.8922/(0.8 × 1.5) − g, is 37.2 − 9.8 = **27.4 m s⁻²**; g was not subtracted. FM15 cites WE 5.8-5.11 as its anchor. Part (a) (0.89 m) and the energy rule stand, so I do not grade it a blocker, but the 37 must not be used as a check value.
- **D2. O p218:** prints λ/2l (x₂² − x₁²) = λ/l (x₂ + x₁)(x₂ − x₁); the last form lacks the ½. FM13 itself is right.
- **D3. C1 WE 1.19, p17:** prints √12 in the denominator for √12.5. The printed k = 146 is right (√12 would give 149).
- **D4. H5 slips:** p112 a = v dv/dt (should be v dv/ds, as its next lines show); p113 note √(a² − a²) (should be √(a² − x²)); p116 margin −GMm/r₁ − GMm/r₂ (the first sign should be +: GMm/r₁ − GMm/r₂, which gives −GMm/r with r₁ at infinity and r₂ = r); p103 "½ × 40 × v² = 20" (should be 20v²).

Formula notes
- **D5. FM1, FM2:** "constant force" is not in the formula cell. The roadmap Stage 1 heading has it, and C5 pp2-3, H5 and O state it. Add it.
- **D6. FM3:** a numerical method is not named (O 7.1B Q28, p216, work from a force-distance table; C5 5A Q7).
- **D7. FM6:** Exercise 5.3 Q12-13 is cited inside the −GMm/r variant, but those are car-power questions. The inverse-square question is Q15 (p119), which is not flagged. "Printed in" should add H5 p100 and O p210; H5 p92 is not the relevant page.
- **D8. FM7:** "O p207 states the same" is wrong. O p207 gives average power = work ÷ time with no constant-force condition, as does H5 p119. Only C1 KP 1.7 imposes it, and C5 WE 5.20 uses time = work ÷ power for an engine at constant power while the car accelerates (so the drive varies). Say the condition is Cambridge's wording and is not needed.
- **D9. FM7:** work = P × t at constant power with a varying drive is not named as a variant (H5 Example 5.14 and 5.3 Q7, Q14; C5 WE 5.20 and 5D Q5; C1 1D Q14).
- **D10. FM10:** also omits H5 Example 5.17 (kv² without power).
- **D11. FM11:** "mass rate = density × area × speed" applies to O 7.1B Q14 only. Q13 gives 3000 litres per minute (p214).
- **D12. FM12:** "every exam stem says light" is false. The word is absent from the stems of, for example, C-8, C-18, C-22, L1-29, L1-35, L2-6, L2-8, L2-12, L2-16, L2-27, L2-31, L2-33 and L2-36 (text layer). Say "many exam stems".
- **D13. FM12:** the elastic-limit condition is missing from the note and from Stage 7. C5 p6 ("providing the object was not deformed past its elastic limit"), H8 p178 and O p217 all impose it. It appears only in section 2 and the closing paragraph of 4.1a. I grade this harmless because no book or exam question asks for work beyond the limit.
- **D14. FM12 and Stage 7 locator:** Hooke's law is H8 p178. Page 176 is vocabulary.
- **D15. FM12:** "strings in parallel share the load" needs its condition. In C5 WE 5.7 (p9) the natural lengths differ, so the extensions differ (D − 0.5 and D − 0.4) and the tensions are found separately, then added. Equal extensions, and so k₁ + k₂, need equal natural lengths.
- **D16. FM14:** Proof 1 is wholly on C5 p9, not pp8-9. H8 p188 (integration) and O p217 (calculus or graph area, given as alternatives) also print the result and are not cited.
- **D17. FM13 and section 7.2:** the printed warning x₂² − x₁² ≠ (x₂ − x₁)² is missing from 7.2 (C5 p10 "Common error" box; H8 p189 margin).
- **D18. FM5:** KP 1.3 is the KE formula; the principle is KP 1.4 only.

Other rows
- **D19. Section 4.1, C5 row:** WE 5.4-5.7 are called statics with "a particle between strings". WE 5.6 is a falling object's maximum speed (as FM16 says). WE 5.7 is two parallel strings hung from one point; none of the four is a particle between strings.
- **D20. Section 5.1, F9 row:** "C-18(b)" should be C-18(c). Part (b) asks for a limitation (question text and exam-record row).
- **D21. Section 4.1a locators:** Example 5.10 is H5a PDF 12-13 (not 13-14); Example 5.11 is H5a PDF 14-15 (not 15-16).
- **D22. Section 4.1a stray fragments:** "Slip: f.)" in the 5.7 row and "Slip: 8333; 22.969; 22.136)" in the 8.4 row.
- **D23. Section 1, H8 row:** p195 onwards is described as "work done by variable resistances ... not re-viewed". The heading on p195 is "Using calculus" and there are no variable resistances there. The H8 heading list in 4.1a also omits "Vertical motion involving elastic forces" (p193) and "Using calculus" (p195).
- **D24. Sections 2 and 7.2:** the "by/against" sentence is in the main text of O p207, not the margin.
- **D25. FM18:** no book anchor is given (H5 Example 5.9, p102; C5 WE 5.17, p19).

## What holds
- FM4, FM5, FM8 for forces along the motion, FM9, FM13, FM15, FM16, FM17 and FM18 agree with every worked example I filed under them in the three series.
- FM17 agrees with O 7.2B Q6 and Q11. FM16 agrees with C5 WE 5.6, 5.11 and 5.18, and C-7, C-18(c), C-51 and L1-20.
- Section 8.2 confirmed: C1 WE 1.15; C5 WE 5.11(b), WE 5.17(b) and 5A Q7 (first zero 3 − √1.5 = 1.775); schemes C-9, C-50, C-54, L2-20, L2-24, L2-40 (images); H8 8.4 Q9 (recomputed).
- Section 8.3: the C1 WE 1.12 note is right.

## Coverage
- **Read as page images, every page:** H5 printed 91-119, H8 175-200, O 205-223, C1 PDF 1-23, C5 PDF 1-28. This includes all the pages the task listed as unread.
- **Recomputed:** the Cambridge worked examples with a numerical answer; H8 8.4 Q9; O 7.2B Q11; selected H5, H8 and O results. I did not re-solve the exercise sets.
- **Exam entries:** I compared the entries named under FM1-FM18 with their exam-record rows. I read the question text (text layer) for a sample only: C-5, C-7, C-18, C-19, C-26, C-27, C-29, C-40, L1-26, L1-32, L1-37, L2-6, L2-8, L2-14, L2-21, L2-23, L2-31, and the opening lines of the elastic stems used in D12. I did not view exam question pages as images. Scheme images viewed: Cm p6, p35, p39; L2m p26, p36, p59. Report and scheme text read for FM14: L1m p58, p61, p63, p66, p69, p70.
- **Not checked:** the other exam question pages and schemes, the remaining report anchors (including those under FM18), the AQA specification pages behind the paragraph after the FM table, and catalogues sections 5-7 beyond the rows named above.
