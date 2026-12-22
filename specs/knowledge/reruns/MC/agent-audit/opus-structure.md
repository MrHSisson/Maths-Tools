# MC structural audit: opus-structure

Fresh-context audit, 22 Dec 2026. Nothing in the folder was changed. `catalogues.md` and `roadmap.md` were being edited while I worked, so every item below was re-checked against the text as it stood at 14:07 UTC. "Image" means I read the page image; "recomputed" means I worked it out again.

**Count: 1 blocker (borderline, reason given), 32 discrepancies.**

## BLOCKERS

**B1. F8 is described as a "quadratic in the extension" chain, but 8 of its 19 members never need one, including 4 of the 7 current-paper members.**
- Where: catalogues §5.1 F8 row (typical order), §5.2 ("F8 (vertical release with a quadratic)"), roadmap Stage 8 ("vertical or inclined release with a quadratic in the extension (F8: 19 entries)").
- Checked against the Record rows and question text:
  - Quadratic for a position (11): C-16, C-48, C-54, L1-26, L1-32, L2-4, L2-11, L2-21, L2-31, L2-33, L2-36.
  - No quadratic (8): C-11, C-27, C-36, C-46, L2-6, L2-16, L2-18, L2-27. The §5 row names only C-11 and C-36.
- Two sequences are missing from §5.1:
  - Stored energy → speed at the natural length or slack point → free rise, or a verdict (does it reach the fixed point or the prize, does the string go taut again). C-11 (its last part is a force comparison instead), C-27, C-36, C-46, L2-18, L2-27.
  - Rest position or speed given → find λ or k. L2-6, L2-16.
- Why a blocker: a generator built from the typical order, or from the roadmap line, would always produce the quadratic item and would miss the commoner current-paper form.
- Why borderline: the §5 row does say the quadratic "is not compulsory in all". Nothing in F8 is mathematically wrong.
- Fix: split the F8 typical order into three with these member lists, list all 8 exceptions, and reword §5.2 and the roadmap line.

## DISCREPANCIES

### Chain families (catalogues §5, roadmap)

1. **L1-39 is in F7 (horizontal) but is on a smooth 30° slope.** Same question as C5 MP5 Q6 (image), and the same task as C-27 (F8). Moved, F7 is 11 (1/6/4) and F8 is 20 (7/3/10), and "F2 tied with F8 at 19" no longer holds. The Record row should also mention the slope.
2. **L2-40 and L2-34 are the wrong way round under the stated "first heavy stage" rule.** L2-40 starts with level maximum power and level acceleration, then a slope (like L1-28, L1-41, L1-43 in F11). L2-34 starts on a slope. Swapping leaves the sizes at 18 and 6 and the splits unchanged.
3. **F11 typical order has no slope step**, though its own row names four members with one. The roadmap's "18 level-road entries and 6 slope entries" hides that 10 of the 24 involve a slope.
4. **F13 order fits one of its two members.** C-28 gives the power and asks for the ejection speed: power × time − PE gain = KE.
5. **F9:** C-51(a) first uses energy between two rest points to find λ. The force balance comes later.
6. **F7 order covers release from rest only.** L1-24 is a moving carriage stopped by a rope that starts slack; L1-15 starts with KE and rebounds; L1-6 is two coupled bodies; L2-14 finds λ from a force balance first.
7. **F5 and F3 orders:** C-24 has no "judge a model" part, and L2-15(b) runs in reverse (work given, find the speed).
8. **Roadmap §5: "17 entries use energy to get a speed and then a radial equation, F14".** Catalogues §5.1 is right: 10 energy first, 5 force-led, 2 radial first.
9. **Roadmap §1 calls F15 "9 entries" on an elastic string.** L1-40 is a coasting vehicle, so 8. Of those, L1-7, L2-25, L2-32 and L2-37 use springs.

### Step tags (catalogues §6)

10. **L1-8 is tagged K5** but is a damped bungee with no drive or power. The Record says its MC step is the rope force law, so K3a.
11. **L1-40 and L2-3 are tagged K4.** Both set the drive from P/v (L2-3 is drive = resistance at maximum speed, like C-10), so K5. With item 10: K4 3, K5 28, K3a 30.
12. **K2 is uneven.** C-16, C-48, L2-21, L2-36 carry K2 for a gravity and elastic energy equation; C-18, L1-32, L2-4, L2-11, L2-18, L2-31, L2-33 have such an equation and do not.
13. **K6 misses parts in the current paper:** C-11(d), C-12(b), C-51(b), C-54(b). Also L1-30, L2-2(b), L2-10, L2-17(b)(iii), L2-22(d), L2-27(b)(ii), L2-33(c). The caveat names only L1-3, L1-27, L1-33, L2-7.

### Textbook coverage (catalogues §§1, 4, 7.2; coverage.md; lookup)

14. **C5 5D Q7 is a defective printed question and is not listed as one** (image, recomputed). Both strings have the same modulus and every position is given. The horizontal components are 0.418λ and 0.315λ, so the object cannot be in equilibrium there. Vertical resolving alone gives λ ≈ 30 N. Mark it "do not copy the data", as H8 8.4 Q9 is. Any item of this style (S91) must take the ratio of the moduli from the horizontal balance.
15. **O p218 prints a wrong formula that the slip list omits** (image): (λ/2l)(x₂² − x₁²) = (λ/l)(x₂ + x₁)(x₂ − x₁). The last form should have λ/2l. Example 1(c) uses the correct form.
16. **Cambridge's printed A-level "A" badges are not recorded.** coverage.md lists only the Hodder and Oxford flags. Images show badges on C1 1D Q7 and MP1 Q14, C5 MP5 Q1, 2, 3, 6, 8, 15–19 and the work = force × cos θ × distance checklist line, and a green margin line beside exercises 5C and 5D.
17. **C5 MP5 Q3 is linked to S45, an AS style**, but it is a slide of given length at 30° and carries an A badge (image). Add an A2 style beside it.
18. **H5 5.1 Q9 is linked to S90 and counted as K4.** It asks for friction, distance and work from a speed–time graph, with no power (image). K1/K2.
19. **C1 MP1 Q12 is counted as K4** in §4.2, but it is the same task as L1-5, tagged K5. The lookup's bare "K4" is the older rule number (all of power), not this rerun's K4. Say so beside the table.
20. **"extension" in §4.2 can be read as beyond the course.** It means "linked to an MC-Q variation". H8 8.4 Q1–4 and Q6 are core elastic energy.
21. **§4.1a locators:** Example 5.10 (pp102–103) is H5a-12, 13, and Example 5.11 (pp104–105) is H5a-14, 15, by the file's own +90 rule (PDF 14 seen as p104).
22. **Stray text in §4.1a cells:** "Slip: f.)" in 5.7, "Slip: 8333; 22.969; 22.136)" in 8.4.
23. **"H8 Example 8.7(iii) … has no worked answer" is wrong.** p196 prints dv/dt = g − (k/m)x with a comment (image). The table row has it right.
24. **H8 headings.** The §4.1a list omits "4 Vertical motion involving elastic forces" (p193). §1 calls p195 onward "work done by variable resistances … not re-viewed"; the page heading is "Using calculus", within section 4 (image).
25. **§7.2 omits the books' warning** that x₂² − x₁² is not (x₂ − x₁)² (H8 p189; C5 p10).

### Error rows and roadmap citations (compared with the report text)

26. **Citations that do not support the sentence:**
    - E27 for "confusing work and power": the report says mass × speed. Keep E23 only.
    - E25 for "answer in W when kW was asked": it is km h⁻¹ and missing units. Use E3 and E39.
    - E68 for friction distance (Stage 8 and §4): it is wrong extensions and friction misplaced in the equation. Use E48, E53, E61.
    - E80 for "wrong root": it is the natural length not added, and stem assumptions.
    - E46 for "elastic energy forgotten": those students did note it, and failed to compare tension with friction.
    - E41 for drive confused with resultant: it is formulas applied without theory. Use E44.
27. **"Constant-acceleration equations score nothing" (roadmap §4) is too general.** L2m61 accepts that route in L2-10, and L2m63 reports it used correctly in L2-20(d). Limit it to questions that require energy.
28. **§7.1 is called "the full list" but has no row from report page L2m61.** Missing: L2-2(c), L2-4 (elastic terms omitted, wrong root), L2-5 (drive unchanged at the new speed), L2-7, L2-8(c) (friction not multiplied by 0.5 m), L2-9.
29. **Other report observations with no row:** L2-15 axis labels (L2m62); L2-28, L2-32 (L2m65); L2-34(c), L2-35, L2-37, L2-38 (L2m66); L1-21 not using 7 m (L1m66). The main themes appear elsewhere.

### s-register.md and repeats

30. **53 of the 109 descriptions are cut off mid-sentence** (counted by script), for example S38 "find the final spe". Traceability holds, because every S number matches the corpus file, but the rows cannot be read alone.
31. **§5.2 near repeats not listed:** C-36 / L2-18 (sprung rocket), C-42 / L2-26 (slide AB then BC), C-41 / C-50 (same numbers), C-38(a) / L1-28(a) (69 120 W).
32. **C-18 also contains the F9 equilibrium-then-energy chain.** §5.1 says so under F9, but the F4 row does not.

## What passed

- **Families:** F1–F16 sizes and C/L1/L2 splits recompute; all 138 entries appear exactly once.
- **Tags:** K totals 16, 65, 29, 42, 5, 27, 30 match the lists and the Record's Steps column; 53 entries have more than one tag.
- **Exercises:** 60 + 64 + 37 + 39 + 67 = 267. The Oxford counts 15/28/10/14 and the Full A Level panels (p206–207, 7.1A Q13–15, 7.1B Q20–28, 7.2B Q12–14) are correct. Hodder panels on p104, p105, p111, p116 are correct.
- **Oxford pages:** PDF 7 and 8 are identical, and the +204 / +203 rule is right.
- **Worked examples:** all 39 Cambridge examples are covered by ranges. The method and answer content of the 28 rows of §4.1a I compared with images is correct (all 11 Oxford rows, 17 Hodder rows).
- **§4.2 counts** recompute from the lookup.
- **Error rows:** 84, and their wording holds in substance against the reports.

## Coverage

**Read in full:** roadmap, catalogues, coverage, exam-record, s-register, the older exercise lookup, question-styles and the S corpus file; the question text of all 138 entries; the text of all 24 examiner-report pages.

**Families and tags:** every family member compared with its Record row and question text. All seven tag lists compared with the Record, which is more than the 50 entries asked for.

**Page images viewed:**
- Hodder 5: printed pp94, 96–99, 104–108, 110, 111, 116–119.
- Hodder 8: printed pp178–199.
- Oxford: printed pp206–223.
- Cambridge 1: all of exercises 1A–1D and MP1.
- Cambridge 5: exercises 5A–5D and MP5.

**Questions re-solved: about 187**, at least in their main parts.
- Hodder 5: 37. Hodder 8: 39.
- Cambridge 1: 40. Cambridge 5: 28.
- Oxford: 43, including the A-level panel questions 7.1A Q15, 7.1B Q20–28 and 7.2B Q12–14.
- The Hodder answers were worked by hand. Most of the others were run by script.
- The chapter files have no answer pages, so these check that questions are solvable and sensibly classified, not that they match a book answer. Printed "show that" results I reached agree.

**Not done:**
- Hodder 5 Examples 5.1–5.3, 5.8–5.10, 5.12, 5.16 and 5.17 were not compared with their page images.
- Cambridge worked examples were checked for presence and page, not re-solved.
- Report pages were read as text, not as images. Exam mark schemes were not re-read.
- About 80 exercise questions were classified from their wording without solving.
- `correction-register.md` and the other files in `agent-audit/` were not opened, as instructed.
