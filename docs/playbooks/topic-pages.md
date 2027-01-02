# Topic pages

- **Stage:** active
- **Updated:** 2027-01-02
- **Next:** Audit Networks on /audit: its nine areas, sheet, Terms and Takeaways.

## Intention

Give a student a whole topic in one place: the overview, worked pages, key words and flashcards, all checked before anyone sees them.

## Decisions and rules

- A topic has nine areas round its name. Each area opens a worked page, and the topic prints on one A4 sheet.
- Nothing leaves Developing-tools mode until every item for the topic is marked done on the audit page and Harry says to publish. A mark does not publish anything by itself.
- Each item is checked on laptop and phone. Its calls include whether the maths and wording are right.
- Numbers are recomputed by a test. A draft checked only by its author is not presented as finished.
- Pictures use the site's own drawings (networks and tables as in the tools, mechanics diagrams for mechanics).
- Key words and flashcards sit together in the third tab, with a switch between them. There is no fifth tab.
- The two are related but not the same list. Each has its own entries; something may be in one, the other or both. Both come from the knowledge records, and shared wording matches.
- The third tab is called **Terms & Takeaways** (**Terms** on a phone). The switch inside holds the glossary (Terms) and the flip cards (Takeaways). Networks has the first draft, in Developing-tools mode.

## Workflow

1. Add the audit list for the topic (done for any topic with an overview).
2. Build the topic page and its key words from the knowledge record.
3. Check it separately from the build: numbers, coverage against the record, wording against the sources. Ask Harry before a check that costs extra usage.
4. Harry audits it on laptop and phone.
5. Fix what the notes say. Publish only when Harry asks.
6. Order: Networks first, to settle the shape; then Momentum; then the other Mechanics topics, then Decision. Build no more than three topics ahead of the audit.

## References

- `src/shared/revision/topic/`
- `src/audit/`
- `specs/knowledge/reruns/`
- `specs/flashcards/further-mechanics-mc.md`

## For agents

A topic is a content file (`DB.ts`, `MB.ts`), a worked-steps file, a picture component and a one-line worked page. Add it to `TOPICS` in `src/audit/menu.ts` so it can be audited. The open area is the `area` part of the address (`sheet` for the printed sheet). Terms and cards are in `DB.terms.ts`, shown by `TermsTab.tsx`; a topic with them sets `terms` in `TOPICS`. Older single-page drafts in `src/shared/revision/glances/` hold word and clue lists to start the key words from. Audit marks are kept by `/api/audit` under `topic-<part>/<area>`.
