# Saved questions and printing
- **Stage:** developing
- **Updated:** 2026-12-19

## Intention
Let a teacher keep an exact question, revisit it and print it with questions from other tools.

## Decisions and rules
- Pinning and printing use the same saved question.
- Named lists can mix tools and stay on the device. Warn the teacher if a tool has changed.
- List every sheet in Worksheets → Printables. Offer it in a tool when students fill in blanks.

## Workflow
1. Check that reopening a pin reproduces the question.
2. For a new printable, register the sheet and list the tools that offer it.
3. Check the finished sheet on paper.

## References
- `docs/reference/shell-extras.md`
- `src/shared/questionKeeper.ts`
- `src/shared/components/PinButton.tsx`

## For agents
Use printables.ts and printableLibrary.ts for sheets. Check seed replay and the saved question fingerprint when changing a generator.
Track open print jobs and real-printer checks in Actions on this playbook’s Project dashboard card.
