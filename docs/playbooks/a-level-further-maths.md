# A-Level Further Maths
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Everything about A-Level Further Maths (Decision Maths and Further Mechanics) that is not one tool's own business: reading the sources first, exam-style questions, and what a student revises with. Further Discrete and Further Mechanics are its two parts and keep what is specific to their tools; Studio migration is its own playbook.

## Decisions and rules
- Open **Four layers** in Project Plan for inventory, extraction review, optional ideas and linked briefs. Select a chapter for gaps and records. Follow the [tracking workflow](../../specs/README.md#tracking-further-maths-in-project-plan) at handoff. Reading and delivery dots stay separate.
- **An umbrella, not a head.** This playbook holds what both parts share; Decision Maths and Further Mechanics are its parts, each with its own page and its own Chapters at a glance (every chapter against Textbook, Exam Questions, Subtools, Exam tool, Topic page and Cards, as green dots). Student roadmaps are hidden for now.
- **Read the sources first (Harry, 2026-12-15).** A tool is built only after we have read the textbook chapters on its topic, and its exam questions only after we have read the past papers. A tool with no record of what it was built from is not ready to go live.
- **Write it up, never copy it.** What we read goes into the repo in our own words (the corpus of question shapes, the brief); the books and papers are never committed. `specs/sources.md` says where each is and what came from it. Switch a chapter's Textbook or Exam Questions dot on only when that is done.
- **Exam questions** are a chain of parts shown one at a time, printed as a paper then a mark scheme. Parts come from a shared library put together by recipes; nobody writes a part inside a chain. Every one is based on real past-paper questions, and a checker re-works every answer before a tool goes live.
- Tools build the skills and the hard steps; exam questions link them with small adaptations. Printing is by hand-picked questions only, and every exam page has the same look on every screen size.
- **Student revision** pages are short and calm, never the full Question Options. A roadmap stores no questions: it opens a real tool with the options set. Ticks and flashcard piles stay on the student's own device.

## Routines
For the MC pilot, see the [review brief](../../specs/knowledge/mechanics/MC-work-energy-and-power/review.md). Use the [four layers](../../specs/README.md). Review only the evidence and extraction. Park implications separately from design decisions.
Start from [shared topic knowledge](../../specs/knowledge/README.md). Check the evidence status before reusing a result. MC has a first pass for every question. Review individual marking criteria, find a replacement for Legacy 2 Q24 and complete independent checks before marking the research complete.

**Before building a tool or its exam questions**
1. Look the topic up in the table in `specs/sources.md`: is the textbook chapter read, are the past papers read, where is the record?
2. Anything missing: check the authorised Drive topic folder first. If unavailable ask Harry for it (attach the pages, or add the file to the private Drive folder) and read it before designing.
3. Tag what you read in `specs/corpus/<tool>.md` (shapes only) and name the source in the brief.
4. Add the row to the table in `specs/sources.md` and switch on the chapter's Textbook / Exam Questions dot on its card, in the same session.

**Building exam questions for a tool** (a first draft: Harry to correct)
1. Tag the real past-paper questions in a corpus file for the tool.
2. Write the parts and recipes, and check the first questions by hand.
3. Add checks that re-work each answer, then look at it on a phone, tablet and laptop.
4. Add a go-live tick, remove `enabled: false`, and tell Harry where to see it.

Adding a new roadmap: copy `src/roadmaps/linearProgramming.ts`, run the roadmap test, check it on a phone.

## Where to read more
- `docs/architecture/DECISION_SHELL_PLAN.md`
- `specs/flow-parts-library.md`, `specs/flow-exam-questions.md`, `specs/cpa-exam-questions.md`, `specs/linear-programming-exam-questions.md`
- `docs/roadmaps/linear-programming.md`
- `src/shared/roadmap/`, `src/tests/roadmap.test.ts`
- `docs/playbooks/further-discrete.md`, `docs/playbooks/further-mechanics.md` (the tools of each hub)

## For agents
**Exam-style questions** (was its own playbook)
- **The precedent (Linear Programming, Game theory, Work/Energy/Power).** Chapters read first, then a corpus file of question shapes with one row per style (`specs/corpus/*.md`, ids like L01, shapes only, never wording or numbers), then the brief (conventions and acceptance examples taken from the sources), then the build, with tests that re-derive every answer. Past-paper questions are tagged as chains of parts for the exam pass and checked by a corpus test (`flowCorpus.test.ts`, `lpExamCorpus.test.ts`). Dimensional Analysis and Critical Path were read from supplied question sets (`specs/exam/`), not a corpus file.
- **Where it is recorded.** `specs/sources.md` is the index of sources and the table of which tool has had which source read. The two dots per chapter are `spec:<chapter>:textbook` and `spec:<chapter>:exam-questions` (`src/projectPlan/catalogue.ts`, seeded from `sourcesRead`, then set on the chapter card; the Further Discrete and Further Mechanics cards show every chapter's dots). Keep it true: a new tool or exam pass adds its row there.
- Network Flows has the full pattern (parts library, recipes, Explain and justify, two-figure questions).
- Critical Path has 11 exam chains but is not yet on the parts and recipes pattern; its exam page is `/cpa-exam`, a thin page over those chains, meant to grow into a whole-paper tool.
- Linear Programming: slice 1 is built (Formulate, Draw and solve, Minimise by simplex) on `/lp-exam`, hidden until Harry reviews it; slices 2 to 4 are planned. `specs/linear-programming-exam-questions.md` holds the plan, what was built and what comes next; it follows the current specification first.
- **Open: one look for every exam page (decided as a goal 2026-12-13, to do after the branches are merged).** The exam pages were tweaked page by page, so phone, tablet and laptop differ and the pages differ from each other. The list of eleven differences to settle, and the shared files involved, is `specs/linear-programming-exam-questions.md`, "What comes next", sections 2 and 3. Its card in the Project plan is under this playbook's Actions.
- Minimum Spanning Tree is live as skill practice only. Travelling Salesperson, Route Inspection and Mixed Strategies are dev-gated with no exam chains.
- DecisionShell uses single-question practice and hand-selected basket printing only (2026-11-16).
- After those: Dijkstra, Route Inspection extras, best lower bound over every vertex for TSP.

**From `decision-exam-questions.md`**

**Intention (older notes)**
Exam-style questions are the shape every Decision tool should end up with. A question is an exam chain of parts (intro, marks, minutes, model answer, mark scheme, stepped working behind the (?), a picture per part) composed from a parts library and recipes, shown one part at a time and printed as paper then mark scheme. For the three Decision tools that are not live it is also the route to go-live.

**Progress (older notes)**
- 2026-11-16. DecisionShell now uses single-question practice and hand-selected basket printing only. Worksheet mode and random batch generation removed, including for Dimensional Analysis; saved exam chains retain their papers and mark schemes.
- Decided 2026-10-26. Network Flows has the full pattern (parts library, recipes, Explain and justify, two-figure questions, Practice and Worksheet).
- Critical Path Analysis has 11 exam chains but is not yet on the parts and recipes pattern.
- Minimum Spanning Tree is live as skill practice only. Travelling Salesperson, Route Inspection and Mixed Strategies are dev-gated with no exam chains.
- Paper questions are tagged as part chains in `specs/corpus/<tool>.md` and checked by a corpus test.

**Next steps (older notes)**
- Move CPA onto the parts library and recipes.
- Exam chains for Minimum Spanning Tree, then Route Inspection and Travelling Salesperson (corpus tagged first).
- Mixed Strategies: an answer check and review, then exam parts (decide whether game theory shares the recipes or only the exam view).
- A go-live checklist per tool: exam chains, corpus, validators that re-derive each answer, phone / tablet / laptop check, then remove `enabled: false`.
- After those: Dijkstra, Route Inspection extras, best lower bound over every vertex for TSP.

**Where to read more (older notes)**
`docs/architecture/DECISION_SHELL_PLAN.md`, `specs/flow-parts-library.md`, `specs/flow-exam-questions.md`, `specs/cpa-exam-questions.md`.

**Student revision** (was its own playbook)
- Roadmap page: `src/shared/roadmap/RoadmapPage.tsx`, single column in series with a rail, a Next pill and part collapse. Page `/lp-roadmap` (Developing tools).
- Flashcards: `/further-maths-flashcards` (Work, Energy and Power; four decks, three piles).

**From `student-roadmaps.md`**

**Intention (older notes)**
A student-facing route through a whole section, one page per section, so a student always knows what to do next. The page is cosmetic: a nested list of parts, topics and steps with a tick on each step (kept on the device only), and each step opens a real tool with the Question Options already set. It does not store questions; it narrows the options so the tool guides the student through the section, and the heavy Question Options are kept off the student. Linear Programming is the first section; the shared page is meant to take any other (Algebra, Mechanics, and so on) from a data file alone.

**Progress (older notes)**
- 2026-12-04. Built the first version for Linear Programming at `/lp-roadmap` (Developing-tools mode only): shared code in `src/shared/roadmap/` (`model.ts` counting and storage, `RoadmapPage.tsx`), data in `src/roadmaps/linearProgramming.ts` (3 parts, 12 topics, 45 steps, decks as steps, textbook exercises as teacher notes), ticks in localStorage. `roadmap.test.ts` checks every step opens a real sub-tool, level and option and that the tool makes a question from it.
- 2026-12-04 (later). Redesigned as one column in series after Harry found the first layout overwhelming: steps run down a rail, the next step is marked and offered at the top, only the part the student is up to is open, topic detail is behind an (i). Not yet looked at in a browser at phone, tablet and laptop size, and Harry's view is that a lot of work is still to do on it: the content and the structure, not only the layout.

**Next steps (older notes)**
To be agreed with Harry. Nothing is queued; this pathway holds the idea and what exists so far.

**Where to read more (older notes)**
- `docs/roadmaps/linear-programming.md` (the stage table the Linear Programming data follows)
- `src/shared/roadmap/`, `src/roadmaps/linearProgramming.ts`, `src/tests/roadmap.test.ts`
- `docs/playbooks/further-discrete.md` (the tools the steps open)
