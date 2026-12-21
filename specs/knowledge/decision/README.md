# Decision · AQA Further Mathematics

**Seven separate Layer 1b audits pending.** Start with [the workflow](../workflow.md). Each topic README links to its own private index and audit instructions. The private files stay outside this repository. Reviewers should derive their findings before reading draft notes or exam lookups.

| Topic | Working PDFs | PDF pages | Current | Legacy | Numbered reports |
|---|---:|---:|---:|---:|---:|
| [DA · Graphs](DA-graphs/README.md) | 10 | 214 | 31 | 59 | 73 |
| [DB · Networks](DB-networks/README.md) | 12 | 404 | 23 | 118 | 122 |
| [DC · Network flows](DC-network-flows/README.md) | 10 | 234 | 17 | 36 | 43 |
| [DD · Linear programming](DD-linear-programming/README.md) | 12 | 434 | 18 | 99 | 96 |
| [DE · Critical path analysis](DE-critical-path-analysis/README.md) | 10 | 246 | 17 | 33 | 45 |
| [DF · Game theory](DF-game-theory/README.md) | 10 | 200 | 19 | 27 | 40 |
| [DG · Binary operations](DG-binary-operations/README.md) | 9 | 131 | 26 | 0 | 17 |
| **Total positions** | **73** | **1,863** | **151** | **372** | **436** |

Totals count occurrences in the supplied collections. Adjacent topics can share specification pages, textbook material and exam entries. A position can also test a different topic. The number of distinct sittings is unknown.

## Start a read-only audit

Use the revision supplied in the audit brief. Download the files using the private index or extract the matching private ZIP outside Git. Both routes must produce the same directory and pass the same manifest check. For example, after extracting DA.zip into a private parent directory, use the DA subdirectory as DIR.

```sh
node specs/knowledge/handoff.mjs DA
node specs/knowledge/handoff.mjs DA --verify --sources DIR
python3 -B specs/knowledge/decision_extract_check.py DA DIR
```

The Python check uses PyMuPDF 1.26.6. Open a PDF and its corresponding HTML image before claiming access. If a connector returns HTML sign-in pages, partial text or placeholders, record the affected material as unread. A manifest-only result cannot demonstrate private access.

Compare every original with the extract for completeness and every extract with print for fidelity. Record file and page ranges, exclusions, uncertainties and a scoped verdict per topic. Pay particular attention to DC current 17, DE current 6 and 7, and the absence of a dedicated DG legacy collection. Stop before Layer 2 review.
