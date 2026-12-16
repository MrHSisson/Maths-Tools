Strand: Maths

## 2026-12-16 — Studio pictures: side by side, easier to swipe, full screen in landscape

On a Studio page the Critical Path pictures are no longer stacked or switched with arrows. The network, cascade chart, histogram being built, floats, quick sums and list of options sit side by side in one strip that swipes sideways and snaps to each card, with tabs that jump to a card; as the working moves on, the card it is about slides into view (the question page and the working pop-up both use it). A single wide network shows a soft fade on the edge with more beyond it and a "Swipe" cue until you swipe. Every picture has a full-screen button: it opens the picture on its own screen in landscape (asks the phone for full screen and landscape; if the phone will not, the picture is turned so you read it with the phone on its side). The old pages are unchanged.

**Still to do / next** — test on a real iPhone and by swiping inside the turned view; the other tools' pictures only get the full-screen button; the pinned picture height in the working pop-up (40% of the screen) may want tuning. The planner was not updated.

Agent: Claude Code
Notes: Branch claude/lucid-einstein-6o9fwc. Files: `src/shared/studio/{PanelStrip,EdgeFades,Expandable,studioContext}`, `figure.tsx`, `PhoneWorking.tsx`, `StudioSkill.tsx`, `src/shared/decision/CpaTool.tsx`.
