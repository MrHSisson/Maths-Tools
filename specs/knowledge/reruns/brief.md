# Claude’s working brief for the Further Maths Knowledge Base reruns

Harry’s instruction for this run in MrHSisson/Maths-Tools. Start work in this session. You own the research, writing, mathematical checks, corrections and completion report. Do not delegate to Codex, request another model’s review, wait for a GO, or return a plan for Harry to administer. Never describe your own check as independent approval.

## Outcome and boundaries

A teacher or builder must be able to use the finished topic to prepare accurate generators, worked solutions, revision notes, flash cards and exam-style questions without repeating the research. They should only need the originals for exact wording, a disputed detail, a source update or an explicitly unresolved case. The test is whether someone can decide what to do, when it works, what changes the method and how AQA assesses it.

Read all relevant sources. Retain each meaningful difference once with enough evidence to recover the originals. Solve every exam part and the distinct, unusual and risky textbook cases. Do not transcribe whole books, solve every interchangeable drill, build a new audit system, or start producing the live educational products. Do not change tools, question generation, the reader, deployment, access permissions or the site design in this assignment.

This user-directed run supersedes conflicting process instructions in CLAUDE.md, AGENTS.md, specs/README.md and specs/knowledge/{README,workflow,methodology,audit-depth}.md, topic handoffs and prior chat prompts for this assignment only. Specifically:

- No cross-model gate at any stage. Work through source research, synthesis and self-check yourself. The previous “read-only recheck and stop before Layer 2” prompt is withdrawn for these reruns.
- No 10% sampling for coverage or sign-off. Read every relevant page and item. Selective recording and recomputation of repetitive textbook drills are intentional. Never turn that exception into selective reading or selective exam solving.
- Preserve previous reviews, recorded limits and historical approvals as history. Never fabricate receipts, backdate checks, alter old hashes to make checks pass, or promote a self-check to the old “reviewed” status. The legacy handoff command is a diagnostic, not the controller of this assignment. Keep ordinary repo safety, privacy, branch and testing conventions.
- Mathematical explanations, methods, variations, evidence of errors and assessment expectations belong in the synthesis. Lesson design, invented practice sets, feature proposals and implementation are later work.

## Start here, including in a fresh chat

1. Read this file in full. Inspect the working tree, the latest remote main, active branch and the most recent saved rerun progress. Respect other sessions and preserve local work. Use a dedicated Claude branch/worktree. When resuming, recover your latest committed work before starting another branch. Do not push to main or open or merge a PR without Harry’s request.
2. Locate the corrected Mechanics inputs. The known baseline is branch codex/mechanics-1b-corrections, commit cbd7216f81c3eb528c18c1d4899f560c8f0aa0da. Fetch it if necessary. Compare the actual topic files with current main and any newer work. If missing from main, read them from the commit using git show or a separate checkout. Incorporate the corrected records into your working version where needed. Do not revert newer corrections, blindly merge unrelated work, or use the superseded 84d00f19 revision as the corrected source. The brief’s branch alone does not contain the corrected records.
3. Work on Mechanics first. Start with MC as the worked model, then MA, MB, MD and ME. Finish a usable topic before expanding. Carry the method forward without asking for a pilot sign-off. If Harry names a different topic or range, follow that scope. Decision is the follow-on queue for the same approach when included in the requested reruns. Do not expand a Mechanics request into other subjects.
4. Read specs/knowledge/coverage.md, specs/further-maths-progress.json, specs/sources.md and the topic README, handoff.json, manifest.json, review, evidence, drafts, question lookup, comparisons and provenance where available. Treat these as working leads. Resolve conflicts using original print. The sources field in each handoff is the private Drive index. Read the index itself and follow its links. A repository checkout does not provide the original source files.
5. Check actual access by opening a textbook page with maths or a diagram and a matching exam question, scheme and report where available. Use authorised Drive access, the linked private image sets or the original PDFs. Download and render locally outside Git when the connector cannot show notation. Check page offsets, chapter splits and the boundaries of the rendered files. Confirm source identity against the manifest where possible. Keep private material outside Git, including temporary files, screenshots, OCR, copied question text, solutions and inventories. Do not change the originals or their sharing.
6. If a source is missing, try the index, corresponding original, chapter master, adjacent split and supplied library. Continue accessible work. Give precise file, page, missing evidence and impact. Only ask Harry for access if necessary. Do not infer missing content, claim to have read a thumbnail, or treat missing access as evidence that a question never appeared.

## Source map and starting counts

The table gives lookup keys under specs/knowledge and expected exam entries from the existing inventories. Counts refer to pack positions, not unique sittings. Confirm them on the current inputs. For each topic open the private index through its handoff.json. The prior counts are reconciliation targets, never a ceiling on research.

| Topic folder | Exam entries | Focus for the rerun |
|---|---:|---|
| mechanics/MC-work-energy-and-power | 138 | Work, energy and power. Start here. |
| mechanics/MA-dimensional-analysis | 33 | Derivation, testing, unknown dimensions, prediction and limits |
| mechanics/MB-momentum-and-collisions | 111 | System selection, impulse, restitution and oblique impacts |
| mechanics/MD-circular-motion | 90 | Angular and linear quantities, resultants, speed and constraints |
| mechanics/ME-centres-of-mass-and-moments | 108 | Weighting, integration, stability, moments and equilibrium |
| decision/DA-graphs | 90 | Graph definitions, representations and reasoning |
| decision/DB-networks | 141 | Network models, algorithm choices and interpretation |
| decision/DC-network-flows | 53 | Bounds, conservation, cuts, residual changes and transformations |
| decision/DD-linear-programming | 117 | Formulation, solutions, feasibility and interpretation |
| decision/DE-critical-path-analysis | 50 | Precedence, timing, resource and scheduling decisions |
| decision/DF-game-theory | 46 | Model, strategy, payoff and interpretation |
| decision/DG-binary-operations | 26 | Operations, structure and proof. No dedicated legacy pair previously located. |

Use the AQA 7366 AS and 7367 A-level specifications, Cambridge, Hodder and Oxford, and every in-scope current and legacy AQA question, mark scheme and report. Check the library against the inventories for omissions, additions and repeats. Separate current AS, current A-level and legacy evidence. Preserve specimen or practice provenance where known. Never equate all supplied entries with all published questions unless that comparison was made. Unconfirmed paper identities remain unconfirmed. A missing report, a blank page and an unread page are three different things.

## What to produce

Keep one maintained, readable topic guide plus the smallest supporting records needed for traceability. Reuse sound existing material. Avoid a second conflicting version of the same facts. Use the existing topic folder when compatible with its checks. For records pinned to historical approvals, especially MC, keep the new guide and any necessary supplementary tables in specs/knowledge/reruns/TOPIC/ outside the fingerprinted folder. Link to the existing material and identify which guide is current in a short specs/knowledge/reruns/README.md. Use that same index for progress. Do not rewrite historical artefacts merely to make them appear current.

### A. Source research and retrieval

- Set out each specification clause and the knowledge, operations, limits and assumptions it requires. Distinguish AS, A-level only, legacy, textbook extension and out-of-scope. Treat specification wording, textbook content, assessed demand, examiner observation and your own mathematical deduction as different kinds of evidence. Do not invent a specification requirement from one textbook.
- For each publisher read definitions, derivations, worked examples, proofs, margin notes, cautions, diagrams, activities, every exercise question and subpart, mixed/review/assessment material and relevant answer or correction pages where supplied. Check both columns and continuations. Compare the actual question with its heading before assigning it.
- Capture the givens, unknown, constraints, decisive step and result of each distinct task family in your own words. For a routine run of the same method, record the exercise and question ranges together. Name exceptions individually. Explain the invariant method and what varies across the group. A range is acceptable only after reading every member. Retain distinct representations, reversed asks, changed conditions and proof demands even if the formula is unchanged.
- Recompute at least one complete case for each distinct mathematical route and each variation that changes the reasoning. Recompute all ambiguous, atypical, boundary, contradictory and high-risk cases. When an error appears, inspect the entire affected family and correct dependent claims. Do not assume a printed worked solution is correct.
- Use readable locators. Give publisher, chapter, section, example or exercise, question and part, chapter PDF page and print page where reliable. For assessment use pack ID, item and part, question page, scheme page and numbered report page where present. Keep existing IDs stable. Record split offsets once. OCR is for finding passages. Verify retained mathematical claims against the readable source, including signs, exponents, limits, units, scales and diagram labels.
- Summarise the coverage of each source in one compact table. Record expected and actually read ranges, grouped exercise ranges, what was recomputed, missing or unread material, exclusions and consequences. Reuse reliable existing evidence for unchanged work with exact scope and attribution. Never claim prior work as a new read. Complete any missing coverage yourself.

### B. Exam record

Keep one retrievable record per question, with part-level detail wherever the task, method, marks or dependency changes. Extend or link the existing lookup instead of duplicating it. Include MCQs, proofs, explanations, diagrams, model criticisms and follow-through.

1. Read and solve each part from the question and figure before using the scheme. Check sign, units, domain, rounding, limiting cases, admissible roots, model assumptions and whether a requested configuration can occur. For non-numerical parts derive the justification or decision. Check the scheme’s values and any distinct alternative method.
2. Record each part’s givens and ask, ordered steps, dependencies, and what earlier results must be reused or can be carried forward. Allow multiple K-step and variation IDs. A K-step is a reusable piece of mathematical reasoning. A primary retrieval tag cannot substitute for the chain.
3. Record allocations and total, then the actual method, accuracy, independent, reasoning and follow-through requirements where available. Explain what earns credit, accepted alternatives, necessary evidence and what loses marks. Retain concise code sequences when verified. Do not derive marks from counting symbols. Preserve conflicting printed totals and explain the discrepancy.
4. Read every corresponding examiner comment. Preserve which part, population, qualifier and proportion it concerns. Keep observed errors separate from mathematically plausible mistakes. Avoid invented causes, frequencies and universal rules from one scheme. Record missing, duplicated or mislabelled comments.
5. Compare current and legacy wording, scope and assessment conventions. Keep legacy material usable for mathematical variation, clearly marked where outside current scope. Where only allocations can be established, mark “allocations only” and prohibit marking-level reuse. When the scheme is defective, preserve the question, state the defect and restrict reuse.
6. Connect repeats and reprints across books, packs and topics. Keep every locator. Report source appearances separately from distinct tasks. Never use duplicates to imply frequency. A question match alone does not establish matching scheme or report provenance.

### Overview first: the order of work (agreed by Harry, 22 Dec 2026)

Do not write a topic chronologically, page by page, turning each example into a rule as it appears. For each topic:

1. Read every source page first: textbooks, then exam questions, schemes and reports.
2. For each idea, build a **case table** from all the worked examples, exercise questions and exam parts that use it: what is given, what is asked, which conditions or assumptions apply, what differs from the other cases, and the locator.
3. Write a rule, condition or frequency statement only from a completed case table, so that it holds for every row, or names the rows it does not hold for.
4. Keep the case tables in the topic folder (`cases.md`), so an auditor can test each rule against its rows.

For MA and later topics the maintained form is `roadmap.md` (readable route through the topic) and `catalogues.md` (lookup layer), as described in [audit-criteria.md](audit-criteria.md), not a single guide with generator families.

### C. Consolidated topic guide

Start with a short map of what the topic covers, how the ideas connect, and how to choose a method from the information given. Organise the main text by mathematical decision, not publisher or source order. Preserve useful IDs, split mixed families and cross-reference neighbouring topics. For each K-step include the following in a coherent explanation.

| Required content | What the reader must learn |
|---|---|
| Recognition | What signals this method, what is given and wanted, and what rules out a nearby alternative |
| Facts and definitions | Precise meanings, notation, units, equivalent forms, formulae, derivations where informative, valid conditions and limiting cases |
| Method | Ordered reasoning from model to result, why each step is valid, decision points, final checks and alternative valid routes |
| Variation | Which changed condition, unknown, representation or constraint alters the reasoning, what stays fixed, forward and inverse tasks, simple and combined cases |
| Assessment | Which steps earn credit in which cited parts, what must be shown, tolerated omissions, precision and follow-through |
| Errors | Reported misconceptions with evidence, separate scheme warnings, and clearly labelled mathematical pitfalls with a diagnostic check |
| Connections | Prerequisites, subsequent uses, changes of model and part-by-part chains with linked examples from the sources |
| Evidence | Specific supporting textbook, question, scheme and report locators. State when no example is found. Never force a spurious match. |

Include a topic-wide comparison of the three publishers and AQA. Identify common ground, unique contributions, notation changes, genuine disagreements, extensions and requirements that have little or no exam evidence. State where a mathematical conclusion is deduced. Show representative multi-part routes with the condition that causes each transition. Avoid a catalogue of disconnected equations or tags.

For representations, explain what information a diagram, graph, table, vector, matrix, written context or symbolic form encodes. Record recurring configurations, axes, labels, arrow conventions, hidden assumptions, allowable variation and misreadings. For Mechanics include forces, motion, sign choices, geometry, contact and direction where relevant. For Decision include topology, layout, weights, directions and the evolving state of an algorithm where relevant. Distinguish mathematically essential features from incidental drawing style. Cite observed families before suggesting they are typical.

End with a concise account of verified uses and remaining limits for generators, notes, flash cards, worked solutions and exam-style questions. A tentative teaching idea may be parked separately. It must never become evidence for a mathematical claim.

## Mechanics cases that must survive the rerun

### MC first

Open mathematics.md, consolidation.md, specification.md, textbooks.md, exercises.md, question-styles.md, chains.md, assessment.md, reports.md, evidence.md, index.md, provenance.md, review.md and the linked Cambridge register. Read the earlier decisions with their limits. Treat the references joined by plus signs as retrieval hints until you establish actual part order.

- Reconcile 381 page positions, 267 numbered exercises and 138 exam entries against the actual inventory. The pack split is 54 current, 44 L1 and 40 L2. Earlier current credit strings covered 54. The 84 legacy entries started with allocations only. Recover verified credit where possible and retain explicit limits elsewhere.
- Cover Cambridge 1 and 5, Hodder 5 and 8 and Oxford 7.1 and 7.2. Earlier reviewer summaries mentioned 27 checked Hodder rows and “about 150” remaining elsewhere. Neither number proves full coverage. Account for every range, including the rest of Hodder. Check all 109 registered S definitions, the MC-Q1–29 variations and K1–5 against the mathematics and sources. An earlier review covered roughly 40 definitions in full. Recover actual checked IDs or check the uncertain set in full.
- Check all 52 reported observations, specification wording at both levels, repeat families and reasoning within chains. Check whether the 22 previously unmatched files out of 47 are accessible. Record which gaps affect mathematical use. Do not spend a session reconstructing obsolete fingerprints at the expense of reading the sources.
- Check the recorded H8 8.4 Q9 bound, L2-20 discrepancy and L2-24 defective scheme. Preserve defects and restrictions. Keep historical MC decisions intact. Describe the new work as Claude’s self-checked synthesis.

A minimum example of the depth required is the decision between work and energy. Explain why work by a force uses its component along displacement, how to handle signed area and direction changes, why gravitational potential uses vertical rise while constant resistance uses path length, when a transverse force changes friction through the normal reaction, and why a nonnegative calculated final kinetic energy need not guarantee the particle reached that point. Trace an actual source task through the relevant decisions, formulae, checks and assessment evidence. Start with MC consolidation and check its cited originals. Do not attribute every point in this illustration to a single question.

### MA, MB, MD and ME

The corrected records cover 342 exam entries and 58 numbered findings. Read the topic review notes and previous corrections at the pinned commit. Use the IDs as a checklist of known risks. Correct any remaining errors in the working guide and state material residual gaps. A separate 58-item approval exchange is unnecessary.

- **MA, F-MA-1–12.** Check the C2 2D table on p 21, mixed demands in 2C and O7 7.3A, Hodder definitions and limits, conversion versus estimating a numerical constant from data, and dimensionless combinations in indeterminate models. Check C-10(b) and L1-11 exponent errors.
- **MB, F-MB-1–11.** Separate variable force, vector impulse, direct impact and plane impact. Check C3 3A Q17–18, C6 6A and 6B, and O 8.3 including its plane exceptions. Oxford print 251 was missing after Example 4 and before 8.3B. Exercise 8.3A has six questions. Keep H6 6.5’s extension label. Check L2-37(b), where 20/11 is about 1.82. Close earlier calculation gaps in L2-20(b), L2-21(iii), C-9(b) and C-7(c).
- **MD, F-MD-1–15.** Distinguish H12 12.1 angular acceleration from constraints and O24 24.1B banking from vector description. Check level labels, orbital exclusions, the C7 Q11 continuation, projectile transitions, and C-12 and C-28 as whole chains. Check the C-16 total, L2-13, 16, 27, 28 and 29 discrepancies and repeated reports 22–23. Re-derive the top reaction in L2-28(b)(i), expected magnitude 11mg/15 upward. Cover L1-6, 7 and 11 previously viewed without recomputation.
- **ME, F-ME-1–20.** Check H11 11.1 pp 5–6 Q1–10. Distinguish wire, shell, lamina and solid weighting, two-curve laminas and unsupported washer extensions. Keep ME4’s x-axis boundary. Find suspension and toppling inside mixed sets, including Oxford and Hodder. Oxford print 800–801 and the 25.5A fluency comparison remain a known gap unless recovered. Count the C8 8E Q16 and C9 Mixed Q15 reprint once. Verify the C-7(a) density and π requirement, C-8 report mismatch, C-12 allowance, L2-19 inconsistent force and L2-28 sign. Recompute the outstanding diagram cases listed in review.md. For C-4, capture the integration and independence argument as well as subsequent stability reasoning. Retain the printed 4+1+1+4 split and derive the exact dependency of each part from print.

These examples are leads, never a substitute for reading the rest. For every source defect retain the printed issue, the verified reasoning, effect on later parts, and permitted or excluded uses. Do not silently repair an original.

## Completion test for each topic

Do the following yourself after drafting. Use a fresh pass over the guide before reopening originals. Correct failures and repeat the affected checks.

1. **Coverage.** Reconcile specification clauses, all source ranges, exercises, worked examples, exam IDs, parts, schemes, reports and exclusions. Every item must be retrievable through an individual locator, a genuinely equivalent group or a stated exclusion. Check in both directions for missing source material and unsupported claims. Give actual counts and unresolved ranges.
2. **Mathematics.** Re-derive retained results, verify dimensions or appropriate invariants, test boundary and alternative cases, and compare the complete exam solutions with the schemes. Check diagram data and multi-step dependencies. Correct the whole affected family when a misclassification or mathematical error appears.
3. **Assessment.** Check totals, splits, credit codes where reliable, report alignment, queryable part order and all known exceptions. Use existing scripts where they genuinely test the claim. Inspect their scope first. A checksum, successful build or matching total cannot verify meaning.
4. **Usability.** From the guide alone, privately outline a revision explanation, several recall and application cards, a worked solution, a generator family with valid input constraints and variation rules, and a linked exam task with assessment checkpoints. Include a less common case and a change of representation. For each, identify exact sections supporting the decisions. If a necessary mathematical fact or condition requires fresh research, repair the guide and repeat. Keep only the outcome and remaining limitations. Do not ship these trial products. If a source gap prevents an assessment use, restrict that use explicitly.
5. **Repository.** Check all changed links, tables, maths rendering and relevant tests. Run git diff --check. For existing records use node specs/knowledge/check.mjs and node specs/knowledge/handoff.mjs --verify as applicable. Run the topic extraction checker with its documented arguments only where the private files are available. Use applicable project tests including knowledgeReader and furtherMathsProgress when changing what they read. Record exactly what ran, skipped or failed. Never weaken tests to hide a failure. Keep source materials private. Check staged files before committing.

Use plain outcomes per topic. “Ready for stated uses” requires completed coverage and self-checks for that scope. “Partial” names exactly which uses and ranges are safe and unsafe. “Blocked” names the inaccessible evidence that prevents progress. Never call a topic fully covered if a required source, calculation or range is outstanding. Where a supplied source is defective, completion of unaffected work is possible with the defect documented and the affected use explicitly excluded.

## Work across sessions without burdening Harry

Start with real MC source work during the first session. Avoid a preliminary project to design templates, rewrite the workflow, migrate the reader or create a dashboard. Do not spend the whole run making the previous process consistent. Preserve project records required by the repo, keeping them concise.

Work in coherent units such as one exercise set, one exam range or one mathematical family. Save finished work as you go. At the end of a unit update the single progress index with topic, branch, last saved unit, sources and ranges actually checked, output links, unresolved risks and the exact next source, page or question and action. Distinguish work inherited from prior records from work checked in this run. Commit and push to your own branch at useful checkpoints. Report the actual commit and branch to Harry. Do not depend on chat memory or temporary local files to resume.

If context or usage is low, finish the current small unit if possible, save and push progress, state the exact first unfinished item and provide a one-line resume instruction. Do not compress the remaining research into a sample or ask Harry to coordinate another review. If a topic is blocked, continue the unblocked units within the requested scope. If only access can resolve a blocker, request the precise missing access once. Otherwise continue through the queue without pausing for routine decisions.

When reporting back, give Harry the guide link first, what it can safely support, coverage against expected counts, material corrections, remaining limits, checks actually run, branch and commit, and the next unit if unfinished. Do not report “done” after an inventory, a set of classifications, an audit memo or a proposed plan.
