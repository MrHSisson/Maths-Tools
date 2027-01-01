# E further trigonometry: coverage

Status: built by one agent from page images; two audit rounds applied, no blockers found, not reviewed by the owner.

## Pages viewed

Every page of every file was rendered with pdftoppm and viewed as an image. The eight SHA-256 starts in [cases.md](cases.md) matched the files.

| Code | Pages | Viewed | Render |
|---|---|---|---|
| C1 | 13 | 13 | 95 dpi |
| C2 | 12 | 12 | 95 dpi |
| H6 | 13 | 13 | 95 dpi |
| H8 | 15 | 15 | 95 dpi |
| Q6 | 2 | 2 | 50 dpi, then again at 90 dpi |
| Q8 | 1 | 1 | 50 dpi, then again at 90 dpi |
| S6 | 7 | 7 | 95 dpi |
| S8 | 6 | 6 | 95 dpi |
| **Total** | **69** | **69** | |

Doubtful signs, brackets, ranges and labels were zoomed at 170 to 220 dpi.

## Counts

323 rows: Cambridge 151, Hodder chapter 6 49, Hodder chapter 8 84, exam practice chapter 6 20, exam practice chapter 8 19. The table by group is in [cases.md](cases.md).

## Checks

- A script compared the counts table with the rows in the three case files, by group and by book, and found them equal. It also checked that row IDs are unique and that every numbered exercise, worked example, activity and exam-practice question has at least one row. It does not check that every part of a question has a row: parts were checked by eye against the page images.
- Equation solution sets were found by a numerical root finder over the stated interval and compared with the rows. Some equations too simple to need it, or solved only for a value of a ratio, were checked by hand.
- 242 identity and value checks were run numerically, with no failures. A numerical check is not a proof.
- After the rows were written, each was read against the page images again.
- The scripts and renders are in the session's scratch space, not in the repository.

## Not read, not solved, unresolved

- The earlier first-pass folder for this topic and its history were not opened.
- No exam papers, mark schemes of real papers, chains or question styles: not part of this job.
- The specification and the formula booklet were not sources. The Cambridge statement that the addition formulae are given in the formula book is recorded, not verified.
- Named by the books but not in the files: Cambridge chapter 7 (inverse functions, small angles), "Focus on… Proof 1", Support Sheet 8 and Extension Sheet 8; Hodder's earlier chapters.
- Open-ended items have no single answer: the opening prompts in both Hodder chapters, and H8 Activity 8.3, whose values depend on the curves chosen.
- Sketches and drawings are described by their key features; no graph was drawn.
- The S8 file has no mark scheme for Q8 13(ii) or Q14, and the S6 file has none for Q6 Q14(iii).
- Q6 p2 is a damaged scan (lost minus, ≡ and = signs); the statements were read with the help of S6; the lower end of the Q14(ii) interval is inferred from S6's roots.
- The groupings by main ask are judgements (J), and a row with two skills sits in one group only.

## Synthesis

The writer of [roadmap.md](roadmap.md), [catalogues.md](catalogues.md) and [guide.md](guide.md) was a second agent. This was not an audit.

- All 69 pages were viewed again at 90 dpi, with zooms on H6 p2 and C2 p4, and pages behind figures, vocabulary and rules were viewed once more.
- The eight SHA-256 starts matched.
- Row results were spot-recomputed by hand, not all of them; no wrong result was found among those tried.
- The formulas and exact values added in the synthesis were checked numerically.
- Counts, the placing of all 323 rows in one question style each, and the defect codes listed in catalogues 8 were checked by script. The styles and the degree or radian tags are this writer's judgement.
