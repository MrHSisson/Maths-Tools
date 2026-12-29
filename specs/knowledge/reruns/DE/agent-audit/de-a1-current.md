# DE audit, current part (de-a1-current)

Fresh-context audit of AS.pdf, spec.pdf, C.pdf, Cm.pdf, exam-record-current.md, and the current-based statements and scope labels in roadmap.md, catalogues.md and condensed.md. Page numbers are PDF pages (Q = C.pdf, S/R = Cm.pdf).

**Verdict: accept, with the listed corrections. No blockers.**

## Blockers

None found.

## Discrepancies

| # | Location | What is wrong | Source / working | Suggested correction |
|---|---|---|---|---|
| 1 | record, "Printed defects": figures cropped on Q p2, 8, 9, 10, 14, 15, with letters B and G clipped on p8 | Not a printed defect. The letters and boxes on p8 are complete; the p2 network is complete; the label cut seen on p15 at 90 dpi is complete at 200 dpi. Apparently a low-resolution rendering effect | Q p2, p8 and p15 at 200 dpi; embedded images of p2, p6, p8 and three other networks extracted and viewed | Delete the row |
| 2 | record, "Printed defects": missing apostrophe on S p12 | The apostrophe is printed; it collides with the italic J (the text layer also has it) | S p12 at 220 dpi and `pdftotext` | Delete, or call it an overprinted apostrophe |
| 3 | condensed, after "Histograms and levelling": "all the current levelling: 18 marks in three questions" | 18 is the whole-question total of C-4, C-8 and C-14. Levelling parts are 6 marks (C-4(c) 3, C-8 1, C-14(c)(ii) 2); histogram and levelling parts together are 11 | Q p7, p13, p20 | "18 marks of whole questions; 6 of them levelling" |
| 4 | catalogues §3, immediate predecessor: "must finish just before another can start" | "just before" is wrong: an immediate predecessor may finish long before the successor starts (float). Roadmap §2 is correct | e.g. C-16, A to D | "an activity the other depends on directly; it must finish before the other starts" |
| 5 | roadmap §3.2: the latest-finish slip "where an activity has several successors (reports on C-1, C-5, C-7, C-9)" | No report says this. The one specific report error (C-7) is on A, which has a single successor | R p19-21; Q p10. A's wrong value 17 is D's earliest start; the right value 18 is D's latest start (29 − 11) | Drop "several successors". Add the C-7 pitfall: using the successor's earliest start instead of its latest start (also catalogues §8) |
| 6 | roadmap §3.1: "C-9 and C-12 schemes condone an End box" | C-5's scheme also condones it; the C-9 report recommends it | S p8, p11, p13; R p21 | Add C-5 |
| 7 | record index, C-6 clauses "DE3, DE4" | C-6(b) asks for the effect on earliest starts and latest finishes, so DE2 as well | Q p9 | Add DE2 |
| 8 | catalogues §2, current column | Disagrees with the record's own clause index: DE3 is 8 against 9 (C-13 omitted), DE4 8 against 10 (C-5, C-11 omitted), DE5 4 against 5 (C-8 omitted). The column counts action codes, not clauses | record index; recount | Count from the index, or say the column is by action code and can differ |
| 9 | catalogues §8, "arithmetic slips carried into paths: C-3, C-14, C-15 reports" | C-3 has no path part and its report speaks of time errors only; the C-15 report says slips were carried through the network. Only C-14 links them to paths | R p19, p21 | "carried forward (network or paths)" |
| 10 | roadmap §3.5: "Shortening to a target (C-9(b), C-16(b))" | Neither sets a target time; each asks which single activity to reduce | Q p14, p23 | Cite them as "choose one activity to shorten" |
| 11 | record, C-10 and printed points (minor, missing) | Box z is labelled but no part asks for it (it is 7); C-16(c) asks for a limitation "in the building project" where the model seems meant (J) | Q p15, p23 | Note if wanted |

## Checked

- AS.pdf (2 pages), spec.pdf (1), C.pdf (24), Cm.pdf (21): every page viewed as an image; 200-220 dpi zooms of Q p1, 2, 6, 8, 9, 10, 12, 14, 15, 21, 23 and S p12; embedded scheme networks for C-15 and C-16 enlarged.
- DE1-DE4 at AS and DE1-DE6 at A level: confirmed. No scope error found.
- All 16 DE entries re-solved by script before the record was read (passes, floats, every critical path, the changes and shortenings); C-4 (96 days, four workers) and C-14 (66 days, two workers) confirmed by exhaustive search. Every network value, minimum time, critical path and final answer in the record agrees. C-17 (6500 m) checked by hand.
- Record row by row: givens, marks, scheme awards, report comments, page locators, the 6/7 numbering swap, the C-6 3-or-4-mark defect, the C-14 scheme/report conflict: all confirmed apart from the rows above. Paper totals 88, DE 85.
- Condensed family membership and marks, catalogues §6 current counts, sequences and action-code counts, roadmap §7's 17 of 85 marks: agree.

## Not checked

- Legacy sources, textbooks, legacy record, cases.md, books-notes.md.
- Statements in roadmap and catalogues that rest only on legacy entries, books or the synthesis's random-network tests (§3.5, §3.8 rules were not re-tested).
- guide.md and coverage.md only in passing.
- correction-register.md, other audit reports and Git history not opened.
