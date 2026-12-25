Strand: Maths

## 2026-12-24: DG Binary operations knowledge base

- **New knowledge base, on the Knowledge Base tab:** DG (binary operations and group theory) in `specs/knowledge/reruns/DG/`: guide, roadmap, catalogues, 26 exam chains with guide marks, question styles, the exam record, 258 textbook rows and book notes.
- **Sources:** the specification pages, 26 current exam entries (135 marks) and five textbook chapters (131 pages). There is no legacy pack for DG.
- **Checked by agents:** two audit rounds, a chain check and a changed-lines check, none of which found a blocker. Four small wording fixes made after the last check were not rechecked. No person has approved it.
- **For Harry:** 11 marking differences to settle, at the end of `chains.md`.
- **Also:** `vercel.json` now includes the DG reader files (that pattern is near its 256-character limit). The reader was dropping some asterisks and angle brackets as formatting; fixed in DG's files, other topics not checked. DG row updated in `specs/knowledge/coverage.md`.
- **DF Game theory started, not finished:** current and legacy exam records and textbook rows are in `specs/knowledge/reruns/DF/`, built and not audited. A write-up was in progress. Still to do: audits, fixes, chains, checks, publishing. Do not build from DF.
- **Not done:** DB, DC, DE, DD; DF unfinished; the source HTML copies were not checked (the nine PDFs matched their recorded fingerprints); the DG tab was not viewed on a live deployment.

Branch: `claude/busy-babbage-3wsvpp`. Files: `specs/knowledge/reruns/DG/`, `api/_knowledgeTopics.ts`, `vercel.json`, `specs/knowledge/coverage.md`.

Agent: Claude Code
Notes: planner Build Log block, "DG Binary operations knowledge base".
