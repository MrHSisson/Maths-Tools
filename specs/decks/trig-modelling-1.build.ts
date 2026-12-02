// Build script for "Modelling with Trigonometric Functions" (Chapter 7 Section 3, lesson 1; ported from the VBA deck Deck7_Lesson1).
// Fully authored: no generator. The six pictures are in specs/decks/trig-modelling-1/ and are saved in the deck as images.
//   npm run deck -- build specs/decks/trig-modelling-1.build.ts --replace
//   npm run deck -- check trig-modelling-1 --layout
import { readFileSync } from "node:fs";
import { S, makeSlide, textEl as rawText, lineEl, LOOK } from "/src/decks/builder";
import type { DeckDef, Slide } from "/src/decks/types";

// Look taken from the PowerPoint build of this lesson: a small centred title with a Mandatory / Support pill,
// the question in a bordered card at the top, the working centred underneath a line to a click, and Key Point
// cards with a blue header band. (The deck paper stays white, as for every deck on the site.)

/** Every text is `fixed` (drawn at exactly its size): auto-fit shrinks all small text on a slide to the size of its tightest box, which made the working tiny. */
const textEl = (x: number, y: number, w: number, h: number, text: string, size: number, more: Record<string, unknown> = {}) => rawText(x, y, w, h, text, size, { fixed: true, ...more });
const centred = (x: number, y: number, w: number, h: number, text: string, size: number, more: Record<string, unknown> = {}) => textEl(x, y, w, h, text, size, { align: "center", ...more });

const ID = "trig-modelling-1";
const BLUE = "#4472c4";
const png = (name: string) => `data:image/png;base64,${readFileSync(`specs/decks/trig-modelling-1/${name}.png`).toString("base64")}`;
const img = (name: string, x: number, y: number, w: number, h: number, more: Record<string, unknown> = {}) =>
  ({ kind: "image", x, y, w, h, src: png(name), ...more }) as never;
const box = (x: number, y: number, w: number, h: number, more: Record<string, unknown> = {}) =>
  ({ kind: "shape", x, y, w, h, shape: "rect", fill: "#ffffff", stroke: BLUE, strokeWidth: 3, radius: 14, ...more }) as never;

/** Rough size of a string of text: its longest line in pixels, and the rows it takes in a given width. Lines with fractions are wider and taller. */
const isMaths = (l: string) => /\\d?frac|\\left/.test(l);
const plainLen = (t: string) => t.replace(/\\[a-zA-Z]+|[${}]/g, "").length;
const lineW = (l: string, size: number) => plainLen(l) * size * (isMaths(l) ? 0.66 : 0.55);
const widest = (text: string | string[], size: number) => Math.max(...(Array.isArray(text) ? text : text.split("\n")).map((l) => lineW(l, size)));
const rowsOf = (text: string, size: number, w: number) => Math.ceil(text.split("\n").reduce((n, l) => n + Math.max(1, Math.ceil((lineW(l, size) * 0.88) / w)) + (isMaths(l) ? 0.35 : 0), 0));

/** Lines of maths, one click each, stacked down from y0 and centred in their column. A line is taller when it holds a fraction. */
function stack(lines: string[], y0: number, size: number, o: { firstStep?: number; lastGreen?: boolean; gap?: number; x?: number; w?: number } = {}) {
  let y = y0;
  const x = o.x ?? 100, w = o.w ?? 1400;
  return lines.map((t, i) => {
    const wraps = Math.max(1, Math.ceil((plainLen(t) * size * (w < 1000 && isMaths(t) ? 0.68 : 0.52)) / w));
    const h = Math.round(wraps * size * (/\\d?frac/.test(t) ? 2.2 : 1.4) + 10);
    const el = centred(x, y, w, h, t, size, { step: (o.firstStep ?? 1) + i, ...(o.lastGreen && i === lines.length - 1 ? { bold: true, colour: LOOK.green } : {}) });
    y += h + (o.gap ?? 6);
    return el;
  });
}
const bottomOf = (els: any[]) => Math.max(...els.map((e) => e.y + e.h));
/** Move content down by half of the spare room under it (at most `cap`), so a short slide is not left top-heavy. */
const place = (els: any[], cap = 70, areaBottom = 880) => { const dy = Math.max(0, Math.min(cap, Math.round((areaBottom - bottomOf(els)) / 2))); return els.map((e) => ({ ...e, y: e.y + dy })); };

/** Small centred title, and the Mandatory (filled) or Support (outlined) pill at the top right. */
const head = (title: string, t?: "Mandatory" | "Support") => [
  centred(300, 24, 1000, 56, title, 32, { bold: true }),
  ...(t ? [box(1300, 26, 240, 46, { radius: 23, ...(t === "Mandatory" ? { fill: BLUE } : {}) }),
           centred(1300, 30, 240, 40, t.toUpperCase(), 26, { bold: true, colour: t === "Mandatory" ? "#ffffff" : BLUE })] : []),
];

/** The question in a bordered card fitted to its text (no wider than `maxW`), centred on `cx`. */
function qCard(question: string, size: number, o: { y?: number; maxW?: number; cx?: number; minW?: number } = {}): { els: any[]; bottom: number; w: number; h: number } {
  const y = o.y ?? 96, maxW = o.maxW ?? 1400, cx = o.cx ?? 800;
  const w = Math.round(Math.min(maxW, Math.max(o.minW ?? 640, widest(question, size) + 120)));
  const h = Math.ceil(rowsOf(question, size, w - 60) * size * 1.33) + 30;
  return { els: [box(cx - w / 2, y, w, h), centred(cx - w / 2 + 30, y + 17, w - 60, h - 34, question, size)], bottom: y + h, w, h };
}

/** A question on the board with the answers to follow, a part to a click. */
function board(id: string, title: string, t: "Mandatory" | "Support", question: string, answers: string[], brief: string, qSize = 40, aSize = 38): Slide {
  const q = qCard(question, qSize);
  return makeSlide(id, "practice", title, [...head(title, t), ...place([...q.els, ...stack(answers, q.bottom + 36, aSize)])], brief);
}

/** A worked example: the question in its card, then the working a line to a click. */
function worked(id: string, title: string, question: string, steps: string[], brief: string, o: { size?: number; qSize?: number } = {}): Slide {
  const q = qCard(question, o.qSize ?? 40);
  return makeSlide(id, "teach", title, [...head(title, "Mandatory"), ...place([...q.els, ...stack(steps, q.bottom + 36, o.size ?? 44, { lastGreen: true })])], brief);
}

/** A diagram question comes in two slides. First the question and the diagram together, large, for pupils to read and start; then the same question
 *  with the diagram smaller beside room for the working, which fills in a line to a click. Everything is centred. */
type Pic = { name: string; w: number; h: number };
function diagramA(pic: Pic, id: string, title: string, question: string, brief: string, qs = 38): Slide {
  if (pic.h / pic.w > 0.6) { // a round diagram: the question beside it, the pair centred
    const aw = 560, ah = 780, pw = Math.min(aw, Math.round((ah * pic.w) / pic.h)), ph = Math.round((pw * pic.h) / pic.w);
    const q = qCard(question, 34, { maxW: 800, minW: 560 }), x0 = Math.round((1600 - (q.w + 70 + pw)) / 2);
    const card = qCard(question, 34, { maxW: 800, minW: 560, cx: x0 + q.w / 2, y: 96 + Math.round((ah - q.h) / 2) });
    return makeSlide(id, "practice", title, [...head(title, "Mandatory"), ...card.els, img(pic.name, x0 + q.w + 70, 96 + Math.round((ah - ph) / 2), pw, ph)], brief);
  }
  const q = qCard(question, qs);
  const top = q.bottom + 20, ah = 880 - top, pw = Math.min(1400, Math.round((ah * pic.w) / pic.h)), ph = Math.round((pw * pic.h) / pic.w);
  return makeSlide(id, "practice", title, [...head(title, "Mandatory"), ...q.els, img(pic.name, Math.round((1600 - pw) / 2), top + Math.round((ah - ph) / 2), pw, ph)], brief);
}
function diagramB(pic: Pic, id: string, title: string, question: string, steps: string[], brief: string, o: { size?: number; qSize?: number; pw?: number } = {}): Slide {
  const size = o.size ?? 36, q = qCard(question, o.qSize ?? 34);
  const top = q.bottom + 24, ah = 880 - top, pw = Math.min(o.pw ?? 600, Math.round((ah * pic.w) / pic.h)), ph = Math.round((pw * pic.h) / pic.w);
  const gap = 50, wcol = Math.round(Math.min(1400 - pw - gap, Math.max(520, ...steps.map((t) => plainLen(t) * size * (isMaths(t) ? 0.72 : 0.55))) + 40));
  const x0 = Math.round((1600 - (pw + gap + wcol)) / 2);
  const work = stack(steps, top, size, { x: x0 + pw + gap, w: wcol, lastGreen: true }), wh = bottomOf(work) - top, bh = Math.max(ph, wh);
  const els = [...q.els, img(pic.name, x0, top + Math.round((bh - ph) / 2), pw, ph), ...work.map((e) => ({ ...e, y: e.y + Math.round((bh - wh) / 2) }))];
  return makeSlide(id, "teach", title, [...head(title, "Mandatory"), ...place(els)], brief);
}
const WIDE = (name: string): Pic => ({ name, w: 1680, h: 700 });
const ROUND = (name: string): Pic => ({ name, w: 1040, h: 920 });

/** CONVENTION: a question with parts (a), (b), (c) is one slide per part, each showing the question's stem and that part only, with its own working.
 *  A diagram question also has its first slide with the whole question and the large diagram. Quickfire sets (the starter, "Values") stay on one slide. */
type Part = { ask: string; steps: string[]; brief?: string };
const LABELS = "abcdefgh";
const partText = (stem: string, parts: Part[], i: number) => [stem, parts.length > 1 ? `(${LABELS[i]}) ${parts[i].ask}` : parts[i].ask].filter(Boolean).join("\n");
const fullText = (stem: string, parts: Part[]) => [stem, ...parts.map((p, i) => (parts.length > 1 ? `(${LABELS[i]}) ${p.ask}` : p.ask))].filter(Boolean).join("\n");
const partId = (id: string, parts: Part[], i: number) => (parts.length > 1 ? `${id}-${LABELS[i]}` : id);
const partTitle = (title: string, parts: Part[], i: number, single: string) => (parts.length > 1 ? `${title} - Part (${LABELS[i]})` : single);
type Opts = { size?: number; qSize?: number; pw?: number; aSize?: number };
const workedParts = (id: string, title: string, stem: string, parts: Part[], brief: string, o: Opts = {}): Slide[] =>
  parts.map((p, i) => worked(partId(id, parts, i), partTitle(title, parts, i, title), partText(stem, parts, i), p.steps, p.brief ?? brief, o));
const boardParts = (id: string, title: string, t: "Mandatory" | "Support", stem: string, parts: Part[], brief: string, qSize = 38, aSize = 40): Slide[] =>
  parts.map((p, i) => board(partId(id, parts, i), partTitle(title, parts, i, title), t, partText(stem, parts, i), p.steps, p.brief ?? brief, qSize, aSize));
const pairParts = (pic: Pic, id: string, title: string, stem: string, parts: Part[], brief: string, o: Opts = {}): Slide[] => [
  diagramA(pic, `${id}-diagram`, title, fullText(stem, parts), "The question and its diagram together, for pupils to read and start before the working is shown.", o.aSize),
  ...parts.map((p, i) => diagramB(pic, partId(id, parts, i), partTitle(title, parts, i, `${title} - Working`), partText(stem, parts, i), p.steps, p.brief ?? brief, o)),
];
const pair = (pic: Pic, id: string, title: string, question: string, steps: string[], brief: string, o: Opts = {}): Slide[] => pairParts(pic, id, title, "", [{ ask: question, steps }], brief, o);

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
    "The graph shown has the equation $y = a\\cos bx + m$. Find the values of $a$, $b$ and $m$.",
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

  // 15 - reflected cosine
  ...workedParts("tm-reflected", "Worked Example - Reflected Cosine",
    "A ball on a spring moves up and down. Its height above the floor, $h$ cm, $t$ seconds after release is $h = 20 - 5\\cos 2t$.", [
      { ask: "Find the least and greatest heights of the ball.", steps: ["Least height: $\\cos 2t = 1$, so $h = 20 - 5 = 15$", "Greatest height: $\\cos 2t = -1$, so $h = 20 + 5 = 25$"] },
      { ask: "Find the time for one full oscillation.", steps: ["Period $= \\dfrac{2\\pi}{2} = \\pi$"] },
      { ask: "Find the first time after release that the ball reaches its greatest height.", steps: ["Greatest height when $\\cos 2t = -1$", "$2t = \\pi$, so $t = \\dfrac{\\pi}{2}$"] },
    ], "Interpret a negative cosine coefficient: the ball starts at the least height, and the extremes come from cos 2t = 1 and -1.", { size: 44, qSize: 38 }),

  // 16 - context: read a model
  ...boardParts("tm-ctx-model", "Board Work - Context", "Mandatory",
    "The temperature, $T\\,{}^\\circ\\text{C}$, in a greenhouse $t$ hours after midnight is modelled by $T = 18 + 6\\sin\\left(\\dfrac{\\pi t}{12}\\right)$.", [
      { ask: "Write down the maximum and minimum temperatures.", steps: ["Maximum $18 + 6 = 24\\,{}^\\circ\\text{C}$, minimum $18 - 6 = 12\\,{}^\\circ\\text{C}$"] },
      { ask: "Find the time taken for one full cycle.", steps: ["Period $= \\dfrac{2\\pi}{\\pi/12} = 24$ hours"] },
      { ask: "Find the first time the temperature is at its maximum.", steps: ["$\\sin\\left(\\dfrac{\\pi t}{12}\\right) = 1$ when $\\dfrac{\\pi t}{12} = \\dfrac{\\pi}{2}$, so $t = 6$ (6 am)"] },
    ], "Read the maximum, minimum, period and first maximum from a model of the form m + a sin bt."),

  // 17 - goal (support)
  board("tm-goal2", "Board Work - Goal", "Support",
    "The depth of water in a bay varies between $3$ m and $9$ m. High tide is at $t = 0$, and the next high tide is $12$ hours later.\n" +
    "Write down a model for the depth, $d$ metres, $t$ hours after the first high tide, in the form $d = m + a\\cos bt$.",
    ["$m = \\dfrac{9 + 3}{2} = 6$,  $a = \\dfrac{9 - 3}{2} = 3$", "Period $= 12$, so $b = \\dfrac{2\\pi}{12} = \\dfrac{\\pi}{6}$",
     "$d = 6 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$"],
    "Build a model m + a cos bt from a description of high and low values and the time between high tides.", 38, 36),

  // 18 - WE 7.11 diagram

  // 19 - WE 7.11 working
  ...pair(ROUND("circle-we7-11"), "tm-we711", "Worked Example 7.11",
    "A point moves with constant speed around a circle of radius $2$ cm, starting from the positive $x$-axis and taking $3$ seconds to complete one full rotation. Let $h$ be the height of the point above the $x$-axis.\nFind an equation for $h$ in terms of time.",
    ["From the diagram: $h = 2\\sin\\theta$", "$\\theta = 0$ when $t = 0$", "$\\theta = 2\\pi$ when $t = 3$", "So $\\theta = \\dfrac{2\\pi}{3}t$", "Hence $h = 2\\sin\\left(\\dfrac{2\\pi t}{3}\\right)$"],
    "Write h in terms of the angle first, then link the angle to time using the time for one full rotation.",
    { size: 34, qSize: 30 }),

  // 20 - Ferris wheel diagram

  // 21 - Ferris wheel working
  ...pairParts(ROUND("ferris-wheel"), "tm-ferris", "Ferris Wheel",
    "A Ferris wheel has radius $10$ m and its centre is $12$ m above the ground. It takes $8$ minutes to complete one full rotation, and a seat starts at the lowest point. $\\theta$ is the angle between the radius to a seat and the downward vertical, and $h$ is the height of the seat above the ground.", [
      { ask: "Find an expression for $h$ in terms of $\\theta$.", steps: ["$h = 12 - 10\\cos\\theta$"] },
      { ask: "Find $\\theta$ in terms of $t$, the time in minutes.", steps: ["$\\theta = \\dfrac{2\\pi t}{8} = \\dfrac{\\pi t}{4}$"] },
      { ask: "Write $h$ in terms of $t$. For how long is the seat more than $17$ m above the ground?",
        steps: ["$h = 12 - 10\\cos\\left(\\dfrac{\\pi t}{4}\\right)$", "$h > 17$: $\\cos\\left(\\dfrac{\\pi t}{4}\\right) < -\\dfrac{1}{2}$", "$\\dfrac{2\\pi}{3} < \\dfrac{\\pi t}{4} < \\dfrac{4\\pi}{3}$, so $\\dfrac{8}{3} < t < \\dfrac{16}{3}$", "Time above $17$ m $= \\dfrac{16}{3} - \\dfrac{8}{3} = \\dfrac{8}{3}$ minutes"] },
    ], "Model a point on a rotating wheel with a reflected cosine, then solve an inequality for the time spent above a given height.", { size: 36, qSize: 30, pw: 520, aSize: 34 }),

  // 22 - checkpoint
  makeSlide("tm-exercise", "structure", "You can now answer", [
    ...head("You can now answer"),
    centred(100, 250, 1400, 90, "You can now answer:", 48, { colour: LOOK.grey }),
    centred(100, 360, 1400, 100, "Exercise 7C:", 64, { bold: true }),
    centred(100, 480, 1400, 200, "Q1 \u2013 Q6,  Q8 \u2013 Q12\n(in Q2: parts a, b and d)", 56),
  ]),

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
