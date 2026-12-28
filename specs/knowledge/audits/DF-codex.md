# DF independent audit — partial

**Verification against main 125d395b.** No outstanding blocker confirmed in this pass. Coverage remains partial.

Locations are relative to `specs/knowledge/reruns/DF/`. Page numbers refer to the original PDF positions in the private index. Q means question paper.

## Blockers

None confirmed in the material checked. The outstanding checks below preclude full sign-off.

## Discrepancies

- **DISCREPANCY · L-2(b).** `chains.md:535`, L1 Q p1, scheme pp3–4. The A1 for playing A with probability 2/5 and C with 3/5 requires both probabilities stated, the correct pair of equations equated and M2 scored. The summary gives the probabilities alone. Equating 1 − p and 4p − 1 gives p = 2/5 and value 3/5. The third expression 4 − 6p is higher.
- **DISCREPANCY · Probability total.** `roadmap.md:122,126`, `catalogues.md:159,161`, Cambridge pp17–18, Hodder pp101–102, Oxford pp922–923. Equality at every optimum of the relaxed programme follows for positive shifted value, since a smaller total could be scaled up to improve it. Non-negative entries alone allow a zero column, hence value zero and an optimal all-zero vector. Require positive shifted value for that inference or impose normalisation. This does not change the prescribed workflow at `roadmap.md:143–148`. A non-negative game with value zero has a zero column and is caught by the stability test. The examined positive matrices are unaffected.

## Second pass

DF C-5(c) and C-12(c) agree with DD C-5 and C-11. The missing probability is 1 − 1/12 − 1/2 = 5/12. Substitution of (0.25, 0.70, 0.05) into all three columns gives 2.45. For C-14(c), 3 − 4p = 1 + 3p gives p = 2/7, below the unused line in pay-off, hence θ ≈ 32.3°. For L-23(d) the text on scheme p52 lists five codes for six marks as recorded. The two equations give q = 1/5 and p = 4/5.

## What I checked and did not check in the local verification pass

Retrieved 10 PDFs and rendered all 200 pages at reduced resolution to check readability by the PDF software. Every local PDF SHA-256 matched the committed manifest.

Compared 19 current entries (129 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. Checked C-2’s zero probability and inequality concessions, C-14’s weak bounds and C-17’s alternative dominance route. The image of L1m p52 confirms five printed codes for six marks.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.
