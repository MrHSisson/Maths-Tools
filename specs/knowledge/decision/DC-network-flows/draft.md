# DC · Network flows · Layer 2 draft

**Unverified.** Harry requested an early pass for this batch. [Layer 1b](README.md) is awaiting independent review. Reconcile these notes with the accepted extraction before use. [Exam lookup](exam-lookup.md) lists every export position. Detailed marking claims apply only to the cited items.

## Specification

DC1–4 at AS. A-level adds DC5–7. 7366 PDF 22, 7367 PDF 28. References below use original chapter PDF positions. C- denotes a current question and Cm its companion scheme and report file.

## Flows and certificates

- **DC1–4.** Conserve flow at internal nodes and measure value as net flow out of the source. For a source-side set, sum upper capacities leaving it and subtract lower bounds entering it. This bounds any feasible value by cancellation of internal flows. A feasible flow meeting this bound is maximum. In the ordinary model the lower bounds are zero. Artificial terminal arcs must accommodate the original feasible throughputs. C3 pp 3–8, H5 pp 3–5, O12 pp 3–7, C-1 and C-2.
- **DC5–6.** With lower and upper bounds $l,u$ and feasible flow $x$, forward residual capacity is $u-x$ and reverse residual capacity is $x-l$. Augment along a residual source-to-sink path by at most its bottleneck. A reverse step reduces an existing flow. It does not create a physical return pipe. C3 pp 11–15, H5 pp 6–12, O28 pp 2–9 and C-17.
- **DC7.** Replace a capacity-limited internal node by an entry node and an exit node joined by a capacity arc. Route incoming and outgoing arcs through the appropriate halves. Test whether the changed network can still attain the previous bound. C3 p 13, H5 pp 11–14, O28 pp 11–13, C-17.

Oxford separates terminal and cut problems in O12 from augmentation in O28. Cambridge and Hodder develop both within their respective flow chapters. A numerical cut by itself supplies an upper bound. A matching feasible assignment supplies the other direction.

## Current evidence

- **C-1 · Q p 1, Cm pp 2 and 16.** B1 for identifying the exact maximum from equal feasible flow and cut values. The report records fewer than half receiving the mark, without establishing a cause.
- **C-2 · Q p 2, Cm pp 2 and 16.** Two B1 marks separate source and sink connections. The last E1 accepts an explanation using unchanged terminal flows or minimum cut. The report identifies choices of incorrect terminal nodes.
- **C-17 · Q pp 19–21, Cm pp 13–15.** The question parts sum to 9. Both printed totals are 11. Keep the discrepancy open and exclude this entry from part-credit generalisations.
