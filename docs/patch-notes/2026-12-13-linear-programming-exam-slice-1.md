Strand: Maths

## 2026-12-13 — Linear Programming exam questions: first slice (formulate, draw and solve, minimise by simplex)

- New **Linear Programming Exam Questions** page (`/lp-exam`, off until reviewed): multi-part exam-style questions with marks, a model answer and a mark scheme for each part, in the same layout as the Critical Path and Network Flows exam pages (one part at a time or all parts, the picture pinned, a (?) for the working, Practise this on every part).
- Three chains so far: **Formulate** (variables, objective, every constraint and the integer statement, 4 marks, two or three variables), **Draw and solve** (draw the region from three inequalities, then find the optimum, 7 marks, a maximise or a minimise), and **Minimise by simplex** (state the modification, the initial tableau, one iteration, why it is optimal, the minimum of the original, 8 marks). The tableaux use the papers' slack letters (r, s, t) and a "value" heading.
- Every part is built from the skill tools' own generators and exact engine, so a model answer cannot disagree with the working; tests re-derive the graphical optimum with the exact simplex engine and with a search of the corner points, and the minimise answer with a corner search.
- Printing: a question paper then a mark scheme from the same question, with a blank grid (for the graph) and blank tableaux (headings given) for the student, through the existing basket printing. Small shared additions: `ExamData.screenFigureOnly`, `ExamPart.role` "graph" and "tableau".
- Written up in `specs/linear-programming-exam-questions.md` ("Slice 1 as built") with where it differs from the plan; the corpus lists the chains built.
- Not done: the shared case for chains that link several skills (slice 2), the in-app review pack page, the paper's own graph scale, a real-printer check. Awaiting Harry's review before slice 2.

Agent: Claude Code
Notes: branch claude/zen-curie-q5vvjr; the planner Build Log block is still to be written at the end of the session (after the review).
