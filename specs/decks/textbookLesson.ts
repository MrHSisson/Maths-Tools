// SHARED KIT for lessons built from textbook pages (screenshots in, deck out), in the look of Harry's PowerPoint lessons:
// small centred title with a Mandatory / Support pill, the question in a bordered card, centred working one line per click,
// Key Point cards with a blue band, diagram questions as two slides, and ONE SLIDE PER PART. See docs/design/TEXTBOOK_LESSON_DECKS.md.
// A build script imports from here, calls setPictureDir(...), and lists its slides; first worked example: specs/decks/trig-modelling-1.build.ts.
import { readFileSync } from "node:fs";
import { S, makeSlide, textEl as rawText, lineEl, LOOK } from "/src/decks/builder";
import type { Slide } from "/src/decks/types";
void S;
// cards with a blue header band. (The deck paper stays white, as for every deck on the site.)

/** Every text is `fixed` (drawn at exactly its size): auto-fit shrinks all small text on a slide to the size of its tightest box, which made the working tiny. */
export const textEl = (x: number, y: number, w: number, h: number, text: string, size: number, more: Record<string, unknown> = {}) => rawText(x, y, w, h, text, size, { fixed: true, ...more });
export const centred = (x: number, y: number, w: number, h: number, text: string, size: number, more: Record<string, unknown> = {}) => textEl(x, y, w, h, text, size, { align: "center", ...more });

export const BLUE = "#4472c4";
/** Folder holding this lesson's pictures; set it once at the top of the build script with `setPictureDir("specs/decks/<deck-id>")`. */
let picDir = "specs/decks";
export const setPictureDir = (dir: string) => { picDir = dir; };
export const png = (name: string) => `data:image/png;base64,${readFileSync(`${picDir}/${name}.png`).toString("base64")}`;
export const img = (name: string, x: number, y: number, w: number, h: number, more: Record<string, unknown> = {}) =>
  ({ kind: "image", x, y, w, h, src: png(name), ...more }) as never;
export const box = (x: number, y: number, w: number, h: number, more: Record<string, unknown> = {}) =>
  ({ kind: "shape", x, y, w, h, shape: "rect", fill: "#ffffff", stroke: BLUE, strokeWidth: 3, radius: 14, ...more }) as never;

/** Rough size of a string of text: its longest line in pixels, and the rows it takes in a given width. Lines with fractions are wider and taller. */
export const isMaths = (l: string) => /\\d?frac|\\left/.test(l);
export const plainLen = (t: string) => t.replace(/\\[a-zA-Z]+|[${}]/g, "").length;
export const lineW = (l: string, size: number) => plainLen(l) * size * (isMaths(l) ? 0.66 : 0.55);
export const widest = (text: string | string[], size: number) => Math.max(...(Array.isArray(text) ? text : text.split("\n")).map((l) => lineW(l, size)));
export const rowsOf = (text: string, size: number, w: number) => Math.ceil(text.split("\n").reduce((n, l) => n + Math.max(1, Math.ceil((lineW(l, size) * 0.88) / w)) + (isMaths(l) ? 0.35 : 0), 0));

/** Lines of maths, one click each, stacked down from y0 and centred in their column. A line is taller when it holds a fraction. */
export function stack(lines: string[], y0: number, size: number, o: { firstStep?: number; lastGreen?: boolean; gap?: number; x?: number; w?: number } = {}) {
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
export const bottomOf = (els: any[]) => Math.max(...els.map((e) => e.y + e.h));
/** Move content down by half of the spare room under it (at most `cap`), so a short slide is not left top-heavy. */
export const place = (els: any[], cap = 70, areaBottom = 880) => { const dy = Math.max(0, Math.min(cap, Math.round((areaBottom - bottomOf(els)) / 2))); return els.map((e) => ({ ...e, y: e.y + dy })); };

/** Small centred title, and the Mandatory (filled) or Support (outlined) pill at the top right. */
export const head = (title: string, t?: "Mandatory" | "Support") => [
  centred(300, 24, 1000, 56, title, 32, { bold: true }),
  ...(t ? [box(1300, 26, 240, 46, { radius: 23, ...(t === "Mandatory" ? { fill: BLUE } : {}) }),
           centred(1300, 30, 240, 40, t.toUpperCase(), 26, { bold: true, colour: t === "Mandatory" ? "#ffffff" : BLUE })] : []),
];

/** The question in a bordered card fitted to its text (no wider than `maxW`), centred on `cx`. */
export function qCard(question: string, size: number, o: { y?: number; maxW?: number; cx?: number; minW?: number } = {}): { els: any[]; bottom: number; w: number; h: number } {
  const y = o.y ?? 96, maxW = o.maxW ?? 1400, cx = o.cx ?? 800;
  const w = Math.round(Math.min(maxW, Math.max(o.minW ?? 640, widest(question, size) + 120)));
  const h = Math.ceil(rowsOf(question, size, w - 60) * size * 1.33) + 30;
  return { els: [box(cx - w / 2, y, w, h), centred(cx - w / 2 + 30, y + 17, w - 60, h - 34, question, size)], bottom: y + h, w, h };
}

/** A question on the board with the answers to follow, a part to a click. */
export function board(id: string, title: string, t: "Mandatory" | "Support", question: string, answers: string[], brief: string, qSize = 40, aSize = 38): Slide {
  const q = qCard(question, qSize);
  return makeSlide(id, "practice", title, [...head(title, t), ...place([...q.els, ...stack(answers, q.bottom + 36, aSize)])], brief);
}

/** A worked example: the question in its card, then the working a line to a click. */
export function worked(id: string, title: string, question: string, steps: string[], brief: string, o: { size?: number; qSize?: number } = {}): Slide {
  const q = qCard(question, o.qSize ?? 40);
  return makeSlide(id, "teach", title, [...head(title, "Mandatory"), ...place([...q.els, ...stack(steps, q.bottom + 36, o.size ?? 44, { lastGreen: true })])], brief);
}

/** A diagram question comes in two slides. First the question and the diagram together, large, for pupils to read and start; then the same question
 *  with the diagram smaller beside room for the working, which fills in a line to a click. Everything is centred. */
export type Pic = { name: string; w: number; h: number };
export function diagramA(pic: Pic, id: string, title: string, question: string, brief: string, qs = 38): Slide {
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
export function diagramB(pic: Pic, id: string, title: string, question: string, steps: string[], brief: string, o: { size?: number; qSize?: number; pw?: number } = {}): Slide {
  const size = o.size ?? 36, q = qCard(question, o.qSize ?? 34);
  const top = q.bottom + 24, ah = 880 - top, pw = Math.min(o.pw ?? 600, Math.round((ah * pic.w) / pic.h)), ph = Math.round((pw * pic.h) / pic.w);
  const gap = 50, wcol = Math.round(Math.min(1400 - pw - gap, Math.max(520, ...steps.map((t) => plainLen(t) * size * (isMaths(t) ? 0.72 : 0.55))) + 40));
  const x0 = Math.round((1600 - (pw + gap + wcol)) / 2);
  const work = stack(steps, top, size, { x: x0 + pw + gap, w: wcol, lastGreen: true }), wh = bottomOf(work) - top, bh = Math.max(ph, wh);
  const els = [...q.els, img(pic.name, x0, top + Math.round((bh - ph) / 2), pw, ph), ...work.map((e) => ({ ...e, y: e.y + Math.round((bh - wh) / 2) }))];
  return makeSlide(id, "teach", title, [...head(title, "Mandatory"), ...place(els)], brief);
}
export const WIDE = (name: string): Pic => ({ name, w: 1680, h: 700 });
export const ROUND = (name: string): Pic => ({ name, w: 1040, h: 920 });

/** CONVENTION: a question with parts (a), (b), (c) is one slide per part, each showing the question's stem and that part only, with its own working.
 *  A diagram question also has its first slide with the whole question and the large diagram. Quickfire sets (the starter, "Values") stay on one slide. */
export type Part = { ask: string; steps: string[]; brief?: string };
export const LABELS = "abcdefgh";
export const partText = (stem: string, parts: Part[], i: number) => [stem, parts.length > 1 ? `(${LABELS[i]}) ${parts[i].ask}` : parts[i].ask].filter(Boolean).join("\n");
export const fullText = (stem: string, parts: Part[]) => [stem, ...parts.map((p, i) => (parts.length > 1 ? `(${LABELS[i]}) ${p.ask}` : p.ask))].filter(Boolean).join("\n");
export const partId = (id: string, parts: Part[], i: number) => (parts.length > 1 ? `${id}-${LABELS[i]}` : id);
export const partTitle = (title: string, parts: Part[], i: number, single: string) => (parts.length > 1 ? `${title} - Part (${LABELS[i]})` : single);
export type Opts = { size?: number; qSize?: number; pw?: number; aSize?: number };
export const workedParts = (id: string, title: string, stem: string, parts: Part[], brief: string, o: Opts = {}): Slide[] =>
  parts.map((p, i) => worked(partId(id, parts, i), partTitle(title, parts, i, title), partText(stem, parts, i), p.steps, p.brief ?? brief, o));
export const boardParts = (id: string, title: string, t: "Mandatory" | "Support", stem: string, parts: Part[], brief: string, qSize = 38, aSize = 40): Slide[] =>
  parts.map((p, i) => board(partId(id, parts, i), partTitle(title, parts, i, title), t, partText(stem, parts, i), p.steps, p.brief ?? brief, qSize, aSize));
export const pairParts = (pic: Pic, id: string, title: string, stem: string, parts: Part[], brief: string, o: Opts = {}): Slide[] => [
  diagramA(pic, `${id}-diagram`, title, fullText(stem, parts), "The question and its diagram together, for pupils to read and start before the working is shown.", o.aSize),
  ...parts.map((p, i) => diagramB(pic, partId(id, parts, i), partTitle(title, parts, i, `${title} - Working`), partText(stem, parts, i), p.steps, p.brief ?? brief, o)),
];
export const pair = (pic: Pic, id: string, title: string, question: string, steps: string[], brief: string, o: Opts = {}): Slide[] => pairParts(pic, id, title, "", [{ ask: question, steps }], brief, o);
