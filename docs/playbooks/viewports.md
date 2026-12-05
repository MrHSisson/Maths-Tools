# Viewports
- **Stage:** established
- **Updated:** 2026-12-05

## Intention
Every page has to work on a phone, a tablet and a laptop.

## Decisions and rules
- There are three sizes and no more: phone, tablet, laptop.
- A tablet works like a phone, just wider. The whiteboard stays on a tablet.
- One switch in the code decides which size we are on. Pages never measure the screen themselves.
- The "View as" menu on the home page lets us pretend to be any of the three.
- Buttons are big enough to tap.

## Routines
**Checking a screen** (a first draft: Harry to correct)
1. Look at it once on each size: phone, tablet, laptop.
2. Quick automatic checks first; a screenshot only when we need to judge the look.
3. Say which sizes you checked, and which you didn't.

## Tasks
Nothing yet.

## Where to read more
- The rule in `CLAUDE.md` ("What this project is").

## For agents
Everything below is detail for sessions. It is folded away in the Project plan.

- **Phone:** up to 640px wide, check at 390×800. ToolShell's phone layout is automatic. DecisionShell uses click-through start screens and a fixed bottom action bar. Bespoke renderers and standalone sandboxes must be checked by hand.
- **Tablet:** 641 to 1180px wide, or a touch-first device (`pointer: coarse`) up to 1400px (an iPad Pro in landscape). Check at 1180×820 and 1024×768, then portrait at 820×1180 and 768×1024 (the phone's stacked layout, with a small "works best in landscape" note). Same click-through start screens and fixed bottom bar with text labels; touch targets at least 40px; picture beside question and steps in DecisionShell; two-column worksheet cards and a wider column in ToolShell.
- **Laptop:** check at 1366×768 and 1920×1080. The working area is about one screen tall (`STAGE_H` for Decision tools). Screens 820px high or less get tighter spacing.
- **The switch:** `useLayoutMode()` in `src/shared/layoutMode.ts`. Never read `window.matchMedia("(max-width: 640px)")` in a tool or shell. The shells read it; tools add nothing.
- **View as:** Auto, Mobile, Tablet, Desktop, stored per device by `setViewOverride`. It changes the layout logic only; CSS tied to the real window width (Tailwind `lg:` and so on) still follows the actual window. New device-wide settings go in this menu.
- **Visual direction** (fixed bottom action bar and full-screen option sheets on a phone; pictures and questions sized for the phone, not inheriting desktop size controls) is in `CLAUDE.md`.
- **Do not add a fourth size** without a reason.
- **Cheap checks first:** a headless browser run with a DOM assertion (right controls present, no console errors, nothing off the edge). One screenshot at modest size, only for a layout judgement.
- **Not this:** the old pathway "Sandboxes and viewports" was about embedding an interactive picture inside a tool, a different idea; it belongs with the pictures playbook.
