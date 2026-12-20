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
