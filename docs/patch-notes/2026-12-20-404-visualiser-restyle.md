Strand: Maths

## 2026-12-20 — 404 page and Visualiser restyled

The 404 page (`NotFound` in `src/App.tsx`) now sits on `PAGE_BG` in a `rounded-2xl` card with a 1px `slate-300` border and `shadow-card`, a `font-semibold` title and a pill Home button, in place of the old `rounded-xl` / `shadow-md` / bold card.

The Visualiser (`src/tools/TeacherTools/Visualiser.tsx`) had a dark-blue header bar. It now has the quiet header used by the sandboxes: `PAGE_BG` with a hairline, a round Home button, a `font-semibold` title and a round info button; the help panel is a light strip under it. Chrome only: the camera area stays dark, and the camera, capture and compare controls are unchanged.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
