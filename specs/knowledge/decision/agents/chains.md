# Exam chains and question styles (builder)
Write specs/knowledge/reruns/<TOPIC>/chains.md, then styles.md. Follow RUNBOOK.md section 1 decisions and step 9.
Read specs/knowledge/reruns/MD/chains.md and styles.md for the layout only.
Current-spec questions set the style; legacy adds variations and never changes current wording, order or marks. Exam
questions only. A chain is only what a real question did, with its parts in order and its marks. No general marking
rules, no counts across chains. Marks are guide marks, not exam board backed. Every current entry appears in exactly one
chain; legacy entries join a current chain only when the asks match, otherwise "Legacy-only styles". If two groupings are
reasonable, take the narrower and say so. A chain resting on one question says so. Clashes between current questions go
in "To settle", with a suggestion (no series or year is printed, so "most recent" cannot decide). Entries or parts that
belong mainly to another Decision topic are listed under that topic, not dropped.
Use exam-record-current.md and exam-record-legacy.md to find entries, but view as images every question and scheme page
you use, including legacy scheme pages, and write what each mark is for from the page.
styles.md collates parts that recur across chains, as a loose layer, not rules.
Script-check every part total against the paper and record. Publish both to the reader the way MD's are listed
(api/_knowledgeTopics.ts), run npx vitest run knowledgeReader, node specs/knowledge/check.mjs, git diff --check.
Edit only chains.md, styles.md and api/_knowledgeTopics.ts; another agent is reading the other files.

Also (learned on DA): every row carries every given needed to answer it, including ones set in the stem or an earlier part (and "positive", which vertex, start and finish points).
