# Further Mechanics
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Help students choose and apply the right mechanics model for each problem.

## Decisions and rules
- Keep AS and full A-Level requirements distinct.
- A chapter can have several tools. For example, MC covers Work Done, Energy, Power and Elastic Strings.
- Check each generated answer independently before release.

## Workflow
1. Check the chapter and specification points using the parent playbook.
2. Match the method to the appropriate tool. Check assumptions, diagrams, units and answers.
3. Record tool and flashcard coverage separately as each becomes available.

## References
- `docs/playbooks/a-level-further-maths.md`
- `specs/exam/spec/aqa-mechanics.md`
- `specs/further-mechanics-mc.md`
- `docs/architecture/MECHANICS_DIAGRAMS_PLAN.md`

## For agents
Use src/tools/FurtherMechanics/mechanicsSpec.ts for the chapter map. Keep unfinished chapters in Developing tools.
