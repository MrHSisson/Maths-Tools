# Maths Tools — instructions for coding agents (Codex, Claude Code)

Knowledge Base work follows [the handoff workflow](specs/knowledge/workflow.md). Run `node specs/knowledge/handoff.mjs MC` with the requested topic code. Stop at the assigned gate. Knowledge Base extractions and audits are exempt from usage and token economy: cover everything, never sample (see `specs/knowledge/audit-depth.md`). **Decision Maths topics and new knowledge base work are different: read [the handover](specs/knowledge/decision/HANDOVER.md), then [the runbook](specs/knowledge/decision/RUNBOOK.md), before planning.**

This file is read automatically by Codex. **`CLAUDE.md` is the rulebook for everyone** (conventions, the Rules checklist, how to build a tool, the index to `docs/reference/`): read it before you change anything and follow it exactly as you would if you were Claude Code. **This file is the workflow**: how two agents share the repo, and how a session starts and ends (the Handoff note, the record in the repo, the dashboard and the planner, the dashboard notes API, kickoffs). Both agents read both files.

## Who is working

Harry runs more than one agent at once (Claude Code and Codex), each in its own session on its own branch. Both follow the same rules, update the same three places (repo, dashboard, planner) and are held to the same bar before merging. The difference is only who is working on what at the time, so say what you are in the first message and keep to it.

For Further Maths, use the [tracking workflow](specs/README.md#tracking-further-maths-in-project-plan). Claim the topic, layer and range in Handoff. Close with the record, outstanding gaps and next check. Extraction ends at Layer 2.

## Setup and checks (every session)

For decks and worksheets, follow `docs/LESSON.md`. Start from Harry’s teaching route. Read specialist references only as needed. For diagrams in tools, decks or worksheets, run `npm run -s lesson -- find "purpose"` first. Share the model and renderer, keep controls local, and test every supported surface. See `docs/representations.md` for extensions.


```bash
npm install                      # a fresh container has no node_modules; without it tsc reports thousands of false errors
npm run build                    # zero TypeScript errors expected
npm test                         # Vitest; generator smoke tests, drift checks, docs checks
npm run lint                     # ESLint, React hooks rules only
npm run facts                    # after adding or changing a tool or the registry; commit the JSON it writes
npm run smoke:shell              # after any change under src/shared/ (needs Playwright; narrow with SMOKE_TOOLS=/rounding)
npm run deck -- check <id> --layout   # after building or editing a deck (content checks, then every slide measured; needs Playwright)
npm run deck -- looks <script>        # BEFORE building a deck: the look card (one slide of each kind, every state); Harry says yes first
npm run deck -- review <id>           # AFTER building: contact sheets of every slide with all clicks revealed; look at every one
```

**Which tests CI runs.** Type check, build and lint always run. Tests run only for the areas the changed files touch, shared out over four runners by how long each file takes (`scripts/testShards.mjs`, from `scripts/testTimes.json`; refresh it with `npm run test:times` after adding or changing big tests, and split a test file that is much longer than the rest, because one file is the least a runner can take); the browser smoke check runs when anything but docs or decks changed. The areas: Critical Path (`cpa`), Network Flows (`flow`), the small graph topics (`graphs`: MST, TSP, Route Inspection), mechanics (`mechanics`: Dimensional Analysis and the mechanics diagrams), the checks that span the Decision shell (`decision`), the checks that run over every tool (`cross`: generators, seeded replay, recent questions…), each maths tool's own tests (`tools`), decks and the deck API (`decks`), Computer Science (`cs`) and docs (`docs`: docs, patch notes and the checks that read every tool's source). A change to one Decision topic runs that topic, `decision`, `cross` and `docs`; a change to the Decision shell itself runs every Decision topic; a mechanics change runs only the mechanics tests plus those. When a change touches only tool files (a tool or its `.about.ts`) or one Decision topic's files (`TOPIC_TOOLS` in `scripts/testAreas.mjs`, which says which tools each topic can affect; the graph topics also use two flow files), the `cross` checks run for just those tools (CI sets `TOOL_FILES`, which `src/tests/toolFilter.ts` reads; set it yourself to run them for one tool: `TOOL_FILES=src/tools/Number/Indices.tsx npx vitest run src/tests/generators.test.ts`); any other change that needs them (shared code, a helper in a tool folder, a changed cross-tool test) runs them for every tool. A pull request is compared with its base branch and a push to `main` with the commit before it, so `main` does not re-run what a pull request already passed. A nightly run (02:17 UTC) and a manual run (Actions → CI → Run workflow, "full" ticked) run everything. The plain list of which test files and which paths belong to which area is `scripts/testAreas.mjs` (a test fails if a test file is in no area, and checks the routing); a path it does not know, or shared code, the registry or config, runs everything. To see what your branch would run: `node scripts/selectTests.mjs origin/main`. Run an area locally with `npx vitest run <files>` using that list. A new test file needs no wiring (the default area is "tools"); add its name to a pattern in `scripts/testAreas.mjs` if it belongs to a Decision topic, mechanics, decks, CS, docs or the cross-tool checks, and add a path rule if a new group of source files belongs to one area.

**Tests must not fail by chance.** A test that asserts a statistic over random draws ("at most 3% bad", "spread over the bands") wraps its draws in `withSeededRandom(seed, …)` (`src/tests/seededRandom.ts`) so it is a fixed regression sample; `vite.config.ts` gives every test 60 s (CI has two busy cores) and retries a failing test twice on CI only. A red CI that passes on a rerun is a bug to fix, not to rerun.

**A test or generator that fails now and then: measure, then follow the rule (decided 2026-11-20).** Find how often the generator gives up and returns its fall-back, or throws: count over about 20,000 draws per option setting (`src/tests/fallbackRates.test.ts`, run with `FALLBACK_RATES=1`). **Under 1 in 100: draw again.** The shell does this for every tool (`drawAgain` in `makeUniqueQ`): a generator that throws, or returns its fixed fall-back marked `_fallback: true` (`withExtras(q, { _fallback: true })`), is asked up to three more times; only then is the fall-back kept or the error thrown, so a real fault is still named. A generator needs no other change, and the test is seeded (see above). **1 in 100 or more: an authored fall-back.** Replace the single hard-coded fall-back with a bank of fixed, checked questions of the kind asked (or the inputs for them, run through the normal builder so the working is generated), drawn when drawing again fails; every entry is tested against the same rules as a generated question; never an error shown to a teacher. **Failing most of the time: a very large authored set (100 or more questions that all work, a random group drawn from it) or a generator built so every draw passes** (as the Critical Path networks now are). Never change a generator that is under 1 in 100 beyond the redraw. The authored-bank mechanism is built when the first generator needs it, not before.

A session is not finished until build, tests and lint pass. Prefer cheap checks (tsc, tests, DOM assertions) to reading screenshots back; take a screenshot only for real layout judgement. Check phone, tablet and laptop sizes for anything visual (see `CLAUDE.md`).

## Branches and merging

- **One fresh branch per session, from an up-to-date `main`.** Never push to `main`, never reuse or stack onto an old feature branch, never rewrite history on another agent's branch.
- **Small chunks, merged early.** A big build is several small merges, not one long branch. Each merge leaves `main` working, but it need not be a finished tool. The usual layers, in order: (1) a shared piece with its test; (2) the tool behind `enabled: false` or Developing-tools mode; (3) deck content (after the code it needs is on `main`: see "Deck data format"); (4) the switch that makes it live. A chunk is ready when build, tests and lint pass and its docs are in; merge it as soon as it is green (when Harry asks for the pull request), and start the next chunk from the new `main` on a new branch. If a chunk cannot be finished in a session, split it so that what is done can merge. Kickoffs (below) ask for one chunk, never "the whole pathway".
- **Parallel sessions: one worktree and branch each, and the Handoff note is the claim list.** Each Claude chat is its own container; on one machine give every Codex or local session its own worktree (`git worktree add ../mt-<name> -b <branch> origin/main`) so two never share a working folder. Before starting, read the Handoff note and claim the files, tool or playbook you will touch; two sessions never hold the same area. A long-running chunk that touches a shared file (`src/registry.ts`, `src/shared/index.ts`) merges that edit first, in its own small chunk.
- **Anyone can work anywhere, but one agent per area at a time.** Neither agent owns files or tools. Before starting, read the planner note **Maths Tools — Handoff** and add a block for your branch (agent, branch, goal, the files, tool or playbook you are touching, state). If an unmerged block already covers your area, do not start: tell Harry or wait. At the end, update your block (state, done, deliberately not done, next, blockers); delete it once merged, since the Build Log and `docs/PATCH_NOTES.md` keep the permanent record. If the planner is unreachable, say so and put the same facts at the top of your patch-notes entry.
- **Shared files are the usual collision points**: `src/registry.ts`, `src/shared/index.ts`, `docs/TASKS.md`, `docs/FEATURES.md`, `package-lock.json`. Edit them minimally and add, never reformat.
- **Generated files** (`src/generated/toolFacts.json`, `src/generated/adminDocs.json`, `docs/PATCH_NOTES.md`) are never merged or edited by hand. `npm install` sets a git merge rule (`.gitattributes`, `scripts/gitSetup.mjs`) that keeps your copy when both sides changed one, so there is no conflict to resolve: after any merge run `npm run facts` and commit what it writes. (If git does stop on one, take either side and run `npm run facts`.)
- **Patch notes are one file per session**: add `docs/patch-notes/YYYY-MM-DD-<slug>.md` (first line `Strand: Maths` or `Strand: Computer Science`, a blank line, then the entry ending with `Agent:` and `Notes:` lines). `docs/PATCH_NOTES.md` is built from them by `npm run facts` (a test fails if it is stale), so two sessions never edit the same file.
- **Which link to send (Harry, 2026-12-03).** If the site's code changed (anything under `src/` other than deck data, `api/`, config), send the branch preview as below. If only a deck changed (pushed to the shared copy with `npm run deck -- push`), send the link to the deck on the published site instead, `https://maths-tools-phi.vercel.app/decks/<id>` (it shows the working copy when he is signed in, the published copy otherwise; say which), and no preview link, since the preview does not show deck pushes any differently.
- **Send Harry the preview link after a push that changes the site.** End the reply to such a push with the branch's Vercel preview (Harry should not have to go through Vercel to find it) and, where one page changed, the direct link to it (for example `/lp-simplex`; Developing-tools tools need that mode switched on). Look it up with the Vercel tools: project `maths-tools`, team `harry-sissons-projects`, list the deployments filtered by the branch name and take the one for the pushed commit. If it is still building, say so rather than giving a dead link. Previews need a Vercel login; make a no-login share link (`get_access_to_vercel_url`) only when Harry asks, because anyone with that URL can view the deployment until it expires.
- **Merge order:** whichever branch is finished first merges first. The second merges `main` into its own branch (a merge commit, resolved by hand, never with a broad script), runs install, build, tests, lint and `npm run facts`, then merges.
- **Decks Harry edits (shared editing, since 2026-11-01).** Harry and Claude can edit the same deck: `npm run deck -- pull <id>` first (it records the version your change starts from in `.deck-base/`, git-ignored), change the JSON by slide or element id, `npm run deck -- push <id>` (the server merges it into the stored deck; if both changed the very same thing Harry's version wins and the push lists the clashes). The push refuses to run against a deployment that cannot merge yet, and `--replace-whole` is the deliberate whole-deck overwrite (it only skips the guards: with a base file the push still merges, and the stored slide order always wins, so to reorder slides delete `.deck-base/<id>.json` first, then push with `--replace-whole` and read the shared copy back). Details in `docs/reference/decks-building.md` ("Sharing one deck between Harry and Claude") and `docs/design/DECK_BUILD_CHECKLIST.md` (4a). The live copy is the master and `src/decks/data` is its snapshot: `check <id> --live` checks the live copy, `backup` writes live copies into the repo (commit them), and `publish` publishes the live copy then backs it up.
- **Pushing a deck so Harry can see it.** Since 2026-12-01 `npm run deck -- build` pushes the deck itself when the key is set (`--no-push` skips it). A brand-new deck has no shared copy, so `npm run deck -- push <id>` creates it with no flag (it says so; `pull` returns 404 first). In a cloud session the **Auto** permission mode's safety classifier blocks writes to the shared deck service and edits to permission settings, whatever Harry's allow rules say. `.claude/settings.json` (committed 2026-11-20) allows the routine deck commands (`pull`, `push`, `check`, `list`, `backup`, `verify`, `review`, `looks`, `diff`, `sheet`, `build`, `new`, `preflight`, `builders`, `categories`) and asks before `publish`, `unpublish`, `delete`, `file` and `push --replace-whole`; whether it silences the prompts in Accept edits mode is to be confirmed by Harry. If a push is denied, do not retry or look for another route: tell Harry to switch the session to **Accept edits** (he then approves the prompt) or to run the push himself, then carry on. The build now rejects what the server would (for example an upper-case question id) before the push.
- **Deck data format: merge the code before the content.** The live server validates every deck question with the code on `main`, so a deck that uses a new shape or field (`api/_rectilinear.ts`, deck validators) is refused until that code is merged; a branch preview is behind the Vercel login. Put the code that changes the data format in its own small merge, then push the deck content. See `docs/TASKS.md` ("Decks: see and push deck changes before they are merged") for the plan to make previews pushable. **Since 2026-11-20 the server keeps what only newer code understands** (an unfamiliar question format or rectilinear shape or version), so a push of such content is accepted, prints what it kept, and the site shows "This needs a newer version of the site" until the code is merged; it still refuses anything else malformed. Prefer merging the format code first, but it is no longer blocking.
- **Do not open a pull request unless Harry asks.** Commit and push to your own branch. **Merging is Harry's decision each time** (no auto-merge, no merge queue): when a branch is ready, say so plainly, with what passed, what is not done, and anything that should be deployed or checked after the merge, and let Harry decide.

## The record: repo, project dashboard, planner

### How the three sources work together (repo · notes · project dashboard)

The repo, Harry's planner notes and the Project dashboard are three views of the same project. Each has a job, and each points to the others:

| Source | Its job | What goes in it |
|---|---|---|
| **The repo** | **Everything needed to continue successfully.** A fresh session should be able to pick the work up from the repo alone. | The rules (`CLAUDE.md`), the plan (`docs/TASKS.md`, `docs/playbooks/`), what shipped (`docs/PATCH_NOTES.md`, older in `docs/history/`), the specs and the code itself. |
| **The notes** (Harry's planner) | **The deeper record, session by session**, that the repo can reference. | The Build Log (what changed, what we decided and why, what is next — one block per session), Overview (every tool, what is in progress, what is new), Features (plain English, by section), Representations (picture decisions), Characters, Handoff, and the archive of settled decisions. |
| **The Project dashboard** (full screen, Developing-tools mode) | **The site and its development at a glance, and what needs doing.** | Facts generated from the code (every tool, its state, what it has) in the Features matrix, the decks overview, playbooks and tasks, and each card's Fixes and Progressions. |

How they stay in step:
- **Link, don't restate.** A `docs/PATCH_NOTES.md` entry ends with a `Notes:` line naming its Build Log block, and the Build Log block names the branch and links back to the repo entry. A doc or note that needs a number the code can produce (how many tools are live, which tools have Depth) points to the Project dashboard or says "as of <date>" — its facts are generated, so they cannot drift.
- **Each source can go deeper than the others, but they must not disagree.** If they do: the code is right, then the repo docs, then the notes. Fix the one that is wrong in the same session.
- **The Project dashboard is the front door:** the place to see where the site is and what to do next, with the repo and the notes one click behind it.

---

### Ending a session and kickoffs

**Work down `docs/END_OF_SESSION.md` before you finish**: it is the short checklist; this section has the detail.

The plan lives in **`docs/playbooks/`** (the large developments, one file each) and **`docs/TASKS.md`**
(smaller to-dos). Standing "resume here" prompts are **not** kept in the docs (they rot);
instead, kickoff blocks are **generated on demand** from a playbook file, and no session's
kickoff is ever saved to a file.

**When you finish a unit of a multi-session build:** update the relevant card’s Actions. When guidance changes, update Decisions and rules, Workflow and Updated following `docs/playbooks/README.md`. Keep session history out of current instructions. Add the patch-notes session file (`docs/patch-notes/`). If the user wants to carry straight on, also output a kickoff block in chat (below) —
but only in chat; never write it into a doc.

**End of a session — keep the three sources in step** (see "How the three sources work together"):
1. **Repo:** add the patch-notes session file `docs/patch-notes/YYYY-MM-DD-<slug>.md` (see "Patch notes are one file per session"; the entry ending with an `Agent: Claude Code` or `Agent: Codex` line and a `Notes:` line that names the Build Log block) and update the playbook file in `docs/playbooks/` (as above); move or add the task in `docs/TASKS.md` if one changed.
2. **Project dashboard:** run `npm run facts` if a tool or the registry changed (the facts are generated), then tick the to-dos you finished on their cards and add what you found and did not fix as a fix or a progression (with Harry's approval).
3. **Notes (planner)** — use the planner tools (`mcp__Harry_s_Planner__*`; load via ToolSearch):
   - **Build Log** — one block at the top of `Maths Tools — Build Log` for every session that changes something, tagged `agent:claude-code` or `agent:codex` (with an `Agent:` first line and the agent in the title; `AGENTS.md` says how when one agent writes for the other): *What changed for teachers*, *What we decided and why*, *Still to do / next*, branch name, and the matching `docs/PATCH_NOTES.md` entry. This is the deeper record the repo points to.
   - **Overview** — when a tool goes live or a feature ships, update `Maths Tools — Overview` (tools index, being worked on now, added in the last month; drop anything older than a month into the Build Log).
   - **Features** — update the matching section of `Maths Tools — Features` when something teachers see changed.
   - **Representations** — dated design decisions about the pictures, with open questions.
   - Never edit a locked block (Harry unlocks); read a block's `version` first (`get_block`); keep blocks plain English, in bullets, with any table cell holding more than one item bulleted inside the cell (`• item<br>• item`).

**The tracking habit — how the three areas stay true.** Do these every session, not just at the end; a session that skips them leaves the next one guessing.

| When | Do |
|---|---|
| **Start** | Read the planner note **Maths Tools — Handoff** and add your branch's block. Read `docs/TASKS.md` and the playbook files for what you will touch, the newest 2–3 `docs/PATCH_NOTES.md` entries, and — if you will touch tools — that tool's card in the Project dashboard. Run `npm run facts` and check `git status`: a changed `toolFacts.json` means the code moved under the docs. |
| **As you change something** | One change, one home. A rule or API → `CLAUDE.md`. A decision about direction → the playbook file (its Decisions and rules, or Workflow). A small task → that tool's card in the Project dashboard; an across-the-board item → an Action on the playbook's card. A tool gained or lost a feature → run `npm run facts` and commit the JSON (the Project dashboard updates itself). Keep proposals separate from decisions. Put Further Maths ideas in `specs/ideas/`. Only add tasks Harry has requested or approved. |
| **End** | The three-step routine above (repo entry → project dashboard → planner Build Log and the pages you touched), then say in the final message what you updated in each, and what you chose not to. |

What belongs where, so nothing is typed twice:

| Event | Repo | Project dashboard | Planner notes |
|---|---|---|---|
| New or changed tool (options, levels, sub-tools, state) | `npm run facts` + commit; spec status; `docs/PATCH_NOTES.md` | Facts update by themselves; set its Review if it was reviewed | Build Log block; the Overview and Features if teachers see it |
| Something teachers see changed (not tied to one tool) | `docs/PATCH_NOTES.md` | — | Features section; Build Log |
| A decision or a design choice | The playbook file or `docs/TASKS.md` if it changes the plan | Open question on the tool, if it is about one tool | Build Log "What we decided and why"; Representations if it is about a picture |
| A tool goes live or not live | Registry (the code is the truth) + `npm run facts` | Plan status note | Overview (tools index) |
| A rule for building (convention, shared API) | `CLAUDE.md` | — | — |
| Depth bank, lesson or Teach deck added | `docs/PATCH_NOTES.md`, the Depth or Decks playbook | — | Characters if the cast changed |

**Where the working record lives (decided 2026-10-24).** What needs doing about a tool is kept **on its card in the Project dashboard** (fixes and progressions) and updated there as the work happens. The planner is brought up to date **at each session end**: the Build Log block says what changed and what was decided, and the Overview is kept current. There are no per-tool pages in the planner any more (retired 2026-10-28).

Rules for the habit:
1. **Never type what the code can count.** How many tools are live, which have Depth, which hide the answer step: read it from the Project dashboard's Features view / `toolFacts.json`, or write "as of <date>" beside it. Hand-typed counts rot first.
2. **If the sources disagree, the code is right, then the repo docs, then the notes.** Fix the wrong one in the same session; do not leave a note saying they differ.
3. **Link, don't restate.** A `docs/PATCH_NOTES.md` entry ends with a `Notes:` line naming its Build Log block; the Build Log block names the branch and the repo entry. Notes point to the Project dashboard for current facts.
4. **Planner mechanics.** Read a block's `version` first; one edit per block per `batch` call (versions do not advance inside a batch — a second edit to the same block fails the whole batch); locked blocks are left alone; say before deleting (deleted blocks sit in the trash for 30 days); keep language plain, in bullets, table cells holding several items bulleted inside the cell.
5. **A session is not done until** `npm run build` and `npm test` pass, the repo entry exists, the facts are regenerated, and the planner reflects what changed. If time runs out, write the missing steps into the Build Log block under "Still to do / next" rather than leaving them silent.
6. **Check before ending:** `npm run facts` leaves no diff; grep the docs for the old name of anything you renamed; open the Features view of the Project dashboard and confirm a tool you set to "live" really is.

**The kickoff recipe (used both at session end and on demand).** When the user asks for a
"kickoff for `<playbook>`" — e.g. when firing off several sessions in a sitting — build one from
that playbook's `docs/playbooks/<name>.md` file: a fenced code block (triple backtick, language `text`, so
the paste boundary is unmistakable) containing:

- a one-line **current-state** summary for the playbook;
- the **exact next task** — the specific option chosen from that playbook card’s *Actions*
  (ask which, if it's not obvious), sized as **one small chunk** that can merge on its own (see "Small chunks, merged early");
- the **minimal files to read** (and which large files *not* to re-read whole);
- the **verification bar** before pushing (`npm run build` clean, `npm test`, any eyeball check);
- the standard setup line (confirm baseline current, `npm install`).

**Never name a specific branch to check out.** Every kickoff starts from an up-to-date `main`
and works on the session's own fresh branch (the harness assigns it) — the prompt must not
name one, and a session must never check out or reuse an old feature branch. Do **not** use
the old `>>>` … `<<<` delimiters — they render as nested blockquotes and break the boundary.

---

**Say who did the work.** Every `docs/PATCH_NOTES.md` entry carries an `Agent: Codex` or `Agent: Claude Code` line (before its `Notes:` line). Every planner Build Log block carries the matching tag, `agent:codex` or `agent:claude-code`, begins with the same `Agent:` line and ends its title with "(Codex)" or "(Claude Code)", so the log can be filtered by agent (`query_blocks` with that tag). Tag the agent that did the work, not the one writing it up: if one agent writes the record for the other, say so in the block's first line ("written by Claude Code on Codex's behalf"). If a session is shared, tag both.

If a step cannot be done (no network to the Project dashboard, the planner tool is unavailable), write it under *Still to do / next* in your patch-notes entry so the next session picks it up. Never leave it silent, and never state in a final message that something was updated when it was not.

## The project dashboard

In Developing tools mode, open the live plan with Ctrl+I or Alt+P, with the floating button on a phone, or with a `?plan` link on any address (keep `/?plan` on a phone's home screen). No burger menu lists it (the landing menu has only Admin log in and log out). Nothing floats on the page on a laptop; a phone has a small draggable button (logged in only) and the dashboard opens there as a pop-up. On laptop-sized screens, drag the divider to resize the dock or use the expand button for full screen. Full screen is the dashboard's layout: a left menu (Site, Playbooks, Tasks, Features, Decks), the list in the middle and the open card beside it; the Features matrix and Decks overview are full screen only, and the panel keeps your list and open card when it changes shape. Tool pages open their plan card. Home and hubs open the Site tree. Use Tasks for the shared checklist, Playbooks for how we handle each chunk of the site and Features for the tracker and guides. Use the arrow to expand an item or its title to open the card. The tree starts from the tool registry. Use Edit to change an item's details and Location and links in the card menu to change its parent or dependencies. Pin is in the card menu; a pinned card or task shows under Now on the Site and Playbooks views. A card has two lists, **Fixes** (something wrong here) and **Progressions** (something to build or improve here); a task with no list is a progression. A sub-tool card is the lowest level: it has the two lists and no sub-tree. In a sub-tool the panel opens that sub-tool's card. Review requests no longer exist.

Use one action per task. Keep overviews to three short bullets at most. In Developments, record what changed and what comes next in plain language.

When starting project work, read the shared plan as well as the handoff. After changing the work, update the affected item and tick off completed tasks. Keep technical history in the patch notes and Build Log.

Agents use `GET /api/project-plan` and `POST /api/project-plan` with the `x-admin-key` header set to `DEVELOPING_TOOLS_API_KEY`. Read the plan, preserve all unrelated entries and stable IDs, and send the amended JSON with the revision you read. The response carries the new revision. On HTTP 409, read again and apply your specific edit to the latest plan. The record format and validation are in `api/_projectPlan.ts`. On the first run the browser adds the tool catalogue and starter branches when it writes the plan. Wait for that first save before editing existing catalogue items through the API.

Set a fresh server-only `DEVELOPING_TOOLS_PASSWORD` in Vercel. The site’s Developing tools prompt sets an HTTP-only session cookie for the plan and decks on that site. Set one server-only `DEVELOPING_TOOLS_API_KEY` for Codex and Claude to access the plan and decks. Keep it separate from the browser password. The existing private Blob store keeps the plan.

## What replaced the Tools dashboard

The Tools dashboard (`/admin`) was retired on 2026-12-04; `/admin` now opens the Project dashboard. Its jobs moved:

- **The tools matrix, Features and the guides:** the **Features** view of the full-screen Project dashboard. The tool facts it shows are read from the code and never edited by hand.
- **The decks overview:** the **Decks** view of the full-screen Project dashboard (`src/admin/DecksSection.tsx`).
- **Playbooks and tasks:** the **Playbooks** and **Tasks** views. Playbooks read `docs/playbooks/*.md`; Tasks lists every task on every card, with filters for fixes, progressions and "waiting on Harry".
- **Per-tool Review status and notes:** deleted, with the notes service. What needs doing about a tool is a fix or a progression on its card in the Project dashboard.

Facts and docs still come from the scripts, so **edit the docs, then run `npm run facts`**; never edit the generated JSON:

0. **Kinds — what counts as a tool.** Every registry entry gets a `kind` (`kindOf` in `scripts/toolFacts.mjs`: rules by id/category, plus `KIND_OVERRIDES`): `tool` (teaching tools — ToolShell/Decision/CS), `sandbox`, `game`, `generator` (PDF generators), `workshop` (internal). A new entry that isn't a teaching tool needs a rule or override.
1. **Facts read from the code:** `scripts/toolFacts.mjs` reads `src/registry.ts` and each tool file and writes `src/generated/toolFacts.json` (availability, shell, sub-tool count, Depth, lessons, Teach, developing picture, calibration, Smart Progressor, scaffold, smoke tests, spec, pictures used). It runs before every build; after adding or changing a tool or the registry run `npm run facts` and commit the JSON (a test fails if stale).
2. **Docs read by the plan:** `scripts/adminDocs.mjs` turns `docs/TASKS.md`, `docs/playbooks/`, `docs/FEATURES.md` and `docs/HOW_A_TOOL_IS_BUILT.md` into `src/generated/adminDocs.json` (run by `npm run facts` and before every build; a test fails if stale).

---

## Hand-off between agents

The live hand-off is the planner's **Maths Tools — Handoff** note (in-flight work); the permanent one is below. Each patch-notes entry names the **branch**, the **files and areas touched**, and anything **deliberately not done**. The next agent starts by reading the top few entries and `git log origin/main` to see what changed under it. If the code, the repo docs and the notes disagree, the code is right, then the repo docs, then the notes; fix the wrong one in the same session.
