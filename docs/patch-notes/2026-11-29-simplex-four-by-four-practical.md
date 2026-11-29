Strand: Maths

## 2026-11-29 — Simplex: 4 × 4 back in Is it practical? (Level 3 only)

Area: `src/tools/Decision/SimplexAlgorithm.tsx`, `src/shared/decision/lpSimplexGen.ts`, `src/tests/lpSimplex.test.ts`, `docs/pathways/linear-programming.md`.

- **Is it practical? at Level 3 has a Size option again:** 3 × 3 (the default) and **4 × 4\*** (an extension unlikely to come up, ticked on purpose). Size stays hidden at Level 3 for every other sub-tool, and Level 1 and 2 never draw four variables.
- **Both methods work at 4 × 4.** Round Down And Add uses the room left (a table of the sets of additions); Test The Nearby Points lists every nearby point, which at four variables can be 16 rows. That is left uncapped on purpose, and the Method help text says why Round Down And Add is the better choice there.
- **A 4 × 4 is always bare inequalities**, whatever Wording says (a situation can only have three limits); the Wording help text says so.
- **Generator:** four variables needed a constructive design (a random corner was almost never positive with positive prices, so a question could take seconds or fail). It now searches for the corner and prices first; the three-variable path is unchanged. About 120 ms a question, no failures over 400 questions at 4 × 4, every KaTeX string renders, and the tables fit a phone.
- **Question Options popover (Decision tools):** it no longer scrolls on a normal laptop screen. More than four groups with no tabs now give the wider two-column popover with a thin divider (as in ToolShell, which the docs already said the Decision popover did), and the button grid takes three to a row when the labels fit even where a choice has a smaller line under it. Swept every Decision tool, sub-tool and level at 1366 × 768: none scrolls.
- **Whole-number working tables** (nearby points, room left, sets to add): the tableau's objective-row rule is gone from them (a line above and below the first row, which is not the objective row), leaving the header rule and a vertical rule between the variables and the values or outputs.

Agent: Claude Code
Notes: planner Build Log block "Simplex: 4 × 4 back in Is it practical?, options popover split, table lines (Claude Code)"; pull request 186.
