# MA review
## 2026-12-22 · Layer 1b corrections for recheck

Claude’s independent audit of 84d00f196171b3842f833a8e1d4825c1a688ea89 on 21–22 December passed the exam extraction and provenance within the reported scope. The comparison table required changes. Claude viewed the exam figures and read the named exercise sets. Textbook answers were outside the recomputation. The notes below distinguish print from recomputation.

- F-MA-1–4. C-12 concerns displacement. Exercise 2D ends on C2 p 21. The indeterminacy argument uses a dimensionless product. Claude confirmed the scheme totals and original sample.
- F-MA-5. C-10(b) prints 1 = −2a. The time exponent is −1, giving a = 1/2.
- F-MA-6. L1-11 starts with LT² for acceleration and gravity. Use LT⁻², giving inverse length for λ.
- F-MA-7–12. Split mixed demands, linked Hodder definitions and limits, separated unit conversion from fitting constants and identified reprints. Claude recomputed every exam item.

Codex corrected the private textbook locator, checked the downloaded revision and updated the manifest. The PDF and page-image records, exam allocations, totals and report starts are unchanged. Recheck the revised locator against print and the related draft references before closing these findings. No Layer 2 approval is implied.

## 2026-12-21 · Codex author check

At the author check, the independent audit was pending. Harry requested early drafts in this batch. Keep drafts outside the audit decision and recheck them against approved inputs before use.

MA1–2 at AS and A-level. AS PDF and print 16. A-level PDF 19, print 20. Cambridge 2, Hodder 9, Oxford 7.3. Hodder print 201–213, Oxford 224–227. MA C2 PDF 7 has an empty search block. Use chapter PDF positions for Cambridge. No reliable printed folios assigned.

C 20 and L1 13. Cm schemes 2–11, reports 12–14. L1m schemes 2–11, reports 12–13. The first page of each scheme file is retained. 33 position pairs, 26 numbered report headings. Printed question totals sum to 138, printed scheme totals to 138. Part allocations were checked against question totals where present. This does not establish semantic alignment, token coverage or the number of distinct sittings.

**Limits.** Cm has no numbered reports for 11–15 or 19–20. Oxford covers the supplied section 7.3 only.

## Image and access ledger

- Author viewed layout and order on contact sheets for every working PDF below. Inspected selected details separately, including printed labels and columns. Full-size reading of every symbol and every marking instruction remains open.
- Compared specification cuts with their originals and any split chapters with their chapter masters, including split bookmarks. Downloaded private files via the author's Drive access. Independent access has yet to be demonstrated.
- Compared all 82 rendered positions to decoded page images at the recorded scale, checking page order, PDF links and agreement between search copies. Text extracted with pdftotext and OCR on scans can omit symbols or whole blocks. Only the supplied images and PDFs preserve layout.
- Claude should reconcile both inventories to the originals in both directions. Record unread ranges, access failures and corrections before a scoped decision. No other source or topic inherits that decision.

| Working PDF | Local pages viewed at layout scale |
|---|---|
| AS.pdf | 1 |
| C.pdf | 1–7 |
| C2.pdf | 1–25 |
| Cm.pdf | 1–14 |
| H9.pdf | 1–13 |
| L1.pdf | 1–4 |
| L1m.pdf | 1–13 |
| O7.pdf | 1–4 |
| spec.pdf | 1 |

## Provisional exam sample

Codex read question images for C-18, C-19, C-16, L1-6 to check the principal demands. These are the first 4 items after sorting all exam entries by ascending SHA-256 of the UTF-8 string `MA-20261221-pass1|` followed by the full key (for example `MAC-1`). The sample rounds 10% up. This was an author re-read after drafting. Claude needs a separate blind pass with a new seed. A question check does not verify its scheme or report.

C-18 required correction. Energy supplies the inertia dimension before prediction of a period. C-17 instead predicts energy. Also checked the order of the two models in C-9.

## Scheme transcription checks

The checker compares recognised mark codes from positioned PDF words with those in the search copy. It also compares the sum of recognised unbracketed codes with the recorded scheme total. Inspect these entries against the page images. Column boundaries, alternative methods and inline references can all affect the result. A match cannot confirm credit conditions, follow-through or the underlying mathematics.

| Scheme | Code sequence differs | Sum differs |
|---|---|---|
| Cm | — | — |
| L1m | — | — |

Across all 38 exam PDF pages the search blocks matched the word sequence from `pdftotext -layout` (Poppler 25.03.0) after splitting on whitespace. This checks transfer from the PDF text layer. It cannot exclude missing glyphs, misordered columns or lost spatial information. Use the rendered pages to adjudicate the flags.
