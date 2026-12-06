Strand: Maths

## 2026-12-04 — The Tools dashboard is retired; the Project plan replaces it

- `/admin` no longer shows the dashboard: an old bookmark opens the Project plan. The "Tools dashboard" link is gone from the Developing tools menu.
- Its tools matrix, feature tracker and guides are the Project plan's Features view, its decks overview is the Decks view, and pathways and tasks are the Pathways and Tasks views (all in full screen).
- The per-tool Review status and written notes are deleted, at Harry's request: the notes service (`api/tool-notes.ts`, `api/_notes.ts`) and the notes code are removed. The stored `tool-notes.json` file in the Blob store was not read or deleted from here and can be removed in Vercel. What needs doing about a tool is a fix or a progression on its card. The matrix lost its "Reviewed" column. The tool-facts tests moved to `toolFacts.test.ts`.
- The docs (`AGENTS.md`, `CLAUDE.md`, `docs/END_OF_SESSION.md`) now say the Project plan, not the dashboard, and no longer ask for dashboard notes at the end of a session.

Agent: Claude Code
Notes: Build Log block not yet written (planner tools unavailable this session)
