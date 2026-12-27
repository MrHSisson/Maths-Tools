# DC audit, round 1: current part (dc-a1-current)

Scope: exam-record-current.md, and every statement in roadmap.md and catalogues.md (also guide.md and coverage.md where they repeat them) that rests on the current pack or the two specification pages. Grading: audit-criteria.md addendum. Fresh context. Nothing committed or edited apart from this file.

## Verdict

**Accept. No blockers.** 11 discrepancies for a tidy-up.

## Blockers

None.

## Discrepancies

| # | Location | What is wrong | Source or working | Suggested correction |
|---|---|---|---|---|
| D1 | record C-17(b); roadmap 2.7 last-but-one bullet on required values; catalogues §4 "Least flow across a cut" | A simpler valid cut is missing. The text implies a forced arc value is needed. It is not: {S,A,B,C,D,E} / {F,G,T} has least flow DT 3 + EF 2 + BG 5 + CG 2 = 12 from printed lower capacities alone. {S,A,B,C,D,E,F} / {G,T} also gives 12 (DT 3, FT 0, BG 5, CG 2, FG 2). | q19; all 128 cuts tried by script. No arc runs back across either cut. | Record both as valid answers. Say that the scheme's cut needs the forced value on BE (its bare lower capacities give 11), and these two do not. |
| D2 | catalogues §2, DC2 row ("11: C-2, 3, 6, 7, 8, 10, 11, 13, 14, 15, 16"); record index and clause lines for C-9, C-17 | C-9 and C-17 are left out. C-9(c) needs a cut found and valued (79). C-17(b) and (c)(iii) need the same. Also C-17 is tagged "DC3, DC5, DC6, DC7" in the index and "DC5, DC6, DC7" in its entry. | q10, q19, q21; s7, s13, s14 | 13 entries, adding C-9 and C-17. Make the two C-17 tag lines agree. |
| D3 | catalogues §6, action incidence and part sequences | Coding is inconsistent. FC ("find or list a cut") is 2 (C-3, C-7), but C-9(c) and C-17(c)(iii) also require the cut to be found, and their schemes mark it. C-5 and C-12 ask which nodes join the super node and are coded SR; C-2(a), the same ask, is coded SN. | s7 M1, s14 R1; q2, q6, q13 | Add FC to C-9 and C-17 (current FC = 4). Code the three node-choice asks the same way, or say why they differ. Recount. |
| D4 | catalogues §6 "Typical shapes", current long chain | "Set up (supernodes, or a cut with its meaning)" does not describe C-17, which opens with forced arcs and an impossible value on a separate first network. The shape also omits that all four current augmentation entries print a starting feasible flow. | q4, q9, q15, q19 to q21 | Describe C-17 separately, and state "printed starting flow" in the shape. |
| D5 | record C-9(d) note and "differs" section | "SA is full, but flow can also reach A through DA" is misleading: DA is also full (6 of 3,6) in the printed flow and in the scheme's final flow, so the inflow to A is at its maximum, 31. | q9, s7 | Say SA and DA are both at upper capacity. Keep, as judgement, that "not in the minimum cut" is the more complete reason. |
| D6 | record C-17(b) "the instruction asks for a cut" | The question (q19) asks only why 11 is impossible. It is the scheme's marking instruction (s13) that asks for a cut. | q19, s13 | "The marking instruction asks for a cut; the question does not." This matters to anyone writing a similar question. |
| D7 | roadmap §3, "Several sources or sinks" row; catalogues §4, supersource row ("lower bounds: sums of lower and upper") | The row says only "capacities at least the totals". With lower capacities (C-9), the new arc's lower capacity is the sum of the lower capacities and must not simply be "at least" it. The §4 wording is garbled. | s7: GT 7,42 and HT 20,66 | "Upper: at least the sum of the uppers. Lower (A level): the sum of the lowers." |
| D8 | roadmap §3 method table | No row for two current asks: unknown flows from a part-given flow (C-3), and forced or impossible flows (C-17(a), (b)). Both are covered in 2.1 and 2.7. | q3, q19 | Add two rows: conservation (AS); node or cut argument on the bounds (A level). |
| D9 | catalogues §8 | Current report errors are missing: C-6 (no closing conclusion on the claim); C-14(c) (answers to (a) and (b) not linked to the pipe to upgrade). "Starting from zero" cites C-9 but not C-4, whose report says it too. | r16 to r18 | Add them. |
| D10 | record "Printed defects"; catalogues §9 | One report misstatement is not listed: the C-14(b)(i) report speaks of "upper and lower capacities", but C-14 has upper capacities only. | r18 against q15 | Add it. |
| D11 | catalogues §7 and §3 | §7 gives "one number per arc = upper capacity", but C-17 Figure 2 is a copy whose single numbers are flows, uncircled, with the capacities on a separate figure. §3 lists "vertex" without the current use in the C-17 scheme. | q20, s13 | Add a "flow-only copy of the network" row; add C-17 to the vertex uses. |

## Checked and found right

- **Specification:** DC1 to DC7 wording, the AS and A level split, and printed pages 22 and 29 match both pages. No scope label resting on the current pack is wrong.
- **All 17 entries:** page locators, every arc, direction, capacity and circled or printed flow, part marks, totals (81; only C-17 parts sum to 9 against 11), scheme descriptions and report comments, apart from the items above.
- **Maths recomputed by script** (maximum flow, lower-bound feasibility, cut enumeration): C-2 79 (range 55 to 79); C-3 27 and one cut of 27; C-4 110, 79 without EG; C-6 94, 106, true range 44 to 54; C-7 400, two cuts of 300, maximum 275; C-8 95 and 95; C-9 79 and the cut {S,B,C}, unchanged with AG enlarged; C-10 56; C-11 60, maximum 50; C-13 31; C-14 44, BF alone +2 (needs at least 7), AD, BH or CH +1, no other arc; C-15 37; C-16 35 and 36, maximum 30; C-17 first network 12 to 13 with AD = 4 and BE = 1 forced, second network 22, 19 with E limited to 9. Scheme and record augmenting paths checked by hand against the residual values.
- **Claimed printed defects, all real:** C-2 node label J and C-5 label B clipped in the embedded images (trivially); C-6 "per minute"; C-9 "GT and GH"; C-11 {S,S,B}; C-17 part marks, the cut omitting F, the three missing values (SC 4, DT 3, FT 2), "AO3.A". The second C-7(b) cut is real.
- **Counts:** current family table (A 2/21, B 2/18, D1 3/6, D2 8/34, E 2/2), action incidence as coded, augmentation 4 entries and 39 marks, DC3, DC4, DC5, DC6 lists, 10 AS-compatible entries.

## What was and was not checked

- Viewed as images: C.pdf pages 1 to 21, Cm.pdf pages 1 to 18 (page 1 blank), AS.pdf, spec.pdf. Zoomed on the figures of q2, q4, q7, q8, q9, q11, q15, q16, q17, q19, q20 and on s14. Nothing in my part is unread.
- Not checked: L1, L1m, the four textbook extracts, exam-record-legacy.md, cases.md, books-notes.md. So legacy entry IDs, book page citations, legacy counts and legacy-based claims in roadmap and catalogues are outside this report. Chain and summary totals that mix current and legacy were checked on the current side only.
- Not opened: correction-register.md, any other audit report, first-pass or old record folders, Git history.
- coverage.md's random-network script claims were not rerun.
