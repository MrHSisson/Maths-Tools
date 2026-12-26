# Independent verification
- **Stage:** developing
- **Updated:** 2026-12-20

## Intention
Show what was checked, by whom, against which revision and with what limits.

## Decisions and rules
- Codex authors and self-checks. Claude independently reads the print and returns findings without editing. Separate verdicts are required for extraction and abstraction.
- Inaccessible images stay open. A sample supports only its named scope. Checksums detect edits but cannot judge meaning.

## Workflow
1. For 1b check original to extract for omissions and extract to original for unsupported or altered readings.
2. For 2 derive each method blind. Check extraction to abstraction for lost distinctions and abstraction to extraction for unsupported claims.
3. Return exact ranges, exclusions and findings. Codex corrects with evidence. Claude rechecks changes and related cases before sign-off.

## References
- `specs/knowledge/decision/RUNBOOK.md`
- `specs/knowledge/methodology.md`

## For agents
Record images viewed separately for each reader. Distinguish source defects, OCR defects and mapping errors. A known exclusion must remain visible on reuse.
