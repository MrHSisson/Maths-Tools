# Exam-style questions
- **Stage:** developing
- **Updated:** 2026-12-15

## Intention
Every tool that is ready for exams should offer real exam-style questions: a chain of parts with marks, a model answer, a mark scheme and a picture for each part. This playbook is where we say what that means across the site.

## Decisions and rules
- An exam question is a chain of parts shown one at a time, printed as a paper and then a mark scheme.
- Parts come from a shared library and are put together by recipes. Nobody writes a part inside a chain.
- Every exam question is based on real past-paper questions, tagged in `specs/corpus/`.
- **Read the sources first (Harry, 2026-12-15).** A Decision or Mechanics tool is built only after we have read the textbook chapters on its topic, and its exam questions only after we have read the past papers on it.
- What we read is written into the repo in our own words (the corpus of question shapes and the brief). The books and papers themselves are never committed; `specs/sources.md` says where each one is and what has been taken from it.
- Every Decision and Mechanics chapter card in the Project plan has two green dots, **Textbook** and **Exam Questions**: switch one on only when that source has been read and written up in the repo.
- If a tool has no record of what it was built from, it is not ready to go live: read the source, write it up, then go on.
- A checker re-works every answer before a tool goes live.
- Printing is by hand-picked questions only. There is no random worksheet of exam questions.
- Every exam question page has one look on every screen size. A page does not tweak its own layout, type sizes or figure style.
- Tools build the skills and the hard steps; exam questions link those skills together, with small adaptations, so we do not try to cover every way an exam could word a question.

## Routines
**Before building a tool or its exam questions**
1. Look the topic up in the table in `specs/sources.md`: is the textbook chapter read, are the past papers read, where is the record?
2. Anything missing: ask Harry for it (attach the pages, or add the file to the private Drive folder) and read it before designing.
3. Tag what you read in `specs/corpus/<tool>.md` (shapes only) and name the source in the brief.
4. Add the row to the table in `specs/sources.md` and switch on the chapter's Textbook / Exam Questions dot on its card, in the same session.

**Building exam questions for a tool** (a first draft: Harry to correct)
1. Tag the real past-paper questions in a corpus file for the tool.
2. Write the parts and recipes, and check the first questions by hand.
3. Add checks that re-work each answer, then look at it on a phone, tablet and laptop.
4. Add a go-live tick, remove `enabled: false`, and tell Harry where to see it.

## Where to read more
- `docs/architecture/DECISION_SHELL_PLAN.md`
- `specs/flow-parts-library.md`, `specs/flow-exam-questions.md`, `specs/cpa-exam-questions.md`, `specs/linear-programming-exam-questions.md`

## For agents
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
