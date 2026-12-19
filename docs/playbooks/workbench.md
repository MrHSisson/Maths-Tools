# Workbench
- **Stage:** developing
- **Updated:** 2026-12-19

## Intention
A place for Harry and Claude to look at the site's building blocks on their own, away from any one tool: how a print element looks, how the tool shell lays itself out on a phone and a laptop. It is for checking and deciding, not for students.

## Decisions and rules
- The Workbench is a hub (`/workbench`) that links to its viewers; every viewer is Developing-tools only (`enabled: false`, in the Workshop category).
- The viewers are the **ToolShell Lab** (`/toolshell-lab`: the shell in a phone frame and a laptop frame, every mode) and **Print Elements** (`/print-elements`: every print kind on a real printed question).
- A viewer must itself work well on a phone: one thing at a time, scaled to fit, no sideways scrolling.
- A viewer shows the real component, never a copy, so what we check is what ships.
- A new viewer is added to the hub and to the standalone list in `organisation.test.ts`.

## Routines
Checking a change to the shell or to print: open the matching viewer on a preview, look at phone and laptop, then say what you saw in plain words.

## Where to read more
- `src/tools/TeacherTools/ToolShellLab.tsx`, the Print Elements page and the hub in `src/registry.ts` (Workshop category)
- `docs/playbooks/viewports.md`, `docs/playbooks/saved-questions-and-printing.md`

## For agents
- The ToolShell Lab was reworked for phone and laptop on 2026-12-18 (one device frame at a time, scaled to fit, pill controls, a mode dropdown, an all-modes row). The Workbench hub and Print Elements still show their first layout.
- **Actions (to go on this playbook's card in the Project plan; the live plan needs Harry's key, so they are written here until he or a session with the key adds them):**
  - Improve: rework the Workbench hub for the phone (one column, large tap targets, same chrome as the ToolShell Lab). Progression.
  - Improve: rework Print Elements for the phone (one kind at a time, the sample question scaled to the screen, left or centre control as pills, coverage table behind a button). Progression.
  - Improve: give all three viewers one shared look and one shared "device frame" so they match. Progression.
  - Check each reworked viewer at 390×800, 820×1180 and 1366×768 (the viewports rule).
