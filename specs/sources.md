# Sources — where the copyrighted source material is kept

[Working PDF index](https://drive.google.com/file/d/1l0lp3mk1F-odK2nLRAHRmZQ6jhY8s-xw/view) · Use source PDF page numbers across split files. See the [private extraction procedure](knowledge/methodology.md#private-source-extraction).

**Why this file exists.** The textbooks, past papers, mark schemes and examiner reports that briefs are built from are copyright, and this repository is public, so **none of them is ever committed** (`.gitignore` already keeps `specs/exam/sources/` out for the same reason). They live in Harry's private Google Drive. This index says where, what each source is, and what has already been taken from it, so a session can find a source when asked and never needs to re-read one that has been used up. It holds no copyrighted content.

**The rule.** A session reads a source (with the Google Drive connector, or from a file Harry attaches) only when asked. What a build needs from a source goes into the repo in our own words: a corpus of question *shapes* (`specs/corpus/`), the conventions and acceptance examples in the brief, never the wording or numbers of the source's questions. Attaching a PDF in chat shows every page as an image, which is better than reading it through Drive (Drive gives text, and diagrams and tables may be lost: untested), so Drive is the backup, attach when pictures matter.

## The Drive folders (private)

| Folder | What goes in it | Link |
|---|---|---|
| **Maths Tools — sources (private)** | the parent of the three below; inherited sharing is switched off, so it is visible only to Harry | https://drive.google.com/drive/folders/1oFNNr0XFy1I_MMkHNA5OKXItZyooaGDB |
| Textbooks | chapters of the textbooks used for a build | https://drive.google.com/drive/folders/1CQsBoy8UF0L7Bcj6KqSktgIvQL-4aJeL |
| Past papers | exam-board question papers | https://drive.google.com/drive/folders/1I7VV-gal_emiqZB2M3ntxMdhHG-2ami3 |
| Mark schemes and examiner reports | mark schemes and examiner reports | https://drive.google.com/drive/folders/10RE7Lmu3VH2Mf9EVQYwj2qA_dQ7xPZPG |

**Naming.** Topic or tool short code, then the source, then what it is: `LP · Cambridge AQA Discrete Y1 & 2 · Ch 4 Linear programming.pdf`; for papers `Board · Paper · Year · Series` (for example `AQA · 7367-3D · 2023 · June`). Textbooks are named by publisher and a short title, with the full title in the table below.

**Adding a source.** Only when a build needs it. Harry drops the file in (the connector will not take an upload over about 3 MB), the session renames it to the pattern and adds a row below.

## The sources

| Source | Drive file | Used for | Taken from it (in the repo) |
|---|---|---|---|
| **Cambridge, "A-Level Further Mathematics for AQA Discrete Student Book (Year 1 & 2)"** · Ch 4 "Linear programming" (Further Maths, Decision; sections 1 to 3, Exercises 4A to 4C, Work it out 4.1, Mixed practice 4, two AQA past-paper questions) | Textbooks: `LP · Cambridge AQA Discrete Y1 & 2 · Ch 4 Linear programming.pdf` | Linear Programming, all three tools | `specs/corpus/linear-programming-styles.md` rows L01 to L57; `specs/linear-programming.md` section 9a (conventions, simplex layout, acceptance examples); `specs/linear-programming-formulate.md` |
| **Oxford, "Further Mathematics (AS & A-Level)"** · Ch 14 "Linear programming and game theory 1" (read section 14.1 only, pages 1 to 13; the rest is game theory) | Textbooks: `LP · Oxford Further Maths AS & A-Level · Ch 14 Linear programming and game theory 1.pdf` | Linear Programming: the constraint types the first book lacked (blends, decimals, fractions, "each") | corpus rows L60 to L76; `specs/linear-programming-formulate.md` sections 2 and 4 |
| **Oxford, "Further Mathematics (AS & A-Level)"** · Ch 30 "Linear programming and game theory 2" (34 pages: 30.1 simplex, 30.2 games as LPs, Exercises, summary, Assessment) | uploaded to a session by Harry on 2026-11-21 (not yet in Drive): when it is, name it `LP · Oxford Further Maths AS & A-Level · Ch 30 Linear programming and game theory 2.pdf` in Textbooks | Linear Programming: the simplex tool (and DF6, games as LPs) | `specs/linear-programming-simplex.md` (the plan); `specs/corpus/linear-programming-styles.md` rows L77 to L87 |
| AQA topic collections | [Further Maths library](https://drive.google.com/drive/folders/1odLTnzaR9NFwgk-M8xwWjhSv8gJSWrZe) | Decision and Mechanics | See each topic’s current and legacy folders for question and mark scheme pairs. |
| Mark schemes and examiner reports | none uploaded yet | the Linear Programming misconceptions (AQA 7367/3D June 2023 and June 2025 examiner reports, still unread in full) | |

In the corpus and the briefs these are "T4" (the Cambridge chapter, also called the first textbook), "T14" (the Oxford chapter 14, the second textbook) and "T30" (the Oxford chapter 30, the same book, simplex and games).


## What has been read, tool by tool

**The rule (Harry, 2026-12-15).** A Decision or Mechanics tool is built from the textbook chapters on its topic, and its exam questions from the past papers on it. This table is the check: before building, find the topic here; after reading a source, add or correct its row in the same commit. "Not recorded" means the repo does not say, so read the source before changing the tool (do not assume it was read). Checked 2026-12-15 from the briefs and corpus files; correct anything wrong.

| Topic (tools) | Textbook chapters read | Past papers read | Where it is recorded |
|---|---|---|---|
| Linear Programming (formulate, graphical, simplex, exam) | T4, T14 §14.1, T30 §30.1 | two AQA questions inside T4; AQA 7367/3D June 2023 and June 2025 examiner reports not read in full | `specs/corpus/linear-programming-styles.md`, `specs/linear-programming*.md`, `specs/linear-programming-exam-questions.md` |
| Game theory (payoffs, play-safe, dominance, mixed, LP) | Ch 6, Ch 14 §14.2 on, Ch 30 §30.2 | not yet (exam pass is Increment 5) | `specs/corpus/game-theory-styles.md`, `specs/game-theory.md`, `specs/game-mixed.md`, `specs/game-lp.md` |
| Networks (DB1–5 teaching tools) | Cambridge and Hodder chapter 2, Oxford 12.3–12.6 | Current and both legacy DB question and marking exports | `specs/network-practice.md` |
| Network Flows | textbook shapes used in the brief; chapters not named | current A-level, AS and legacy questions, tagged as chains | `specs/corpus/network-flows.md`, `specs/flow-networks.md`, `specs/flow-exam-questions.md` |
| Critical Path, resource histogram and levelling | OUP ch 29, Cambridge ch 5 (named for the resource tools) | AS, A-level and legacy papers | `specs/exam/critical-path-analysis.md`, `specs/cpa-skill-tools.md`, `specs/resource-levelling.md`, `specs/cpa-exam-questions.md` |
| Work Done, Energy, Power, Elastic Strings (MC) | Cambridge chapters 1 and 5 (109 styles), Hodder 5 and 8 and Oxford 7.1–7.2 mapped in the [exercise lookup](knowledge/mechanics/MC-work-energy-and-power/exercises.md) | 54 current and 84 legacy entries mapped, 137 scheme totals reconciled. Legacy 2 Q24 answer checked, official credit unavailable | [MC evidence and open checks](knowledge/mechanics/MC-work-energy-and-power/evidence.md), `specs/further-mechanics-mc.md` |
| Dimensional Analysis (MA) | none recorded | 20 current-spec and 16 legacy questions (Exampro, supplied by Harry) | `specs/dimensional-analysis.md` (no corpus file) |
| Minimum Spanning Tree, Travelling Salesperson, Route Inspection | not recorded | not recorded | `specs/route-inspection.md` names no source; no brief for the other two |
| Momentum, Circular Motion, Centres of Mass (not built) | not read | not read | none |

**Gap to fix.** The Drive "Past papers" and "Mark schemes and examiner reports" folders are empty, and the local copies in `specs/exam/sources/` are git-ignored, so a fresh session cannot see the papers. Harry adds the files to Drive (or attaches them) when a build needs them, and this table says what was taken.

## DG legacy check

Checked 19 December 2026.

The [DG folder](https://drive.google.com/drive/folders/1L1Zb6bPGS3gI5tV40DyjNGtOX3z8sfxM) contains five textbook extracts and one current pair. No dedicated legacy pair was found. A text search of the eight DA–DF legacy question exports and the AQA [D1](https://pmt.physicsandmathstutor.com/download/Maths/A-level/D1/Papers-AQA/Combined%20QP%20-%20D1%20AQA.pdf) and [D2](https://pmt.physicsandmathstutor.com/download/Maths/A-level/D2/Papers-AQA/Combined%20QP%20-%20D2%20AQA.pdf) 2006–15 packs found no explicit binary operation or group questions. Image-only content and other series remain unverified.

**Partial overlap with [DG1](exam/spec/aqa-discrete.md#dg-binary-operations).** January 2006 AQA MFP1 Q7(a)(ii), [question](https://pmt.physicsandmathstutor.com/download/Maths/A-level/FP1/Papers-AQA/Combined%20QP%20-%20FP1%20AQA.pdf#page=5) and [scheme](https://pmt.physicsandmathstutor.com/download/Maths/A-level/FP1/Papers-AQA/Combined%20MS%20-%20FP1%20AQA.pdf#page=5), PDF p 5 in each. The matrix with diagonal zero and both off-diagonal entries −1 squares to I. M1 A1, with M1 A0 for three correct entries. Both minus signs disappear in the extracted question text. Use the image. This verifies a matrix product only. It supplies no evidence for modular arithmetic or DG2–12. Keep the dedicated legacy count at zero.
