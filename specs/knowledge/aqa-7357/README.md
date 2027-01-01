# AQA Mathematics · 7357

[Chapter index](chapters.json) · [A-level 7357](https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7357-SP-2017.PDF) · [AS 7356](https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-7356-SP-2017.PDF)

Both PDFs are version 1.3, 31 January 2018. The 88 statement summaries use AQA references and one-based PDF pages. The 52 references also found in 7356 carry an AS page. Where a shared reference extends beyond AS, the extra content is separate. Consult the linked page for exact wording, notation, exceptions and examples. These summaries are an index only.

| Hub | Chapters | A-level pages | Assessment |
|---|---|---|---|
| Pure Mathematics | A–J | 12–21 | A–I on all three papers. J on Paper 2. |
| Statistics | K–O | 21–23 | Paper 3 |
| Mechanics | P–S | 24–25 | Paper 2, alongside J |

The hub grouping is for navigation. See 7357 pp 7–9 for paper boundaries. Use the overarching themes on pp 11–12 across all three strands. For statistics include calculator use on p 21 and real data investigation with technology in section 3.21 on p 26. Check AQA’s material for the relevant exam year before selecting a large data set.

## Evidence status

Specification indexed. Cambridge section starts are indexed separately below. Exam pairs remain unindexed. No Layer 1b decision or Layer 2 approval. Existing tools demonstrate selected skills only. The A-level chapter records are separate from 7367 Further Mathematics, including where names overlap.

The public hubs and Project plan read the same chapter data. The shared Practise view lists tools and summaries. Search, filters and source references live in Project plan → Knowledge Base. Existing point bookmarks open the owning chapter. Keep future private working materials outside Git. Follow the workflow and [methodology](../methodology.md) when source material arrives. Test binary access with the independent reviewer before extending extraction.

## Cambridge navigation

[Navigation](navigation.json) maps AQA points to provisional reading suggestions for Cambridge A Level Mathematics for AQA Student Books 1 and 2. Labels are short descriptions for search. The 176 numbered section starts and two additional practice locations use one-based original PDF pages in Harry’s copies. A location can support several points. Book 2 chapter 17 section 2, for example, links parametric modelling C4 with projectile trajectories Q5. The private Cambridge index translates these pages to working parts and contains answer and solution locators.

These pointers do not certify what a section covers. Use the AQA documents for boundaries. Book numbers do not determine AS scope. Keep the PDFs and private file IDs out of site data. No formal Layer 1b or Layer 2 decision follows from adding a pointer.

**Building or extending a record: follow [RUNBOOK.md](RUNBOOK.md).**

## How the records are organised

**By spec letter**, not by book order. [spec-map.json](spec-map.json) files every Cambridge and Hodder chapter (both years, all in the private Drive) under one main letter, with `also` for other letters that use it, and lists the records. The Project dashboard shows it on each chapter card.

- A record is still one textbook topic (a chapter and its partner in the other book), in `topics/<letter>-<name>/`, so it can be checked page by page.
- A chapter shared by two letters is recorded once, under its main letter; the other letter points to it.
- A letter is finished only when all its own chapters have an audited record (both audit rounds). `draft` means a one-reader extraction.
- Exam questions, later, are filed under their main letter and tagged with every spec point they use.
- **New record:** add its folder and chapters to `records` in spec-map.json and a row below; `specMap.test.ts` checks the map.

Main letters are a judgement from chapter titles and the section index ([navigation.json](navigation.json)); Hodder's are from titles only. Move a chapter in the map if a record shows it belongs elsewhere.

## Topic extractions

| Topic | Folder | State |
|---|---|---|
| Trigonometry overview, AS and A2 (E) | [topics/E-trigonometry-overview](topics/E-trigonometry-overview/guide.md) | Planning summary of the three audited chapter E records below, not a textbook record of its own; audited once by an agent, findings fixed; not reviewed by the owner. In the Knowledge Base reader |
| Radian measure (E) | [topics/E-radian-measure](topics/E-radian-measure/guide.md) | Textbook knowledge base built and audited by agents from page images; both audit rounds applied, no blockers found in either; not independently approved; textbooks only, no exam record. In the Knowledge Base reader |
| Radian measure (E), superseded draft | [topics/E-radian-measure-first-pass](topics/E-radian-measure-first-pass/guide.md) | Superseded first pass: do not build from it |
| Further trigonometry (E) | [topics/E-further-trigonometry](topics/E-further-trigonometry/guide.md) | Textbook knowledge base built and audited by agents from page images; two audit rounds applied, no blockers found; not reviewed by the owner; textbooks only, no exam record. In the Knowledge Base reader |
| Further trigonometry (E), superseded draft | [topics/E-further-trigonometry-first-pass](topics/E-further-trigonometry-first-pass/guide.md) | Superseded first pass: do not build from it |
| Trigonometry, Year 1 (E) | [topics/E-trigonometry-year-1](topics/E-trigonometry-year-1/guide.md) | Textbook knowledge base built by agents from page images; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved; textbooks only, no exam record. In the Knowledge Base reader |
| Conditional probability (M) | [topics/M-conditional-probability](topics/M-conditional-probability/guide.md) | Textbook extraction only, one reader, not audited; no exam record |
| Statistical distributions (N) | [topics/N-statistical-distributions](topics/N-statistical-distributions/guide.md) | Textbook extraction only, one reader, not audited; no exam record |
| Hypothesis testing (O) | [topics/O-hypothesis-testing](topics/O-hypothesis-testing/guide.md) | Textbook extraction only, one reader, not audited; no exam record |
| Statistical sampling overview, AS and A2 (K) | [topics/K-sampling-overview](topics/K-sampling-overview/guide.md) | Planning summary of the audited sampling record below, not a textbook record of its own; audited once by an agent, findings fixed, fixes not rechecked; not reviewed by the owner; not independently approved. In the Knowledge Base reader |
| Sampling (K) | [topics/K-sampling](topics/K-sampling/guide.md) | Textbook knowledge base built by agents from page images; audited twice by agents, round 2 found no blocker, round 2 fixes not rechecked; not independently approved; textbooks only, no exam record; Cambridge Year 1 ch 22 sampling pages are pointed to, its rows to come under O. In the Knowledge Base reader |
| Data presentation (L) | [topics/L-data-presentation](topics/L-data-presentation/guide.md) | Textbook knowledge base built by agents from page images; audited twice by agents, no blockers found, round 2 fixes not rechecked; not reviewed by the owner; not independently approved; textbooks only, no exam record. In the Knowledge Base reader |
| Data presentation overview, AS and A2 (L) | [topics/L-data-presentation-overview](topics/L-data-presentation-overview/guide.md) | Planning summary of the audited data presentation record (and the sampling record's cleaning work), not a textbook record of its own; audited once by an agent, findings fixed, fixes not rechecked; not reviewed by the owner; not independently approved. In the Knowledge Base reader |
