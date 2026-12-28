# MB independent audit — Momentum and collisions

**Verification against main 125d395b.** No outstanding blocker confirmed in this pass. Coverage remains partial.

## Earlier findings on 2af7739e

The issues below have been addressed on main. The original findings and line references are retained for comparison.

## Blocker

1. **BLOCKER — Restitution alone does not settle total energy loss at a rough wall.** `catalogues.md:88` (P8, no conditions), `roadmap.md:64,157`. The direct-impact rule on line 64 is valid in its section. The unqualified catalogue and closing rule can produce a wrong answer when used with S8. C p4 Q9(b), Cm p8 and C p14 Q26, Cm p24 distinguish normal and tangential changes. Cambridge C6 pp9–10 WE6.5 explicitly models a rough wall. Take the incident components of Q26 and its measured along-wall change, but set e = 1. The normal speed is restored. The parallel speed drops from 7 cos 40° to 5 cos 26°, losing about 4.28 J per kg even with e = 1. Restrict the no-loss conclusion to direct impacts and impacts with unchanged tangential motion under the smooth model. Neither printed question needs changing.

## Discrepancy

1. **DISCREPANCY — Scope of “Oxford only”.** `roadmap.md:46`, `catalogues.md:52`. Cambridge C3 p9 explicitly introduces continuous fuel ejection and gives a variable-mass integral. The missing exhaust speed is already noted at catalogue line 327. The Oxford-only attribution works for the jet exercises, but misses the Cambridge discussion of changing mass.

## Targeted second pass

The blocker stands for P8 used outside direct or smooth impacts. The changed example is a test case, not a claim that Q26 has e = 1. With normal speed restored, the energy change per unit mass still contains half the difference of the squared tangential speeds. Cm p8 Q9(b) explicitly separates the two components.

### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 23 roadmap lines and 29 catalogue lines containing all, only, never, always or level labels. Checked the range of 134 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. MB1–3 add resolving at A level. Two-dimensional vectors alone do not require it. MB4 remains one-dimensional at both levels (7366 pp16–17, 7367 p21).
- [x] Rechecked selected marking conditions and consequential source errors. Cm p4 Q3(b) allows follow-through on both speeds. Cm p29 Q34 requires all method marks for the other velocity. L2m p10 Q8(a) needs v₁ + v₂ = u and v₁ − v₂ = eu, hence v₁ = u(1 + e)/2. Seven codes still exceed six marks. On p42 Q37(b), 11v = 20 gives 1.82, so the printed 0.82 cannot be used.
- [x] Checked overlap where applicable. MB C-21 and MC C-30 agree on B1, M1, M1, R1. Rebound speed may use the incident speed. The loss is mgh(1 − e²) for this normal impact.
- [ ] Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

## What I checked and did not check

All 49 hashes matched, 15 local PDFs and 34 index or companion files by Drive metadata. Compared the 29 chains covering C pp1–18 Q1–34 with Cm pp2–29 (216 marks) by part sequence, numerical data and ordered credit codes. Reviewed award conditions including C-3, 7, 9, 12, 13, 18, 23–26 and 31. Compared MB1–4 in both specifications. Searched the exam and textbook text and OCR against the folder for omissions. Checked examples of printed defects including the C3 p15 outcomes, momentum in WE3.16, C6 p4 graph and C-31 energy wording.

The text comparison cannot verify image-only givens. I did not visually check every diagram, independently verify every credit description or legacy variation, test every absolute claim or check every listed source defect. Coverage remains partial. No excluded material read or topic edits.

## What I checked and did not check in the local verification pass

Retrieved 15 PDFs and rendered all 299 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 34 current entries (216 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. Catalogue P8 now limits the restitution rule to direct or smooth impacts. Roadmap line 46 distinguishes the Cambridge box from Oxford questions. C-31(c) requires E1 before R1 and C-34(a) requires all method marks for follow-through.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.
