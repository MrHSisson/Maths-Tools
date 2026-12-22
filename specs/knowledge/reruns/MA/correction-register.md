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
- **Discrepancies:** fixed, except one not recorded: the low-resolution formula in the L1-8 report, which may read 1/g for l/g.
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
