# Reusing lesson diagrams

Browse `/representations` and choose a model. **New worksheet** opens a fresh Studio draft. For mixed practice, use **Add to selection** for each example and **Use selection** to create one question per example. Selections last until you leave or refresh the gallery. In the standalone gallery use **Export selection**, then **Import JSON** in Studio. Grapher Lab is a separate explorer.
Run `npm run -s lesson -- find "sharing in a ratio"`. Use `find list` for indexed names. A result names a builder where available, the implementation and a local slide example where found. Counts cover matching slides in repository snapshots. A missing print route means worksheet support is unconfirmed.

## Insert into an existing resource

- In the desktop deck editor select the preceding slide, then **New slide → Representations**. Choose a model or saved preset, preview the answer and insert. Undo works as for any new slide.
- In a sectioned worksheet select the preceding part, then **Representations → Insert after this part**. The new part uses that section’s instructions and column settings. For a different task, start a section first. Text-only grids do not offer diagram insertion.
- Saved presets stay in this browser unless you choose **Save to Shared**. Each insertion is a copy. Editing a slide or worksheet does not update a preset or other copies.

## One model for both builders

Use the same parameters for matching examples. For independent practice vary one parameter and regenerate the item. Keep the worksheet prompt and answer together.

```ts
import {S} from "/src/decks/builder";
import {representationItem, type Model} from "/src/representations/presets";
const graph:Model={kind:"axes",line:{slope:2,intercept:1}};
const slide=S.representation("plot-1",graph);
const part=representationItem(graph);
```

For a one-item Studio export, use `readPreset("example", jsonText).model` from the presets module. Use the normal lesson proof for both outputs.

## Worked example

Use the existing deck builder. One part is £8, so the total is £64.

```ts
Q.share("share-a", {names:["Amy","Bo"],parts:[3,5],partValue:8,bar:true,ctx:"money",ask:"both"})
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

## Shared profiles and authoring

Use the same model and renderer across tools, decks and worksheets. `src/shared/representations/profiles.ts` sets environment sizes. The caller selects the visible stage, adds controls and supplies the available space. Keep arithmetic out of sizing code. A new controller should import shared components directly so a printable question can load without the deck editor or tool shell.

| Family | Supported today | Next gap |
|---|---|---|
| Quadratic graphs | Grapher Lab calculations, staged slides, printable sketches and gallery controls | Independent axis bounds and multiple boundaries |
| Triangle angles | Shared drawing for tool, slides and print. Interior, isosceles and exterior problems. | Side lengths and dimensions |
| Sharing bars | Tool and deck use the same working steps. Studio uses the final rows to draw structure and answers. | Independent editing of imported names and values |
| Ratio tables | Shared tool, deck and Studio renderer | Studio supports a two-column integer scale, without animated arrows |
| Area models | Deck and Studio use one partition grid and value calculation | No dedicated tool connected yet |
| Number lines | The integer tool, deck and Studio share signed jumps. Repeated addition retains its own forward sequence | Multiple signed jumps |
| Prime Venn and factor trees | Teaching scenes share the calculations. Slides and Studio share tree drawing and Venn geometry. | Interactive reveals stay with each controller |
| Axes and number grids | Individual surfaces or deck printing | Review worksheet adapters |
| Place value | Powers of 10, deck and Studio share column sets and movement rows | Decimal arithmetic uses its own carries and exchanges |
| Algebra tiles, counters | Tool or shared component | Review interactive state before moving controls |

Choose **Multiplication and proportion** in Studio or run `node scripts/worksheet.mjs diagrams > new-models.json`. Use the Diagram menu inside a textbook section. Generated prompts and answers track numeric edits. Hand-edited wording is preserved, so check it after changing a value. In scripts use `withDiagram({question:"",answer:""}, diagram)` from the worksheet model to calculate both strings. Imported JSON must include both strings.

For migration work run `npm run -s lesson -- audit` once. Add `--full` to get candidate paths. This scans source names and references, including inline SVGs outside indexed families. Counts include types and imports. They do not establish that a renderer is duplicated. Check the actual drawing path before migration. For routine authoring use only `find`.

When adding a model, register its search terms and source path, test its visibility states in `src/tests/representationProfiles.test.ts`, and proof all supported surfaces. Preserve old deck element and sheet data formats. Keep specialist renderers where the underlying geometry differs.

## Signed jumps

Choose **Add slide → Diagrams → Signed jump** or **Diagram → Signed jump** in a textbook worksheet section. Set Start (−20 to 20) and Change (−12 to 12). A negative change moves left. The start appears first, then the landing on click or in the answer copy. Use a neutral slide title when changing the numbers manually.

Agents can use `S.integerLine("jump","Crossing zero",3,-7)` and `withDiagram({question:"",answer:""},{kind:"integerLine",start:3,change:-7})`. Run `node scripts/worksheet.mjs integers > new-jumps.json` for a complete sample. For repeated forward jumps use `S.numberLine` as before.

## Factor trees and prime Venn diagrams

Choose **Prime factors, HCF and LCM** in Worksheet Studio or use **Diagram → Factor tree** or **Prime Venn** in a textbook section. Values run from 2 to 120. The tree splits by the smallest prime each time. Other valid splits can give the same prime product. **Give shared factors** pre-fills the intersection, matching repeated primes one for one. The key includes every tile.

For a starter run `node scripts/worksheet.mjs primes > new-primes.json`. To generate just one pair, use `withDiagram({question:"",answer:""},{kind:"primeVenn",a:24,b:36,sharedGiven:true})`. For a tree supply `{kind:"factorTree",n:24}`. Keep prime pairs numeric so both the printed diagram and its answer derive from the same inputs. Use `S.factorTree` with `autoTree(n)` for staged deck splits, and `S.vennSheet` for pinned Venn handouts.

## Powers of 10

Choose **Add slide → Diagrams → Place value** or **Diagram → Place value** in a textbook section. The **Powers of 10** worksheet template includes eight examples. Enter a non-negative decimal with up to four whole digits and three decimal places. Press Enter or leave the field to apply. Choose × or ÷ by 10, 100 or 1000. The grid keeps the decimal point fixed as digits move.

Use `S.placeValue("pv-a","Powers of 10","4.07",2)` for ×100. Use a negative power for division. A staged deck starts with the input, reveals the direction on click one and the answer on click two. Use Structure to leave the answer row open. A neutral slide title stays accurate when changing operations.

Use `withDiagram({question:"",answer:""},{kind:"placeValue",value:"7.2",power:-3})` for a worksheet item, or run `node scripts/worksheet.mjs place > new-place.json`. Values are strings so entered zeros survive. The operation updates generated text. Check custom headings and prompts after edits. Proof with the usual lesson command.

## Triangle angles

Use the same model for a staged slide and a worksheet item.

```ts
const model = {mode:"exterior",a:55,b:64,rotation:0} as const
S.triangle("t","Find the exterior angle",model)
withDiagram({question:"Find $x$.",answer:""},{kind:"triangle",model})
```

Choose `interior`, `isosceles` (equal base angles) or `exterior` (two remote angles). Use whole degrees, each at least 20° with a total up to 160°. Rotation accepts 0–359°. Slides reveal the givens then the answer. Run `node scripts/worksheet.mjs triangles` for a six-question starter sheet.

## Quadratic graphs

Use `S.quadratic("q1","Sketch the graph",{a:1,b:-2,c:-3})` or pass `{kind:"quadratic",model:{a:1,b:-2,c:-3}}` to `withDiagram`. Run `node scripts/worksheet.mjs quadratics` for four examples. Integer coefficients are limited to a = ±1 or ±2, b from −4 to 4 and c from −5 to 5 so key points fit the default grid. The slide reveals intercepts and vertex together, then the curve. Pupil sheets show blank axes.

For **Graph intersections**, use `S.quadratic("q2","Where do the graphs meet?",{a:1,b:0,c:0,line:{m:1,k:2}})`. The line is y = mx + k with integer gradient −3 to 3 and intercept −5 to 5. Reveal the graphs together, then the intersections. Coordinates are rounded to two decimal places when needed. Run `node scripts/worksheet.mjs intersections` for four cases.

Optional `xStep` (0.5, 1, 2) and `yStep` (0.5, 1, 2, 5) set units per grid square. Both default to 1. The frame expands to retain all key points.

For **Graph transformations**, use `S.quadratic("q3","Where does the turning point move?",{a:1,b:0,c:0,transform:{h:2,k:-3,scale:1}})`. This plots the original quadratic f as a dashed curve and reveals the new turning point before the solid curve y = scale × f(x − h) + k. Integer h ranges from −4 to 4 and k from −5 to 5. The vertical factor can be −2, −1, 0.5, 1 or 2. Choose either a transformation or an intersecting line. Use `node scripts/worksheet.mjs transformations` for four examples.

### Inequalities

Use **Linear inequalities** to shade a half-plane. For example, `S.quadratic("i1","Shade the region",{a:1,b:0,c:0,line:{m:1,k:2},inequality:">"})` uses the line only. The slide reveals its dashed boundary, then the solution above it.

Use **Quadratic inequalities** to solve for x. For example, `S.quadratic("i2","Solve",{a:1,b:0,c:-4,inequality:"<="})` gives pupils the curve. The slide reveals roots then solution intervals. Both models accept `<`, `<=`, `>` and `>=`. Run `node scripts/worksheet.mjs inequalities` for a mixed sheet.

### Overlapping inequalities

Use **Overlapping inequalities** in the gallery, slide chooser or worksheet diagram menu. Build a slide with `S.region("r1","Where do all three hold?",{bounds:[{m:0,op:">=",k:0},{m:1,op:"<",k:3},{m:-1,op:"<=",k:3}]})`. Each boundary is y compared with mx + k. Use `m:"vertical"` for x compared with k. Choose two to four boundaries, integer gradients from −3 to 3 and constants from −5 to 5. Each click draws one boundary. The final click shows the common solution. Use `node scripts/worksheet.mjs regions` for four examples.

## Shared presets

Signed in to Developing tools, choose **Save preset → Save to Shared**. For an existing local preset use **Manage preset → Save to Shared**. This creates a separate copy accessible to everyone with Developing tools access. Open **Shared** in the gallery or either picker on another device. Refresh to retrieve changes. Use **Update shared preset** to change the shared copy. If someone edited it first, save a local copy of your changes before reopening the latest version.

For agents, `npm run -s lesson -- preset --live` lists names. Add the exact quoted name to return just the model JSON for both builders. Use `npm run -s lesson -- preset example.json` for an offline one-item export. The commands only read data.

## Saved presets and graph styles

Choose **Save preset** on any editable gallery card. **Saved** lists named copies stored in the current browser. Use **Manage preset** to rename, update, copy or delete one. Changes to settings stay temporary until saved. Export a reopened preset with **Worksheet JSON** to move it between browsers or give it to an author. In another gallery use **Saved → Import preset**. Import accepts one supported diagram or line, uses the sheet title for the name and regenerates prompts and answers from the maths. Existing drafts and gallery selections are independent.

Use optional `grid` on a straight line, quadratic model or region model. Choose `"grid"` (default), `"axes"` (numbered ticks without grid lines) or `"sketch"` (unmarked axes). This setting is preserved in the worksheet and shared graph slides.
