# Depth
- **Stage:** established
- **Updated:** 2026-12-05

## Intention
A bank of fixed, hand-written questions a teacher dips into by purpose (diagnose, explain, extend) instead of a slide deck.

## Decisions and rules
- Depth items are written by hand, never generated.
- Each wrong answer names the mistake behind it.
- The question never moves when the answer shows.
- Speakers come from the named cast; Feathers the owl is a mascot only.
- Never put three Depth slides in a row in a deck.

## Routines
Writing a bank: use the Depth spec template, one item at a time, then Harry reviews the wording.

## Tasks
- Harry reviews the live banks for wording and missing mistakes.
- Re-level the Significant Figures bank.
- A printable hinge-question sheet.

## Where to read more
- `docs/reference/depth-teach-lessons.md`, `docs/design/CAST.md`, `specs/depth/`

## For agents
- Banks live: Order of Operations, Rounding, Sig. Figs, Speed Distance Time, Indices, Estimation, Ratio Sharing.

**From `depth.md`**

**Intention (older notes)**
A bank of fixed, hand-written questions a teacher dips into by purpose (diagnose, explain, extend) and level, instead of a rigid slide deck.

**Progress (older notes)**
- A shared ToolShell mode (`depthItems`, the Depth tab) that follows the Question Options: two slides per question (question, then answer), named misconceptions on every wrong option, adaptive "class secure / not secure" links, a cross-level Start here check, deep links, a phone layout and a Present mode.
- A cast of eight named speakers, and Feathers the owl as a mascot only (no speech bubbles, no teacher notes, since 2026-11-01). One shared `DepthSlide` draws a card the same on the tool page and on a deck slide: the question never moves when the answer is shown, the level label stays top-left, speakers alternate left and right, one type scale. A card can be opened and tweaked in a deck (**Edit card**, or **Edit in a deck** from the tool's Depth section); the retired `teacherNote` / `prompt` / `takeaway` fields are gone from every bank.
- Banks live: Order of Operations, Rounding (with a number-line scaffold), Identify Sig. Figs, Speed Distance & Time (all four tabs), Indices. Estimation has a bank used by its deck. Ratio Sharing (2026-11-15): 15 items in three levels on the ideas (sharing a total, a known share or a difference, choosing and three parts), ten `sharing-…` misconception tags, the cards used as the discussion slides of the Sharing in a Ratio deck.

**Next steps (older notes)**
- Harry reviews the live banks for wording, missing misconceptions and routes.
- Re-level the Significant Figures bank onto the zeros ladder (`specs/rounding-sf-levels.md`), or add zero-themed items.
- Add a Depth section to the tool spec template, and write a bank as each tool passes its review.
- A printable hinge-question sheet from a chosen set of items.

**Where to read more (older notes)**
`docs/reference/depth-teach-lessons.md`, `docs/design/CAST.md`, `docs/design/templates/DEPTH_SPEC_TEMPLATE.md`, `specs/depth/`.
