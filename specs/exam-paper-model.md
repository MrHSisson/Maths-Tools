# Exam paper model: one structure, one printer, every subject

Status: draft (design agreed in chat 2026-12-17, not yet approved to build)

## Why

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

| Output | Contents |
|---|---|
| Question paper | stem, resources given, parts with their answer space |
| Mark scheme (the current answer card, kept as it is) | per part: the prompt with its marks, the model answer in bold (one or two lines), then a chip and a sentence for each mark; the answered picture where the answer is drawn |
| Worked solutions | the same answer card, with the part's working added under the marks (see below). Earlier idea, kept for reference: per part: the step-by-step working (`Part.solution`) always in the **working-canvas form** (Harry, 2026-12-17): one continuous page of written working down a thin rule, steps numbered on the rule, a short caption then the lines as a student would write them, the mark each step earns in the margin, the answer boxed at the end. The picture sits once beside the part (its final or developing state), not repeated per step. Key steps by default (the existing fold, `condense`), every step on request |

Worked solutions already exist as data: each exam part carries `working` from the same solver as its skill page, and the Studio page shows it ("Show the working"). Print does not use it for exam papers today (skill sheets such as Simplex and Graphical do, `skillPrint.working`). Page length is the risk (many steps with pictures), hence key steps by default and a pagination test.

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
2. The printer on the model, plus an adapter from today's `ExamData` so every exam still prints.
3. Test: print every chain of every exam generator; every part has its space; no overflow; page counts stable.
4. Move generators across one at a time; delete the `role` branches and `workingBox` as each goes.
5. Studio page and mark scheme read the same model; `choice` and `lead` added to the Studio page.

## Open questions for Harry

- Look: close to a real paper, or the site's own style?
- A real page with its lines, to set spacing and the answer line.
- Do printed papers need a cover or formula sheet? Not assumed.

## Decision 2026-12-17 (Harry): keep the current answer card

The current mark scheme print (`printExam.ts`) is the standard: prompt and marks, the model answer in bold, then a coloured chip and one plain sentence per mark. The Exampro-style table (AO, mark, typical solution columns) and the arrow-chain working canvas drawn in the mock-up were judged messy. So: no AO or typical-solution columns on the model, and worked solutions are added to this card, not drawn as a separate layout. The current paper print already gives ruled answer lines (`lines(min(9, 2 + 2 x marks))`); the new answer spaces (working then answer line, choice, blank resource) extend that.
