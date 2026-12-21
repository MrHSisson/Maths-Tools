Strand: Maths

## 2026-12-21 — "View as" removed from the landing menu

The landing page menu no longer has **View as** (Auto | Mobile | Desktop): the layout always follows the screen. The override in `src/shared/layoutMode.ts` is now always automatic, so a device that had saved a Mobile or Desktop choice goes back to automatic instead of being stuck with it. To check the other size, use a real viewport (headless browser or the browser's device mode). `CLAUDE.md`, `docs/FEATURES.md`, `docs/playbooks/viewports.md` and `docs/HOW_A_TOOL_IS_BUILT.md` are updated.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
