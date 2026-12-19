# MC review record

**Conditional.** The first pass is mapped. No whole-topic sign-off. The review covers Layers 1–2 only.

## Independent reviews

- Claude, 2305394d, 19 December 2026. Checked totals and current credit, sampled about 40 chains and identified attribution, method, scope, provenance and validation issues. See [first response](evidence.md).
- Claude, 4311939e, 19 December 2026. Regenerated the locator, checked clause boundaries, the corrected slope tasks, six paper matches, repeated items and the [14 examiner observations](reports.md). Both MC and reuse of the method received a conditional verdict. Cambridge numerics, Hodder images, most chain summaries, other reports and legacy credit remain outside that review.
- Codex follow-up, 19 December 2026. Corrected the main findings and prevalence for C-7, C-12 and L2-25. Confirmed that L2-24 contains no source parameters or worked numerical answer in [assessment](assessment.md). Keep the defective scheme excluded from credit rules.

## Reading the Check column

Sample marks a Codex comparison of the task and method with the original (14 exam entries and 27 exercises). Within each table order IDs by SHA-256 of the seed 4311939e, a colon and the ID. Use the first tenth rounded up. Exercise IDs use book/exercise/number. The sample exposed the wrong final unknown in L1-44 and an unsupported perpendicular-force link for H5 5.2 Q11. C-53 uses energy followed by radial dynamics. L2-11 asks for a subsequent position of rest. Revised links and wording need independent rechecking.

Source marks five additional Hodder checks by Codex. Style indicates the specific method or task wording covered by Claude’s second review. A dash leaves verification open. These checks do not certify every calculation or mark. The [scope register](specification.md) and [paper matches](provenance.md) state separate evidence limits.

## Remaining independent check

Use the two private Hodder exercise extracts. Bookmarks give original PDF pages. H5 extract pages 1–2, 3–6 and 7–10 contain exercises 5.1–5.3. H8 pages 1–2, 3–5, 6–7 and 8–10 contain 8.1–8.4. Check 37 H5 and 39 H8 entries against [the map](exercises.md). Derive the method before consulting the assigned ID. Report discrepancies by exercise, number, page and mathematical difference. Include the graph or time dependence in H5 5.3 Q9, H5 5.2 Q11, and the force geometry and static conditions in H8 8.2 Q3, Q4, Q8 and Q10. Record unreadable material and ranges actually checked.

Also check the three corrected report rows and the sampled changes. Return separate recommendations on MC and method reuse. Do not expand into resource design.

## Reproducing checks

Run `node specs/knowledge/check.mjs` for consistency against the recorded baseline. With the six private exam PDFs named as in [evidence](evidence.md), use `node specs/knowledge/check.mjs --sources PRIVATE_DIRECTORY`. Requires Poppler and Python 3. This rebuilds the locator, reads the ordered current credit codes including follow-through, and compares normalised text fingerprints of the ten sampled report pages. Scans and mathematical interpretations require a reader.

The record fingerprints in checks.json detect edits even to valid style IDs. They cannot prove an unchanged mapping correct. If a comparison fails, inspect the changed rows and original pages, re-open affected checks and document the review before updating the baseline. Differences in PDF extraction software may also alter page fingerprints.

After checking the changed records, use `node specs/knowledge/check.mjs --candidate PRIVATE_DIRECTORY` to print a candidate checks.json. Compare the diff and retain only reviewed changes. This command never writes the baseline.
