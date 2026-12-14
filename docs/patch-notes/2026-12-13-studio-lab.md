Strand: Maths

## 2026-12-13 — Studio Lab: a fresh template for exam questions, outside the Decision shell

- New `src/shared/studio/ExamStudio.tsx`: an exam-question template designed on its own, not patched out of `DecisionShell`. A **way in** (`StudioMenu`: big topic tiles and an AS / A-level choice on one friendly screen) and a **stage** (`StudioQuestion`): no header bar and no footer bar; the problem and its figure are the hero on the left (raised card, dotted figure panel); the parts are a rail of coloured cards on the right, each with its marks and one clear Reveal that opens the answer, the figure with the answer drawn on it, the mark scheme and the working in place; a progress line and "Reveal all"; one round New question button floats over the page.
- It is presentational: it is given a `DecisionProblem` with `.exam` and a `shown(step)` that draws the figure, so any exam generator can use it.
- **Studio Lab** (`/studio-lab`, Developing-tools mode) runs it on real Linear Programming exam questions so the look and feel can be judged before anything is wired in.
- The Decision shell's top bar is blue again (the grey hub-style strip is gone).
- The working opens as a pop-up (the whole screen on a phone; working space beside the steps on a tablet or laptop). On a phone the steps are small type with finished steps folded to one line. Its steps are folded to key steps (a line, its test and its shading are one step; a constraint is one step) by `lpCondense.ts`, with an "Every step" switch for the full working.
- Print (question paper, mark scheme, or both) and "Copy link" are wired: a link rebuilds the same question from its seed (`?topic=&level=&seed=`; a stale or invalid link falls back to the menu). The print inputs are built by `examPrintInputs.tsx`, now shared with DecisionShell.
- Print and Copy link now sit behind a "⋯" menu beside the title.
- Studio Formulating (`/studio-formulating`, dev only): Formulating Linear Programmes in the Studio design through `StudioSkill`, which takes the same props as DecisionShell (the tool exports them as `formulatingProps`). It has the tile menu with a level switch, the question card, the working pop-up (shared with the exam page as `WorkingPopup`), a Question Options sheet behind "⋯", and a link that rebuilds the question and its options from a seed. Print and pinned / recent questions are not wired in the skill page yet.
- Not done: only LP exam questions are wired; no pin, saved or recent questions yet (the LP exam tool has no Question Options and its "Practise this" links go nowhere, so neither is offered); phone and tablet have had one pass; the working step needs a proper design pass; the template is not used by any live tool.

Agent: Claude Code
Notes: branch claude/youthful-knuth-ox9aqg.
