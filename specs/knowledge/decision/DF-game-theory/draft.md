# DF · Game theory · Layer 2 draft

**Unverified.** Harry requested an early pass for this batch. [Layer 1b](README.md) is awaiting independent review. Reconcile these notes with the accepted extraction before use. [Exam lookup](exam-lookup.md) lists every export position. Detailed marking claims apply only to the cited items.

## Specification

DF1–5 at AS. A-level adds DF6. 7366 PDF 23, 7367 PDF 29–30. References below use original chapter PDF positions. C- denotes a current question and Cm its companion scheme and report file.

## Zero-sum games

- **DF1–3.** State whose payoff the matrix records. For a row maximiser, maximise the row minima. For the opposing column minimiser, minimise the column maxima. Equality gives a pure saddle point. Strict inequality rules out a stable pure solution. C6 pp 3–6, H6 pp 2–5 and O14 pp 2–5.
- **DF4–5.** Compare rows componentwise in the maximising direction and columns in the minimising direction. After reduction, a two-row mixture makes each column payoff affine in the first-row probability. Maximise the lower envelope over the closed unit interval. Check endpoints and all relevant intersections, including the other lines at each proposed optimum. C6 pp 11–15, H6 pp 5–10 and O14 pp 5–11.
- **DF6.** For row probabilities $p_i$, require $p_i \ge 0$ and $\sum_i p_i=1$. Maximise a guaranteed value $v$ with $\sum_i p_i a_{ij} \ge v$ for every opposing pure column. Any mixture of those columns preserves the guarantee by linearity. Check the exact formulation in a supplied tableau before transferring signs or probability constraints. C6 pp 17–20, H6 pp 11–15, O30 pp 2–7, C-2 and C-10.

Oxford separates games in O14 from the LP extension in O30. The O14 extract repeats DD O14 pp 14–31. Cross-listed problems can assess both game formulation and simplex interpretation.

## Current evidence

- **C-1 · Q p 1, Cm pp 2–3 and 22.** In (a) M1 for sufficient correct extrema, A1 for the two security levels and R1 for explicitly comparing them to exclude stability. The report describes incomplete reasoning despite correct numerical work.
- **C-2 · Q pp 1–2, Cm pp 3–4 and 22.** B1 for identifying a dominated strategy with justification. The final inequalities carry M1 A1. The report confirms widespread success on the dominance step. Keep the supplied constraints separate from the general probability model.
