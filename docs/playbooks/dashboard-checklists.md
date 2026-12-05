# Project Plan
- **Status:** building
- **Updated:** 2026-11-29

## Intention

- Keep reminders and next tasks in one place.

## Progress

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

## Next steps

- [ ] Try the new cards on a phone with Discrete.
- [ ] Check the Developing tools unlock across the plan, Admin and deck editor on a preview.
- [ ] Check Claude can read the live plan with its configured key.
- [ ] Before retiring Admin, check that the standalone Decks section covers the old dashboard's deck actions and update remaining links to Admin.

## Writing entries

- One action per task. Add detail only when it helps someone act.
- Up to three short bullets in an overview.
- Developments updates say what changed and what comes next.

## Where to read more

- `AGENTS.md` for the workflow.
- `src/projectPlan/` and `api/project-plan.ts` for the UI and service.
- `docs/TASKS.md` and `docs/playbooks/` for earlier planning notes.
