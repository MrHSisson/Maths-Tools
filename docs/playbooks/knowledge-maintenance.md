# Corrections and maintenance
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Keep verified claims traceable when a source, mapping or interpretation changes.

## Decisions and rules
- Preserve stable identifiers, source versions and prior verdicts. Record replacements and aliases explicitly.
- A changed source reopens dependent extraction and abstraction checks. A change to reasoning alone reopens the affected abstraction.

## Workflow
1. List the changed ranges and follow references to affected evidence, related methods and existing outputs.
2. Suspend reliance on those claims. Compare the previous and replacement evidence, then document corrections or disagreements.
3. Repeat each affected direction with a second reader. Record the new scope and revision before restoring reviewed status.

## References
- `specs/knowledge/decision/RUNBOOK.md`
- `specs/knowledge/methodology.md`

## For agents
Keep private snapshots distinguishable. A replacement file with the same name needs a fresh revision or fingerprint.
