Strand: Maths

## 2026-12-18 — Printed exam questions: Exampro's layout, and the mark scheme as a table

The printed exam-style question (every Decision and Mechanics exam page, through `printExam.ts`) now follows the approved mock-up (`specs/mockups/exam-paper-mockup.html`, design in `specs/exam-paper-model.md`). The paper: a quiet one-line header with Name and Date, a plain hung question number (no box), the stem, the figure unframed, parts `(a)`, `(b)` in a narrow column with ruled lines or the blank figure, each part's marks as a bold `(n)` closing it, and `(Total n marks)`. One font family and four sizes, maths sized to the text, A4 with wider margins and a "Page x of y" footer. The mark scheme: a table per question, Marking instructions / AO / Mark / Typical solution, a row per mark, a row naming each part, the model answer or the answered picture as one cell for the part, `Total n marks` closing it. The coloured B/M/A/E chips are gone from the print. Skill worksheets and Critical Path sheets keep the shared frame for now.

**Still to do / next** — the AO column is a placeholder by mark kind (`defaultAo`; an `ExamMark` can now carry `ao`) until each generator names its own, to be checked against Exampro; the optional worked-solution block after the table is not built (the data is on each part as `working`); the live Studio exam page still shows its own marks view (the spec says it may move to this table); the old chips layout is not kept. Looked at as a PDF for the Simplex question only (not the network chains, Mechanics or Dimensional Analysis by eye). The planner was not updated.

Agent: Claude Code
Notes: Branch claude/sweet-knuth-rmdkow. Files: `src/shared/decision/printExam.ts`, `src/shared/decision/types.ts`, `src/tests/flowExam.test.ts`, `src/tests/lpExamPrint.test.ts`, `src/tests/printFrame.test.ts`, `specs/mockups/exam-paper-mockup.html`.
