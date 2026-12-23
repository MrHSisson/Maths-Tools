# Structure audit (agent "structure") — MC folder, Further Mechanics work/energy/power/elastic strings

Auditor: fresh-context sceptical read, folder read-only, nothing in `reruns/MC/` was changed. Date of audit: 22 Dec 2026.

**Verdict under the 22 Dec addendum: RETURN FOR CORRECTION — 2 blockers (both are record/coverage gaps, neither is a wrong number), 31 discrepancies.**
The chain families (§5), the K-tag totals (§6), the exercise/question counts, the roadmap's counts and E-number citations, and the S-register mapping all check out. The blockers are in the textbook layer: worked examples not accounted for, and a printed A-level scope boundary in Hodder 5 that the catalogue does not record.

---

## BLOCKERS

### B1. Worked examples of Hodder 5, Hodder 8 and Oxford 7 are not accounted for (catalogues §4.1, §1; coverage.md)
- **Where:** catalogues.md §4.1 (the worked-example index) and §1 (Hodder 5 "printed pp92–93, Examples 5.1–5.3"); coverage.md; correction-register.md already marks "§4, §7 individual coverage of H5, H8, O worked examples" as **Open**.
- **What is wrong:** the task shapes of these books' worked examples are not indexed, so a generator or lesson built from §4.1 has no record of them.
  - Hodder 5: 18 worked examples (5.1–5.18). §4.1 lists only 5.1–5.3. Examples 5.4–5.18 (15) are unindexed. They sit at p94 (5.4, 5.5), p96 (5.6), pp96–97 (5.7), p100 (5.8), p101 (5.9), pp102–103 (5.10), p104 (5.11), p109 (5.12), pp109–110 (5.13), p110 (5.14), p111 (5.15), p112 (5.16), pp113–114 (5.17), p116 (5.18).
  - Hodder 8: 7 worked examples (8.1 p178, 8.2 p179, 8.3 pp182–183, 8.4 and 8.5 pp189–190, 8.6 pp193–194, 8.7 p195) plus Activity 8.1 (p196). §4.1 lists none, saying the chapter is "introduced with an experiment before any numerical example". This is true of the opening but wrong as a statement of coverage.
  - Oxford 7: Example 1–6 in §7.1 (pp206–213) and 1–3 in §7.2 (pp218–221), 9 in all. §4.1 lists only Example 1. Eight are unindexed.
  - Cambridge: 19 + 20 = 39 examples, counted and matched (C1 WE 1.1–1.19, C5 WE 5.1–5.20); §4.1's coverage of these was not re-audited example by example (the correction register says C1 WE 1.16 throughput/head is also still Open).
- **Source checked:** page images of H5 pp91–118, H8 pp175–197, O pp205–224 (all viewed, examples counted and located on the page).
- **Correction:** add the 15 + 7 + 8 missing examples to §4.1 with page anchors, task shape and K-step tag, or state that they were read and fall inside an indexed shape (naming it). Fix §1's H5 range to "pp92–97" for the work/work–energy section.

### B2. Hodder 5 page-level A-level panels are not recorded (catalogues §1/§4, coverage.md line 16)
- **Where:** coverage.md line 16 ("Hodder 5.2 Q9–10 and 5.3 Q12–13 are printed as needing A-level content"); catalogues §1 and §3 scope note.
- **What is wrong:** Hodder 5 prints two page-level A-level statements that the folder never mentions:
  - p104 panel beside Example 5.11: "Problems on work which require force to be resolved, as in the explanation on this page and Example 5.11, are in the A level content".
  - p111 panel beside Example 5.15: "Problems on power which require a force to be resolved are in the A level content".
  Only the two question-level notes (Exercise 5.2 Q9–10 and Exercise 5.3 Q12–13) are recorded. Because the folder's scope rule (AS has no W = Fd cosθ; AS MC7 says resolving will not be required) rests on exactly this boundary, an omitted printed statement of it changes what a generator may ask at AS. The book is also internally inconsistent on this line: Example 5.13(ii) (downhill, resolved weight) and Exercise 5.3 Q3 (winch on a 30° slope) carry no flag, and p95 states the "component in the direction of motion" principle without a flag. A generator or level-tagger working from the folder will treat Example 5.11, Example 5.15 and those unflagged slope items as AS-safe on the strength of the book.
- **Source checked:** H5 page images p104 and p111 (panels read), Exercise 5.2 and 5.3 headers (flags read), p95.
- **Correction:** record both panels in coverage.md and §1, and add an explicit line that the book's flags are not complete (5.13(ii), 5.3 Q3, p95) so level tags rest on the AQA wording, not the book's labels.

---

## DISCREPANCIES

### Chain families (§5) — counts and members PASS; fit notes
1. **F14 typical order** (catalogues §5) sorts only 12 of the 17 members into the three subgroups (energy-first C-17, C-44, C-53, L1-19, L2-17; force-led C-22, C-32, C-45, L1-29, L2-19; radial-first C-12, L2-22). L1-11, L1-14, L1-23, L2-20 and L2-29 are not placed; by their Record rows all five are energy-first, making that group ten. *Source: Record rows recomputed.* Correct the subgroup list.
2. **F9** (2 members: force balance for equilibrium extension → energy to maximum speed) is the same maximum-speed-at-equilibrium step that appears inside C-18(b) (F4), L1-20(b)(iii) (F10), L1-26(d)(ii) and L1-32 (F8). A generator keyed on F9's count would under-represent it. Add a note that the step recurs in those families.
3. **L1-31** (F11) is power → drive → work–energy for the distance (K5, K2), not F11's maximum-speed balance → k → acceleration. Better in F8 or noted as a variant.
4. **F3** holds L2-15 (carries a v–t graph) and L2-13 (drag inferred), which fit loosely; F2 holds C-30 (restitution, MB-owned — already noted in the catalogue).
5. Recount: all 138 Record entries sit in exactly one family; sizes and C/L1/L2 splits for F1–F16 match §5 (F1 15, F2 19, F3 7, F4 3, F5 2, F6 1, F7 12, F8 19, F9 2, F10 4, F11 18, F12 6, F13 2, F14 17, F15 9, F16 2). *Recomputed by script from exam-record.md.*

### K-tags (§6) — totals PASS; fit notes
6. Recount from the Steps column: K1 16, K2 65, K3a 29, K3b 42, K4 5, K5 27, K6 30; member lists match §6 exactly; 53 entries carry more than one tag (85 one tag, 33 two, 17 three, 3 four). All 138 rows read for fit.
7. **L2-3** is tagged K4 only. The source (L2 Q3: maximum power 72 kW, maximum speed 60 m s⁻¹, resistance kV, find k) needs the drive balanced against the resistance, which is the §6 definition of K5. Tag K5 (or K4+K5).
8. **L1-40** (power 8 kW, resistance kv², differential equation; L1 PDF p19) is tagged K4 only; arguably K5.
9. **L1-8** is counted in K5 as "damped oscillation" (a differential-equation item, no vehicle); it is not drive/resistance work.
10. Friction with elastic energy: L1-12, L1-35, L1-37, L2-8 and L2-12 carry K3b only, while L1-15 and L1-24 (same task shape) also carry K2. Make consistent.
11. K6 (modelling/justification): L1-30, L2-10 and L2-33 ask for assumptions or a justification but are not tagged K6 (§6 admits L1-27, L1-33, L2-7); L1-38 is tagged K6 while the identical-task L1-30 is not.

### Textbook coverage
12. **Catalogues §1 (Cambridge)** lists "Exercises 1A–1D" and "5A–5D" after all sections. Each exercise follows its own section (1A p5, 1B pp8–9, 1C p13, 1D pp18–19; 5A pp4–5, 5B p13, 5C pp16–17, 5D p22). Chapter section order and start pages otherwise match (C1 §1 p3, §2 p6, §3 p10, §4 p15, MP1 p21; C5 §1 p3, §2 p6, §3 p15, §4 p18, MP5 p24). *Page images.*
13. **Oxford "Full A Level" panel (§1)** is said to mark only Example 1(c). On p206 it also covers the angled-force explanatory paragraph and the Key point W = Fx cosθ. Panels on 7.1A Q13–15, 7.1B Q20–28 and 7.2B Q12–14 verified as recorded.
14. **Oxford page locators:** the file has a duplicate p211, so printed page = PDF + 204 for PDF pp1–7 and + 203 from PDF p9. Note this for anyone locating pages from the PDF.
15. **Cambridge A badges not recorded:** C1 Ex 1D Q7 and MP1 Q14 (vector displacement), the C5 chapter opener ("If you are following the A Level course…"), C5 Section 3 (§3 title badge; KP 5.6; WE 5.12–5.15), MP5 Q1, 2, 3, 6, 8, 15–19 and the checklist line "work done = force × cos θ × distance" carry the green A badge. The S-register's A2 flags agree for all of these except **C5 MP5 Q3**, mapped to S45 (AS: "vertical drop given") when the question gives a 25 m slide at 30°, so the height is 25 sin 30° (S23-type, A2 by Cambridge's own label). *Page images C5 pp24–28; exercises.md row `C5 | MP5 | 3 | S45`.* Remap to S23/S18-type and record the badge set in coverage.md.
16. **Hodder 5 exercise classification slips:** 5.1 Q9 (S90+Q6 → counted K4; chest pushed on rough floor with a speed–time graph, no power asked → K1/K2); 5.3 Q14 tagged S58, but it finds the acceleration from known P and R (S57; both K5); 5.3 Q5 tagged S56 but asks for engine force P/v (S55, K4), while Q6 is tagged S55.
17. **Hodder 8 8.3 Q1, Q2** ("K3 unspecified") are plainly K3b (elastic potential energy); 8.3 Q8 is tagged S91 (K3a first) but is an energy question on a band.
18. **Oxford 7.1A Q8** is tagged plain K4 but is a tractive-force-from-power-and-speed item (S55).
19. §4.2 states per-set counts by "first-listed" class; the rule actually used is "first S identifier anywhere in the row" (e.g. C5 5D Q9 K4+S94 → K5; H5 5.3 Q11 K4+S86 → K5; O 7.1B Q6 Q17+S55 → K4). All §4.2 first-listed counts reproduce under that rule; the rule is not documented.
20. **Counts verified:** C1 1A 8, 1B 10, 1C 11, 1D 14, MP1 17; C5 5A 7, 5B 18, 5C 10, 5D 10, MP5 19; H5 5.1 9, 5.2 13, 5.3 15; H8 8.1 8, 8.2 10, 8.3 9, 8.4 12; O 7.1A 15, 7.1B 28, 7.2A 10, 7.2B 14 (MP1 17 relies on the earlier audit's count; the 8.4 final page not viewed).
21. **H8 8.4 Q9 defect** re-derived: T = 2mg(l+e)/e falls as e rises, so T ≥ 8mg/3 holds for e ≤ 3l; agrees with the catalogue's §8 statement.
22. coverage.md says the H8 8.4 pages carry no A flag: confirmed on the pages seen.

### Roadmap (item 4) — PASS
23. roadmap §4 says the full list is "84 rows" and catalogues §7.1 has 84 distinct E-rows (counted by script). Every cited E-number was checked against catalogues §7.1 for the topic claimed: E54, E22, E29, E23, E59, E28, E17, E30, E10, E38, E78, E24, E20, E34, E49, E6, E3, E50, E39, E25, E18, E41, E44, E12, E56, E60, E65, E1, E4, E13, E8, E15, E19, E42, E67, E81, E53, E61, E68, E46, E48, E74, E55, E26, E80, E7, E11, E16, E32, E37, E40, E57, E70, E73, E2, E63, E14, E43, E77: all fit. Family counts quoted (F8 = F2 = 19, F11 = 18, F14 = 17, F7 = 12, F1 = 15) match my recount; "fifty-three entries carry more than one tag" matches. The examiner-report pages behind the E rows were not re-read here (sampled via exam-record Q/MS columns only).

### S-register (item 5) — PASS
24. Scripted comparison of specs/corpus/mechanics-mc-question-styles.md and s-register.md: 109 S rows each side, clause sets (MC1–MC7) identical for all 109, no description mismatch, 34 A2 rows in both (S11–S18, S20–S24, S29, S63, S91–S109). Clause → K mapping consistent (MC7 power items S51–S55, S89, S90 → K4; S100 MC1+MC3 → K2, K1). Mapping traceable.

---

## Coverage statement

**Read and checked:** agent-common.txt and the audit-criteria addendum; catalogues.md §1, §4, §5, §6 in full and §7 for the E rows cited by the roadmap; exam-record.md (all 138 rows parsed and every family and K-tag recounted by script); coverage.md, roadmap.md and s-register.md in full; correction-register.md (grepped); the 267-row lookup `mechanics/MC-work-energy-and-power/exercises.md`; the corpus S definitions. Page images viewed: Hodder 5 pp91–118, Hodder 8 pp175–197, Oxford 7 pp205–224 (all 20 pages), Cambridge C1 Ex 1D and MP1, Cambridge C5 5D, MP5, Section 3 opening and the chapter opener. About 90 non-Cambridge questions and Cambridge 1D Q1–14 and MP5/MP1 pages were checked against the page images and re-solved or re-classified.

**Not done or only partly done:** Cambridge 5A–5C and the C1 1A–1C and C1 MP1 Q15–17 images were not re-viewed question by question (counts verified from the text layer or the earlier audit); H8 Exercise 8.4's last page; I did not re-solve all 267 rows (the required 60 were exceeded, but not every row); the examiner-report pages behind the E rows (Cm, L1m, L2m) were not reread; per-family member questions were checked against Record rows and a handful of source pages (L1 pp2–4, 19; L2 pp3, 7; C pp3, 23), not every source question.
