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

## Workflow
1. Open the relevant viewer on the preview.
2. Check phone and laptop layouts.
3. Record what changed and any faults.

## References
- `src/tools/TeacherTools/ToolShellLab.tsx`
- `src/registry.ts`
- `docs/playbooks/viewports.md`
- `docs/playbooks/saved-questions-and-printing.md`

## For agents
- The ToolShell Lab was reworked for phone and laptop on 2026-12-18 (one device frame at a time, scaled to fit, pill controls, a mode dropdown, an all-modes row). The Workbench hub and Print Elements still show their first layout.
- **Actions** (rework the hub and Print Elements for the phone, one shared look, and the viewport check) are on this playbook's card in the Project dashboard.
