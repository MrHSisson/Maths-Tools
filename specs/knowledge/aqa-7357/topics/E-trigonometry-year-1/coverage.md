# E trigonometry Year 1: coverage

Status: built by one agent from page images; two audit rounds applied; round 2 found one blocker, fixed and rechecked by an agent; not reviewed by the owner; not independently approved.

## Pages viewed

Every page was rendered at 95 dpi and viewed as an image; doubtful signs, numbers, ranges, labels and graphs were enlarged.

| Source | Pages in file | Pages viewed |
|---|---|---|
| C10 Cambridge chapter 10 | 30 | 30 |
| C11 Cambridge chapter 11 | 18 | 18 |
| H6 Hodder chapter 6 | 31 | 31 |
| Q6 Hodder exam practice questions | 2 | 2 |
| S6 Hodder worked solutions | 6 | 6 |
| **Total** | 87 | 87 |

The SHA-256 starts of all five files matched those given (listed in [cases.md](cases.md)). The pages were judged from the images. A text extraction was used only to find where a few terms occur.

## Counts

329 rows: C10 125, C11 66, H6 120, Q6 18. The tables by group and by level are in [cases.md](cases.md); a script compared them with the rows.

## Checks on the answers

- Equations: 89 rows with lists of solutions were compared by script with a numerical root finder over each stated interval. They agreed. One equation with a flat root of order four at 0 (C10 Ex10G Q6) was settled by factorising. The other equation rows (single values, counts, "hence" steps with no solutions) were checked by hand.
- Triangle, bearing and area answers, including both cases where the sine rule allows two: recomputed by script.
- Identities and simplifications: tested by script at random angles. The only failures were the two misprinted Cambridge statements (CD-2, CD-5), whose corrections pass.
- Sketches, proofs, reasoning and descriptive answers: by hand only.
- Worked examples and the S6 solutions: each result cell says whether the print is right. This check missed that C10 WE10.6 has impossible conditions; round 2 found it (CD-31).

## Not read, not solved

- Nothing in the five files was left unread.
- The two Hodder opening prompts (H6 DP1a, DP1b) are open questions; the record gives one possible method for each.
- Questions that ask for a sketch or a marked diagram are answered in words.
- Not seen: the extension and support sheets and the separate proof section that Cambridge points to, any textbook answers, any exam paper or examiner report. No exam record and no chains were built.
- No second pass. A round 1 audit came later (see below).

## Judgements a reader should check

- The level tags marked (J), and the two level judgements set out in [cases.md](cases.md).
- The grouping of rows by main ask.
- The choice of reading where a question is faulty (CD-19, CD-21, CD-22, HD-6).

## Synthesis

The writer of [roadmap.md](roadmap.md), [catalogues.md](catalogues.md) and [guide.md](guide.md) was a second agent. This was not an audit.

- All 87 pages were viewed again, rendered at 80 dpi; no doubtful mark was enlarged.
- The five SHA-256 starts matched.
- Row results were not all recomputed; a selection was checked by hand and no wrong result was found among those tried.
- The row counts by group, book and level, the placing of all 329 rows in one question style each, and the 46 defect codes then listed in catalogues 8 were checked by script. The styles are this writer's judgement.

## Audit round 1

A fresh-context agent viewed all 87 pages ([report](agent-audit/round1-books.md)): 0 blockers, 10 discrepancies, applied as recorded in [correction-register.md](correction-register.md). The fixer checked the findings on the pages concerned, not all 87. Two printed slips were added (SD-5, SD-6), so catalogues 8 now lists 48 defect codes. Level and † counts were recounted by script.

## Audit round 2

A second fresh-context agent viewed all 87 pages ([report](agent-audit/round2-books.md)): 1 blocker (WE10.6) and 9 discrepancies, applied as recorded in [correction-register.md](correction-register.md). The fixer checked the findings on the pages concerned, not all 87. Two codes were added (CD-31, CD-32), so catalogues 8 now lists 50. A fresh-context agent then [rechecked the blocker fix](agent-audit/recheck-blocker.md) on the page: passed.
