# Print model: one structure, one printer, every subject (skill questions and exam questions)

Status: draft (design agreed in chat 2026-12-17, not yet approved to build)

## Why

Skill worksheets (`skillSheetHtml`, with the full Simplex/Graphical worked solutions) and exam questions (`questionHtml`, the paper and mark scheme) are two separate prints that drifted apart: the exam print dropped the worked solutions the skill print has. They are one thing: a question with an answer. **Decision 2026-12-17 (Harry): a skill question and an exam question print in the same way; the only difference is that an exam question has parts and marks.** A skill question is a `Question` with one unnamed part and no marks.

Exam-style questions are printed by branches on `ExamPart.role` in `src/shared/decision/printExam.ts` (`potentials`, `augment`, `superAdd`, `graph`, `tableau`), with blank figures worked out separately in `examPrintInputs.tsx`. A new exam kind means a new branch in the printer. There are also three print routes (`printExam`, `cpaSheet`/`printCpa`, `mcPrint`). The aim is one description of a paper that the Studio page, the printed paper and the mark scheme all read, so a new tool or subject adds a generator and a way to draw its pictures, never printer code.

## Evidence (Exampro, supplied by Harry)

Read from `DB - Networks (Qs/MS) - Current Spec.pdf` in Harry's Drive (23 questions; text and rendered pages 1 to 4). Ruled answer lines are not in these files (stripped when extracted); Harry says real Exampro papers have blank lines for working and writing.

- Question number in a box; the stem runs as short paragraphs; given data is a figure, a ruled table, or both; some questions have no picture.
- Parts (a), (b); sub-parts (a)(i), (ii); mark in bold brackets flush right under each part; `(Total n marks)` flush right at the end.
- A part can open with its own paragraph of context before the instruction (Q3b, Q22b, Q23d).
- One-mark choice: "Tick one box" over a table of options with a column of empty boxes to the right (Q4, Q15); "Circle your answer" over a row of values (Q18).
- "Draw, in the space below" (Q2a) gives a blank area; "Fully justify your answer" means more working space.
- Mark scheme: per part, rows of Marking Instructions, AO, Mark (M1 A1 B1 E1 R1, with F for follow through) and Typical Solution, plus notes (Condone missing units, PI, CAO, CSO); then `Total n marks`. Examiner reports are separate.

## The model (nothing in it knows a subject)

```ts
Paper      { title, questions: Question[] }
Question   { number, stem: Block[], resources: Resource[], parts: Part[], totalMarks }
Block      text (with maths) | resource-ref
Resource   { id, label: "Figure 1" | "Table 1" | "Grid 1", kind, draw(state) }   // state: given | blank | answer(partId)
Part       { label, lead?: Block[], prompt, marks, uses: ResourceId[], space: AnswerSpace, subParts?: Part[], scheme: MarkRow[], model: Block[], solution?: Step[] }
Step       { caption, lines: Block[], picture?: { resource: ResourceId, state: step view } }   // today's SolveStep, from the same solver as the skill page
AnswerSpace  lines(n) | working(n) + answerLine(unit?) | blank(resourceId) | table(template) | gridpaper(axes) | choice({ options, as: "tick" | "circle" }) | none
MarkRow    { code: "B1" | "B1F" | "E1F" …, text }     // as today: a chip and one plain sentence (units, follow-through and what is condoned are said in the sentence); no AO column, no typical-solution column
```

- A resource's three states replace the per-role blank-network logic: "potentials and augmentation share one network" is two parts pointing at one blank resource.
- The Studio page's carousel (2026-12-17) already lists a question's figures; that list is `resources`.
- `ExamPart.figure` (second figure) becomes a resource; `blankStep` / `view` / `stepView` become its blank and answer states.

## What can be printed from one question

Questions print alike; the answers differ by kind (Harry, 2026-12-17).

| Output | Skill question (no parts, no marks) | Exam question (parts, marks) |
|---|---|---|
| Question | prompt, picture, working space; several per sheet | stem, resources given, parts with their answer space and marks; one per paper |
| Answers | **Worked solutions**: the short answer, then the step-by-step working (a sentence, the tableau or picture with the pivot / theta / row operations, as the Simplex skill print does today) | **Mark scheme** (the current answer card, kept as it is): prompt with marks, the model answer in bold, a chip and one plain sentence per mark, the answered picture where the answer is drawn. **Plus optional worked solutions**: the same working as the skill question, added under each part's marks when the teacher turns it on |

So there is one worked-solution block, written once and used by both kinds. It comes from `working` (today's `SolveStep[]`, the same solver as the Studio "Show the working"), drawn as in `skillPrint.working`: key steps by default (the existing fold, `condense`), every step on request, each step kept whole on a page (the skill print today leaves a stray last sentence alone on a page). The earlier arrow-chain "canvas" idea and the Exampro AO / typical-solution table were dropped as messy.

The data already exists: each exam part carries `working` from the same solver as its skill page. Exam print does not use it today; skill sheets such as Simplex and Graphical do (`skillPrint.working`). Page length is the risk (many steps with pictures), hence key steps by default and a pagination test.

## Where subject knowledge lives

| Layer | Knows the subject? | Who writes it |
|---|---|---|
| Paper model and types | No | shared |
| Printer and layout (pagination, marks flush right, keep a part with its space, scale an oversized resource, mark scheme mirrors the paper) | No | shared, once |
| Resource drawers (`draw(state)` returning SVG/HTML) | Yes | the tool: network (`renderCanvas`), graph (`LpExamCanvas`), tableau, mechanics scene (`MechDiagram`), table |
| Generator output (a `Question`) | Yes | the tool's exam generator |

## Across the subjects

- **Decision:** resources are a network, a distance table, a graph with axes, a tableau; spaces are blank network, table, grid paper, lines.
- **Mechanics:** a scene (`MechDiagram`) as a given resource, working lines plus an answer line with a unit, choice for the multiple-choice questions now in `mcPrint`.
- **Dimensional analysis:** no resource; working box and answer lines (replaces the `workingBox` special case).
- **Anything else with marks** (a GCSE exam-style question later) is the same model with different drawers.

## Layout defaults (to confirm against a real Exampro page with lines)

Lines per part from marks, more for "Fully justify" and command words (explain, comment, show that); calculation parts get working lines then an answer line; a blank resource is shown at the size the paper gives it; a part is kept whole with its space, a resource that does not fit moves to the next page. Overrides per part.

## Build order

1. This spec, agreed with Harry (look: Exampro/AQA style or the site's own; real page with lines).
2. The printer on the model, plus adapters from today's `ExamData` and from the skill sheets' `SkillPrintQuestion`, so everything still prints. Start with Simplex (it has both kinds) and add the worked-solution block to the exam mark scheme as an option.
3. Test: print every chain of every exam generator; every part has its space; no overflow; page counts stable.
4. Move generators across one at a time; delete the `role` branches and `workingBox` as each goes.
5. Studio page and mark scheme read the same model; `choice` and `lead` added to the Studio page.

## Open questions for Harry

- Look: close to a real paper, or the site's own style?
- A real page with its lines, to set spacing and the answer line.
- Do printed papers need a cover or formula sheet? Not assumed.

## Decision 2026-12-17 (Harry): keep the current answer card

The current mark scheme print (`printExam.ts`) is the standard: prompt and marks, the model answer in bold, then a coloured chip and one plain sentence per mark. The Exampro-style table (AO, mark, typical solution columns) and the arrow-chain working canvas drawn in the mock-up were judged messy. So: no AO or typical-solution columns on the model, and worked solutions are added to this card, not drawn as a separate layout. The worked-solution block is shared with the skill print (see the table above). The current paper print already gives ruled answer lines (`lines(min(9, 2 + 2 x marks))`); the new answer spaces (working then answer line, choice, blank resource) extend that.
