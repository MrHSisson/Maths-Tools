# DG · Binary operations

**Awaiting independent Layer 1b audit.** [Private index](https://drive.google.com/file/d/1cS0M2-fHr8tf4u6YPMt_MzWQ9plQTCM-/view) · [Scope and gaps](review.md) · [Handoff](handoff.json)

Binary operations. DG1–6 at AS. A-level adds DG7–12. 7366 PDF 23–24, 7367 PDF 30–31. 131 supplied page positions in 9 PDFs, 26 exam entries, 17 numbered reports. Exclude surrounding clauses, unrelated chapter content and unavailable material.

Download the private index, both inventories, search files, HTML parts and linked PDFs outside Git. Save PDFs using the index aliases. Keep other filenames unchanged. HTML opens locally with the page images embedded. Use the working PDF for fine detail. C denotes current assessment, L legacy, and m the companion schemes and reports. Numbered C, H and O refer to Cambridge, Hodder and Oxford chapters.

From the repository root use PyMuPDF 1.26.6 and replace DIR with that private topic directory.

```sh
node specs/knowledge/handoff.mjs DG --verify --sources DIR
python3 -B specs/knowledge/decision_extract_check.py DG DIR
node specs/knowledge/handoff.mjs DG
```

The [provisional draft](draft.md) and its [exam lookup](exam-lookup.md) are outside this audit. Reconcile them with accepted sources before a separate Layer 2 review. Append `--lookup` to the Python command for a separate draft reference check.
