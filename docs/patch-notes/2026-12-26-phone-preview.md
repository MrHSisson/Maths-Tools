Strand: Maths

## 2026-12-26 — Bigger screen preview, with Flag
- New page `/preview` (landing menu when logged in): the site at laptop, large screen or tablet size, shrunk to fit a phone, with zoom, a tool picker, Home, Back and Reload.
- Flag saves a note, the screen size and the page address as a Fix on the tool's card (or on a "Flagged in the preview" card).
- Inside the preview the site ignores the phone's touch screen (`coarsePointer()` in `src/shared/layoutMode.ts`).
- Not done: a flag does not bring back the exact random question; no mouse or hover; dragging and Safari on a real phone are untested.

Agent: Claude Code
Notes: Maths Tools — Build Log, Bigger screen preview.
