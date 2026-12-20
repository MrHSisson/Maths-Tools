# Further Maths · four layers

Layer 1 contains originals (1a) and faithful private extraction (1b). Follow the [shared handoff workflow](knowledge/workflow.md) before starting Layer 2.

| Layer | Question | Record |
|---|---|---|
| 1. Raw materials | What does the original say? | Private Drive originals and separate [source transcriptions](knowledge/methodology.md#private-source-extraction), located through [sources](sources.md). |
| 2. Pure abstraction | What can we establish from those materials? | [Knowledge](knowledge/README.md), source-backed task shapes, justified deductions and explicit gaps. |
| 3. Project implications and ideas | What might this mean for Maths-Tools? | [Ideas](ideas/README.md), including hypotheses, alternatives and exploratory drafts. |
| 4. Actual designs | What have we chosen to design and how will it work? | Specific project briefs such as the [MC programme](further-mechanics-mc.md). Check each brief’s approval and implementation status. |

Follow links back to the evidence. During extraction, stop at Layer 2. If a useful implication occurs, park it in Layer 3 without developing it. No quota of ideas or designs is required. Move an idea into a design conversation only when Harry chooses to pursue it. A design decision never changes what a source says.

## Tracking Further Maths in Project Plan

Open A-Level Further Maths → Chapters at a glance. Select a chapter to see the records and gaps. The two option playbooks show their own chapters. Green layer dots indicate textbook and current paper materials, a full first mapping, a linked idea or a linked brief respectively. Review stays in Records and checks. This view updates on deployment. Reading and delivery dots continue to track work on tools separately.

Start the Handoff with the topic, layer, source range and stopping point. At close, link the changed record, list unresolved evidence and name the next check. Update only the relevant records.

1. **Inventory.** Check Drive against [sources](sources.md). In [the inventory](further-maths-progress.json), count textbook PDFs and complete question/mark scheme file pairs by era. Record missing or unusable material as a gap. The date covers the full inventory. A listing establishes presence only.
2. **Extraction and review.** Record locators, scope and exceptions in the topic folder. Update [coverage](knowledge/coverage.md) in the same change. Use `pending` when ready for independent checking. The reviewer checks against originals and records reviewer, date, scope, findings and exclusions in the topic review. Use `changes` for corrections and `reviewed` only for signed scope. Reopen affected evidence when sources or claims change. Stop here on extraction tasks.
3. **Implications and ideas.** If worth saving, label the proposal and link its evidence under `ideas/`. Add its path to the inventory’s `ideas` field. A blank entry is fine.
4. **Actual designs.** When Harry commissions a design, link its brief in `briefs`. Paths are relative to `specs/`. Keep approval and implementation status in the brief. Never infer either from a link.

Run `node specs/knowledge/check.mjs` and `npm test -- src/tests/furtherMathsProgress.test.ts`. These check structure and links. Only an independent source check can establish fidelity.

## Design briefs

Completed design briefs, produced by thinking a build through with **Claude in a
normal chat** (repo linked; see `../docs/design/DESIGN_STUDIO.md`) and implemented by **Claude
Code**. Five kinds of build, each with its own template and home:

| Build | Template | Briefs live in |
|---|---|---|
| **Maths tool** (question generator) | `../docs/design/templates/TOOL_SPEC_TEMPLATE.md` | `./<tool-id>.md` (this folder) |
| **CS tool** (J277 revision topic) | `../docs/design/templates/CS_TOPIC_SPEC_TEMPLATE.md` | `./cs/<topic-id>.md` |
| **Technique** (reusable working-step block) | `../docs/design/templates/TECHNIQUE_SPEC_TEMPLATE.md` | `./techniques/<technique-id>.md` |
| **Depth bank** (a tool's curated questions) | `../docs/design/templates/DEPTH_SPEC_TEMPLATE.md` | `./depth/<tool-id>.md` |

Maths-tool briefs sit at the root of this folder (as `<tool-id>.md`), together with a few cross-cutting briefs for the Decision tools (`flow-*.md`, `cpa-*.md`); the other
kinds sit in the typed subfolders above. Two further folders are not builds: `exam/` (specification content and past-paper topic reports, from `../docs/design/templates/EXAM_TOPIC_REPORT_TEMPLATE.md`) and `corpus/` (paper questions tagged as part chains).

**Sources.** The copyrighted material briefs are built from (textbook chapters, past papers, mark schemes) is kept in Harry's private Google Drive, never in this public repo; `sources.md` says where, and what has already been taken from each.

## Lifecycle

| Status | Meaning |
|---|---|
| `draft` | Still being designed — do not implement |
| `ready` | Complete — Claude Code implements it without further questions |
| `implemented` | Built and merged — kept as the design record |

## Workflow

1. Design the build in a chat with this repo linked: *"Read `docs/design/DESIGN_STUDIO.md`
   and let's design a …"*. It reads `docs/GLOSSARY.md`, the relevant `CLAUDE.md`
   section and an existing example, then outputs a completed brief (`Status:
   ready`).
2. Start a Claude Code session: *"Create `specs/<…>/<id>.md` with the following
   content, then implement it"* — and paste the brief.
3. Claude Code builds it, validates against the brief, flips the status to
   `implemented`, and pushes.

A brief stays in its folder after implementation — it documents the pedagogy and
is the starting point for future changes.

> The maths-tool route also has a deep, standalone pedagogy guide,
> `../docs/design/TOOL_DESIGNER_PROMPT.md` (usable as claude.ai Project instructions).
> `docs/design/DESIGN_STUDIO.md` points to it for the maths branch.
