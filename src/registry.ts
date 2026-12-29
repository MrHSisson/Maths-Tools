// ═══════════════════════════════════════════════════════════════════════════════
// TOOL REGISTRY — the single source of truth for every tool in the app.
//
// Registering a new tool is ONE entry here. App.tsx generates the route
// (lazy-loaded, so each tool is its own chunk) and LandingPage.tsx renders the
// card — neither file needs editing.
//
//   { id: 'my-new-tool', path: '/my-new-tool', name: 'Display Name',
//     description: 'One sentence.',
//     load: () => import('./tools/Category/MyNewTool') }
//
// Add `enabled: false` only if the tool is not live yet: it is then listed only in Developing-tools mode
// (the route still works for direct URL access). That is the whole of a tool's visibility: live, or not live.
//
// Pages that are not tools (the dashboard, the technique previews) go in PAGES below: they are never listed on
// the landing page and have no state of their own.
// ═══════════════════════════════════════════════════════════════════════════════

import type { ComponentType } from 'react';

interface ToolMeta {
  id: string;
  path: string;
  name: string;
  description: string;
  enabled?: boolean;
  /** Optional sub-group within its category (e.g. 'Place value & decimals'). The landing page draws a
   *  sub-heading per group, in order of first appearance in the category; tools without one stay ungrouped. */
  group?: string;
  /** Old addresses that still work: each redirects (keeping any query string) to `path`. Use when a route is renamed so saved links and printed sheets keep opening the tool. */
  aliases?: string[];
  /** The id of a hub page this tool is opened from (Decision Maths' spec-code page). The landing page leaves the tool's own card out and shows the hub's;
   *  the tool is still found by the search box, and its route is unchanged. */
  hub?: string;
  /** The page `load` opens. Under the device's Design setting (`src/shared/designMode.ts`) a tool can have a second page:
   *  `newLoad` opens in place of `load` when Design is New (`load` is then the Classic page), and `classicLoad` opens in place of `load` when Design is Classic
   *  (`load` is then the new page). A tool with neither has one page for both. */
  load: () => Promise<{ default: ComponentType }>;
  newLoad?: () => Promise<{ default: ComponentType }>;
  classicLoad?: () => Promise<{ default: ComponentType }>;
}

interface CategoryMeta {
  hideOnMobile?: boolean;
  name: string;
  /** Top-level subject the landing page groups this category under.
   *  Defaults to "GCSE Maths" when omitted. Set "A-Level" for A-Level strands (Pure, Decision); "Classroom" for the Classroom tab (the Visualiser, classroom sandboxes and the Workshop pages). */
  subject?: string;
  tools: ToolMeta[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Generators',
    hideOnMobile: true,
    tools: [
      { id: 'times-tables', path: '/times-tables', aliases: ['/timestables'], name: 'Times Tables', description: 'Generate PDFs designed to test and improve TimesTable fluency', load: () => import('./tools/Generators/TimesTablesGenerator'), classicLoad: () => import('./classic/TimesTablesGenerator') },
      { id: 'negative-operations', path: '/negative-operations', name: 'Negative Operations', description: 'Generate PDFs designed to test and improve operations with negative numbers', load: () => import('./tools/Generators/NegativeOperationsGenerator'), classicLoad: () => import('./classic/NegativeOperationsGenerator') },
      { id: 'multiplication-methods', path: '/multiplication-methods', name: 'Multiplication Methods', description: 'Generate PDFs designed to test and improve use of multiplication methods', load: () => import('./tools/Generators/MultiplicationGenerator'), classicLoad: () => import('./classic/MultiplicationGenerator') },
      { id: 'functional-skills', path: '/functional-skills', name: 'Functional Skills', description: 'Generate PDFs designed to test functional skills such as number bonds, addition, subtraction and more', load: () => import('./tools/Generators/FunctionalSkillsGenerator'), classicLoad: () => import('./classic/FunctionalSkillsGenerator') },
    ],
  },
  {
    name: 'Number',
    tools: [
      { group: 'Number sense', id: 'comparing-ordering-numbers', path: '/comparing-ordering-numbers', name: 'Ordering Numbers', description: 'Compare and order decimals and negative numbers, with teacher-tailorable misconception traps and a step-by-step place-value table.', load: () => import('./tools/Number/ComparingOrderingNumbers') },
      { group: 'Powers & standard form', id: 'indices', path: '/indices', name: 'Indices', description: 'Index notation, the laws of indices, zero, negative and fractional powers, and common-base equations, with Depth questions and lessons.', load: () => import('./tools/Number/Indices') },
      { group: 'Powers & standard form', id: 'standard-form', path: '/standard-form', name: 'Standard Form', description: 'Convert to and from standard form, multiply, divide, add and subtract, and compare and order numbers, including negative powers of 10.', load: () => import('./tools/Number/StandardForm') },
      { group: 'Number sense', id: 'powers-of-ten', path: '/powers-of-ten', name: 'Powers of 10', description: 'Use a place value table to scale by powers of 10', load: () => import('./tools/Number/PowersOfTen') },
      { group: 'Number sense', id: 'rounding', path: '/rounding', name: 'Rounding', description: 'Round to the nearest 10, 100, 1000, decimal places and significant figures, using labelled and blank number lines.', load: () => import('./tools/Number/Rounding') },
      { group: 'Number sense', id: 'estimation', path: '/estimation', name: 'Estimation', description: 'Develop estimation skills by rounding numbers to make calculations easier', load: () => import('./tools/Number/Estimation') },
      { group: 'Calculation', id: 'integer-add-and-subtract', path: '/integer-add-and-subtract', name: 'Integers +/−', description: 'Practice adding and subtracting positive and negative numbers using number lines', load: () => import('./tools/Number/IntegerAddSub') },
      { group: 'Calculation', id: 'decimal-addition-subtraction', path: '/decimal-addition-subtraction', name: 'Decimals +/−', description: 'Add and subtract decimals using a place value table, from lining up the point to placeholder zeros and exchanging across a zero.', load: () => import('./tools/Number/DecimalAddSub') },
      { group: 'Calculation', id: 'order-of-operations', path: '/order-of-operations', name: 'Order of Operations', description: 'Work out expressions with brackets, indices, roots, fraction bars, negatives and decimals, and spot or fix BIDMAS mistakes, with working that boxes each step in order.', load: () => import('./tools/Number/OrderOfOperations') },
      { group: 'Fractions, decimals & percentages', id: 'add-subtract-fractions', path: '/add-subtract-fractions', name: 'Fractions +/−', description: 'Add and subtract fractions and mixed numbers, with common denominators, scaling and LCM methods', load: () => import('./tools/Number/FractionsAddSub') },
      { group: 'Fractions, decimals & percentages', id: 'multiply-divide-fractions', path: '/multiply-divide-fractions', name: 'Fractions ×/÷', description: 'Multiply and divide fractions and mixed numbers using Keep, Flip, Change', load: () => import('./tools/Number/FractionMultDiv') },
      { group: 'Fractions, decimals & percentages', id: 'percentages', path: '/percentages', name: 'Percentages', description: 'Find percentages of amounts, calculate percentage increase/decrease, and work backwards with reverse percentages', load: () => import('./tools/Number/Percentages') },
    ],
  },
  {
    name: 'Algebra',
    tools: [
      { group: 'Expressions', id: 'collecting-like-terms', path: '/collecting-like-terms', name: "Collecting Like Terms", description: "Practise identifying and collecting like terms across single and multiple variable expressions, from basic addition to multi-variable simplification.", load: () => import('./tools/Algebra/CollectingLikeTerms') },
      { group: 'Expressions', id: 'expanding-brackets', path: '/expanding-brackets', name: 'Expanding Brackets', description: 'Expand single and double brackets with step-by-step working', load: () => import('./tools/Algebra/ExpandingBrackets') },
      { group: 'Expressions', id: 'surds', path: '/surds', name: "Surds", description: "Simplify, combine, expand and rationalise surds across five interlocking skills.", load: () => import('./tools/Number/Surds') },
      { group: 'Solving equations', id: 'solving-linear-equations', path: '/solving-linear-equations', name: 'Linear Equations', description: 'Solve equations where the unknown occurs more than once', load: () => import('./tools/Algebra/SolvingLinearEquations') },
      { group: 'Solving equations', id: 'simultaneous-equations-elimination', path: '/simultaneous-equations-elimination', name: 'Simultaneous: Elimination', description: 'Solve simultaneous equations, including rearranging', load: () => import('./tools/Algebra/SimultaneousEquations') },
      { group: 'Solving equations', id: 'simultaneous-equations-substitution', path: '/simultaneous-equations-substitution', name: 'Simultaneous: Substitution', description: 'Solve Simultaneous Equations (including Non-Linear) by Substitution', load: () => import('./tools/Algebra/NonLinearSimEq') },
      { group: 'Solving equations', id: 'completing-the-square', path: '/completing-the-square', name: 'Completing the Square', description: 'Rewrite and solve quadratic expressions in completed square form', load: () => import('./tools/Algebra/CompletingTheSquare') },
      { group: 'Solving equations', id: 'iterations', path: '/iterations', name: 'Iteration', description: 'Find roots to equations using iterative methods', load: () => import('./tools/Algebra/Iterations') },
      { group: 'Graphs', id: 'equations-of-lines', path: '/equations-of-lines', name: 'Equations of Lines', description: 'Use co-ordinates and line equations to find properties of lines', load: () => import('./tools/Geometry/EquationsOfLines') },
    ],
  },
  {
    name: 'Ratio & Proportion',
    tools: [
      { group: 'Ratio', id: 'fractions-of-amounts', path: '/fractions-of-amounts', name: 'Fractions of Amounts', description: 'To find a fraction of an amount', load: () => import('./tools/Proportion/FractionsOfAmounts') },
      { group: 'Ratio', id: 'ratio-manipulation', path: '/ratio-manipulation', aliases: ['/fraction-to-ratio'], name: 'Ratio Manipulation', description: 'Form, simplify and scale ratios, and change between ratios and fractions', load: () => import('./tools/Proportion/RatioManipulation') },
      { group: 'Ratio', id: 'ratio-sharing', path: '/ratio-sharing', name: 'Ratio Sharing', description: 'Sharing amounts using the total, a known amount or known difference', load: () => import('./tools/Proportion/RatioSharingTool') },
      { group: 'Proportion & rates', id: 'recipes', path: '/recipes', name: 'Recipes', description: 'Find amounts of ingredients by scaling recipes and understanding limiting factors', load: () => import('./tools/Proportion/RecipesTool') },
      { group: 'Proportion & rates', id: 'best-buys', path: '/best-buys', name: 'Best Buys', description: 'To find the best value from two prices', load: () => import('./tools/Proportion/BestBuys') },
      { group: 'Proportion & rates', id: 'speed-distance-time', path: '/speed-distance-time', name: "Speed, Distance & Time", description: "Find speed, distance or time from the other two, using ratio-table scaling.", enabled: true, load: () => import('./tools/Proportion/SpeedDistanceTime') },
    ],
  },
  {
    name: 'Geometry',
    tools: [
      { group: 'Angles', id: 'basic-angle-facts', path: '/basic-angle-facts', name: 'Angles: Facts', description: 'Find missing angles from right angles, on straight lines and around a point', load: () => import('./tools/Geometry/BasicAngleFacts') },
      { group: 'Angles', id: 'angles-in-triangles', path: '/angles-in-triangles', name: 'Angles: Triangles', description: 'Find missing angles using triangle properties - including split triangles and exterior angles', load: () => import('./tools/Geometry/AnglesInTriangles') },
      { group: 'Angles', id: 'angles-in-quadrilaterals', path: '/angles-in-quadrilaterals', name: 'Angles: Quadrilaterals', description: 'Find missing angles using quadrilateral properties - including kites and arrowheads', load: () => import('./tools/Geometry/AnglesInQuadrilaterals') },
      { group: 'Angles', id: 'angles-in-parallel-lines', path: '/angles-in-parallel-lines', name: 'Angles: Parallel Lines', description: 'Explore corresponding, alternate and co-interior angles formed by a transversal cutting parallel lines', load: () => import('./tools/Geometry/AnglesInParallelLines') },
      { group: 'Angles', id: 'bearings', path: '/bearings', name: 'Bearings', description: 'Identify bearings from diagrams with North lines - two-point and three-point routes', load: () => import('./tools/Geometry/Bearings') },
      { group: 'Shapes & measures', id: 'perimeter-and-area', path: '/perimeter-and-area', aliases: ['/perimeter'], name: 'Perimeter & Area', description: 'Find the perimeter and area of squares, rectangles, triangles, parallelograms, trapezia and rectilinear shapes, on a grid and with algebra', load: () => import('./tools/Geometry/PerimeterArea') },
      { group: 'Shapes & measures', id: 'circle-properties', path: '/circle-properties', name: 'Circle Properties', description: 'Find the circumference, area and arc lengths of circles and sectors', load: () => import('./tools/Geometry/CircleProperties') },
    ],
  },
  {
    name: 'Probability & Statistics',
    tools: [],
  },
  {
    name: 'Interactive Tools',
    hideOnMobile: true,
    tools: [
      { group: 'Sandboxes & explorers', id: 'algebra-tiles', path: '/algebra-tiles', name: 'Algebra Tiles', description: 'Interactive sandbox for dragging and manipulating algebra tiles', load: () => import('./tools/Interactive/AlgebraTiles') },
      { group: 'Sandboxes & explorers', id: 'negative-counters', path: '/negative-counters', name: 'Negative Counters', description: 'Interactive sandbox for positive and negative counters — build numbers, make zero pairs, add and subtract directed numbers', load: () => import('./tools/Interactive/NegativeCounters') },
      { group: 'Sandboxes & explorers', id: 'parallel-lines-explorer', path: '/parallel-lines-explorer', name: 'Parallel Lines Explorer', description: 'Interactive canvas for exploring angles formed when a transversal crosses parallel lines — drag, reveal, and explore', load: () => import('./tools/Interactive/ParallelLinesInteractive') },
      { group: 'Games', id: 'maths-words-bingo', path: '/maths-words-bingo', name: 'Maths Words Bingo', description: 'Class bingo where the clues are definitions, symbols and pictures instead of the words themselves, plus unit topic sets (number key words, answers with a hint, times tables, collecting like terms)', load: () => import('./tools/Interactive/WordsBingo') },
      { group: 'Games', id: 'maths-words-hangman', path: '/maths-words-hangman', name: 'Maths Words Hangman', description: 'Hangman with maths clues: work out the hidden word from a definition, symbol or picture before the balloons pop', enabled: false, load: () => import('./tools/Interactive/WordsHangman') },
      { group: 'Games', id: 'maths-words-pairs', path: '/maths-words-pairs', name: 'Maths Words Pairs', description: 'A memory game: match each maths word to its definition, symbol or picture', enabled: false, load: () => import('./tools/Interactive/WordsPairs') },
      { group: 'Sandboxes & explorers', id: 'grapher', path: '/grapher', name: 'Grapher Lab', description: 'Test bench for the embeddable SmartGrapher — try every curve type and custom conditions live', enabled: false, load: () => import('./tools/Interactive/GrapherLab') },
    ],
  },
  {
    name: 'Pure Mathematics',
    subject: 'A-Level',
    tools: [
      { id: 'a-level-pure', path: '/a-level-pure', name: 'Pure Mathematics', description: 'Proof, algebra, geometry, calculus and vectors. Chapters A–J.', enabled: false, load: () => import('./tools/ALevel/Pure') },
      { hub: 'a-level-pure', id: 'factor-theorem', path: '/factor-theorem', name: 'Factor Theorem', description: 'Factorise and solve polynomials using the factor theorem — Year 12 (x − c) and Year 13 (ax − b)', enabled: false, load: () => import('./tools/Algebra/FactorTheorem') },
      { hub: 'a-level-pure', id: 'solving-trig-equations', path: '/solving-trig-equations', name: 'Solving Trig Equations', description: 'Solve sin, cos and tan equations in a given range, in degrees or radians, with a graph that builds up the solutions step by step', enabled: false, load: () => import('./tools/Algebra/SolvingTrigEquations') },
      { hub: 'a-level-pure', id: 'partial-fractions', path: '/partial-fractions', name: 'Partial Fractions', description: 'Split a fraction p(x)/q(x) into two or three partial fractions, including repeated factors and dividing first when the numerator is too big', enabled: false, load: () => import('./tools/Algebra/PartialFractions') },
      { hub: 'a-level-pure', id: 'binomial-expansion', path: '/binomial-expansion', name: 'Binomial Expansion', description: 'Expand (a + bx)ⁿ for negative and fractional n, expand fractions (with and without partial fractions), state and overlap ranges of validity, find unknown constants and approximate', enabled: false, load: () => import('./tools/Algebra/BinomialExpansion') },
    ],
  },
  {
    name: 'A-Level Statistics',
    subject: 'A-Level',
    tools: [
      { id: 'a-level-statistics', path: '/a-level-statistics', name: 'Statistics', description: 'Sampling, data, probability, distributions and hypothesis testing. Chapters K–O.', enabled: false, load: () => import('./tools/ALevel/Statistics') },
    ],
  },
  {
    name: 'A-Level Mechanics',
    subject: 'A-Level',
    tools: [
      { id: 'a-level-mechanics', path: '/a-level-mechanics', name: 'Mechanics', description: 'Units, motion, forces and moments. Chapters P–S.', enabled: false, load: () => import('./tools/ALevel/Mechanics') },
    ],
  },
  {
    name: 'Decision Mathematics',
    subject: 'A-Level',
    tools: [
      { id: 'decision-overview', path: '/decision-overview', aliases: ['/decision'], name: 'Decision Maths', description: 'AQA 7367 Discrete (DA–DG): open a part of the specification to find its question generators.', load: () => import('./tools/Decision/DecisionOverview') },
      { hub: 'decision-overview', id: 'network-fundamentals', path: '/network-fundamentals', name: 'Network Fundamentals', description: 'DB1 · Interpret weighted networks, convert between diagrams and matrices and find least distances', enabled: false, load: () => import('./tools/Decision/NetworkFundamentals') },
      { hub: 'decision-overview', id: 'network-modelling', path: '/network-modelling', name: 'Network Modelling', description: 'DB5 · Choose, modify and evaluate network models', enabled: false, load: () => import('./tools/Decision/NetworkModelling') },
      { hub: 'decision-overview', id: 'minimum-spanning-tree', path: '/minimum-spanning-tree', name: 'Minimum Spanning Tree', description: 'Kruskal\'s and Prim\'s algorithms (on a network or a table of distances) for the minimum spanning tree, at three network sizes, walked through step by step', load: () => import('./tools/Decision/MinimumSpanningTree') },
      { hub: 'decision-overview', id: 'travelling-salesperson', path: '/travelling-salesperson', name: 'Travelling Salesperson', description: 'Upper bound (nearest neighbour), lower bound (deleted vertex) and the interval for the optimal tour of the travelling salesperson problem — completing a practical network into a table of least distances first', enabled: false, load: () => import('./tools/Decision/TravellingSalesperson') },
      { hub: 'decision-overview', id: 'route-inspection', path: '/route-inspection', name: 'Route Inspection', description: 'The Chinese postman problem: degrees and odd vertices, the shortest closed route that uses every edge, and the shortest route between two chosen odd vertices — walked through step by step', enabled: false, load: () => import('./tools/Decision/RouteInspection') },
      { hub: 'decision-overview', id: 'cpa-exam', path: '/cpa-exam', name: 'Critical Path Exam Questions', description: 'Multi-part exam-style questions on critical path analysis, AS and A-level: build the network, find the times, then a change, a claim, a cascade chart, a histogram or levelling, with a mark scheme (AQA 7367 DE)', load: () => import('./tools/Decision/CpaExam') },
      { hub: 'decision-overview', id: 'cpa-networks', path: '/cpa-networks', name: 'Activity Networks', description: 'Draw an activity network from a precedence table and write the table from a network, with Start and End — walked through step by step (AQA 7367 DE1)', load: () => import('./tools/Decision/CpaNetworks') },
      { hub: 'decision-overview', id: 'cpa-times', path: '/cpa-times', name: 'Times, Float and Critical Paths', description: 'Forward and backward pass, full analysis, critical activities and paths, float and a missing time on an activity network — walked through step by step (AQA 7367 DE2, DE3)', load: () => import('./tools/Decision/CpaTimes') },
      { hub: 'decision-overview', id: 'cpa-changes', path: '/cpa-changes', name: 'Changes and Reasoning', description: 'The effect of a delay, a quicker or a removed activity on a project, explaining a change or judging a claim, which activity to shorten, and the limits of the model — walked through step by step (AQA 7367 DE4)', load: () => import('./tools/Decision/CpaChanges') },
      { hub: 'decision-overview', id: 'cpa-charts', path: '/cpa-charts', name: 'Cascade Charts and Resources', description: 'A-level: draw a cascade (Gantt) chart and a resource histogram, level the resources when the workers are limited, and allocate workers — walked through step by step (AQA 7367 DE5, DE6)', load: () => import('./tools/Decision/CpaCharts') },
      { hub: 'decision-overview', id: 'network-flows', path: '/network-flows', name: 'Network Flows', description: 'Potentials, cut values and flow augmentation on capacity and minimum/maximum networks — walked through step by step, up to maximum flow and minimum cut', load: () => import('./tools/Decision/NetworkFlows') },
      { hub: 'decision-overview', id: 'game-payoffs', path: '/game-payoffs', name: 'Pay-off Matrices', description: 'Read a pay-off table, build one from a situation (including turning a shared total into a zero-sum game) and write the other player\'s table — walked through step by step (AQA 7367 DF1)', load: () => import('./tools/Decision/GamePayoffs') },
      { hub: 'decision-overview', id: 'game-playsafe', path: '/game-playsafe', name: 'Play-Safe and Stability', description: 'Find each player\'s play-safe strategy, decide whether a game has a stable solution and find its value, with the row minima and column maxima built up step by step (AQA 7367 DF2, DF3)', load: () => import('./tools/Decision/GamePlaySafe') },
      { hub: 'decision-overview', id: 'game-dominance', path: '/game-dominance', name: 'Dominance', description: 'Find dominated rows and columns of a pay-off matrix, reduce a game by deleting them and check what is left, and find the range of x for which a line is dominated (AQA 7367 DF4)', load: () => import('./tools/Decision/GameDominance') },
      { hub: 'decision-overview', id: 'game-mixed', path: '/game-mixed', name: 'Mixed Strategies', description: 'Find the optimal mixed strategy and the value of a game with no stable solution: a 2×2 game by equating expected pay-offs, a 2×n or n×2 game from a graph, or a larger game after dominance (AQA 7367 DF5)', load: () => import('./tools/Decision/GameMixed') },
      { hub: 'decision-overview', id: 'game-lp', path: '/game-lp', name: 'Games as Linear Programmes', description: 'Turn a game into a linear programme: add a constant, formulate the problem, set up the initial simplex tableau and read the value and the optimal mixed strategies from a final tableau (AQA 7367 DF6)', load: () => import('./tools/Decision/GameLp') },
      { hub: 'decision-overview', id: 'lp-formulate', path: '/lp-formulate', name: 'Formulating Linear Programmes', description: 'Turn a situation into a constraint: resource use and direct comparisons, written in whole numbers and lowest terms, with the working built line by line (AQA 7367 DD1)', load: () => import('./tools/Decision/FormulatingLP') },
      { hub: 'decision-overview', id: 'lp-simplex', path: '/lp-simplex', name: 'The Simplex Algorithm', description: 'Set up a tableau, choose the pivot, solve a problem to its optimum and read a tableau, in exact fractions with the row operations shown (AQA 7367 DD3, DD4)', load: () => import('./tools/Decision/SimplexAlgorithm') },
      { hub: 'decision-overview', id: 'lp-graphical', path: '/lp-graphical', name: 'Graphical Linear Programming', description: 'Draw the feasible region of a linear programming problem: plot each constraint, shade out the unwanted side, label the region and find its vertices exactly (AQA 7367 DD2)', enabled: false, load: () => import('./tools/Decision/GraphicalLP') },
      { hub: 'decision-overview', id: 'lp-exam', path: '/lp-exam', name: 'Linear Programming Exam Questions', description: 'Multi-part exam-style questions on linear programming: formulate a situation, draw the feasible region and solve, or minimise by the simplex algorithm, each with a model answer and a mark scheme (AQA 7367 DD1–DD4)', enabled: false, load: () => import('./tools/Decision/LpExam') },
      { hub: 'decision-overview', id: 'lp-roadmap', path: '/lp-roadmap', name: 'Linear Programming Roadmap', description: 'The whole Linear Programming section on one page for a class: formulating, graphical and simplex, each with its topics and a tick on every step (one per level), each step opening the tool on the right sub-tool and level, with the decks and the textbook stop-offs', enabled: false, load: () => import('./tools/Decision/LinearProgrammingRoadmap') },
      { hub: 'decision-overview', id: 'networks-exam', path: '/networks-exam', name: 'Networks Exam Families', description: 'The place for exam-style questions on networks, one slot for each family and chain (AQA 7367 DB). No questions built yet.', enabled: false, load: () => import('./tools/Decision/NetworksExam') },
      { hub: 'decision-overview', id: 'flow-exam-families', path: '/flow-exam-families', name: 'Network Flows Exam Families', description: 'The place for exam-style questions on network flows, one slot for each family and chain (AQA 7367 DC). No questions built yet.', enabled: false, load: () => import('./tools/Decision/FlowExamFamilies') },
      { hub: 'decision-overview', id: 'cpa-exam-families', path: '/cpa-exam-families', name: 'Critical Path Exam Families', description: 'The place for exam-style questions on critical path analysis, one slot for each family and chain (AQA 7367 DE). No questions built yet.', enabled: false, load: () => import('./tools/Decision/CpaExamFamilies') },
      { hub: 'decision-overview', id: 'graphs-exam', path: '/graphs-exam', name: 'Graphs Exam Families', description: 'The place for exam-style questions on graphs, one slot for each family and chain (AQA 7367 DA). No questions built yet.', enabled: false, load: () => import('./tools/Decision/GraphsExam') },
      { hub: 'decision-overview', id: 'lp-exam-families', path: '/lp-exam-families', name: 'Linear Programming Exam Families', description: 'The place for exam-style questions on linear programming, one slot for each family and chain (AQA 7367 DD). No questions built yet.', enabled: false, load: () => import('./tools/Decision/LpExamFamilies') },
      { hub: 'decision-overview', id: 'game-theory-exam', path: '/game-theory-exam', name: 'Game Theory Exam Families', description: 'The place for exam-style questions on game theory, one slot for each family and chain (AQA 7367 DF). No questions built yet.', enabled: false, load: () => import('./tools/Decision/GameExam') },
      { hub: 'decision-overview', id: 'binary-operations-exam', path: '/binary-operations-exam', name: 'Binary Operations Exam Families', description: 'The place for exam-style questions on binary operations, one slot for each family and chain (AQA 7367 DG). No questions built yet.', enabled: false, load: () => import('./tools/Decision/BinaryOperationsExam') },
    ],
  },
  {
    name: 'A-Level Interactive Tools',
    hideOnMobile: true,
    subject: 'A-Level',
    tools: [
      { id: 'unit-circle', path: '/unit-circle', name: 'Unit Circle', description: 'A unit circle joined to the sin, cos and tan graphs, in degrees and radians, with exact values marked on the circle', load: () => import('./tools/Interactive/UnitCircle') },
      { id: 'p-value', path: '/p-value', name: 'P-Value Grapher', description: 'A tool to generate P-Values from Binomial Distributions', load: () => import('./tools/Interactive/p-value') },
    ],
  },
  {
    name: 'A-Level Games',
    hideOnMobile: true,
    subject: 'A-Level',
    tools: [
      { id: 'a-level-bingo', path: '/a-level-bingo', name: 'A-Level Bingo', description: 'Class bingo for A-level revision: the board of 25 answers pools from any of the three decks (AS Pure, A2 Pure, Statistics and Mechanics) and either level; students pick 9, you ask the questions, and Check bingo verifies a claim', enabled: true, load: () => import('./tools/Interactive/ALevelBingo') },
      { id: 'a-level-vegas', path: '/a-level-vegas', name: 'A-Level Vegas', description: 'Revision betting game: groups stake play money on a topic, then answer the question: right wins the stake, wrong loses it, with an all-in final round (AS Pure, A2 Pure, Statistics and Mechanics)', enabled: false, load: () => import('./tools/Interactive/ALevelVegas') },
    ],
  },
  {
    name: 'Further Mechanics',
    subject: 'A-Level',
    tools: [
      { id: 'further-mechanics', path: '/further-mechanics', name: 'Further Mechanics', description: 'AQA 7367 mechanics (MA–ME), chapter by chapter: the specification statements and the question generators that cover them.', load: () => import('./tools/FurtherMechanics/FurtherMechanics') },
      { hub: 'further-mechanics', id: 'dimensional-analysis', path: '/dimensional-analysis', name: 'Dimensional Analysis', description: 'Find the dimensions of quantities and constants, check a formula is dimensionally consistent, and predict a formula by equating the powers of M, L and T (AQA 7367 MA) — skill practice and exam-style questions', load: () => import('./tools/FurtherMechanics/DimensionalAnalysis') },
      { hub: 'further-mechanics', id: 'dimensional-analysis-exam', path: '/dimensional-analysis-exam', name: 'Dimensional Analysis Exam Questions', description: 'Exam-style questions on dimensional analysis in thirteen types, from real and simulated scenarios, with marks and a mark scheme (AQA 7367 MA)', enabled: false, load: () => import('./tools/FurtherMechanics/DimensionalAnalysisExam') },
      { hub: 'further-mechanics', id: 'dimensional-analysis-families', path: '/dimensional-analysis-families', name: 'Dimensional Analysis Exam Families', description: 'The place for exam-style questions on dimensional analysis, one slot for each family and chain (AQA 7367 MA). No questions built yet.', enabled: false, load: () => import('./tools/FurtherMechanics/DimensionalAnalysisFamilies') },
      { hub: 'further-mechanics', id: 'momentum-exam', path: '/momentum-exam', name: 'Momentum and Collisions Exam Families', description: 'The place for exam-style questions on momentum and collisions, one slot for each family and chain (AQA 7367 MB). No questions built yet.', enabled: false, load: () => import('./tools/FurtherMechanics/MomentumExam') },
      { hub: 'further-mechanics', id: 'work-energy-exam', path: '/work-energy-exam', name: 'Work, Energy and Power Exam Families', description: 'The place for exam-style questions on work, energy and power, one slot for each family and chain (AQA 7367 MC). No questions built yet.', enabled: false, load: () => import('./tools/FurtherMechanics/EnergyExam') },
      { hub: 'further-mechanics', id: 'circular-motion-exam', path: '/circular-motion-exam', name: 'Circular Motion Exam Families', description: 'The place for exam-style questions on circular motion, one slot for each family and chain (AQA 7367 MD). No questions built yet.', enabled: false, load: () => import('./tools/FurtherMechanics/CircularMotionExam') },
      { hub: 'further-mechanics', id: 'centres-of-mass-exam', path: '/centres-of-mass-exam', name: 'Centres of Mass and Moments Exam Families', description: 'The place for exam-style questions on centres of mass and moments, one slot for each family and chain (AQA 7367 ME). No questions built yet.', enabled: false, load: () => import('./tools/FurtherMechanics/CentresOfMassExam') },
      { hub: 'further-mechanics', id: 'work-done', path: '/work-done', name: 'Work Done', description: 'Work done by a force: along the motion, against resistance, against or by gravity, at an angle (A2), over several stages and by a force that varies with distance (AQA 7367 MC1 and MC5)', load: () => import('./tools/FurtherMechanics/WorkDone') },
      { hub: 'further-mechanics', id: 'energy', path: '/energy', name: 'Energy', description: 'Kinetic and potential energy, the work-energy principle and conservation of energy: speeds, heights, forces and distances (AQA 7367 MC2 and MC3)', load: () => import('./tools/FurtherMechanics/Energy') },
      { hub: 'further-mechanics', id: 'power', path: '/power', name: 'Power', description: 'Power: average power from work and time, power = force × speed on level ground and on a slope, and power from motion data (AQA 7367 MC7)', load: () => import('./tools/FurtherMechanics/Power') },
      { hub: 'further-mechanics', id: 'elastic-strings', path: '/elastic-strings', name: 'Elastic Strings and Springs', description: "Hooke's law, elastic potential energy and conservation of energy with a spring or an elastic string (AQA 7367 MC4 and MC6)", load: () => import('./tools/FurtherMechanics/Elastic') },
      { hub: 'further-mechanics', id: 'further-maths-flashcards', path: '/further-maths-flashcards', name: 'Flashcards', description: 'Key formulas, units, conditions, methods and common mistakes as flip cards with self-rating that brings the hard ones back sooner; Work, Energy and Power (AQA 7367 MC1–MC7) to start with.', load: () => import('./tools/FurtherMechanics/Flashcards') },
    ],
  },
  {
    name: 'Classroom',
    subject: 'Classroom',
    tools: [
      { id: 'visualiser', path: '/visualiser', name: 'Visualiser', description: 'Show paper work live, freeze and annotate a frame, or compare two examples side by side.', load: () => import('./tools/TeacherTools/Visualiser') },
      { id: 'name-wheel', path: '/name-wheel', name: 'Name Wheel', description: 'Spin a wheel to pick a name at random, with extra entries per name, four colour sets, three spin styles (classic wheel, carnival reel, sliding case strip) and a list of who has been picked. The list stays on this device.', load: () => import('./tools/TeacherTools/NameWheel') },
      { id: 'advent-calendar', path: '/advent-calendar', name: 'Advent Calendar', description: 'A 24-door advent calendar (4 rows of 6) with a pupil name, set door by door, (or a greeting) behind each door. The names stay on this device.', enabled: false, load: () => import('./tools/TeacherTools/AdventCalendar') },
    ],
  },
  {
    name: 'Workshop',
    subject: 'Classroom',
    tools: [
      { id: 'studio-layouts', path: '/studio-layouts', name: 'Layout Guide', description: 'The standard for how a Decision or Mechanics tool shows its working: none, one or two pictures, steps or canvas, laptop and phone, on real Studio pages', enabled: false, load: () => import('./tools/TeacherTools/StudioLayouts') },
      { id: 'workbench', path: '/workbench', name: 'Workbench', description: 'The design spaces in one place: every lab, library and design page in one place', enabled: false, load: () => import('./tools/TeacherTools/Workbench') },
      { id: 'toolshell-lab', path: '/toolshell-lab', name: 'ToolShell Lab', description: 'Any tool in its three modes at the phone size and the laptop size, side by side, each a real running copy', enabled: false, load: () => import('./tools/TeacherTools/ToolShellLab') },
      { id: 'print-elements', path: '/print-elements', name: 'Print Elements', description: 'Every kind of element a printed question holds (text, statement, table, diagram, tableau, graph) on a real question, with left or centre for each', enabled: false, load: () => import('./tools/TeacherTools/PrintElements') },
      { id: 'studio-lab', path: '/studio-lab', name: 'Exam Question Lab', description: 'The exam question template, designed on its own outside the Decision shell, running on real Linear Programming exam questions', enabled: false, load: () => import('./tools/TeacherTools/StudioLab') },
      { id: 'tool-shell', path: '/tool-shell', name: 'Tool Shell', description: 'A tool shell for developing new tools', enabled: false, load: () => import('./tools/TeacherTools/ToolShell') },
    ],
  },
];

export const ALL_TOOLS: ToolMeta[] = CATEGORIES.flatMap((c) => c.tools);

/** Decision and Mechanics tools that have a Studio page: the tool's id and the Studio page's path. The Studio page is the New design of the tool (see `newLoad`). */
export const STUDIO_PAGE: Record<string, string> = { "lp-formulate": "/studio-formulating", "lp-graphical": "/studio-graphical", "lp-simplex": "/studio-simplex", "lp-exam": "/studio-lab", "game-payoffs": "/studio-game-payoffs", "game-playsafe": "/studio-game-playsafe", "game-dominance": "/studio-game-dominance", "game-mixed": "/studio-game-mixed", "game-lp": "/studio-game-lp", "network-fundamentals": "/studio-network-fundamentals", "network-modelling": "/studio-network-modelling", "minimum-spanning-tree": "/studio-minimum-spanning-tree", "travelling-salesperson": "/studio-travelling-salesperson", "route-inspection": "/studio-route-inspection", "cpa-networks": "/studio-cpa-networks", "cpa-times": "/studio-cpa-times", "cpa-changes": "/studio-cpa-changes", "cpa-charts": "/studio-cpa-charts", "cpa-exam": "/studio-cpa-exam", "work-done": "/studio-work-done", energy: "/studio-energy", power: "/studio-power", "elastic-strings": "/studio-elastic", "dimensional-analysis": "/studio-dimensional-analysis" };

/** The Studio page of each tool as its original route opens it when Design is New. Network Flows is the one tool split across several Studio pages: the first sends the visitor on to the right one. */
const NEW_PAGE: Record<string, string> = { ...STUDIO_PAGE, "network-flows": "/studio-network-flows" };

/** A Studio page's path, and the route of the tool it is the New design of (a link to the page opens the Classic one when the switch is turned to Classic). */
export const CLASSIC_ROUTE: Record<string, string> = {
  ...Object.fromEntries(Object.entries(NEW_PAGE).map(([id, studio]) => [studio, ALL_TOOLS.find((t) => t.id === id)?.path ?? ""])),
  ...Object.fromEntries(["/studio-flows", "/studio-flow-cuts", "/studio-flow-max", "/studio-flow-augment", "/studio-flow-refine", "/studio-flow-exam"].map((p) => [p, "/network-flows"])),
};

/** Routes that are not tools: the Studio pages (the New design of each Decision and Mechanics tool), the old dashboard address (it opens the Project dashboard) and the technique previews. Never on the landing page; reachable by address. */
export const PAGES: ToolMeta[] = [
      { id: 'studio-formulating', path: '/studio-formulating', name: 'Studio Formulating', description: 'Formulating Linear Programmes shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioFormulating') },
      { id: 'studio-graphical', path: '/studio-graphical', name: 'Studio Graphical LP', description: 'Graphical Linear Programming shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGraphical') },
      { id: 'studio-simplex', path: '/studio-simplex', name: 'Studio Simplex', description: 'The Simplex Algorithm shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioSimplex') },
      { id: 'studio-game-payoffs', path: '/studio-game-payoffs', name: 'Studio Pay-off Matrices', description: 'Pay-off Matrices shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGamePayoffs') },
      { id: 'studio-game-playsafe', path: '/studio-game-playsafe', name: 'Studio Play-Safe and Stability', description: 'Play-Safe and Stability shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGamePlaySafe') },
      { id: 'studio-game-dominance', path: '/studio-game-dominance', name: 'Studio Dominance', description: 'Dominance shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGameDominance') },
      { id: 'studio-game-mixed', path: '/studio-game-mixed', name: 'Studio Mixed Strategies', description: 'Mixed Strategies shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGameMixed') },
      { id: 'studio-game-lp', path: '/studio-game-lp', name: 'Studio Games as Linear Programmes', description: 'Games as Linear Programmes shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioGameLp') },
      { id: 'studio-minimum-spanning-tree', path: '/studio-minimum-spanning-tree', name: 'Studio Minimum Spanning Tree', description: 'Minimum Spanning Tree shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioMinimumSpanningTree') },
      { id: 'studio-travelling-salesperson', path: '/studio-travelling-salesperson', name: 'Studio Travelling Salesperson', description: 'Travelling Salesperson shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioTravellingSalesperson') },
      { id: 'studio-network-fundamentals', path: '/studio-network-fundamentals', name: 'Studio Network Fundamentals', description: 'Network Fundamentals shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioNetworkFundamentals') },
      { id: 'studio-network-modelling', path: '/studio-network-modelling', name: 'Studio Network Modelling', description: 'Network Modelling shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioNetworkModelling') },
      { id: 'studio-route-inspection', path: '/studio-route-inspection', name: 'Studio Route Inspection', description: 'Route Inspection shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioRouteInspection') },
      { id: 'studio-cpa-networks', path: '/studio-cpa-networks', name: 'Studio Activity Networks', description: 'Activity Networks shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioCpaNetworks') },
      { id: 'studio-cpa-times', path: '/studio-cpa-times', name: 'Studio Times, Float and Critical Paths', description: 'Times, Float and Critical Paths shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioCpaTimes') },
      { id: 'studio-cpa-changes', path: '/studio-cpa-changes', name: 'Studio Changes and Reasoning', description: 'Changes and Reasoning shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioCpaChanges') },
      { id: 'studio-cpa-charts', path: '/studio-cpa-charts', name: 'Studio Cascade Charts and Resources', description: 'Cascade Charts and Resources shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioCpaCharts') },
      { id: 'studio-cpa-exam', path: '/studio-cpa-exam', name: 'Studio Critical Path Exam Questions', description: 'Critical Path Exam Questions shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioCpaExam') },
      { id: 'studio-flows', path: '/studio-flows', name: 'Studio Flows', description: 'Network flows, Flows: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlows') },
      { id: 'studio-flow-cuts', path: '/studio-flow-cuts', name: 'Studio Cuts', description: 'Network flows, Cuts: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlowCuts') },
      { id: 'studio-flow-max', path: '/studio-flow-max', name: 'Studio Max flow, min cut', description: 'Network flows, Max flow, min cut: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlowMax') },
      { id: 'studio-flow-augment', path: '/studio-flow-augment', name: 'Studio Augmenting flows', description: 'Network flows, Augmenting flows: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlowAugment') },
      { id: 'studio-flow-refine', path: '/studio-flow-refine', name: 'Studio Refining flow models', description: 'Network flows, Refining flow models: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlowRefine') },
      { id: 'studio-flow-exam', path: '/studio-flow-exam', name: 'Studio Network flows exam', description: 'Network flows, Network flows exam: one page of the six that replace the single Network Flows tool, in the Studio design', enabled: false, load: () => import('./tools/TeacherTools/StudioFlowExam') },
      { id: 'studio-network-flows', path: '/studio-network-flows', name: 'Studio Network Flows', description: 'Network Flows shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioNetworkFlows') },
      { id: 'studio-dimensional-analysis', path: '/studio-dimensional-analysis', name: 'Studio Dimensional Analysis', description: 'Dimensional Analysis shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioDimensionalAnalysis') },
      { id: 'studio-work-done', path: '/studio-work-done', name: 'Studio Work Done', description: 'Work Done shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioWorkDone') },
      { id: 'studio-energy', path: '/studio-energy', name: 'Studio Energy', description: 'Energy shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioEnergy') },
      { id: 'studio-power', path: '/studio-power', name: 'Studio Power', description: 'Power shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioPower') },
      { id: 'studio-elastic', path: '/studio-elastic', name: 'Studio Elastic Strings', description: 'Elastic Strings and Springs shown in the Studio design: the same generator, working and Question Options, on the new page', enabled: false, load: () => import('./tools/TeacherTools/StudioElastic') },
  { id: 'printables', path: '/printables', name: 'Printables', description: 'Ready-made A4 sheets to print and cut out or fill in: number lines for pupils and for the whiteboard, blank tables and grids.', load: () => import('./tools/TeacherTools/Printables') },
  { id: 'admin', path: '/admin', name: 'Tools dashboard (moved)', description: 'The old address of the dashboard, now the full-screen Project dashboard: opens it', load: () => import('./projectPlan/OldDashboard') },
];

for (const [id, studio] of Object.entries(NEW_PAGE)) {
  const tool = ALL_TOOLS.find((t) => t.id === id), page = [...ALL_TOOLS, ...PAGES].find((t) => t.path === studio);
  if (tool && page) tool.newLoad = page.load;
}

