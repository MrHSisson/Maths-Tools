# Studio migration
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Move Decision Maths and Further Mechanics tools to Studio while preserving what teachers can already do.

## Decisions and rules
- Keep the generator, working and question options intact during the move.
- Keep the original available until Harry approves the switch. Use Developing tools for the Studio preview.
- Move in small batches. Record any gaps before switching.

## Workflow
1. Connect the existing tool to Studio and add its preview to the hub.
2. Compare working, options, printing, saved questions and interactive features with the original.
3. Check phone, tablet and laptop. Update the migration table and patch notes.

## References
- `docs/architecture/DECISION_SHELL_PLAN.md`
- `docs/GLOSSARY.md`
- `docs/playbooks/viewports.md`

## For agents
Keep the Studio map in each hub and onStudio in src/projectPlan/catalogue.ts aligned. Separate migration work from later design changes.
Review pictures and working layouts in both views with the screen preview (`/preview`); the options are named in `docs/reference/layouts.md`.
