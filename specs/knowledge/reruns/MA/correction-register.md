# MA correction register

What the overview-first rebuild of 22 Dec 2026 changed against the first version (`guide.md` at commit 65c57f36). Self-checked; not an audit.

## A. Errors in the first version

| # | Was | Now | Checked against |
|---|---|---|---|
| R1 | Verified examples: "2C Q11 → (1, 1, 2)" | α = β = γ = 1 | C2 p19; recomputed (the bracket is already v₁² − v₀²) |
| R2 | "Writing 'a constant' for 'dimensionless' (C-5, C-9)" | the report that says this is on C-5 (and C-2(a)); C-9's is "[k] = 0" | Cm reports, pp12–13 |
| R3 | Generator families G1–G7, K-step "rules" and an outcome of "can safely support a generator" | removed: no generator or tool material in the Knowledge Base | Harry's standing instruction |
| R4 | Rayleigh drop and a dimensionless-group example as trial items | removed: invented, not from a source | |

## B. Missing from the first version

| # | Added | Where now |
|---|---|---|
| R5 | Cm C-19(a) prints density as MT⁻³ | catalogues §8.2 |
| R6 | C2 2B-5: dots on θ absent from the supplied page | §8.2 |
| R7 | C2 WE 2.10(c) stacked fraction; 2C-11(b) "v₂⁰" | §8.2 |
| R8 | H-8(iv) density in g cm⁻¹; H Ex 9.5(ii) wording | §8.2 |
| R9 | OA-9 letters, OA-12 weight, OB-9 "gravitational constant g" | §8.2 |
| R10 | C2 WE 2.10(b) claims independence of θ, against H p208 | §8.1 X1 |
| R11 | C2 2C-12 (2π) against C2 MP-12 (Mersenne); MP-18 constant not said to be dimensionless | §8.1 X2, X3 |
| R12 | How each scheme treats units in place of dimensions, entry by entry | §7.3 |
| R13 | A row for every example, exercise question and exam part | cases.md |

## C. Checked and unchanged
All 33 entries: the answers in [exam-record.md](exam-record.md) agree with the question and scheme pages viewed again. The totals by step (K1 9 parts / 10 marks, K2 4 / 15, K3 15 / 43, K4 17 / 65, K5 2 / 5) are unchanged.

## D. Audit, Sonnet round (22 Dec 2026)
Two fresh-context agents judged from page images. Reports: [agent-audit/sonnet-exam.md](agent-audit/sonnet-exam.md), [agent-audit/sonnet-books.md](agent-audit/sonnet-books.md).

| Part | Blockers | Discrepancies |
|---|---|---|
| Exam and specification | 1 | 21 |
| Textbooks | 0 | 10 |

- **Blocker, fixed:** the roadmap said two unknown powers still give three equations. With M absent or cancelling there are only two (C-6(b), C-9(b), C-19(b)).
- **Discrepancies:** fixed, except one not recorded: the low-resolution formula in the L1-8 report, which may read 1/g for l/g (settled in §F: it does).
- The exam auditor's re-solved answers agreed with all 33 entries; the textbook auditor's recomputed answers agreed with every textbook row of cases.md.
- This is not independent approval.

## E. Audit, Opus round (22 Dec 2026)
Run on the files as they stood before the Sonnet fixes (commit 3f8cd34a), with the same brief, so that only the model differed. Reports: [agent-audit/opus-exam.md](agent-audit/opus-exam.md), [agent-audit/opus-books.md](agent-audit/opus-books.md).

| Part | Blockers: Sonnet / Opus | Discrepancies: Sonnet / Opus |
|---|---|---|
| Exam and specification | 1 / 0 | 21 / 23 |
| Textbooks | 0 / 0 | 10 / 14 |

The Sonnet blocker (two unknown powers) was also found by the Opus textbook auditor, which graded it a discrepancy. Opus raised no blocker that Sonnet had missed.

Fixed from the Opus reports after the Sonnet fixes, having been checked against the page:
- the C-5 scheme condones "no units" for 2π; the C-16 method mark needs M, L and T;
- the units rule stated as general (C-7 report), with partial credit as what varies;
- "dimensional equation" was defined as the equation of powers; it is the formula rewritten in dimensions;
- a conflict between the books on finding units from dimensions (now X6);
- the condition of consistent units when using data (H p208);
- numerical and physical constants; "an angle has units but is dimensionless";
- the letters and mark labels in L1-8, volume flow rate being printed in L1m L1-9(b), cross-references, part letters in 2A-1, and further printed slips.

## F. Pre-merge pass (23 Dec 2026)
A self-check by one agent, not an audit and not independent approval.

**Checked.** Every marking, method, order, family and "all / only / usually" statement in the roadmap and catalogues, against all 33 questions, schemes and the 26 reports (page images of C, Cm, L1 and L1m). Textbook statements P1 to P14 and the §8.1 conflicts were checked against the C2, H and O pages they cite, by image for the main teaching pages and by the text layer for the rest. The textbook exercise answers were not recomputed again.

| # | Was | Now | Checked against |
|---|---|---|---|
| M1 | Predicted form always has a dimensionless constant (roadmap Stage 6, P8) | C-6(b) has a constant with dimensions; C-9(b), C-10(b), L1-10(b) print none; C-19 uses ∝ | C pp2–4, 7; L1 p4 |
| M2 | A zero power earns a mark only in C-19(a), L1-6, L1-8(a) (Stage 6, P14) | C-2(b) also has a separate mark, for a = 0 | Cm p2 |
| M3 | Marks "usually" go to an equation with "most dimensions right" | the requirement differs (two, three, or a correct expression); table by part, with implied marks, in §7.3 | Cm pp2–10; L1m pp3–9 |
| M4 | Any "show" part needs a stated conclusion, on the evidence of C-12 | true of judging consistency (C-12, L1-1, L1-2); "show the dimensions are …" parts need an argument that reaches them | Cm pp7, 8, 10; L1m pp2–3 |
| M5 | Units in place of dimensions "score nothing", as a general rule | printed in the C-7 report, but C-5, C-6(b), C-16 allow one method mark and C-17 all; most schemes print nothing | Cm pp3–5, 9, 12–13 |
| M6 | "No units" listed as an error without its exception in the roadmap | lost in C-2(a), condoned for 2π in C-5 | Cm pp3, 12 |
| M7 | Solving for unknown powers of a constant credited to the C-9 and C-16 reports only | also the L1-4 scheme's main solution; no one route is insisted on | L1m p4; Cm pp5, 13 |
| M8 | "Write the formula" as a standard last step | only L1-8(b) asks for it in the exam entries, and it needs k | C, L1; L1m p8 |
| M9 | F3 skill said to open F5 generally | it opens C-14, C-18, L1-7, L1-10 and C-9 (F6) | C, L1 |
| M10 | C-5 mark for "states" [2π] = 1 | "states or clearly uses" | Cm p3 |
| M11 | Stems "often" give units | counted: 8 of 33 entries | C, L1 |
| M12 | Smaller: ½ in C-16; L1-6 in E9 and as showing independence; C-9(b) and C-14(b) implied marks; report quantities in C-3, L1-3, L1-6, L1-7, L1-9, L1-11 | corrected or added | Cm, L1m reports |

**Logged items settled.**
- The L1-8 report formula (§D): enlarged to 400 dpi it prints a digit 1 over g. Now in catalogues §8.2.
- The optional note in the Opus exam report that L1-6 and L1-8 open with a zero-power "show": added to F4.
- The other findings in the four audit reports were compared with the files; no other one was found unapplied. One is not applied on purpose: MP-16 keeps its K5 tag in coverage.md, because it is the same question as L1-6, which has K4 and K5 (show β = 0).
- The app comparison (specs/ideas/mechanics-ma-generator-comparison.md) reported nothing wrong here. It noted that a consistency question could have the answer "no"; the record now says that no exam entry does, apart from the wrong options in C-20.

**Stays open.**
- Textbook answers: the supplied files print none, so they remain my own.
- How Oxford means "temperature" in 7.3A Q1(g): the book's answer was not supplied.
- Only the MA page of each specification was supplied.

## G. Final blocker audit: question style and method (23 Dec 2026)
One agent, working from page images. Marking was out of scope. It is not independent approval. A blocker here is a general statement that is categorically wrong, so that a teacher would build questions on a false picture or teach a wrong method.

**Coverage.**
- Viewed: all 11 question pages (C pp1-7, L1 pp1-4), all scheme and report pages (Cm pp2-14, L1m pp2-13), C2 pp3-25, H pp201-213 and O pp224-227.
- Tested against them: every statement in guide.md, roadmap.md and catalogues.md about question style or method, and the exam-record rows they rest on. The family counts and marks in catalogues §5 and §6 were added again by entry and by set (20 current, 64 marks; 13 Legacy 1, 74 marks), as were the counts of unknown powers, zero and fractional powers, entries giving units, and forms with a constant with dimensions, no constant or a proportion sign.
- The exam answers in the record were compared with the printed solutions; the printed slips are those already in catalogues §8.2.

**Blockers found: none**, in question style or in method.

**Small addition, not a blocker.** The style index in catalogues §4 gave only C-2(a) as an exam question on dimensionless quantities; C-9(a) also asks for it, and is now named.

**Not checked.** What earns or loses marks; the recomputed answers to the textbook exercises and the wording of textbook claims beyond question style and method (a second auditor's ground); C2 pp1-2, read from the text layer only; the coverage.md exercise map.

## Codex audit (applied 27 Dec 2026; rechecked, no blocker)

Each finding was checked against the source pages before the change. No independent recheck of these edits has been made.

| ID | Result | Check and change |
|---|---|---|
| MA-D1 | Applied | C p3, Cm pp5 and 13 viewed. The units exclusion is on C-9(a)'s method mark and C-9(b)'s B1; the report's zero-mark sentence sits under (a). Roadmap §units line and catalogues §7.3 now limit "no marks" to C-9(a) |
| MA-D2 | Applied | O p225 viewed: 7.3A Q12 asks for the dimensions and SI units of I. Catalogues styles row reworded. The cases.md row already states the demand correctly and is unchanged |
