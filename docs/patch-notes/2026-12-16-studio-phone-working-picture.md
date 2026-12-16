Strand: Maths

## 2026-12-16 — Critical Path working keeps its picture on a phone (Studio)

On a phone, the Studio working pop-up showed only the steps for a network, flow or critical-path question: the developing picture (the activity network filling in, the cascade chart, the histogram) was missing. It is now pinned above the steps and changes with each step, for every Critical Path topic and exam part (checked at 390px wide, step by step). Network Flows, Minimum Spanning Tree, Travelling Salesperson and Route Inspection share the same pin. The picture scrolls sideways on a phone, as on the old page, and follows the activity being worked on.

**Still to do / next** — look at each topic by eye on a phone (the pinned box is a fixed 34% of the screen height); a "swipe sideways" hint on the wide networks; the Changes and Reasoning working only changes its picture a few times. The planner was not updated.

Agent: Claude Code
Notes: Branch claude/lucid-einstein-6o9fwc. Files: `src/shared/studio/PhoneWorking.tsx`, `WorkingPopup.tsx`.
