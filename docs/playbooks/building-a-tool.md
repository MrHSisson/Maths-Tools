# Building a tool
- **Stage:** established
- **Updated:** 2026-12-18

## Intention
Turn a ready design brief into a tested tool that works consistently with the rest of the site.

## Decisions and rules
- Build only from a brief marked ready. Follow the Further Maths source checks when relevant.
- Create the tool with the scaffold and register it once.
- Keep its test hook and resolve build errors before pushing.

## Workflow
1. Check the brief and examples, then create the tool from the scaffold.
2. Build the generator and test its answers and options.
3. Check screen layouts, run the build and tests, and record the change.

## References
- `docs/reference/building-a-tool.md`
- `docs/HOW_A_TOOL_IS_BUILT.md`
- `docs/playbooks/a-level-further-maths.md`
- `docs/playbooks/viewports.md`

## For agents
Use npm run new-tool and src/registry.ts. A tool may isolate a prerequisite, a difficult step or a whole assessed skill.
