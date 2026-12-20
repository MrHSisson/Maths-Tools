Strand: Maths

## 2026-12-20 — The four standalone PDF generators on the quiet page style

Times Tables, Negative Operations, Multiplication Methods and Functional Skills (`src/tools/Generators/`) were the oldest pages on the site: a dark-blue header bar, `border-2` and `font-bold` controls, a heavy rule under the title, blue-900 selected states. They now share one small kit, `src/shared/components/GeneratorChrome.tsx` (`GeneratorPage`, `GeneratorCard`, `GeneratorChip`, `GeneratorCheck`, `GeneratorButton`, `GeneratorLabel`, `GeneratorError`), and follow the Visual direction in `CLAUDE.md`: `PAGE_BG` page, a round Home button beside a `text-3xl` semibold title (no header bar, no divider rule), `rounded-2xl border border-slate-300 shadow-card` cards, 1px borders, semibold controls, indigo selected state and primary button, slate text.

Chrome only. The questions, option logic and printed PDFs are untouched. Small fixes on the way: Multiplication's structure choice is now three chips instead of radio buttons (same state); Negative Operations' four near-identical operation blocks are one mapped block; Times Tables' table picker is five across on a phone (ten on wider screens), the preview is one column on a phone, and the swap-this-question icon is always visible on touch screens (hover-only before). Checked at 390, 820 and 1366 wide: no sideways overflow, no console errors.

Layout pilot (Multiplication Methods): the page is now the worksheet, not a form. `GeneratorWorkspace` puts a sticky options panel on the left and a live worksheet preview on the right (it redraws as options change; Shuffle draws a new set; Download PDF is in the preview toolbar). On a phone the options fold into one card showing a one-line summary, the preview is first, and Shuffle / Download PDF are a fixed bottom bar. A question type is ticked by default so the page opens with a worksheet. The other three generators still use the stacked form layout.

Not done: the same layout for Times Tables, Negative Operations and Functional Skills (waiting for Harry's view of the pilot); ToolShell tools (own restyle, `useRestyle`), Studio pages, the PDF/print HTML of these generators (a separate job if wanted).

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
