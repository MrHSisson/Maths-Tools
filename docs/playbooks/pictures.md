# Pictures
- **Stage:** developing
- **Updated:** 2026-12-05

## Intention
Eight shared pictures (bar model, number line, area model, algebra tiles, counters, prime factor tiles, place value table, ratio table) used the same way everywhere, so a bar model met in fractions looks the same in ratio.

## Decisions and rules
- A new picture must reuse one of the eight, unless there is a good reason.
- A picture is a standalone tool first, then built into question tools.
- A picture never relies on colour alone.
- A picture is sized for a phone first.

## Routines
Adding a picture: choose the representation, build it as a standalone, test it, then embed it.

## Tasks
- A signed bar model, a double number line and an algebra tiles component.
- A switch between representations on tools that cover a progression.
- Algebra tiles or the area model first (decide).
- SmartGrapher on Completing the Square and Iteration.

## Where to read more
- `docs/reference/pictures.md`, `docs/reference/shell-extras.md`

## For agents
- Embedded sandboxes: Algebra Tiles and Negative Counters standalone; SmartGrapher (`src/shared/grapher/`) is a viewport in three tools; Grapher Lab is its test bench.

**From `core-representations.md`**

**Intention (older notes)**
Eight shared pictures (bar model, number line, area model, algebra tiles, negative counters, prime factor tiles, place value table, ratio table) used the same way across tools, so a bar model met in fractions reappears in ratio. New visuals must reuse one.

**Progress (older notes)**
- Teach-scene families built: bar model (`split`, `combine`, `equivalents`), number line (`multiples`), prime factor tiles, plus Indices and significant-figures scenes. As deck slide elements (2026-12-03): area model and number line with jumps. Not yet: algebra tiles, negative counters, and the area model as a Teach-scene family.
- Working-step pictures live: place value table (decimals, binary, hex), ratio table (Speed Distance Time), negative counters (`CounterBoard`), the carry ripple. Geometry diagrams and the grapher's labelled `Segment` evolve per step.
- Direction agreed but mostly not built: progressions (double number line to ratio table; counters to signed bar model to number line) and composites (a step carrying two pictures).

**Next steps (older notes)**
- Missing shared components: a signed bar model, a double number line, an Algebra Tiles representation component.
- A representation switch on tools that span a progression; composite visuals (a small extension to `stepVisualRenderer`).
- Open questions: algebra tiles or the area model first (tiles gate more tools)? Do angle / circle / polygon diagrams need their own representation or are they a legitimate exemption? Is the signed bar model a new family or a bar-model variant?

**Where to read more (older notes)**
`docs/reference/pictures.md`, planner note Maths Tools - Representations.

**From `sandboxes-and-viewports.md`**

**Intention (older notes)**
Build each sandbox as a tool on its own first, usable in a lesson, then build it into question tools as a viewport on the solving. Pattern: standalone tool, then a Developing-tools lab bench that feeds it question data, then an embedded viewport. All share a layout and toolbar (`DrawHotbar`).

**Progress (older notes)**
- Algebra Tiles and Negative Counters live, standalone. `CounterBoard` already draws counters in worked solutions; using it as a viewport in Integer Add/Sub is held until the sandbox is right.
- SmartGrapher (`src/shared/grapher/`) is mature and already a viewport in Properties of Line Equations, Simultaneous Equations (Substitution) and Mixed Strategies. Grapher Lab (`/grapher`, dev) is its test bench and the model for the others.
- Parallel Lines Explorer live.

**Next steps (older notes)**
- Lab benches for counters and tiles; define the viewport pattern (embedded via `questionRenderer` / `stepVisualRenderer`).
- Extract an Algebra Tiles representation component; counters as a viewport in Integer Add/Sub.
- SmartGrapher on Completing the Square (parabola and vertex) and Iteration (curve and root, the top unwired candidate); an ellipse preset for Simultaneous Equations (Substitution).

**Where to read more (older notes)**
`docs/reference/pictures.md`, `docs/reference/shell-extras.md`.
