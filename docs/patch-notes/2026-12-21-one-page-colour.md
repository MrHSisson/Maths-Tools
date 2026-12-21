Strand: Maths

## 2026-12-21 — One page colour everywhere

Every page now sits on `PAGE_BG` (`#f8f9fb`, `src/shared/colors.ts`). Changed: the site-wide default in `src/index.css` (was the warm `#f5f3f0`, which Representations and any page without its own colour showed), the landing page and Decks gallery (were white), Worksheets home (was `stone-50`), the worksheet editor (`studio.css`, was `#f4f4f3`), the Representations library (`gallery.css`, was `#fafaf9`), and the install theme / background colour in `index.html` and `manifest.webmanifest`. The Visualiser's dark camera area is unchanged on purpose.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
