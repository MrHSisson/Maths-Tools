Strand: Maths

## 2026-12-04 — The Tools dashboard is retired; the Project plan replaces it

- `/admin` no longer shows the dashboard: an old bookmark opens the Project plan. The "Tools dashboard" link is gone from the Developing tools menu.
- Its tools matrix, feature tracker and guides are the Project plan's Features view, its decks overview is the Decks view, and pathways and tasks are the Pathways and Tasks views (all in full screen).
- The per-tool Review status and written notes are gone from the interface. What needs doing about a tool is a fix or a progression on its card. The notes service (`api/tool-notes.ts`) and the stored notes are untouched and nothing reads them yet.
- The docs (`AGENTS.md`, `CLAUDE.md`, `docs/END_OF_SESSION.md`) now say the Project plan, not the dashboard, and no longer ask for dashboard notes at the end of a session.

Agent: Claude Code
Notes: Build Log block not yet written (planner tools unavailable this session)
