# Source extraction
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Preserve what was printed before interpreting it.

## Decisions and rules
- Preserve reading order, question labels, subparts, constraints, graphs, units, mark codes, comments and figure labels. Keep anomalies visible.
- Keep source text and images in private Drive. Use OCR for finding material only.

## Workflow
1. Download the binary and render pages. Check formulas, columns, diagrams, negative signs and superscripts visually.
2. Account for every page and item forward. Trace every extracted block back to its source. Flag missing and unreadable passages separately.
3. Hand the frozen source index to Claude. Resolve discrepancies and repeat the affected checks until Layer 1b has an explicit GO.

## References
- `specs/knowledge/decision/RUNBOOK.md`
- `specs/knowledge/methodology.md`

## For agents
Use pdftotext -layout for native search text, PyMuPDF for images and optional OCR for scans. Zoom or crop ambiguous regions. Never reconstruct missing print by inference.
