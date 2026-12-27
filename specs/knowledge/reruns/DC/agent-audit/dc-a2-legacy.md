# DC audit, round 2: legacy pack

Auditor: dc-a2-legacy (fresh context). Scope: L1.pdf, L1m.pdf, exam-record-legacy.md, and the statements in roadmap.md and catalogues.md that rest on them. Line numbers are as at the audited version.

**Verdict for this part: accept.** Blockers: 0. Discrepancies: 12.

## Blockers

None.

## Discrepancies

| # | Where | What is wrong | Evidence | Suggested correction |
|---|---|---|---|---|
| 1 | catalogues §6, rows L-28, L-34, L-36; FP count "18" (l.142) | FP (give a flow of the value) is missing from three family C sequences that ask for it. As written, family C shows no entry asking for a final flow diagram. | L-28(a) asks for the final solution on Figure 2 (Q p55); L-34(b) asks for the flow to be marked on the diagram (p61); L-36(a) asks for full details on Figure 2 (p62). L-26 is coded FP although its question makes no separate request (scheme gives B1 for a final flow). | Add FP after AU in the three rows; count 21. If L-26 is dropped as not asked, 20. |
| 2 | exam-record L-36(c), l.536 | "With SD full, SADCT does the same" is not always true: DC must also have 50 spare. | A valid maximum flow of 650: SA 250, SD 400, AB 100, AC 50, AD 100, DC 200, DE 300, CB 150, CE 100, EB 100, BT 350, ET 300 (conserved, within capacity). SD and DC are both full, so SDCT and SADCT are blocked; SACT carries the 50. | "SDCT needs 50 spare on SD and DC; otherwise SADCT (spare on SA, AD, DC) or SACT (spare on SA, AC)." The new maximum of 700 is unaffected. |
| 3 | exam-record L-25; catalogues §9 legacy list | A printed defect is not recorded: the scheme's flow diagram for (d)(i) is not a valid flow of 25. | Scheme p51, zoomed: AB 10, AC 10, AD 10 leave A (30) but 25 reaches J; BE brings 10 into E and only EG 5 leaves (EH 0). AB and BE should be 5. | Add to L-25 and to the §9 list. |
| 4 | exam-record L-5(c)(ii), l.124 | The scheme's condoning note is attached to the wrong mark. The printed note reads as one sentence: up to two slips in a flow of 37, or a correct feasible flow of 36, for SC1. The record reads as if two slips still earn B2. | Scheme p8. | "B2; SC1 for a flow of 37 with up to two slips or omissions, or a correct feasible flow of 36." |
| 5 | exam-record L-36 report, l.537 | Misquotation: "very few". The report says "very surprisingly, few". | Report p73. | Quote "few". |
| 6 | catalogues §8, cut-value rows; roadmap §5 | The most repeated wrong method with upper capacities only is not named: subtracting the capacity of a backward arc instead of adding 0. The row says only "backward arc counted, or its lower capacity mishandled". L-11, 13 and 15 are missing from the cut-value rows. | L-8 report names it (subtracting 6). The common wrong answers fit it: L-11 138 = 155 - 17 (and 172 = 155 + 17, the arc added); L-13 36 = 40 - 4; L-15 39 = 45 - 6. L-19's 44 = 38 + 6 is the arc added. | Split into "backward arc added" (L-11, 19) and "backward arc subtracted when it has no lower capacity" (L-8; L-11, 13, 15 by arithmetic, J). |
| 7 | catalogues §8, other rows | Error lists are incomplete. Missing: thinking the *maximum* cut gives the maximum flow, and writing "at most" for the theorem (L-6); stating the whole maximum when one arc's flow is asked (L-13(e)); not applying the changed capacities (L-6(b)); unable to show increases and decreases (L-10, 12, 14, 17); only one direction shown (L-8, L-15); a flow above a cut (L-25, 40); too few augmenting paths found (L-10, L-12); cut values poor with no cause given (L-18, 21, 24). | Reports pp66-73. The first seven are already in the legacy record. | Add the rows or entry numbers. |
| 8 | catalogues §6, family B label, l.111 | "From a printed flow or one built from routes" does not describe L-6 and L-9. They start from the student's own maximum flow of the original network, found from an all-cuts table, after the network is changed. | Q pp10-12, pp16-19. | Add "or the student's own maximum flow before a change (L-6, L-9)". The sequences themselves are right. |
| 9 | catalogues §3 and §7 | (a) L-23 prints capacity then flow in brackets on each arc; this representation is missing and can be confused with the lower/upper pair. (b) Exams are said to use "value" of a cut; legacy L-1, L-5(d), L-16(c) and L-27 say "capacity". (c) Capacity is worded as "maximum flow along each arc" in L-1, L-25 and L-27 (and "maximum possible flow" in L-35); only L-27 is noted. | Q p48; pp1, 10, 37, 53; pp1, 50, 54, 61. | Add a representation row and two vocabulary notes. |
| 10 | exam-record L-6 | Unrecorded defect: the scheme refers three times to an alternative solution on a following page, and none is printed. | Scheme pp9-11. | Add to the L-6 defects. |
| 11 | exam-record L-13 | Unrecorded defect: the augmented scheme diagram starts UT with a forward value of 8 (crossed out); its capacity is 5. | Scheme p27, zoomed; capacity on p25. | Add to the L-13 defects. |
| 12 | exam-record L-1 report | Omits the wrong test students used in (b): comparing the most that can flow in with the least that can flow out, at another vertex. | Report p65. | Add; also useful in the catalogues infeasibility row. |

## Checked and found right

- **Figures.** Every arc, direction, capacity, lower/upper pair, given flow and drawn cut in L-1 to L-36 agrees with the record. No missing arc or given.
- **Values.** By my own script (every cut of every network): all maximum flows and all minimum cuts, including every "unique" and "four / six / eight minimum cuts" claim. Also L-6(b) 33, L-9(b) 62, L-25 20 and 25, L-30(d) (AT is the only arc that works, and 7 is enough), L-36(c) 700, and L-23's maximum of 124.
- **Node limits.** By splitting the node: L-8 81, L-11 133, L-18 101, L-21 120 and 270, L-22 170.
- **Route sets.** Run in order for feasibility and total: L-7, 8, 11, 13, 15, 18, 19, 31, 33 (corrected set), 34, 35 and the record's own set for L-36. Also L-2, 4, 6, 9 and the lower-capacity sets (L-5, 10, 12, 14, 16, 17), from the printed starting flows and within both bounds.
- **Scheme final flows.** Conservation checked by hand for the printed final flows with values on every arc.
- **Printed defects.** Every defect the record claims is real.
- **Marks.** Part marks add to each printed total; total 415 (DC 411, DA 4). Family totals A 86, B 192, C 101, D2 6, D3 18, E 8 = 411.
- **Counts.** All legacy action counts agree with the sequences. FP agrees too, but see row 1. The lists of 34, 31, 29, 25, 24, 21, 17, 8, 6 and 5 entries agree.
- **Rules in roadmap §2 that cite legacy entries.** I tried to break the statements on raising, enlarging and removing an arc, node-limit reductions, bounds and infeasibility tests; no counterexample found.
- **Locators.** Question, scheme and report pages for all 36 entries. No series, year, level or paper code is printed. L-30, 31, 32 and 34 have no report.

## Coverage and limits

- Viewed as images: all 63 pages of L1.pdf and all 73 of L1m.pdf. Zoomed: Q p59, scheme pp27 and 51.
- I read the record before solving, so the solving was a recomputation, not blind.
- Scheme *labelling* diagrams (crossed-out forward and backward numbers) were looked at on the page, but not every number was checked at high zoom. Row 11 shows such slips exist.
- Not checked: current-pack and textbook claims in roadmap.md and catalogues.md, exam-record-current.md, cases.md, books-notes.md. guide.md and coverage.md were read only for legacy statements.
- Not opened: correction-register.md, other agent-audit reports, first-pass and old topic folders, Git history.
