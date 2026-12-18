# Smart Progressor
- **Stage:** developing
- **Updated:** 2026-12-18

## Intention
Arrange worksheet questions from easier to harder while keeping a useful mix of question types.

## Decisions and rules
- Judge the difficulty of the generated question itself.
- Keep the mix reasonably balanced even on short worksheets.
- Recheck difficulty after a generator changes.

## Workflow
1. Describe what makes an example more difficult.
2. Use the calibration kit to check a sample of 30 questions.
3. Inspect the order and variety on a short worksheet.

## References
- `docs/reference/options-and-calibration.md`
- `docs/calibration/`
- `docs/playbooks/question-options-selector.md`

## For agents
Keep the existing ordering mechanism during rollout. Check individual tools against their rubrics.
