# Project plan
- **Stage:** developing
- **Updated:** 2026-12-15

## Intention
One place to see what needs doing on the site and how we handle each chunk of it.

## Decisions and rules
- Everything attaches to a card: a tool, sub-tool, deck, page or feature.
- A sub-tool is the lowest card. It has no sub-tree.
- A card has two lists: fixes (something is wrong) and progressions (something new or better).
- Every playbook has exactly one card, which holds its fixes and progressions. Per-chapter progress (textbook, exam questions, subtools…) is a green-dot matrix on the Further Discrete and Further Mechanics cards, and each chapter card has its own row of dots. Every tool, page and chapter card also has a Devices row (Desktop, Mobile) of the same dots, spread evenly across one row.
- The plan has three views, one at a time: **Structure** (the cards, all the way down to sub-tools, with no tasks or bars), **To-Do's** (a Tasks | Playbooks switch, everything closed to begin with, each row showing the open count beneath it; the cards that hold tasks, as the tree with thin vertical lines to show each level, a card's tasks labelled Fix or Progression under its name; barely any indenting) and **Playbooks** (the playbooks, with umbrellas opening to their parts).
- Now is the short list of what we are on this week.
- Playbooks hold the rules and routines; cards hold the work.
- Nothing is added to a playbook, task or routine without Harry asking or approving.

## Routines
**End of a session:** follow `docs/END_OF_SESSION.md`: checks, repo record, plan, final message.

## Where to read more
- `AGENTS.md`, `docs/END_OF_SESSION.md`
- `src/projectPlan/`, `api/project-plan.ts`

## For agents
- Plan data is a shared blob at `/api/project-plan` (ETag and revision; 409 on conflict). A task without `list` counts as a progression. The Tools dashboard was retired 2026-12-04.

**From `dashboard-checklists.md`**

**Intention (older notes)**

- Keep reminders and next tasks in one place.

**Progress (older notes)**

- Tools open their own card. On a laptop the plan docks beside the tool and can expand to full screen.
- Browse Site or Pathways. Tap the arrow to expand or the title to open the card.
- Features has the green-dot tracker and both guides. Vertical headings fit the sidebar.
- A **task** is a fix, a change or a review (a layout, a Question Option); a **pathway** is a larger build (all the roadmaps, all the flashcards). Tasks live on cards and in the Tasks tab; pathways live in the Pathways tab. Work that repeats for every chapter (Flashcards, Topic on a Page, Exam Question Generator, Subtools, Student Roadmap) is a **rollout** at the top of Pathways, with the 12 Decision and Mechanics chapters ticked inside it. It never counts as a task in the tree.
- Tasks has one list with a Show completed option. Pathways shows the active developments.
- Teaching decks have their own section outside the plan.
- The Site tree opens down to subtools. Each subtool has its own card for notes and tasks.
- Progress is a slim bar with done/total on each tree row, counting real tasks only. A card has a Tasks part (checklist rows; a task expands to its subtasks and has no card of its own) and a Sub-tree part.
- Cards hold the task checklists and completed tasks. Subtools and features have labels.
- Add a task by name. Edit its name or overview on the card. Delete it from the card menu.
- The Developing tools unlock covers the plan, Admin and the deck editor.
- Codex verified read and write access on production and imported the active pathways and tasks.

**Next steps (older notes)**

- [ ] Try the new cards on a phone with Discrete.
- [ ] Check the Developing tools unlock across the plan, Admin and deck editor on a preview.
- [ ] Check Claude can read the live plan with its configured key.
- [ ] Before retiring Admin, check that the standalone Decks section covers the old dashboard's deck actions and update remaining links to Admin.

**Writing entries (older notes)**

- One action per task. Add detail only when it helps someone act.
- Up to three short bullets in an overview.
- Developments updates say what changed and what comes next.

**Where to read more (older notes)**

- `AGENTS.md` for the workflow.
- `src/projectPlan/` and `api/project-plan.ts` for the UI and service.
- `docs/TASKS.md` and `docs/playbooks/` for earlier planning notes.
