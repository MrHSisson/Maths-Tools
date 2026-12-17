# Studio migration
- **Stage:** developing
- **Updated:** 2026-12-16

## Intention
Move every Decision and Mechanics tool onto the Studio design, one tool at a time, without losing anything the old page does.

## Decisions and rules
- The Studio is the one design for Decision and Mechanics tools: a tool supplies content, the Studio decides how it looks.
- A moved tool keeps its generator, working and Question Options exactly as they are; only the page around them changes.
- The old page stays until Harry approves the cut-over. Until then the Studio page is for Developing-tools mode only.
- Nothing the old page does may be lost: each feature is brought across, replaced, or marked as waiting on a tool.
- Working is written one way for every tool; a tool never has its own sizes or colours.
- A tool moves in a small batch with its tests, not all at once.
- Harry (2026-12-16): move everything onto the Studio first, then deal with design choices and working steps. So Minimum Spanning Tree, Travelling Salesperson and Route Inspection moved too (the earlier "wait for the Minimum Spanning Tree rework" rule is lifted); the rework happens on the Studio page.
- The top of this card lists every Decision and Mechanics tool with a green dot if it is on the Studio and a grey ring if it is still on the Shell.

## Routines
**Moving one tool**
1. Give the tool a Studio wrapper and export its props from the tool file.
2. Add it to the hub's Studio map so Developing-tools mode opens the Studio page.
3. Fold its working into key steps if it is long, and check what the old page offered (print, saved questions, sandbox) is still there or noted as waiting.
4. Check phone, tablet and laptop, then add the patch note.

## Where to read more
- `docs/architecture/DECISION_SHELL_PLAN.md` (Studio working layouts), `docs/GLOSSARY.md` section 7c
- `docs/patch-notes/2026-12-13-studio-lab.md` (the plan the next session starts from)

## For agents
- **The list at the top of the card** reads `studioRows` in `src/projectPlan/catalogue.ts`; add a tool to its `onStudio` set when it gets a Studio page (alongside the hub's `STUDIO_PAGE` map). Nothing is stored in the plan.
- **On the Studio now (Developing-tools mode):** Formulating, Graphical and Simplex Linear Programming; the Linear Programming exam page (`/studio-lab`); the five Game theory tools (Pay-off Matrices, Play-Safe and Stability, Dominance, Mixed Strategies, Games as Linear Programmes); Work Done, Energy, Power and Elastic Strings. **Every Decision and Mechanics tool in the list is now on the Studio** (Minimum Spanning Tree, Travelling Salesperson, Route Inspection, the five Critical Path tools, Network Flows, Dimensional Analysis joined on 2026-12-16; Network Fundamentals and Network Modelling, new on main, joined on 2026-12-17). Hubs: the `STUDIO_PAGE` maps in `src/tools/Decision/DecisionOverview.tsx` and `src/tools/FurtherMechanics/FurtherMechanics.tsx`; a violet "Studio" tag marks each one.
- **A wrapper** is about ten lines: `src/tools/TeacherTools/Studio<Tool>.tsx`, `export const <tool>Props` in the tool file, a registry entry with `enabled: false`, a `STUDIO_PAGE` line, and its own working fold if needed (`lpCondense.ts` is the model).
- **What the Studio page now does for these tools** (`StudioSkill`): the tool's own canvas, or the network when it has none; the matrix under the picture when the problem shows one; the key (`legend`) and `canvasFooter`; a topic's `when` choice (course, practice) carries with it, and the top options (Course, Practice) are not in Customise; the topic menu is grouped by the tool's `chooser` groups; an exam-style question (`problem.exam`) opens the exam page (`StudioQuestion`) with the tool's canvas. The Critical Path tools pass `shell` to `CpaTool` (`<CpaTool home=… shell={…StudioSkill…} />`).
- **The developing picture on a phone** (2026-12-16): the working pop-up on a phone pinned only a graph or a mechanics diagram, so a network, flow or critical-path picture was missing from the working. `PhoneWorking` now takes `shown` and pins the tool's own picture at a step (a `data-developing-picture` box, 34vh, scrolling sideways like the old page). Audited on every Critical Path topic at 390px: the picture is there at every step and changes as the working goes (Changes: only 3 picture states over 15 steps, which is how that tool's views are written). Flows and the other network tools use the same pin; check each by eye.
- **Pictures that belong together, one page each (2026-12-16, Harry):** on a Studio page the Critical Path pictures that used to be stacked or switched with ‹ › (network, cascade chart, histogram being built, floats, quick sums, list of options) are pages of one carousel (`src/shared/studio/PanelStrip.tsx`): a swipe always lands on a whole picture (mandatory snap, one page per swipe, no side scrolling), dots under the title show and jump to a page, and the page a step is about turns into view. In Studio the network, Gantt and histogram views fit their page instead of keeping a minimum width (`useInStudio()`, set by `StudioSkill`; the old pages are untouched), so the detail is in **full screen**: every picture has a button (`Expandable.tsx`, in `Figure` and the phone pin) that opens it on its own screen, asking the browser for full screen + landscape lock (Android); where it will not (iPhone) the picture stays upright and re-lays itself out when the phone is turned. It is never rotated with CSS: that fought the phone's own auto-rotate and left the picture sideways (Harry, 2026-12-16). Not yet checked on a real iPhone or Android after dropping the CSS turn; pictures are small on a phone until full screen (a tap-to-enlarge on the picture itself is an option).
- **Not carried across yet (check by eye, then fix as a card each):** the sandbox (movable vertices), the topic chooser's tile art (`FlowTileArt`), Critical Path's background worker (`generateAsync`: the Studio generates on the page, so large networks may pause), A4 worksheet sheets (`examSheet`, `skillSheet`, `questionSheet`, `printTemplates`) beyond plain print, folding long working to key steps (only Formulating, Graphical and Simplex fold), and the matrix and key layout, which is first-pass and not designed.
- **Game theory, flows, Critical Path, Dimensional Analysis, Minimum Spanning Tree, Travelling Salesperson and Route Inspection** moved with plain `StudioSkill` wrappers.
- **Shared gaps to close as tools need them:** `legend`, the matrix panel, `canvasFooter`, sandbox, `chooser`, "Send to a deck", stepping through saved questions in a lesson, Question Options and saved questions on the exam page. A parity checklist of every `DecisionShell` feature (with a test) would make "lose nothing" checkable; it is not written and is for Harry to approve as a card.
- **To decide (Harry):** whether the Studio topic menu goes once every tool is on the Studio; the cut-over from `DecisionShell`.
- Not part of this: the ToolShell restyle for the GCSE maths tools, which is being polished in place (`useRestyle`).


## Network flows is six pages on the Studio (2026-12-16)

Harry asked for the old single Network Flows tool to be split, by specification point. On the Studio it is now: **Flows** (DC1), **Cuts** (DC2), **Max flow, min cut** (DC3, and DC4's supersources folded in), **Augmenting flows** (DC5, A2), **Refining flow models** (DC6 and DC7, A2: node capacities and lower capacities) and **Network flows exam** (all exam styles, plus Explain and justify). The scopes are data in `src/tools/Decision/flowScopes.ts`; `networkFlowsProps(dev, scope)` keeps only the sub-tools and Question Options that belong, and drops the Practice switch everywhere and the Course switch where every question is one course. The generators and working are unchanged. The old `/network-flows` page is untouched until the cut-over; `/studio-network-flows?tool=…` redirects to the page that holds that sub-tool, and the Decision hub links each statement to its page in Developing-tools mode.

Ideas not built yet (Harry to decide): a "reading a flow network" starter under DC1, a "is this flow valid?" question, a DC3 question that justifies a maximal flow without finding the cut. Tile art for each page's topic menu is still to do.

**Enlarging a picture (2026-12-16):** laptop: double-click the picture, which opens as a pop-up card like the working (no button); phone and tablet: the corner button and full screen. Both are `ExpandButton` in `src/shared/studio/Expandable.tsx`, chosen by `useLayoutMode()`.

Explain and justify (provisional, 2026-12-16): split by idea into a "Reason about …" sub-tool on Cuts (DC2), Max flow (DC3), Augmenting flows (DC5) and Refining models (DC6), defined by `reason` on each scope in `flowScopes.ts`; the exam page has none. The old page keeps its single tab.

## No per-tool topic menu
A Studio skill page opened with no `?tool=` starts its first topic (replaceState, no extra history entry). The hub chooses topics, so there is no intermediate menu to land on when pressing Back.

## Standardising the working layouts
Parts: working steps, working canvas, developing picture, static diagram, picture pages. Five layouts, each defined for mobile (phone and tablet interaction) and desktop. Shown as the real pages (not mock-ups) at `/studio-layouts` (Developing-tools mode); `?working=1&wstep=N` opens a Studio page with its working open. Nothing is standardised in code until Harry picks the set.

## Two pictures at a step
Network + matrix (`PicturePair`, `parts` on the working): the phone swipes between them as snap pages (PanelStrip); the laptop keeps the network large in the Picture card and puts the matrix at the top of the Working card, where a static diagram sits, with the steps below and a tap to swap. Decided with Harry after trying large-and-small placements (above, corner, side column) on the phone and laptop. Not built yet: the picture a step is about turning to the front by itself. Planned arrangements by number of pictures stay: Together, Paged.

## Working form: steps or canvas
Decided with Harry: a phone opens the working as a written canvas, a laptop as numbered steps, and a switch in the working's header flips either (`?form=steps|canvas` fixes it, for the layouts page). Steps = numbered cards (a named action with its working beneath); on a laptop a graph or mechanics card carries its maths lines through `StepCascade`'s `body`. Canvas = one continuous page of written working (PhoneWorking, open). Still to do: rework the canvas (a thin rule, the current line kept in view), and the prompt-beside-working layout for "Working only".

## One picture model
A picture is a picture: fixed (a mechanics scene), redrawn (a network, a flow) or built (a graph) differ in content only. One picture sits large on the left of a laptop and pinned over the working on a phone; two pictures (network + matrix, a game's table + graph) use the same rule: the picture the step is about large on the left, the other over the steps with a tap to swap, and pages to swipe between on a phone. Work done's old "your working" page in the Picture card is gone (kept only for a hidden scene). The laptop working is now one component, `WorkingLayout` (picture card, optional second picture over the working, working card, split); `WorkingPopup` only adapts each kind of picture to it.

## Proportions
The laptop working shares its width as picture : working = 2:3, 1:1, 3:2 or 2:1 (`SPLITS` in `WorkingPopup`), chosen from the header, with a page default (mechanics 1:1, otherwise 2:1). Not remembered between questions yet; a per-device setting in the home menu is the natural next step.

## One View menu
The working's header holds only Question, View and close. Anything that changes how the working is shown (steps or canvas, the picture : working split, key or every step) goes in the View menu (`ViewMenu` in `WorkingPopup`); do not add another header control.

## The layout guide
`/studio-layouts` (Developing-tools mode) is the one reference for how a Decision or Mechanics tool shows its working: Pictures (none, one, two) × Device (laptop, phone) × Working (steps, canvas) × Split (laptop). A picture's kind (fixed, redrawn, built) is never a layout option. Build a tool to this guide; do not add a new arrangement without adding it here.

## The layout guide in the Project plan
Features → Layout guide shows the same guide (`LayoutGuide`) inside the Project plan. Done 2026-12-17: a tool with no picture (formulating, dimensional analysis, the lab, a mechanics question with its diagram hidden) shows the question in the left card, called Question, and its maths rows sit under each step in the working; the Simplex tableau is the developing picture (the newest tableau, with its pivot and row operations, drawn large), its words and lines are the steps. The split and the working form are not remembered per device: they are chosen for each question (a page's own proportion, steps on a laptop and canvas on a phone) and reset with the next one. Done 2026-12-17 (later): the phone's Simplex pins the current tableau at the top, as the laptop's Picture card does, and the steps and the canvas hold only the words and lines (tableaus live in the picture on both); the canvas (the open written page) has a thin rule down its left with each step numbered on it, the current step's stretch in indigo and the newest step brought into view with a little of the one before; Prim's on a table makes the network the large picture on the beat that adds an edge (`SolveStep.focus`), the table on the beat that finds the smallest entry. Decided: the sandbox (movable vertices) is not carried across, unless a generator turns out to need it. The Linear Programming lab's AS / A-level choice is made in the hub's exam menu (Any AS question, Any A-level question, then the chains), not on the page. Done 2026-12-17: an exam question with two figures (`ExamPart.figure`) shows them as a carousel in the left spot (Figure 1 first, a part's button turns to its own, a revealed answer turns to the figure it is drawn on). Remaining: exam pages do not pass `parts` (network + matrix); remembered per-question settings are not needed (set per question).
