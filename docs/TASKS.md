# Tasks

This file now keeps only the recurring jobs and a short log of tasks done recently. Open tasks live on their cards in the Project dashboard. A task is small and about one tool, sub-tool, deck or screen; it may fall under a playbook in `docs/playbooks/`, but it is not across the board (that is a playbook item, on the playbook's card in the Project dashboard). Tool-level tasks also live on that tool's card in the Project dashboard.

**A task is added only when Harry asks for it, or when it has been suggested in chat and Harry approves.** Do not add tasks (or pathway next steps) on your own initiative; suggest them in chat instead.

**Format:** one `### ` heading per task under a status heading, then a line on what and why, and `Links:` if it has any. Status headings: In progress · Open · Recurring · Done (recent). Move a task when its status changes; delete done tasks after a month.

## In progress

Nothing at the moment.

## Open

None here. Open tasks live on their cards in the Project dashboard (a task is small and about one tool, sub-tool, deck or screen).

## Recurring

### Tool review cycle
Each tool is reviewed when we reach it; the record is that tool's dashboard note.

### Three screen sizes
Anything visual is checked at phone, tablet and laptop (see `CLAUDE.md`).

## Done (recent)

### Networks at a glance

The Decision hub has a Developing tools draft comparing three objectives on the same network, with an A4 print layout.

### Decks: see new deck content before its code is merged
Done 2026-11-21 on branch `claude/great-heisenberg-5a3nko` (pull request 146), takes effect when merged and deployed. The deck server now keeps a question that needs newer code (a new question format or rectilinear shape or version), the site shows "This needs a newer version of the site" for it, and a branch preview (same storage) draws it properly; a deck with such content cannot be published. A separate preview database and bypass secret were judged not needed; `.claude/settings.json` allows the routine deck commands (whether a push still prompts is to be confirmed after the merge).
Links: `scripts/deck.mjs`, `api/_decks.ts`, `docs/reference/decks.md`

### Critical Path: a backward pass of its own
Done 2026-11-10. A **Backward pass** sub-tool (AS, skills practice, three levels like Forward pass): every earliest start is given with the minimum time at End, and the student fills in the latest finishes, working back from End. Paired with DE2 on the Decision Maths hub; Full analysis moved to DE3.
Links: `src/shared/decision/CpaTool.tsx`, `src/shared/decision/cpa.ts` (`cpaBackward`), `src/shared/decision/cpaSolve.ts`, `src/tools/Decision/decisionSpec.ts`.
