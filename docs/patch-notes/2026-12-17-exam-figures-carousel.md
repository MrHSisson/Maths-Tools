Strand: Maths

## 2026-12-17 — Studio exam pages: a carousel of figures, turned by a button in the part

An exam-style question that gives two figures (the Network flows exam's "Figure 1 … Figure 2" chains) now shows them as pages of one carousel in the left main spot, on the laptop and the phone. Figure 1 is on show when the question opens; nothing turns by itself when a part is chosen. A part about another figure has a small button (Figure 1, Figure 2) that turns the carousel to it; dots and the swipe do the same. The one time it moves without a press is when a part's answer is revealed: it turns to the figure the answer is drawn on. A question with one figure is unchanged. It uses the existing `ExamPart.figure` data (already used by the printed paper and the old exam pages) and the `PanelStrip` carousel, so no generator changed.

**Still to do / next** — look at it by eye on a real phone and tablet with real network drawings (checked only with stand-in figures at 1366 and 390 wide); the Network + matrix pair on exam pages (`parts`) is a different thing and is not done; a table as a named second figure for the Linear Programming lab is not built. The planner was not updated.

Agent: Claude Code
Notes: Branch claude/sweet-knuth-rmdkow. Files: `src/shared/studio/ExamStudio.tsx`, `src/tests/examStudioFigures.test.ts`, `docs/playbooks/studio-migration.md`.
