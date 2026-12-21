Strand: Maths

## 2026-12-21 — Admin log in replaces the Developing-tools switch; no first-visit pop-ups

The landing page menu no longer has a "Developing tools" toggle: being signed in is all it ever meant, so it is now an **Admin log in** (password form) and, when signed in, a stylised **Project plan** button and a **Log out of admin** button. The session, the API and what admin unlocks are unchanged.

"About this tool" no longer opens by itself on a first visit, and "Show tool tips again" is gone from the menu: the (i) on each topics page and the menu item open it. Removed from ToolShell, DecisionShell, CSShell, Unit Circle and Parallel Lines; `shouldAutoOpenAbout`, `markAboutSeen`, `resetAboutSeen` and `setLivePaths` are deleted from `src/shared/about.ts`.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
