# Viewports
- **Updated:** 2026-12-05

## Intention
Every page, tool and shell has to work on three screen sizes: phone, tablet and laptop. This playbook is how we decide what each size means and how we check it. (It is about screen sizes. The old pathway called "Sandboxes and viewports", about embedding an interactive picture inside a tool, is a different idea and belongs with the pictures playbook.)

## Decisions and rules
- **Three sizes, no fourth.** Phone, tablet, laptop. Do not add a special case for another size without a reason.
- **Phone** (up to 640px wide): ToolShell's phone layout is automatic; DecisionShell uses the click-through start screens and a fixed bottom action bar. Bespoke renderers and standalone sandboxes are checked by hand.
- **Tablet** (641 to 1180px wide, or a touch-first device up to 1400px, such as an iPad Pro in landscape): the phone's way of working, laid out landscape. The same click-through start screens and fixed bottom action bar with text labels, touch targets of at least 40px, but wider: picture beside question and steps in DecisionShell, two-column worksheet cards and a wider column in ToolShell. The Whiteboard stays, because phones have none. Portrait uses the phone's stacked layout with a small "works best in landscape" note.
- **Laptop**: the working area is about one screen tall (`STAGE_H` for Decision tools). Short screens (820px high or less) get tighter spacing.
- **One switch decides the layout.** `useLayoutMode()` in `src/shared/layoutMode.ts` is the only place that decides phone, tablet or laptop; never read `window.matchMedia("(max-width: 640px)")` in a tool or shell. The shells read it, so tools add nothing.
- **"View as"** (burger menu on the landing page: Auto, Mobile, Tablet, Desktop) overrides the layout logic per device so every shell, sandbox and diagram split follows. CSS tied to the real window width (Tailwind `lg:` and so on) still follows the actual window. New device-wide settings go in this menu.
- **Chrome follows the visual direction** in `CLAUDE.md` (fixed bottom action bar and full-screen option sheets on a phone; pictures and questions sized for the phone, not inheriting desktop size controls).
- The rule itself stays in `CLAUDE.md`, which every session reads; this playbook holds the reasons and the routine.

## Routines
**Checking a new or changed screen** (a first draft, to be corrected by Harry):
1. Check one representative size for each of the three: 390×800 for the phone, 1180×820 for the tablet (and 1024×768, then portrait at 820×1180), 1366×768 for the laptop (and 1920×1080). Add the in-between sizes when something is fiddly.
2. Prefer cheap checks first: a headless browser run with a DOM assertion (the right controls present, no console errors, nothing off the edge of the screen).
3. Take a screenshot only for a genuine layout judgement, at modest size, and rarely; otherwise leave Harry to look at the preview.
4. For a bespoke renderer or a standalone sandbox, check by hand at all three, because no shell does it for you.
5. Say in the final message which sizes you checked and which you did not.

## Tasks
Nothing yet.

## Where to read more
- `CLAUDE.md` ("What this project is": the three sizes and the "View as" menu)
- `src/shared/layoutMode.ts`
