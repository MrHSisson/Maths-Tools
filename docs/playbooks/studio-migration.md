# Studio migration
- **Stage:** developing
- **Updated:** 2026-12-16

## Intention
Move every Decision and Mechanics tool onto the Studio design, one tool at a time, without losing anything the old page does.

## Decisions and rules
- The Studio is the one design for Decision and Mechanics tools: a tool supplies content, the Studio decides how it looks.
- A moved tool keeps its generator, working and Question Options exactly as they are; only the page around them changes.
- The old page stays until Harry approves the cut-over. Until then the Studio page is for Developing-tools mode only.
- Nothing the old page does may be lost: each feature is brought across, replaced, or marked as waiting on a tool.
- Working is written one way for every tool; a tool never has its own sizes or colours.
- A tool moves in a small batch with its tests, not all at once.
- Minimum Spanning Tree, Travelling Salesperson and Route Inspection wait until Minimum Spanning Tree is reworked.
- The top of this card lists every Decision and Mechanics tool with a green dot if it is on the Studio and a grey ring if it is still on the Shell.

## Routines
**Moving one tool**
1. Give the tool a Studio wrapper and export its props from the tool file.
2. Add it to the hub's Studio map so Developing-tools mode opens the Studio page.
3. Fold its working into key steps if it is long, and check what the old page offered (print, saved questions, sandbox) is still there or noted as waiting.
4. Check phone, tablet and laptop, then add the patch note.

## Where to read more
- `docs/architecture/DECISION_SHELL_PLAN.md` (Studio working layouts), `docs/GLOSSARY.md` section 7c
- `docs/patch-notes/2026-12-13-studio-lab.md` (the plan the next session starts from)

## For agents
- **The list at the top of the card** reads `studioRows` in `src/projectPlan/catalogue.ts`; add a tool to its `onStudio` set when it gets a Studio page (alongside the hub's `STUDIO_PAGE` map). Nothing is stored in the plan.
- **On the Studio now (Developing-tools mode):** Formulating, Graphical and Simplex Linear Programming; the Linear Programming exam page (`/studio-lab`); the five Game theory tools (Pay-off Matrices, Play-Safe and Stability, Dominance, Mixed Strategies, Games as Linear Programmes); Work Done, Energy, Power and Elastic Strings. Hubs: the `STUDIO_PAGE` maps in `src/tools/Decision/DecisionOverview.tsx` and `src/tools/FurtherMechanics/FurtherMechanics.tsx`; a violet "Studio" tag marks each one.
- **A wrapper** is about ten lines: `src/tools/TeacherTools/Studio<Tool>.tsx`, `export const <tool>Props` in the tool file, a registry entry with `enabled: false`, a `STUDIO_PAGE` line, and its own working fold if needed (`lpCondense.ts` is the model).
- **Game theory** moved with no wrapper-specific changes (plain `StudioSkill`, no fold yet). Still to check by eye: whether Dominance and Mixed Strategies working needs folding to key steps like Simplex (`sxCondense.ts` is the model).
- **Next, in this order:** Network Flows, Dimensional Analysis and the Critical Path tools (they need `canvasFooter`, `sandbox`, `chooser`, exam configs, A4 sheets and async generation); the diagram tools' building picture is still undecided.
- **Shared gaps to close as tools need them:** `legend`, the matrix panel, `canvasFooter`, sandbox, `chooser`, "Send to a deck", stepping through saved questions in a lesson, Question Options and saved questions on the exam page. A parity checklist of every `DecisionShell` feature (with a test) would make "lose nothing" checkable; it is not written and is for Harry to approve as a card.
- **To decide (Harry):** whether the Studio topic menu goes once every tool is on the Studio; the cut-over from `DecisionShell`.
- Not part of this: the ToolShell restyle for the GCSE maths tools, which is being polished in place (`useRestyle`).
