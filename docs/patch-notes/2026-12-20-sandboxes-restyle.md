Strand: Maths

## 2026-12-20 — Algebra Tiles and Negative Counters restyled; desktop only

The two whiteboard sandboxes (`src/tools/Interactive/AlgebraTiles.tsx`, `NegativeCounters.tsx`) had the old dark-blue header bar with a white Home label and burger. They now share `src/shared/components/SandboxChrome.tsx`: a `PAGE_BG` header with a hairline under it, a round Home button, a `font-semibold` title and a round menu button (`SandboxHeader`). Chrome only: the tray, canvas, tools, hotbar and menu contents are unchanged.

Desktop only. The sandboxes have no phone layout. `DesktopOnly` wraps each one and, on a phone (or a tablet held upright, or "View as: Mobile"), shows a short "needs a larger screen" card with a Home button instead of the sandbox. Sideways tablets and laptops get the sandbox as before. The landing page already hides Interactive Tools on mobile (Codex, `hideOnMobile`); the notice covers direct links. The Project plan Devices dots for both start with Desktop ticked and Mobile unticked, like the generators.

Checked headless at 1366×768 (menu opens, no console errors) and 390×800 (notice shown, no errors). Not done: Parallel Lines, Unit Circle and p-value explorers, Visualiser and the 404 page.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle" (now also covers the two sandboxes).
