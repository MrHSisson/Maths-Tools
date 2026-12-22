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

## G. What remains uncertain

- 123 exam entries and all textbook exercises have not been independently re-solved.
- Hodder and Oxford were checked by Codex at targeted points only. I re-viewed only a few pages of them in this pass (the opening pages of H5, H8 and O).
- The 109 S mappings, the working-step tags and the chain families are my classifications.
- Legacy 1 and Legacy 2 credit codes are incomplete (marks only or allocations only).
- The regenerated Q / MS locators come from the text layer, not from page images.
- The per-question first-listed step counts in catalogues §4.2 come from the historical lookup, whose per-question labels were checked only in samples.
