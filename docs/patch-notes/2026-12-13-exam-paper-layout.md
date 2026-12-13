Strand: Maths

## 2026-12-13 — Exam questions as a paper page, and quieter Decision question pages

- Exam-style questions (Linear Programming Exam Questions, and the exam tabs of Network Flows, Dimensional Analysis and Critical Path Analysis) are now set out like a page of the paper: the context, the figure at a readable size, then every part (a), (b)… with its marks in the margin and the total at the foot, in one scrolling column.
- **Laptop:** the big title, tab row and control card are replaced by one slim sticky bar (title, question type as a dropdown, level, Question Options when there are any, pin, New Question). On a tool with the topic chooser, the chooser sits above the paper collapsed.
- **Each part answers under itself:** Show mark scheme opens the answer, the marks (B1, M1, A1…) and the figure with the answer drawn on it; Show working opens the step by step beside the figure, inside the same part. Show all mark schemes opens every part at once.
- **Tablet:** the same page inside the existing touch frame (bottom bar kept). **Phone:** the exam screen itself (`ExamPhone`) is unchanged.
- New `src/shared/decision/ExamPaper.tsx` replaces `ExamView.tsx` (removed); the data (`ExamData`), print, mark schemes and generators are untouched.
- **Quiet pages, every Decision tool (laptop):** the question page no longer carries the title, tab pills, topic chooser and control card. One slim sticky bar has the title, a single setup chip (e.g. "Find a flow · Level 1"), pin and New Question; everything you choose (question type or topic chooser, level, Question Options) is in one "Set up questions" sheet behind that chip. The working area is sized to the shorter chrome so it fits one screen with no scrolling.
- **Phone and tablet, same direction:** the start screens are one quiet grouped list instead of a stack of shadowed cards; the question is plain left-aligned text (no longer large, bold and centred); the header's four underlined links are one line ("Kruskal's algorithm · L1 ▾") that reopens the options sheet; the "works best on a tablet or laptop" note is a whisper; the bottom bar's Options and New question buttons are ghost icons, leaving Show working as the one strong button.
- **No header bar, no footer bar (Decision tools):** the blue header is replaced by the hubs' own top strip: a small "‹ Decision Maths" breadcrumb at the left and a quiet menu at the right, on the page itself. On a phone the one-line setup summary sits in that strip. The phone's start screen opens with the tool's title in the hubs' style. The Decision and Mechanics hubs are the model for where the rest of the site is headed.
- **No bars that follow you (Decision tools):** the laptop's sticky bar is now an ordinary title row on the page (title, setup chip, pin, New Question) that scrolls away; the phone's fixed bottom bar is gone, with Options, Show working and New question sitting under the question card in the page. The only controls that stay in view are the ones inside the question card itself (the step controls).
- Not done: the exam phone screen (`ExamPhone`), the working screens on a phone and the options drawer are unchanged; the paper has not had a pass on a real tablet, and print-view parity with the on-screen page is not reworked.

Agent: Claude Code
Notes: branch claude/youthful-knuth-ox9aqg (same branch as the Computer Science bench).
