Strand: Maths

## 2026-12-05 — Pathways become Playbooks

- A playbook is where we write down how we handle one essential chunk of the site: its intention, the decisions and rules we have made, and the routines we follow. Concrete work (a fix or a progression) belongs on a card in the Project plan, not in a playbook.
- `docs/pathways/` is now `docs/playbooks/`, with a new README describing the shape (Intention, Decisions and rules, Routines, Tasks, Where to read more). The existing files keep their old Status, Progress and Next steps until each is rewritten; the two done ones (`delivery-workflow`, `question-options-one-look`) are deleted.
- The Project plan's Pathways view is now **Playbooks**: the playbooks read from the docs, each opening to its sections, above the existing playbook cards.
- First new playbook: **Viewports** (`docs/playbooks/viewports.md`), the three-size rule's decisions and a first-draft checking routine. The rule itself stays in `CLAUDE.md`.
- Playbooks are written in plain language at the top (a smart 15-year-old can read it) with the detail in a **For agents** section that the Playbooks view folds away. Viewports is the first one written that way.
- Decided: Saved questions and printing are one playbook.
- Not done yet: merging the old pathways into the planned set of playbooks, moving their Next steps onto cards, writing the routines (the exam-generator one first) and splitting the long tasks.
- Each playbook has a Stage (established, developing, conceptual) and the Playbooks page groups by it.
- All 21 pathway files are merged into 15 playbooks (Decks, Exam-style questions, Further Discrete, Further Mechanics, Student Revision, Saved questions and printing, Question Options selector, Project plan, Worked solutions and techniques, Building a tool, Pictures, Depth, Smart Progressor, Viewports, Ideas), each with a plain top and a folded For agents section that keeps the full older notes. The Playbooks page shows each playbook's purpose and task count on its closed row.
- Each playbook now has one card in the Project plan (`playbook:<id>`): its fixes and progressions live there, and the Playbooks page opens the card. The separate Rollouts list and the old Playbook cards tree are gone: each rollout sits inside the playbook that owns it (Student Revision, Exam-style questions, Further Discrete, Further Mechanics). The old pathway cards were rolled into their playbook cards, and each playbook's Tasks section moved onto its card.
- Reclassified: a task is small and about one tool, so the old pathway tasks that were about one tool moved onto that tool's card (Critical Path exam practice, Mixed Strategies, Significant Figures Depth), a few tool-level items from the old notes were added to their tool cards (Critical Path exam chains, Linear Programming class trial and roadmap, Work, Energy and Power calibration), and the playbook cards keep only across-the-board items. `docs/TASKS.md` stays, and its dead Dashboard Review entry is gone.

Agent: Claude Code
Notes: Build Log block not yet written (planner tools unavailable this session)
