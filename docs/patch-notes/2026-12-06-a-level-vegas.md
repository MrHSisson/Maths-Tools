Strand: Maths

## 2026-12-06 — A-Level Vegas (new game, behind Developing-tools mode)

- New classroom revision game `A-Level Vegas` (`/a-level-vegas`, `src/tools/Interactive/ALevelVegas.tsx`; question bank and betting rules in `ALevelVegasData.ts`), in a new A-Level category `A-Level Games`, `enabled: false` for now. A-Level Bingo (`/a-level-bingo`, `ALevelBingo.tsx`, also `enabled: false`) stays alongside it as a backup: students pick 9 of 25 answers and the teacher asks the questions. Both games read one shared question bank, `ALevelQuestions.ts`, so a fixed question fixes both.
- How it plays: each group starts with a pot (£20, £50 or £100); each round shows only the topic, the groups choose a stake (smallest to biggest stake, never more than the pot) and then the question is shown; the answer is revealed and each group is marked right (stake added) or wrong (stake lost); the last question can be all-in (stake up to the whole pot). Standings and winnings at the end, with confetti. Setup: set (Set 1 AS Pure, Set 2 A2 Pure, Set 3 Statistics & Mechanics, or all mixed), 8 to 20 questions, 2 to 8 named groups, the pot and the stake limits. Share link with `?set=&n=&groups=&start=&min=&max=&allin=&seed=`.
- Styled after the Maths Vegas sample slides: black screen, neon yellow topic and "Answer:" labels, white question text, a gold bulb-lit marquee frame, gold buttons, the slide-1 rules on the title card (live from the settings), and stakes shown as casino chips in each group's colour. The look is self-contained in the tool (`av-` classes), so the rest of the site is unchanged.
- 75 hand-authored questions in three sets of 25, each answer different within its set, kept to what the class has covered (Set 2 has no further trigonometry, trig calculus, differential equations or numerical methods) and light in tone. g = 9.8; answers carry no units, the unit is in the question. Every numeric answer is re-derived in `src/tests/aLevelVegas.test.ts`, which also tests the betting rules, including the worked example from the Maths Vegas sample slides.

Agent: Claude Code
Notes: Claude Code — A-Level Vegas (not yet in the planner Build Log)
