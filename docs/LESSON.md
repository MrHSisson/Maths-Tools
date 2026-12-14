# One routine for decks and worksheets

Harry gives the teaching direction in ordinary language. For example, “Year 8, share in a ratio using bars, start with two parts, finish with three, then independent practice.” The agent runs the commands. Use Node 22.18+.

1. **Plan once.** Keep the requested sequence, method and stopping point. For edits, pull the shared deck first with `npm run -s deck -- pull ID`. Find one precedent with `npm run -s lesson -- plan "sharing in a ratio bar model" --live`. Omit `--live` offline. Use `--like ID` for a named model or `--full` for alternatives. Read the suggested slides and relevant script section. Record the range and teaching move in the spec.
2. **Draft.** Preflight each tool with `npm run -s deck -- preflight ID`. For a visual, run `npm run -s lesson -- find "ratio sharing bar model"` with the teaching purpose. For gallery models use [one model for both builders](representations.md#one-model-for-both-builders). Otherwise reuse the returned builder and print route. For a gap use [the extension steps](representations.md). Get Harry’s layout approval via `npm run -s deck -- looks SCRIPT`. Model, hand over, then vary one feature at a time with fresh numbers. Match the worksheet to the handover. Start a standalone sheet with `node scripts/worksheet.mjs sample > new-sheet.json` using a fresh filename.
3. **Proof once.** Run the following on the final draft.

```sh
npm run -s lesson -- proof lesson.build.ts --sheet new-sheet.json --route "Two parts > Three parts"
```

Use real slide headings for the route. Omit saved routes and absent handouts. A worksheet alone, brief, deck JSON or local ID also works. Proof edited JSON directly to preserve manual changes. Use `check` instead of `proof` for quick iterations only.

Inspect every slide state, pupil and answer page, and review notes in the output folder. Independently solve the maths. Check spacing and teaching order. Open detailed logs only for problems. Proof writes local drafts only. Follow [release rules](design/DECK_BUILD_CHECKLIST.md) before sharing. Consult [style](design/LESSON_STYLE.md) or [worksheet formats](worksheet-studio.md) for exceptions.
