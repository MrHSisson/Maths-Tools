# MB correction register

How the earlier findings are handled in this rebuild, and what else was found wrong. Built by Claude on 22 Dec 2026. Self-checked; not an audit. Closing a finding here means the rebuilt text was checked against it, not that an auditor has passed the rebuild. The older records in `specs/knowledge/mechanics/` were not edited.

## A. Earlier audit findings

| Finding | What it said | Handled in the rebuild | Checked here |
|---|---|---|---|
| F-MB-1 | Cambridge 6B questions are pp12–13; p14 is the checklist | catalogues §5 | p14 re-opened |
| F-MB-2 | Oxford p242 introduces e for direct impacts; plane components first on p243 | catalogues §4 cites p242 for P7 and p243 for P10 | pp242–243 re-opened |
| F-MB-3 | Print p251 is missing between Example 4 and 8.3B, not inside 8.3A | books-notes, coverage §1 | pp249, 250, 252 re-opened |
| F-MB-4 | Exercise 8.3A has six questions, Q1–6 | books-notes counts; coverage §1 | p249–250 re-opened: six, complete |
| F-MB-5 | L2-37(b) prints 20/11 = 0.82; correct 1.82 | legacy record row and defects; catalogues §10 | scheme page viewed |
| F-MB-6 | C3 3A Q17–18 and mixed 3 Q2 are variable-force items | cases group T3 | row groups checked by script |
| F-MB-7 | C6 6A Q3 is vector impulse, Q4, 5, 7 vector collisions; 6B Q7–9 are impulse-triangle items; mixed Q1, 2, 4(b), 5, 8 mostly variable force or vector impulse (left unverified at recheck) | cases groups T2, T3, T7, T12 | 6B Q7–9 and mixed rows checked by script; the rows agree |
| F-MB-8 | Hodder §5 (oblique spheres) is labelled extension (left unverified) | roadmap stage 8; catalogues S7 | p147 re-opened: confirmed |
| F-MB-9 | Oxford 8.3 is "Impulses", mixing constant and variable force with plane items (8.2 Example 2, 8.2A Q6–7, 8.3B Q2, 3, 5, Example 4) | cases groups T3, T4, T11, T13 | p252 re-opened: **8.3B Q5 is a two-sphere item, not a plane impact** (Q2 and Q3 are the planes). The rebuild files it under spheres |
| F-MB-10 | Cambridge pp25–28 hold the fixed-surface theory | catalogues P9; roadmap stage 3 | p26, p27 re-opened |
| F-MB-11 | Oxford "Full A Level": 8.1B Q18–19, 8.2B Q12–13, 8.3B Q19–20 (left unverified) | catalogues §5 | pp241, 247, 253 re-opened: confirmed; review Q13–15 are also flagged (books-notes) |
| note (F-MB-12) | An inventory narrowed the page ranges of C3 3A and 3B; their headings print at the foot of pp9 and 18 | catalogues §5 records both | pp9–10, 18–19 re-opened |

Earlier calculation gaps named for this topic:

| Item | Result now | Where |
|---|---|---|
| L2-20(b) | 11u/4, agreeing under momentum and restitution | legacy record |
| L2-21(iii) | 60° + 41.4° = 101.4° | legacy record L2-21(a)(iii) |
| C-7(c) | 5/9 < e ≤ 1 | current record |
| C-9(b) | normal component unchanged, friction adds an along-wall component, impulse magnitude increases | current record |

## B. Errors found while rebuilding, and fixed

| # | Where | Was | Now | Checked against |
|---|---|---|---|---|
| R1 | cases.md, O 8.3A-1a,b | rebound speeds listed as +8 and +10 | −8 and −10 (answers unchanged) | O p249 |
| R2 | books-notes, O-6 | unit slip recorded for 8.2B Q1 only | also 8.2B Q13 (g = 10 m s⁻¹) | O p247 |
| R3 | books-notes, p251 note | said p251 might finish Example 4's section | Example 4 is complete on p250 | O pp250, 252 |
| R4 | exam-record-legacy, report column: L2-4(a)(i), L2-12, L2-13(a), L2-19(a), L2-23(a), L2-31(a) | left out errors the report names (algebra or arithmetic slips; not finding Q; not knowing the method; weight for mass) | added | L2 report text |
| R5 | private textbook inventory (not edited) | 8.3A "1–5 visible before the gap, end unknown" | six questions, complete | O pp249–250 |
| R6 | older draft.md (not edited) | lists O 8.3B Q5 among plane-impact items | two-sphere item | O p252 |

## C. Points raised by the record builders, as settled

| Point | Decision | Basis |
|---|---|---|
| Oblique sphere-to-sphere restitution | **Treated as outside the specification's stated content (J)**, shown as extension. Not proven absent from AQA examinations | MB2 wording names direct collisions and fixed smooth surfaces; none of the 34 current entries applies e to two bodies meeting obliquely; Hodder p147 labels it extension; Oxford sets it and L1-18 (older specification) sets it |
| L2-25 impossible data | Kept as printed, flagged; not to be reused | recomputed in the legacy record (e = −1/11) |
| Oxford p251 | Missing; nothing rests on it | as F-MB-3 |
| Exercise 8.3A length | Six | as F-MB-4 |

## D. Audit, Sonnet round

Three fresh-context Sonnet agents audited the rebuild on 22 Dec 2026 against `../audit-criteria.md` (reports in `agent-audit/`). Each finding was then checked against the source page or recomputed before the file was changed. This is an agent audit and its fixes, not an independent approval.

| Part | Blockers | Discrepancies |
|---|---|---|
| Current papers and specification (`sonnet-current.md`) | 0 | 16 |
| Legacy papers (`sonnet-legacy.md`) | 1 | 9 |
| Textbooks (`sonnet-books.md`) | 0 | 20 |
| Total | 1 | 45 |

**Blocker (legacy B1).** The bounds rule said to substitute e = 0 and e = 1. That is wrong when a direction or collision condition narrows e: in L2-4(b)(ii), 0 ≤ e < 1/2, so 4mu/3 ≤ I < 2mu, and e = 1 would give 8mu/3. **Fixed** in roadmap §3 Stage 4 (ends of the admissible range, with strictness) and in the F3 bounds row of catalogues §6.

**Main discrepancies fixed.**

| Area | Fix |
|---|---|
| Counts and labels | momentum-only work is 48 of 111 entries and 7 of 34 current (was 44 and 5); F3 is the largest family by marks and in the current pack, not by entries; F5 relabelled |
| Chain shapes | every family member now appears in a shape row (F4, F5, F8, F9, F10, C-12 and L1-38 were missing) |
| Lists in the roadmap | follow-on parts, explanation parts, further-collision parts, variable force outside F6, the "head on" wording, the string rule's condition |
| Examiner reports | missing errors added to catalogues §8 (with new rows E23, E24), the current ER table and the legacy summary table |
| Scope, diagrams, marking | S3–S5, S8, S11, P10, P14, M3, M7; which exam figures show what |
| Printed defects | C-23(c) scheme line added (PD-16); Oxford signed e formula added (O-11); Hodder "magnitude" wording is on p126 as well as p153 |
| Textbook rows and locators | C6 MP6-3 values (51.5°, 3.25); descriptions or asked values for C3 3A-6, WE3.20, MP3-11, C6 WE6.6, MP6-7; a row added for O A-9a (cases now 390, Oxford 148, T5 72); Oxford, Cambridge and specification page numbers; textbook order of teaching |

**Also found while fixing, and fixed.** C3 3A-6 is a table, not a diagram (cases and catalogues §5). C3 3C-5 is on p32, like 3C-7. The books notes said Oxford teaches variable force before restitution; it teaches it after. Catalogues P14 cited O 8.3B Q19, a rod, as a string case. C-24(b) added to the explanation parts.

**Not applied as suggested.**

| Finding | What was done instead, and why |
|---|---|
| Legacy D4 and D7, L2-1(b) as "impulse on a sphere" | L2-1(b) gives the impulse and asks for e, so it stays under "e found from later data" and is not repeated in the new impulse row |
| Books D13 | "set, not taught" is limited to the supplied pages, because printed p251 is missing |
| Books D20 (rows for three Hodder discussion points) | no rows added; cases.md now says which discussion points have rows |

No finding was rejected as wrong.

## E. Audit, Opus round (22 Dec 2026)

Three fresh-context Opus agents audited the folder after the Sonnet fixes, with the same brief (reports `agent-audit/opus-*.md`). This is not independent approval.

| Part | Blockers: Sonnet / Opus | Discrepancies: Sonnet / Opus |
|---|---|---|
| Current papers and specification | 0 / 0 | 16 / 13 |
| Legacy papers | 1 / 0 | 9 / 13 |
| Textbooks | 0 / 0 | 20 / 15 |

**Fixed** (the ones that affect what is read from the roadmap or lookup tables):

| Finding | Change |
|---|---|
| books X1 | the string-becoming-taut rule now says the string is inextensible; fuller locators |
| current D3, legacy D5 | S6 and F8 say "from speeds and angles (resolving)"; vector-data collisions are S2 and F2, at AS as well |
| legacy D4 | the deflection rule says both angles are measured to the surface |
| legacy D3 | the uncited "along-wall component changed" error replaced by the two the reports name |

**Logged in this round, applied in the pre-merge pass (§F)** (36 findings; details in the reports): current D1, D2, D4 to D13; legacy D1, D2, D6 to D13; books X2 to X15.

## F. Pre-merge pass (23 Dec 2026)

One agent checked every rule in roadmap.md and catalogues.md against the scheme and report pages of all three packs, asking whether each rule is stricter, looser, narrower or wider than its sources. This is a self-check by the building side, not an independent approval.

**Read:** every scheme page (current pp2–29, Legacy 1 pp2–41, Legacy 2 pp2–42) and the current and Legacy 2 report pages as images; the Legacy 1 report pages as text, with p42 partly as an image; and the pages behind the book rules and the logged book findings (C3 pp8, 9, 15, 25; C6 pp4, 9; H pp120, 122, 126, 130, 131, 133, 150; O pp236, 239–242, 244, 246, 247, 250, 253–255, 258–260). Other book pages were not re-read.

**Corrected: rules that were too strict, too loose or incomplete**

| # | Rule | Was | Now | Evidence |
|---|---|---|---|---|
| M-1 | Several collisions (roadmap Stage 2) | always one at a time | one equation for the whole system is credited when all the bodies end joined and only that velocity is wanted | L2-17(b), L2-36(a) schemes; both reports |
| M-2 | Range of e (M4, Stage 4) | give both ends | both ends when the range is asked; one end for a printed one-sided result; equality allowed for the method mark; when e = 0 is in or out | C-3(b), 7(c), 20(b), 23(b), 24(b), 25(b); L1-4(b), 23(b)(c); L2-4(a)(ii) |
| M-3 | Integrals (Stage 6, M5) | "for a printed integral, write it with limits and dt" | write the integral with dt and limits, with the parts that condone an omission, and when a calculator may evaluate it (new row M12) | C-2(a)(i), 6(a), 15(a), 24(a), 32(b); L1-12(b) |
| M-4 | "Fully justify" (M5) | one meaning, partly from a part without the phrase | the six parts that print it, each with its own deciding step | C-15(b), 18(d), 23(b), 24(a)(b), 26(b) |
| M-5 | Restitution mark (M2) | usually its own B1 | B1 in seven current parts; M1 then A1 elsewhere | schemes of the parts listed in M2 |
| M-6 | Printed results (M3) | using the printed value loses marks | verification is accepted in one part and penalised in two; any valid algebra is credited | L1-35(b)(i); L2-10, 13(a); C-7(b) report |
| M-7 | Smoothness (M6) | components needed | numerical values needed for the last mark | C-26(b) |
| M-8 | Units and signs (M7) | a list of requirements only | also where units are condoned and negative answers accepted | parts listed in M7 |
| M-9 | Refinement (M8), weight for mass (M10), combined mass (M1), follow-through (M9) | generalised from one or two parts | the parts each rests on, with L2-13(c)(iii) asking for a criticism and L2-14(b) costing two marks | parts listed |
| M-10 | Choosing a method (roadmap §2) | momentum and restitution always together; the unknown always e | the law alone when all velocities are known; the unknown may be a mass | C-12(a), L2-28(b)(ii); L1-16(c), L2-27(c) |
| M-11 | Books' warning on energy | "kinetic energy is not conserved", cited to Hodder | "mechanical energy", with Hodder's e = 1 exception | H p122, p126, p132 |
| M-12 | Example lists | L1-25(b) as a speed found after a collision | it is a speed before one | L1 p9 |

Also added: credited alternative methods for variable force, tan β = e tan α and two-bound arguments; rows M13 (inadmissible roots) and M14 (what explanations are marked on).

**Corrected: chain shapes (catalogues §6).** Lead-ins and endings that no shape described: total momentum asked first; a blow that starts the motion; later impacts in a chain; a final speed given so that momentum comes before e; greatest force; e from angles or from the path; angle turned through; why the along-surface component is unchanged; percentage of kinetic energy lost; stopping force. The roadmap's Stage 3 chain now names the other starts.

**Logged findings applied: all 36.** Each was checked against its page or recomputed and found right. Most serious: examiner-report errors attached to the wrong part or missing (legacy D1, D2, D7, D8; current D1, D2, D4); printed defects added (PD-17 in the current record, three legacy scheme lines, C3-6, C6-5, H6-10, O-12); three case rows (books X7, X8, X10); the wall-momentum clause that C3 p25 does not print (books X2).

**Also fixed:** three cases.md rows (C3 3A-16, C6 6B-8, O A-25) whose modulus bars split the table.

**Totals unchanged:** 111 entries, 269 parts, 827 marks; 390 textbook rows.

**Still open, because the source is not supplied**

| Item | Why |
|---|---|
| Oxford printed p251 | not in the file |
| Textbook answers | no answer pages supplied; answers are own working |
| Paper level, and the years of the entries Cambridge does not reprint | not printed in the packs |
| Whether AQA has set restitution between two spheres meeting obliquely since these packs | needs later papers; the scope reading stays (J) |
| Independent audit | not done |

## G. Final blocker audit: question style and method (23 Dec 2026)

A blocker here is a general statement that is categorically wrong, so that questions would be built on a false picture or a wrong method taught. Marking was out of scope. This is a check by the building side, not an independent approval.

**Coverage.** Every exam question page was viewed as an image: current 18 of 18, Legacy 1 15 of 15, Legacy 2 18 of 18, and all 111 entries were compared with their record rows (what is given, what is asked, marks). Scheme pages viewed for method: current pp3–29, Legacy 1 pp7–8, 13–18, 23–24, 29–30 and 33–34, Legacy 2 pp2–12, 21–24, 29–32 and 35–42. All examiner report pages of the three packs were read as text. Every general statement on question style and method in guide.md, roadmap.md and catalogues.md was tested against these: the choosing table, Stages 1 to 8, the families, the chain shapes, the scope table, representations and the feature counts. Family membership, parts and marks were recounted by script (111 entries, 269 parts, 827 marks; every entry in exactly one family and in at least one chain shape of that family).

**Blockers: none found.**

**Completed, not a blocker.** The roadmap's comparison of current with legacy (§4) named only multiple choice and strings. True, but too thin to build from; it now lists what appears in only one of them, with entries.

**Not checked here.** The other scheme pages were not re-opened as images (current p2; Legacy 1 pp2–6, 9–12, 19–22, 25–28, 31–32, 35–41; Legacy 2 pp13–20, 25–28, 33–34); for those the method rests on the record rows and the pre-merge reading in §F. Marking statements (catalogues §9), textbook statements and the mathematics of the formulas were left to the other audits. Whether later AQA papers have set oblique sphere-to-sphere restitution is still open.

## Codex audit (applied 27 Dec 2026; rechecked, no blocker)

Each finding was checked against the source pages before the change. No independent recheck of these edits has been made.

| ID | Result | Check and change |
|---|---|---|
| MB-B1 (blocker) | Applied | C p4, p14, Cm p8, p24 and C6 p9–10 viewed. With Q26's incident components and along-wall change but e = 1, the normal speed is restored and about 4.28 J per kg is still lost (½(7² cos² 40° − 5² cos² 26°)), so e = 1 alone does not give zero loss. The no-loss statement is limited to direct and smooth impacts in roadmap Stage 3 and §6, catalogues vocabulary, P8 and the books' warnings, chapter-ends, and the two books-notes rows. No question or chain changes |
| MB-D1 | Applied | C3 p9 viewed: a "Did you know?" box on rockets with a variable-mass integral, no exercise. Roadmap stage 1 note and catalogues S11 now say the questions are Oxford only |

After the fresh check of the Codex fixes (27 Dec 2026), its optional wording suggestions were applied; these small edits are not rechecked.
