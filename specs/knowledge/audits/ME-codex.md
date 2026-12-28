# ME independent audit — Centres of mass and moments

**Verification against main 125d395b.** No outstanding blocker confirmed in this pass. Coverage remains partial.

## Earlier findings on 2af7739e

The issues below have been addressed on main. The original findings and line references are retained for comparison.

## Blocker

1. **BLOCKER — The same distance cannot be used in both moment formulas.** `catalogues.md:49` S1 defines d as perpendicular distance, then gives Fd sin θ as equivalent to Fd. Cambridge C9 p2 KP9.1 and WE9.1, p3 WE9.2. In WE9.1 the 10 m segment to the point of application makes 30° with the force line. The perpendicular distance is 5 m. Using that 5 m in the second expression gives 37.5 N m instead of 75 N m. The magnitude is F times perpendicular distance, or Fr sin θ with r the distance to the point of application and θ the angle between that radius and the force. The roadmap at line 48 gives the correct choice of methods. The catalogue expression could independently generate a wrong solution.

## Discrepancy

1. **DISCREPANCY — Two graphs omitted from the drawbridge task.** `cases.md:778`. Oxford p810 (O25 PDF p30) asks for a graph for each investigation, tension as the bridge rises and tension as a load crosses. The row captures both investigations but omits both graphical outputs. This is explicitly beyond the exams and does not enlarge ME6.

## Targeted second pass

The blocker stands. C9 pp2–3 use a 10 m radial length, giving 15 × 10 × sin 30° = 75 N m. Once the 5 m perpendicular arm is supplied, no angle factor remains. Independently, L1 p3 Q6 as printed gives resultant (4,2,4) and moment (0,0,−2), whose dot product is −8, ruling out a single force. L1m pp9–10 changes the sign at C. L2 p11 Q19 gives moment 104 and vertical resultant 12, hence intercept 26/3. L2m p25 uses a different force.

### Coverage checklist

- [x] Rehashed all local source PDFs against the manifest.
- [x] Screened 21 roadmap lines and 25 catalogue lines containing all, only, never, always or level labels. Checked the range of 48 explicit numbered pack references on those lines. Counts are line and reference occurrences, including repeated citations.
- [x] Checked level boundaries. AS moves from MD3 to statistics on p18. ME1–6 are A level (7367 pp22–23). ME4 specifies rotation about x.
- [x] Rechecked selected marking conditions and consequential source errors. Cm p5 Q7 allows missing density on M1 but needs density and π on R1. Cm pp12–13 Q15 requires both method marks for follow-through, Q16(b) all three. Only the first Q15 reaction may retain extra figures for its individual mark.
- [x] Checked overlap where applicable. No matching question found in the other four Mechanics packs by the text comparison.
- [ ] Independent proof of every screened statement and every inferred credit rule. The scan checks reference ranges, not the truth of each attribution. The source checks above identify the additional evidence reviewed.

## What I checked and did not check

All 50 hashes matched, 15 local PDFs and 35 index or companion files by Drive metadata. Compared 14 chains covering C pp1–9 Q1–16 and Cm pp2–13 (85 marks) by part sequence, numerical data and ordered credit codes. Reviewed density, integration, suspension, toppling, accuracy and follow-through conditions including C-3, 4, 7, 9, 11, 12 and 14–16. Checked specification pp22–23 and the AS transition from MD to statistics. Checked selected source issues including C-9's stray equals sign, C-12's alternative, and C9 p16 WE9.7 (14 + 1 = 15 N m). Searched exam and textbook text and OCR for omitted representations including y-axis rotation and the Oxford exploration.

I did not independently verify every diagram, legacy variation, credit description, absolute claim, or source defect. The coverage check is partial. Oxford pp800–801 are outside the supplied extract. No excluded material read or topic edits.

## What I checked and did not check in the local verification pass

Retrieved 15 PDFs and rendered all 434 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 16 current entries (85 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. Catalogue line 49 now separates perpendicular distance from radius. Cases line 778 includes both graphs. C-15(b) and C-16(b) correctly restrict follow-through to solutions earning the required method marks.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.
