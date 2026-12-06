Strand: Maths

## 2026-12-06 — A-Level Bingo (new game, behind Developing-tools mode)

- New classroom game `A-Level Bingo` (`/a-level-bingo`, `src/tools/Interactive/ALevelBingo.tsx`, bank and win checking in `ALevelBingoData.ts`), in a new A-Level category `A-Level Games`, `enabled: false` for now. It plays like Maths Words Bingo: the class sees 25 answers and chooses 9 for a 3×3 grid; the teacher asks the questions one at a time (reveal, skip for now, thinking-time ring, show board, check a line / four corners / full house claim); print sheet; seeded share link.
- 75 hand-authored questions in three sets of 25, each answer different within its set so no board is ambiguous: Set 1 AS Pure; Set 2 A2 Pure (only what the class has covered: proof, functions, transformations, series, partial fractions, general binomial, radians, e^x and ln x, further differentiation and integration; no further trigonometry, trig calculus, differential equations or numerical methods); Set 3 AS Statistics (data, probability, binomial, hypothesis test) and A2 Mechanics (projectiles, variable acceleration, friction, moments, connected particles, forces as vectors). g = 9.8; answers carry no units, the unit is in the question. An Answer key screen lists every question with its answer.
- Every numeric answer is re-derived from the question's own numbers in `src/tests/aLevelBingo.test.ts` (also checked separately with a script, including the binomial critical region and the integrals by Simpson's rule); every question and answer is rendered through KaTeX; answers are distinct within a set. One question was changed after the check showed its answer equalled a number in the question.

Agent: Claude Code
Notes: Claude Code — A-Level Bingo (not yet in the planner Build Log)
