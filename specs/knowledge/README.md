# Knowledge Base

- `reruns/<code>/`: the current record for each topic (MA to ME, DA, DD, DF, DG). The private reader shows these; `sources.json` links the private sources and `manifest.json` fingerprints the page copies.
- `decision/`: [handover](decision/HANDOVER.md), [runbook](decision/RUNBOOK.md) and agent briefs for new work. DB is built in `reruns/DB/`; DC and DE are not built yet, and their folders hold the first notes.
- [Method for private source extraction](methodology.md#private-source-extraction), [conventions](conventions.md) and [audit depth](audit-depth.md).

Keep originals in the [private library](../sources.md). Record source IDs and locators, never copied questions, scans or OCR. Check downloaded copies with `node specs/knowledge/verify-sources.mjs <topic folder> <download folder>`.

The first gated workflow (topic handoffs, approval gates and the older records) was retired on 26 December 2026; Git history holds it.
