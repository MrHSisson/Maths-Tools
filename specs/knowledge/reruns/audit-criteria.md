# Audit criteria for the roadmap-and-catalogues pattern

Used to audit a topic's Layer 2 rerun. First topic to audit: MC (`specs/knowledge/reruns/MC/`, commit `21add387` or later on `claude/lucid-newton-iazkac`). The same criteria apply to every later topic.

## 1. Scope of the pattern

**Purpose.** Consolidate the actual resources a student learns from (three textbook series and the exam papers with schemes and reports) so that, when a tool is built, Harry can ask "what do the textbooks say, where do they start, how is it examined, where do students go wrong" and get a sourced answer without reading four sources again.

**In scope, per topic folder:**
- `roadmap.md`: a readable conglomerate textbook and roadmap: ideas in the order students meet them, definitions and formulas with variants, how the topic is examined, how students go wrong, boundaries with other topics.
- `catalogues.md`: the lookup layer: per-book starting points and sequence; vocabulary; formulas and variants; question styles in worked examples and exercises; exam chains counted across every entry; errors and pitfalls from reports and the books' own warnings; the maths being asked, including printed defects; limits.
- Evidence files: `exam-record.md` (every entry solved from print), `coverage.md`, `s-register.md` where it exists, and `correction-register.md`.

**Out of scope (must not appear):** generator families, parameter ranges or constraints, build rules, "safe to use for" labels, textbook exercises written by us, tool or lesson design, any claim of independent approval or generator readiness.

**Allowed but labelled:** my grouping (K-steps, chain families, S-to-step mapping) marked as judgement "(J)". A grouping must never be presented as a printed fact.

## 2. Criteria (pass / fail / cannot tell, each with evidence)

**A. Extraction accuracy**
- A1 Counts: every count in the docs (entries, exercises per set, marks, family sizes, step tallies) recomputes from the files. Recount, do not sample.
- A2 Locators: the question and scheme pages in `exam-record.md` and book pages in the catalogues are right. Check all 138 entries against the packs, with run-on pages.
- A3 Solutions: re-solve a set of entries chosen by you (not the author's), including every entry the author did not previously have checked. State which entries you solved and which you did not.
- A4 Printed values: formulas, numbers and wording attributed to a page match that page's image, not only the text layer.

**B. Citation discipline**
- B1 Every statement in the roadmap and catalogues either cites a page, entry or catalogue ID, or is marked (J). List any that do neither.
- B2 Every cited page or entry supports the statement. Check all error rows (E1–E83) against their report pages, not a sample.
- B3 "Codex image audit" items are marked as taken from the earlier audit, and no new content is passed off as viewed.

**C. Claim discipline**
- C1 No universal rule, "always", "most", "usually", "commonly lost" or similar unless a denominator is shown and recounts.
- C2 No generalisation beyond the entries named; check each "all", "only", "never" against the data.
- C3 Counts and distributions (families, steps, papers) are labelled as counts of my classification.
- C4 Judgement and fact are separated.

**D. Mathematical accuracy**
- D1 Every formula and variant in the formulas catalogue is correct, including conditions (slack string, compression, sign, friction distance, units).
- D2 Printed defects listed are real; any defect you find that is not listed is reported.
- D3 Nothing in the roadmap contradicts the catalogues or the sources.

**E. Completeness**
- E1 All sources covered: every exercise set, every worked example type, every exam entry and every examiner report page. State what was not covered.
- E2 No meaningful variation in the sources (task type, context, representation, level boundary) is missing from the chain families or question styles.
- E3 Boundaries with other topics are stated and match the entries.

**F. Fitness for the stated purpose** (the usability test)
Using only the topic folder, answer without opening the sources:
1. Where does each textbook start, and in what order do they cover the topic?
2. What are the typical exam chains, with counts across all entries?
3. What formulas and variants are used, and where are they printed?
4. What is the key vocabulary, with sources?
5. What are the common errors, with where they are printed?
Report which of the five can be answered, which only partly, and what is missing or misleading.

**G. Process honesty**
- G1 Status lines say self-checked, not independently approved.
- G2 The correction register matches the earlier audit findings one for one; each "Fixed" row is fixed in the files.
- G3 Limits sections state what was not checked. Report anything the files imply was checked but was not.

## 3. Rules for the auditor

- Do not sample where the criterion says "all". If you must stop, log exactly what is unread and keep the verdict no wider than your coverage.
- Solve before reading the author's answer where you can.
- Use the page images for anything the text layer might lose.
- Do not edit the audited files. Put findings in `<topic>/audit-findings.md` on your own branch.

## 4. Output

For each criterion: pass, fail or cannot tell, with the evidence. A findings table: location | finding | severity (wrong / unsupported / missing / minor) | suggested action. A final verdict: **accept**, **accept with listed corrections**, or **return for correction**. List the entries solved, the pages viewed and what was left unchecked.

## Addendum, 22 Dec 2026: authority and severity (by effect on deployment)

**Authority.** The standard is the AQA specification, the exam papers, mark schemes and reports, and the three textbook series, at A-level Further Maths. A statement is right if those sources say it that way or it follows from what they say. A stricter physical or university-level condition that none of the sources states is, at most, a note. It is never a failure.

**Severity is judged by what the finding would do when someone builds from this folder** (writes a question, a tool, a lesson or a revision card). Grade every finding:
- **Blocker:** it would change what gets built or what a built question is allowed to ask. Examples: a rule or formula with a missing or wrong condition; a method, scope or boundary that the sources do not support (what is in or out of A level); a chain or family that misdescribes how a topic is examined so that a generator would be shaped wrongly; a whole source type or topic area left unread. A blocker is repeated everywhere the rule is used.
- **Discrepancy:** it is wrong or incomplete but nothing built from the folder would change. It stays inside one line and is fixed there. Examples: a single number slip in a record row or a printed defect noted (9.6 for 9.8); a mark split or credit code; a locator, page range or chapter order that does not alter what the topic contains; a report attribution; wording, labels, counts qualifiers, anchors; a missing detail on one question's response or diagram that the topic-level description already covers.

**Verdict.**
- Any blocker: **return for correction**, listing blockers only.
- No blockers: **accept**. Discrepancies are logged in the correction register, fixed in a later tidy-up and never reopen the topic or send it back for a fresh audit.
- A pattern of discrepancies counts as one blocker only if it is systematic enough to change what would be built (for example, every locator in one source being wrong so that nothing can be traced).

An auditor reports blockers and discrepancies in two separate lists, with the blocker list first.
