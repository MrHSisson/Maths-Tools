# Human-readable view
- **Stage:** developing
- **Updated:** 2026-12-21

## Intention
Let a teacher inspect the same evidence and challenge individual claims.

## Decisions and rules
- In Project dashboard, choose Knowledge Base, expand Further Mechanics and open MC. Only registered topics open in the reader. Direct links to `/knowledge` also work. One Layer 2 record supplies both the structured and teacher-facing views.
- Keep private sources behind their existing permissions. Never embed extracted material in the public website bundle.

## Workflow
1. Sign in with Developing tools and choose a section. Read the course boundary, mathematics, task types, publisher differences, assessment evidence and reported errors in plain language.
2. Open the review panel for the recorded decisions, limits and private Drive index. For future work, for each claim expose its assumptions, evidence locator, verified range and known limitations. Allow a return to the original page.
3. Future work — record a teacher challenge against the claim ID. Reopen the affected check and refresh both views from one correction.

## References
- `specs/knowledge/decision/RUNBOOK.md`
- `specs/knowledge/methodology.md`

## For agents
Do not create an independent paraphrase store. Keep access server-side. See `docs/reference/knowledge-reader.md`.
