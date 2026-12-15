# Glossary — shared vocabulary for Maths Tools

The canonical name for every element of the site, so we can be precise when
discussing changes. If a term here has a code name, that's the one to use.

> **Quick example of precise phrasing:**
> *"Change the **standard grain** of the **expand-brackets technique** so the
> **step title** reads … and the second **fragment** shows …"* —
> unambiguous, because *grain*, *technique*, *step title* and *fragment* each mean
> exactly one thing below.

---

## 1. Structure — how the site is organised

| Term | Means | In code |
|---|---|---|
| **Tool** | One interactive resource with its own page/route (e.g. *Completing the Square*). One entry in the registry. | `ToolMeta` in `src/registry.ts`; the tool file in `src/tools/…` |
| **Sub-tool** | A tab within a tool (e.g. *Linear*, *Factorising*, *Formula* in the sim-eq tool). Hidden automatically if a tool has only one. | keys of `TOOL_CONFIG.tools` |
| **Strand** | A landing-page **category** grouping (Number, Algebra, Ratio & Proportion, Geometry, …). *Not* a detail level. | `CATEGORIES[].name`; `category` on skills |
| **Registry** | The single source of truth listing every tool. | `src/registry.ts` |
| **Kind** | What a registry entry is, so a technique preview never counts as a whole tool: **tool**, **sandbox**, **game**, **generator** or **workshop** (internal). | `kind` in `src/generated/toolFacts.json`; `kindOf` in `scripts/toolFacts.mjs` |
| **Shell** | The shared frame a family of tools runs in: **ToolShell** (maths question generators: modes, options, print…), **DecisionShell** (network-native tools) or **CSShell** (revision tools). Tools render `<ToolShell …/>` etc. | `src/shared/ToolShell.tsx`, `src/shared/decision/`, `src/shared/cs/` |
| **Task** | A small to-do specific to one tool or sub-tool, kept on that tool's card in the Project plan. Either a **fix** (something wrong) or a **progression** (something to add). | `PlanNode` kind `task` on a tool card; `list` |
| **Playbook** | How we handle one essential chunk of the site (the file in `docs/playbooks/`), with one card in the Project plan. | `docs/playbooks/`; `playbook:<id>` |
| **Action** | An item on a playbook's own to-do list (across the whole chunk, not one tool), split into fixes and progressions. A task that is about one tool is a task, never an action. | a task node whose parent is a `playbook:` card |

> ⚠️ **Strand vs Grain.** "Strand" is a topic category. The detail level of working
> is **grain** (§4). Don't say "strand" for detail level.

---

## 2. Modes — the tabs across the top of a tool

| Term | Means |
|---|---|
| **Mode** | Which view of a tool is showing: Whiteboard, Worked Example, Worksheet, Depth, or Teach. |
| **Whiteboard** | Single question on screen with a working/visualiser panel. The main teaching surface. |
| **Worked Example** | The full step-by-step solution to one question. |
| **Worksheet** | A printable grid of questions with PDF export. |
| **Printable** | A ready-made A4 sheet with no generated questions (blank number lines, place value tables, ratio tables, coordinate grids) listed under "Printables" in the burger menu. |
| **Depth** | The mode of curated, fixed questions to diagnose, explain and extend (live; shown only when a tool supplies a bank). Successor to dedicated model decks. |
| **Teach** | The slide-deck teaching mode (Developing-tools only; a tab when a tool supplies slides, otherwise reached through a lesson step). |
| **Working / visualiser panel** | The collapsible right-hand panel on the Whiteboard. |

---

## 3. A question and its options

| Term | Means | In code |
|---|---|---|
| **Question** | One generated item. Two kinds: a **simple question** (one expression) or a **worded question** (lines of text with maths). | `AnyQuestion` = `SimpleQuestion \| WordedQuestion` |
| **Instruction** | The prompt above a question ("Solve simultaneously:", "Find:"). | `instruction` on a sub-tool |
| **Level** (a.k.a. **difficulty**) | Level 1 (green), Level 2 (yellow), Level 3 (red). | `DifficultyLevel` = `level1\|level2\|level3` |
| **Question Options (QO)** | The whole set of per-question controls in the "Question Options" popover. | — |
| **Dropdown** | A single-choice QO control (segmented buttons). | `ToolDropdown` |
| **Multi-select** | A pool of question-type options, several active at once. **The default QO control.** | `ToolMultiSelect` |
| **Variable** | An independent on/off toggle QO control. Use sparingly. | `ToolVariable` |
| **Per-level QO** | QO controls that differ by level. | `difficultySettings` |
| **Differentiated worksheet** | A worksheet with a column per level. | the "Differentiated" button |

When naming a specific control, say e.g. *"the `coeffs` multi-select"* or *"the
`negEq1` variable"* (use the control's `key`).

---

## 4. Working, steps and the techniques engine

| Term | Means | In code |
|---|---|---|
| **Working** | The ordered list of steps that solves a question. | `question.working: WorkingStep[]` |
| **Step** | One row of the working. Three kinds below. | `WorkingStep` |
| **Titled step** | A step with a prose **step title** + maths. The normal step. | `mStep(title, latex)` |
| **Plain step** | A maths line with no title (a continuation row). | `step(latex)` |
| **Note step** | A prose-only step (no maths). | `tStep(text)` |
| **Step title** | The prose label on a titled step ("Substitute into the quadratic formula"). | the `label` of an `mStep` |
| **Fragment** | A piece of a **single** step's line that reveals one at a time (live modelling). Fragments join into one line everywhere except stepped mode. | `string[]` passed to `step`/`mStep` |
| **Live modelling** | Revealing fragments one press at a time, as a teacher writes on a board. | the stepped Worked Example |
| **Technique** | A reusable block that emits titled + fragmented steps for **one recurring move** (e.g. the quadratic formula). Authored once, reused across tools. | `src/shared/techniques/` |
| **Grain** | A technique's level of detail: **brief** (assume the move, one line) · **standard** (default worked-example grain) · **full** (every micro-step — the fundamental teaching pattern). | `Grain` = `brief\|standard\|full` |
| **Workings builder** | The fluent authoring helper a tool uses to assemble its working from bespoke steps + technique blocks. | `workings()` |

> To name a technique's output precisely: *"the **full grain** of `quadraticFormulaSteps`"*
> or *"the **standard grain** of the expand-brackets technique."*

Browse them all at **`/techniques`** (dev mode).

---

## 5. Skills — the drill-down teaching

| Term | Means | In code |
|---|---|---|
| **Skill** | A short, self-contained **slide sequence** teaching one prerequisite (e.g. *Lowest Common Multiple*), with visuals. | `SkillDef` in `src/shared/skills/` |
| **Skill link** | A `[[skill-id\|term]]` marker in a step title that drills down into a skill. | `SKILL_MARKER_RE` |
| **Skill variant / method** | Two ways to teach the same skill (LCM *from times tables* vs *from prime factors*) — separate skills, shared title, a `method` label. | `method` on `SkillDef` |

**Skill vs Technique:** a *skill* teaches with **slides + visuals** (the drill-down); a
*technique* narrates with **working steps**. A technique's **full grain** is the text
spine of the matching skill. Browse skills at **`/skills`** (Developing-tools mode).

---

## 5b. Depth — curated questions

| Term | Means |
|---|---|
| **Depth bank** | A tool's fixed set of curated questions (`depthItems`), shown in Depth mode. |
| **Depth item** | One question: a question beat, then an answer + reasoning beat. |
| **Purpose** | What an item is for: **Diagnose** (surface a misconception), **Explain** (unpick reasoning), **Extend** (go deeper). |
| **Start here** | The quick check: one diagnose item per level, in order, to show where the class is. |
| **Misconception (option)** | The named wrong idea a wrong choice reveals, shown on the answer beat. |
| **Class secure / not secure** | The two follow-up links on an answer: an extension, or an easier/related item. |
| **The cast** | The eight characters who speak in Depth items: **Ruby, Kofi, Mei, Ben, Amara, Leo, Priya, Jamal** (`CAST` / `CAST_NAMES` in `DepthArt.tsx`). Items name their speakers from this list; a name always draws the same face. |
| **Feathers** | The owl mascot (`Mascot`): thinking on the question slide, ticking on the answer slide. A mascot only: he does not speak (since 2026-11-01). |
| **Edit card** | Opens a Depth card from a deck (or **Edit in a deck** from a tool's Depth section) as the deck's own editable copy, marked `source.edited`; the bank is never changed. |

---

## 5c. Lessons — ordered steps inside a tool

| Term | Means |
|---|---|
| **Lesson** | An ordered run of steps (teach → practise → set → extend) listed in a tool's burger menu. Steps may name another sub-tool tab, so a lesson can cross tabs. See `docs/design/LESSONS.md`. |
| **Lesson step** | One stop in a lesson: a Teach deck (`teach`), a Depth item, or a Whiteboard / Worked Example / Worksheet setup. |
| **Hand-off** | A button on a deck's last slide that opens a pre-set Whiteboard / Worksheet / Depth and moves the lesson to its matching step. |
| **Depth slide** | The one design for a Depth item (`DepthSlide`): question beat, then answer beat. A deck holds it as a `kind: "depth"` reference, and the tool's Depth section draws the same slide. |
| **Lesson bar** | The strip under the tool header that shows the lesson, the step, and Back / Next / Finish. |

## 6. Teach decks

| Term | Means |
|---|---|
| **Teach deck** | The whole Teach-mode slide sequence for a tool (Developing-tools only; being replaced by the whole-lesson **Deck** in §6a). |
| **Lesson pitch** | A deck's label for who it is pitched at: **Upper band**, **Middle band** or **Lower band** (`DeckDef.pitch`). Set in the editor's About the deck; shown only in the deck card's (i). | `src/decks/types.ts` |
| **Deck folder** | How decks are filed and found on the Decks page: a folder (inside another folder, to six levels) in one of two trees: **topics** (Number ... Probability & Statistics, A-Level with Maths and Further Maths, Starters) and **classes** (a year, then its classes such as 9M6). Harry's to control (New folder, rename, move, drag a card); a deck can be in several folders, and decks in none are under **Not filed**. *Not* a Depth deck category (below). | `api/_folders.ts`, `src/components/FolderView.tsx` |
| **Deck category** | A group of slides within a deck: **Concepts**, **True or False**, **Spot the Mistake** (`concept` / `trueFalse` / `spotMistake`). |
| **Phase** | Legacy field (`iDo` / `weDo` / `youDo`); no longer drawn on slides. |
| **Slide** | One card in a deck. Either **static** (body blocks + one reveal) or **anim** (a scene choreographed across beats). |
| **Beat** | One press within an anim slide — the unit of reveal. |
| **Scene** | The animated diagram inside an anim slide (e.g. `split`, `multiples`, `factorTree`). |
| **Scene family** | A group of scenes built on the same core representation. |

---

### 6a. Decks — whole lessons on their own page
- **Deck** — one directed lesson that can span tools: an ordered list of slide configs, played at `/decks/<id>` (it is not a Teach deck, which belongs to one tool and is being retired). Reference: `docs/reference/decks.md`.
- **Slide family** — Lesson (structure), Language, Teach, Practice, Depth, Discussion, Retrieval. Each has one accent and one job.
- **Element** — one thing on a slide's canvas: text, equation, shape, line, image, board, practice question, question grid, Depth item, generator question or book activity.
- **Generator question / book activity** — a tool's own generator on a slide: one question at a time like the Whiteboard (labelled **General practice**), or a numbered set to copy into books.
- **Deliberate practice** — a slide's own authored set of questions (at least five, climbing gently, edge cases last), labelled **Deliberate practice** (authored questions have no levels) in the player; the contrast is **General practice**, a generator.
- **Published deck** — a frozen read-only copy of a deck that anyone can play, listed on the landing page's **Decks** tab. The working copy is what the editor changes; the editor, deck list and slide library need the admin password. Reference: `docs/reference/decks.md`.
- **Deck builder / deck checks** — `src/decks/builder.ts` (slide kinds `S`, question builders `Q`) and `src/decks/deckChecks.ts`, run with `npm run deck -- build|check`. House style: `docs/design/LESSON_STYLE.md`.
- **Question layout** — Full-width, Full-width flipped, Workspace right or Workspace left, chosen in the editor for fixed question sets and live generators. Depth cards are standalone full-slide question/answer faces. Workspace layouts reveal steps beneath the question.
- **Workspace options** — the small workspace menu containing visualiser start/stop and camera selection.
- **Send to a deck** — the tool page's burger-menu item that turns the current setup or question into a deck slide.
- **Factor tree** — the slide piece (`factorTree`) for prime factorisation: a number splits into two numbers until every branch ends in a circled prime; staged one split per click, then optionally the primes as a product, a tally and the index form. Circles use the number grid's prime colours.
- **Number grid** — the 1 to 100 slide piece (`numberGrid`): tap to scribble in a prime's colour, finish a times table in one click, or show the sieve of Eratosthenes click by click; **Print grids** prints two plain grids per A4.
- **Venn diagram** — the slide piece (`venn`): a box, two circles with rule labels and cards (words, numbers or prime tiles) that drag round and stay where dropped, with no checking; cards can appear one per click, then the HCF and LCM lines (computed from the placed prime tiles). `vennRowSlide` lays out four small ones in a row.
- **Pen / writing** — the editor's Pen draws on a slide and is saved as one `ink` layer per slide; separately, the player's pen keeps its marks with each slide while the deck is open.
- **Starter** — the 2 × 2 layout of four numbered boxes (`S.starter`), for writing or typing a starter into.
- **Timer** — a 1 to 10 minute countdown shown as a strip under the slide: called from the player (clock button, `T`) or saved on a slide (`Slide.timer`). It belongs to the slide it was started on.
- **Base / merge** — a save carries the version it started from (its **base**); the server merges it into the stored deck by slide and element (`api/_deckMerge.ts`), so two people can edit one deck. If both change the very same field, Harry's version wins.
- **Book work** — numbered questions to copy into books on a slide with no title (`S.bookWork`); only an instruction the pupils need appears above them.
- **Click order (step)** — the click on which an element appears when presenting.
- **Layout** — a pre-arranged slide a new slide starts from (title, objective, board…); shown in the Slide library.
- **Board** — an element the teacher writes on; its **fill mode** is Filled in, Structure only or Blank.
- **Skill practice editor** — the central popup for a slide’s own question set: write questions, answers and worked steps, add your own question, and arrange the order.
- **Slide brief** — one optional note on a deck slide saying what its questions test, or the key skill (`Slide.brief`). Claude writes one for each question slide when planning a lesson; Harry can write or edit any. Replaces the older four-part teaching notes and the question brief form.
- **Depth card picker** — the separate selector for a tool’s Depth cards, with tool/level filters, search and preview.
- **Curated question** — a slide-owned question with an answer and worked steps; teaching guidance is optional. Formats: open response, multiple choice, compare claims, find the first error.
- **Legacy question bank** — retained definitions used to resolve older saved decks; new skill-practice questions are authored directly on their slides.
- **Misconception tag** — an id in `src/shared/misconceptions.ts`, shared by deck questions and (as it grows) Depth options.

## 7. Visuals

| Term | Means | In code |
|---|---|---|
| **Core representation** | One of the eight canonical visual models: **bar model, number line, area model, algebra tiles, negative counters, prime factor tiles, place value table, ratio table**. Every new visual must reuse one. | see CLAUDE.md |
| **Two-view worked example** (a.k.a. **split worked example**) | The Worked Example with the steps on one side and ONE picture on the other that updates as you press. Two flavours: **caption timeline** (the picture does the working) and **keep-working** (flat numbered rows carrying each step's maths). | `stepVisualRenderer`, `stepVisualKeepsWorking` |
| **Answer step** | The final step as its own numbered green step labelled "Answer:" (split from an inline chain's last link). | `splitAnswerStep` |
| **Per-step focus** | What a diagram lights up for the current step (e.g. the angles that step is about); the rest fades. | `_stepFocus` → `_focus` |
| **Derived value** | A value the working finds, drawn on the diagram from the step that finds it (green). | `appearsAt`, `_step` |
| **Odometer** | Binary Counting's view: one big place-value row per base, counting up in place. | `BinaryCounting.tsx` |
| **Unit ladder / scale** | Data Units' bit–nibble–byte–KB…PB ladder with ×1000 (×1024) steps, drawn in the working box. | `UnitLadder` in `src/shared/components/UnitLadder.tsx` |
| **SmartGrapher** (a.k.a. **the grapher**) | The embeddable coordinate-graph component. | `src/shared/grapher/` |
| **Series** | One plotted curve/line on a grapher. | `GraphSeries` |
| **FOI** | A "feature of interest" — a marked point (root, vertex, intersection…). | `FOI` |

---

## 7b. Critical Path — resource histogram and resource levelling

| Term | Means | In code |
|---|---|---|
| **Resource histogram** | Workers needed at each time: a block per activity as wide as its duration and as high as its workers. Drawn with the critical activities along the bottom, then the rest longest first, no holes or overhangs. A block can step down where the stack under it changes (each piece labelled). | `HistogramView`, `histogramData`, `stepStack` |
| **Cut the peak** | Histogram Level 3: slide activities within their float (and the ones they push) to lower the peak without delaying the project. | `CutData`, `cutSearch` |
| **Worker-days floor** | The fewest workers that can finish in the minimum time: total work (duration × workers, added up) ÷ the project time, rounded up. | `CutData.floor` |
| **Must-run floor** | An activity must be running in every schedule from its latest start to its earliest finish (its must-run window); the workers of those running at the busiest time are the fewest possible. Shaded red on the cascade chart. | `GanttViewState.mustRun` |
| **Limit** | The most workers available at once in a levelling question (the dashed red line). | `LevelData.limit` |
| **Clash** | A time when the activities running need more workers than the limit. | `LevelClash`, `countClashes` |
| **Option** | Holding one activity in the clash back until the next activity in the clash finishes. | `LevelOption` |
| **Quick sum** | The no-limit project time plus how far the held-back activity finishes after its latest finish time (no extra if it finishes by then). A floor on the finish of any schedule that holds it that way. | `LevelOption.quick` |
| **Try** | One option checked: the hold-back and its knock-ons followed through, then looked at for a clash. The first clash-free try, smallest quick sum first, is the minimum. | `LevelTry`, `levelMethod` |
| **Knock-on** | An activity that must start later only because something it waits for now finishes later. | `LevelTry.knockOns` |
| **Ghost** | The held-back (or slid) block drawn dashed at its old place, with an arrow to where it is now. | `HistViewState.ghost` |
| **Question sheet** | The A4 page a Critical Path histogram or levelling question prints on: the network, the cascade chart and the histograms (given or blank). The answer sheet has them drawn. | `config.questionSheet`, `printCpa.ts`, `cpaSheet.tsx` |
| **Saved question** | A question kept to come back to: its recipe (sub-tool or tool, level, options, seed), the tool page it came from and a fingerprint of how it looked when saved. Drawn again from the seed, so it survives a reload and goes in a link. | `SavedItem` (`savedLists.ts`), `BasketItem` (`printBasket.ts`) |
| **Saved list** | A named list of saved questions (up to 30; up to 20 lists; always at least one, first called Saved) kept on the device. It can mix tools; picking a question from another tool opens that tool with it restored. The pin control's panel switches, creates, renames and deletes lists. | `savedLists.ts`, `PinButton.tsx` |
| **Print basket** | The page that prints the open saved list: this tool's saved questions in a sub-tool with a print sheet (questions, answers or both), plus the link that carries them to another device. (Before saved lists it was the whole of "saved questions".) | `PrintBasket.tsx`, `usePrintBasket.tsx` |
| **Hub (spec-code page)** | A page that is the way in to a strand's tools, instead of one card per tool on the landing page. Decision Maths is one: chapters DA to DG, each listing its generators and, under each specification statement, the sub-tools that practise it. | `hub` (registry), `DecisionOverview.tsx`, `SpecLanding.tsx` |
| **forLevels** | A Decision shell option field: the option is offered only at those levels. | `ShellOption.forLevels` |

---

### 7c. Studio — how a Decision or Mechanics tool shows a question and its working

The Studio (`src/shared/studio/`) is the one design for Decision and Mechanics tools. A tool supplies content only; these names say where it goes.

| Term | Means | In code |
|---|---|---|
| **Question Card** | The card on the Studio page: question text, its picture (if any) and the floating actions (Show the working, Reveal answer, New question). | `StudioSkill` |
| **Enlarged Question** | The question and its picture shown large for the room. Opened by the enlarge button on the card's corner, by the picture, and by the Question button in the working pop-up. | `ProjectCard` |
| **Answer Pop-up** | The answer opened over the Question Card by Reveal answer. | `StudioSkill` |
| **Question Pop-up** | The Enlarged Question when opened from inside the working pop-up. | `onShowQuestion` in `WorkingPopup` |
| **Working pop-up** | The full-screen working, one step at a time, with Back / Next step. | `WorkingPopup` |
| **Written Page** | Phone working: the whole solution as one open scrolling page, steps as words plus working, no cell outlines or badges. | `PhoneWorking`, `StepContent` |
| **Canvas and Reasons** | Laptop working: a left canvas that builds up the working, and a right column that gives only the reasons. Used by Simplex, Formulating, Game Theory, Dimensional Analysis and mechanics with a static diagram. | `WorkingPopup`, `WorkingPage`, `StepCascade` |
| **Picture and Page** | A picture on the left that changes or stays, with step words and maths together on the right; phone: picture pinned above the Written Page. Used by Graphical LP, and by mechanics when Build Diagram is on. | `WorkingPopup`, `PhoneWorking` |
| **Building Picture** | The picture is the working and is redrawn each step (MST, TSP, Route Inspection, Network Flows, CPA). Not yet on the Studio. | |
| **Reference Picture** | A static picture that never changes (a pay-off matrix, a mechanics diagram). Shown with the question; in Canvas and Reasons it sits at the top of the reasons column, capped about a quarter of the height, and opens large when pressed. | `questionStage.studio.figure` |
| **Marked Picture** | A static picture that the working marks as it goes. | |
| **Diagram display state** | How a mechanics diagram is shown: **Blurred** (shape only), **Built** (drawn up step by step with Build Diagram) or **Whole**. | `DiagramDisplay` |

---

## 8. Dev / release state

| Term | Means | In code |
|---|---|---|
| **Developing-tools mode** (a.k.a. **dev mode**) | The global switch that reveals unfinished work. | `useDevMode()`, `mt-dev-mode` |
| **Dev-gated / DEV-badged** | A tool that only shows in dev mode (**not live**). | `enabled: false` in the registry |
| **Page** | A route that is not a tool (the Tools dashboard, technique previews): no state, no card. | `PAGES` in `src/registry.ts` |
| **State** (on the Tools dashboard) | **Live** or **Not live** (`enabled: false`), read from the registry. A tool's separate **Plan status** (idea → shelved) is a note written by hand. | `availabilityOf` in `src/admin/facts.ts` |

---

## 9. Anti-ambiguity — say this, not that

| Say | Not | Because |
|---|---|---|
| **grain** (brief/standard/full) | "strand", "level", "mode" | *strand* = category; *level* = difficulty; *mode* = the tab |
| **strand** | "category" is fine too | one landing-page grouping |
| **sub-tool** | "tab", "tool" | *tool* = the whole page |
| **step title** | "label", "heading" | the prose on a titled step |
| **fragment** | "sub-step", "part" | a reveal-piece of ONE line |
| **technique** | "skill", "step block" | *skill* = the slide drill-down |
| **skill** | "technique", "deck" | *deck* = a tool's Teach slides |
| **Question Options / QO** | "settings", "options" | the per-question control popover |
| **Level 1/2/3** | "grade", "tier" | the difficulty toggle |
