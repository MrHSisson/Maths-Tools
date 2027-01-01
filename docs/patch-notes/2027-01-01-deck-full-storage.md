Strand: Maths

## 2027-01-01 — A deck opens when the browser's storage is full

A signed-in device whose storage was full could not store a fetched deck, and the player then said "No such deck" although the shared copy was fine (reproduced in headless Chromium with combining ratios). `src/decks/store.ts` now holds a deck it cannot store in memory for the page. Not done: nothing frees other decks' copies, and offline reopening still needs room on the device.

Branch: `claude/confident-ritchie-4m03hx`. Files: `src/decks/store.ts`, `src/tests/deckSync.test.ts`.

Agent: Claude Code
Notes: Build Log, 2027-01-01 Arcs and sectors deck, and decks with full storage.
