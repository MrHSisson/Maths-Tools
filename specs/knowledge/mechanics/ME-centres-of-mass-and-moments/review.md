# ME review
## 2026-12-22 · Layer 1b corrections for recheck

Claude’s independent audit of 84d00f196171b3842f833a8e1d4825c1a688ea89 on 21–22 December passed the exam extraction and provenance within the reported scope. The comparison table required changes. Claude viewed the exam figures and read the named exercise sets. Textbook answers were outside the recomputation. The notes below distinguish print from recomputation.

- F-ME-1–3. H11 11.1 spans pp 5–6, Q1–10. H10 10.1 ends on p 13. Broadened multi-part demands. The lookup remains selective, especially L1-11, L1-33, L2-1 and L2-7.
- F-ME-4. L2-12(b) and L2-28(b) each have four codes for five marks, item total nine. L2-29(c) has three codes for four marks, item total 14. Preserve printed allocations independently of code counts.
- F-ME-5–6. C-7(a) needs density and π. Claude confirmed H11 pp 26 and 43 by image as worked example and key points respectively, with no questions.
- F-ME-7. C-8 places the centre 12 cm from A and 28 cm from B, 8 cm from the midpoint. The report attributes 28 cm to A. Avoid its distractor explanation.
- F-ME-8. C-12 intends 2.4 m but accepts 2.5 m without incorrect working, consistent with omitting the rod mass.
- F-ME-9. Do not use L2-19 as a worked example until reconciled. The question’s second force −i + 4j gives resultant 7i + 12j and x-intercept 26/3. The scheme uses −3i + 4j, giving 5i + 12j, magnitude 13 and intercept 53/6.
- F-ME-10. L2-28(a)(i) negates (5, 4, −3) incorrectly. The last component must be +3. The magnitude 5√2 and part (b) moment stand.
- F-ME-11–20. Separated wire, shell, two-curve and washer evidence, flagged rotations outside ME4, mapped suspension and toppling, identified repeated AQA material and retained the Oxford gap.
- Claude viewed but did not recompute L1 items 1, 12, 17, 18, 23, 28, 30, 34–36, 40, 41, 47–49, 52 and 55 or L2 items 5, 13, 21, 25, 26, 29 and 32.

Codex corrected the private textbook locator, checked the downloaded revision and updated the manifest. The PDF and page-image records, exam allocations, totals and report starts are unchanged. Recheck the revised locator against print and the related draft references before closing these findings. No Layer 2 approval is implied.

## 2026-12-21 · Codex author check

At the author check, the independent audit was pending. Harry requested early drafts in this batch. Keep drafts outside the audit decision and recheck them against approved inputs before use.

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
