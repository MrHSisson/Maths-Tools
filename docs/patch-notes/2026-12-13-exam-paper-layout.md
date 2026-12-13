Strand: Maths

## 2026-12-13 — Exam questions: a paper-style layout instead of the lesson layout

- Exam-style questions (Linear Programming Exam Questions, and the exam tabs of Network Flows, Dimensional Analysis and Critical Path Analysis) are now set out like a page of the paper: the context, the figure at a readable size, then every part (a), (b)… with its marks in the margin and the total at the foot, in one scrolling column.
- **Laptop:** the big title, tab row and control card are replaced by one slim sticky bar (title, question type as a dropdown, level, Question Options when there are any, pin, New Question). On a tool with the topic chooser, the chooser sits above the paper collapsed.
- **Each part answers under itself:** Show mark scheme opens the answer, the marks (B1, M1, A1…) and the figure with the answer drawn on it; Show working opens the step by step beside the figure, inside the same part. Show all mark schemes opens every part at once.
- **Tablet:** the same page inside the existing touch frame (bottom bar kept). **Phone:** unchanged (`ExamPhone`).
- New `src/shared/decision/ExamPaper.tsx` replaces `ExamView.tsx` (removed); the data (`ExamData`), print, mark schemes and generators are untouched.
- Not done: the phone screen (`ExamPhone`) and the "Whole question" pop-out are unchanged; the paper has not had a pass on a real tablet, and print-view parity with the on-screen page is not reworked.

Agent: Claude Code
Notes: branch claude/youthful-knuth-ox9aqg (same branch as the Computer Science bench).
