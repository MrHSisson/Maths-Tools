Strand: Maths

## 2026-12-20 — New | Classic design switch; the new look is the default

The ToolShell restyle no longer depends on Developing-tools mode. A per-device **Design** setting (`src/shared/designMode.ts`, localStorage `mt-design`, shared across tabs, like View as) is **New** by default, so every ToolShell tool now shows the restyle and its own phone layout; **Classic** brings back the original look. `useRestyle()` reads the setting, and `ToolShellCore` uses it in place of the Developing-tools flag. Lessons, skill links, deck tools and the other dev-only features still follow Developing-tools mode.

The switch is `DesignSwitch` (`src/shared/components/DesignSwitch.tsx`), a New | Classic control in the landing page's menu (under View as) and in each ToolShell tool's own menu. `DEFAULT_DESIGN` in `designMode.ts` is the one place to change the default.

Not yet: the Studio pages (Decision, Mechanics, Critical Path) are still separate dev-only routes, and the pages restyled in place (sandboxes, generators, 404, Visualiser) have no Classic version. Those are the next steps.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
