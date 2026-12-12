# Game Theory (zero-sum games) — Decision Maths rewrite

**Status:** ready for increment 1 (Harry approved 2026-12-10: A/B naming with a few named pairs, two tools, whole-lesson decks and the exam corpus pass left to later). Increments 2–5 are designed here but each gets its own brief first. This brief designs the whole Game Theory family and specifies **increment 1** in full: the shared game library and the two pure-strategy tools (Pay-off Matrices, Play-Safe and Stability). Later increments (Dominance, Mixed Strategies, Games as Linear Programmes) get their own briefs, written after increment 1 is reviewed.

**Why a rewrite.** The existing hidden tool `src/tools/Decision/MixedStrategies.tsx` (`enabled: false`) builds every question from a pre-solved 2×2 and pads it, so it can never produce a stable game, never teaches play-safe / saddle points, always has the same one-dominated-row-one-dominated-column shape, treats Colin's strategy as a toggle, uses Rose/Colin where the textbook uses A/B, and has the maths tangled into the tool file. It stays untouched (and hidden) until the family below replaces it; it is then retired in the Mixed Strategies increment.

**Sources.** Textbook Chapter 6 (Game theory for zero-sum games), Chapter 14 (Linear programming and game theory 1, §14.2 onward) and Chapter 30 (Linear programming and game theory 2, §30.2), all in Harry's private Drive (`specs/sources.md`); never commit them. Only the maths, the conventions and the question shapes are taken from them; every example below is a paraphrase or a fresh number set. AQA 7366/7367 section **DF**: DF1–DF5 are AS and A-level, **DF6 is A-level only**.

---

## 1. The family (decided shape)

| Tool (id) | Covers | Tabs (one skill each) | Increment |
|---|---|---|---|
| **Pay-off Matrices** (`game-payoffs`) | DF1 | Read a table (3 levels) · Build a table (2 levels; includes the other player's table) | **1** |
| **Play-Safe and Stability** (`game-playsafe`) | DF2, DF3 | Play-safe strategies (2 levels) · Stable or not (3 levels; includes the value) | **1** |
| **Dominance** (`game-dominance`) | DF4 | Find dominated lines (2) · Reduce a game (2) · Range of values (3) | 2 |
| **Mixed Strategies** (`game-mixed`) | DF5 | 2×2 (algebra) · 2×n and n×2 (graph) · The other player's strategy · Reduce then solve | 3 (replaces `mixed-strategies`) |
| **Games as Linear Programmes** (`game-lp`) | DF6 (A-level) | Add a constant · Formulate · Slack equations and tableau · Read a final tableau | 4; solving to the optimum hands over to the existing Simplex tool |
| **Game Theory Exam Questions** (`game-exam`) | all | Multi-part, mark-scheme style chains (as `cpa-exam`) | 5 |

All are Decision tools on `DecisionShell` (not ToolShell), built like the Critical Path split: one shared library in `src/shared/decision/`, several thin tools choosing their tabs (`docs/architecture/DECISION_SHELL_PLAN.md`, `src/tools/Decision/CpaTimes.tsx` + `cpaHomes.ts` as the pattern). Each goes live only when Harry says so (`enabled: false` first; the Project plan card carries its Fixes and Progressions).

## 2. Conventions every game tool follows (decided; the old tool broke these)

- **Players are A and B** (strategies `A₁, A₂…` / `B₁, B₂…`), matching the textbook and the exam papers. A is the **row player**, B the **column player**. Context questions may name the players (a pool of two-name pairs, the row player named first) but the matrix labels stay A/B unless the question gives its own labels (e.g. Rock/Paper/Scissors, strategy names), in which case those labels are used throughout.
- **The matrix always shows A's pay-offs** (a positive entry is a gain to A and an equal loss to B) **unless a question explicitly says the table shows B's pay-offs** (an option, below). A maximises, B minimises.
- A **stable solution** (saddle point) exists iff **maximin = minimax**, i.e. maximum of row minima = minimum of column maxima. The common value is the **value of the game**. A game can have more than one saddle cell.
- **Play-safe strategy**: A's is the row (or rows, on a tie) whose minimum is greatest (maximin); B's is the column (or columns) whose maximum is least (minimax). On a tie, list all of them.
- Pay-offs are whole numbers, never all of one sign (a one-signed game is degenerate in context), and kept in a small range so a table fits a phone (see §3.2).

## 3. Shared library (increment 1, built first, tested first)

### 3.1 Maths and solvers — `src/shared/decision/game.ts` (+ `gameSolve.ts`, `gameGenerate.ts`)

- `GameMatrix` = `number[][]` plus labels (`rowLabels`, `colLabels`), an optional `perspective: "A" | "B"` and optional context text.
- `analysePure(M)` → `{ rowMins, colMaxs, maximin, minimax, aPlaySafe: number[], bPlaySafe: number[], saddleCells: [i,j][], stable: boolean, value?: number }`.
- `negateTranspose(M)` (B's pay-off matrix from A's; B is then the row player).
- `fromSharedTotal(M, total)` (A's share of a constant total, e.g. a % market share: entry − total/2 gives a zero-sum A-gain).
- Reserved for later increments but designed for now so the data model does not change: `dominates(M, i, k, "row"|"col", strict)`, `reduceByDominance(M)` (returns the steps), `solve2x2`, `lowerEnvelope`, `toLP(M, constant)`.
- **Independent reference** (`referenceGame` in `gameReference.ts`, in the style of `referenceCpa`): checks every cell for "least in its row and greatest in its column" by brute force. It shares no code with `analysePure`. CI compares the two on every generated question and on a large random sweep.
- **R45 / seeded replay:** every draw goes through `Math.random`, no module-level state, so a seed rebuilds a question (`seedReplay.test.ts` discovers a tool via its `__seed` export, as `CpaTimes` does).

### 3.2 The picture — a new representation `PayoffView` (`representations/PayoffView.tsx`)

One renderer for every game tool, built on the existing `MatrixView` conventions (embeddable, expandable, print through the Decision print templates, phone / tablet / laptop sized by `useLayoutMode()`):

- Top banner **B**, side banner **A**, strategy labels as subscripted `A₁ … B₁ …` (or the question's own labels), the corner left open, exactly like the textbook table.
- Optional **Row minimum** column and **Column maximum** row, with the **max of row minima** (← max) and **min of column maxima** (↑ min) marked.
- Cell states from the step: `highlight`, `saddle` (ringed), `struck` (for dominance later), `muted`. Row and column states (`struck`, `outlined`).
- Entries use a true minus sign; entries may be fractions in later increments (the Frac helpers in `MixedStrategies.tsx` move into `game.ts`).
- Sizes: up to 5×5 at laptop, 4×4 comfortably on a 390px phone (cell text never below 14px; scroll is a failure). Entries −9…12, at most two digits plus sign.
- Registered in the Decision representation library and listed in `DECISION_SHELL_PLAN.md`.

### 3.3 Working

One `SolveStep` per board move (`DECISION_SHELL_PLAN.md`, step wording: ≤ 12 words, one decision, never restate the diagram). Glossary terms (`glossary.tsx`): *pay-off matrix*, *zero-sum*, *play-safe*, *maximin*, *minimax*, *stable solution*, *saddle point*, *value of the game*, each added with a definition and used (`glossary.test.ts` fails on an unused term).

---

## 4. Increment 1, tool A — Pay-off Matrices (`game-payoffs`, DF1)

| Field | Value |
|---|---|
| Tool name | Pay-off Matrices |
| Id / path | `game-payoffs` / `/game-payoffs` |
| Hub / category | `decision-overview` (Decision Maths, subject A-Level) |
| Card description | Read a pay-off table, build one from a situation (including turning a shared total into a zero-sum game) and write the other player's table. |
| Defaults | standard; Decision shell defaults apply |

**Pedagogical intent.** After this, a student can say what any entry means, say who gains, and construct a correct zero-sum table from a rule or a context. It comes first because every later game skill reads a table.

### 4.1 Tabs

| Key | Tab | Question (instruction line) | Answer |
|---|---|---|---|
| `gtRead` | Read a table | A table is shown with a short question about it. | a number plus who gains, or a strategy |
| `gtBuild` | Build a table | A situation with rules, or a table of shares / two tables, is given. "Write down the pay-off matrix for A." | the matrix (checked cell by cell) |
| `gtOther` | The other player's table | A's matrix is given. "Write down the pay-off matrix for B." | the matrix (B as the row player: negate and transpose) |

### 4.2 Question options (QO)

Apply R19–R26 and R40 (every option carries an `info`; labels in the shared vocabulary; "Ask for", "Answer Format"):

- `gtRead`: **Ask for** (multiSelect, ≥ 1 active): *Result of a choice pair* (default on) · *A's best reply* · *B's best reply* · *Guaranteed minimum* (L2+). **Size** (exclusive pool, one default): 2×2 · 2×3 · 3×3 · 3×4 (levels bound the available sizes).
- `gtBuild`: **Situation** (multiSelect pool, which templates may appear): *Number game* (A and B each choose a number and a rule scores it) · *Market share* (shares of a fixed total, converted to a zero-sum gain) · *Cyclic game* (rock-paper-scissors-style, any 3 or 4 cycle) · *Points table* (a context with win/draw/lose scores) — all default on. **Table given** (switch, L2+): *both players' tables given* (A's gain and B's gain, constant total) instead of A's only.
- `gtOther`: **Layout of the given table** (exclusive): *A's table given* (default) · *B's pay-offs given, write A's* (L3).
- Per-level differences: sizes follow §4.3; the differentiated worksheet seeds each column from its level's defaults.

### 4.3 Levels

**Level 1** — confidence: 2×2 (occasionally 2×3). Entries −5…9, mixed signs. `gtRead`: one choice pair, answer is a number and "A gains 5" / "A loses 1 (B gains 1)". `gtBuild`: a plain number game or a 2×2 share table with an obvious total of 100 (or 10). `gtOther`: 2×2 only.

**Level 2** — standard: 3×3 and 3×4. `gtRead` adds "A's best reply to B₁" and "the guaranteed minimum for A₂". `gtBuild`: 3-strategy cyclic game; two tables with constant total; a context with five scores. `gtOther`: 3×3, 3×4.

**Level 3** — stretch: up to 4×4, named players, B's table given. `gtRead`: "Which of A's strategies guarantees at least −1?" `gtBuild`: scenario text where the zero-sum conversion is part of the work (value of an outcome minus a shared baseline) and the scoring has one trap (a draw scores 0 for both). `gtOther`: from B's perspective back to A's.

**Constraints (all levels).** The displayed table is internally consistent (zero-sum: B's entry is exactly the negative of A's wherever both are shown, or both entries sum to the stated constant total). Entry range as above; at least one entry of each sign; no two identical rows or identical columns at L1 (they can occur at L2+ because they set up dominance later, but not as the point of the question). The answer is always definite and unique.

**Misconceptions targeted.** Reading the table as the column player's gain (entry 5 "B gains 5"): every `gtRead` item has A and B's outcomes opposite in sign, so the wrong reading is visibly wrong. Not negating when switching player; negating without transposing (the generated B-matrix is never symmetric, so negate-only gives a different matrix). Forgetting to subtract the baseline when converting a share table.

### 4.4 Worked-example script (per tab, one typical question each)

**`gtRead`, `[[−3, 5], [3, −1]]`, "A plays A₁, B plays B₂":**
1. Find the cell — highlight row A₁, column B₂.
2. Read it: `5`.
3. Answer: "A gains 5 (B loses 5)."

**`gtBuild`, two shops share a market, A's share: `A₁B₁ 60, A₁B₂ 30, A₂B₁ 40, A₂B₂ 50` (percent):**
1. State the baseline: equal shares are 50, so a zero-sum gain is share − 50.
2. Convert each cell: 10, −20, −10, 0.
3. Answer: `[[10, −20], [−10, 0]]`.

**`gtOther`, A's matrix `[[−4, 9, −1], [3, 4, 4], [3, 5, 5]]`, "write B's pay-off matrix":**
1. B's pay-offs are the negatives of A's.
2. B's strategies become the rows: transpose.
3. Answer: `[[4, −3, −3], [−9, −4, −5], [1, −4, −5]]`.

### 4.5 Acceptance set (correctness reference)

| Level | Tab | Question | Answer |
|---|---|---|---|
| 1 | Read | `[[−3, 5], [3, −1]]`, A₂ vs B₂ | A loses 1 (B gains 1) |
| 1 | Read | same, A₁ vs B₂ | A gains 5 (B loses 5) |
| 1 | Build | shares `[[60, 30], [40, 50]]` of a total of 100 | `[[10, −20], [−10, 0]]` |
| 1 | Other | `[[2, −1], [−3, 4]]` | `[[−2, 3], [1, −4]]` |
| 2 | Read | `[[0, −1, −1], [−1, 0, 1], [−2, 1, 2]]`, A's best reply to B₃ | A₃ (pay-off 2) |
| 2 | Build | rock–paper–scissors, win 1, draw 0, loss −1, A listing R, P, S | `[[0, −1, 1], [1, 0, −1], [−1, 1, 0]]` |
| 2 | Other | `[[1, −1, 0], [0, 2, 1], [1, 1, −1]]` | `[[−1, 0, −1], [1, −2, −1], [0, −1, 1]]` |
| 3 | Read | `[[−4, 9, −1], [3, 4, 4], [3, 5, 5]]`, "which of A's strategies guarantee at least 3?" | A₂ and A₃ |
| 3 | Build | named players, a two-table game with constant total 10 | the zero-sum matrix with baseline 5 |
| 3 | Other | `[[−4, 9, −1], [3, 4, 4], [3, 5, 5]]` | `[[4, −3, −3], [−9, −4, −5], [1, −4, −5]]` |

(Generated questions use fresh numbers within the ranges; the acceptance set pins the shapes and the answers.)

### 4.6 Uniqueness

The key encodes: tab, size, every entry (the full matrix), perspective, situation template, and the asked cell / reply. Pool-size check: at L1 the 2×2 range of 15 values per entry gives far more than 24 distinct questions; `recentQuestions.test.ts` (30-question worksheet at default options) must pass at every level.

---

## 5. Increment 1, tool B — Play-Safe and Stability (`game-playsafe`, DF2 and DF3)

| Field | Value |
|---|---|
| Tool name | Play-Safe and Stability |
| Id / path | `game-playsafe` / `/game-playsafe` |
| Hub / category | `decision-overview` |
| Card description | Find each player's play-safe strategy, decide whether a game has a stable solution and find its value — with the row minima and column maxima built up step by step. |
| Defaults | standard |

**Pedagogical intent.** Students find maximin and minimax confidently, state whether a game is stable by comparing them, and give the value. It leads straight into dominance and mixed strategies: an unstable game is the signal that mixing is needed.

### 5.1 Tabs

| Key | Tab | Question | Answer |
|---|---|---|---|
| `gtPlaySafe` | Play-safe strategies | "Find the play-safe strategy for A and for B." | A's strategy, B's strategy (with the maximin and minimax values) |
| `gtStable` | Stable or not | "Is there a stable solution? Show it." | yes / no, with the two numbers; if yes, the value and saddle cell(s) |
| `gtPure` | Full pure-strategy analysis | "Find the play-safe strategies, decide whether the game is stable and, if so, give the value of the game." | both strategies, verdict, value |

### 5.2 Question options (QO)

Apply R19–R26 and R40:

- **Size** (exclusive pool, one default): 2×2 · 2×3 · 3×3 · 3×4 · 4×4 (levels bound the choices).
- **Game type** (exclusive pool, default *Either*): *Stable* · *Not stable* · *Either*. It is a pool because exactly one applies per question. "Not stable" games are always **near misses** at L3 (minimax − maximin = 1) so the verdict cannot be guessed from the numbers' size.
- **Ties** (switch, L2+): *Allow tied play-safe strategies* (two rows or two columns share the extreme). Off by default at L1; on by default at L2.
- **Table shows** (exclusive, L3): *A's pay-offs* (default) · *B's pay-offs* (A must convert, or A's strategy is read from B's table's columns).
- **Context** (switch, L3): *Named players with a short setting* instead of A/B.
- ~~**Answer Format** (`gtStable`, `gtPure`)~~ **Not built in increment 1** (the picture already rings the saddle cell); revisit with the exam tool.
- Per-level defaults: L1 sizes 2×2/2×3, ties off; L2 3×3/3×4, ties on; L3 4×4 with context available.

### 5.3 Levels

**Level 1** — A 2×2 or 2×3 table, entries −5…9. Unique row minimum and column maximum (no ties). Half stable, half not (default *Either*). Misconception targeted: choosing the row with the greatest entry instead of the greatest **minimum**; the generator guarantees the row containing the table's largest entry is *not* A's play-safe row in at least half of the questions.

**Level 2** — 3×3 and 3×4, entries −9…12. Ties possible (two rows with the same minimum; two columns with the same maximum); stable games may have a repeated value in the saddle row or two saddle cells; unstable games with maximin < minimax by 1–3. Misconception: stopping at the first row/column that looks safe; treating a tied pair as an error.

**Level 3** — Up to 4×4, entries −9…12, B's table or named-player context, near-miss unstable games (minimax − maximin = 1), games with two saddle cells, and the proof style: "show that this game does not have a stable solution", written as the two numbers and the inequality. Misconceptions: concluding "stable" because a row minimum equals a column maximum in different cells (a cell must be the least in its row **and** the greatest in its column — the generator includes questions where `maximin = minimax` is false but some row min equals some column max); confusing A's maximin with B's value.

**Constraints.** Every question is classified by `analysePure`; every answer (strategies, values, stable verdict, saddle cells) agrees with `referenceGame`. At least one entry of each sign. Ranges as above, rejected and redrawn otherwise (no silent fallback; if the pool cannot fill, the generator throws, R12).

### 5.4 Worked-example script (typical question, per tab)

**`gtPure`, `[[−3, 5], [3, −1]]`:**
1. Row minima beside the table: `−3, −1`.
2. Largest of them: maximin `= −1`, so A plays A₂.
3. Column maxima below: `3, 5`.
4. Smallest of them: minimax `= 3`, so B plays B₁.
5. `−1 ≠ 3`: not stable.
6. Answer: "A₂ and B₁ are the play-safe strategies. No stable solution — a mixed strategy is needed."

**`gtStable`, `[[−2, 5, 3], [2, 3, 2], [−1, 0, 1]]`:**
1. Row minima `−2, 2, −1`; maximin `2` (A₂).
2. Column maxima `2, 5, 3`; minimax `2` (B₁).
3. `2 = 2`: stable.
4. Saddle point at A₂B₁; the value of the game is `2`.

### 5.5 Acceptance set

| Level | Tab | Table | Answer |
|---|---|---|---|
| 1 | Pure | `[[−3, 5], [3, −1]]` | A₂ (maximin −1), B₁ (minimax 3); not stable |
| 1 | Pure | `[[4, 2], [−3, 1]]` | A₁, B₂; stable; value 2; saddle A₁B₂ |
| 1 | Stable | `[[2, 5, 3], [−1, 4, 0]]` | stable; value 2; saddle A₁B₁ |
| 2 | Play-safe | `[[1, −1, 0], [0, 2, 1], [1, 1, −1]]` | A₂ (maximin 0); B₁ and B₃ (minimax 1) |
| 2 | Stable | `[[−2, 5, 3], [2, 3, 2], [−1, 0, 1]]` | stable; value 2; saddle A₂B₁ |
| 2 | Stable | `[[−4, −1, 1], [0, −3, −1], [−1, 2, 0]]` | not stable: maximin −1 (A₃), minimax 0 (B₁) |
| 3 | Pure | `[[3, 2, −1, 3], [−1, 0, 3, 1], [4, 3, 2, 5], [2, −1, −2, 1]]` | A₃ (maximin 2); B₂ and B₃ (minimax 3); not stable |
| 3 | Pure | `[[−4, 9, −1], [3, 4, 4], [3, 5, 5]]` | A₂ and A₃ (maximin 3); B₁ (minimax 3); stable; value 3; saddle cells A₂B₁ and A₃B₁ |
| 3 | Stable | `[[−3, −3, 4], [2, 2, 5], [−1, 0, 1]]` | stable; maximin 2 (A₂), minimax 2 (B₁ and B₂), value 2 |

(Last row verified: row minima −3, 2, −1; column maxima 2, 2, 5; maximin 2 = minimax 2.)

### 5.6 Uniqueness

Key: tab, the full matrix, perspective, context template. Same pool-size rule as §4.6. Distribution balancing: across a worksheet, stable and unstable games both occur under *Either*, and the play-safe row/column are spread across the positions (not always the first).

---

## 6. Tests (increment 1)

- `game.test.ts`: `analysePure` equals `referenceGame` on ≥ 20 000 random matrices (all sizes 2×2…4×5, entries −9…12), on the acceptance sets of §4.5 and §5.5, and on hand-built edge cases (all rows equal, ties, two saddle cells, a matrix with maximin < minimax by exactly 1); `negateTranspose` is an involution; `fromSharedTotal` agrees with the worked cases.
- `gameSkills.test.ts` (as `cpaSkills.test.ts`): every generated question at every tab × level × default QO has a definite answer matching the reference, its `SolveStep` states reference existing cells, the last step agrees with the answer, and every KaTeX string renders.
- `gameVariety.test.ts` (as `cpaVariety.test.ts`): stable/unstable balance under *Either*, tied play-safe at L2/L3, play-safe positions spread, the largest-entry row not always the play-safe row, every Situation template appears over 200 draws.
- `seedReplay`: both tools export `__seed`.
- `glossary.test.ts` and `decision` / `decisionOptions` tests pass with the new tools registered; `levelLabels.test.ts` accepts the option labels.
- `npm run build`, `npm test`, `npm run lint`, `npm run facts` (commit the generated JSON), phone 390×800 / tablet 1180×820 / laptop 1366×768 checked by hand with headless Chromium.

## 7. Info modal content (`GamePayoffs.about.ts`, `GamePlaySafe.about.ts`)

Per tab, a purpose and one plain line per level; per option, what the group is for (R11). `game-payoffs`: reading an entry, who gains, zero-sum, converting a shared total, the other player's table. `game-playsafe`: row minima and maximin, column maxima and minimax, play-safe strategies, stable solution = maximin equals minimax, saddle point, value of the game; says plainly that mixed strategies, dominance and linear programming are separate tools.

## 8. Registry and bookkeeping

- `src/registry.ts`: two entries under `hub: 'decision-overview'`, `enabled: false` until Harry approves go-live.
- `decisionSpec.ts`: DF chapter `toolIds` gains `game-payoffs`, `game-playsafe` (and later `game-dominance`, `game-mixed`, `game-lp`); sub-tool mappings added for DF1 (`gtRead`, `gtBuild`, `gtOther`), DF2 (`gtPlaySafe`, `gtPure`), DF3 (`gtStable`, `gtPure`). The old `mixed-strategies` mapping stays until increment 3.
- Project plan: a card per tool; tick the Fixes and Progressions as they land. `docs/patch-notes/` session file (`Strand: Maths`), `docs/FEATURES.md` entry for the pay-off view if it counts as a feature, and the planner Handoff / Build Log, per `AGENTS.md`.

## 9. Decisions (Harry, 2026-12-10)

1. **Names:** A/B everywhere. A small pool of named pairs (row player first, e.g. Sarina/Jeremy, Hayley/Sanjit, Greg/Aidan, Alex/Becky from the textbook, plus a few more) is used for context questions at Level 3 and by the *Context* option.
2. **Split:** two tools in increment 1 (`game-payoffs`, `game-playsafe`).
3. **Decks:** whole-lesson decks come after the exam tool. No Depth cards or Teach decks: those belong to the maths ToolShell, not the Decision shell.
4. **Exam corpus:** the AQA D2 game-theory tagging pass is left to increment 5.

## 9a. As built in increment 1 (deviations from this brief)

- **Points table** was built, then removed (2026-12-12, Harry): it repeated the shared-total skill. Its one interesting idea, why 3/1/0 football scoring is not zero-sum, is kept as a deck discussion slide (a progression on the Game theory card in the Project plan).
- **Answer Format (saddle cell)** was not built (see section 5).
- **Info text** lives in each tool's `config` (as for the other Decision tools), not in `<Tool>.about.ts` files.
- **Glossary:** maximin, minimax, stable solution and saddle point. "Zero-sum" is left out until a caption uses the word.
- DF1–DF3 are mapped to the new tools in `decisionSpec.ts`; DF5 stays on the old `mixed-strategies` until increment 3.

- **Tabs merged, levels cut (2026-12-12, Harry):** seven tabs in total, not ten. *The other player's table* is now a question type inside Build a table; *Full pure-strategy analysis* is gone (Stable or not already ends with the value). Build a table and Play-safe strategies have 2 levels; Read a table and Stable or not keep 3.

## 10. Out of scope for increment 1

Dominance, mixed strategies, graphical solutions, games as linear programmes, non-zero-sum games and the prisoner's dilemma (textbook exploration only), dominance-by-mixtures, 3-player games, and any change to the old `mixed-strategies` tool.
