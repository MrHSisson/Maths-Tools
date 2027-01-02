# Playbooks

A playbook records how we approach a recurring part of the project. Each active Markdown file here creates one card in Project dashboard. Keep the ID (the filename) stable when changing a display name so existing actions and links stay attached.

## Current playbooks

- **Active** · what sessions are for now, three at most: A-Level Further Maths, which holds Decision Maths, Further Mechanics, Tool audit (`studio-migration`) and Topic pages.
- **Ongoing** · built and in use, topped up when next touched: Knowledge Base (eight shared procedures), A-Level Maths, Depth, Lesson decks, Representations, Saved questions and printing, Smart Progressor, Workbench, Worked solutions and techniques.
- **Established** · finished: Building a tool, Question options, Viewports.
- **Conceptual** · approved topics not yet started. Empty stages are hidden.

Harry decides when a playbook changes stage. Add a playbook, task or routine only when Harry asks or approves a suggestion.

Each Active playbook carries a **Next** line under Updated: the one thing to do when a session starts. Change it at the end of a session that moves the playbook. Ongoing playbooks keep their "add this when next touched" items as Actions on the card.

## Editing a card

Keep the teacher-facing guidance short enough to scan on a phone. Give each shared rule one home. Link to it from other cards. Separate confirmed decisions from proposals. Further Maths proposals belong in `specs/ideas/`.

Use a title, the Stage and Updated lines (and Next, if Active), then these headings in order.

- **Intention** gives the teacher a one-sentence reason to open the card.
- **Decisions and rules** lists the agreed principles and constraints in plain language.
- **Workflow** gives the steps in order, one numbered line per step.
- **References** lists one repo-relative path per bullet in backticks. End folder paths with a slash.
- **For agents** holds current technical guidance. Earlier notes live in [history](history/) and may contain superseded decisions. They are excluded from the active catalogue.

Coverage tables are generated where applicable. Put cross-cutting work under Actions on the playbook card. Put individual fixes and progressions under Actions on the affected tool, sub-tool, page or deck. Use patch notes for session history.

Update the date when guidance changes. Run `npm run facts` to refresh the dashboard and `npm test -- src/tests/projectPlan.test.ts src/tests/projectPlanArchive.test.ts` to check the plan.

## Shared locations

Open a card or playbook and choose **Share across cards**. For a task use its action menu. Choose a destination to display the same record there. Unlink removes that placement only. Editing, completing or permanently deleting a task affects it everywhere. Its home owns its subtasks, counts and To-do grouping. Extra locations are shortcuts and never dependencies. Knowledge Base opens from Further Maths and both use the same chapter cards. Playbook text is edited once in its Markdown file.
