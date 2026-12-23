# ME Centres of mass and moments: correction register

What this rerun did with each earlier finding (F-ME-1 to F-ME-20 and the brief's ME instructions), and what it found wrong in the older records and in its own first-reading files. The older records in `specs/knowledge/mechanics/ME-centres-of-mass-and-moments/` were left unchanged; do not reuse them.

Status: **self-checked, audited by Sonnet agents (full) and Opus agents (focused); not independently approved.**

## Earlier findings

The older review records F-ME-11 to F-ME-20 as one combined line, so their individual wording cannot be recovered; they are handled by the subjects that line names.

| Finding | What it was | Handling here | Where |
|---|---|---|---|
| F-ME-1 | H11 Exercise 11.1 spans file pp 5–6, Q1–10, not Q1–5 | Confirmed on the pages (print pp 249–250); all ten have rows | books-notes §4.1; cases PL, AD |
| F-ME-2 | H10 Exercise 10.1 ends on file p13 | Confirmed: H10 Exercise 10.1 is Q1–11 and ends on print p229 (file p13); rows carry print pages | books-notes §3.1 |
| F-ME-3 | Multi-part demands too narrow; lookup selective (L1-11, L1-33, L2-1, L2-7) | Every part of all 108 entries is a row; families list whole chains | exam records; catalogues §5 |
| F-ME-4 | L2-12(b), L2-28(b) print four codes for five marks; L2-29(c) three for four | Confirmed; printed allocations and totals (9, 9, 14) kept | exam-record-legacy2 D4 |
| F-ME-5 | C-7(a) needs density and π | Confirmed; density is also required in C-3(a), C-4(a)(i), C-14(b) | catalogues §7.2 M1 |
| F-ME-6 | H11 file pp 26 and 43 (print pp 270 and 287) are a worked example and key points, no questions | Books were read page by page with all numbered questions inventoried; neither page carries a case row for a numbered question | books-notes §4.8 |
| F-ME-7 | C-8: 12 cm from A, 28 cm from B, 8 cm from the midpoint; report says 28 cm is from A | Confirmed | catalogues §8 |
| F-ME-8 | C-12 intends 2.4 m and accepts 2.5 m without incorrect working | Confirmed; cause is that the rod is not stated uniform (2.5 m is the value with the rod's mass left out, J) | catalogues §7.2 M9, §8 |
| F-ME-9 | L2-19's forces disagree between question and scheme | Confirmed on both pages: not usable as printed | catalogues §8 |
| F-ME-10 | L2-28(a)(i) scheme sign: last component +3 | Confirmed | catalogues §8 |
| F-ME-11–20: wire, shell, lamina and solid weighting | | Stated with the measure for each | catalogues S14; roadmap §2.6 |
| F-ME-11–20: two-curve laminas | | H11 11.5 Q1(b), (c) and Q10–13 use two boundaries. No book rule page read prints a two-curve formula | catalogues S24 |
| F-ME-11–20: washer | The older draft said no matching washer exercise was found | **Narrowed.** H11 11.3 Q9 asks the volume of exactly such a solid; no book exercise or exam entry asks its centre of mass | cases H 11.3-9 |
| F-ME-11–20: rotations outside ME4 | | y-axis centres of mass are in Hodder only (11.4 Q2, Q4, Q12; key points p287); no exam entry uses them | catalogues S26 |
| F-ME-11–20: suspension and toppling inside mixed sets | | Located, including Hodder and Oxford | catalogues Q-SU, Q-TI, Q-TS; D-SUS to D-CMP |
| F-ME-11–20: repeated AQA material | | C8 8E Q16 = C9 Mixed Q15 counted once; 13 reprint items matched to 12 legacy entries | catalogues §8 |
| F-ME-11–20: Oxford gap | Print pp 800–801 missing; 25.5A not comparable | **Unchanged**; still a known gap | coverage |
| Brief: recompute the outstanding diagram cases (L1 items 1, 12, 17, 18, 23, 28, 30, 34–36, 40, 41, 47–49, 52, 55; L2 items 5, 13, 21, 25, 26, 29, 32) | | All solved from the question pages before the schemes were opened | exam records |
| Brief: C-4, integration and independence as well as stability | | (a)(i) is a separate 4-mark integration ending in a stated independence conclusion | exam-record-current C-4 |
| Brief: keep the 4+1+1+4 split and derive each part's dependency | | (a)(i) stands alone; (a)(ii) uses its x̄ (follow-through); (b) uses no calculation; (c) uses the height 5/4 from (a)(ii) and radius 5k (scheme: "using 5k and their 5/4") | Cm pp 3–4 |

## Errors found in the older records

| Where | Older statement | Correction |
|---|---|---|
| exam-lookup, L1-6 | Listed as a usable entry | The question prints one force wrongly (j + 2k for −j + 2k); (c) has no solution as printed |
| exam-lookup, L2-26 | "triangular composite" | A single uniform triangle, integrated, then hung |
| draft, exercise table K1 | "H11 11.2 Q7 uses disc volumes" | The stack of discs is Exercise 11.1 Q7; 11.2 Q7 is a pendant disc with an edging |
| draft, K2 | No washer exercise identified | See F-ME-11–20 above |

## Errors found in this rerun's own first-reading files, and fixed

| File | Was | Now |
|---|---|---|
| Legacy 1 and 2 records | 3D entries (13 entries, 114 marks) labelled "outside current ME" | Relabelled "3D vectors (scope note)": couples and moments are named (ME6) and current-pack C-2 asks a 3D **r** × **F** moment |
| books-notes §2.5 | Judged couples and vector moments as outside this section | Replaced with the ME6 wording and C-2 |
| exam-record-current §1, §7 | AS position unknown | AS 7366 mechanics pages show no ME section: A level only |
| cases.md, NU heading | "Density given as a function or differs between parts" | No row has a density that varies with position |

## Textbook errors found (not previously recorded)

Listed with their corrections in catalogues §8 and books-notes. Checked again at synthesis: C9 WE 9.7 (15 N m, not 8), C9 WE 9.16 (model wrong), C8 WE 8.32 (18/49, not 18/19), O p804 Example 5 (−27i − j, not −27i + 17j + 24k).

## Audit, Sonnet round

Four fresh-context Sonnet agents, one per part; reports in [agent-audit](agent-audit/). Each finding was checked against the source page or by recomputation before anything was changed.

| Part | Blockers | Discrepancies |
|---|---|---|
| Current: specification, current questions, schemes, reports | 1 | 6 |
| Legacy 1 | 0 | 9 |
| Legacy 2 | 0 | 3 |
| Textbooks | 0 | 8 |
| **All** | **1** | **26** |

**The blocker.** roadmap §3 said a named standard shape with no integration asked means quoting the standard result. C-3(a) asks for the semicircle result to be shown, does not name integration, and gives no credit for the quoted formula. The fix applied then was too wide and also named a legacy exception that does not exist; the Opus round below corrects both.

**Main fixes.** All 26 discrepancies were applied.

- Booklet restriction narrowed to the centre-of-mass result (areas and volumes may be quoted); long-chain summary no longer implies every chain ends with friction.
- Demand lists: D-LOA now 11 (adds L1-16, L1-60); D-FD now 14 (adds L1-60).
- Report themes: E20, E25, E27, E42, E76, E77 moved; E49 removed (no error reported); R15 moved; R29 marked as accepted; L1-34(a) added; the L1-44(a)(i) strip remark and the reversed-order wording for L1-10(b)(ii), L1-43(a)(ii) corrected.
- Current record: C-13 asks only for "uniform"; one scheme misprint added; "fully justify" added.
- Legacy records: three printed slips added or extended (L1 D7, L2 D13, L2 D19).
- Textbooks: 8E-15 and 8E-16 use a horizontal force; the Oxford hole in Example 3 is off centre; Example 2(b) is 2.18, not the printed 2.17; removal is on O p791; suspension teaching in Hodder and Oxford; one more near-repeat; one more unread example.

**Not applied:** nothing.

## Audit, Opus round (focused)

This was a **focused** audit of rules, scope and targeted sources by two Opus agents, **not a full one** (reports `agent-audit/opus-statements.md` and `agent-audit/opus-sources.md`). Each finding was checked against the source page before the files were changed. This is an agent audit and its fixes, not an independent approval.

| Part | Blockers | Discrepancies |
|---|---|---|
| Statements (`opus-statements.md`) | 1 | 2 |
| Sources (`opus-sources.md`) | 1 | 5 |
| Total | 2 | 7 |

**Blocker 1: the quote-or-integrate rule was too wide.** "Integrate when a position is found, shown or proved" would refuse the formula where L1-44(b)(i) asks to state a triangle's distance (1 mark), L1-44(b)(ii) shows the semicircle's distance from the result already proved, and the books' standard-shape exercises ask for a position. **Fixed:** one rule, in roadmap §2.7 and §3, catalogues §3.2 and M10 and the cases.md ST note: quote a standard result when the position is only needed, stated or found and no derivation is asked; integrate when the standard result itself is to be shown or proved, or integration is named (it need not be, C-3(a)); integrate for a curve that is not a standard shape.

**Blocker 2: M5 was too general.** "A printed answer needs every step shown" contradicts the current report on C-7(a) (Cm p15), which allowed the stated integrals to be evaluated on a calculator for full marks. **Fixed** in catalogues M5 and roadmap §2.7.

**Main other fixes.**

| Area | Fix |
|---|---|
| L1-44(a)(i) | The "exception" added in the Sonnet round was false: (a)(i) asks for the integral equation, not the position, and the formula its report accepts is the general x̄ = ∫xy dx / ∫y dx (scheme first M1, L1m p75; report p106). Removed from roadmap, catalogues and this register |
| S22 | L1-44(a) added as the exam example (the 2 must be explained) |
| Applied force and R | Condition added: R changes only if the force has a component perpendicular to the surface |
| Clamped support | Added to roadmap §2.2 and S8 (force and couple; no exam entry seen, J) |
| Suspension cue | "Suspended (or hangs) in equilibrium from", "freely suspended": the three current parts do not say "freely" |
| Non-uniform density | Noted as mentioned in a tip (C8 p25) and a warning (O p790), with no question |
| "Centroid" | Added to V6 with Hodder's and Oxford's meanings |

**Not applied:** nothing.

**What the reports say they did not check:** the specification and AS pages as images; most scheme, report and textbook pages (statements viewed 6 pages, sources 12, with other pages read as text or OCR only); Cm pp 3–6, 8, 9, 12 and 13; most legacy questions, schemes and reports, including the major defects L1-6 and L2-19, which were not re-solved; textbook answers and exercise pages; family, demand-list and Q-family counts; T-theme entries against report pages; the printed-defect list, reprint table and D-EXP list; Oxford print pp 800–801 (not supplied).
