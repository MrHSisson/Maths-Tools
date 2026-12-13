# Reusing lesson diagrams

Run `npm run -s lesson -- find "sharing in a ratio"`. Use `find list` for indexed names. A result names a builder where available, the implementation and a local slide example where found. Counts cover matching slides in repository snapshots. A missing print route means worksheet support is unconfirmed.

## Worked example

Use the existing deck builder. One part is £8, so the total is £64.

```ts
Q.share("share-a", {names:["Amy","Bo"],parts:[3,5],partValue:8,ctx:"money",ask:"both"})
```

For guided practice, choose **File → Worksheets → Copy sharing bar questions to A4** or extract one slide from a deck JSON file.

```sh
node scripts/worksheet.mjs bars src/decks/data/ratio-sharing.json rsh-wb-a > new-bars.json
npm run -s lesson -- proof new-bars.json
```

Omit the slide ID to include all eligible slides in deck order. Each becomes one section. Only fixed open sharing questions with complete worked rows transfer. Check the count and answers. Pupils see names and empty boxes. The key uses the final worked values. For changed numbers, regenerate from the question builder. Editing worksheet text alone leaves diagram values unchanged. Use text-only copy if pupils should draw the model.

## When a route is missing

1. Search the [core representations](reference/pictures.md) and existing tool first. Configure or combine existing pieces. Record the mathematical need before adding a new renderer.
2. Keep one data model and derive question and solution states from it. Follow `sharingSheet` for the adapter, `api/_worksheet.ts` for input checks and `SharingBars` for measured print sizing. Exclude solution fields from pupil data.
3. Add one entry to `scripts/representations.mjs` with search terms, builder, path and verified print route. Run `node scripts/representations.test.mjs`. Add a transfer test, proof the deck and both copies, then inspect labels, answer visibility and greyscale legibility.
