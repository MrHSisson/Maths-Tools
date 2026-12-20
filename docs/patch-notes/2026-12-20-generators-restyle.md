Strand: Maths

## 2026-12-20 — The four standalone PDF generators on the quiet page style

Times Tables, Negative Operations, Multiplication Methods and Functional Skills (`src/tools/Generators/`) were the oldest pages on the site: a dark-blue header bar, `border-2` and `font-bold` controls, a heavy rule under the title, blue-900 selected states. They now share one small kit, `src/shared/components/GeneratorChrome.tsx` (`GeneratorPage`, `GeneratorCard`, `GeneratorChip`, `GeneratorCheck`, `GeneratorButton`, `GeneratorLabel`, `GeneratorError`), and follow the Visual direction in `CLAUDE.md`: `PAGE_BG` page, a round Home button beside a `text-3xl` semibold title (no header bar, no divider rule), `rounded-2xl border border-slate-300 shadow-card` cards, 1px borders, semibold controls, indigo selected state and primary button, slate text.

Chrome only. The questions, option logic and printed PDFs are untouched. Small fixes on the way: Multiplication's structure choice is now three chips instead of radio buttons (same state); Negative Operations' four near-identical operation blocks are one mapped block; Times Tables' table picker is five across on a phone (ten on wider screens), the preview is one column on a phone, and the swap-this-question icon is always visible on touch screens (hover-only before). Checked at 390, 820 and 1366 wide: no sideways overflow, no console errors.

Not done: ToolShell tools (own restyle, `useRestyle`), Studio pages, the PDF/print HTML of these generators (a separate job if wanted).

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
