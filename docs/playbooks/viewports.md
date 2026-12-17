# Viewports
- **Stage:** established
- **Updated:** 2026-12-05

## Intention
Every page has to work on a phone and on a laptop; a tablet is one of those two, scaled.

## Decisions and rules
- There are two designs and no more: phone and laptop.
- A tablet has no design of its own (changed 2026-12-17). Held upright it shows the phone's design scaled up; held sideways it shows the laptop's design shrunk to fit. The whiteboard is there sideways, not upright.
- One switch in the code decides which size we are on. Pages never measure the screen themselves.
- The "View as" menu on the home page lets us pretend to be any of the three.
- Buttons are big enough to tap.

## Routines
**Checking a screen** (a first draft: Harry to correct)
1. Look at it once on each design: phone, laptop; then a tablet upright (820×1180) and sideways (1180×820) to see the scaling.
2. Quick automatic checks first; a screenshot only when we need to judge the look.
3. Say which sizes you checked, and which you didn't.

## Where to read more
- The rule in `CLAUDE.md` ("What this project is").

## For agents
Everything below is detail for sessions. It is folded away in the Project plan.

- **Phone:** up to 640px wide, check at 390×800. ToolShell's phone layout is automatic. DecisionShell uses click-through start screens and a fixed bottom action bar. Bespoke renderers and standalone sandboxes must be checked by hand.
- **Tablet:** not a design. A touch tablet (`pointer: coarse`, shorter side over 600px) is laid out by `useTabletViewport()` at 480px wide when upright (the phone's design, scaled about 1.6 to 1.7 times) and 1366px wide when sideways (the laptop's design, shrunk to about 0.85); the browser does the scaling by the viewport tag, so media queries and `useLayoutMode()` see the phone or the laptop. Without a touch screen (a narrow browser window) `layoutModeOf` calls any window held upright (taller than wide) up to 1180px wide a phone. Check in headless Chromium at 820×1180 and 1180×820 by setting the width the tag would give (480 and 1366), since only a real tablet scales. The old shells' `isTablet` branches are dead and can be deleted.
- **Laptop:** check at 1366×768 and 1920×1080. The working area is about one screen tall (`STAGE_H` for Decision tools). Screens 820px high or less get tighter spacing.
- **The switch:** `useLayoutMode()` in `src/shared/layoutMode.ts`. Never read `window.matchMedia("(max-width: 640px)")` in a tool or shell. The shells read it; tools add nothing.
- **View as:** Auto, Mobile, Desktop, stored per device by `setViewOverride`. It changes the layout logic only; CSS tied to the real window width (Tailwind `lg:` and so on) still follows the actual window. New device-wide settings go in this menu.
- **Visual direction** (fixed bottom action bar and full-screen option sheets on a phone; pictures and questions sized for the phone, not inheriting desktop size controls) is in `CLAUDE.md`.
- **Do not add a fourth size** without a reason.
- **Cheap checks first:** a headless browser run with a DOM assertion (right controls present, no console errors, nothing off the edge). One screenshot at modest size, only for a layout judgement.
- **Not this:** the old pathway "Sandboxes and viewports" was about embedding an interactive picture inside a tool, a different idea; it belongs with the pictures playbook.
