# Source management
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Make the same complete sources readable to both agents.

## Decisions and rules
- Keep masters private. Every working PDF must be below 10,000,000 bytes. Preserve full resolution, page order and shared or repeated pages.
- Use stable source keys. Distinguish printed pages, source PDF pages and local pages in a split.

## Workflow
1. Inventory each edition, specification, chapter, question pack, scheme and report. Record missing material.
2. Split at logical boundaries. Name each part with the source, part number and original PDF range. Bookmark pages and cross-reference continuations.
3. Compare renders page by page. Verify uploaded names, sizes, access and the first and last pages before archiving a master.

## References
- `specs/knowledge/decision/RUNBOOK.md`
- `specs/knowledge/methodology.md`

## For agents
Test a binary download and open a page image as the reader. A connector listing or placeholder never proves readability.
