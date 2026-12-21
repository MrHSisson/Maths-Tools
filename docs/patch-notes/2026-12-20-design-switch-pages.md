Strand: Maths

## 2026-12-20 — Classic versions behind the Design switch: Decision and Mechanics, generators, sandboxes, Visualiser, 404

The New | Classic switch now covers more than the ToolShell tools.

- **Decision, Further Mechanics and Critical Path tools.** Each tool's own route (for example `/minimum-spanning-tree`) opens its Studio page when Design is New and the DecisionShell page when it is Classic. The registry carries this as `newLoad` on the tool, built from `STUDIO_PAGE` (now in `src/registry.ts`); `App.tsx` picks the page with `useDesign()`. Network Flows' route opens the first Studio flow page, which sends the visitor to the right one of the six. The `/studio-*` routes still work as before; turning to Classic on one goes to the tool's own route (`CLASSIC_ROUTE`). The two hub pages link to the Studio pages in New (they followed Developing-tools mode before).
- **The four PDF generators.** Times Tables, Negative Operations, Multiplication Methods and Functional Skills keep their restyled page as the New design; their pre-restyle pages are in `src/classic/` and open when Design is Classic (registry `classicLoad`).
- **Sandboxes, Visualiser and the 404 page.** These switch in place: Classic brings back the dark-blue bar (and the sandboxes' phone layout, with no "needs a larger screen" notice).
- **Where the switch is.** `DesignSwitch` is in the landing menu, every ToolShell and Decision shell menu, the Studio pages' "…" menu and topic page, the sandboxes' menus and the Visualiser's information panel. The 404 page has no menu, so it follows the setting.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
