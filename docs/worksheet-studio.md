# Authoring a worksheet

Follow [the short routine](LESSON.md) for planning and proofing. Use this page for worksheet options.

Use Node 22.18 or newer. Create a starter file with `node scripts/worksheet.mjs sample > lesson.json`. Edit the file and run `node scripts/worksheet.mjs check lesson.json`.

Version 1 stores a plain title, instruction, columns (1–3), rows per page (1–10), paper (Blank, Lined or Squared) and 1–200 ordered items. Each item has question and answer strings. Wrap inline maths in dollar signs and escape backslashes in JSON. Include solutions in the answer field if needed. The checker verifies required fields and maths syntax. Verify correctness separately.

Open /worksheets and select Import to create a local draft. Browsing the library creates no draft. Click a title for sheet settings, a section heading for layout or a part for editing. Select each question to edit it. Check both Pupil and Answers with Print / PDF, using A4 portrait, 100% scale, no browser headers. Reduce rows or columns if a prompt overflows. Click the title and use Export JSON for backup or transfer. Each copy uses the same question order. To reuse lesson content, open File → Worksheets in a deck and copy text-only open questions or [complete ratio-sharing models](representations.md) as a separate sheet. Visual, depth, choice, error and generated activities stay in the deck.

## Textbook workflow

Start with `node scripts/worksheet.mjs textbook > book.json` or use **Edit a copy** on a pinned textbook or worded worksheet. This copies the full printable set, including groups hidden on the slide. The original deck stays unchanged. Use the same check command as for a grid.

Add a `sections` array to a version 1 file. Each section has a zero-based `start` into items, a shared `instruction` and `columns` from 1 to 4. Begin at zero and increase strictly. Optional `firstQuestion` continues numbering across sheets. The grid settings remain required but do not control textbook pages. Select a part to split before it, or select a section's first part to merge it with the previous section. Merging discards the selected heading.

Use four columns for short expressions, two for word problems and one for long tasks. Studio measures the typeset rows separately for each copy. It keeps each group together when it fits a page. Inspect both proofs before printing. Check 80 parts across the two Collecting Like Terms sheets and 37 parts across two pupil pages plus one answer page for Sharing in a Ratio.

## Mixed practice and graphing

Run `node scripts/worksheet.mjs mixed > graphs.json` for a complete starter. A section can include `"working":{"paper":"Lined","height":24}` for space under each pupil prompt. Height is 5–150 whole millimetres. Blank and Squared are also available. Omit working for exercise-book sections. Answer copies reclaim this space.

A textbook item can include `"line":{"slope":-2,"intercept":2}`. This prints blank axes from −5 to 5 and plots the answer on the teacher copy. Use integer slopes from −5 to 5 and integer intercepts from −4 to 4. For a blank part, selecting Line graph generates the equation and two points. Editing coefficients updates generated wording. Check custom text and any follow-up questions independently. Use one or two columns for graphs.

## Future work — adding representations across resources

Harry flagged the workflow for introducing new representations into decks and worksheets as cumbersome on 13 December 2026. Audit the steps for adding one representation, including agent authoring, validation, menus, editing, slide reveals, pupil print and worked answers. Aim for one shared definition and a documented way to verify it on both surfaces. Use the straight-line graph as a test case. This is a follow-up, not part of the mixed worksheet release.

## Shared library

Signed-in teachers can open **Shared library** from Worksheets or **Library** from the editor or **Worksheet library** on the phone deck page. Search titles and folder paths. Filtering by a year also shows worksheets in its classes. Use the folder icon on a row to move the shared worksheet without opening it. Each worksheet has one home in the existing class or topic trees, or is unfiled. Removing the folder leaves its worksheets unfiled.

From **File deck → Worksheets**, use **Link worksheets** to browse shared sheets and select the chain icon beside each one. **View linked** returns to that lesson. A tick means linked. Select it to remove just that link. The library icon restores all worksheets. From the full library, the chain icon beside a worksheet lets you search decks and link it to several lessons. Selecting a deck title opens it.

Links follow the shared files through moves, renames and edits. A new copy starts without links. Local drafts must be saved to the shared library first. The link itself never publishes either resource.

Opening a shared worksheet makes a local draft on that device. It remains in browser storage after sign-out. Use a trusted browser. Edits are local until **Save current draft** and **Update shared copy**. Choose **Save new copy** to branch off a separate worksheet. If another device updated or moved the worksheet, refresh and reopen the latest copy or keep your changes separately. Existing local worksheets are never uploaded automatically.

The private endpoint is /api/worksheets. GET lists summaries, folders, deck titles and links. POST with worksheet id, deck id in deck, and a boolean linked changes just that pair. GET with id returns one sheet. POST with id, folder (or null), version and data saves it. Use version 0 to create, the current version to update, or move=true in place of data to change filing alone. A 409 means reread before proceeding.

## Spacing and print proof

Treat column and grid row counts as upper limits. Studio measures each section at up to four widths using the typeset content, with extra clearance for tall expressions. It compares 11 and 12 pt layouts when space permits, keeps short groups together and balances longer groups across pages. Book answers can use a different arrangement. Boxed grids size both copies together. Enter a complete expression inside a single pair of dollar signs. If an expression is wider than a whole page, split it at a meaningful mathematical step.

For agent builds, start Vite on loopback, then run the proof from the repository root. This uses Python 3, Playwright, Chromium and PyMuPDF in addition to the Node dependencies.

    npm run dev -- --host 127.0.0.1 --port 5173
    python3 scripts/worksheet-proof.py specs/worksheets/spacing.json /tmp/spacing-proof --port 5173

Replace the fixture with the authored JSON and choose a fresh output directory. The script validates syntax, opens an isolated browser context, invokes Studio's print checks for both copies and exports A4 PDFs, PNGs for each page and layout.json. It checks item counts, overflow and page dimensions. Inspect every PNG for cramped labels, ambiguous breaks, legibility and whitespace before release. Verify the mathematics separately. Test the spacing fixture, both Collecting Like Terms sheets, Sharing in a Ratio and a write-on sheet after layout changes.
