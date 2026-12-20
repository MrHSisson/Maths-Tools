# Agent handoff
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Resume from a topic record without needing the previous conversation.

## Decisions and rules
- The topic handoff identifies the next actor, scope, source revision, evidence, outstanding findings and stopping point. The review log preserves earlier decisions.
- Use the same identifiers through review, correction and recheck. Retain a reason when declining a proposed correction.

## Workflow
1. Run the handoff command from the repository root. Confirm the topic and revision before starting.
2. Send the generated brief with the private source index. Claude returns a read-only report. Codex records it against the reviewed commit.
3. Update the topic record and progress together. Run the checks and generate the next brief after committing.

## References
- `specs/knowledge/workflow.md`
- `specs/knowledge/methodology.md`
- `specs/knowledge/templates/topic/`
- `specs/knowledge/handoff.mjs`

## For agents
Run node specs/knowledge/handoff.mjs MC for the pilot. Use the templates in the workflow guide. Do not mark a handoff sent or approved on the basis of generating it.
