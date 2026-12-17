Strand: Maths

## 2026-12-16 — Studio pictures: side by side, easier to swipe, full screen in landscape

On a Studio page the Critical Path pictures are no longer stacked or switched with arrows. The network, cascade chart, histogram being built, floats, quick sums and list of options are pages you flick through: a swipe always lands on one whole picture (no continuous scrolling), dots show where you are and jump to a page, and as the working moves on the page it is about turns into view (question page and working pop-up). Each picture fits its page; the detail is in full screen. Every picture has a full-screen button that opens it on its own screen in landscape (asks the phone for full screen and landscape; if it will not, it stays upright and re-fits when you turn the phone, never rotated by the page). The old pages are unchanged.

**Still to do / next** — test on a real iPhone and by swiping inside the turned view; pictures are small on a phone until full screen (tap-to-enlarge?); the other tools' pictures only get the full-screen button; the pinned picture height in the working pop-up (40% of the screen) may want tuning. The planner was not updated.

Agent: Claude Code
Notes: Branch claude/lucid-einstein-6o9fwc. Files: `src/shared/studio/{PanelStrip,Expandable,studioContext}`, the Network / Gantt / Histogram views, `figure.tsx`, `PhoneWorking.tsx`, `StudioSkill.tsx`, `src/shared/decision/CpaTool.tsx`.
