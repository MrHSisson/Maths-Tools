# Decision Mathematics Shell — architecture plan

Status: **built and in use.** `DecisionShell` and its representation library carry three live tools (Network Flows, Minimum Spanning Tree,
Critical Path Analysis) and two dev-gated ones (Travelling Salesperson, Route Inspection), plus the Network Sandbox support page. The history
below records how the design was reached; the module layout and increment ladder now describe what exists. The original spike
(`src/tools/Decision/NetworkSandbox.tsx`) proved the *presentation* — a full-screen, pannable, zoomable weighted-network canvas with a live
distance matrix — and became the first vertical slice: a pure-renderer representation library, a `DecisionShell`, and a Kruskal
`MinimumSpanningTree` tool, all CI-validated. This doc grew that into a family of **question-generator tools** (independent tools sharing one
representation library and one shell), the way `docs/architecture/CS_SHELL_PLAN.md` turned `CpuArchitecture` into the CS shell.

Read this before building any Decision Maths tool.

Target exam board: **AQA A-level Further Maths — Optional Application 3: Discrete Mathematics**
(graphs & networks, MST via Prim/Kruskal, Dijkstra, route inspection / Chinese postman, TSP,
critical path analysis, network flows, linear programming).

---

## Status & next steps

This doc is the **architecture reference** — the five locked decisions, the contracts, and the
increment ladder below. **Where the Decision build is up to and what's next lives in
the Tools dashboard and `docs/playbooks/a-level-further-maths.md`** (the planning surfaces). To start a session, ask for a *kickoff for Decision
Maths* and one is generated from there — we don't keep a standing prompt here.

See the increment ladder near the end of this doc for what has shipped, and `docs/playbooks/a-level-further-maths.md` for what is next.

---

## The five locked decisions (design session, 2026-07-28)

1. **A new `DecisionShell`** — purpose-built, network-native question-generator shell, parallel to
   `ToolShell`/`CSShell`, sharing none of ToolShell's code. (Not extending ToolShell.)
2. **Parameterised templates** for network generation — a curated set of hand-authored *shapes*
   (fixed, crossing-free layouts) with declared degrees of freedom (weight ranges, optional edges,
   node-count bands). Generation samples within bounds → fresh but always-clean, always-solvable.
   An **advanced "free" bypass** (manual/procedural) sits behind a "may affect diagram clarity"
   warning.
3. **Stepper + show-all** for the worked answer — a forward/back walkthrough animating edge
   highlight/discount + matrix/table in sync, PLUS a "show full solution" end-state.
4. **Sandbox = both** — an "Expand" opens the current generated network as an interactive,
   annotatable sandbox (read-only structure, drag-to-tidy), AND a separate free-build mode where a
   teacher edits any network from scratch. The free-build mode and the template bypass share the
   same editing primitives.
5. **MST thin slice first** — prove Layers 1+2+one tool end-to-end (one question type, Kruskal, one
   level) before breadth. Prim / more question types / levels / sandbox-expand / print all follow.

> **Not only networks (2026-11-13).** `DecisionProblem.network` is optional. A tool whose picture is not a vertex-and-edge network (Critical Path, and the Further Mechanics chapters) leaves it out, carries its own data field (`cpa`, `flow`, …) and draws it through `config.renderCanvas`; the shell, chooser, exam view and print do not care what the picture is. Network-only code reads it with `netOf(problem)` (an empty network when there is none). Names still say "Decision"; renaming the shell and its folder is a separate tidy-up.


---

## Why a separate shell (not the maths ToolShell)

`src/shared/ToolShell.tsx` is built around **short question generation**: a rigid whiteboard split
(a `480px` working panel beside a `480px`-tall question box, inside `max-w-6xl`), a question model
that is a **KaTeX string** (`displayLatex` + `answerLatex`) with a flat `WorkingStep[]`, and a print
path for many small questions per page.

Decision Maths problems are a different product:
- A problem **is a data structure** — `{ nodes, edges }`, activity lists, LP constraints — not a
  string. It renders as a **full-canvas diagram + matrix + table**, together, not in a 480px pane.
- The working is a **stateful walkthrough over that structure** — highlight this edge into the tree,
  discount that one (it forms a cycle), tick the matrix column — which a flat KaTeX `WorkingStep[]`
  cannot express.

This is the same conclusion the CS strand reached (`docs/architecture/CS_SHELL_PLAN.md` → "Why a separate shell"):
build a **parallel shell** that borrows ToolShell's *philosophy* (data-driven authoring, a shared
component library, a curated set of core representations, CI-validated content) but shares none of
its code. The one thing worth **reusing** is the diagram print engine (`handleDiagramPrint` /
`computeWorksheetLayout`) — see "Print".

---

## The grapher precedent — representations as embeddable windows

`src/shared/grapher/SmartGrapher.tsx` is the model for Layer 1. It is a **data-driven renderer**
(`GrapherConfig` + `series`) with an **inline static thumbnail** and an **Expand** button that opens
full interactivity (`interactive`, `allowExpand`). Tools embed it and it re-frames on a `frameKey`
change. Our representations follow the same shape: pure renderers, embeddable inline in the shell,
expandable into an interactive sandbox window.

---

## Three-layer architecture

```
Layer 3  Tools (independent)      MinimumSpanningTree · TravellingSalesperson · CriticalPath
           each = generator + question(s) + answer + solve() → SolveStep[]
              │ shares
Layer 2  DecisionShell            Question · Solution (stepper+show-all) · Sandbox(expand+free) · Print
           one <DecisionShell problem={…} solve={…} /> drives all chrome
              │ renders through
Layer 1  Representation library   NetworkView · MatrixView · TableView   (+ ActivityNetworkView · GanttView)
           pure renderers of data + an optional SolveStep; each embeddable + expandable
```

A new tool is **one generator + one algorithm**, not a new UI — the same payoff CSShell gives
(`docs/architecture/CS_SHELL_PLAN.md` → "Payoff").

### Module layout

```
src/shared/decision/
  index.ts, types.ts, layout.ts, templating.ts, randomNetwork.ts, validate.ts   contracts, geometry, procedural networks, CI contract checker
  DecisionShell.tsx   header · tool tabs / topic chooser · options · Question · Solution cascade · Sandbox launch · Print
  StepCascade.tsx · TopicChooser.tsx · ExamPaper.tsx · PrintTemplates.tsx · glossary.tsx   shell pieces
  representations/
    NetworkView · MatrixView · FlowView · ActivityNodeView · GanttView · HistogramView · PanZoom · SandboxBoard
  graphBank.ts (+ Layout, generated Labels)   the shared bank of display-optimised graphs
  mst · tsp · routeInspection · flow · cpa (+ *Solve, *Generate, *Exam)   the maths, solvers and generators per tool
  flowParts.ts · flowExam.ts   Network Flows parts library and exam recipes
  dim · dimTex · dimBuild · dimGen · dimSolve · dimExam · DimWorking.tsx   Dimensional Analysis (Further Mechanics MA): the library and exact solver, generators, stepped working, exam chains, and the written-working picture (no network)
  printExam.ts · printGrid.ts   print
```

---

## Contracts (the authoring surface)

These are the shapes a tool author fills in. Exact fields firm up as increment 1 lands; this is the
intended contract.

```ts
// ── A network, concrete or templated ──────────────────────────────────────
interface GNode { id: string; x: number; y: number; label?: string; }
interface GEdge { id: string; from: string; to: string; weight: number; directed?: boolean; }
interface Network { nodes: GNode[]; edges: GEdge[]; }

// A hand-authored SHAPE with declared degrees of freedom. sampleTemplate() draws
// a concrete Network within these bounds — always crossing-free, always solvable.
interface NetworkTemplate {
  id: string;
  nodes: GNode[];                       // fixed positions (the clean layout)
  edges: Array<{
    id: string; from: string; to: string;
    weight: [min: number, max: number]; // sampled per generation
    optional?: boolean;                 // may or may not appear this time
  }>;
  // optional node-count bands etc. added as generators need them
}

// ── A generated problem the shell renders ─────────────────────────────────
interface DecisionProblem {
  network: Network;
  prompt: string;                       // "Find the minimum spanning tree and its total weight."
  answer: { text: string; edges?: string[]; value?: number };  // definite, checkable
  templateId?: string;                  // provenance (undefined for the free bypass)
}

// ── One beat of an algorithm walkthrough — the crux primitive ─────────────
type EdgeState = "idle" | "considering" | "tree" | "rejected";
interface SolveStep {
  caption: string;                      // the teaching voice for this beat
  edgeStates: Record<string, EdgeState>;      // edgeId → state
  nodeStates?: Record<string, string>;         // nodeId → label/annotation (Dijkstra values, CPA times)
  matrixCells?: Array<{ r: string; c: string; state: "highlight" | "strike" }>;
  runningTotal?: number;                // e.g. MST weight so far
}

// A tool provides these; the shell does the rest.
interface DecisionShellProps {
  generate: (level: number) => DecisionProblem;   // parameterised-template sampling inside
  solve: (p: DecisionProblem) => SolveStep[];      // the algorithm, as ordered beats
  config: { pageTitle: string; instruction?: string; levels?: number };
  // later: sandbox?, print?, questionTypes?, info?
}
```

**Board-writing rule (inherited from the working-step fragments doctrine in `docs/reference/questions-and-working.md`):** one
`SolveStep` = the next move a teacher would make at the board (consider an edge, then accept/reject
it), never two moves at once.

---

## Templating model (decision 2, in detail)

- **Common path — parameterised templates.** `sampleTemplate(template, seed)` walks the template's
  edges, samples each `weight` in its `[min,max]`, includes each `optional` edge by a coin-flip, and
  returns a concrete `Network`. Because node positions are authored, the diagram is always clean and
  crossing-free; because bounds are authored, the question is always solvable and its difficulty is
  controlled. This is where ~all questions come from.
- **Escape hatch — free bypass.** An "advanced / free network" path lets a user hand-build or
  procedurally generate a network outside any template, behind a **"may affect diagram clarity"**
  warning. It reuses `representations/editing.ts` (shared with the free-build sandbox).
  **The procedural half of this now exists**: `randomNetwork.ts`'s `generateRandomNetwork(opts)`
  builds a connected, provably crossing-free `Network` from nothing but a node count (Euclidean MST
  for the spanning tree — geometrically guaranteed non-crossing — plus crossing-checked extra edges),
  with a `routeInspection` option that best-effort nudges toward 2-or-4 odd-degree nodes for a future
  Route Inspection / Chinese Postman tool. Harvested from an old, never-registered v1 draft
  (`Unpublished/GraphGenerator.tsx`) that solved the same layout problem for a standalone tool; its
  curve-routing for edges that couldn't stay straight was deliberately **not** ported, since
  `NetworkView` only renders straight edges — output is restricted to what's already renderable.
  Not yet wired into `DecisionShell` or any tool; CI-tested directly in
  `src/tests/decisionRandomNetwork.test.ts` (connectivity, no crossings, weight range, and the
  handshaking-lemma invariant on `routeInspection`, all checked independently of the generator's own
  logic).
- A tool ships several templates so questions vary in shape, not just weights.

---

## Shared pieces added in the 2026-10-09 audit

`SolveStep` gained `edgeOrder` (numbers on chosen edges), `matrixOrder` / `matrixCrossed` (Prim on a table), `list` (a titled chip row) and the `added` edge
state / `deleted` vertex role; `DecisionProblem` gained `kind`, `deleted`, `starts`, `bounds`, `matrixMode`, `legend`, `vertexOnlyQuestion`;
`levelLabels` may be per sub-tool; `DecisionProblemExport.subTools` may carry full `{ subTool, options }` contexts. Per-tool maths: `mst.ts`, `tspBounds.ts`;
generators `mst.ts` (`generateMstNetwork`), `tspGenerate.ts`; working `mstSolve.ts`, `tspSolve.ts`.

## The graph bank and the sandbox (2026-10-09)

**Graph bank** (`shared/decision/graphBank.ts`). Every Decision tool that draws a network samples one of ~25 hand-authored, display-optimised
UNDIRECTED graphs: the nine Network Flows shapes (read as undirected) plus wheels, a prism, a cube, grids, a triangle strip, pentagon / hexagon /
heptagon-with-chords, a house and the complete graphs K4–K6. Vertices are authored; weight-label positions are **optimised once and baked**
(`graphBankLabels.generated.ts`, produced by `graphBankLayout.ts`'s `optimiseLabels` — re-bake with
`BAKE_GRAPH_LABELS=1 npx vitest run src/tests/graphBank.test.ts -t bake`). `graphBank.test.ts` re-measures every drawing independently (vertex
spacing, crossings only where declared, connectivity, and the clearance of every weight pill and order badge against vertices, other edges and each
other — also for every mirrored variant). `?` edges are optional (coin-flipped per question; the sampler guarantees a connected result); a sampled graph is
also mirrored and re-lettered in reading order. **Adding a graph:** add it to `NEW` in `graphBank.ts` (numeric ids are fine — they are lettered in reading
order), bake, and run the test. A tool that needs a particular shape for its content adds it here, and every tool (and the sandbox) gets it.
MST draws from the planar graphs of 5–6 / 7 / 8 vertices; TSP uses K4–K6 (complete) and the sparse graphs (practical).

**Which graph for which tool** (`GRAPH_POLICY` in `graphBank.ts`; every graph carries a `uses` list, enforced by `graphBank.test.ts`):

| Tool | Graphs | Why |
|---|---|---|
| **Minimum Spanning Tree** | planar, 5–12 vertices (levels: 5–6 / 7 / 8–9; option "Very large": 10–12 on Kruskal's and Prim's network) | a spanning-tree working is a list of edges, so a big network is fine; crossing edges would blur the cycles; Prim on a table keeps to ≤ 9 (a 12 × 12 table is unreadable) |
| **Travelling Salesperson — complete** | K4, K5, K6 only | the triangle inequality is built in; K7 is a 21-entry table |
| **Travelling Salesperson — practical** | sparse planar graphs of 4–6 vertices | the table of least distances must be completable by hand (≤ 6 missing entries) |
| **Route Inspection** | planar, 5–8 vertices | every edge must be drawn and traced, so no crossings; the optional edges give 0, 2 or 4 odd vertices |
| **Network Flows** | its own templates (`flowTemplates.ts`): directed, acyclic, source → sink, ≤ 8 vertices | flows need room beside every arc for the circled flow and two potentials, and a left-to-right reading order; a 10+ vertex network would be unreadable |
| **Sandbox** | everything | |

The bank therefore holds graphs the other tools must never draw: the 9–12 vertex networks are tagged `mst` + `sandbox` only. A new tool states its rule in
`GRAPH_POLICY` first (e.g. Dijkstra: connected, 6–10 vertices, a clear shortest route; Route Inspection: 6–9 vertices with 0, 2 or 4 odd vertices), adds
shapes it needs, and the test enforces it. Label positions are baked per orientation (each of the four mirrorings is its own layout problem, because the
badges always sit top-right).

**Static question, sandbox elsewhere.** A question's picture (`NetworkView`, `FlowView`) is a fixed drawing: no drag, no pan, no zoom. The
**Sandbox** button on the picture (and in fullscreen) opens `SandboxOverlay` — the SAME drawing, through the tool's own `renderCanvas` (which now
receives `extras`: moved vertices, a fixed frame and a drag handler), inside `PanZoom`, at the step the class is on, with its own Back / Next. Vertices
drag (flow labels re-lay-out live — about 5–25 ms), the table can be shown, weights hidden, the grid toggled, the layout reset. Esc or "Back to the
question" returns. (The standalone `/network-sandbox` page was removed 2026-11-14; the in-shell Sandbox overlay stays.) It was the same `SandboxBoard` with a graph picker (any bank graph, new weights, mirror, click a
weight to edit).

## Step wording — house style (2026-10-11)

Captions are what a teacher would write on the board.

- Typically ≤ 12 words, never > 25. A number, a small equation or one short phrase beats a sentence.
- **Never restate** what the diagram, a chip row (`list`), the phase badge, the running-total badge or the route trail already shows.
- One beat = one decision (Prim on a table merges "look" and "choose" at Levels 2–3).
- The first beat is one line; the last beat is the result and the one sum that makes it.
- **Definitions and reasons live in the glossary** (`src/shared/decision/glossary.tsx`), not in captions: the first time a term appears in a solution it is dotted-underlined, hover or press for the definition. Add a term there (a name, a pattern and the definition) rather than writing the explanation into a step. `glossary.test.ts` fails if a term is never used.
- Say boilerplate once (the potential formula appears only in the labelling beat).

## Shell UX — revised 2026-10-08 (supersedes the fixed two-pane layout below)

`DecisionShell` now follows the standard tool shell's page (nav bar · title · tool tabs · control bar · content card) but is built for network questions: there
is **no worksheet / print mode** and **no Whiteboard mode** — every question is worked through. One large network (sticky, so it stays
in view as the page scrolls) beside a fading cascade of steps (Back / Next / Show all). Sub-tools are tabs; Question
Options are a popover (`config.options`, optionally per sub-tool via `forSubTools`, and per level via `forLevels`: at another level the option is hidden and the generator never sees it); the setup lives in the URL (`tool`, `level`,
`o_<key>`; options hidden for the current sub-tool are not written and not passed to `generate`). Config extras: `options[].top` (a big either/or row above the tabs),
`options[].forSubTools`, `options[].forLevels`, `SolveStep.list` flags (`maxHeight`: a long chip list scrolls in a box of that height; `prose`: shown as a written answer, numbered lines plus a highlighted write-up paragraph, not chips), `levelLabels`, `canvasFooter`, `renderCanvas`. **Fullscreen** takes the whole working area (canvas + question + working + step controls). **Show all** is a toggle that returns to the step you were on. If `generate()` throws after a click, the page shows a reload prompt. Levels for Decision tools are **graph size**; difficulty dials are selectors, never tied to a level.

## Shell UX — updates since 2026-10-08 (Network Flows work)

- **Topic chooser** (`config.chooser`, `TopicChooser.tsx`): for a tool with many question types, the tab rows are replaced by one collapsible card (course / practice filters, grouped tiles with mini pictures); desktop only, phones keep the click-through start screens. Picking a tile does not collapse it.
- **Hand-selected printing (2026-11-16):** no Worksheet option or batch generation. Generate and inspect one question at a time; the pin saves it to a named list. Print saved questions prints only those selections, with question sheets, working space and answers or exam mark schemes. Printing uses `cpaSheet.tsx` and `printExam.ts`.
- **Layout:** `STAGE_H` (`layout.ts`): from `lg` up the picture column and the question + answer column are exactly one laptop screen tall (the steps scroll inside their card, the step controls stay put); below `lg` they stack. Max width 1180px. The toolbar matches ToolShell (levels · Question Options · pin + New Question).
- **Recent and saved questions** (both shells, `questionKeeper.ts`: pins are saved recipes in named lists that can mix tools, `savedLists.ts`) and the **Levels** Info section (built from `levelLabels`).
- **Top strip, not a header bar (2026-12-13):** every Decision page starts with the hubs' strip (a small "‹ back" breadcrumb, menu at the right, page background; on a phone the one-line setup summary between them). The blue bar is gone. Nothing follows the reader down the page: the laptop's title row (title, setup chip, pin, New Question) scrolls away with the page, and a phone's Options / Show working / New question sit inline under the question card (no fixed bottom bar). A tablet still has its fixed bottom bars.
- **Quiet question page + setup sheet (2026-12-13):** on a laptop the question page is stripped back: the title, tab row, topic chooser and control card are gone. One slim sticky bar holds the title, a single **setup chip** ("Find a flow · Level 1"), the saved-question stepper, pin and New Question. Choosing (question type or the topic chooser, the big either/or options, level, Question Options) all lives in one **Set up questions** sheet opened from the chip (`setupSheet` in `DecisionShell.tsx`); picking a question type closes it, level and option changes regenerate behind it and **Done** closes it. `STAGE_H` follows the shorter chrome so the whole working area, step controls included, is on screen with no scrolling. Phone and tablet keep their own click-through start screens and options drawer, with the same quiet treatment: grouped list start screens, plain left-aligned question text, a one-line setup summary in the header that reopens the drawer, ghost icon buttons in the bottom bar.
- **Exam question view — the exam paper** (`ExamPaper.tsx`, 2026-12-13, replaces `ExamView.tsx`): an exam-style question is set out like a page of the paper, not in the lesson layout. On a laptop `DecisionShell` swaps its title, tab row and control card for a slim sticky bar (title · question type as a dropdown · level · options · pin · New Question) over one scrolling column: context, figure at a readable size, then every part (a), (b)… with its marks in the margin and the total at the foot. Each part has its own **Show mark scheme** (answer, B1/M1/A1 marks, and the figure with the answer drawn on it beside them) and **Show working** (the skill solver's stepped working, beside the figure, inside the same part). A tablet uses the same page inside the shell's touch frame (bottom bar kept); a phone keeps `ExamPhone.tsx`. It reads the same `ExamData`, so generators, print and mark schemes are unchanged.

## Solution UX (decision 3)

`DecisionShell`'s **Solution mode** plays `solve(problem)` as a stepper: forward/back over the
`SolveStep[]`, each beat updating `NetworkView` (edge highlight/discount) + `MatrixView` +
`TableView` in sync, with the caption as the voice and a running total. A **"show all"** control
jumps to the terminal state (final MST bold, rejected edges dashed, summary table). Reuse the
Teach-deck beat engine's discipline: reserve space for everything, animate opacity/transform only,
back exactly retraces forward.

---

## Sandbox (decision 4)

- **Expand-from-question** (grapher-style): an Expand button opens the *current* generated network
  in an interactive window — pan/zoom/drag-to-tidy, annotate, but structure read-only. For live
  explanation off the generated question.
- **Free-build mode**: a distinct mode where a teacher builds/edits any network — add/move/delete
  nodes & edges, set weights — via `representations/editing.ts`. Shares its primitives with the
  template bypass, so it is built once.
- Both are **later increments**, not increment 1.

---

## Print (reuse, don't rebuild)

**Question sheets (Critical Path).** `config.questionSheet = { tabs, build }` adds "Print this question (A4)" and "Print the answer sheet (A4)" burger items on those sub-tools; `build(problem, answers)` returns `CpaSheetInput[]` (`printCpa.ts`: the A4 HTML, one page per input) and the shell opens a window at the click and prints it. **Saved questions and the print basket:** the pin beside New Question saves the question on screen to the open saved list (any sub-tool, not only these); "Print saved questions (n)…" in the pin control's panel and the burger menu opens `PrintBasket.tsx` (the shell calls `usePrintBasket.tsx`, the logic is `printBasket.ts`), which prints this tool's saved questions in the sub-tools above. A saved question is its recipe (sub-tool, level, resolved options, seed) plus the page it came from, kept in the site-wide lists of `savedLists.ts` (`localStorage` `mt-saved-lists`, at most 30 a list) and rebuilt with `generateFromSeed`; "Copy basket link" encodes this tool's questions in a `?basket=` value that another device merges in on opening. The Critical Path tool builds the pictures in `cpaSheet.tsx` (network, cascade chart, blank or drawn histograms) with `renderToStaticMarkup`.

Network worksheets reuse the existing **`handleDiagramPrint` / `computeWorksheetLayout`** engine
(`src/shared/printDiagram.ts`) — the same path the Geometry SVG tools use for variable columns,
sections and differentiated layout. The `NetworkView` worksheet renderer must emit an
`<svg data-q-index={idx}>` with an `_aspect`, per `docs/reference/pictures.md` → "Printing SVG worksheets". This is
the one deliberate borrow from the ToolShell world. A later increment.

---

## CI: a `validateProblem` validator (`validate.ts`)

The analog of the CS `validateTopic` / the maths generator smoke test. Discover every
`__problem`-exporting Decision tool and assert:

- each `NetworkTemplate` samples to a network whose edges reference real nodes;
- sampled weights fall in their declared ranges;
- the tool's `solve()` answer **matches an independent brute-force reference** (e.g. a from-scratch
  MST weight) — this is what makes "generate fast" safe;
- every `SolveStep.edgeStates` / `matrixCells` references edges/cells that exist;
- the final `SolveStep` state agrees with `problem.answer`.

Wire into vitest so authoring mistakes fail at CI. Add the tool to whatever the organisation-test
bookkeeping needs (a Decision list, mirroring `CS_TOOLS`).

---

## Increment plan (what has shipped)

1. **MST thin slice** ✅ — NetworkView + MatrixView as `SolveStep` renderers; thin `DecisionShell`; Kruskal; `validate.ts` + test.
2. **MST breadth** ✅ — Prim's (on the network and on a table), question types, three levels, the graph bank.
3. **Sandbox — expand-from-question** ✅ — the Sandbox overlay and `/network-sandbox` (dev-gated), drawn from the graph bank.
4. **Print** ✅ — exam papers and mark schemes through `printExam.ts` / `printGrid.ts`. A free-build sandbox mode is not built.
5. **TSP** ✅ built, dev-gated — nearest neighbour, lower bound, both bounds, table of least distances.
6. **CPA** ✅ live — `ActivityNodeView`, `GanttView`, `HistogramView`; skill tabs and exam-style chains.
7. **Onward:** route inspection ✅ built, dev-gated; network flows ✅ live. **Dijkstra and linear programming are not started.** New representations are budgeted per *strand*, not per tool — same doctrine as CS.

---

## Open decisions / risks

- **Auto-layout is deliberately avoided** in the common path — templates carry authored positions.
  Only the free bypass / free-build sandbox needs any layout help, and even there drag-to-tidy may
  be enough before investing in force-directed layout.
- **Representations are the recurring cost.** MST/TSP need only NetworkView + MatrixView + TableView;
  CPA needed two new views and flows one more (all built); LP will need more. Budget ~1–2 new renderers per *strand*.
- **Question-type breadth vs generator complexity.** Each new question type ("apply Prim from X")
  needs its own prompt + answer + `solve()` variant. Keep them as named variants within a tool, not
  new tools.

---

## Payoff

A new Decision Maths tool becomes **one file** — a set of `NetworkTemplate`s + a `generate` +
a `solve` — rendering through a shared, consistent, CI-validated shell, with the algorithm
walkthrough, matrix, sandbox and print all provided. MST, TSP and CPA stay independent tools but
share every pixel of representation and every line of shell.

## Working is written one way, for every Decision and Mechanics tool (2026-12-14)

A tool supplies only the **content** on its `SolveStep` (`sxView`, `lpView`, `gxView`, `gameView`, `mechView`, `dimView`). How it is written is shared:

- `StepContent` (`src/shared/studio/StepContent.tsx`) draws a step's written working, with one set of sizes (`PAGE`: step words 14px, working from an 18px base) and plain ink. To draw a new kind of working, add one branch here; never give a tool its own sizes or colours.
- `OpenSolution` (`src/shared/decision/OpenSolution.tsx`) is the whole solution as one open page: a lead for the problem (finished graph, pay-off table, what is known, the mechanics diagram), then each step as its words and its working. Every tool's `renderSolution` is `<OpenSolution problem steps />`; a new written-working tool does the same.
- The Studio pop-up (`WorkingPopup` → `PhoneWorking`) uses the same `StepContent`, one step at a time.

Not yet on it: the diagram tools (network, flow, CPA, spanning tree, route inspection, TSP), whose working is words on a picture rather than written rows; they need a decision on how the picture is pinned above the steps.

### Names for the working layouts (2026-12-15)

Laptop working is **Canvas and Reasons** (left canvas builds the working, right column gives the reasons) or **Picture and Page** (picture left, steps and maths together on the right); phone working is the **Written Page**. A static picture (a pay-off matrix, a mechanics diagram) is a **Reference Picture**: it sits at the top of the reasons column, capped at about a quarter of the height, and opens large when pressed, so the canvas keeps its width. A picture the working marks is a **Marked Picture**; a picture that is redrawn each step is a **Building Picture** (the diagram tools, not yet on the Studio). The full table is in `docs/GLOSSARY.md` §7c.
