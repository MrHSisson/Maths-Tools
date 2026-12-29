# Viewports
- **Stage:** established
- **Updated:** 2026-12-26

## Intention
Keep pages readable and usable on phones, tablets and laptops.

## Decisions and rules
- Use the phone and laptop layouts. Portrait tablets scale the phone layout and landscape tablets scale the laptop layout.
- Use the shared layout switch and keep controls easy to tap.

- Away from a big screen, `/preview` (the landing menu, when logged in) shows the site at laptop or tablet size on a phone; its Flag button saves a Fix on the tool's card. It is for layout and clicking through: it has no mouse or hover, so it does not replace a real screen before class use.

## Workflow
1. Check phone and laptop layouts.
2. Check a tablet upright at 820 × 1180 and sideways at 1180 × 820.
3. Report which sizes were checked and any remaining issues.

## References
- `CLAUDE.md`

## For agents
Check each size with a real viewport (headless Chromium); the layout follows the screen, there is no "View as" setting. Follow the current sizing rules in CLAUDE.md. Use screenshots for visual judgement when needed.

- Every tool, page and chapter card in the Project dashboard has a Devices row (Desktop, Mobile) of green dots. Generators and the two whiteboard sandboxes (Algebra Tiles, Negative Counters) are desktop only: the sandboxes show a "needs a larger screen" notice on a phone (`DesktopOnly`, `src/shared/components/SandboxChrome.tsx`).
- A page that should grow on a bigger screen (the specification hubs, through `SpecLanding`) takes `usePageScale({ width, height })` (`src/shared/pageFit.ts`) as its content's CSS `zoom`: give it the room the content really needs (not a screen size, which leaves space unused); it is enlarged on a bigger screen and shrunk in a shorter window so it does not scroll (check a window with the browser bars showing, e.g. 1280×650), 1 on the phone. Use it for other menu and overview pages; tools with a stage or a slide have their own fitting.
