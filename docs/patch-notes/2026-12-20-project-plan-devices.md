Strand: Maths

## 2026-12-20 — Project plan: Desktop and Mobile on every tool and page card

Every tool and page card in the Project plan now has a **Devices** row of two green dots, Desktop and Mobile, tapped to set like the chapter progress dots (they are plan nodes, `device:<tool>:desktop` and `:mobile`, kept out of the task counts and lists). The first tick is seeded in `src/projectPlan/catalogue.ts`: everything starts on Desktop; Mobile starts ticked except for the four PDF generators, which are desktop only. The Mobile ticks for the other tools are a starting assumption, not a checked fact: untick any that do not work on a phone (the Visualiser's camera is one to check).

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle" (now also covers `src/projectPlan/`).
