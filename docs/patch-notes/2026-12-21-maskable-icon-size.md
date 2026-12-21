Strand: Maths

## 2026-12-21 — Maths Tools home-screen icon: calculator smaller inside its circle

On Android the home screen crops the installable icon to a circle, and the calculator filled it more than the other app icons. The maskable icon (`public/icon-maskable-512.png`) is redrawn from `public/favicon.svg` with the calculator at 80% of its size on the full-bleed blue (about the same height and width as the football-pitch icon). The browser, standard and Apple icons are unchanged. Icon URLs in the manifest and `index.html` are now `?v=6` so installs refresh; an already-installed home-screen icon may need removing and adding again.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
