# MC evidence register

For current coverage, the visual extracts and the independent review request, start with the [20 December author check](review.md). The dated notes below preserve earlier checks.

Codex · 18 December 2026. Partial examination of the [private MC folder](https://drive.google.com/drive/folders/1lr628g60Wl8iJVhLHfq2btyvLP4glb9U). PDF page numbers are one-based within each extract. Use the [question index](index.md) for remaining work.

| Key | Source and examined scope | Disposition |
|---|---|---|
| S | AQA 7366 and 7367 §3.3.3 | [Course boundaries](specification.md) compared directly. Elastic notation checked visually. |
| C1, C5 | Cambridge AQA Mechanics chapters 1 and 5, exercise headings and existing CUP1 references | Reuse S01–109. [Exercise ranges](textbooks.md) compared. Individual subparts still need checking. |
| H5 | Hodder chapter 5, PDF 10–12, 19, 25 | Height, drive power and graph area support K1, K2, K4. Page 24 contains image-based algebra. Page 28 adds power variants. |
| H8 | Hodder chapter 8, PDF 2, 11–13, 15 | Compression distinction and stored energy support K3. See MC-Q2, Q4 and Q5. |
| O | Oxford 7.1–7.2, PDF 3, 7–10, 14–15, 19 | Supports K1–4 and MC-Q3. Pages 7 and 8 are identical renders. |
| C | Current spec Qs and MS | 1–54 mapped. All totals match. Detailed examples MC-A1–3 and MC-A6–9. |
| L1 | Legacy Spec 1 Qs and MS | 1–44 mapped. All totals match. Q41 and Q43 share wording. |
| L2 | Legacy Spec 2 Qs and MS | 1–40 mapped. 39 totals match after resolving repeated Q21. Q24 has no usable marking criteria in this extract. |

The [chain register](chains.md) is a first pass. The sum of each question’s printed allocations was compared with the scheme total in the original PDF, excluding L2-24. Matching totals cannot verify the award of individual method marks. Hodder and Oxford evidence combines OCR and selected visual checks. Verify diagram labels and typeset expressions from the scans. Finish exercise-level analysis, record repeats and exclusions, reconcile exam parts with schemes and examiner reports, identify reprints and record peer review. No publisher or exam collection is signed off.

## Pre-review pass · 18 December 2026

The [exercise lookup](exercises.md) covers 267 numbered questions across 21 exercise sets. Worked examples are located separately in [textbooks](textbooks.md). This counts each numbered question once, including mixed practice and repeats. It does not count distinct methods. Cambridge exercise references draw on the existing corpus. Hodder and Oxford were mapped from OCR, selected diagrams and page images. Check the inverse asks, multi-column ordering and diagram-dependent variants against originals during independent review.

[Report observations](reports.md) cover only the listed items. C-40 was checked directly against the original graph. The full-paper folder was empty at the previous check. On 19 December the [L2-24 check](assessment.md) recovered a formula from the page image. A text search of the AQA M2 2006–15 [papers](https://pmt.physicsandmathstutor.com/download/Maths/A-level/M2/Papers-AQA/Combined%20QP%20-%20M2%20AQA.pdf) and [schemes](https://pmt.physicsandmathstutor.com/download/Maths/A-level/M2/Papers-AQA/Combined%20MS%20-%20M2%20AQA.pdf) found no verified match. Require the same uphill car, linear resistance, power ceiling and 1+4+6 split before accepting a replacement. Exclude this item from mark-rule extraction pending an intact scheme. No synthetic marking rubric may be labelled official.

## Audit response · 19 December 2026

Claude’s first review of 2305394d was conditional. It checked current credit tokens and item totals, sampled chains and flagged mapping, scope, attribution, provenance and validation issues. Codex revisited the following ranges. Independent recheck remains open.

- Rebuilt [the locator](index.md) from all six PDFs. With the question extracts named C.pdf, L1.pdf, L2.pdf and schemes Cm.pdf, L1m.pdf, L2m.pdf in a private directory, run `python3 specs/knowledge/mc_inventory.py PRIVATE_DIRECTORY` from the repo root and diff stdout against index.md. This compares printed part sums with scheme totals. Legacy method credit remains unchecked except for cited comparisons.
- Inspected the [exercise ranges](textbooks.md#printed-exercise-inventory) from Cambridge text, Hodder page images and OCR, and Oxford page images. Hodder PDFs were accessible as binary files even when text retrieval failed. Checked the impulse graph distinction in H5 5.3 Q9, the spring and strap in H8 8.2 Q3–4, and the static cases in Q8 and Q10. Oxford 7.1A Q13–15, 7.1B Q15–28 and 7.2B Q8 and Q12 were checked against pp 5, 11–13, 19–20. Range checks do not validate every association or worked answer.
- Screened embedded figures across all three question collections, including the C-5 and C-40 graphs, C-53 path, L2-19 rotating strings and L2-32 and L2-38 damping equations. The [scope table](specification.md#shared-questions) adds L2-19 to the prior 26 shared entries. C-12 spans both impulse and radial dynamics. Full diagram-dependent derivations remain open.
- See [paper matches](provenance.md) and [report sample](reports.md). Other paper identities, scheme variants and unlisted report observations remain unverified.
