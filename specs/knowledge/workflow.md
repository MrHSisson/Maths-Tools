# Knowledge Base handoff

“Continue the Knowledge Base workflow for MC” means run `node specs/knowledge/handoff.mjs MC` from the repository root. Check the actor and stop at the requested step. If the next actor is someone else, return the brief for Harry to pass on. Never send it automatically. A read-only reviewer can use the pinned topic handoff and corresponding section below without a shell.

## One record per topic

Start from [the topic template](templates/topic/handoff.json). Use a unique topic code, qualification, exact inclusions and exclusions, private index, versioned source manifest and a specific next request. Keep copyrighted content private. Log each exchange in review.md. Update handoff.json for the next turn, run the local checks, commit, then regenerate from a clean checkout. Supply the reviewer with that revision and access to the same private files. A draft or inaccessible commit cannot be reviewed.

| Layer | Codex prepares | Claude independently checks | Exit |
|---|---|---|---|
| 1a → 1b | Originals, page manifest, faithful extraction and self-check | Original → extract for omissions and extract → original for fidelity | Explicit 1b GO before any abstraction |
| 2 | Consolidation from approved 1b and evidence links | Extraction → abstraction for coverage and claim → print for support | Explicit Layer 2 GO for stated scope |
| 3 and 4 | Separate decisions by Harry | Outside these audits | No automatic progression |

Use [the methodology](methodology.md) for evidence standards. Split each reviewer PDF below 10,000,000 bytes. Map file and local pages to original PDF and printed pages, including bookmarks where present. Download and render the actual files. Check adjacent split boundaries, diagrams, columns and mathematical symbols. A placeholder or searchable OCR alone leaves the range unverified. Record “not re-verifiable via connector” where applicable.

## Reproducible checks

1. Store manifest.json next to handoff.json as an array of objects with file (relative path under the private directory), bytes and sha256 (lowercase hex). Include every working PDF, visual part and extraction. Set sourceRevision to the SHA-256 of the manifest bytes. Keep source files outside Git. MC aliases 9-1-16 and 9-17-29 are H5, 5-1-17 and 5-18-26 are H8.
2. List shared inputs in dependsOn as repository-relative paths, including the register, applicable checks and methodology. MC uses check.mjs for its mappings and sources. Supply equivalent rules for another topic before starting it.
3. Run `node specs/knowledge/handoff.mjs MC --verify --sources DIR` on a fresh private download. Without the directory, verification covers the committed manifest and recorded evidence only. CI runs this repository check across all topics, the MC mapping checks and the handoff tests. Pending review is a valid working state and gives no permission to progress.
4. Run `node specs/knowledge/handoff.mjs MC --fingerprints` on the reviewed checkout. Save deps in each receipt and content in the Layer 2 receipt. Content covers the topic except handoff.json and review.md, so unchanged material survives a rebase. Keep the reviewed commit as provenance. Never refresh stale receipts to silence a failure. Archive the decision in review.md and clear the affected receipt and downstream receipts before requesting a new decision.
5. Each receipt requires report (review.md#heading-slug pointing to a level-two heading), unread (nonempty array, use ["none"] only after full coverage) and images.author and images.reviewer (each an array of objects such as `{"file":"source.pdf","pages":"3–9"}`). Use manifest paths. The sole historical exception for file identity is the incomplete MC a4ee2543 ledger. Preserve that limit on reuse.

## Routing

Set step to author → audit on 1b. A GO permits abstract → audit on 2. At either audit, route issues through correct → recheck on the same layer until resolved. After Layer 2 GO use record → approval. Keep stable IDs in findings until Claude closes them. For blocked access, fix access and resume the missing audit. A sample only covers the sample. Reduce scope explicitly and retain exclusions, or keep incomplete work open.

For each GO store by, verdict, date (YYYY-MM-DD), reviewed commit and exact scope in extraction or abstraction. Copy sourceRevision into both receipts. Preserve the original decision in review.md, including the evidence and limits. A private file or extraction change requires a new sourceRevision and 1b review. Invalidate dependent approvals. Mapping changes reopen Layer 2. Changes affecting a whole family require reviewing that family. The command checks recorded fields and Git ancestry. Humans must verify the report, version and mathematical content.

## Seven briefs

### author
Inventory every range, question, subpart, scheme and report. Preserve uncertainty, printed errors and blank pages. Show reconciliation in both directions with totals, locators, image ranges viewed, gaps and access test. Return the private index and 1b audit request. Stop before assigning methods.

### audit
Work read-only from the pinned revision. Verify access first. Read every in-scope page visually and log the ranges. For 1b compare print and extract in both directions, including layout and diagrams. For 2 first derive each requirement, method, unknown and constraint independently, then compare IDs, deductions, mark credit and report claims both ways. Return the report below for this layer alone.

### abstract
Verify 1b GO covers the exact inputs. Separate specification requirements, observations and justified deductions. Preserve material differences and conflicts. Reconcile each source item to a mapping or documented exclusion and every retained claim to evidence. Supply coverage, checks and Layer 2 audit request. Exclude teaching ideas and designs.

### correct
For each ID record the independent reading, accept or dispute with locator and reasoning, change, related cases examined, tests and remaining uncertainty. Preserve the prior decision. Give Claude the base and revised commits, changed paths and recheck scope. Leave closure to Claude.

### recheck
Read the original evidence before the author's resolution. Compare the reviewed and revised commits. Return closed, reopened or blocked for every ID with evidence and adjacent ranges checked. List any new issues separately. Give a fresh scoped verdict with explicit carry-forward limits. Use the report below.

### record
Match both receipts to the reviewed inputs and diffs. Append the decisions, resolved IDs, unread ranges and residual limitations to review.md. Update coverage and the tracker only for work carried out. Provide Harry with the remaining decisions.

### approval
Harry decides separately whether to merge, start another topic or begin later layers. Record each decision, date and scope. Leave undecided actions on hold.

## Return report and decision log

Copy once per layer and revision. Use “none” or “unread” explicitly.

- Topic, qualification, layer, reviewer, date, branch, full commit and source revision
- Files downloaded, image method, original and local ranges viewed, skipped and unreadable ranges
- Forward reconciliation, reverse reconciliation, totals, exclusions and tests actually run
- Finding ID | exercise / question / subpart | page | expected from print | recorded | mathematical difference | impact | disposition
- GO / NO-GO / BLOCKED, precise scope, prior evidence carried forward, limits and next actor

Codex appends the report reference, response per ID, changed files, correction commit and independent closure reference. Record Harry's decisions separately. Never infer approval from a green dot, fingerprint, clean test run or generated brief.

## Audit depth

Knowledge Base work is exempt from usage and token economy. A 1b or Layer 2 audit covers, for the whole scope and not a sample: every original page against the extraction (omissions) and every extracted record against print (fidelity); every textbook exercise question the draft's tables or K-step claims rely on, read in the actual file; every figure, graph, diagram, notation, mark code and report, viewed at readable size with small items zoomed; and the mathematics recomputed independently from the question data and compared with the printed scheme. A check that was skipped is a stated limit, never a silent gap, and the verdict covers only what was read. Printed errors in source papers are recorded as notes and never silently corrected. Running low on usage is a reason to stop at a clean boundary and log the unread ranges, not to thin the check.
