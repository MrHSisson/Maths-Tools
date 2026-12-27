# ME Centres of mass and moments: correction register

What this rerun did with each earlier finding (F-ME-1 to F-ME-20 and the brief's ME instructions), and what it found wrong in the older records and in its own first-reading files. The older records in `specs/knowledge/mechanics/ME-centres-of-mass-and-moments/` were left unchanged; do not reuse them.

Status: **self-checked, audited by Sonnet agents (full) and Opus agents (all supplied pages, in two rounds); not independently approved.** Fixes from the Codex audit were applied on 27 Dec 2026 and checked by a fresh agent, with no blocker left.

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

## Audit, second Opus round (remaining pages)

Three Opus agents covered what the focused round had not: reports `agent-audit/opus-rest-papers-a.md` (current pack and Legacy 2), `opus-rest-papers-b.md` (Legacy 1) and `opus-rest-books.md` (textbooks). Each finding was checked against the source page (the arithmetic by hand) before the files were changed. This is an agent audit and its fixes, not an independent approval.

**Coverage, as the reports state it.**

| Report | Pages viewed as images |
|---|---|
| Current and Legacy 2 | C 1–9, Cm 1–15, L2 1–18, L2m 1–46 (all); every entry solved |
| Legacy 1 | L1 1–41, L1m 1–108 (all); every entry solved |
| Textbooks | C8 1–57, C9 1–32, Hodder print 217–288, Oxford print 779–799 and 802–814 (all supplied); all 570 rows re-solved |

With the focused round, Opus agents have now covered every supplied exam-pack and textbook page.

| Part | Blockers | Discrepancies |
|---|---|---|
| Current and Legacy 2 | 2 | 8 |
| Legacy 1 | 0 | 6 |
| Textbooks | 0 | 13 |
| **All** | **2** | **27** |

**Blocker 1: the 3D moment marking point refused a creditable method.** M2 said the reasoning mark requires **r** × **F**. The C-2 report also gives full marks for finding the angle by the scalar product and then |**r**||**F**| sin θ (magnitude only, kept exact). **Fixed** in catalogues M2 and roadmap §2.4.

**Blocker 2: the "line of action given" question was missing.** L1-10 and L2-27 give the line and ask for unknowns, but were listed as questions that ask for a resultant or line. **Fixed:** a new F-I shape in catalogues §5.1 (the family still has 17 entries) and D-LOA split into asked (9) and given (2).

**Main other fixes.**

| Area | Fix |
|---|---|
| M5, M6 | Density in a printed-answer integration is a current-pack requirement, not a Legacy 2 one; a printed answer may not be assumed to prove it; "before" needs a strict inequality |
| Themes and examples | E36 moved from T13 to T6; 51(b) in T3; 57(a), (b)(i) in T13 and T15; horizontal strips are accepted in L1-26(a) (S23); E62 added to roadmap §2.7; S10 examples; F-F and F-J wording; C-9(b) noted as a leaning rod |
| Exam records | Added defects: L1-14(c), 16(a), 43(a)(ii), 46(a) (scheme diagram draws friction the wrong way), reports on L1-2 and L1-44, L2-12(a)(i) (new D15). Notes added at L1-51(a) and L1-53(a); the L2-32 description corrected |
| Cases | H 11.1-2 and 11.1-3 ask for a centre of mass, not a balance point: moved from ME to AD (ME 15, AD 23, total still 570, recounted by script). Corrected C 8A-8, C 9D-1 (which side of A or B), H E11.5 (M is the midpoint of AB), H 11.1-10 |
| Textbook notes | Questions that need "uniform" without printing it are now listed for all three publishers; new defects at C8 p31 and O p811; one more near-repeat in Oxford |
| Locators and wording | Q-WF example ids; Hodder suspension teaching from H p251; S26 on H p287; the case-row count sentence in the roadmap |

**Not applied:** nothing.

**What was not reached:** Oxford print pp 800–801 (not supplied); publisher answers (none supplied); the specification and AS pages as images; the textbook side of the AQA reprint table (whether each matched entry is the same question in the book); a systematic search for repeats between the exam packs and the books. Within each report, statements that rest on a different source type were not rechecked there.

## Counted evidence pass

General statements about marking were replaced by counts of question parts. Every scheme and report page of the three packs was opened again. This pass is self-checked only; nobody has audited the new tables.

**Added.** `parts.csv` (290 parts, 969 marks, matching the exam records), `points.csv` (50 marking points, 1,053 verdicts) and the generated `counts.md`. The exam records, cases.md and books-notes.md were not changed.

**How a verdict was given.** "Gives" means the scheme or report credits it, or the scheme's own full-mark solution does exactly that (the note says so). "Refuses" means the scheme or report says a mark is lost; the note says how much. Anything else is "silent". A part that earns only a method mark is noted, not counted as full marks.

**Older rules that were wrong or too wide.**

| Old statement | What the pages show | Now |
|---|---|---|
| Where a standard result is to be derived, the booklet result earns nothing on the current paper (roadmap §2.7) | Only C-3(a) ties its method marks to an integral in words; no page says a quoted result scores nothing | [P04] |
| **F** × **r** loses the final reasoning mark (M2) | True of C-2 only. Ten parts refuse full marks, the loss runs from one mark to two or more, and all ten still give some marks | [P39], [P40] |
| Keep the density in a show or prove argument (roadmap §2.7, stated without the era) | Four current parts require it for the last mark; no legacy part does, and C-11(a) condones it | [P01], [P02] |
| Lamina integrals for a solid treated as simply wrong | C-7(a) still gives the method mark; L1-33(a) lost every mark | [P10] |
| "Before" needs a strict inequality (M6) | Three parts take a mark for equality in the final answer; five do not say; equality is accepted inside the working | [P25], [P26] |
| Accuracy instructions are enforced (M7) | Four parts refuse the last mark for extra figures, three accept them | [P24], [P48] |
| Units can be insisted on (M8) | One part, and it is an answer in N cm rather than a missing unit | [P50] |
| Other wording than "uniform" was accepted (M3) | Said for C-14(a) only | [P20] |
| Areas used for given masses listed only as an error | L1-18(b) condones it; L1-47(a) refuses it | [P13] |

**Maths conditions tightened.** S20 (hemispherical shell measured from the plane of the rim), S21 (f(x) ≥ 0), S25 (region reaches the x-axis), S30 (starts at rest and has not toppled).

**Still uncertain.**

- For most points the schemes are silent on many parts. Silence is not a refusal, and small totals (for example 1 of 9 or 1 of 10) should not be read as a trend.
- "Could arise in" is a judgement for each point (J), and so are the shared labels in `parts.csv`.
- The size of a loss is in the notes, not in the counts.
- Report comments printed for a whole Legacy 2 question were attached to the part they describe (J).
- L1-6 and L2-19 are counted although they are unusable as printed.

## Independent check of the counted evidence

A separate agent checked the counted pass against the source pages. This is an agent check and its fixes, not an approval by a person.

**Checked.** Every scheme and report page of the three packs read as text, with 76 of the 151 scheme pages (all 12 current ones, 42 Legacy 1, 22 Legacy 2, chosen where symbols, ticks or layout decide a verdict) also viewed as images; every question of the three packs read as text; every "gives" and "refuses" verdict and the "silent" lists of all points; every general statement in roadmap.md and catalogues.md §3 and §7.2 read for its maths; the specification wording; textbook page references for a sample of the conditions and warnings.

**Blockers found and fixed.**

| Where | Was | Now |
|---|---|---|
| Leaving out g [P29], roadmap §2.2 | "Loses a mark in 3 of 24" | L1-8(b) scores zero and L1-29(b) gives no mark at all without g: 4 of 24, with the size stated |
| A right answer from wrong working [P47], roadmap §2.8 and §4.1 | Not mentioned beside the "no working" counts | L1-1(c) gives no marks for the right angle from wrong distances; C-9(b)(iii) needs correct working |

**Verdicts changed.**

| Point | Change |
|---|---|
| P02 | C-16(a) gives (25 of 25) |
| P11 | L1-26(a) gives (2 of 7) |
| P21 | L1-15(b)(ii) and L1-47(b) silent: the centre of mass is printed there and only a ratio or subtraction slip is followed through (22 of 44) |
| P22 | C-3(b), L1-15(b)(ii), 35(c), 44(c), 45(b) refuse (11 of 32) |
| P23 | L1-1(c), L1-44(c) give (9 of 31) |
| P27 | C-14(c)(ii), L1-34(b)(ii) refuse (5 of 11) |
| P32 | L1-60(c) added, refuses (4 of 9) |
| P33 | L2-6(b)(ii) gives (16 of 39); the note is printed at the foot of the page before |
| P39 | L1-25(b)(i) loses one mark, not two; roadmap §2.4 now lists which parts lose one |

**Points added.** P51 (sine or cosine instead of tangent) and P52 (a decimal where an exact form is asked). Wording of P21 and P44 widened to match what their rows record.

**Not checked.** The remaining scheme pages as images; the context column of parts.csv (its other columns were read through once against the questions and reports, with no error found); the textbook question tables, family and demand-list counts, and most textbook page references, which earlier rounds covered; Oxford print pp 800–801 (not supplied).

## Final blocker audit: exam side

A third agent, which had not worked on the topic, tried to overturn every marking point and every general statement about the exams. This is an agent check and its fixes, not an approval by a person. A blocker here means a general statement that would make a teacher mark wrongly or build questions on a false picture.

**Coverage.** Every page of the three packs viewed as an image: questions (C 9, L1 41, L2 18), schemes and reports (Cm 15, L1m 108, L2m 46). Every one of the 52 points was tested against those pages for a part where the opposite verdict is true and for missing parts. The family tables, the demand lists (catalogues §6), the ladder count and the exam statements in roadmap.md, catalogues.md and guide.md were compared with the question pages.

**Blockers found and fixed.**

| Where | Was | Now |
|---|---|---|
| Integrals evaluated with no antiderivative [P09], roadmap §2.7 | "Credited in 1 of 29", and C-4(a)(i) said to need the integration shown | 9 of 29, four current: the schemes' own solutions do it. C-4(a)(i) is one of them, since its constant comes outside |
| Lamina integral for a solid [P10] | One part keeps the method mark, one loses all, eight do not say | 7 of 10 refuse the method mark: it is worded for the integral of xy² |
| Complementary angle [P22] | 21 of 32 "do not say" | 32 of 32 lose at least one mark: one is always for the angle asked |
| Accuracy when g = 9.8 is given, roadmap §4.1 | Only two-figure answers were counted, so three figures looked safe | C-15(b), the only current case, refuses three figures at the last mark [P53] |
| No working [P47] | "0 refuse" | C-9(b)(iii) refuses the last mark |
| Reversed inequality [P27] | 6 of 11 "do not say" | 11 of 11 lose at least the last mark |

**Other changes.**

| Point | Change |
|---|---|
| P21 | C-9(b)(iii) added; L1-36(c), L2-13(c), 26(c), 32(c) give the method mark (27 of 45) |
| P23 | 16 parts whose method mark is for using tangent now give (25 of 31) |
| P51 | Report comments on L2-5(c) and L2-13(c) noted; verdicts unchanged |
| Added | P53 (figures with g), P54 (rounded value carried on), P55 (no reason given), P56 (wrong position vector). These four list only parts where a page shows the case |
| Roadmap | "Do not say" is not permission; wrong contact forces in L1-19(c); leaving out g where the answer is a force; ≥ condoned in L1-19(d); unsimplified fraction in L1-13 |

**Held up.** Every other verdict count, the family tables, the demand lists and the ladder count. Nothing in them needed changing.

**Reading rule used (J).** "Use of tan" with a separate mark for the expression was read as giving the method mark to an inverted ratio. A final mark for a named angle or inequality was read as refusing the complement or the reversed inequality.

**Minor, not changed.** L2-23's second method prints +168r² in its last line where the question and first method have −168r². In parts.csv, L2-15 is labelled "applied force at a limit" although nothing is about to slip.

**Not checked.** Textbook claims, textbook page references and the maths of the conditions (a second auditor has those); the wording of each exam record row; Oxford print pp 800–801 (not supplied).

## Stated rulings apart from readings

Every give and refuse verdict (474 of 1109 rows) was checked again against its cited scheme or report page and labelled **stated** or **read**. This is an agent pass, not an approval by a person.

| | Stated | Read | Total |
|---|---:|---:|---:|
| Gives | 179 | 133 | 312 |
| Refuses | 84 | 78 | 162 |
| All | 263 | 211 | 474 |

The 635 silent rows keep their verdicts and were not reopened. No verdict changed direction.

**Rule used (J).** Stated: a guidance note (condone, accept, must see, special case), a printed alternative, a printed "ft" mark where only that earlier value can be followed through, or a report saying marks were earned or lost or calling the answer itself incorrect. Read: the scheme's own solution doing it, a mark worded for something else ("use of tan", "correct angle", "from correct working"), or a report that only calls it an error without saying what it cost.

**Changed most.** The complementary angle [P22] is 6 stated and 26 read. The general integral formulae [P07] are 7 stated and 17 read. Full marks without the density [P01] are stated in one part; the four current refusals are all stated. Quoting a standard centre of mass where only the position is needed [P05], and refusal of it in C-3(a) [P04], are readings only.

**Wording changed** in roadmap.md (opening note, §2 and §4), catalogues.md (§3 and §7.2) and guide.md, so that both kinds show. No blocker was found.

**Not checked.** Silent rows; parts.csv; the exam record rows; every textbook claim. Scheme text was read in full; pages were viewed as images only where the guidance is printed as a formula or diagram that decides the label.

## Codex audit (applied 27 Dec 2026; rechecked, no blocker)

Each finding was checked against the source pages before the change. No independent recheck of these edits has been made.

| ID | Result | Check and change |
|---|---|---|
| ME-B1 (blocker) | Applied | C9 p2–3, H p230–232 and O p782 viewed. S1 now gives F × perpendicular distance, or F r sin θ with r to a point on the line of action. WE9.1 checked: 15 × 10 × sin 30° = 15 × 5 = 75 N m; WE9.2: 4 × 10 × sin 60° unchanged. The same ambiguity clarified in the two books-notes rows that write Fd sin α and F l sin θ. Roadmap §2.1 already correct |
| ME-D1 | Applied | O p810 viewed: a graph is asked for each investigation; both added to O Expl-1 in cases.md. Marked by the book as beyond the exams; ME6 unchanged |
