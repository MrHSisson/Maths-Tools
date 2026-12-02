// Build script for "Modelling with Trigonometric Functions" (Chapter 7 Section 3, lesson 1; ported from the VBA deck Deck7_Lesson1).
// Fully authored: no generator. The six pictures are in specs/decks/trig-modelling-1/ and are saved in the deck as images.
//   npm run deck -- build specs/decks/trig-modelling-1.build.ts --replace
//   npm run deck -- check trig-modelling-1 --layout
import { readFileSync } from "node:fs";
import { S, makeSlide, textEl as rawText, lineEl, LOOK } from "/src/decks/builder";

/** Every text is `fixed` (drawn at exactly its size): auto-fit shrinks all small text on a slide to the size of its tightest box, which made the working tiny. */
const textEl = (x: number, y: number, w: number, h: number, text: string, size: number, more: Record<string, unknown> = {}) => rawText(x, y, w, h, text, size, { fixed: true, ...more });
import type { DeckDef, DeckElement, Slide } from "/src/decks/types";

const ID = "trig-modelling-1";
const png = (name: string) => `data:image/png;base64,${readFileSync(`specs/decks/trig-modelling-1/${name}.png`).toString("base64")}`;
const img = (name: string, x: number, y: number, w: number, h: number, more: Record<string, unknown> = {}) =>
  ({ kind: "image", x, y, w, h, src: png(name), ...more }) as never;

/** Wide graphs are 1680 x 700; the two circles are 1040 x 920. */
const wide = (w: number) => Math.round((w * 700) / 1680);

/** Lines of maths, one click each, stacked down the slide. Height of a line follows its length and any fraction in it. */
function stack(lines: string[], x: number, y0: number, w: number, size: number, o: { firstStep?: number; lastGreen?: boolean; gap?: number } = {}) {
  let y = y0;
  const first = o.firstStep ?? 1;
  return lines.map((t, i) => {
    const chars = t.replace(/\\[a-zA-Z]+|[${}]/g, "").length;
    const wraps = Math.max(1, Math.ceil((chars * size * 0.52) / w));
    const frac = /\\d?frac/.test(t) ? 2.2 : 1.4;
    const h = Math.round(wraps * size * frac + 10);
    const el = textEl(x, y, w, h, t, size, { step: first + i, ...(o.lastGreen && i === lines.length - 1 ? { bold: true, colour: LOOK.green } : {}) });
    y += h + (o.gap ?? 6);
    return el;
  });
}
const tag = (t: "Mandatory" | "Support") => textEl(1240, 44, 280, 40, t.toUpperCase(), 28, { bold: true, colour: t === "Support" ? "#b45309" : LOOK.grey, align: "right" });
const head = (title: string, t?: "Mandatory" | "Support") => [textEl(100, 36, 1100, 80, title, 52, { bold: true }), ...(t ? [tag(t)] : [])];

/** A question on the board with the answers to follow, a part to a click. */
function board(id: string, title: string, t: "Mandatory" | "Support", question: string, answers: string[], brief: string, qSize = 40, aSize = 38): Slide {
  const qLines = question.split("\n");
  const qChars = qLines.reduce((n, l) => n + Math.max(1, Math.ceil((l.replace(/\\[a-zA-Z]+|[${}]/g, "").length * qSize * 0.52) / 1400)), 0);
  const qH = Math.round(qChars * qSize * 1.55) + 10;
  const aTop = 130 + qH + 50;
  return makeSlide(id, "practice", title, [
    ...head(title, t),
    textEl(100, 130, 1400, qH, question, qSize),
    lineEl(100, aTop - 24, 1400, 0),
    ...stack(answers, 100, aTop, 1400, aSize, { lastGreen: false }),
  ], brief);
}

/** A worked example: the question, then the working a line to a click; an optional picture beside the question. */
function worked(id: string, title: string, question: string, steps: string[], brief: string, o: { size?: number; qSize?: number; pic?: { name: string; w: number; h: number } } = {}): Slide {
  const size = o.size ?? 44, qSize = o.qSize ?? 40;
  const qW = o.pic ? 760 : 1400;
  const qLines = question.split("\n");
  const qRows = qLines.reduce((n, l) => n + Math.max(1, Math.ceil((l.replace(/\\[a-zA-Z]+|[${}]/g, "").length * qSize * 0.52) / qW)), 0);
  const qH = Math.round(qRows * qSize * 1.55) + 10;
  const top = Math.max(130 + qH + 30, o.pic ? 130 + o.pic.h + 30 : 0);
  return makeSlide(id, "teach", title, [
    ...head(title, "Mandatory"),
    textEl(100, 130, qW, qH, question, qSize),
    ...(o.pic ? [img(o.pic.name, 900, 130, o.pic.w, o.pic.h)] : []),
    ...stack(steps, 100, top, 1400, size, { lastGreen: true }),
  ], brief);
}

/** A slide that is a picture and one sentence. */
const picture = (id: string, title: string, caption: string, name: string, w: number, h: number): Slide =>
  makeSlide(id, "teach", title, [
    ...head(title),
    textEl(100, 130, 1400, 100, caption, 40),
    img(name, Math.round((1600 - w) / 2), 250 + Math.round((650 - h) / 2), w, h),
  ]);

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
    textEl(100, 250, 1400, 140, "$y = a\\sin bx$   and  $y = a\\cos bx$", 80, { align: "center" }),
    textEl(100, 470, 1400, 200, "These functions have amplitude $a$ and period $\\dfrac{2\\pi}{b}$.", 56, { bold: true, align: "center", step: 1 }),
  ]),

  // 4 - Worked Example 7.7
  worked("tm-we77", "Worked Example 7.7",
    "(a) Sketch the graph of $y = 4\\cos\\left(\\frac{x}{3}\\right)$ for $0 \\le x \\le 6\\pi$.\n(b) Write down the amplitude and the period of the function.",
    ["Vertical stretch, scale factor $4$", "Horizontal stretch, scale factor $3$", "Amplitude $= 4$",
     "Period $= \\dfrac{2\\pi}{b}$ with $b = \\dfrac{1}{3}$", "Period $= 6\\pi$"],
    "Read the amplitude and period straight from y = a cos bx, then link them to the stretches of the graph.", { size: 40 }),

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
  picture("tm-we79-graph", "Worked Example 7.9", "The graph shown has the equation $y = a\\sin(bx) + d$.", "we7-9", 1400, wide(1400)),

  // 8 - WE 7.9 working
  worked("tm-we79", "Worked Example 7.9", "Find the values of $a$, $b$ and $d$.",
    ["Amplitude $= \\dfrac{4 - (-2)}{2} = 3$, so $a = 3$", "Period $= \\dfrac{5\\pi}{4} - \\dfrac{\\pi}{4} = \\pi$",
     "$\\dfrac{2\\pi}{b} = \\pi$, so $b = 2$", "$d = \\dfrac{4 + (-2)}{2} = 1$"],
    "Read a from half the distance between maximum and minimum, b from the gap between maxima, and d from the midline.",
    { size: 38, qSize: 36, pic: { name: "we7-9", w: 700, h: wide(700) } }),

  // 9 - context: find a, b and m from a graph
  makeSlide("tm-ctx-graph", "practice", "Board Work - Context", [
    ...head("Board Work - Context", "Mandatory"),
    textEl(100, 130, 1400, 100, "The graph shown has the equation $y = a\\cos bx + m$. Find the values of $a$, $b$ and $m$.", 40),
    img("find-a-b-m", 150, 250, 1300, wide(1300)),
    ...stack(["$a = \\dfrac{7 - 3}{2} = 2$,  $m = \\dfrac{7 + 3}{2} = 5$,  period $= \\dfrac{2\\pi}{3}$ so $b = 3$"], 100, 810, 1400, 38, { lastGreen: true }),
  ], "Find a, b and m from the maximum, minimum and the gap between two maxima on a cosine graph with a vertical shift."),

  // 10 - reading a horizontal shift (graph)
  picture("tm-shift-graph", "Reading a Horizontal Shift", "The graph shown has the equation $y = a\\cos(x - b)$ for $0 \\le x \\le 2\\pi$.", "horizontal-shift", 1400, wide(1400)),

  // 11 - horizontal shift working
  worked("tm-shift", "Horizontal Shift - Working", "Find the values of $a$ and $b$.",
    ["Amplitude $= \\dfrac{3 - (-3)}{2} = 3$, so $a = 3$", "$y = a\\cos x$ has a maximum when $x = 0$",
     "$y = a\\cos(x - b)$ has a maximum when $x - b = 0$", "The maximum is where $x = \\dfrac{2\\pi}{3}$, so $b = \\dfrac{2\\pi}{3}$"],
    "A horizontal shift moves the maximum of a cosine from x = 0 to x = b, so b is read from where the first maximum sits.",
    { size: 38, qSize: 36, pic: { name: "horizontal-shift", w: 700, h: wide(700) } }),

  // 12 - WE 7.10 graph
  picture("tm-we710-graph", "Worked Example 7.10", "The graph shows the height of the water in a harbour over 12 hours.", "harbour-we7-10", 1400, wide(1400)),

  // 13 - WE 7.10 working
  worked("tm-we710", "Worked Example 7.10",
    "The height of water, $h$ metres, in a harbour is $16$ m at high tide and $10$ m at low tide $6$ hours later.\n" +
    "(a) Find $h$ in terms of $t$, in the form $h = m + a\\cos bt$, where $t$ is in hours.\n" +
    "(b) Find the first two times after high tide when $h = 12$.",
    ["$m = \\dfrac{16 + 10}{2} = 13$,  $a = \\dfrac{16 - 10}{2} = 3$",
     "Period $= 12$, so $\\dfrac{2\\pi}{b} = 12$ and $b = \\dfrac{\\pi}{6}$",
     "$h = 13 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$",
     "$13 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right) = 12$, so $\\cos\\left(\\dfrac{\\pi t}{6}\\right) = -\\dfrac{1}{3}$",
     "$\\dfrac{\\pi t}{6} = \\arccos\\left(-\\dfrac{1}{3}\\right) = 1.91$ or $2\\pi - 1.91 = 4.37$",
     "$t = \\dfrac{1.91 \\times 6}{\\pi} = 3.65$   or  $t = \\dfrac{4.37 \\times 6}{\\pi} = 8.35$"],
    "Build h = m + a cos bt from high and low tide, then solve for t using the inverse cosine and the symmetry of the graph.",
    { size: 34, qSize: 30 }),

  // 14 - choosing sin or cos
  makeSlide("tm-choose", "teach", "Choosing Sin or Cos", [
    ...head("Choosing Sin or Cos"),
    ...[["$a\\cos bt$", "Starts on the maximum"], ["$a\\sin bt$", "Starts on the midline, rising"], ["$-a\\cos bt$", "Starts on the minimum"]].flatMap(([f, d], i) => [
      textEl(100, 190 + i * 230, 640, 120, f, 72, { align: "center", step: i + 1 }),
      textEl(800, 205 + i * 230, 700, 100, d, 48, { step: i + 1 }),
      ...(i < 2 ? [lineEl(100, 190 + i * 230 + 190, 1400, 0, { step: i + 1 })] : []),
    ]),
  ]),

  // 15 - reflected cosine
  worked("tm-reflected", "Worked Example - Reflected Cosine",
    "A ball on a spring moves up and down. Its height above the floor, $h$ cm, $t$ seconds after release is $h = 20 - 5\\cos 2t$.\n" +
    "(a) Find the least and greatest heights of the ball.\n(b) Find the time for one full oscillation.\n" +
    "(c) Find the first time after release that the ball reaches its greatest height.",
    ["Least height: $\\cos 2t = 1$, so $h = 20 - 5 = 15$", "Greatest height: $\\cos 2t = -1$, so $h = 20 + 5 = 25$",
     "Period $= \\dfrac{2\\pi}{2} = \\pi$", "Greatest height when $\\cos 2t = -1$", "$2t = \\pi$, so $t = \\dfrac{\\pi}{2}$"],
    "Interpret a negative cosine coefficient: the ball starts at the least height, and the extremes come from cos 2t = 1 and -1.",
    { size: 38, qSize: 36 }),

  // 16 - context: read a model
  board("tm-ctx-model", "Board Work - Context", "Mandatory",
    "The temperature, $T\\,{}^\\circ\\text{C}$, in a greenhouse $t$ hours after midnight is modelled by $T = 18 + 6\\sin\\left(\\dfrac{\\pi t}{12}\\right)$.\n" +
    "(a) Write down the maximum and minimum temperatures.\n(b) Find the time taken for one full cycle.\n(c) Find the first time the temperature is at its maximum.",
    ["(a) Maximum $18 + 6 = 24\\,{}^\\circ\\text{C}$, minimum $18 - 6 = 12\\,{}^\\circ\\text{C}$", "(b) Period $= \\dfrac{2\\pi}{\\pi/12} = 24$ hours",
     "(c) $\\sin\\left(\\dfrac{\\pi t}{12}\\right) = 1$ when $\\dfrac{\\pi t}{12} = \\dfrac{\\pi}{2}$, so $t = 6$ (6 am)"],
    "Read the maximum, minimum, period and first maximum from a model of the form m + a sin bt.", 36, 34),

  // 17 - goal (support)
  board("tm-goal2", "Board Work - Goal", "Support",
    "The depth of water in a bay varies between $3$ m and $9$ m. High tide is at $t = 0$, and the next high tide is $12$ hours later.\n" +
    "Write down a model for the depth, $d$ metres, $t$ hours after the first high tide, in the form $d = m + a\\cos bt$.",
    ["$m = \\dfrac{9 + 3}{2} = 6$,  $a = \\dfrac{9 - 3}{2} = 3$", "Period $= 12$, so $b = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}$",
     "$d = 6 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$"],
    "Build a model m + a cos bt from a description of high and low values and the time between high tides.", 38, 36),

  // 18 - WE 7.11 diagram
  picture("tm-we711-diagram", "Worked Example 7.11", "A point moves round a circle of radius $2$ cm. Let $h$ be the height of the point above the $x$-axis.", "circle-we7-11", 720, 637),

  // 19 - WE 7.11 working
  worked("tm-we711", "Worked Example 7.11",
    "A point moves with constant speed around a circle of radius $2$ cm, starting from the positive $x$-axis and taking $3$ seconds to complete one full rotation. Let $h$ be the height of the point above the $x$-axis.\nFind an equation for $h$ in terms of time.",
    ["From the diagram: $h = 2\\sin\\theta$", "$\\theta = 0$ when $t = 0$", "$\\theta = 2\\pi$ when $t = 3$", "So $\\theta = \\dfrac{2\\pi}{3}t$", "Hence $h = 2\\sin\\left(\\dfrac{2\\pi t}{3}\\right)$"],
    "Write h in terms of the angle first, then link the angle to time using the time for one full rotation.",
    { size: 34, qSize: 30 }),

  // 20 - Ferris wheel diagram
  picture("tm-ferris-diagram", "Ferris Wheel", "$\\theta$ is the angle between the radius to a seat and the downward vertical. $h$ is the height of the seat above the ground.", "ferris-wheel", 720, 637),

  // 21 - Ferris wheel working
  worked("tm-ferris", "Ferris Wheel",
    "A Ferris wheel has radius $10$ m and its centre is $12$ m above the ground. It takes $8$ minutes to complete one full rotation, and a seat starts at the lowest point.\n" +
    "(a) Find an expression for $h$ in terms of $\\theta$.\n(b) Find $\\theta$ in terms of $t$, the time in minutes.\n" +
    "(c) Write $h$ in terms of $t$. For how long is the seat more than $17$ m above the ground?",
    ["$h = 12 - 10\\cos\\theta$", "$\\theta = \\dfrac{2\\pi t}{8} = \\dfrac{\\pi t}{4}$, so $h = 12 - 10\\cos\\left(\\dfrac{\\pi t}{4}\\right)$",
     "$h > 17$: $\\cos\\left(\\dfrac{\\pi t}{4}\\right) < -\\dfrac{1}{2}$", "$\\dfrac{2\\pi}{3} < \\dfrac{\\pi t}{4} < \\dfrac{4\\pi}{3}$, so $\\dfrac{8}{3} < t < \\dfrac{16}{3}$",
     "Time above $17$ m $= \\dfrac{16}{3} - \\dfrac{8}{3} = \\dfrac{8}{3}$ minutes"],
    "Model a point on a rotating wheel with a reflected cosine, then solve an inequality for the time spent above a given height.",
    { size: 34, qSize: 30 }),

  // 22 - checkpoint
  makeSlide("tm-exercise", "structure", "Exercise 7C", [
    ...head("Exercise 7C"),
    textEl(100, 260, 1400, 400, "Q1 – Q6,  Q8 – Q12\n(in Q2: parts a, b and d)", 64, { align: "center", middle: true }),
  ]),

  // 23 - homework
  makeSlide("tm-homework", "structure", "Homework", [
    ...head("Homework"),
    textEl(100, 200, 1400, 160, "Exercise 7C", 72, { bold: true, align: "center" }),
    textEl(100, 380, 1400, 100, "Q1,  Q2 a, b and d,  Q3 – Q6,  Q8 – Q12", 56, { align: "center" }),
    textEl(100, 540, 1400, 100, "Stretch:  Q2 c and Q7", 56, { align: "center", colour: LOOK.grey }),
  ]),
];

export default (): DeckDef => ({
  id: ID,
  title: "Modelling with Trigonometric Functions",
  summary: "Chapter 7 Section 3: fit y = a sin bx + d and y = a cos bx + m to graphs and contexts (tides, springs, a Ferris wheel), and solve for times.",
  slides,
}) as unknown as DeckDef;
void ({} as DeckElement);
