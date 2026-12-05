# Question Options selector
- **Stage:** established
- **Updated:** 2026-12-05

## Intention
The Question Options popover is how a teacher shapes what a tool asks. It should show a few groups first and keep the rest one tap away.

## Decisions and rules
- Group by what the choice does: what is asked, the numbers, notation, method, the answer, support.
- Choose the control by whether choices can combine, not by how hard they are.
- A single-choice control always has a default.
- Changing an option never throws the current question away.
- Every option has a one-line explanation.

## Routines
Reviewing a tool's options: regroup into the standard groups, check every option is explained, then calibrate.

## Tasks
- Layered popover: show a few groups first for the six tools with 13 to 20 options.

## Where to read more
- `docs/reference/options-and-calibration.md`, `docs/reference/decision-options-audit.md`

## For agents
- Rules R11, R14, R19 to R26 in CLAUDE.md apply. Tabs inside the popover cover the six biggest tools for now (`qoTabs.test.ts`).

**From `layered-question-options.md`**

**Intention (older notes)**
Split the options popover into layers (what is asked, the numbers, notation, method, the answer, support) so a teacher meets a few groups first and opens the rest on demand.

**Progress (older notes)**
Not started. The six tools with 13 to 20 options (Rounding, Comparing & Ordering, Binomial Expansion, File Sizes, Speed Distance Time, Order of Operations) are covered for now by tabs inside the popover (2026-10-27, tested by `qoTabs.test.ts`).

**Next steps (older notes)**
Revisit once those tools' options have been regrouped into the six groups during each tool's review.

**Where to read more (older notes)**
`docs/reference/options-and-calibration.md`.
