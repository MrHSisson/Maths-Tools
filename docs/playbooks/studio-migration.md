# Tool audit
- **Stage:** active
- **Updated:** 2027-01-02
- **Next:** Finish Network fundamentals on /audit, then carry on through Decision Maths.

## Intention
Check every Decision Maths and Further Mechanics tool on laptop and phone, moving it to Studio as it is passed.

## Decisions and rules
- The audit and the Studio migration are one job: a tool is moved, checked and fixed in one pass on the audit page (`/audit`).
- Each sub-tool gets three calls: looks right on laptop and phone, diagrams are clear, prints well. Maths accuracy, question variation and coverage are checked beforehand where noted.
- Keep the generator, working and question options intact during the move.
- Keep the original available until Harry approves the switch. A mark does not publish anything by itself.
- Topic overviews and key terms are audited on the same page, under the Topic pages playbook.

## Workflow
1. Open the next sub-tool on `/audit` and check it on laptop and phone.
2. Mark each call, write what needs fixing and flag the question.
3. Fix the notes in a session, comparing options, printing and saved questions with the original.
4. Update patch notes. Switch a tool over only when Harry asks.

## References
- `src/audit/`
- `docs/architecture/DECISION_SHELL_PLAN.md`
- `docs/GLOSSARY.md`
- `docs/playbooks/viewports.md`

## For agents
Keep the Studio map in each hub and onStudio in src/projectPlan/catalogue.ts aligned. Separate migration work from later design changes. The file keeps the id `studio-migration` so its card keeps its actions. Marks are read from `/api/audit`.
