Strand: Maths

## 2026-12-24: DG Binary operations knowledge base

- **New knowledge base, on the Knowledge Base tab:** DG (binary operations and group theory) in `specs/knowledge/reruns/DG/`: guide, roadmap, catalogues, 26 exam chains with guide marks, question styles, the exam record, 258 textbook rows and book notes.
- **Sources:** the specification pages, 26 current exam entries (135 marks) and five textbook chapters (131 pages). There is no legacy pack for DG.
- **Checked by agents:** two audit rounds, a chain check and a changed-lines check, none of which found a blocker. Four small wording fixes made after the last check were not rechecked. No person has approved it.
- **For Harry:** 11 marking differences to settle, at the end of `chains.md`.
- **Also:** `vercel.json` now includes the DG reader files (that pattern is near its 256-character limit). The reader was dropping some asterisks and angle brackets as formatting; fixed in DG's files, other topics not checked. DG row updated in `specs/knowledge/coverage.md`.
- **DF Game theory knowledge base, finished to the same standard:** in `specs/knowledge/reruns/DF/` and on the Knowledge Base tab: guide, roadmap, catalogues, 19 current exam chains (129 marks), the 27 legacy entries as legacy-only styles (323 marks), question styles, both exam records, 164 textbook rows and book notes. Two audit rounds, a chain check and a changed-lines check; the first round found one blocker, since fixed, and no later check found one. A last check of the fixes found no blocker. Not independently approved. 7 marking differences to settle, at the end of its `chains.md`. DF row updated in `specs/knowledge/coverage.md`.
- **DD Linear programming knowledge base, same standard:** in `specs/knowledge/reruns/DD/` and on the Knowledge Base tab: guide, roadmap, catalogues, exam chains for all 18 current entries (128 marks) and the 99 legacy entries (1316 marks), question styles, four exam record files, 162 textbook rows and book notes. Two six-part audit rounds, chain checks and two changed-lines checks; blockers found along the way were fixed, and the last check found none. Six small wording fixes since are not rechecked. Not independently approved. Marking differences to settle are at the end of its `chains.md`. DD row updated in `specs/knowledge/coverage.md`.
- **Condensed families:** a `condensed.md` for DA, DD, DF, DG, MB, MC, MD and ME (the "Condensed families" section on the Knowledge Base tab), grouped by the idea a student has to use, with chains listed inside each family and one-mark questions kept apart. Every current question in each pack is in exactly one family (script check); the grouping itself is a proposal, not independently checked.
- **Chapter ends:** a `chapter-ends.md` for all nine topics ("Chapter ends" on the Knowledge Base tab): how the textbooks open each chapter, their summary pages, and the end-of-chapter mixed practice (Oxford: review and assessment) matched to our families, read from the PDF pages. Textbook styles only; no family changed. Not independently checked.
- **At a Glance draft:** Dimensional analysis, in Developing-tools mode on Further Mechanics.
- **Not done:** DB, DC, DE; for DG the source HTML copies were not checked (its nine PDFs matched their recorded fingerprints); the DG, DF and DD tabs were not viewed on a live deployment.

Branch: `claude/busy-babbage-3wsvpp`. Files: `specs/knowledge/reruns/DG/`, `specs/knowledge/reruns/DF/`, `specs/knowledge/reruns/DD/`, `api/_knowledgeTopics.ts`, `vercel.json`, `specs/knowledge/coverage.md`.

Agent: Claude Code
Notes: planner Build Log block, "DG Binary operations knowledge base".
- At a Glance drafts for momentum, work and energy, circular motion, centres of mass, graphs, linear programming, game theory and binary operations, on one shared layout with Dimensional analysis. Developing-tools mode only.
- Dimensional analysis condensed families added; momentum chapter-ends mixed practice corrected to 14 questions.
- Blank exam pages by family and chain for momentum, work and energy, circular motion, centres of mass, graphs, linear programming, game theory and binary operations: each chapter's Exam Questions tab and a page with a slot per chain, no questions built. Developing-tools mode only.
- Linear programming: Formulating listed Common Slips and Number Check twice; graphical questions said "At least 1 wraps". Fixed. Other gaps are written up in specs/ideas/dd-tool-audit.md.
- Clean-up: removed the one-off deck migration endpoint and the first knowledge base workflow (handoff scripts, approval gates and the records the rebuilt topics replaced). DB, DC and DE drafts are kept. The reader and the dashboard's Extraction dot now read the rebuilt records.
