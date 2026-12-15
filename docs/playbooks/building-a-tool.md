# Building a tool
- **Stage:** established
- **Updated:** 2026-12-15

## Intention
Every tool is built the same way from a ready brief, so a new one looks and behaves like the rest.

## Decisions and rules
- Only a brief marked ready gets built.
- A brief for a Decision or Mechanics tool names the textbook chapters it came from; if none were read, read them first (`specs/sources.md`).
- A tool is started from the scaffold command, never by hand.
- Tools register in one place and never edit the landing page.
- Every tool keeps its test hook, so the checks find it.
- Zero build errors before a push.
- A tool can teach a skill an exam asks for on its own, a hard step practised in isolation, or a building block that only appears inside a bigger skill.

## Routines
**New tool:** scaffold it, write the generator, check on three sizes, add tests, add the patch note.

## Where to read more
- `docs/reference/building-a-tool.md`, `docs/HOW_A_TOOL_IS_BUILT.md`

## For agents
- Scaffold: `npm run new-tool -- --name "..." --category <Folder> --path /url --description "..."`. Registry: `src/registry.ts`. Test hook: `export const __test = { TOOL_CONFIG, generateQuestion }`.
