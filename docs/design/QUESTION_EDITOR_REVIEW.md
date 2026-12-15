# Editing a question during lesson preparation

13 December 2026 · Review of the deck editor branch

Double-clicking a question in a grid now opens that item. The editor uses
the rendered cell bounds and finds the question by ID in a recovered draft.
Opening from the toolbar keeps the previous draft selection when available.

## What a teacher can do today

| Starting point | Route and result | Remaining friction |
| --- | --- | --- |
| Fixed practice | Questions → Write → One at a time or New slide → Questions → Fixed question set. Double-click the element to edit the slide's own questions. | A single correction still opens the whole workspace. |
| Question grid | Questions → Write → Question grid. Open responses only. Items can be selected from the numbered list. | Preview shows an individual question. It cannot tell the teacher whether a longer prompt fits the grid. |
| Open response | Edit Question, Answer and Worked steps. Use Σ at the cursor. Each nonblank working line becomes one reveal. | The preview restarts when wording changes. |
| Multiple choice | Format → Multiple choice. Edit options, correct answers and reasoning. | Changing format can reset options. A warning now precedes the reset. |
| Student claims | Format → Compare students’ claims. Edit speakers, statements and optional choices. | The preview and form compete for space at small widths. |
| Find the first error | Format → Find the first error. Edit LaTeX lines and mark the first wrong line. | The raw LaTeX fields differ from normal question text. |
| Rectilinear problem | Format → Rectilinear shape from an open response. Edit the dimensions that generate the question and solution. | Conversion replaces the original problem. Duplicate first to keep both. |
| Depth | Choose a card, preview it, then edit the slide's copy. A standalone card has one answer face. | A built-in visual can restrict wording and choices. Removing the diagram changes what is editable. |
| Live generator | Questions → Generate → Live question. Configure tool, subtopic, level, option pools, variables, layout and instruction. | The sample is illustrative. Regenerating it does not replace a specific fixed question. |
| Book activity | Questions → Generate → Worksheet. Choose a generator and worksheet options. Authored sheets instead use the question workspace. | The difference between a generated worksheet and an editable fixed set is hard to anticipate. |
| Legacy practice | Existing bank references are materialised as slide-owned copies. | Missing source questions still need manual replacement. |

## Decisions for the next pass

1. **Preview the whole slide.** Add a switch between the selected item and a view rendered by the actual slide canvas. Check a grid, printed activity, both full-width layouts, both writing-space layouts and a Depth card. Give each reveal a stable starting point after text edits.
2. **Replace one question safely.** Offer a sample only for compatible tools. Show the proposed question, answer and steps before replacement. Preserve the other items, the slide layout and the order. One Undo should restore the previous set.
3. **Separate touch testing from desktop checks.** Test the move arrows and maths keyboard on a physical tablet. Keep the arrows available alongside drag reordering.

## Checks performed

A local Chromium walkthrough used five fixed ratio questions. It exercised a
multi-line edit, accidental close, removal and restoration, dragging to third
place, applying the set and checking the deck handed to Present. A second check opened cells 5, 1 and 4 of a two-column grid and verified their worked steps. The other
routes above were traced in the source. No live lesson was edited.
