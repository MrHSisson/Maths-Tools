Strand: Maths

## 2026-12-14 — Studio phone working: an open page, not folded lines

- On a phone the Studio working pop-up (`WorkingPopup` → `PhoneWorking`) now keeps every step so far open at reading size (16px steps, tableaus at full width, no shrink), like the old Decision-shell phone page, instead of folding finished steps to one small line. Back / Next and "Step n of N" still reveal it step by step, and the page scrolls so the newest step sits at the top with the step before it above. A pinned graph (graph tools) stays at the top.
- The open page is plain: no outline round each step, no tick or number badge, just the step's words (14px) then its tableau (drawn larger, 1.25×), like the old phone page.
- Phone only: tablets and laptops keep their split layout. `PhoneWorking` gained an `open` prop; the default (folded) behaviour is unchanged for other callers.
- Checked at 390×800 on Studio Simplex: no sideways scroll, no console errors.

Agent: Claude Code
Notes: Maths Tools — Build Log (agent:claude-code)
