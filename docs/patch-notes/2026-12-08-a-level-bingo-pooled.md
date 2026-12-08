Strand: Maths

## 2026-12-08 — A-Level Bingo: pool from all three decks, menus match Words Bingo (behind Developing-tools mode)

- A-Level Bingo (`/a-level-bingo`, still `enabled: false`) now draws its 25 answers from any mix of the three decks (AS Pure, A2 Pure, Statistics and Mechanics) and either level (AS / A2), instead of one fixed deck. A pooled board takes an even share from each ticked deck, and two questions with the same answer (for example 10 in two decks) never share a board, so a student can never claim an answer that was not asked. Pure data in `ALevelBingoData.ts`.
- Setup now follows the Maths Words Bingo: Home, Question bank and Info along the top; a Topics card (the decks, multi-select), a Level card, "Bingo is…" (line, four corners, full house) and thinking time; one full-width button. The board lets you tap an answer to swap its question for a fresh one before play (like cycling out a word), with New questions, Print, Question bank and Setup along the top. The old answer-key view is replaced by a Question bank (deck tabs, AS/A2 toggles, search, "never on the same board as" notes).
- Share link now carries `packs`, `levels`, `win`, `timer`, `seed` (the old `set` still works). A-Level Vegas is left as it was (dev-gated, unlinked from this work).
- Question bank expanded from 75 to 180: 60 per deck (35 new each), same difficulty and chapters, as variations on existing skills (different numbers, contexts or equations). Every board draws from a much wider pool. Every new numeric answer is re-derived in `src/tests/aLevelBingo.test.ts`. A-Level Vegas reads the same bank, so it gets them too.
- Partial fraction and algebraic division questions now ask for the constants ("Find $A$ and $B$", answer `A=2, B=3`) instead of the whole expression, so the answer no longer gives away the working.
- Second and third games are all new: every question on a started board is remembered on the device (local storage) and left out of later boards, swaps and New questions. Setup shows how many are left out, with "Use every question again" to reset. A shared link still replays its own board.

Agent: Claude Code
Notes: Claude Code — A-Level Bingo pooled decks (not yet in the planner Build Log)
