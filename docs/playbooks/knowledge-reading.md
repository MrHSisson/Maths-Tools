# Human-readable view
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Let a teacher inspect the same evidence and challenge individual claims.

## Decisions and rules
- This is a requirement for a future viewer. One Layer 2 record supplies both the structured and teacher-facing views.
- Keep private sources behind their existing permissions. Never embed extracted material in the public website bundle.

## Workflow
1. Present the course boundary, mathematics, task types, publisher differences, assessment evidence and reported errors in plain language.
2. For each claim expose its assumptions, evidence locator, verified range and known limitations. Allow a return to the original page.
3. Record a teacher challenge against the claim ID. Reopen the affected check and refresh both views from one correction.

## References
- `specs/knowledge/workflow.md`
- `specs/knowledge/methodology.md`

## For agents
Do not create an independent paraphrase store. The viewer requires a separate design decision and server-side access control.
