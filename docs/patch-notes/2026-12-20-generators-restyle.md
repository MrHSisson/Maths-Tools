Strand: Maths

## 2026-12-20 — The four standalone PDF generators on the quiet page style

Times Tables, Negative Operations, Multiplication Methods and Functional Skills (`src/tools/Generators/`) were the oldest pages on the site: a dark-blue header bar, `border-2` and `font-bold` controls, a heavy rule under the title, blue-900 selected states. They now share one small kit, `src/shared/components/GeneratorChrome.tsx` (`GeneratorPage`, `GeneratorCard`, `GeneratorChip`, `GeneratorCheck`, `GeneratorButton`, `GeneratorLabel`, `GeneratorError`), and follow the Visual direction in `CLAUDE.md`: `PAGE_BG` page, a round Home button beside a `text-3xl` semibold title (no header bar, no divider rule), `rounded-2xl border border-slate-300 shadow-card` cards, 1px borders, semibold controls, indigo selected state and primary button, slate text.

Chrome only. The questions, option logic and printed PDFs are untouched. Small fixes on the way: Multiplication's structure choice is now three chips instead of radio buttons (same state); Negative Operations' four near-identical operation blocks are one mapped block; Checked at 1024, 1366 and 1920 wide: no sideways overflow, no console errors.

New layout (Multiplication Methods, Times Tables, Negative Operations): the page is the worksheet, not a form. `GeneratorWorkspace` (in `GeneratorChrome.tsx`) puts a sticky options panel on the left and a live worksheet preview on the right. The preview redraws as options change, Shuffle draws a new set, and Download PDF (in the preview toolbar) prints exactly what is shown. Each opens with a sensible default ticked so a worksheet is already on the page (2-digit × 2-digit; times tables 2–12 multiply; addition, all sign combinations). Times Tables' "More options" popover is now a Fine-tuning section in the panel. Desktop and sideways tablet only: Harry is hiding the generators on phones, so there is no phone layout.

Functional Skills keeps its own two-column builder (topic tabs and skill tiles beside "Your worksheet"), restyled only.

Not done: ToolShell tools (own restyle, `useRestyle`), Studio pages, the PDF/print HTML of these generators.

Agent: Claude Code
Notes: Planner Handoff block "standalone Generators restyle".
