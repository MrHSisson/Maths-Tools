# Worked solutions and techniques
- **Stage:** developing
- **Updated:** 2026-12-05

## Intention
Every Worked Example shows step-by-step working that ends on the answer, with a picture that grows beside it where one fits. Common moves are written once as techniques and reused.

## Decisions and rules
- Each step is one mark a teacher would write.
- The last step states the answer.
- A move used by several tools becomes a technique, not a copy.
- Techniques come in three grains: brief, standard, full.

## Routines
Adding a technique: copy an existing one in `src/shared/techniques/`, preview it at `/techniques/<slug>`, use it in a tool.

## Tasks
- A closing answer step for tools that lack one.
- A live "Detailed working" switch so a teacher can change grain.
- Convert more tools to techniques, most-used moves first.
- More diagram highlighting for geometry tools.

## Where to read more
- `docs/reference/pictures.md`, `docs/reference/toolshell.md`
- `src/shared/techniques/`, `specs/techniques/README.md`

## For agents
- Ten techniques exist (quadratic formula, solve linear equation, solve factors, substitute back, make subject, solve linearly, four surd moves). The technique backlog table is in the old notes below.

**From `worked-solutions.md`**

**Intention (older notes)**
Every Worked Example shows step-by-step working that ends on the answer, with a picture that develops beside it where one fits.

**Progress (older notes)**
- Step-by-step reveal with working-step fragments (one written mark per press) is live for every ToolShell tool.
- Developing picture (`stepVisualRenderer`, three layouts) on the tools shown by Matrix → Developing picture.
- Graph builds (SmartGrapher), diagram tools with per-step emphasis (Angles in Triangles is the reference), a single answer step where the last step states the answer (`hideAnswerStep`), rewrite-the-line working (Order of Operations) and the gradient triangle (Properties of Line Equations).

**Next steps (older notes)**
- A closing answer step for the tools that lack one (find them: ToolShell tools without `hideAnswerStep`).
- More diagram highlighting for Quadrilaterals, Basic Angle Facts, Parallel Lines, Bearings, Circles and Perimeter.
- Make the answer-step split automatic and grain-robust (see Techniques engine).
- More pictures: Iteration and Completing the Square graph builds, a Rounding digit-rule picture, Recipes on a ratio table, fractions and percentages on a bar model, Estimation and fractions on a number line.
- Sandbox viewports inside the steps, and picture composites (a step carrying two pictures).

**Where to read more (older notes)**
`docs/reference/pictures.md`, `docs/reference/toolshell.md`; the dashboard Matrix (Developing picture).

**From `techniques-engine.md`**

**Intention (older notes)**
Titled, fragmented, grain-aware (brief, standard, full) working blocks written once and reused, so tools stop hand-rolling thin working.

**Progress (older notes)**
- Engine in `src/shared/techniques/`. Ten techniques: `quadraticFormulaSteps`, `solveLinearEquationSteps` (optional `unit`), `solveFactorsSteps`, `substituteBackSteps`, `makeSubjectSteps`, `solveLinearlySteps`, and four surd techniques (`simplifySurdSteps`, `collectLikeSurdsSteps`, `expandSurdBracketsSteps`, `rationaliseDenominatorSteps`).
- Preview page per technique at `/techniques/<slug>`, listed in the Technique Library (`/techniques`, Developing-tools only).
- Used by Surds, Simultaneous Equations (Substitution, dev-only branch) and Angles in Triangles.
- Known gaps: the answer-step split only recognises the full-grain inline chain; no `collectLikeTerms` or angle-facts technique; `GRAIN` is a per-tool constant; Simultaneous Equations (Substitution) keeps its hand-rolled chain for everyone and the `(2x-5)^2` expansion is never shown.

**Next steps (older notes)**
- A runtime "Detailed working" toggle so a teacher can flip grain live (the one shell-level change on the list).
- Convert more tools, high-frequency moves first (see the backlog below); add a CI shape-check once enough are converted.
- Add a `techniques` fact so the x/n comes from the code.

**Where to read more (older notes)**
`src/shared/techniques/`, `specs/techniques/README.md`, `docs/design/templates/TECHNIQUE_SPEC_TEMPLATE.md`.

**Technique backlog (older notes)**
Status: built, partial or needed. Rows for tools not yet converted are inferred demand; confirm the exact moves when each tool is reviewed.

| Technique | Move | Priority | Status |
|---|---|---|---|
| `solveLinearEquation` | isolate, collect, divide to solve `ax+b=c` | **high** | 🚧 built; adopted by Angles in Triangles; needed by Solving Linear Equations |
| `expandBrackets` | single / double / squared brackets (FOIL, grid) | **high** | ⬜ needed by Expanding Brackets and Simultaneous Equations (Substitution); needs a general-term arg shape (the surd version exists) |
| `substitute` | substitute a value or expression into an equation | **high** | 🚧 substitute-back only |
| `collectLikeTerms` | gather like terms | med | ⬜ Collecting Like Terms, Expanding Brackets, Solving Linear Equations |
| `makeSubject` | rearrange for one variable | med | 🚧 brief only |
| `factoriseQuadratic` | factorise → set to zero → roots | med | 🚧 read-the-roots half exists |
| `quadraticFormula` | formula → substitute → discriminant → roots | med | ✅ |
| `completeTheSquare` | half the x-coefficient, form `(x+p)²+q` | low | ⬜ |
| `solveByElimination` | scale, add or subtract to eliminate | med | ⬜ Simultaneous Equations (Elimination); cheaper than a fresh build |
| `solveByIteration` | change-of-sign interval, iterate, bound-test | med | ⬜ Iteration's three sub-tools map almost 1:1 |
| `simplifyFraction` · `fractionOfAmount` | divide by a common factor; ÷ denominator, × numerator | **high** | ⬜ |
| `convertMixedImproper` · `addSubtractFractions` · `multiplyDivideFractions` | mixed ⇄ improper; common denominator; keep-flip-change | med | ⬜ |
| `roundToSigFig` | round each value to 1 s.f. | med | ⬜ Estimation |
| `directedNumberAddSub` · `scaleByPowerOfTen` | jump by sign rules; shift the digits | low | ⬜ |
| `percentageOfAmount` · `percentageChange` · `reversePercentage` | multiplier / chunking; build from 100 ± %; unitary method | med | ⬜ Percentages |
| `shareInRatio` | total parts → 1 part → each share | **high** | ⬜ Ratio Sharing |
| `convertFractionRatio` · `simplifyRatio` | fraction ⇄ ratio; divide parts by a common factor | med | ⬜ |
| `unitPriceCompare` · `scaleRecipe` | price ÷ quantity; scale ingredients | low | ⬜ Best Buys and Recipes need broader specs than these rows |
| `applyAngleFact` | sum to 180/360, isosceles, exterior, on a line or point | **high** | ⬜ five of the eight Geometry tools; the biggest single demand |
| `gradientIntercept` · `circleFormula` · `sumPerimeter` | gradient and `y = mx + c`; circumference, area, arc, sector; add sides / derive a missing side | low–med | ⬜ |
