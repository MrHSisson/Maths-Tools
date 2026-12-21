# DE · Critical path analysis · Layer 2 draft

**Unverified.** Harry requested an early pass for this batch. [Layer 1b](README.md) is awaiting independent review. Reconcile these notes with the accepted extraction before use. [Exam lookup](exam-lookup.md) lists every export position. Detailed marking claims apply only to the cited items.

## Specification

DE1–4 at AS. A-level adds DE5–6. 7366 PDF 22–23, 7367 PDF 29. References below use original chapter PDF positions. C- denotes a current question and Cm its companion scheme and report file.

## Precedence, time and resources

- **DE1–3.** In an activity-on-node network, take the maximum predecessor finish as earliest start and add duration for earliest finish. Work back from the minimum project finish using the minimum successor latest start as latest finish. Total float is latest finish minus earliest start minus duration. Under these assumptions zero-float activities lie on critical paths. C5 pp 2–6, H4 pp 2–7, O13 pp 2–12.
- **DE4.** For one activity extended by $d$ with everything else unchanged and no extra resource limit, project delay is $\max(0,d-f)$ for original total float $f$. Paths through that activity lengthen by $d$ while other paths retain their lengths. Several changes can consume the same float. Recompute the network in that case. Deduction from the path model, C-1 and C-12.
- **DE5–6.** A cascade shows when activities can occur and their timing flexibility. A histogram aggregates resource demand over intervals. Moving an activity requires checking successor constraints as well as resource limits. A feasible heuristic schedule supplies an upper bound on completion time. Minimality requires a matching lower bound or equivalent argument. C5 pp 9–13, H4 pp 10–16, O29 pp 2–11 and C-14.

Oxford separates activity timing in O13 from scheduling in O29. Cambridge and Hodder treat both within a single chapter. C-17 tests a minimum spanning tree despite its export location. Treat it as DB2 evidence pending review.

## Current evidence

- **C-1 · Q p 1, Cm pp 2 and 19.** M1 A1 B1 separates partial forward progress, all early starts and all late finishes. The follow-up requires interpreting a four-day float against a possible delay (M1 R1). The report distinguishes arithmetic slips on late finishes from incomplete explanations of the threshold.
- **C-2 · Q pp 2–3, Cm pp 3–4 and 19.** The final M1 A1 A1 requires labelled activities, correct critical activities and the complete diagram with floats. The report records resource histograms submitted in place of cascades.
- **C-6 and C-7 · Q pp 9–11, Cm pp 9–10 and 20.** The completed-network task in Q6 appears under scheme 7 and the construction task in Q7 under scheme 6. Report content also suggests reversed positions. Retain the printed numbering and quarantine both credit mappings, including the remaining 3 versus 4 discrepancy.
