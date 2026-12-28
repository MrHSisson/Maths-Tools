# DC independent audit — partial

**Verification against main 125d395b.** Return for correction. Coverage remains partial.

Locations are relative to `specs/knowledge/reruns/DC/`. Page numbers refer to the original PDF positions in the private index. Q means question paper.

## Blockers — return for correction

- **BLOCKER · Lower capacities.** `roadmap.md:89,115` and `catalogues.md:80`, C-17(a–b), Q p19 and scheme p13. The sum of forward lower capacities minus backward upper capacities is a lower bound on net flow. Calling it the least flow implies that it is attainable for the chosen cut. For source side {S,A,B,C}, the printed forward lows on AD, BE, BG and CG give 4 + 0 + 5 + 2 = 11. Conservation forces BE = 1, so no feasible flow has value 11. A different cut with D and E also on the source side gives 12 directly. Use a single cut to rule out smaller values. To claim an attained minimum also establish feasibility at the proposed value. Keep the forced-flow explanation in `chains.md:388`.

An explicit feasible flow of 12 confirms attainment. On SA, SB, SC send 7, 2, 3. On AB, AD, DE, DT send 3, 4, 1, 3. On CB, BE, BG send 1, 1, 5. On EF, FT, FG, CG, GT send 2, 0, 2, 2, 9. All internal nodes balance.

- **BLOCKER · Enlarging a direct pipe.** `roadmap.md:100`, compare C-14(c), C pp15–17 and Cm pp9–10. The stated limiting cut must exist. A direct S→T pipe crosses every cut forwards, so there is no cut left to minimise over and no finite plateau. Every extra unit of capacity on that pipe adds one unit to the maximum. This is a derived boundary case. The printed network has no such pipe. Enumerating its 256 partitions gives 44 initially and 45, 46, 45, 45 respectively after raising AD, BF, BH or CH individually to 100. Adding a direct pipe of capacity x instead gives 44 + x. Preserve the printed answer and qualify the general method.

## Discrepancies

No separate content discrepancy confirmed.

## Second pass

C-17 (Q pp19–21, scheme pp13–15) has printed allocations summing to nine. The three B1 awards in (c)(ii) restore the stated eleven. The scheme’s partition in (b) omits F. Both issues are already recorded. In (c) the path increments 1 + 3 + 1 take 17 to 22, matching 7 + 3 + 9 + 3. Restricting E to 9 leaves two more units through E above the initial seven. C-12 and C-13 are shared with DB C-15 and C-18.

## What I checked and did not check in the local verification pass

Retrieved 10 PDFs and rendered all 234 pages at reduced resolution to check readability by the PDF software. DC has no manifest on this snapshot. Each local SHA-256 matched the checksum supplied by Drive. This establishes transfer integrity only.

Compared 17 current entries (81 marks) against question totals, printed multipart allocations and ordered scheme codes using extracted text. Examined exceptions including references to earlier marks and strategy names that resemble award codes. C-17(c)(ii) is the sole part allocation exception. The scheme awards three marks where the question prints one. The diagram on C p19 confirms BE has lower capacity zero. Cm p14 shows the missing residual labels.

Rendering was a file check. Visual inspection in this pass was limited to selected DC and DF pages. I did not independently verify every diagram, given, award description, legacy variation, universal claim or printed defect, or complete an exercise-by-exercise search for omissions. I did not rehash non-PDF companions in this pass.
