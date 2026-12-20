# Lesson decks
- **Stage:** developing
- **Updated:** 2026-12-19

## Intention
Build editable lessons around the teaching sequence Harry chooses.

## Decisions and rules
- The shared deck is the master. Preserve Harry’s edits and keep the repo backup in sync.
- Folders organise decks without changing them. A deck can appear in several folders.
- Phones preview decks. Editing is for tablets and laptops.
- Use at least five fixed questions per practice slide. Match the tool’s working and avoid three consecutive Depth slides.

## Workflow
1. Start from Harry’s lesson plan and agree one matching example.
2. Record the teaching move and slide range. Build the draft using shared components.
3. Run the lesson checks, inspect slide states and both worksheet copies, then report exceptions.

## References
- `docs/LESSON.md`
- `docs/reference/decks.md`
- `docs/design/DECK_BUILD_CHECKLIST.md`
- `docs/playbooks/pictures.md`
- `docs/playbooks/depth.md`

## For agents
Follow the shared deck editing procedure in AGENTS.md. Pull before editing, preserve the base version and check for concurrent changes before pushing.
The Indices and Rounding lesson pilots remain development-only. The Teach tab was removed. Check skill slides in the slide player.
