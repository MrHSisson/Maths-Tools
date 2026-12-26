# Chain check: legacy set 1 lines (L-1 to L-60) in chains.md and styles.md

Auditor: round-chains-legacy1. Fresh context. Nothing edited but this file; nothing committed.
Status: complete.

## Verdict

**No blockers. Five discrepancies.** For L-1 to L-60, the part order and the marks for each part match the question pages, and so does the set of numbers, inequality signs and printed tableau entries each line gives, apart from the omissions below. L-59 is placed under chain 4 and each of the other 59 has exactly one legacy line. Every entry's total equals the sum of its bracketed marks. The legacy set 1 marks total 766 and the set 2 lines total 550, which gives the 1316 stated.

## Blockers

None.

## Discrepancies

1. **chains.md, L-4(c): a given is missing.** The line reads "(c) [3] Profits £2, £6, £6" outside "(b) y = z". L1.pdf p4 says that (c) again has the same number of silver bouquets as bronze. exam-record-legacy1a.md already has it. Without y = z the maximum is still £1080, but the numbers of silver and bronze are not fixed (only y + z = 180 with x = 0), so a question copied from this line would not have one answer. Fix: "(c) [3] y = z again; profits £2, £6, £6: maximum and numbers."

2. **chains.md, L-45(a): the reason the tableau is called wrong is not given.** The corrected entries (3, 6), (3, −4), (−3, 9) are right if the printed tableau is the final tableau for the part (b) problem, and L1m.pdf p87 shows that it is meant to be (the scheme's working for (b) ends with the same rows, after a slip in its first iteration). The line does not say so, and the question does not link (a) to (b). Read on its own, the printed tableau is a consistent optimal tableau for a different problem (maximise 3x + 6y + 2z with 6x + 3y ≤ 3 and x + 3y + 2z ≤ 1), so (a) can be answered as printed. Fix: "Read as the final tableau of (b), which the scheme intends, its r and s entries are wrong ..." (catalogues.md, the S1 row, also calls (b) "a separate problem".)

3. **chains.md, L-51: givens are missing.** The legacy section says each line gives the givens. This line leaves out both printed tableaux (L1.pdf pp54-55) and the printed p1 + p2 ≤ 1, p1, p2 ≥ 0. Parts (c)(i) and (c)(iii) cannot be set from the line. The entries are in exam-record-legacy1b.md. Fix: add the two tableaux, or point to the record.

4. **styles.md, "Read the answer from a tableau": the shared statement fails for one of its own examples.** It says basic variables take the value column. In L-45(a)(ii), listed in that row, the value must be divided by the basic coefficient (x = 2/5, y = 3/15, P = 12/5). Fix: add "divided by the entry in that column where it is not 1".

5. **styles.md, "Find the best point on the graph": "then answer in context" is not shared.** L-1(b)(i), listed in that row, has no context (L1.pdf p1: give the maximum of P with x and y). C-1(b), also listed, is described in chains.md as a printed problem (not rechecked here against C.pdf). Fix: "answer in context where there is one".

## Claims checked and found right

- L-3: the second constraint is overprinted as the line says.
- L-37: scheme (L1m.pdf pp72-73) gives 3 for (d), 2 for (e)(i), 2 for (e)(ii).
- L-48: x = 7 and y = 7 are both drawn (zoomed), with the other four lines as described.
- L-54: the left line is drawn at 2.5 (zoomed) and the scheme (L1m.pdf p103) takes x ≥ 2.
- L-45(b): re-solved, P = 12/5, x = 2/5, y = 1/5, z = 0.
- chains.md "Legacy variations" notes naming set 1 entries (chains 1, 4, 13, 14, 16, 17): the named parts ask what is said.
- styles.md legacy lists: every L reference has the stated part and mark. The L examples under "Styles seen in legacy questions but in no current question" do what is said (the "no current question" half was not checked here).

## Checked and not checked

Checked: all 62 pages of L1.pdf viewed as images at 90 dpi, with pp51 and 57 zoomed. L1m.pdf pp72, 73, 86, 87 and 103 viewed. The set 1 lines in chains.md and the L references in styles.md compared with them.

Not checked: M lines, current chains and C.pdf / Cm.pdf; L1m.pdf beyond the pages above (the legacy lines claim no mark-by-mark awards); roadmap.md and catalogues.md apart from the one S1 row; the exam records apart from the L-4, L-45 and L-51 passages used to confirm findings.
