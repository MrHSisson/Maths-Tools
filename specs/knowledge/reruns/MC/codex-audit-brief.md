# MC audit brief for Codex

Audit the Further Mechanics MC rerun, written and self-checked by Claude. Your job is to find errors Claude could not find by checking its own work. This is an independent check, so do not start from the guide's conclusions: read the source first, decide what it says, then compare.

Read first: [guide.md](guide.md), [exam-record.md](exam-record.md), [coverage.md](coverage.md), [s-register.md](s-register.md), and the rules in `docs/reference/claude-kb-reruns.md`. Private sources are in Drive (ids are in the MC private index). Keep downloads and renders outside Git. Do not edit the files you audit; write findings in `MC/audit-findings.md` in this folder.

## What Claude already did (do not repeat unless you doubt it)
- All 138 exam entries solved before reading the schemes; results match.
- 267 exercises counted against the printed books; 109 S definitions mapped; 52 report observations compared with the report text; 381 page positions reconciled; AQA clauses MC1–MC7 read in the 7366 and 7367 PDFs.
- Credit codes are out of scope: legacy codes are known to be partial and cannot be improved.

## What Claude could not check on its own (your tasks, in priority order)

1. **Cambridge 1 and 5, every page as an image.** Claude read these mainly from the text layer and viewed images only for diagrams and some questions. For every page: confirm each exercise question count (Cambridge 1: 8/10/11/14/17; Cambridge 5: 7/18/10/10/19), every figure, graph and diagram, and every worked example. Report any question, diagram or answer that the text layer lost or distorted, and any claim in the guide that depends on it.
2. **Fresh re-solve of a random sample.** Choose at least 12 exam entries across the three papers, including at least two from each of K1 to K6 and at least four multi-part items. Solve every part from the question pages before opening [exam-record.md](exam-record.md) or the scheme. Compare answers, steps, and the part-level marks. Also compare Claude's step tags (K1–K6) for each, and say whether you would tag it differently and why.
3. **The step boundaries.** Read the decision table in the guide (Part 1) and the K-step sections. Challenge: is K3a/K3b the right split? Is K6 a step or a layer over the others? Is anything in the sources that does not fit any step, or is any step really two? Give a recommendation and the evidence, not a general opinion.
4. **Guide prose, line by line.** For every factual claim in Parts 2, 2b and 2c (formulae, "report says" statements, question numbers, textbook question references), find its source and mark it confirmed, wrong or unsupported. Claude removed unverified figures once already; assume more may remain. Pay particular attention to: textbook question numbers quoted in Variation lists; the Errors paragraphs that cite a report (check the cited report says that); the repeat-family table (only the exact repeats and the proof family were compared line by line); the generator table in Part 2b.
5. **Report observation spot check.** Pick 10 of the 52 observations in the earlier reports record and re-check them against the report page images, including the L2-11 wording noted in the guide.

## What to deliver
`MC/audit-findings.md` with: for each task above, what you covered (counts), each finding (location, what is wrong, source evidence, proposed correction) and a verdict. Say exactly what you did not cover. Separate confirmed errors from disagreements of judgement. Do not call anything approved if you did not read the source for it.

## Rules
- Original print outranks every earlier record, including Claude's.
- Zoom or recompute before claiming a discrepancy.
- Do not change tools, the reader, deployment or the site. Do not edit fingerprinted historical files or the `dependsOn` files of `handoff.json`.
- Do not weaken tests. Report what you ran, skipped or failed.
