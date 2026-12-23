# End of a session — the checklist

Read this when you are about to finish, the way `AGENTS.md` is read at the start. It is the short list; `AGENTS.md` ("Ending a session and kickoffs") holds the detail and the reasons. The aim is that nothing the session changed is left out of the places that describe it.

Work down it in order. Tick each line in your head, and say in the final message what you did and what you chose not to.

## 1. It works
- `npm run build` has no errors, `npm run lint` is clean, and the tests for what you touched pass (`npm test` for a shared change).
- `npm run facts` leaves nothing uncommitted that you did not expect.
- Anything you renamed: search the docs and code for the old name.
- Everything is committed and pushed to the session's branch.

## 2. The repo says what is true
- **Patch note:** one file in `docs/patch-notes/` for the session, ending `Agent:` and `Notes:` lines.
- **Plan:** the playbook you moved (its decisions and rules, workflow and `Updated`), and the cards in the Project dashboard for any task or item that changed (`docs/TASKS.md` only for recurring jobs and the done log). Never add a task, playbook or routine unprompted: suggest it in chat.
- **Rules and references:** a new rule or API goes in `CLAUDE.md` or `docs/reference/`, not only in the patch note. A feature added or changed goes in `docs/FEATURES.md`.
- **Specs:** a brief you implemented is marked `implemented` in the same commit.

## 3. The project dashboard says what is true
- Tick the to-dos you finished on their cards.
- Anything you found and did not fix is added to the right card as a fix or a progression (with Harry's approval).
- The plan, not your memory, is where the next session finds it.

## 4. The planner
- Planner Build Log block, and Overview and Features if teachers see a change.
- If a tool for one of these is not available in the session, write the missing step under "Still to do / next" in the patch note and say so. Never say something was updated when it was not.

## 5. The final message
- What changed for the teacher, in plain words.
- What you updated in each place above, and what you left alone and why.
- What is still open.
- The right link: the branch preview for code that changes what is seen; the deck link for a deck; none for docs only.

## Things that have been missed before
- A generated file (`toolFacts.json`, `adminDocs.json`, `PATCH_NOTES.md`) not regenerated after a docs or registry change.
- An export nothing else uses (`localExports.test.ts` fails).
- A count typed into a doc that the code can produce.
- A wrong session ID in a commit trailer.
- A playbook or task changed without its `Updated` date.
