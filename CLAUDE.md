# Maths Tools — Claude Code Instructions

Knowledge Base work: the records are in `specs/knowledge/reruns/<code>/`. For Decision Maths topics and any new knowledge base work, read [the handover](specs/knowledge/decision/HANDOVER.md), then [the runbook](specs/knowledge/decision/RUNBOOK.md), before planning. **A-level (7357) textbook work:** [its runbook](specs/knowledge/aqa-7357/RUNBOOK.md) first; follow it in full.

**Auditing a tool, or checking one before it is published:** read [the auditing playbook](docs/playbooks/auditing.md) first. While iterating, run only the tests for what changed; the whole suite runs when Harry asks to merge.

## What this file is

CLAUDE.md is read automatically by Claude Code at the start of every session. It holds the rules and a short **Rules checklist**, and it points to the reference files in `docs/reference/` that document every interface, type, export and convention in full, so no shared source files need to be read before starting work. **It is deliberately kept small** (a test caps its size): long reference goes in `docs/reference/`, not here. **The session workflow (start and end of a session, the record, kickoffs) is in `AGENTS.md`: read it at the start and end of every session.**

---

## Documentation map — which doc, and when
For Further Maths, update the [Project dashboard records](specs/README.md#tracking-further-maths-in-project-plan) for the layer worked on. Reading ticks cannot sign off evidence. Follow the [four layers](specs/README.md). Keep evidence in specs/knowledge, optional implications in specs/ideas and project decisions in their design briefs. Extraction and its review cover Layers 1–2 only.

The repo's knowledge is split across a small set of docs, each with one job. Read
this table first; it tells you where to look and where to write.

| Doc | Job | Read it when… |
|---|---|---|
| **`CLAUDE.md`** (this file) | The rules — conventions, the Rules checklist, the workflow, how to build a tool; and the index to the reference files. | Always (auto-loaded). The default answer to "how do I…". |
| **`AGENTS.md`** | The workflow, for Claude Code and Codex alike: setup and checks, branches and merge order, the Handoff note, the end-of-session record (repo, project dashboard, planner) and kickoffs. Read automatically by Codex. | **At the start and end of every session.** |
| **`docs/END_OF_SESSION.md`** | The short checklist for finishing a session: checks, repo record, plan, final message, what has been missed before. | **At the end of every session.** |
| **`README.md`** | Human-facing project overview, tech stack, local setup. | First orientation; onboarding a person. |
| **`docs/TASKS.md`** · **`docs/playbooks/`** | The plan. Tasks: small to-dos specific to one tool or sub-tool (checks, consistency fixes, one-off jobs), which now live on their tool's card in the Project dashboard; `docs/TASKS.md` keeps only the recurring jobs and a short done log. Playbooks: how we handle each essential chunk of the site, one file each (intention, decisions and rules, workflow, references, For agents. Treat history/ as superseded context; a playbook's own to-do list is its **Actions**, on its one card in the Project dashboard; shown in the Project dashboard). **Never add a task, a playbook or a routine on your own: only when Harry asks, or after you suggest it in chat and he approves.** | **Start of a session** (what is open / what is being built). Update the task or playbook you moved at the end. The shape of a playbook file is in `docs/playbooks/README.md`. |
| **`docs/BACKBENCH.md`** | Paused work lifted out of the plan until readdressed. | Only when someone decides to pick paused work back up. |
| **`docs/reference/*.md`** (see the index below) | The shared-library reference that used to live in this file: the `ToolShellProps` interface, question and working-step types, `TOOL_CONFIG` and Question Options, representations and diagram printing, Depth / lessons, ink / printables / Decision shell. | Before changing or building anything it covers: **read the one file the index below points to.** Its never/always rules are all in the Rules checklist below. |
| **Project dashboard** (full screen, Developing-tools mode) | The friendly overview of every tool (live / not live, what it has, pictures used), the decks, the playbooks and tasks, and each card's Fixes and Progressions. It replaced the Tools dashboard (`/admin`, retired 2026-12-04). **Read and written by both Harry and Claude.** | Overseeing the project; at the end of a session, tick the to-dos you finished and add what you found (see `AGENTS.md`). |
| **`docs/FEATURES.md`** | Plain-language name and purpose of every feature (Whiteboard, Worked Example, Depth, instant reformat, the information (i), Smart Progressor…). Shown in the Project dashboard (Features). | Describing a feature to a person, or adding one: **add or update its entry in the same session you build it**, then run `npm run facts`. |
| **`docs/HOW_A_TOOL_IS_BUILT.md`** | Plain-language overview of how the repo builds a tool: what is in a tool file, what each surrounding file is for and what to be aware of. Also shown in the Project dashboard (Features → Build guide). | Orienting a person (or a fresh session) to the build; keep it true when a shared file is added or its rules change. |
| **`docs/PATCH_NOTES.md`** (generated from `docs/patch-notes/`) · `docs/history/` | What each session shipped, newest first, split Maths / CS. The current file holds only the last few days; `docs/history/` holds older months. The fuller per-session record is the planner Build Log. | Seeing what was actually done — read only the top few entries. **Add a session file in `docs/patch-notes/` at the end of a session.** |
| **`docs/architecture/CS_SHELL_PLAN.md`** | The `CSShell` architecture and its extraction stages. | Building or extending a CS tool. |
| **`docs/architecture/DECISION_SHELL_PLAN.md`** | The `DecisionShell` architecture — network-native question generators (MST/TSP/CPA) on a shared representation library. | Building or extending a Decision Maths tool. |
| **`docs/GLOSSARY.md`** | Canonical name for every element (tool, grain, technique, skill, QO…). | Naming or discussing anything — use these words. |
| **`docs/design/TEXTBOOK_LESSON_DECKS.md`** · **`specs/decks/textbookLesson.ts`** | The standing way to build a lesson deck from textbook screenshots: the shared kit, the PowerPoint look, one slide per part, diagram questions as two slides, the steps to publish. | Harry sends textbook pages or screenshots for a lesson: **read it first**, then copy `specs/decks/trig-modelling-1.build.ts`. |
| **`docs/design/DECK_BUILD_CHECKLIST.md`** | What has gone wrong building decks, and the guard (automatic or by hand) for each; the standard layouts (book work 3 × 4, worksheets A4). | Specific deck checks and release rules. |
| **`docs/design/TECHNIQUES_GUIDE.md`** | The one way each move (factorising, the quadratic formula, solving, simplifying…) is explained: step labels and order. | Writing or changing any working steps — follow it so a move reads the same everywhere. |
| **`docs/design/LESSONS.md`** | How a lesson is structured (teach → practise → set → extend), how decks sit inside it, QO rules that serve it, and what the Indices pilot taught us. | Authoring a lesson or lesson steps. |
| **`docs/design/CAST.md`** | The Depth cast (eight named characters + Feathers the owl): names, rules, how to add a member. | Writing Depth speakers or touching `DepthArt.tsx`. |
| **`docs/design/LESSON_STYLE.md`** · **`docs/design/SLIDE_FEATURES.md`** · **`docs/design/templates/LESSON_PLAN_TEMPLATE.md`** | How Harry's whole-lesson decks are shaped, what can go on a slide, and the short plan he can send. | When the short routine needs more detail. |
| **`docs/design/DESIGN_STUDIO.md`** | The one entry point for designing a new build *with Claude in chat* (repo linked): routes to the right template for a maths tool / CS tool / technique / Depth bank. | Understanding where a brief in `specs/` came from, or how new ones are produced. |
| **`docs/design/templates/TOOL_SPEC_TEMPLATE.md`** · **`docs/design/templates/CS_TOPIC_SPEC_TEMPLATE.md`** · **`docs/design/templates/DEPTH_SPEC_TEMPLATE.md`** · **`docs/design/TOOL_DESIGNER_PROMPT.md`** · **`specs/`** | The spec pipeline — one fill-in template per build type, the deep maths-tool designer prompt, and the completed briefs. | Designing or implementing any build from a brief. |

## Visual direction — clean, subtle, modern

New and touched UI follows one quiet style (landing page, ToolShell and DecisionShell chrome already do): page background `PAGE_BG` (`#f8f9fb`, `src/shared/colors.ts` — only a touch darker than the cards; cards are defined by border + shadow, not a dark backdrop); cards `rounded-2xl border border-slate-300 shadow-card` (`shadow-card` / `shadow-lift` are the Tailwind tokens in `tailwind.config.js`; never `shadow-xl/2xl`; containers need that soft lift); 1px `slate-300` card borders (`slate-200` for hairlines inside a card), not `border-2`; `font-semibold` rather than `font-bold` for controls; titles `text-3xl font-semibold` with no divider rules; tool tabs as small pills, mode tabs as underline tabs; strand colour only as a small dot; descriptions behind an (i) rather than in boxes; phone: fixed bottom action bar and full-screen option sheets; pictures and questions are sized for the phone (capped height box, shrink-to-fit, `text-xl` question) rather than inheriting desktop size controls. Don't restyle a tool's pictures or content for this — chrome only. Leave other tools alone until they are touched.

---

## What this project is

A React/TypeScript/Vite app of interactive maths tools for teachers. Each tool has three modes — Whiteboard, Worked Example, Worksheet — with Levels 1–3, differentiated worksheets, and PDF export. Deployed to Vercel. CI runs on every push via `.github/workflows/ci.yml`.

**Purpose:** build complete new tools end-to-end from a spec — writing all the code, registering the route, and pushing. The spec supplies the maths content.

**Always consider two screen designs — phone and laptop; a tablet is one of them, scaled.** This is a standing rule, not a playbook. Check by hand (headless Chromium is fine) at one representative size each, plus the in-betweens when something is fiddly:

| Size | Viewports to check | What it means |
|---|---|---|
| **Phone** | 390×800 (up to 640 wide) | ToolShell's ≤640px layout is automatic; DecisionShell uses the click-through start screens and a fixed bottom bar. Bespoke renderers and standalone sandboxes must be checked by hand. |
| **Tablet** | 820×1180 and 768×1024 (upright), 1180×820 and 1024×768 (sideways) | **No design of its own.** Held upright it is the phone's design scaled up; held sideways it is the laptop's design shrunk. On a touch tablet `useTabletViewport()` (`src/shared/layoutMode.ts`) sets the page's layout width (480 upright, 1366 sideways) and the browser scales it, so every media query and `useLayoutMode()` see the phone or the laptop. The Whiteboard is there sideways, not upright. |
| **Laptop** | 1366×768 (and 1920×1080) | The working area is about one screen tall (`STAGE_H` for Decision tools). Short screens (≤820px high) get tighter spacing. |

Spacing and sizes are chosen for these two designs; do not add a third special case without a reason. The decisions and the checking routine are in `docs/playbooks/viewports.md`.

**Landing page menu.** The burger menu at the top right of the landing page holds the **Design** switch (New | Classic, `src/shared/designMode.ts`; Developing-tools mode only; everyone else gets Classic, except audited tools listed in `src/shared/studioLive.ts`, which are Studio for everyone), **Two-sided layouts**, and the password-protected **Admin log in**. There is no "View as": layout always follows the screen (`useLayoutMode()`); check the other size with a real viewport. CSS keyed to the real window width (Tailwind `lg:` etc.) follows the actual window. New device-wide settings go in this menu. Never read `window.matchMedia("(max-width: 640px)")` directly in a tool or shell: use `useLayoutMode()`.

**In-development work** — what's unfinished, whether behind Developing-tools mode (`enabled: false` tools, lessons, Grapher Lab) — is tracked on a card in the Project dashboard (a fix or a progression), in a playbook in `docs/playbooks/` (decisions, rules and routines for a chunk of the site) or as a task in `docs/TASKS.md` (smaller jobs). Read the relevant one when picking up feature work; keep its status and progress current as work lands.

**Terminology** — the canonical name for every element (tool, sub-tool, strand, grain, technique, step, skill, deck, QO, …) is in `docs/GLOSSARY.md`. Use those names when discussing or documenting changes.

**Session history** — what each session shipped is in `docs/PATCH_NOTES.md` (Maths and Computer Science strands, newest first); `AGENTS.md` says how to add an entry. `docs/TASKS.md` and `docs/playbooks/` are the plan.

---

## Two subjects — repository map

> **Computer Science is archived (2026-12-13):** its strand is in `src/archive/computerScience.ts`, not in `CATEGORIES`, so it has no tab, route or Developing-tools listing. The code stays; do not build CS tools or touch it unless Harry asks to un-bench it (`docs/BACKBENCH.md`).

This is one website that hosted **two subjects**. The landing page groups tools into
subject bands (a category's subject comes from its `subject` field in `src/registry.ts`,
default `"GCSE Maths"`; A-Level strands — Pure, Decision — set `subject: 'A-Level'`). Keep the division clear across all three axes:

| Axis | Mathematics | Computer Science |
|---|---|---|
| **Tools** | `src/tools/{Generators,Number,Algebra,Proportion,Geometry,TeacherTools,Interactive}` + root | `src/tools/ComputerScience/` |
| **Shell / how to build** | `ToolShell` (`src/shared/`) — see `docs/reference/toolshell.md` | `CSShell` (`src/shared/cs/`) — a *separate* revision-tool shell; see `docs/architecture/CS_SHELL_PLAN.md` |
| **Further developments** | `docs/playbooks/` and `docs/TASKS.md` | `docs/architecture/CS_SHELL_PLAN.md` (the shell architecture) |

The two shells are deliberately separate: `ToolShell` is for **question generators**
(Whiteboard / Worked Example / Worksheet); `CSShell` is for **knowledge/revision tools**
(Learn / Study / Cards / Quiz / Fill / Exam). CS *revision* tools are standalone by design and never
migrate to `ToolShell`. **The exception is procedural CS skills** — binary addition/shifts and
number-base conversions (`src/tools/Binary/`) are genuine question generators, so they are built on
`ToolShell` like a maths tool (usually with fewer levels — see `ToolEntry.levels`). When adding a CS category to the registry, set
`subject: 'Computer Science'` so the landing page bands it correctly.

---

## Knowledge Base audits and extractions are exempt from usage limits

The Knowledge Base feeds every tool, topic and revision card, so an error here is repeated everywhere. **Thoroughness outranks token and usage savings for every Knowledge Base extraction (Layer 1a), audit (1b, Layer 2) and recheck: the "Working efficiently" advice below does not apply to them.** Do not sample, skip a source type, or stop to ask permission for a check the brief already requires. Cover everything: every page of every paper, mark scheme and report; every textbook exercise question against the draft's exercise tables and K-step claims; every figure, graph and diagram viewed and its maths recomputed; every mark-scheme value checked. Viewing screenshots is expected here. If usage will run out, finish the current unit, log exactly what is unread in review.md, and stop at that boundary; never shorten the check or report a verdict wider than the coverage. Detail: `specs/knowledge/audit-depth.md`.

---

## Working efficiently — token & session awareness

Prioritise real development, but be deliberate about token use. Two things dominate cost:

- **Verifying with generated screenshots.** Rendering the app and reading the PNG back as an
  image is the most expensive kind of tool result, and it lingers in context (reprocessed every
  later turn). Default to cheap checks — `tsc`, `npm run build`, `npm test`, and headless
  assertions (console-error count, a DOM text/element check). Generate-and-read a screenshot only
  for genuine visual/layout judgement, at modest resolution and sparingly; otherwise let the user
  eyeball the live preview themselves.
- **Long single sessions.** The whole conversation is reprocessed each turn, so cost climbs the
  longer a session runs. Commit and push at clean boundaries. When a logical unit is finished and
  the context has grown large, say so and suggest continuing in a **fresh conversation** — a new
  session resumes a pushed branch cheaply (it needs the relevant docs + files, not the old
  history; an unmerged branch is fine to continue). Read targeted slices of large files rather
  than re-reading them whole.

## Branch convention

Each Claude Code session works on its own freshly created branch (e.g. `claude/<session-name>`), branched from an up-to-date `main`. Never push directly to `main`.

**Requirement: when a push or deck update changes what can be seen on the site, end the reply with the right link for Harry.** Code changed: the branch Vercel preview (and the direct page link). Only a deck changed: its deck link on the published site (say working or published copy), no preview. Docs, rules, skills and tests need no link. Details are in `AGENTS.md` ("Which link to send"). If a preview is still building, say so.

### The cycle for each session

1. **Run `npm install` first.** The container clones the repo fresh — `node_modules/` does not exist until you install. Without it, `tsc` resolves to the system-global TypeScript and reports thousands of false errors. With it, the build is completely clean.
2. **Start from a fresh, up-to-date `main`.** Pull before branching.
3. **Do all the session's work on that one branch.** One branch per logical unit of work.
4. **Open a PR and merge it into `main`** when work is complete and build is clean.
5. **Delete the branch once merged.**
6. **Repeat for the next session on a brand new branch off the latest `main`.**

### Conflict-resolution discipline

- Resolve conflicts by hand — never with a broad regex-based script.
- After resolving, run `npm install && npm run build` and confirm zero errors — not just a grep for a hand-picked subset of codes.
- Prefer a regular merge over a squash merge for branches that contain merge commits.

### Concurrent sessions

Claude Code and Codex may both work anywhere, but never in the same area at once: coordinate through the planner note **Maths Tools — Handoff** (`AGENTS.md` has the detail).

---

## Building a tool

New tool, spec, scaffold, registry entry, the minimal shared import set, categories and file locations, reference implementations, and what to ask for when there is no spec: **read [`docs/reference/building-a-tool.md`](docs/reference/building-a-tool.md)**. In short: only implement a brief marked `Status: ready` (the brief's acceptance reference defines correctness; mark it `implemented` in the same commit); scaffold with `npm run new-tool -- --name "Display Name" --category <Folder> --path /url-path --description "One sentence."`; tools import the core API from `"../../shared"` (never read the shared source files to discover it); `src/registry.ts` is the single registration point (never edit `App.tsx` or `LandingPage.tsx` to add a tool); keep `export const __test = { TOOL_CONFIG, generateQuestion }`; then `npm install && npm run build && npm test`.

---

---

## Reference files — read the one you need

The API reference and long how-to sections live in `docs/reference/`, so every session does not load them. **Before you change or build something in this list, read its file** (it is the authoritative reference; never read the shared source files to discover an API). Each file opens with a "Read when" line.

| Read | When you are… |
|---|---|
| [`docs/reference/knowledge-reader.md`](docs/reference/knowledge-reader.md) | maintaining the private Knowledge Base reader or its API |
| [`docs/reference/layouts.md`](docs/reference/layouts.md) | asked what layout options exist, or for a layout by name: list them from here |
| [`docs/reference/toolshell.md`](docs/reference/toolshell.md) | writing or changing a ToolShell tool: `ToolShellProps`, `defaults`, what the shell provides (About panel, share links, step reveal…), worksheet and fullscreen behaviour, QO-driven behaviour and `reformatQuestion` |
| [`docs/reference/options-and-calibration.md`](docs/reference/options-and-calibration.md) | writing `TOOL_CONFIG`: option types and pools, `difficultySettings`, calibrating a tool, balanced pools |
| [`docs/reference/questions-and-working.md`](docs/reference/questions-and-working.md) | writing a generator: question types and fields, helpers, working steps and fragments, KaTeX rules |
| [`docs/reference/pictures.md`](docs/reference/pictures.md) | building a picture: the eight core representations (bar model, place value table, ratio table, counters…), the shape model, the split worked example, SVG diagram tools and their print |
| [`docs/reference/depth-teach-lessons.md`](docs/reference/depth-teach-lessons.md) | authoring a Depth bank, a teaching slide or a lesson |
| [`docs/reference/decks.md`](docs/reference/decks.md) | the deck pages, the model (slides and elements), published decks, worksheets pinned to a lesson, layouts, storage and the player; it also lists the three topic files below |
| [`docs/reference/decks-building.md`](docs/reference/decks-building.md) | building or checking a deck (`npm run deck`), categories, the build rules, sharing one deck between Harry and Claude, the timer and zoom |
| [`docs/reference/decks-editor.md`](docs/reference/decks-editor.md) | the slide editor, generator configuration, shared question layouts, the slide-owned question editor, Depth characters, the deck tests |
| [`docs/reference/decks-text-and-print.md`](docs/reference/decks-text-and-print.md) | the lesson thread, automatic text sizing, rebuilding without losing edits, printing slides |
| [`docs/reference/building-a-tool.md`](docs/reference/building-a-tool.md) | building a new tool: the spec flow, scaffold, registry entry, shared imports, categories, reference implementations |
| [`docs/reference/shell-extras.md`](docs/reference/shell-extras.md) | touching ink, printables, recent / pinned questions, a Decision tool, or a hand-written print handler |
| [`docs/reference/decision-options-audit.md`](docs/reference/decision-options-audit.md) | auditing or extending independent Question Options for Decision sub-tools and levels |

## Rules checklist — the never / always rules of the reference files

One line per rule, grouped by file. **These apply even if you have not opened the file.** Each rule's id is also written in the reference file beside the sentence it summarises, and `src/tests/claudeDocs.test.ts` fails if a never / always / must sentence there has no id here (or an id is missing from this list). The rules that stay in this file (branch cycle, build and TypeScript rules) are not repeated.

**Questions and working** (`questions-and-working.md`)
- **R1** Create `WorkingStep` objects only with `step` / `mStep` / `tStep`; never build raw objects.
- **R2** A question `key` names its worksheet cell and describes the question (every parameter that varies it); never append a random id to it. Whether two questions are "the same" is decided by their content fingerprints (`src/shared/recentQuestions.ts`), never by the key, so a coarse key cannot refuse a different question and `makeUniqueQ` renames a key that collides.
- **R3** Tool-specific data goes in underscore fields declared in `QuestionExtras` first; read with `extras(q)`, write with `withExtras` or a cast; never `as any`.
- **R4** `answerSuffix` is plain text: never put units inside KaTeX.
- **R5** Never store the same fact twice: derive every representation of an answer (surd, decimal, graph…) from one computation.
- **R6** Never call `sortByDifficulty` or `buildQuotaOverrides` in a tool file; the shell does.
- **R7** Never use `\text{}` in `step()` / `mStep()` and never put prose words inside `$…$`; use `tStep()` for prose.
- **R8** Working-step fragments: each is the next whole mark a teacher would write (never a lone token) and is valid KaTeX on its own.
- **R9** KaTeX: `verticalAlign` is `"baseline"`; `displayMode` is always `false`; never wrap plain-text answers in `katexSpan()` in print; thousands separators use `texNumber` / `{,}`.

**ToolShell** (`toolshell.md`)
- **R10** Never re-implement what the shell provides: the About panel, the modes, URL and share links, the step reveal.
- **R11** Option explainers (`<Tool>.about.ts`) say what a group is for, never a list of its choices; every option is explained; a switch's `info` is never shown beside the switch.
- **R12** Never swallow an error inside a tool's generator; let it throw so the shell can name it.
- **R13** A new effect, memo or callback lists everything it reads; a deliberate omission carries `// eslint-disable-line react-hooks/exhaustive-deps -- deliberate: <why>`.
- **R14** Changing a Question Option never throws the current question away; mark an option `displayOnly` only if it changes how the same question is shown, never if it changes the numbers, ranges or what is asked.
- **R15** Condensed wording is a worksheet display setting, never a Question Option.
- **R16** The fullscreen worksheet never re-fits when answers show, and every cell stays the same size.
- **R17** Learn the API from the reference files; do not read `ToolShell.tsx` or other shared source to discover it.
- **R18** Shared links: invalid or stale parameters fall back to defaults; an old link must never break.

**Options and calibration** (`options-and-calibration.md`)
- **R19** Pick the control by mutual exclusivity, not difficulty: a pool applies exactly one option per question; independent properties stay toggles or separate pools; never merge combinable properties into one pool; a per-question on/off becomes a 2-option pool.
- **R20** Group labels follow the one vocabulary (Title Case; plural for a pool you can tick several of; one spelling; "Method", "Working Shown", "Answer Format", "Ask for"); `levelLabels.test.ts` enforces it.
- **R21** Peer options are ordinary buttons; never offer a control with a single option.
- **R22** An `exclusive` pool has exactly one `defaultActive` option.
- **R23** For a `requires` option the generator must also ignore a blocked option (`maskUnmetOptions`) and keep a fallback.
- **R24** `workedExampleOnly` only when a dropdown changes nothing but the displayed working; never on one that changes numbers, structure or the answer.
- **R25** A calibration score comes from the question itself, never from the option that produced it; recalibrate after any generator change.
- **R26** Difficulty rungs are mutually exclusive ranges, and a "harder" property is guaranteed, not just more likely.

**Pictures** (`pictures.md`)
- **R27** Before authoring a new visual, pick one of the eight core representations; a new one needs a reason.
- **R28** Ratio table: never show a combined scale factor as one fraction or decimal multiply; author whole-number steps with `rStep`.
- **R29** Place value table: build columns with `pvColumnSet`, offer `PV_WORD_HEADERS_VAR`, use `PV_CELL_H` so it never resizes between states.
- **R30** Counters are labelled +1 / −1; colour is never the only cue.
- **R31** SVG diagram tools: never a fixed pixel height; the renderer must emit `<svg data-q-index={idx}>`; never hand-write a `customPrintHandler` grid, use `handleDiagramPrint`.

**Depth, Teach, lessons** (`depth-teach-lessons.md`)
- **R32** Slide scenes (TeachScene): the beat count is derived from the scene; reserve space for everything (opacity, not mounting); size for readability, never inflate to fill the card.
- **R33** Teaching slides are hand-authored, never generated; no emoji; the title is a short topic label.
- **R34** Depth items are fixed (never generated); the `title` must not give the answer away; every wrong option names its `misconception`; speakers come from the eight named cast; Feathers is a mascot only (no speech bubble, no teacher notes); the question zone never moves when the answer is revealed; `ifSecure` never goes down a level.
- **R35** Depth `needs`: write items so every Question Option has something to offer, and every named option must exist.
- **R36** Lessons are never on the landing page.

**Shell extras** (`shell-extras.md`)
- **R37** Never re-implement drawing or add per-tool ink wiring; add a route to `NO_INK` for any new sandbox.
- **R38** A new printable sheet is a function in `printables.ts`, never a print routine in a tool; offer one only where students fill in a blank (a test enforces it).
- **R39** Recent and pinned questions are wired once per shell; tools add nothing.
- **R40** Decision shell: every `ShellOption` carries an `info` sentence (never an (i) beside the option); add a part to the library and a recipe slot, never write a part inside a chain.
- **R41** Print scripts: `totalPages`, `printMode` and any `var` used inside a function declaration are declared in the script's outer scope; use distinct parameter names.

**Whole-lesson decks** (`decks.md`)

For decks and worksheets, follow `docs/LESSON.md`. Start from Harry’s teaching route. Read specialist references only as needed. For diagrams in tools, decks or worksheets, run `npm run -s lesson -- find "purpose"` first. Share the model and renderer, keep controls local, and test every supported surface. See `docs/representations.md` for extensions.

- **R42** Author at least five distinct, fixed questions per skill-practice slide, varying examples deliberately within its brief, with correct answers and working that matches the referenced generator’s method, labels, notation and reveal steps. Misconception notes are optional; if supplied, verify the wrong method gives a different result. Short diagnostics and exit tickets can stay short.
- **R43** A slide brief is optional: one or two sentences in `Slide.brief` saying what the slide’s questions test, or the key skill. When planning a lesson, write one for each question slide (not every slide) before authoring its questions; Harry’s own briefs and constraints take precedence. Save questions directly on the slide, with no shared-bank registration. Keep the brief in exported decks, off the classroom display. Choose the question presentation independently: Full-width, Workspace right or Workspace left; fixed sets and live generators share these layouts. Depth cards remain standalone full-slide question/answer faces, with no split stepper or workspace.
- **R44** Never put three Depth slides back to back in a deck (two at most); break a run with practice, a discussion or a book activity. The deck check reports it.

**Seeded replay** (`questions-and-working.md`)
- **R45** A generator draws everything through `Math.random` and keeps no state between calls (no module-level "last used" memory), so a seed rebuilds the same question; `seedReplay.test.ts` enforces it.

## TypeScript / build rules

- `generateQuestion` must be typed `(tool: string, ...)` — cast internally: `const t = tool as ToolType;`
- Never use `useNavigate` — use `window.location.href = "/"`
- Never import `react-router-dom` inside a tool file
- Never add `declare global` — use `const w = () => window as any` for untyped globals
- Unused shared helpers: suppress with `void (tStep as unknown)` etc. — only for helpers actually imported but unused
- `currentQuestion` initialised via `useState` initialiser, never `null`
- If a tool's questions never include `"frac"` kind, remove any `q.kind === "frac"` branches — they cause TS2367
- `ToolShellProps` renderer props use `JSX.Element | null` return types in their signatures — TypeScript accepts this fine once `@types/react` is installed via `npm install`

### Build correctness — zero errors expected

With `npm install` run, `npm run build` should produce **zero TypeScript errors**. Any error in the output is a real problem to fix.

If you see a flood of TS7026 / TS2307 / TS2503 / TS2875 errors, `node_modules/` is missing — run `npm install` first.

```bash
npm install && npm run build 2>&1 | grep "error TS"
# should return nothing
```

### Generator smoke tests — `npm test`

`src/tests/recentQuestions.test.ts` also fails if any tool level cannot fill a 30-question worksheet with different questions at default options: widen the pool, do not allow-list the level (a repeat is decided by content, rule R2).

CI runs these tests (Vitest, `src/tests/generators.test.ts`), choosing the areas a change touches (`AGENTS.md`, `scripts/testAreas.mjs`); a nightly run runs them all. The suite discovers every tool exporting `__test = { TOOL_CONFIG, generateQuestion }` and, for each sub-tool × level with default QO settings, generates 40 questions asserting: no throw, unique non-empty keys, and every KaTeX string (`displayLatex`, `answerLatex`, working-step latex, **each fragment individually**, `$...$` segments in worded lines) renders under `katex.renderToString` with `throwOnError`. It also asserts every `[[skill-id|term]]` marker resolves to a registered skill and that markers never leak into `plain`. This catches `£`/`<` in KaTeX, malformed latex, key collisions and dangling skill links at CI time. **Every new or migrated tool must keep its `__test` export.** Restrict levels with `levels: ["level1", "level2"]` when the tool offers fewer than three. It also fails any `step()` / `mStep()` whose KaTeX contains `\text{}` (two older tools are allow-listed in the test until their review).


`src/tests/organisation.test.ts` is the **drift-check**: it guards the shell-status bookkeeping (see "How to migrate an old tool") — every tool categorised, no migrated tool left in the backlog, every ToolShell tool covered by `__test`, every tool file registered. It reads tool source text, so it needs no per-tool wiring; it just fails when the docs' lists stop matching the code.

---
