import type { Roadmap, RoadmapStep } from "../shared/roadmap/model";

// The Linear Programming roadmap: the whole section on one page. Formulating, then Graphical, then the Simplex algorithm, each a part made of topics, each topic a few steps
// (one per level, or per piece of practice). A step is a link: the tool opens on that sub-tool and level, with any option the step needs already set in the link
// (`?tool=…&level=…&o_…`, read by DecisionShell). The written version with the reasoning for the simplex part is docs/roadmaps/linear-programming.md (keep the two in step).
// Textbook exercises are given whole, after the route, and only where everything in them can be done; the question numbers were recorded when the chapters were read
// (specs/corpus/linear-programming-styles.md), so the page says to check them against your own copy.

const href = (path: string) => (tool: string, level: number, opts: Record<string, string> = {}): string =>
  `${path}?tool=${tool}&level=${level}${Object.entries(opts).map(([k, v]) => `&o_${k}=${v}`).join("")}`;
const formulate = href("/lp-formulate");
const graphical = href("/lp-graphical");
const simplex = href("/lp-simplex");
const DECK = "/decks/lp-simplex-process";
const DECK_ORIGIN = "/decks/lp-simplex-not-origin";
const DECK_WHOLE = "/decks/lp-simplex-whole";

/** one step per level, from the tool's own level descriptions */
const levels = (make: (tool: string, level: number) => string, tool: string, label: string, subs: string[]): RoadmapStep[] =>
  subs.map((sub, i) => ({ label, sub: `Level ${i + 1}: ${sub}`, href: make(tool, i + 1) }));

const deck = (label: string, sub: string, to: string): RoadmapStep => ({ label, sub, href: to, kind: "deck" });

export const LINEAR_PROGRAMMING: Roadmap = {
  id: "linear-programming",
  title: "The Linear Programming roadmap",
  subtitle: "Formulating, graphical and the simplex algorithm, in order. Every step opens the tool ready for that level; tick it when it is done.",
  about:
    "A route through Linear Programming for a class to follow in order, the way it would follow a textbook chapter. The page has three parts (formulating, graphical, simplex), each made of topics, each topic made of steps. A step is one level of one tool, or one deck: it opens the tool on the right sub-tool and level with the option it needs already set. " +
    "Tick a step when it is done and every topic and part keeps its count. Levels do not overlap: when a step is too easy go to the next level of the same sub-tool, not back. Textbook exercises are set whole, at the end, once everything in them can be done. " +
    "Option buttons with an asterisk in a tool are extensions that are unlikely to come up: leave them for the last. The ticks are kept on this device only.",
  backTo: { label: "Decision Maths", href: "/decision-overview" },
  legacyKey: "mt-lp-roadmap-done",
  parts: [
    {
      id: "formulating",
      title: "Formulating",
      summary: "From a situation to a model: the variables, the objective and every constraint.",
      topics: [
        {
          id: "formulate-constraint", title: "Write a constraint", short: "One constraint from a short situation",
          does: "One limit at a time, so the translation from words to an inequality is practised on its own before a whole problem is built. The levels widen what the limit is made of: resource use and direct comparisons, then percentages, ratios and shares, then blends and either-or limits.",
          steps: levels(formulate, "constraint", "Write a constraint", ["Resource use and direct comparisons", "Percentages, ratios, shares, and decimal or fractional amounts", "Blends, and either-or limits worked out from the capacity"]),
          towards: "A student who can write each kind of limit is ready to build all of them into one problem.",
        },
        {
          id: "formulate-problem", title: "Formulate a problem", short: "The variables, the objective and every constraint",
          does: "The whole model from a situation: define the variables, write the objective, write every constraint and the non-negativity. The levels add the awkward wording of the limits and the objective.",
          steps: levels(formulate, "problem", "Formulate a problem", ["Resource limits and direct comparisons, with a profit or a cost per item", "Percentages, ratios, decimal amounts and fixed totals; price minus cost, a pack, another unit; integers", "Either-or limits, exactly half, a blend to minimise, a remainder or a relation between kinds substituted out"]),
          towards: "A written model is what the graphical method draws and what the simplex algorithm sets up.",
        },
      ],
    },
    {
      id: "graphical",
      title: "Graphical",
      summary: "The picture behind the algorithm: the region, its corners and the sliding objective line.",
      assumes: "Formulating is done. Students can write a model from a story.",
      topics: [
        {
          id: "graphical-region", title: "Draw the region", short: "Draw the lines, shade out, label R and find the vertices",
          steps: levels(graphical, "region", "Draw the region", ["Sloped lines on the origin side", "Adds bounds and vertical or horizontal lines, up to five constraints", "A region away from the origin, or a line through it"]),
        },
        {
          id: "graphical-solve", title: "Solve a problem", short: "Optimise by the sliding objective line or a table of the vertices",
          steps: levels(graphical, "solve", "Solve a problem", ["Maximise over a region on the origin side", "Maximise with a negative coefficient, over a region with bounds", "Minimise a cost over a region away from the origin"]),
          towards: "A tableau is a corner of this region and a pivot moves to a neighbouring corner, which is the picture the simplex part starts from.",
        },
        {
          id: "graphical-integer", title: "Integer solutions", short: "The best whole-number point, and why rounding is not enough",
          steps: levels(graphical, "integer", "Integer solutions", ["The nearest whole-number point is the best", "The nearest whole-number point is not the best, maximising or minimising"]),
        },
        {
          id: "graphical-reason", title: "Reasoning", short: "Redundant and binding constraints; what changes when the problem changes",
          steps: levels(graphical, "reason", "Reasoning", ["Notice: a redundant constraint, or which constraints are binding", "Change: the objective changes, a limit changes or a new limit is added, and the problem is solved again"]),
        },
      ],
    },
    {
      id: "simplex",
      title: "The simplex algorithm",
      summary: "The tableau, the pivot, the whole run, and what to do when the answer or the start is awkward.",
      assumes: "Formulating and the graphical method are done. Students can write a model from a story and read the corners of a region; this starts at the slack variables.",
      gate: "A student can take a worded problem, set it up, solve it by the tableau, state the answer in context with the meaning of each slack variable, and say whether it is practical.",
      topics: [
        {
          id: "simplex-start", legacyStage: 1, title: "The start", scale: "2 variables · the inequalities given", short: "Build and read a tableau",
          does: "Turns a problem into the table the algorithm works on. Nothing is solved yet: students learn the language (slack variable, objective row, which variables are in the table's unit columns) and the layout, and practise reading a finished tableau back into values.",
          can: ["Add a slack variable to each constraint", "Write the objective as P − 2x − 3y = 0", "Write the initial tableau", "Read the value of every variable and of P from a tableau"],
          steps: [
            { label: "Set up the tableau", sub: "Level 1", href: simplex("setup", 1) },
            { label: "Read a tableau", sub: "The optimal tableau, two variables", href: simplex("interpret", 1, { sxSizeR: "2x2", sxTableau: "optimal" }) },
          ],
          towards: "A student who can read a tableau can see what each row operation changes, which is what the next topic explains and the one after it practises.",
        },
        {
          id: "simplex-why", legacyStage: 2, title: "Why it works", scale: "2 variables · the graph and the table together", short: "The idea before the procedure",
          does: "Gives the reasons before the rules. A tableau is a corner of the feasible region; a pivot moves to a neighbouring corner that is better; the algorithm stops when no neighbour improves P. The deck sets the graph beside the table so every step has a picture.",
          can: ["Say why the most negative entry is the way to go", "Say what the ratio test is for", "Say what the row operations do", "Say what the bottom row says when it stops"],
          steps: [deck("The deck: how the simplex works", "Lesson slides, the graph beside the table", DECK)],
          tip: "Run this as the lesson on the board; there is no tool practice here.",
          towards: "The pivot rules arrive in the next topic as reasons, not recipes: why that column, why the smallest θ, why the pivot row is divided first.",
        },
        {
          id: "simplex-run", legacyStage: 3, title: "One step, then the whole run", scale: "2 variables · one step, then to the optimum", short: "The procedure, on its own",
          does: "Practises the procedure with nothing else going on. First one pivot, with the pivot given so the arithmetic is separate from the choice, then the student chooses it, then the whole run to the optimum. Fractions and the θ-values are met here, on small numbers.",
          can: ["Choose the pivot column, then the row from the θ-values", "Divide the pivot row and clear the column", "Repeat until no negative is left in the objective row"],
          steps: [
            { label: "Solve: one iteration", sub: "Level 1, pivot given: the row operations only", href: simplex("solve", 1, { sxWork: "one", sxPivot: "given" }), group: "One step" },
            { label: "Solve: one iteration", sub: "Level 1, the student chooses", href: simplex("solve", 1, { sxWork: "one" }), group: "One step" },
            { label: "Solve a problem", sub: "Level 1: two iterations", href: simplex("solve", 1), group: "The whole run" },
          ],
          towards: "A secure two-variable run is the base for everything after it: from here the problem changes, the procedure does not.",
        },
        {
          id: "simplex-words", legacyStage: 4, title: "In words, three variables", scale: "3 variables · a story or a table", short: "A real situation, three variables",
          does: "The same procedure with a context. The problem arrives as a story or a table, so students must formulate, simplify and set up before they pivot, and read the answer back in the story: what each slack variable means, with its units. Three variables mean three pivots and a tableau they can no longer check on a graph.",
          can: ["Simplify the constraints and set up from a story", "Take three iterations", "Say what a slack variable means in the story, with its units", "Say why a tableau is not optimal"],
          steps: [
            { label: "Set up the tableau", sub: "Level 2", href: simplex("setup", 2), group: "Setting up" },
            { label: "Solve: one iteration", sub: "Level 2: part-way through a run", href: simplex("solve", 2, { sxWork: "one", sxStart: "later" }), group: "The run" },
            { label: "Solve a problem", sub: "Level 2: words or a table", href: simplex("solve", 2), group: "The run" },
            { label: "Read a tableau", sub: "A tableau that is not yet optimal, three variables", href: simplex("interpret", 1, { sxSizeR: "3x3", sxTableau: "part" }), group: "Reading it back" },
          ],
          towards: "Students can now run the algorithm on a real problem and explain the answer. The next two topics ask harder questions of the answer and of the setup.",
        },
        {
          id: "simplex-practical", legacyStage: 5, title: "Whole numbers: is it practical?", scale: "2 to 4 variables · interpreting the answer", short: "Is the answer practical?",
          does: "Asks whether the answer makes sense. A fractional optimum cannot be made, so students use the optimum as an upper bound and find the best practical plan. Level 1 is two variables, testing the whole-number points around the optimum; rounding down is never the best plan, so the check is needed every time. Level 2 is three or four variables, rounding down and then using the room left; rounding to the nearest always breaks a limit. Being given the inequalities or forming them from a situation is an option at either level.",
          can: ["Say why a fractional optimum is not practical", "Test the whole-number points around the optimum and choose the best", "Round down, find the room left and add where it fits, checking the bound", "Know that rounding to the nearest can break a constraint"],
          steps: [
            { label: "Is it practical?", sub: "Level 1: two variables, test the points around the optimum", href: simplex("practical", 1), group: "Two variables" },
            { label: "Is it practical?", sub: "Level 1, from a situation: form the problem first", href: simplex("practical", 1, { sxCtxP: "story" }), group: "Two variables" },
            { label: "Is it practical?", sub: "Level 1, Method: Round Down And Add", href: simplex("practical", 1, { sxWholeM: "room" }), group: "Two variables" },
            { label: "Is it practical?", sub: "Level 2: three variables, round down and use the room left", href: simplex("practical", 2), group: "Three or four variables" },
            { label: "Is it practical?", sub: "Level 2, from a situation or a table", href: simplex("practical", 2, { sxCtxP: "story,table" }), group: "Three or four variables" },
            { label: "Is it practical?", sub: "Level 2, 4 × 4 (an extension)", href: simplex("practical", 2, { sxSize: "4x4" }), group: "Three or four variables" },
            { label: "Solve a problem", sub: "Level 1: the whole run, then ask if it is practical", href: simplex("solve", 1, { sxWhole: "on" }), group: "After a run" },
            deck("The deck: why rounding fails", "Why the simplex answer may not be a plan: the bound, the whole-number points around the optimum, and the best practical plan", DECK_WHOLE),
          ],
          towards: "This closes the loop between the algorithm and the situation it came from; the last topic widens which problems the algorithm can be started on.",
        },
        {
          id: "simplex-origin", legacyStage: 6, title: "When it does not start at the origin", scale: "2 to 3 variables · a change of form first", short: "Minimise, ≥, bounds, equalities",
          does: "Problems the algorithm cannot start on as they stand. A minimise, a ≥ constraint, a lower bound or an equality each needs a change of form before the first pivot, and a tableau read backwards recovers the problem. Take the four forms one at a time before mixing them, and treat a lower bound or equation as a row only once the substitution method is secure. A ≥ constraint or an equality can be a small, two-variable problem so the practice stays on the change of form.",
          can: ["Minimise by maximising P = −C", "Rewrite a ≥ constraint and start by pivoting on a negative entry", "Handle y ≥ 4 by Y = y − 4 or as one more constraint", "Handle an equation as two inequalities or as a row", "Go from a tableau back to the problem"],
          steps: [
            { label: "Non-standard: Minimise", sub: "Level 2", href: simplex("forms", 2, { sxForms: "min" }), group: "Each starting form on its own" },
            { label: "Non-standard: A ≥ constraint", sub: "Level 2", href: simplex("forms", 2, { sxForms: "ge" }), group: "Each starting form on its own" },
            { label: "Non-standard: A lower bound", sub: "Level 1", href: simplex("forms", 1), group: "Each starting form on its own" },
            { label: "Non-standard: An equality", sub: "Level 3", href: simplex("forms", 3), group: "Each starting form on its own" },
            { label: "Lower bound as a constraint", sub: "Level 1, Method: Keep As A Constraint", href: simplex("forms", 1, { sxMethod: "rows" }), group: "A second method" },
            { label: "Equality as a row", sub: "Level 3, Method: Keep As A Row", href: simplex("forms", 3, { sxMethod: "rows" }), group: "A second method" },
            { label: "Make it feasible", sub: "Level 2: a negative right-hand side, the pivot that fixes it", href: simplex("forms", 2, { sxStage2: "feasible", sxForms: "ge" }), group: "The start, and back again" },
            { label: "Make it feasible, then one pivot", sub: "Level 2", href: simplex("forms", 2, { sxStage2: "plus", sxForms: "ge" }), group: "The start, and back again" },
            { label: "Make it feasible: an equality", sub: "Level 3", href: simplex("forms", 3, { sxStage3: "feasible" }), group: "The start, and back again" },
            { label: "Read a tableau", sub: "Level 2: the problem the tableau shows", href: simplex("interpret", 2), group: "The start, and back again" },
            deck("The deck: when the origin is not allowed", "Why a ≥ limit cuts the origin off, the first pivot onto the region, minimising by maximising −C, a lower bound and an equality", DECK_ORIGIN),
          ],
          towards: "The whole of DD3 and DD4 in one setting. What is left is the exam-style chain (below), which the tools do not build.",
        },
      ],
    },
  ],
  notes: [
    {
      title: "Textbook exercises",
      intro: "Set a whole exercise, not single questions, and only once everything in it can be done. So they come at the end of the route, not topic by topic.",
      items: [
        { heading: "Cambridge Exercise 4A", tag: "After formulating", good: true, text: "Formulating a linear programme from a situation: the Formulating part of this route." },
        { heading: "Cambridge Exercise 4B", tag: "After graphical", good: true, text: "Solving graphically, including the whole-number question: the Graphical part of this route." },
        { heading: "Cambridge Exercise 4C", tag: "After the simplex part", good: true, text: "Every question recorded from it (1 to 10) is a skill covered by the end of the simplex part: the initial tableau, choosing the pivot, one iteration, solving, reading the values, a story with a zero slack, minimising, and the study-and-sleep problem. Question 8 also asks whether a different first pivot column changes the final tableau: students can try that by hand (the tool does not ask it)." },
        { heading: "Cambridge Mixed practice", tag: "After all three parts", good: true, text: "It mixes graphical and simplex questions, so it can only be set once the graphical and simplex work are both done." },
        { heading: "Oxford Exercises 30.1A and 30.1B", tag: "not placed on this route", text: "Parts of them fit the words, whole-number and non-standard topics, but 30.1B includes a question about a miscopied number that makes the problem infeasible or unbounded, which neither the tools nor this route cover, so it cannot be set whole. 30.1A is still to be placed once its questions are checked against the book." },
      ],
      footnote: "Cambridge is chapter 4 of the Cambridge book; Oxford is chapter 30 of the Oxford book. The questions were recorded when the chapters were read: check an exercise against your own copy before you set it.",
    },
    {
      title: "Not in the tools: use the books",
      items: [
        { heading: "The parameter k in a tableau, a tableau that shows the problem is unbounded, a miscopied number that makes it infeasible", text: "Cambridge MP12, MP6; Oxford Ex30.1B 12. Left for the exam-style pass." },
        { heading: "The full exam chains", text: "Cambridge MP10 and MP11 are AQA past-paper questions. The tools build the skills; the chain is the exam-style pass, not built yet." },
        { heading: "A zero-sum game as a linear programme", text: "Oxford section 30.2. It belongs to the game theory chapter." },
      ],
    },
  ],
};
