# MB review
## 2026-12-22 · Layer 1b corrections for recheck

Claude’s independent audit of 84d00f196171b3842f833a8e1d4825c1a688ea89 on 21–22 December passed the exam extraction and provenance within the reported scope. The comparison table required changes. Claude viewed the exam figures and read the named exercise sets. Textbook answers were outside the recomputation. The notes below distinguish print from recomputation.

- F-MB-1–4. C6 6B ends on p 13. Oxford introduces components on p 9. Exercise 8.3A Q1–6 is complete before the gap.
- F-MB-5. L2-37(b) prints 0.82 m/s. The printed fraction 20/11 gives approximately 1.82 m/s.
- F-MB-6–11. Distinguished variable forces, vector impulse, collisions and plane impacts. Recorded publisher level and extension labels.
- Exceptions to recomputation include L2-20(b), L2-21(iii) and explanations in C-9(b) and C-7(c). Intermediate scheme lines were not exhaustively checked.

Codex corrected the private textbook locator, checked the downloaded revision and updated the manifest. The PDF and page-image records, exam allocations, totals and report starts are unchanged. Recheck the revised locator against print and the related draft references before closing these findings. No Layer 2 approval is implied.

## 2026-12-21 · Codex author check

At the author check, the independent audit was pending. Harry requested early drafts in this batch. Keep drafts outside the audit decision and recheck them against approved inputs before use.

MB1–4 at AS and A-level. AS PDF and print 16–17. A-level PDF 20, print 21. Cambridge 3 and 6, Hodder 6, Oxford 8. Hodder print 120–154, Oxford 235–250 and 252–260. Cambridge 3 joins at 31/32. Hodder joins at 17/18 and 34/35. The full-book working files also skip Oxford 251. Use chapter PDF positions for Cambridge. No reliable printed folios assigned.

C 34, L1 40 and L2 37. Cm schemes 2–29, reports 30–36. L1m schemes 2–41, reports 42–47. L2m schemes 2–42, reports 43–47. The first page of each scheme file is retained. 111 position pairs, 100 numbered report headings. Printed question totals sum to 827, printed scheme totals to 827. Part allocations were checked against question totals where present. This does not establish semantic alignment, token coverage or the number of distinct sittings.

**Limits.** Oxford print 251 missing between O 16 and 17, after worked Example 4 and before 8.3B. Exercise 8.3A Q1–6 is complete. Cm has no numbered reports for 19–24 or 30–34.

## Image and access ledger

- Author viewed layout and order on contact sheets for every working PDF below. Inspected selected details separately, including printed labels and columns. Full-size reading of every symbol and every marking instruction remains open.
- Compared specification cuts with their originals and any split chapters with their chapter masters, including split bookmarks. Downloaded private files via the author's Drive access. Independent access has yet to be demonstrated.
- Compared all 299 rendered positions to decoded page images at the recorded scale, checking page order, PDF links and agreement between search copies. Text extracted with pdftotext and OCR on scans can omit symbols or whole blocks. Only the supplied images and PDFs preserve layout.
- Claude should reconcile both inventories to the originals in both directions. Record unread ranges, access failures and corrections before a scoped decision. No other source or topic inherits that decision.

| Working PDF | Local pages viewed at layout scale |
|---|---|
| AS.pdf | 1–2 |
| C.pdf | 1–18 |
| C3a.pdf | 1–31 |
| C3b.pdf | 1–6 |
| C6.pdf | 1–18 |
| Cm.pdf | 1–36 |
| H6a.pdf | 1–17 |
| H6b.pdf | 1–17 |
| H6c.pdf | 1 |
| L1.pdf | 1–15 |
| L1m.pdf | 1–47 |
| L2.pdf | 1–18 |
| L2m.pdf | 1–47 |
| O.pdf | 1–25 |
| spec.pdf | 1 |

## Provisional exam sample

Codex read question images for L2-11, L1-15, C-25, L1-13, L2-1, L2-14, C-4, L2-7, C-27, L2-19, C-9, L2-25 to check the principal demands. These are the first 12 items after sorting all exam entries by ascending SHA-256 of the UTF-8 string `MB-20261221-pass1|` followed by the full key (for example `MBC-1`). The sample rounds 10% up. This was an author re-read after drafting. Claude needs a separate blind pass with a new seed. A question check does not verify its scheme or report.

C-25 needed the restitution constraint and extremum before the reciprocal impulse comparison. C-9 distinguishes the smooth and rough assumptions. Confirmed that L2-7 uses piecewise graph area.

## Scheme transcription checks

The checker compares recognised mark codes from positioned PDF words with those in the search copy. It also compares the sum of recognised unbracketed codes with the recorded scheme total. Inspect these entries against the page images. Column boundaries, alternative methods and inline references can all affect the result. A match cannot confirm credit conditions, follow-through or the underlying mathematics.

| Scheme | Code sequence differs | Sum differs |
|---|---|---|
| Cm | — | — |
| L1m | 28, 29, 30 | 28 |
| L2m | 14 | 8, 9, 13, 14, 28, 32, 35, 36 |

Across all 181 exam PDF pages the search blocks matched the word sequence from `pdftotext -layout` (Poppler 25.03.0) after splitting on whitespace. This checks transfer from the PDF text layer. It cannot exclude missing glyphs, misordered columns or lost spatial information. Use the rendered pages to adjudicate the flags.
