# Tool audit
- **Stage:** active
- **Updated:** 2027-01-02

## Intention
Audit each sub-tool the same way in any conversation, and before a new tool is published. The current run is Decision Maths and Further Mechanics, moving each tool to Studio as it is passed.

## Decisions and rules

### The audit page
- The audit and the Studio migration are one job: a tool is moved, checked and fixed in one pass on `/audit`.
- Each sub-tool gets three calls: looks right on laptop and phone, diagrams are clear, prints well. Maths accuracy, question variation and coverage are checked beforehand where noted.
- Keep the generator, working and question options intact during the move, and the original available until Harry approves the switch. A mark does not publish anything by itself.
- Topic overviews and key terms are audited on the same page, under the Topic pages playbook.

### Scope of a tool
- Start with the intention: what a student should be able to do. Agree it before building.
- A tool does not need three levels. Each level is a real step up in difficulty, not variety or "the same in context" by habit.
- A question option goes only on the levels where it makes sense. Several choices are ticked boxes, never a "both" choice.
- Every sub-tool must be worth practising. A yes/no recognition task that another tool already asks is removed.
- Follow-up marks (what changes, why, what it means) matter as much as running the method.
- Nothing beyond what the exam asks, unless agreed.
- Build full-depth tools. Recaps belong in lesson decks. Exam chains come after the sub-tools.
- Once Harry passes it, a sub-tool stops being Developing-tools only. Once every sub-tool passes, the tool is switched on in `src/registry.ts` and added to `src/shared/studioLive.ts` (Studio for everyone, with its tag).

### How it looks
- Audit the Studio design. It is what will be pushed.
- Level 1 teaches the process. Working is shown one whole step at a time, and later levels keep their working.
- Only the closing answer is marked as the answer.
- Where working moves between two pictures (a table and a network), a phone takes two steps and a laptop shows both in one.
- An answer made of two pictures has a page for each (Table, Network), on the answer card and on phone and laptop.
- On a laptop the question does not scroll. A table being worked from stays large, with the second picture a tap away.
- Full screen must survive turning the phone; tools that fit upright do not ask for it to be turned.
- Print keeps one scale, so a small network prints small. Answers pages show the finished picture.
- Tables look like the exam paper's.
- Wording says what the exam would say. Read fresh questions at every level.

## Workflow
1. Read the sub-tool's knowledge record, then generate questions at every level and read them.
2. Give a short brief: intention, what each level asks, what is wrong or missing. Wait for agreement.
3. Build the agreed changes, one feedback round at a time.
4. While iterating, run the type check and only the tests for the tool and the shared files it changed.
5. Check laptop, phone and print by script. Take a screenshot only to judge a layout.
6. Push, and give the link to the audit page for that sub-tool.
7. When asked to merge, run the whole suite once.
8. Update the tool's audit findings and the patch note.

## References
- `docs/design/TECHNIQUES_GUIDE.md`
- `docs/architecture/DECISION_SHELL_PLAN.md`
- `docs/GLOSSARY.md`
- `src/audit/`
- `docs/reference/questions-and-working.md`
- `docs/playbooks/viewports.md`
- `specs/knowledge/`
- `src/audit/findings.ts`

## For agents
- Keep the Studio map in each hub and `onStudio` in `src/projectPlan/catalogue.ts` aligned. Separate migration work from later design changes. Marks are read from `/api/audit`.
- The audit page is `/audit?tool=<tool>&sub=<sub-tool>`. Testing needs `localStorage mt-design='new'` and a stubbed `**/api/dev-session` returning `{active:true}`.
- Studio pages are `/studio-<tool>`. The shared page is `src/shared/studio/StudioSkill.tsx`; the classic shells share the question and working types.
- Two-step phone working is `lookUp` and `wide` on a `SolveStep`; two-page pictures are `SwipePair`; a tree marked on the question is `questionStates`.
- `npm test` takes about seven minutes; name test files (`npx vitest run <names>`) while iterating. This rule replaces the "`npm test` before every push" habit until a merge.
- New conversations start here, then the planner handoff note. Add a rule here as soon as one is agreed, and keep each to a line.
