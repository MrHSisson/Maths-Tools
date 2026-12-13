Strand: Maths

## 2026-12-13 — Studio Lab: a fresh template for exam questions, outside the Decision shell

- New `src/shared/studio/ExamStudio.tsx`: an exam-question template designed on its own, not patched out of `DecisionShell`. A **way in** (`StudioMenu`: big topic tiles and an AS / A-level choice on one friendly screen) and a **stage** (`StudioQuestion`): no header bar and no footer bar; the problem and its figure are the hero on the left (raised card, dotted figure panel); the parts are a rail of coloured cards on the right, each with its marks and one clear Reveal that opens the answer, the figure with the answer drawn on it, the mark scheme and the working in place; a progress line and "Reveal all"; one round New question button floats over the page.
- It is presentational: it is given a `DecisionProblem` with `.exam` and a `shown(step)` that draws the figure, so any exam generator can use it.
- **Studio Lab** (`/studio-lab`, Developing-tools mode) runs it on real Linear Programming exam questions so the look and feel can be judged before anything is wired in.
- The Decision shell's top bar is blue again (the grey hub-style strip is gone).
- Not done: only LP exam questions are wired; no print, pin, saved questions, URL links or Question Options yet; phone and tablet have had one pass; the working step needs a proper design pass; the template is not used by any live tool.

Agent: Claude Code
Notes: branch claude/youthful-knuth-ox9aqg.
