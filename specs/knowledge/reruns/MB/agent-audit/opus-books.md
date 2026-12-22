# MB audit: books (Opus, agent mb-o-books)

Checked against the page images of the textbook PDFs, with every answer recomputed. Nothing else in the folder was changed. Locators as in cases.md (C3 p, C6 p = chapter PDF page; H p, O p = printed page). Findings are numbered X to avoid the folder's own D-numbers.

**Result: 0 blockers, 15 discrepancies.**

## BLOCKERS

None. No wrong answer, missing condition or unsupported method was found in the book material that would change what is built. The nearest is X1 (a condition present in the catalogues but dropped in the roadmap).

## DISCREPANCIES

### Conditions and claims

**X1. roadmap.md Stage 2, "A string becoming taut".** The bullet says the connected bodies "then share the velocity along the string" without saying the string is inextensible. Catalogues P14 has the condition. Counterexample in the folder's own rows: O 8.1B-6 (O p240), an elastic string, where total momentum stays zero but the bodies move at 12 and 7.2 m/s in opposite directions. The source given, "O 8.3", also leaves out the plainest one-line cases. *Page and recomputation.*
Correction: "A light **inextensible** string becoming taut: …" and cite "P14; O 8.1B Q10, Q13; 8.2B Q7, Q11; 8.3B Q14, Q20; A-11, A-15; L2-18, L2-36".

**X2. roadmap.md §6, "Momentum against a wall … conservation applies to the system only if the wall is part of it (C3 p25)".** C3 p25 says only that momentum is not conserved because the fixed object is not free to move. The second clause is not printed there. *Page.*
Correction: end the cited sentence at "not conserved for the body (C3 p25; O p243)"; drop the second clause or mark it (J).

**X3. roadmap.md Stage 6 and catalogues.md P3 and §7, "signed area" cited to C3 WE3.8 / C3 p8.** WE3.8's force is never negative, and the page says only that impulse is the area between the force line and the time axis. The book evidence for a force that goes negative on a graph is C6 6A Q1(d) (C6 p4, itself the defective graph D8). *Pages.*
Correction: cite C3 WE3.8 for "area", and C6 6A-1d (or (J)) for "signed".

**X4. catalogues.md §3, "speed of approach, speed of separation: components along the line of impact — H p133; O p242".** Only Oxford defines them as components. H p133 uses the difference of velocities along one line. *Both pages.*
Correction: "difference of the velocities along the line (H p133); defined as components along the line of impact (O p242)".

**X5. catalogues.md §3, "N s, kg m s⁻¹: equivalent units — C3 p4; O p236".** O p236 gives newton seconds only; it does not mention kg m s⁻¹. books-notes' conflict table has this right. *Page.*
Correction: cite C3 p4 only for the equivalence; O p236 for "momentum and impulse share the unit N s".

**X6. books-notes.md conflict table, Oxford cells.** (a) "e range wording" gives only "in general 0 < e < 1 (p254)", but O p242 prints 0 ≤ e ≤ 1, so the difference is inside Oxford; catalogues §10 has it right. (b) "Oblique wall impacts: i, j form unflagged; inclined-plane items flagged" leaves out review Q13 (O p255), a speed-and-angle impact with a plane that is also shaded Full A Level. That matters for the level line: Oxford, like Cambridge, puts the speed-and-angle form at A level. *Pages.*
Correction: (a) "0 ≤ e ≤ 1 (p242); 'in general' 0 < e < 1 (p254)". (b) "i, j form unflagged; speed-and-angle (review Q13) and inclined-plane (8.2B Q12–13) items flagged".

### Case rows

**X7. cases.md O 8.2B-10.** The question has three parts (O p247); the row records only the last. Missing: show that the speed just before the first impact is 10 m/s, and the time between the first and second impacts. *Page and recomputation: √(2·10·5) = 10; rebound at 5, so 2·5/10 = 1 s; total 1 + 1/(1 − ½) = 3 s, as the row says.*
Correction: Asked "show impact speed; time between impacts 1 and 2; total time to rest"; Answer "10 m/s; 1 s; 3 s".

**X8. cases.md H6 6.2-8.** "Asked" lists "impulses", but part (iii) asks for the momentum of each skater (H p130–131). The values ∓52.5 N s are right. *Page.*
Correction: "momentum; velocities; momentum of each; total".

**X9. cases.md introduction.** "Of Hodder's discussion points only those on H p121 and p127 have rows", but the discussion point on H p120 also has one (H6 opener, T0). *Page and row list.*
Correction: "only those on H p120 (as the opener row), p121 and p127 have rows".

### Repeats and style lists

**X10. catalogues.md §6, "Within Oxford: assessment Q7 reuses the stem of 8.1B Q15" is incomplete.** Assessment Q13 (O p258) is 8.2 Example 4 (O p246) with every speed halved: masses 3, 2, 1; speeds 3, 2, 1 for 6, 4, 2; first impact elastic; same limit 4/11. Also 8.3 Example 4 (O p250) repeats 8.2A Q7 (O p244): 3i − 4j, e = 0.5, now with a mass and an impulse. *Pages and recomputation.*
This also strengthens books-notes O-3: the assessment prints e ≤ **4/11** where the example prints 0 < e < 4/11, so Oxford itself includes the upper end. The folder rests that end on (J) alone.
Correction: add both repeats; in O-3 add "assessment Q13(c) prints ≤ for the same situation".

**X11. catalogues.md §5 style table omits clear Oxford cases.** The table is headed as saying where the styles occur. *Pages.*
- "Two cases from an unknown direction" lists Cambridge only; O A-17 (O p260) asks for "the two possible values of k", and A-16 (O p259) needs the same case analysis.
- "Inequality for a further, or no further, collision": add O 8.1B-15 and A-7b (m ≤ 4).
- "Show that": add O 8.1 Eg4, 8.2 Eg3 and 8.2B-10.
- "Explain a modelling point": add O A-14a(i) (why the component along a smooth cushion is unchanged) and R-14 (state assumptions).
- §7 "Strip of positions with collision marks": the first is O p239 (8.1 Eg4), with the same margin note, not only O p246.

### Printed defects the folder does not list

**X12. C6 WE6.4, C6 p9.** In the "initial" component diagram the 10 sin 60° component is drawn pointing away from the wall; it must point towards it. The working then writes v sin θ = −3.5√3 for the angle as drawn, and uses +3.5√3 for tan θ. It is the same kind of slip as H6-6. The final answers (7.86 at 50.5°, 5.1√3 N s) stand. *Page and recomputation.*
Correction: add as C6-5, and to the misprint list in catalogues §10.

**X13. H Example 6.15 note, H p150.** The kinetic energy after is printed as ½·2m·(2.8√2)²/3 + ½·m·(6.4√2)²/3 = 6.293…; the 3 belongs inside each square, and the m is missing from the result. As printed the expression is about 18.9m. With (2.8√2/3)² and (6.4√2/3)² it is 6.293m, and the loss 1.71m in the row is right. *Page and recomputation.*
Correction: add as H6-10 (extension content, so low effect).

**X14. C3 p9, "Did you know?".** The rocket equation is printed ∫dv = ∫dm/m, without the exhaust speed, so the dimensions do not match. *Page.*
Correction: add to the Cambridge list as minor; do not reuse.

**X15. Oxford, three small ones.** *Pages.*
- O p236: a = (v − u)/**t** with t in bold, as if a vector.
- O p253, 8.3B Q17: vectors 4√3i + 4j and √3i + j called "speed" (same slip as C6-4).
- O p254, check table: question 10 (impulse of a variable force) is missing from the impulse row (6–9, 12–15) and appears only under conservation and restitution (1–14), where it does not belong.
Correction: add to O-10 or as one new row.

## Notes (no change needed)

- The C3 p23 margin tip (e must lie between 0 and 1; if not, check which way up the fraction is) is a useful check that the warnings lists leave out.
- "The other AQA-tagged items match no pack entry" (catalogues §6) holds on data, but C3 mixed Q12 and L2-35 are the same chain: 2m given a blow, hits m, m hits a wall, where they meet again. L2-35 has 3u for 2u and treats the spheres as particles.

## Coverage

**Pages viewed as full-page images: all 115.** Cambridge ch. 3, 37 of 37; Cambridge ch. 6, 18 of 18; Hodder ch. 6, 35 of 35 (printed p120–154); Oxford ch. 8, 25 of 25 supplied (printed p235–250, 252–260). Zoomed where a sign, subscript or graph value was in doubt.

**cases.md: all 390 rows read against the page and every numerical or symbolic answer recomputed** (C3 99, C6 52, H 91, O 148). No wrong answer was found. Level flags (A, FAL, ext) agree with the pages.

**Counts, by script:** all 14 groups by book, all set rows of coverage.md §1 and the total 390 agree; no duplicate row IDs. Worked examples (22, 7, 15, 12) and question numbers per set (265) agree with the pages. Exercise 8.3A does have six questions.

**books-notes.md:** sequences, formula tables, warnings, level labels and conflict table checked. All listed defects (C3-1 to C3-5 with C3-2b, C6-1 to C6-4, H6-1 to H6-9, O-1 to O-11) are real as printed. The p251 gap is as described: Example 4 is complete on p250 and Exercise 8.3B starts on p252.

**roadmap.md and catalogues.md:** every statement or locator that rests on a book was checked: P1–P16, S5, S7 and S11 book lists, vocabulary, style and representation tables, level labels, D2–D8, misprint list, warnings, and the row counts for T1 + T4, T2 and T13. The 13 legacy reprints were compared using the packs' extracted text, not their page images; column vectors and fractions missing from that text were not compared.

**Not covered:** Oxford p251 and all publishers' answer pages (not supplied); exam entries, mark schemes and reports (other auditors); statements resting only on the specification. The correction register, the other audit reports and Git history were not opened.
