# Saved questions and printing
- **Stage:** developing
- **Updated:** 2026-12-19

## Intention
A teacher can keep a question to come back to, put it in a named list, and print it. Keeping and printing are one idea.

## Decisions and rules
- One Pin button keeps a question; the same list is what the print basket prints.
- Lists are named, can mix tools, and are kept on the device.
- Opening a saved question opens its tool with that exact question.
- If a tool has changed since saving, the list says so.
- A print sheet is a function in `printables.ts`, offered in a tool's menu only where students fill in a blank.
- Every sheet is also listed on the Printables page (`/printables`, Classroom tab, `printableLibrary.ts`); a sheet that belongs to no tool lives only there.

## Routines
Adding a printable sheet: write it in `printables.ts`, add one line to `printableLibrary.ts` (group, plain sentence, tools that also offer it), then check it on a real printer.

## Where to read more
- `docs/reference/shell-extras.md`
- `src/shared/questionKeeper.ts`, `src/shared/components/PinButton.tsx`

## For agents
- Pinned questions are saved recipes (30 at most) with a fingerprint; every generator rebuilds the same question from the same seed (`seedReplay.test.ts`, R45).
- Print basket: `src/shared/decision/usePrintBasket.tsx`. Lists: `savedLists.ts`. Picking a question from another tool uses `?pick=`.
- **Open print jobs (to go on this playbook's card in the Project plan as Actions; the live plan needs Harry's key, so they are written here until they are added):**
  - Practice sheets: size the working space for each question by what it needs (a tableau or a table needs more room than a one-line answer), instead of one fixed gap. Fix.
  - Practice sheets: an optional worked-solution block under each question, switched on in the print menu, off by default. Progression.
  - Tableau questions: a "Write your tableau here" caption above the empty space on the question page. Progression.
  - Critical Path: give it a proper print frame on the same Exampro layout as the other exam pages (network, then the answer lines). Progression.
  - `.skillfig` kinds: finish the print kinds for skill figures so each one sits correctly (left or centre, text-width tables); check each on the Print Elements page. Progression.
  - Check each of these on a real printer, not only on screen.

**From `saved-questions.md`**

**Intention (older notes)**
Named lists of questions a teacher wants to come back to, held across lessons and able to mix tools, with printing as something a saved question can do rather than a separate place. Today there are two overlapping ideas: **pinned** questions (any tool, memory only: gone on reload, five at most) and the **print basket** (Decision tools with a printable sheet, kept on the device, thirty at most, printable and shareable by link). Both are "keep this so I can come back to it". The basket's idea is the better one: a saved question is a recipe (sub-tool, level, options, seed) and is rebuilt from it, so it survives a reload and goes in a link. Pins should work the same way.

**Progress (older notes)**
- 2026-11-09: **one control.** Pin and print basket are one joined split control in both shells (`PinButton`): the main half pins, the attached chevron opens a panel with Pin / Add to print basket / Open print basket and the Recent and Pinned lists. The basket's own dialog and the burger menu's list are unchanged.
- 2026-11-09: **seed audit.** Every generator now rebuilds the same question from the same seed (Maths shell, Decision tools); `FileSizes` and `NonLinearSimEq` level 3 had "don't repeat" memory at module level and were fixed. `src/tests/seedReplay.test.ts` guards it and rule R45 records it.

- 2026-11-09: **one saved list.** Pins are now saved recipes kept on the device (30 at most), the very list the Decision print basket prints, in both shells. Each saved question carries a fingerprint, and a restore that no longer matches says the tool has changed. A saved question with no print sheet stays in the list, marked, and is left out of a print. Recent is still memory only.
- 2026-11-09: **named lists that mix tools.** Saved questions live in site-wide named lists (`savedLists.ts`: new, rename, delete, switch; always one called Saved); each question remembers its tool page, a question from another tool shows with that tool's name and picking it opens that tool with the question restored (`?pick=`); a page's old basket joins the open list on first load. Printing still works only for the tool you are on.

**Next steps (older notes)**
- Check it with a class over a few weeks (saved questions held across lessons; does a changed generator warn as it should?).
- Printing for Maths tools (only Critical Path has a printable sheet today); until then a Maths question can be saved and reloaded but not printed.
- Printing a mixed list (the print layouts live in the tool pages, so only this tool's questions print today).
- A link that carries a whole list across tools and devices (today's link carries one tool's questions).

**Where to read more (older notes)**
`docs/reference/shell-extras.md` (recent and pinned questions; print basket), `src/shared/questionKeeper.ts`, `src/shared/components/PinButton.tsx`, `src/shared/decision/usePrintBasket.tsx`, `src/shared/seededGenerate.ts`, `src/tests/seedReplay.test.ts`.
