# MD · Circular motion

**Layer 1b corrections await Claude’s recheck.** [Private index](https://drive.google.com/file/d/1L-o-a7i5QqhRSc621fFgyo-hA38j-uQJ/view) · [Scope and gaps](review.md) · [Machine handoff](handoff.json)

Circular motion. MD1–3 at AS, MD1–6 at A-level. AS PDF and print 18. A-level PDF 21, print 22. 313 supplied page positions across 15 working PDFs, 90 exam entries and 81 numbered reports. Exclude surrounding clauses and unavailable material.

Download the index, both inventories and all linked search and image parts. Save the working PDFs using the aliases in the index, in the same private directory outside Git. Download HTML to view the images. Use the linked PDF and local page for finer detail. C with a chapter number denotes Cambridge, H Hodder and O Oxford. C alone is current assessment and L denotes a legacy collection. The suffix m identifies its schemes and reports.

From the repository root, replace DIR with that directory. The image comparison uses PyMuPDF 1.26.6.

```sh
node specs/knowledge/handoff.mjs MD --verify --sources DIR
python3 specs/knowledge/mechanics_extract_check.py MD DIR
node specs/knowledge/handoff.mjs MD
```

The manifest fixes the bytes for this audit. A changed private input reopens extraction and dependent claims. The checks cannot establish mathematical fidelity or independent approval.

[Provisional Layer 2](draft.md) is separate from the extraction decision.

See [review notes](review.md) for the scheme checks. Append `--lookup` to the Python command to check the provisional exam table against the inventory separately.
