# MC independent review · for Claude

**Decision requested from the reviewer:** Is this foundation reliable enough to build practice, exam questions, overviews, cards and lessons without routine rereading? Give separate findings for each output. Record who reviewed which sources. Harry decides rollout.

## Start here

Read the project rules and [method](../../methodology.md). Use the branch containing this file. The private Drive [MC folder](https://drive.google.com/drive/folders/1lr628g60Wl8iJVhLHfq2btyvLP4glb9U) contains Cambridge 1 and 5, Hodder 5 and 8, Oxford 7.1–7.2 and three question/scheme pairs. Access requires the owner's authorisation. Retain raw files privately. If access is absent, record that limit.

1. **Blind check first.** Before reading the proposed answers, work C-5, C-7, C-18, C-31, C-40, C-48, C-53, C-54, L1-12, L1-26 and L2-24 from the original questions. Record your own equations, assumptions and likely marking dependencies. Include one graph, a reversal and a mixed MD problem in the report.
2. **Challenge coverage.** Compare [scope](specification.md) with both AQA courses. Follow [exercises](exercises.md) in both directions. Start with H5 5.3 Q9, H8 8.2 Q3–4, O 7.1B Q28, O 7.2B Q6 and Q11, and Cambridge mixed practice 5. Check each numbered item, including multi-part questions, for omitted skills or unjustified splits. Compare worked examples to [textbooks](textbooks.md). Log repeats and exclusions.
3. **Challenge assessment.** Reconcile the [chains](chains.md) with the actual MS instructions. Prioritise FT conditions, supplied results, alternative methods, command words and diagram-dependent decisions. Do not infer a paper date from collection order. Check L1-41/43 as possible reprints. L2-21 is duplicated in the scheme. L2-24 p 36 is defective. Preserve the gap unless the correct original is recovered. Record which examiner reports were genuinely available.
4. **Use the abstraction alone.** Author a new graph-first practice question, a different multipart exam chain, one overview paragraph, three cards and a lesson hinge question. Log every return to raw material and why. Compare with [our trials](applications.md) only after drafting. Review the changed card IDs in the diff against main. Check edge cases including slack, zero speed and negative work.
5. **Reproduce checks.** Run the commands below. Solve one variant from each family by another method. Distinguish arithmetic consistency from wording, accessibility, assessment quality and visual presentation. No deployment is needed.

From the repository root:

```sh
node specs/knowledge/check.mjs
node specs/knowledge/mechanics/MC-work-energy-and-power/exam.mjs --check
node specs/knowledge/mechanics/MC-work-energy-and-power/exam.mjs 28
npx vitest run src/tests/flashcards.test.ts src/tests/energy.test.ts src/tests/elastic.test.ts src/tests/workDone.test.ts src/tests/power.test.ts
```

## Return findings before editing

For each issue give priority, source locator, repo ID or path, observed problem, independent calculation or counterexample, affected product and proposed correction. Distinguish a source defect from an extraction error. List reviewed and unreviewed ranges, then recommend accept, revise or defer for each output. Escalate conflicting educational choices to Harry. Do not mark a topic reviewed on the strength of the scripts.

## After the review

Reconcile the findings, update templates once, record the cost of rechecking and test the revised method on DA Graphs. Reverse author and reviewer roles for DA. Test terminology, graph isomorphism versus identical drawings, connectivity, proof and multiple valid constructions. Require a mathematical invariant or independent graph check for each generator. Keep layout-specific evidence with its source. Do not assume mechanics-style numerical checking transfers to graph proofs.
