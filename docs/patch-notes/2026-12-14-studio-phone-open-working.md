Strand: Maths

## 2026-12-14 — Studio phone working: an open page, not folded lines

- On a phone the Studio working pop-up (`WorkingPopup` → `PhoneWorking`) now keeps every step so far open at reading size (16px steps, tableaus at full width, no shrink), like the old Decision-shell phone page, instead of folding finished steps to one small line. Back / Next and "Step n of N" still reveal it step by step, and the page scrolls so the newest step sits at the top with the step before it above. A pinned graph (graph tools) stays at the top.
- The open page is plain: no outline round each step, no tick or number badge, just the step's words (14px) then its tableau (drawn larger, 1.25×), like the old phone page.
- Phone only: tablets and laptops keep their split layout. `PhoneWorking` gained an `open` prop; the default (folded) behaviour is unchanged for other callers.
- Checked at 390×800 on Studio Simplex: no sideways scroll, no console errors.

- One shared content renderer: `StepContent` now draws every step's written working in the Studio pop-up (Simplex tableaus, Formulating and Graphical LP rows), from one set of sizes (`PAGE`): so Graphical LP and Formulating match Simplex (plain ink, same size) instead of their own 18px blue. A new kind of working is one branch there. See `docs/architecture/DECISION_SHELL_PLAN.md`.

- Every Decision and Mechanics tool that writes its working now uses it: Simplex, Formulating, Graphical LP, the five Game Theory tools and Dimensional Analysis (their phone page is now `OpenSolution`, replacing five separate per-tool phone renderers) and Work Done, Power, Energy and Elastic (new: a diagram, then the working, instead of the picture-and-card layout). `StepContent` gained `dimView`, `gameView` and `mechView`. Diagram tools (networks, flows, CPA) are not yet on it.

- **Mechanics on Studio:** Work Done, Energy, Power and Elastic Strings now have Studio pages (`/studio-work-done`, `/studio-energy`, `/studio-power`, `/studio-elastic`, Developing-tools mode, `enabled: false`), each a ~10-line wrapper over the tool's new `<tool>Props` export; the Further Mechanics hub opens them in Developing-tools mode. Studio now shows a tool's `devNotice` (the "Still in development" banner). In the working pop-up on a phone the diagram is pinned above the steps (`MechPinned`: built up step by step when the question builds it, whole otherwise, none when hidden); on a laptop the pop-up is unchanged. The four tools have no `exam` config, so nothing to carry over. Classic routes untouched.

- **Studio fixes:** the mechanics question card now shows the tool's own canvas (blurred diagram with Reveal Full / Build Diagram, and the givens) instead of nothing when the diagram is blurred (`MECH_STAGE.blankCanvas` / `figureInStudio`). The (i) beside a Question Option in the Studio sheet is now a shared `InfoTip`: hover or focus (a tap on touch) pops a dark text box out; no inline paragraph.

- **Round of fixes:** the Studio "Topics" button goes back to the hub page the student came from (history back, else the tool's hub) instead of the tool's own topic menu; the hub's four section tabs share the width evenly on every screen; the full-screen question card gives a question with no picture the whole card (it was capped at 42% and clipped); the ink opener is a slim tab fixed to the right edge on every screen (no round button).

- **Studio question page, round 3:** the "Still in development" banner is off the Studio pages; the New question button sits at the right edge; Reveal answer opens a small pop-up (Esc or × closes) instead of a strip on the card; on a laptop the page no longer scrolls: the figure and the question column are capped to a share of the screen height (graph and tables 46vh, mechanics 32vh, question text 56vh), so the card hugs its content and nothing runs off the bottom (checked at 1366×768, 1920×1080 and 1024×768); `QuestionText` has a `flat` option (no grey box round the maths) used on every Studio page, so words and maths sit on the card the same way; the enlarged question uses one type scale (a normal question one size, a long one a notch smaller) for both layouts.

Agent: Claude Code
Notes: Maths Tools — Build Log (agent:claude-code)
- The development banner is removed from every page (DecisionShell, SpecLanding, Flashcards, Studio); `devNotice` and `mcNotice` are gone.
- Studio question card: a tool can give its own Studio layout (`questionStage.studio`). Mechanics now draws the diagram alone in its cell (blur, Reveal Full, Build Diagram) and writes the givens under the question text; a hidden diagram leaves no empty cell. The enlarged question uses the same layout.
- Laptop and tablet: the card fills the space between header and bottom without scrolling the page; the enlarge button, Show the working, Reveal answer and New question float together at the bottom right (phone keeps the row under the card and a floating New question).
- Decision and Mechanics hubs (`SpecLanding`) redesigned: a tinted page, a coloured accent per chapter, tinted tool headers, Title Case for chapters, tools, skills and tabs; the home grid fills the screen and a chapter shows its tools in 2–3 columns on a laptop, so neither scrolls. "Covers in the specification" is now a fold-out under each tool.
- The working pop-up on a laptop uses the phone's open page (no blue box, no cell outlines), enlarged for projection; mechanics shows the diagram alone on the left.
- The enlarged question scales its diagram to the space (a long thin picture goes full width under the words), and a new question opens large by default on a laptop or tablet; a tick in the enlarged view switches that off (remembered on the device).
- Hub chapter pages go back to a single scrolling column (only the hub front page is fitted to the screen); the question card's enlarge button is back in the question's top corner; Show the working floats bottom left; the "open each new question large" tick moved into the … menu; the enlarged question carries Show the working and Reveal answer.
- Question Options apply straight away (no Done button; a change to the numbers gives a new question at once) and the (i) is smaller. The laptop working pop-up's text is smaller and its top question strip is replaced by a Question button that shows it as a pop-up.
- Working pop-up on a laptop: a tool with no diagram (Simplex, Formulating) keeps the canvas (the working) on the left with only the reasons on the right; Next step sits in the corner again; the question text on the card is smaller.
- Mechanics working pop-up (laptop) is Canvas and Reasons: the diagram, when it does not change, sits above the reasons on the right and the working fills the canvas; a Build Diagram question keeps the picture panel.
- The working pop-up's right column is 42% wide and a static mechanics picture there opens large in a pop-up when pressed.
- Mechanics working canvas uses the shared working page (heading, centred column, newest in blue) like every canvas tool; the enlarge button sits on the corner border of the picture panel; Decision and Mechanics hub cards are the same height.
- Studio working pop-up canvases show no blue 'current line' and no step number badges, as on the phone (the old shell keeps them).
- Removed the 'open each new question large' option: a new question stays on the card (the enlarge button opens it large).
- Build Diagram now carries into the working: if the teacher presses Build Diagram on a blurred diagram, the working pop-up (and the phone page) draws the picture up step by step; Reveal Full keeps it whole.
- The working pop-up has one way to see the question again: the Question button and pressing the picture both open the Enlarged Question (question, givens and picture) over the working, and the picture keeps what was chosen (Reveal Full or Build).

- Glossary §7c and the Decision shell plan name the working layouts (Canvas and Reasons, Picture and Page, Written Page, Reference Picture, Building Picture, Question Card, Enlarged Question).
