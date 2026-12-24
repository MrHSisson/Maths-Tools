# Fixer instructions (any round)
Apply every blocker and discrepancy in the named reports in agent-audit/. Check each against its source page first; record any rejection with the reason.
Apply each fix everywhere the same claim appears. For each blocker, check the whole family it belongs to (every method list, definition, representation or chain row of that kind) against all entries and textbook rows.
Update correction-register.md, coverage.md, guide.md and the status line in api/_knowledgeTopics.ts with an honest status. Run node specs/knowledge/check.mjs, git diff --check and npx vitest run knowledgeReader claudeDocs. Commit and push only your own paths.
Finish by listing every changed passage (file and line) so the next check can be limited to them. Those lines must be checked: fixes have introduced blockers.
