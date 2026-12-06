Strand: Maths

## 2026-12-06 — Deck folders: move decks by clicking, not only dragging

- Dragging a deck out of Not filed meant scrolling the folder panel while holding the deck, which does not work. Every deck now has a **Move to a folder** button that opens a searchable folder picker (click to choose), and the deck list has tick boxes (and a select-all) with a bar to **Move to…** several decks at once. Dragging still works.
- The folder picker is tidier (title, search with an icon, indented folders with deck counts, the folder's path when searching) and also moves folders. Folder tiles have a handle and one **⋯** menu (rename, move into, earlier, later, delete) instead of a row of cramped controls.
- Arrange by dragging: a folder dropped on the top or bottom edge of another goes before or after it (the middle still puts it inside); in a folder, a **Sort by** menu (My order, date made, last edited, title) and, under My order, decks can be dragged into place in the list or the previews; the order is saved per folder, so it comes back after sorting another way, and a folder you have arranged opens in that order (new folder ops `place` and `orderDecks`; a `position` column on deck filing).
- Selection clears when you open another folder.

Agent: Claude Code
Notes: Build Log block not yet written (planner tools unavailable).
