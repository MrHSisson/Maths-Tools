# MC correction register

Codex's independent audit of the first MC rerun: branch `codex/audit-mc-rerun`, commit `58f2ac82`, file `specs/knowledge/reruns/MC/audit-findings.md`, against baseline `e4e1d4f1`. Its verdict was "return for correction before generator use". This register records what I did with each finding on 22 Dec 2026. Audit line numbers refer to the baseline `guide.md`, which has since been replaced by [roadmap.md](roadmap.md) and [catalogues.md](catalogues.md) (the baseline stays in Git history).

Columns: audit location and finding | action taken | original source and page | verification | status. "Re-viewed" means I rendered the page and read the image; "re-read" means I read the text layer or printed report page; "recomputed" means a calculation here; "accepted" means I took the audit's finding without re-checking the page, and the claim concerned is no longer made.

Nothing here is an independent approval. No generator or tool is claimed ready.

## A. Audit verdict and what stands

| Audit finding | Action | Source | Verification | Status |
|---|---|---|---|---|
| Exercise counts stand: 51/51 Cambridge page images, 39 worked examples, 124 Cambridge exercise questions | none needed | C1, C5 | Codex image count; my own earlier two-way count agrees (coverage.md) | Confirmed, no change |
| 15 entries, 37 parts independently solved; all numerical endpoints agree | none needed; the 123 other entries remain checked by me alone, stated in catalogues §9 | exam packs | Codex solutions | Confirmed |
| 10 of 52 report observations compared; all supported; the L2-11 wording unclear | L2-11 wording corrected in the Record and catalogues E67 | L2m62 | re-read report page | Fixed |
| Not covered by the audit: 123 entries not re-solved, textbook exercises not re-solved, S mappings not recounted | stated as limits in catalogues §9 and roadmap | — | — | Open limit |

## B. Cambridge evidence (audit §1)

| Audit finding | Action | Source and page | Verification | Status |
|---|---|---|---|---|
| OCR losses in C1 pp1–23 and C5 pp1–28 (powers, graphs, diagrams, options) | The catalogues do not depend on OCR numbers; values taken from the audit's image check are marked "Codex image audit". Four pages re-viewed | C1 p15; C5 pp5, 12, 19 | Re-viewed (4 pages); remaining pages accepted from the audit | Partly re-viewed |
| C1 WE 1.15 prints 25 kW for 5.0 s then uses 250 000 W; correct work 125 kJ not 1250 kJ | Stated in catalogues §8.2 and FM7 | C1 p15 | Re-viewed: the printed example reads "250 000 × 5 = 1 250 000 J or 1250 kJ" against "25 kW" | Confirmed and fixed |
| C5 WE 5.11(b) prints 8.8g (mass 0.8 kg) and a completed square 0.110 − (x + 0.08)²; correct 0.11025 − 122.5(x − 0.08)² | Stated in §8.2 | C5 p12 | Re-viewed the printed working; the printed quadratic 0.4v² + 0.8624 − 7.84x + 49x² = 0.5929 gives v² = 0.11025 − 122.5(x − 0.08)² | Confirmed and fixed |
| C5 WE 5.17(b) penultimate force omits friction | Stated in §8.2 | C5 p19 | Re-viewed: "T − 2.1g sin30° = 29 N" then F subtracted in the next line | Confirmed and fixed |
| C5 5A Q7 infeasible from rest | Stated in §8.2 (formal root exercise only) | C5 p5 | Re-viewed the question; recomputed: net work 5X − 4X² + 2X³/3 is zero at X = 3 − √1.5 = 1.775 | Confirmed and fixed |

## C. Exam record (audit §2)

| Audit finding | Action | Source and page | Verification | Status |
|---|---|---|---|---|
| L1-33(b) omits the requested final KE; (c) omits the assumption | Added final KE ≈ 9580 J (scheme accepts 9583), the (c) assumption, and that smoothness was given | L1 p16; L1m48; report L1m68 | Recomputed 247.5 + 539 × 20cos30° = 9583.3 J; re-read the report | Fixed |
| L1-25 13/34, L1-33 16/40, L1-34 16/41 wrong | Replaced by 13/36, 16/48, 17/49 | L1 pp13, 16, 17; L1m pp36, 48, 49 | Regenerated from the text layer; agrees with the audit | Fixed |
| C-9 and L1-18 scheme ranges incomplete; no uniform offset | Now C-9 4/5–6 and L1-18 9/23–24 | Cm5–6; L1m23–24 | As above | Fixed |
| Systematic check of all 138 locators | Q / MS regenerated for all 138 from the text layer of each pack. 43 of the 98 rows that had values start on a different page now; Legacy 2 gets the column | all six packs | Script: first page carrying the question number, run-on from the text before the next number. Not checked against every page image | Fixed, with a stated limit |
| C-16 note "by about the jumper's height" goes beyond the scheme | Deleted | C-16, Cm11 | Recomputed: dL/dh = −2L/(80 + L) = −0.67 at h = 0, so the effect depends on posture and geometry | Fixed |
| L2-7 prints 2+3+3+2, not 2+4+… | Corrected | L2 p3 | Re-read the question page | Fixed |
| C-42: question and scheme call the last part (b)(ii), the report calls it (c) | Both labels kept | C p19; Cm28; Cm46 | Re-read all three | Fixed |
| L2-11: initial store means the elastic energy at release in (c)(i); both-roots advice belongs to (c)(ii) | Reworded | L2m62 | Re-read | Fixed |
| L1-44: report calls the part (c), print has (b)(iv) | Both labels kept | L1m70; L1 p21 | Re-read the report; parts recorded as (a)3 (b)(i)2 (ii)2 (iii)7 (iv)2 | Fixed |

## D. Boundaries and classification (audit §3)

These are judgements. They are my groupings (catalogues §6) and not printed facts. I keep them separate from the errors above.

| Audit point | Action | Status |
|---|---|---|
| K3a and K3b stay separately assessable; both can apply in one part; add K3a to C-7(b) and C-11(d) | K3a added to C-7 and C-11 in the Record. K3a now 29 entries | Done |
| Make K6 a part-level layer with flags for model choice, proof and contextual conclusion; examples C-9(c)(iii), C-16(b), L1-33(c), L2-7(d); a proof such as L1-3(a) still needs K1 | Catalogues §6 states K6 is part-level. The three flags are not tabulated entry by entry: model choice (C-6(b)(iii), C-9(c)(iii), C-16(b), L1-27(d), L1-33(c), L2-7(d)), proof ("show that" and proofs: C-9(b), C-20(b), C-49, L1-3(a), L1-20(a), L1-42(a), L1-44(a)), contextual conclusion (C-20, C-42, C-48(c)) | Done in part |
| Separate K1 projection from accumulation, and K4 average from instantaneous power; K5 only when drive or resistance must be inferred or balanced (L2-3 needs K5; L1-8 is Hooke plus damping, not engine drive) | Noted in catalogues §6. The Steps column was not re-split; L1-8 sits in family F15 | Done in part |
| Graph construction needs its own flag (L2-15(a)(ii)) | Noted here; the Record row for L2-15 records the sketch | Noted |
| D11 over-excludes calculus; C-31 needs variable-force work in MC | D11 dropped; roadmap §5 says C-31 needs variable work in MC | Done |
| D4: zero tension work only for perpendicular motion (C1 WE 1.12 shows tension doing work); D2: H5 WE 5.18 is PDF 26, derivation begins 25; D6: H5 5.1 ends at Q9; the water problem is 5.2 Q13; D8: series and parallel are Q5, Q4 a strap | The decision table D1–D11 is removed. Corrected locators are used in catalogues §1 and §3 | Done |

## E. Claim ledger (audit §4), by baseline line

The baseline guide's Part 2 and later parts are replaced rather than patched, because most wrong claims were rules and generalisations that the catalogues do not make. "Removed" means the claim is no longer made anywhere. "Rewritten from print" means the replacement is in the catalogue row named.

| Baseline lines and audit status | Action | Status |
|---|---|---|
| 48–52 K1 facts: W for "resultant magnitude × distance" and for "positive work by restoring tension"; U for assigning H5 Q15 an A-level flag | Removed. Work against the restoring tension is stated in catalogues §8.3; A-level flags only where the page prints them (coverage.md) | Fixed |
| 54: W for O 7.1A Q14–15 as work, O 7.1B Q19 as oblique, Q27 as specifying the angle | Removed; no such claim in the catalogues | Fixed |
| 56: M1/A1 universal | Removed; credit patterns are given per entry only | Fixed |
| 58: U for unspecified reaction attribution and "force × time"; C for C-25, L1-25, C-24, C-40 | Reports rewritten from the printed pages (E22, E28, E29, E30, E54) | Fixed |
| 60: W for bare ∫ v dv/dx | Removed | Fixed |
| 70: W for grouping C-9 and L1-33 as resisted slopes | Not grouped: C-9 sits with L2-13 (catalogues §5.2); L1-33 is a smooth slide and sits with the gravity-only family F2 | Fixed |
| 73–77: W for unconditional reversal of work sign; U for C-42 and L1-39 as "positive" inaccessible endpoint energy | Removed | Fixed |
| 79: W that C-9 needs specifically 5.102… | Replaced by the report's text: a rearrangement or a decimal of at least three figures (E10, C-9 and C-20 reports) | Fixed |
| 81: W conflating smoothness and no air resistance | Kept apart: assumptions already in the stem score nothing (E26, E59) | Fixed |
| 93: W for calling C-26 and L2-4 strings; W for a homogeneous "two strings at an angle" list | Removed. C-26 is a compressed spring; L2-4 two blocks on a spring | Fixed |
| 95: W C-1 written as one mark (Cm2 shows two); W for tension alone against friction in C-54 | C-1 is a two-mark item (family F6). The C-54 statics comparison is in the Record row | Fixed |
| 97: W for grouping L1-24 and L2-31 as substituting length for extension | Rewritten: L1-24(c) distance versus extension (E53); L2-31 using L − 2 for GPE (E79) | Fixed |
| 103–105: W for "stays stretched unless … natural length" | Rewritten: extension is max(0, length − natural length) at each stage (catalogues §8.3) | Fixed |
| 107: W for tension against friction alone | Removed; the full force comparison is in the C-54 Record row | Fixed |
| 109: W for C-8 and C-43 as elastic-release items; W for C-27 as rough; W for L1-6(c) | C-8 and C-43 are one-mark stored-energy items (F1); C-27 is on a smooth slope (F8); L1-6 sits in F7 and its stages are in the Record row | Fixed |
| 111: U for "lead item" and the 2–7 marks bound | Removed | Fixed |
| 113: W for the L1-12 attribution; U for "½λx/l" as an observed error | Rewritten from L1m65 (E46); the formula claim removed | Fixed |
| 127: W for a strict filing rule putting K4 only in short items | Removed; counts come from the Record (catalogues §6) | Fixed |
| 129–131: C for the four report attributions; U for MA ownership of fluid flow | Kept as printed (E23, E27, E3, E39); the ownership claim removed | Fixed |
| 138–147 K5: W as a universal slope quadratic (only R = kv gives that form); W for C-21 constant resistance (it is 25v); W for C-15(b)(ii) asking maximum speed; W for changed power at constant resistance for C-15 and C-38; U for a common code sequence, a universal units rule, "most commonly lost"; U for Cm43 saying the same drive | All removed. The new text says only what the reports print (E12, E18) | Fixed |
| 151–155, 157, 159–161, 163 K6: W as unconditional requirements; W for C-42(c); U for "usually" and "closes most"; recount: 30 K6-tagged entries; 53 entries carry more than one tag | The requirements are not stated as rules; both C-42 labels are kept; the counts are in catalogues §6 (K6 30, 53 multi-tag entries) | Fixed |
| 168–184 Part 2c (extension decisions): mixed C and W (range of Q2–5; W for including H8 Q8; W for (x₀ − s)² past slack; W for the hanging-spring sign convention applied to Q6; the inverse-square interval label; the "only if" claim about zero work; the series-and-parallel line, the pump line, and others) | Part 2c is removed in full. It was derived material, not extraction. The printed defect in H8 Q9 is kept (§8.2) | Removed |
| 188–199 Part 2b (generator families): U for a blanket convention for g (C-6 uses 9.81, C-17 uses 10); W on the rough-release total travel versus distance beyond slack; W for C-9 and C-42 as rest-to-rest slides | Part 2b is removed in full, as are all generator rows and rules. The two distances are stated correctly in catalogues §8.3 (C-3(c) 1.5 m beyond slack, L2-12(c) 0.5 m) | Removed |
| 247–255 repeat table: W for L1-1, L1-13, L1-27 as "ground", L1-4, L1-33, C-9 as resisted slides, L2-14 as a string, collective "exact repeats" heading; C-9 moves with L2-13 | Rewritten as catalogues §5.2: "speed at a second level", exact repeats named only where the audit confirms them, partial duplicates described separately | Fixed |

## F. Disputed findings

None. I did not find an audit finding that I could show was wrong. Where an audit item concerned a claim I no longer make, I recorded the claim as removed instead of repairing it.

## G. What remains uncertain (as it stood after the first audit; the current list is in §K)

- 123 exam entries and all textbook exercises have not been independently re-solved.
- Hodder and Oxford were checked by Codex at targeted points only. I re-viewed only a few pages of them in this pass (the opening pages of H5, H8 and O).
- The 109 S mappings, the working-step tags and the chain families are my classifications.
- Legacy 1 and Legacy 2 credit codes are incomplete (marks only or allocations only).
- The regenerated Q / MS locators come from the text layer, not from page images.
- The per-question first-listed step counts in catalogues §4.2 come from the historical lookup, whose per-question labels were checked only in samples.

## H. Second audit (Codex, commit `c98264c8`, `audit-findings.md`), one row per finding

Codex's second review returned the rerun for correction (17 criteria fail, one cannot be told). It fails a criterion on any defect, with no severity levels, so the verdict is wider than the damage. I graded each finding by its effect on deployment (the rule in [audit-criteria.md](../audit-criteria.md), addendum): a **blocker** would change what is built or what a question may ask; a **discrepancy** would not. In the table, grade A is a blocker. Grades B and C are discrepancies: B is a misreading of what a book or report says, C a tidy-up. Under that rule the remaining open rows are all discrepancies, none is a blocker. "Verified" means I re-read the page or scheme image or recomputed on 22 Dec 2026. Nothing here is independent approval.

| Audit finding | Grade | Action | Verification | Status |
|---|---|---|---|---|
| Record L2-18: part marks 2+4+3, not 2+3+4 | A | Corrected in exam-record | Question page text layer: (a)2 (b)4 (c)3 | Fixed |
| Record L1-33(b): "PE gained" | A | Reworded: PE is lost on the descent and becomes kinetic energy; 247.5 + 9335.7 ≈ 9580 J | Scheme text layer L1m48 | Fixed |
| Record C-17(c), C-18(a), C-30 credit sequences | C | C-18(a) corrected to B1 B1 M1 R1 (verified on the scheme text). C-17(c) and C-30 sequences not changed: credit codes are outside this pass (Harry, 22 Dec: nothing can be done about the credit codes) | C-18 scheme text | C-18 fixed; others deferred |
| Record C-16, C-17(a), C-31, C-50 working versus final precision | C | Not changed | — | Closed 23 Dec (§K) |
| Written responses missing: C-12(b), C-18(b), C-22(d), C-27(c), C-42(b)(ii) | A/B | Added to each Record row | Scheme and report text read for C-12, C-18, C-22, C-27, C-42 | Fixed |
| L2-15(a)(ii) graph shape and axes; L2-19(a), L2-20(b)(ii), L2-24(a) force diagrams | B | Not yet added | — | Fixed 23 Dec (§K) |
| §8.2: printed 43/55 = 3.44 (C-9(c)(ii)), 30 × 40 = 120 (C-50(a)) | C | Added as printed defects | Page image Cm p6; Cm text layer for C-50 | Fixed |
| §8.2: C-51 √3.6 significant figures | C | Not changed (marking instruction kept as printed) | — | Closed 23 Dec (§K): the scheme accepts only 2 or 2.0 |
| §8.2: L2-20(b)(i) loses the ½ on mu² | A | Added to §8.2 and the Record row | Scheme image L2m p26 | Fixed |
| FM15 / §8.3: friction loss ignored kinetic energy where the body is still moving (L2-12(c)) | A | §8.3 note replaced by the full energy equation, with the at-rest case as a special case; FM15 row states KE stays on both sides | Recomputed L2-12(c): 50.7 − 3.528 = 47.172 J, v = 6.87 | Fixed |
| FM17: momentum for O 7.2B Q6 and Q11 | A | Rewritten: total momentum conserved; equal and opposite only from rest (Q6); Q11 has total momentum m₁u and equal velocities at maximum extension | O pp222–223 page images | Fixed |
| FM12, FM13, C-3: Hooke's law and T = mg conditions | A | Conditions added (extension, slack string, spring compression, T = mg only for a body hanging at rest) | O/H8 vocabulary page p176 | Fixed |
| FM16: C5 WE 5.10 is not a maximum-speed example | B | Reference changed to WE 5.11(b) | C5 PDF11 text | Fixed |
| FM18: static friction at most μR (C-54) | A | FM18 row rewritten | Record C-54: 4.8 N needed, 10.184 N limit | Fixed |
| FM1–3, FM6–9: conditions on work, h from a datum, H5 p92 does not give mgh | A/B | FM2 states the component along the displacement; FM6 now cites H5 printed p100 (page image) and notes p92 gives kinetic energy and momentum; FM8 variants reassigned (C-4 force from power; C-23 power; C-47 speed) | H5 PDF10, O p207 images; Record rows | Fixed |
| FM8, FM10, FM11: unknown reassigned, k source corrected | B | FM8 and FM10 variants rewritten (C-38, L2-34: k from a resistance at a speed; C-50, L2-5: k supplied) | Question text for C-38, C-50, L2-3, L2-34 | Fixed |
| FM11 pump references (C1 WE 1.16 "8 m per minute"; O p214 Q13–14) | B | Not yet changed | — | Fixed 23 Dec (§K) |
| FM14, E40, roadmap proof advice | B | Rewritten: integral with limits for L1-3, L1-20; L1-42, L1-44 also credit a justified area; O Q7 asks the same result | Scheme text L1m58, L1m61 and the reports | Fixed |
| §1 H5 sequence and page ranges | B | Rewritten: potential energy at printed p100, two-dimensional work at p104, power at p108, variable force from p111 | H5 PDF10–21 page images | Fixed |
| §1 H8 sequence (multiple springs p182, elastic energy p188, vertical motion pp193–194, calculus p195) | B | Rewritten; p182, p188, p194 header viewed. The start of the calculus section (p195) is stated as the audit's and not re-viewed | H8 PDF8, 14, 17, b-3 images | Fixed (p195 viewed 23 Dec) |
| §4.1 O: Full A Level boundary, AS variable work, "by/against" paraphrase | B | Boundary now Example 1(c) only; the book's own by/against wording quoted | O pp206–207 images | Fixed |
| §4.1 C1 WE 1.16 throughput and head | B | Not yet changed | — | Fixed (§I) |
| §4, §7 individual coverage of H5, H8, O worked examples; C5 PDF10 warning | B | Not yet added | — | Fixed (§4.1a; the C5 p10 warning 23 Dec, §K) |
| Report rows E10, E15, E18, E24, E40/43, E55, E65, E67/74/79, E73 and the cross references (E80, E68, E27, E20) | B | Not yet changed | — | Fixed 23 Dec (§K) |
| Five historical observations not represented (C-4, C-5, C-8, C-47, L2-2); E-row from L2m61 | B | Not yet mapped | — | Fixed 23 Dec (E84–E102, §K) |
| Roadmap and catalogue anchors, (J) labels, frequency words | C | Frequency words in the roadmap replaced with entries or removed; the K-tags paragraph states they are not a count of every operation. Anchors and (J) labels on the remaining synthesis sentences not yet added | — | Partly fixed |
| Legend "did not re-view" and coverage on L2-20 contradict | C | Coverage L2-20 bullet rewritten (re-read on the image). Catalogue legend rewritten to separate who first found a point from who later re-viewed it | L2m image p26 | Fixed |
| F2 (two assumptions), F4 (C-25 only), F8 (C-11, C-36), F11–12 (slopes), F14 (not one sequence), F15 (L1-40 separate) | B | Descriptions rewritten; counts unchanged | Record rows | Fixed |
| K-tag conventions (K3a/K3b, K6 part-level, dominant step or every operation) | C | Stated in catalogues §6 that tags are my judgement, not a count; no recount | — | Fixed; recounted 23 Dec (§K) |
| §4.2 first-listed step precedence; S descriptions cut to prefixes; obsolete S references | C | Not yet changed | — | Fixed 23 Dec (§K) |
| Correction register: individual keys for earlier findings (area-proof distinction, E10, graph detail) | C | This section lists each second-audit finding on its own row; the earlier grouped rows in A–E are kept for history | — | Partly fixed |

Open items after that pass (closed since, see §K): the rows marked Open or Partly fixed above. None changes a formula or a worked answer. The audit's own limits stand (it did not re-solve the 267 exercises or the 109 S classifications).

## I. Agent audit, Sonnet round (22 Dec 2026)

Three fresh-context agents audited MC against the sources with the blocker / discrepancy rule. Their reports are in [agent-audit/](agent-audit/). This is an agent audit, not independent approval. Opus round: pending (to be run only once this round has no blockers; if the launch is refused it waits for Harry).

**Formulas agent** (`agent-audit/formulas.md`): 2 blockers, 15 discrepancies. Both blockers fixed: B1 the list of resistance laws (Oxford 7.1B Q15–Q17 on printed pp214–215, which I re-viewed myself; the agent had put Q16 on p214, it is p215) and B2 the missing condition on mgh (Hodder 5 Example 5.18, GPE = −GMm/r). Discrepancies fixed: kv entry list, C-15 reversed order, downhill steady speed, "light" in FM12, FM3 and FM7 conditions, FM13 and FM16 anchors, H8 Ex 8.2 rules, FM15 lists, C-39 in FM5, C1 WE 1.16 wording. Not changed: by/against remark placement (body text, trivial); H5 p104 and p108 citation for FM2 and FM8 (added to §1 sequence earlier).

The agent did not view most Hodder pages, Oxford pages 1, 4–10 and 13–18, or build a case table from every worked example, so the formulas layer is audited at the points it names and not exhaustively. The Opus round and the structure agent cover part of that.

**Exam-record agent** (`agent-audit/examrecord.md`): re-solved all 138 entries, 0 blockers, 9 discrepancies. Fixed: L1-26 codes, L1-8(b) wording, L2-17(iii) 43.3°, the repeat-families note, C-9 and C-50 printed slips in their rows, L1-4 1274 J, C-3 wording. Deferred (credit codes, as Harry said): C-17(c) and C-30 sequences. Still open (minor): working versus final precision in C-16, C-17(a), C-31; C-51 v = 2.0; L2-15 graph and L2-19, L2-20, L2-24 diagrams not described. The agent did not view the diagrams for C-3, C-17, C-18, C-22, C-42, C-44, C-46, C-53 or most legacy scheme images.

**Structure agent** (`agent-audit/structure.md`): 2 blockers, both fixed: B1 the unindexed Hodder 5, Hodder 8 and Oxford worked examples (now catalogues §4.1a, extracted by a second agent from the page images; I spot-checked p105 and p206–207 myself, and corrected the extraction's claim that Example 5.11 never resolves a force, since it resolves the weight along the slope), and B2 the missing Hodder 5 A-level panels (p104, p111, recorded in coverage.md and §4.1a with the note that the book's flags are incomplete). Fixed discrepancies: F14 placement, F9 recurrence, the Oxford p206 panel boundary. Open discrepancies from that report: L1-31 family fit, K-tag fit notes, Cambridge A badges, six individual exercise classifications, Oxford PDF offset (recorded in §4.1a), exercise listing order in §1, the undocumented §4.2 precedence rule.

**State after the Sonnet round:** blockers found 4 (formulas 2, structure 2, exam record 0), all fixed. Open items are discrepancies. Next: the Opus round, which is pending and runs only if the launch is accepted; MC is marked agent-audited (Sonnet) with no independent approval.


### J. Opus round (22 Dec 2026, fresh agents that did not read the Sonnet reports)

Reports: [opus-examrecord.md](agent-audit/opus-examrecord.md) and [opus-formulas.md](agent-audit/opus-formulas.md); the structure report (opus-structure) is still to come.

- **Exam record:** 0 blockers, 15 discrepancies (credit codes C-30, C-17(c), L1-11(b)(i); 1 s.f. answers C-17(a), C-44; C-46(b) alternative conclusion; L2-15(a)(ii) graph shape; six printed scheme slips and the L2-28 question misprint; two step labels). All fixed in exam-record.md and catalogues §8.2; the notes on step tags (K2 on C-28, L1-18, L1-20, L1-42, L1-44) are left to the structure round.
- **Formulas:** 4 blockers, all checked on the page images by me and fixed: B1 power of an angled force (P = Fv cosθ, A-level, H5 p111 and O 7.1A Q14–15) was missing from FM8 and Stage 5; B2 Cambridge WE 1.17–1.19 are all level road and WE 1.19 has resistance k v^(1/2), missing from FM10 and Stage 6, with the slope form anchored to C5 WE 5.19–5.20, H5 Example 5.15 and O Example 6; B3 C1 MP1 Q17 is a speed–time graph, not force–distance; B4 only O Example 1(c), not (b), is flagged "Full A Level". Printed defects from this round (C5 WE 5.10(b) 37 should be 27.4, and others) are in §8.2.
- **Formulas, discrepancies still open:** D5–D12 and D15–D25 of the report (condition wording on FM1, FM2, FM7, FM12, FM13 and FM14; FM6 and FM11 anchors; section 1 and 4.1a locator and description slips; FM18 anchor). None would change what is built.

Both rounds are agent audits, not independent approval.
- **Structure (Opus, `agent-audit/opus-structure.md`):** 1 borderline blocker, fixed: F8 was written as a quadratic-in-the-extension chain, but 8 of its 19 entries need none (4 of the 7 current-paper ones); catalogues §5 now has F8a, F8b, F8c and the roadmap line says so. Open discrepancies (32): L1-39 is on a 30° slope and may belong in F8 (family sizes would change to F7 11, F8 20); L2-34 and L2-40 may swap between F11 and F12; step tags L1-8 (K3a), L1-40 and L2-3 (K5); six roadmap error citations (E25, E27, E41, E46, E68, E80) and "constant-acceleration equations score nothing" being too general; C5 5D Q7 has inconsistent data (do not copy it); Cambridge A-level badges not recorded; no error row from L2m p61; 53 of 109 S descriptions are cut off. None would change what is built beyond the F8 wording.

MC state after the Sonnet and Opus rounds: all blockers fixed; agent-audited on Sonnet and Opus, no independent approval.

## K. Pre-merge pass (23 Dec 2026)

A self-check by one agent. It is not an audit and not independent approval.

**Checked.** Every statement in the roadmap and catalogues about marking, a required method, an order of steps, a family, a "usually / never / only" or a scope, against all 138 questions, the three schemes and the 24 report pages. All question, scheme and report text was read; all 24 report pages and the scheme pages behind the rules in catalogues §7.3 were viewed as images. The textbook pages behind each logged textbook finding were viewed too. Textbook exercises were not solved again.

| # | Was | Now | Checked against |
|---|---|---|---|
| N1 | Constant-acceleration equations "score nothing" where energy is involved (roadmap Stage 3 and §4, FM5, E73) | True of some entries only. It is a credited alternative in at least ten, including one whose stem names energy (L1-21(b)). Table in §7.3 | Cm pp16, 29, 41, 46; L1m pp29, 40, 55, 64, 67; L2m pp16, 19, 23, 26, 28–30, 39–41, 49, 61, 63 |
| N2 | C-15(c): commenting on the resistances listed as an error (E18) | Removed. The scheme credits it and the report calls such comments the majority of the valid ones | Cm pp10, 43 |
| N3 | Taking the larger root because x > 22 listed as an error (E55) | Reversed: that reason is needed for full credit | L1m pp38, 67 |
| N4 | L1-41, L1-43: printed value given as 80 000 (E65) | The printed value is 100 000; 80 000 was the students' figure | L1m p69 |
| N5 | Energy "cannot settle" C-11(d) (Stage 7, E15) | A few energy and SHM arguments were credited; comparing forces is the direct way | Cm p42 |
| N6 | "Fully justify" means stating drive = resistance (Stage 6, C-10, C-41) | Zero acceleration is accepted as well in C-10 and C-21 | Cm pp7, 14, 27, 44 |
| N7 | "Resistance forces" is never good enough for air resistance (Stage 9) | Refused in C-6(b)(iii) and L1-27(d), accepted in L2-7(d) and L2-10(b)(iii) | Cm p4; L1m p40; L2m pp8, 12 |
| N8 | "Determine" needs a reflection on the assumptions (E32, Stage 9) | The report says "very likely"; four entries need only a comparison and a conclusion | Cm pp31–33, 39, 46; L2m p22 |
| N9 | One rule for "show that" (§2, roadmap §4) | Requirements listed by entry | Cm pp2, 6, 14, 15, 28, 39; L1m pp66, 68 |
| N10 | E40 and FM14: the area under the line marked down in the elastic proof | Credited in L1-42 and L1-44; the unjustified "maximum force × half the distance" is what was refused | L1m pp58, 61, 69–70 |
| N11 | E66, E67: excluding x = 0 and showing both roots treated as required | The L1-44 scheme prints "not required"; L2-11(c)(ii) gives 2 of 3 for the right answer alone | L1m p62; L2m p14 |
| N12 | Typical orders for F2 to F5, F7, F9 to F13, F15 left out members | Rewritten with the other shapes named | C, L1, L2 |
| N13 | L1-39 filed as horizontal (F7) | It is on a 30° slope: F8b. F7 is 11, F8 is 20. L2-34 and L2-40 change places between F12 and F11 | L1 p19; L2 pp17–20 |
| N14 | Step tags uneven | One rule for K2 and one for K6 applied to all entries. K2 84, K3a 30, K3b 43, K4 3, K5 28, K6 46; 74 entries have more than one tag | exam-record.md |
| N15 | "Every exam stem says light" (FM12) | Many do, not all | C, L1, L2 |
| N16 | Other conditions: O p207 limits average power to a constant force; parallel stiffnesses always add | Only C1 KP 1.7 has that condition; equal natural lengths are needed | C1 p15; O p207; C5 p9 |

**Logged findings applied.** From `opus-formulas.md`: D5 to D25. From `opus-structure.md`: 1 to 32, except that the mislabels in item 6 of the list below stay in the counts. That includes 19 new error rows (E84 to E102, so 103 rows), 53 S descriptions restored from the corpus file, the Cambridge A-level badges (coverage.md), the impossible data in C5 5D Q7, the exercise order in §1 and the six wrong error citations in the roadmap. From §H: the rows now marked fixed or closed. From §I and §J: the final accuracy of C-17(a), C-31 and C-51, and the force diagrams for L2-19, L2-20 and L2-24, which are now in the Record.

**Stays open.**
1. Textbook answers: the chapter files supplied have none, so there is no publisher check.
2. Legacy credit codes are incomplete, by an earlier decision to leave them.
3. All 138 entries have been solved again by later auditors, but with this Record available. A blind check has not been done.
4. The S-to-step mapping, the step tags and the families are judgements.
5. Paper identities and dates are not confirmed.
6. Nine exercise questions are labelled wrongly in the historical lookup. That file is history and is not edited, so the §4.2 counts keep them, with a note beside the table.
7. The L2-24 scheme page is defective, so its mark codes and the required diagram are not known from print.

## L. Final blocker audit: question style and method (23 Dec 2026)

A blocker here is a general statement that is categorically wrong, so that questions would be built on a false picture or a wrong method taught. Marking was out of scope. This is a check by the building side, not an independent approval.

**Coverage.** Every exam question page was viewed as an image: current pp1–25, Legacy 1 pp1–21, Legacy 2 pp1–20, all 138 entries. Every mark scheme page was viewed for method: current pp2–39, Legacy 1 pp2–62, Legacy 2 pp2–60. Every general statement on question style and method in guide.md, roadmap.md and catalogues.md was tested against these: the stages, FM1 to FM16, the families and their order, repeats, the step tags, the stems that name energy, and where constant acceleration is refused or credited. The s-register.md rows were read for general claims. A script recounted the family sizes, the step tags (74 entries have more than one) and the marks of every entry in the Record: all agree with the lists and the papers.

**Blockers: two, both question style, both fixed. No wrong method was found.**

| Statement | What was wrong | Now |
|---|---|---|
| Catalogues §6: power is "itself asked" only in C-2, C-28, L1-18 | A power is asked for in 19 entries; in C-28 it is given. The low K4 count is a filing choice, not a sign that power is rare | The 19 are listed and the filing rule stated |
| Catalogues FM13: "the exam case" of energy in a compressed spring is C-29 | C-36, L2-18 and L2-4(c) also use it, in long questions | All four named |

**Corrected, not blockers.**
- L2-9 was filed as starting on a slope. Part (a) is on a horizontal road and only (b) is on the slope, so it moves from F12 to F11: F11 is 19, F12 is 5. This replaces the F11 and F12 sizes in earlier sections.
- §5.1 F7: L2-12 as well as L2-23 asks for a speed while the string is still stretched.
- FM9 gains L1-5; §5.2 gains three near-repeat pairs.

**Left as it is.** L2-15 carries the K6 tag, but its nearest part is a speed–time sketch, which the K6 rule does not clearly cover. The tags are judgements.

**Not checked here.** The examiner report pages were not read again. Marking statements, textbook statements and the mathematics of the formulas were left to the other audits.

## Codex audit (applied 27 Dec 2026; rechecked, no blocker)

The audit of the Decision and Mechanics folders against main 2af7739e. Each finding was checked against the source pages before the change. No independent recheck of these edits has been made.

| ID | Result | Check and change |
|---|---|---|
| MC-D1 | Applied | Cm pp7, 14, 23, 27 viewed (C-10, C-21, C-35, C-41). C-10 and C-21 accept zero acceleration or drive = resistance; C-35 asks for maximum power at maximum speed with balanced forces, or equivalent; C-41 asks for drive = resistance at maximum speed or zero acceleration. The chain 15 note and roadmap stage 6 now say so |

After the fresh check of the Codex fixes (27 Dec 2026), its optional wording suggestions were applied; these small edits are not rechecked.
