// Build script for "Modelling with Trigonometric Functions" (Chapter 7 Section 3, lesson 1; ported from the VBA deck Deck7_Lesson1).
// The reference build for textbook-page lessons: the look, the helpers and the one-slide-per-part rule live in specs/decks/textbookLesson.ts
// (read docs/design/TEXTBOOK_LESSON_DECKS.md). Fully authored: no generator. The six pictures are in specs/decks/trig-modelling-1/.
//   npm run deck -- build specs/decks/trig-modelling-1.build.ts --replace
//   npm run deck -- check trig-modelling-1 --layout
import { S, makeSlide, lineEl, LOOK } from "/src/decks/builder";
import type { DeckDef, Slide } from "/src/decks/types";
import type { Part } from "./textbookLesson";
import { setPictureDir, textEl, centred, BLUE, img, box, stack, place, head, qCard, board, worked, workedParts, boardParts, pair, pairParts, overview, WIDE, ROUND } from "./textbookLesson";

const ID = "trig-modelling-1";
setPictureDir(`specs/decks/${ID}`);


// A question with parts: the whole question first (every part on show), then one slide per part.
const reflectedParts: Part[] = [
  { ask: "Find the least and greatest heights of the ball.", steps: ["Least height: $\\cos 2t = 1$, so $h = 20 - 5 = 15$", "Greatest height: $\\cos 2t = -1$, so $h = 20 + 5 = 25$"] },
  { ask: "Find the time for one full oscillation.", steps: ["Period $= \\dfrac{2\\pi}{2} = \\pi$"] },
  { ask: "Find the first time after release that the ball reaches its greatest height.", steps: ["Greatest height when $\\cos 2t = -1$", "$2t = \\pi$, so $t = \\dfrac{\\pi}{2}$"] },
];
const reflectedStem = "A ball on a spring moves up and down. Its height above the floor, $h$ cm, $t$ seconds after release is $h = 20 - 5\\cos 2t$.";
const ctxModelParts: Part[] = [
  { ask: "Write down the maximum and minimum temperatures.", steps: ["Maximum $18 + 6 = 24\\,{}^\\circ\\text{C}$, minimum $18 - 6 = 12\\,{}^\\circ\\text{C}$"] },
  { ask: "Find the time taken for one full cycle.", steps: ["Period $= \\dfrac{2\\pi}{\\pi/12} = 24$ hours"] },
  { ask: "Find the first time the temperature is at its maximum.", steps: ["$\\sin\\left(\\dfrac{\\pi t}{12}\\right) = 1$ when $\\dfrac{\\pi t}{12} = \\dfrac{\\pi}{2}$, so $t = 6$ (6 am)"] },
];
const ctxModelStem = "The temperature, $T\\,{}^\\circ\\text{C}$, in a greenhouse $t$ hours after midnight is modelled by $T = 18 + 6\\sin\\left(\\dfrac{\\pi t}{12}\\right)$.";

const springStem = "A mass on a spring moves up and down. Its height above the floor, $h$ cm, $t$ seconds after release is $h = 30 - 8\\cos(\\pi t)$.";
const springParts: Part[] = [
  { ask: "Write down the least and greatest heights of the mass.", steps: ["Least height: $\\cos(\\pi t) = 1$, so $h = 30 - 8 = 22$", "Greatest height: $\\cos(\\pi t) = -1$, so $h = 30 + 8 = 38$"] },
  { ask: "Find the time for one full oscillation.", steps: ["Period $= \\dfrac{2\\pi}{\\pi} = 2$ seconds"] },
  { ask: "Find the height of the mass $\\dfrac{1}{3}$ of a second after release.", steps: ["$h = 30 - 8\\cos\\left(\\dfrac{\\pi}{3}\\right)$", "$h = 30 - 8 \\times \\dfrac{1}{2} = 26$ cm"] },
];
const estuaryStem = "The depth of water, $d$ metres, in an estuary is $7$ m at high tide and $3$ m at low tide $6$ hours later.";
const estuaryParts: Part[] = [
  { ask: "Find $d$ in terms of $t$, in the form $d = m + a\\cos bt$, where $t$ is in hours after high tide.",
    steps: ["$m = \\dfrac{7 + 3}{2} = 5$,  $a = \\dfrac{7 - 3}{2} = 2$", "Period $= 12$, so $\\dfrac{2\\pi}{b} = 12$ and $b = \\dfrac{\\pi}{6}$", "$d = 5 + 2\\cos\\left(\\dfrac{\\pi t}{6}\\right)$"] },
  { ask: "Find the depth of the water $2$ hours after high tide.", steps: ["$d = 5 + 2\\cos\\left(\\dfrac{\\pi}{3}\\right)$", "$d = 5 + 2 \\times \\dfrac{1}{2} = 6$ m"] },
  { ask: "Find the first time after high tide that the depth is $4$ m.",
    steps: ["$5 + 2\\cos\\left(\\dfrac{\\pi t}{6}\\right) = 4$, so $\\cos\\left(\\dfrac{\\pi t}{6}\\right) = -\\dfrac{1}{2}$", "$\\dfrac{\\pi t}{6} = \\dfrac{2\\pi}{3}$", "$t = 4$ hours"] },
];
const circleStem = "A point moves at constant speed around a circle of radius $5$ cm centred at the origin. It starts at $(0, 5)$ and takes $4$ seconds for one full rotation. Let $h$ be its height above the $x$-axis.";
const circleParts: Part[] = [
  { ask: "Find an equation for $h$ in terms of time, $t$ seconds.", steps: ["The point starts at its maximum, so $h = 5\\cos\\theta$", "$\\theta = 2\\pi$ when $t = 4$, so $\\theta = \\dfrac{\\pi t}{2}$", "Hence $h = 5\\cos\\left(\\dfrac{\\pi t}{2}\\right)$"] },
  { ask: "Find the first time that the point is on the $x$-axis.", steps: ["$h = 0$, so $\\cos\\left(\\dfrac{\\pi t}{2}\\right) = 0$", "$\\dfrac{\\pi t}{2} = \\dfrac{\\pi}{2}$, so $t = 1$ second"] },
];
const wheelStem = "A Ferris wheel has radius $15$ m and its centre is $17$ m above the ground. It takes $12$ minutes to complete one full rotation, and a seat starts at the highest point. $\\theta$ is the angle between the radius to a seat and the upward vertical, and $h$ is the height of the seat above the ground.";
const wheelParts: Part[] = [
  { ask: "Find an expression for $h$ in terms of $\\theta$.", steps: ["$h = 17 + 15\\cos\\theta$"] },
  { ask: "Find $\\theta$ in terms of $t$, the time in minutes.", steps: ["$\\theta = \\dfrac{2\\pi t}{12} = \\dfrac{\\pi t}{6}$"] },
  { ask: "Write $h$ in terms of $t$. Find the height of the seat after $2$ minutes, and the first time it is level with the centre of the wheel.",
    steps: ["$h = 17 + 15\\cos\\left(\\dfrac{\\pi t}{6}\\right)$", "$t = 2$: $h = 17 + 15\\cos\\left(\\dfrac{\\pi}{3}\\right) = 17 + 7.5 = 24.5$ m", "Level with the centre: $15\\cos\\left(\\dfrac{\\pi t}{6}\\right) = 0$, so $\\dfrac{\\pi t}{6} = \\dfrac{\\pi}{2}$", "$t = 3$ minutes"] },
];

const slides: Slide[] = [
  // 1
  S.title("tm-title", "Modelling with Trigonometric Functions", "Chapter 7 Section 3"),

  // 2 - retrieval starter
  board("tm-starter", "Retrieval Starter", "Mandatory",
    "Sketch each graph for $0 \\le x \\le 2\\pi$. Label the coordinates of the maximum and minimum points.\n" +
    "(a) $y = 3\\sin x$\n(b) $y = \\cos 2x$\n(c) $y = \\sin x - 2$\n(d) $y = \\cos\\left(x - \\frac{\\pi}{4}\\right)$",
    ["(a) Maximum $\\left(\\frac{\\pi}{2}, 3\\right)$, minimum $\\left(\\frac{3\\pi}{2}, -3\\right)$",
     "(b) Maximum at $x = 0, \\pi, 2\\pi$ (value $1$), minimum $\\left(\\frac{\\pi}{2}, -1\\right)$ and $\\left(\\frac{3\\pi}{2}, -1\\right)$",
     "(c) Maximum $\\left(\\frac{\\pi}{2}, -1\\right)$, minimum $\\left(\\frac{3\\pi}{2}, -3\\right)$",
     "(d) Maximum $\\left(\\frac{\\pi}{4}, 1\\right)$, minimum $\\left(\\frac{5\\pi}{4}, -1\\right)$"],
    "Recall how a stretch, a translation and a change of period move the maximum and minimum points of sine and cosine.", 38, 34),

  // 3 - Key Point 7.8
  makeSlide("tm-kp78", "teach", "Key Point 7.8", [
    ...head("Key Point 7.8"),
    box(100, 130, 1400, 560), box(100, 130, 1400, 66, { fill: BLUE, radius: 0 }),
    centred(100, 138, 1400, 50, "KEY POINT", 28, { bold: true, colour: "#ffffff" }),
    centred(130, 250, 1340, 140, "$y = a\\sin bx$   and   $y = a\\cos bx$", 80),
    lineEl(260, 430, 1080, 0),
    centred(130, 460, 1340, 215, "These functions have amplitude $a$ and period $\\dfrac{2\\pi}{b}$.", 52, { bold: true, step: 1 }),
  ]),

  // 4 - Worked Example 7.7
  // Kept as one slide (Harry's call): the two parts are short, so the sketch and the amplitude/period read best together.
  worked("tm-we77", "Worked Example 7.7",
    "(a) Sketch the graph of $y = 4\\cos\\left(\\frac{x}{3}\\right)$ for $0 \\le x \\le 6\\pi$.\n(b) Write down the amplitude and the period of the function.",
    ["(a) Vertical stretch, scale factor $4$", "Horizontal stretch, scale factor $3$", "(b) Amplitude $= 4$", "Period $= \\dfrac{2\\pi}{b}$ with $b = \\dfrac{1}{3}$", "Period $= 6\\pi$"],
    "Read the amplitude and period straight from y = a cos bx, then link them to the stretches of the graph.", { size: 36, qSize: 38 }),

  // 5 - values
  board("tm-values", "Board Work - Values", "Mandatory",
    "State the amplitude and period of each function, where $x$ is in radians.\n" +
    "(a) $y = 5\\sin 2x$\n(b) $y = 3\\cos\\left(\\frac{x}{4}\\right)$\n(c) $y = \\sin 2\\pi x$",
    ["(a) Amplitude $5$, period $\\pi$", "(b) Amplitude $3$, period $8\\pi$", "(c) Amplitude $1$, period $1$"],
    "Use amplitude a and period 2π/b, including a fractional b and a b that contains π."),

  // 6 - goal (support)
  board("tm-goal1", "Board Work - Goal", "Support",
    "A function of the form $y = a\\sin bx$ has amplitude $3$ and period $\\pi$.\nFind the values of $a$ and $b$.",
    ["$a = 3$", "$\\dfrac{2\\pi}{b} = \\pi$, so $b = 2$"],
    "Work backwards from a given amplitude and period to a and b."),

  // 7 - WE 7.9 graph

  // 8 - WE 7.9 working
  ...pair(WIDE("we7-9"), "tm-we79", "Worked Example 7.9", "The graph shown has the equation $y = a\\sin(bx) + d$.\nFind the values of $a$, $b$ and $d$.",
    ["Amplitude $= \\dfrac{4 - (-2)}{2} = 3$, so $a = 3$", "Period $= \\dfrac{5\\pi}{4} - \\dfrac{\\pi}{4} = \\pi$",
     "$\\dfrac{2\\pi}{b} = \\pi$, so $b = 2$", "$d = \\dfrac{4 + (-2)}{2} = 1$"],
    "Read a from half the distance between maximum and minimum, b from the gap between maxima, and d from the midline.",
    { size: 40, qSize: 36, pw: 680 }),

  // 9 - context: find a, b and m from a graph
  ...pair(WIDE("find-a-b-m"), "tm-ctx-graph", "Board Work - Context",
    "The graph shown has the equation $y = a\\cos bx + m$.\nFind the values of $a$, $b$ and $m$.",
    ["$a = \\dfrac{7 - 3}{2} = 2$", "$m = \\dfrac{7 + 3}{2} = 5$", "Period $= \\dfrac{2\\pi}{3}$, so $b = 3$"],
    "Find a, b and m from the maximum, minimum and the gap between two maxima on a cosine graph with a vertical shift.", { size: 42, qSize: 34, pw: 660 }),

  // 10 - reading a horizontal shift (graph)

  // 11 - horizontal shift working
  ...pair(WIDE("horizontal-shift"), "tm-shift", "Reading a Horizontal Shift", "The graph shown has the equation $y = a\\cos(x - b)$ for $0 \\le x \\le 2\\pi$.\nFind the values of $a$ and $b$.",
    ["Amplitude $= \\dfrac{3 - (-3)}{2} = 3$, so $a = 3$", "$y = a\\cos x$ has a maximum when $x = 0$",
     "$y = a\\cos(x - b)$ has a maximum when $x - b = 0$", "The maximum is where $x = \\dfrac{2\\pi}{3}$, so $b = \\dfrac{2\\pi}{3}$"],
    "A horizontal shift moves the maximum of a cosine from x = 0 to x = b, so b is read from where the first maximum sits.",
    { size: 36, qSize: 34, pw: 640 }),

  // 12 - WE 7.10 graph

  // 13 - WE 7.10 working
  ...pairParts(WIDE("harbour-we7-10"), "tm-we710", "Worked Example 7.10",
    "The height of water, $h$ metres, in a harbour is $16$ m at high tide and $10$ m at low tide $6$ hours later.", [
      { ask: "Find $h$ in terms of $t$, in the form $h = m + a\\cos bt$, where $t$ is in hours.",
        steps: ["$m = \\dfrac{16 + 10}{2} = 13$,  $a = \\dfrac{16 - 10}{2} = 3$", "Period $= 12$, so $\\dfrac{2\\pi}{b} = 12$ and $b = \\dfrac{\\pi}{6}$", "$h = 13 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$"],
        brief: "Build h = m + a cos bt from the high and low tide heights and the time between them." },
      { ask: "Find the first two times after high tide when $h = 12$.",
        steps: ["$13 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right) = 12$, so $\\cos\\left(\\dfrac{\\pi t}{6}\\right) = -\\dfrac{1}{3}$", "$\\dfrac{\\pi t}{6} = \\arccos\\left(-\\dfrac{1}{3}\\right) = 1.91$ or $2\\pi - 1.91 = 4.37$", "$t = \\dfrac{1.91 \\times 6}{\\pi} = 3.65$  or  $t = \\dfrac{4.37 \\times 6}{\\pi} = 8.35$"],
        brief: "Solve for t using the inverse cosine and the symmetry of the graph." },
    ], "Build the model from high and low tide, then solve for the times.", { size: 34, qSize: 32, pw: 600, aSize: 34 }),

  // 13b - support: the same idea, new values
  overview("tm-sup-estuary", "Support - Estuary Tide", "Support", estuaryStem, estuaryParts, 46),
  ...boardParts("tm-sup-estuary", "Support - Estuary Tide", "Support", estuaryStem, estuaryParts,
    "Build d = m + a cos bt from high and low water, find a depth by substitution, then solve for a time using exact values.", 36, 38),

  // 14 - choosing sin or cos
  makeSlide("tm-choose", "teach", "Choosing Sin or Cos", [
    ...head("Choosing Sin or Cos"),
    box(100, 130, 1400, 650), box(100, 130, 1400, 66, { fill: BLUE, radius: 0 }),
    centred(100, 138, 1400, 50, "KEY POINT", 28, { bold: true, colour: "#ffffff" }),
    ...[["$a\\cos bt$", "Starts on the maximum"], ["$a\\sin bt$", "Starts on the midline, rising"], ["$-a\\cos bt$", "Starts on the minimum"]].flatMap(([f, d], i) => [
      centred(130, 250 + i * 190, 620, 110, f, 64, { step: i + 1 }),
      textEl(800, 268 + i * 190, 660, 90, d, 44, { step: i + 1 }),
      ...(i < 2 ? [lineEl(160, 250 + i * 190 + 150, 1280, 0, { step: i + 1 })] : []),
    ]),
  ]),

  // 14b - support: choose the form (quickfire, one slide)
  board("tm-sup-choose", "Support - Choose the Form", "Support",
    "Choose $a\\cos bt$, $a\\sin bt$ or $-a\\cos bt$ to model each situation, where $t = 0$ is the start.\n" +
    "(a) The tide at the middle of its range and rising\n(b) A mass on a spring released from its lowest point\n(c) A pendulum released from its highest point",
    ["(a) $a\\sin bt$, it starts on the midline and rises", "(b) $-a\\cos bt$, it starts on the minimum", "(c) $a\\cos bt$, it starts on the maximum"],
    "Decide between a cos bt, a sin bt and -a cos bt from where the quantity starts: maximum, midline rising or minimum.", 38, 38),

  // 15 - reflected cosine: whole question, then a part at a time
  overview("tm-reflected", "Worked Example - Reflected Cosine", "Mandatory", reflectedStem, reflectedParts, 46),
  ...workedParts("tm-reflected", "Worked Example - Reflected Cosine", reflectedStem, reflectedParts,
    "Interpret a negative cosine coefficient: the ball starts at the least height, and the extremes come from cos 2t = 1 and -1.", { size: 44, qSize: 38 }),

  // 15b - support: the same idea, new values
  overview("tm-sup-spring", "Support - Mass on a Spring", "Support", springStem, springParts, 46),
  ...boardParts("tm-sup-spring", "Support - Mass on a Spring", "Support", springStem, springParts,
    "Read a reflected-cosine model with b containing pi: the extremes, the period 2π/b, and a height found by substituting a time.", 38, 40),

  // 16 - context: read a model
  overview("tm-ctx-model", "Board Work - Context", "Mandatory", ctxModelStem, ctxModelParts, 46),
  ...boardParts("tm-ctx-model", "Board Work - Context", "Mandatory", ctxModelStem, ctxModelParts,
    "Read the maximum, minimum, period and first maximum from a model of the form m + a sin bt."),

  // 17 - goal (support)
  board("tm-goal2", "Board Work - Goal", "Support",
    "The depth of water in a bay varies between $3$ m and $9$ m. High tide is at $t = 0$, and the next high tide is $12$ hours later.\n" +
    "Write down a model for the depth, $d$ metres, $t$ hours after the first high tide, in the form $d = m + a\\cos bt$.",
    ["$m = \\dfrac{9 + 3}{2} = 6$,  $a = \\dfrac{9 - 3}{2} = 3$", "Period $= 12$, so $b = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}$",
     "$d = 6 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$"],
    "Build a model m + a cos bt from a description of high and low values and the time between high tides.", 38, 36),

  // 17b - support: build a sine model
  board("tm-sup-sin", "Support - Build a Sine Model", "Support",
    "A cold store varies between $2\\,{}^\\circ\\text{C}$ and $10\\,{}^\\circ\\text{C}$. At midnight ($t = 0$) it is at the middle of this range and rising, and one cycle takes $24$ hours.\n" +
    "Model the temperature, $T\\,{}^\\circ\\text{C}$, $t$ hours after midnight, as $T = m + a\\sin bt$. Find $T$ at $2$ am.",
    ["$m = \\dfrac{10 + 2}{2} = 6$,  $a = \\dfrac{10 - 2}{2} = 4$", "Period $= 24$, so $b = \\dfrac{2\\pi}{24} = \\dfrac{\\pi}{12}$", "$T = 6 + 4\\sin\\left(\\dfrac{\\pi t}{12}\\right)$", "At $2$ am: $T = 6 + 4\\sin\\left(\\dfrac{\\pi}{6}\\right) = 6 + 2 = 8\\,{}^\\circ\\text{C}$"],
    "Build a model m + a sin bt when the quantity starts on the midline and rises, then substitute a time.", 30, 34),

  // 18 - WE 7.11 diagram

  // 19 - WE 7.11 working
  ...pair(ROUND("circle-we7-11"), "tm-we711", "Worked Example 7.11",
    "A point moves with constant speed around a circle of radius $2$ cm, starting from the positive $x$-axis and taking $3$ seconds to complete one full rotation. Let $h$ be the height of the point above the $x$-axis.\nFind an equation for $h$ in terms of time.",
    ["From the diagram: $h = 2\\sin\\theta$", "$\\theta = 0$ when $t = 0$", "$\\theta = 2\\pi$ when $t = 3$", "So $\\theta = \\dfrac{2\\pi}{3}t$", "Hence $h = 2\\sin\\left(\\dfrac{2\\pi t}{3}\\right)$"],
    "Write h in terms of the angle first, then link the angle to time using the time for one full rotation.",
    { size: 34, qSize: 30 }),

  // 19b - support: a point on a circle, new values
  overview("tm-sup-circle", "Support - Point on a Circle", "Support", circleStem, circleParts, 40),
  ...boardParts("tm-sup-circle", "Support - Point on a Circle", "Support", circleStem, circleParts,
    "A point that starts at the top of a circle gives a cosine, not a sine: build h from the angle and the time for one rotation, then solve h = 0.", 30, 36),

  // 20 - Ferris wheel diagram

  // 21 - Ferris wheel working
  ...pairParts(ROUND("ferris-wheel"), "tm-ferris", "Ferris Wheel",
    "A Ferris wheel has radius $10$ m and its centre is $12$ m above the ground. It takes $8$ minutes to complete one full rotation, and a seat starts at the lowest point. $\\theta$ is the angle between the radius to a seat and the downward vertical, and $h$ is the height of the seat above the ground.", [
      { ask: "Find an expression for $h$ in terms of $\\theta$.", steps: ["$h = 12 - 10\\cos\\theta$"] },
      { ask: "Find $\\theta$ in terms of $t$, the time in minutes.", steps: ["$\\theta = \\dfrac{2\\pi t}{8} = \\dfrac{\\pi t}{4}$"] },
      { ask: "Write $h$ in terms of $t$. For how long is the seat more than $17$ m above the ground?",
        steps: ["$h = 12 - 10\\cos\\left(\\dfrac{\\pi t}{4}\\right)$", "$h > 17$: $\\cos\\left(\\dfrac{\\pi t}{4}\\right) < -\\dfrac{1}{2}$", "$\\dfrac{2\\pi}{3} < \\dfrac{\\pi t}{4} < \\dfrac{4\\pi}{3}$, so $\\dfrac{8}{3} < t < \\dfrac{16}{3}$", "Time above $17$ m $= \\dfrac{16}{3} - \\dfrac{8}{3} = \\dfrac{8}{3}$ minutes"] },
    ], "Model a point on a rotating wheel with a reflected cosine, then solve an inequality for the time spent above a given height.", { size: 36, qSize: 30, pw: 520, aSize: 34 }),

  // 21b - support: a bigger wheel, new values
  overview("tm-sup-wheel", "Support - Big Wheel", "Support", wheelStem, wheelParts, 36),
  ...boardParts("tm-sup-wheel", "Support - Big Wheel", "Support", wheelStem, wheelParts,
    "A wheel whose seat starts at the top gives h = m + a cos, with the sign flipped; then substitute a time and solve for the time level with the centre.", 30, 36),

  // 23 - homework
  makeSlide("tm-homework", "structure", "Homework", [
    ...head("Homework"),
    centred(100, 240, 1400, 120, "Exercise 7C", 72, { bold: true }),
    centred(100, 400, 1400, 100, "Q1,  Q2 a, b and d,  Q3 \u2013 Q6,  Q8 \u2013 Q12", 56),
    centred(100, 540, 1400, 100, "Stretch:  Q2 c and Q7", 56, { colour: LOOK.grey }),
  ]),

];


export default (): DeckDef => ({
  id: ID,
  title: "Modelling with Trigonometric Functions",
  summary: "Chapter 7 Section 3: fit y = a sin bx + d and y = a cos bx + m to graphs and contexts (tides, springs, a Ferris wheel), and solve for times.",
  slides,
}) as unknown as DeckDef;
