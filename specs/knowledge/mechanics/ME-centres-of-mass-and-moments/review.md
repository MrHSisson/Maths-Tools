# ME review

## 2026-12-21 · Codex author check

Pending independent two-way Layer 1b audit. No receipt. Harry requested early drafts in this batch. Keep drafts outside the audit decision and recheck them against approved inputs before use.

ME1–6 at A-level only. A-level PDF 21–22, print 22–23. Cambridge 8 and 9, Hodder 10 and 11, Oxford 25. Hodder print 217–244 and 245–288, Oxford 779–799 and 802–814. Cambridge 8 joins at 32/33, Hodder 10 at 21/22 and 11 at 22/23. Oxford full-book PDF positions 786–819 show the same gap. C9 PDF 10 has an empty search block. Use chapter PDF positions for Cambridge. No reliable printed folios assigned.

C 16, L1 60 and L2 32. Cm schemes 2–13, reports 14–15. L1m schemes 2–100, reports 101–108. L2m schemes 2–41, reports 42–46. The first page of each scheme file is retained. 108 position pairs, 101 numbered report headings. Printed question totals sum to 969, printed scheme totals to 969. Part allocations were checked against question totals where present. This does not establish semantic alignment, token coverage or the number of distinct sittings.

**Limits.** Oxford print 800–801 missing between O25 21 and 22. Do not assume completeness for 25.5. No numbered report for C 10–13 or 15–16, or L2 2. H11 source pages 26 and 43 need the images because search text is empty or only a folio.

## Image and access ledger

- Author viewed layout and order on contact sheets for every working PDF below. Inspected selected details separately, including printed labels and columns. Full-size reading of every symbol and every marking instruction remains open.
- Compared specification cuts with their originals and any split chapters with their chapter masters, including split bookmarks. Downloaded private files via the author's Drive access. Independent access has yet to be demonstrated.
- Compared all 434 rendered positions to decoded page images at the recorded scale, checking page order, PDF links and agreement between search copies. Text extracted with pdftotext and OCR on scans can omit symbols or whole blocks. Only the supplied images and PDFs preserve layout.
- Claude should reconcile both inventories to the originals in both directions. Record unread ranges, access failures and corrections before a scoped decision. No other source or topic inherits that decision.

| Working PDF | Local pages viewed at layout scale |
|---|---|
| C.pdf | 1–9 |
| C8a.pdf | 1–32 |
| C8b.pdf | 1–25 |
| C9.pdf | 1–32 |
| Cm.pdf | 1–15 |
| H10a.pdf | 1–21 |
| H10b.pdf | 1–7 |
| H11a.pdf | 1–22 |
| H11b.pdf | 1–22 |
| L1.pdf | 1–41 |
| L1m.pdf | 1–108 |
| L2.pdf | 1–18 |
| L2m.pdf | 1–46 |
| O25.pdf | 1–34 |
| spec.pdf | 1–2 |

## Provisional exam sample

Codex read question images for L1-59, L2-29, L1-15, L1-4, L1-50, L1-10, L1-40, L1-56, L1-25, L1-22, L1-23 to check the principal demands. These are the first 11 items after sorting all exam entries by ascending SHA-256 of the UTF-8 string `ME-20261221-pass1|` followed by the full key (for example `MEC-1`). The sample rounds 10% up. This was an author re-read after drafting. Claude needs a separate blind pass with a new seed. A question check does not verify its scheme or report.

L1-59 reverses a coordinate calculation to find a mass. L1-15 and L2-29 link integration to different equilibrium tests. L1-4 and L1-22 use a magnitude constraint, so a single signed branch is insufficient.

## Scheme transcription checks

The checker compares recognised mark codes from positioned PDF words with those in the search copy. It also compares the sum of recognised unbracketed codes with the recorded scheme total. Inspect these entries against the page images. Column boundaries, alternative methods and inline references can all affect the result. A match cannot confirm credit conditions, follow-through or the underlying mathematics.

| Scheme | Code sequence differs | Sum differs |
|---|---|---|
| Cm | — | — |
| L1m | 13, 19, 25, 26, 37, 38, 44 | 31, 32, 45, 49, 51, 59 |
| L2m | — | 8, 12, 14, 23, 28, 29 |

Across all 237 exam PDF pages the search blocks matched the word sequence from `pdftotext -layout` (Poppler 25.03.0) after splitting on whitespace. This checks transfer from the PDF text layer. It cannot exclude missing glyphs, misordered columns or lost spatial information. Use the rendered pages to adjudicate the flags.
