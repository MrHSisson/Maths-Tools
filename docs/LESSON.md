# One routine for decks and worksheets

[Teacher controls and recovery](TEACHING.md) · [Audit and release gates](LESSON_AUDIT.md)

Harry gives the teaching direction in ordinary language. For example, “Year 8, share in a ratio using bars, start with two parts, finish with three, then independent practice.” The agent runs the commands. Use Node 22.18+.

1. **Plan once.** Keep the requested sequence, method and stopping point. For edits, compare the current shared export with the local JSON and build source first. Preserve both outside tracked files. If they diverge, identify manual changes and keep them in the working version. Only with a clean, backed-up target refresh using `npm run -s deck -- pull ID`. Find one precedent with `npm run -s lesson -- plan "sharing in a ratio bar model" --live`. Omit `--live` offline. Use `--like ID` for a named model or `--full` for alternatives. Read the suggested slides and relevant script section. Record the range and teaching move in the spec.
2. **Draft.** Preflight each tool with `npm run -s deck -- preflight ID`. For a visual, run `npm run -s lesson -- find "ratio sharing bar model"` with the teaching purpose. For gallery models use [one model for both builders](representations.md#one-model-for-both-builders). Otherwise reuse the returned builder and print route. For a gap use [the extension steps](representations.md). Get Harry’s layout approval via `npm run -s deck -- looks SCRIPT`. Model, hand over, then vary one feature at a time with fresh numbers. Match the worksheet to the handover. Start a standalone sheet with `node scripts/worksheet.mjs sample > new-sheet.json` using a fresh filename.
3. **Proof once.** Run the following on the final draft.

```sh
npm run -s lesson -- proof lesson.build.ts --sheet new-sheet.json --route "Two parts > Three parts"
```

Use real slide headings for the route. Omit saved routes and absent handouts. A worksheet alone, brief, deck JSON or local ID also works. Proof edited JSON directly to preserve manual changes. Use `check` instead of `proof` for quick iterations only.

Inspect every slide state, pupil and answer page, and review notes in the output folder. Independently solve the maths. Check spacing and teaching order. Open detailed logs only for problems. Proof writes local drafts only. Follow [release rules](design/DECK_BUILD_CHECKLIST.md) before sharing. Consult [style](design/LESSON_STYLE.md) or [worksheet formats](worksheet-studio.md) for exceptions.

## Check editor changes

With a local build running, set SMOKE_URL to its origin and run `npm run smoke:recovery`. This checks all four insertion routes, reload, save traffic, Apply and Undo, then the worksheet history boundary. Use a disposable browser context. For layout or print changes also run `npm run smoke:deck-layout -- ID` and `npm run smoke:deck-print -- ID`. The latter checks physical Chromium PDF counts as well as the print document. Inspect actual pages for labels, overlap and mathematical correctness.

## Handoff for Codex and Claude

- **Choose the source.** A live edit starts from the latest working copy. A published copy is a separate snapshot. For an authored script, check the ID, spec, slide order and hand edits before regenerating. If offline, state the snapshot used and defer overwriting anything shared.
- **Choose the output.** Pin a slide activity when its examples belong in the player. Link a Studio sheet when it needs its own filing, sections or reuse. Record which copy supplies the answer key. Keep enough space for the method Harry teaches.
- **Keep visuals consistent.** Reuse the model and renderer. Verify the same parameters in each supported tool, deck reveal and print state. Keep controls local. Record any unsupported destination. A saved preset does not update existing insertions.
- **Keep the review small.** Return the precedent and range, route, first independent example, changed slide numbers, pupil and answer proofs, unresolved warnings and save location. Inspect all pages yourself. Avoid pasting logs or the entire catalogue into the conversation.
- **Protect shared work.** Recheck the shared version before updating. On conflict export a separate copy and reconcile. Check links after copying. Distinguish local proof, shared save, public publication and branch deployment in the handoff.
