// Build script for the "Composite shapes" deck (plan: specs/decks/composite-shapes.md; Year 7, end of the area topic, one lesson).
// Fully authored: no generator. Pictures are drawn by composite-shapes-art.ts and saved in the deck as images.
//   npm run deck -- looks specs/decks/composite-shapes.build.ts     the look card
//   npm run deck -- build specs/decks/composite-shapes.build.ts --replace
//   npm run deck -- review composite-shapes                         look at every contact sheet before showing the deck
import { Q, S, makeSlide, textEl, titleEls, LOOK } from "/src/decks/builder";
import { COL, drawArt, shoelace, toSrc, type Art, type P, type Piece } from "/specs/decks/composite-shapes-art";
import type { PictureSheetItem } from "/src/decks/pictureSheet";
import type { DeckDef, DeckElement, Slide } from "/src/decks/types";

const ID = "composite-shapes";
const B: P = [0, -1], R: P = [1, 0], L: P = [-1, 0], U: P = [0, 1];
const must = (ok: boolean, msg: string) => { if (!ok) throw new Error(`plan check failed: ${msg}`); };
const area = (n: number) => `${+n.toFixed(2)}`;
const rect = (x0: number, y0: number, x1: number, y1: number): P[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// ---------- a worked question: the picture as given, the picture split, the working a line a click ----------
interface Q { id: string; set: string; prompt: string; given: Art; worked: Partial<Art>; pieces: Piece[]; steps: string[]; answer: number; brief?: string }
/** The answer is each piece's area added (or taken away) and the outline's own area; no question has more than one decimal place in any area, or
 *  more than one decimal length (so two decimals are never multiplied together). */
function check(q: Q) {
  const got = q.pieces.reduce((t, p) => t + (p.sign ?? 1) * shoelace(p.pts), 0);
  must(Math.abs(got - q.answer) < 1e-9, `${q.id}: the pieces give ${got}, the answer says ${q.answer}`);
  const outer = shoelace(q.given.outline) - (q.given.hole ? shoelace(q.given.hole) : 0);
  must(Math.abs(outer - q.answer) < 1e-9, `${q.id}: the outline gives ${outer}, the answer says ${q.answer}`);
  const labels = [...q.given.dims, ...(q.worked.dims ?? [])].map((d) => Number(d.label.replace(" cm", "")));
  must(labels.filter((n) => !Number.isInteger(n)).length <= 1, `${q.id}: more than one decimal length`);
  must(labels.every((n) => Math.abs(n * 10 - Math.round(n * 10)) < 1e-9), `${q.id}: a length has more than one decimal place`);
  for (const p of q.pieces) { const a = shoelace(p.pts); must(Math.abs(a * 10 - Math.round(a * 10)) < 1e-9, `${q.id}: a piece area ${a} has more than one decimal place`); }
}
/** The slide's working in plain text, for the printed sheet. */
const plain = (t: string) => t.replace(/\$/g, "").replace(/\\tfrac12/g, "½").replace(/\\times/g, "×").replace(/\\ /g, " ").replace(/ - /g, " − ");
const splitArt = (q: Q): Art => ({ ...q.given, ...q.worked, dims: [...q.given.dims, ...(q.worked.dims ?? [])], dashed: [...(q.given.dashed ?? []), ...(q.worked.dashed ?? [])], texts: [...(q.given.texts ?? []), ...(q.worked.texts ?? [])], pieces: q.pieces.filter((p) => (p.sign ?? 1) > 0).map((p) => ({ pts: p.pts, fill: p.fill, name: p.name, dx: p.dx, dy: p.dy })) });

let askCount = 0;
const ASKS: Record<string, string[]> = { "Work out the area of this shape.": ["Work out the area of this shape.", "Find the area of this shape.", "Calculate the area of this shape."], "Work out the shaded area.": ["Work out the shaded area.", "Find the shaded area.", "Calculate the shaded area."], "Work out the area of this trapezium.": ["Work out the area of this trapezium.", "Find the area of this trapezium.", "Calculate the area of this trapezium."] };
export function questionSlide(q: Q): Slide {
  check(q);
  q = { ...q, prompt: ASKS[q.prompt]?.[askCount++ % 3] ?? q.prompt };
  const img = (art: Art, step?: number) => ({ kind: "image", x: 40, y: 110, w: 880, h: 700, src: toSrc(drawArt(art)), ...(step ? { step } : {}) }) as DeckElement;
  let y = 290;
  const lines = q.steps.map((t, i) => {
    const chars = t.replace(/\\[a-z]+|[${}]/g, "").length, n = Math.max(1, Math.ceil((chars * 40 * 0.5) / 580)), h = n * 58 + 30;
    const el = textEl(960, y, 600, h, t, 40, { step: i + 1, ...(i === q.steps.length - 1 ? { bold: true, colour: LOOK.green } : {}) });
    y += h + 14; return el;
  });
  return makeSlide(`cs-${q.id}`, q.set === "Model" ? "teach" : "practice", `${q.set} ${q.id.toUpperCase()}`, [
    textEl(960, 60, 600, 40, q.set === "Model" ? "MODEL" : q.id.toUpperCase().replace(/(\D)(\d)/, "$1 · $2"), 28, { bold: true, colour: LOOK.grey }),
    textEl(960, 110, 600, 150, q.prompt, 40, { bold: true }),
    img(q.given), img(splitArt(q), 1), ...lines,
  ] as never, q.brief);
}

// ---------- shapes ----------
const apexH = (w: number, h: number, ah: number): Art["outline"] => [[0, 0], [w, 0], [w, h], [w / 2, h + ah], [0, h]];
/** A house: a rectangle (wall height `h`) with a triangle on top. The picture gives the wall height and the total height; the triangle's height
 *  (`ah`, the difference) is found in the working. */
export function house(id: string, set: string, w: number, h: number, ah: number, o: { slant?: string; brief?: string } = {}): Q {
  const rectArea = w * h, tri = (w * ah) / 2, total = h + ah;
  const dims: Art["dims"] = [{ a: [0, 0], b: [w, 0], label: `${w} cm`, side: B }, { a: [w, 0], b: [w, h], label: `${h} cm`, side: R }, { a: [0, 0], b: [0, total], label: `${total} cm`, side: L }];
  if (o.slant) dims.push({ a: [w, h], b: [w / 2, total], label: o.slant, side: [0.7, 0.7], off: 30 });
  const given: Art = { outline: apexH(w, h, ah), dims, dashed: [[[w / 2, total], [0, total]]], right: [[[0, 0], [w, 0], [0, h]], [[w, 0], [0, 0], [w, h]]] };
  const worked: Partial<Art> = { dashed: [[[0, h], [w, h]], [[w / 2, h], [w / 2, total]]], dims: [{ a: [w / 2, h], b: [w / 2, total], label: `${ah} cm`, side: R, off: 22 }] };
  const steps = [
    `Triangle height: $${total} - ${h} = ${ah}$ cm`,
    `A: rectangle  $${w} \\times ${h} = ${area(rectArea)}$ cm²`,
    `B: triangle  $\\tfrac12 \\times ${w} \\times ${ah} = ${area(tri)}$ cm²`,
    `Total: $${area(rectArea)} + ${area(tri)} = ${area(rectArea + tri)}$ cm²`,
  ];
  return { id, set, prompt: "Work out the area of this shape.", given, worked, steps, answer: rectArea + tri, brief: o.brief,
    pieces: [{ pts: rect(0, 0, w, h), fill: COL.rect, name: "A" }, { pts: [[0, h], [w, h], [w / 2, total]], fill: COL.tri, name: "B", dx: -w * 0.22 }] };
}
/** A rectangle (width `w`, height `h`) with a triangle beside it on the right. The picture gives the rectangle's width and the total width; the
 *  triangle's height (`th`, the difference) is found in the working. Its base is the rectangle's side (h). */
export function beside(id: string, set: string, w: number, h: number, th: number, brief: string): Q {
  const total = w + th;
  const given: Art = { outline: [[0, 0], [w, 0], [total, h / 2], [w, h], [0, h]], dims: [{ a: [0, 0], b: [total, 0], label: `${total} cm`, side: B }, { a: [0, h], b: [w, h], label: `${w} cm`, side: U }, { a: [0, 0], b: [0, h], label: `${h} cm`, side: L }],
    dashed: [[[total, h / 2], [total, 0]]], right: [[[0, 0], [w, 0], [0, h]], [[0, h], [0, 0], [w, h]]] };
  const ra = w * h, ta = (h * th) / 2;
  return { id, set, prompt: "Work out the area of this shape.", given, worked: { dashed: [[[w, 0], [w, h]], [[w, h / 2], [total, h / 2]]], dims: [{ a: [w, h / 2], b: [total, h / 2], label: `${th} cm`, side: U, off: 26 }] }, brief, answer: ra + ta,
    steps: [`Triangle height: $${total} - ${w} = ${th}$ cm`, `A: rectangle  $${w} \\times ${h} = ${ra}$ cm²`, `B: triangle  base $${h}$, height $${th}$:  $\\tfrac12 \\times ${h} \\times ${th} = ${area(ta)}$ cm²`, `Total: $${ra} + ${area(ta)} = ${area(ra + ta)}$ cm²`],
    pieces: [{ pts: rect(0, 0, w, h), fill: COL.rect, name: "A" }, { pts: [[w, 0], [total, h / 2], [w, h]], fill: COL.tri, name: "B", dx: -0.25, dy: -1.4 }] };
}
/** A bowtie: a rectangle (width `w`, height `h`) with an identical triangle on each side (base `h`, height `th`). The picture gives the rectangle's
 *  width and the total width; each triangle's height (the difference, halved) is found in the working. The two split lines are drawn. */
export function bowtie(id: string, set: string, w: number, h: number, th: number, o: { slant?: string; brief?: string } = {}): Q {
  const total = w + 2 * th, ra = w * h, ta = (h * th) / 2;
  const dims: Art["dims"] = [{ a: [0, 0], b: [total, 0], label: `${total} cm`, side: B }, { a: [th, h], b: [th + w, h], label: `${w} cm`, side: U }, { a: [th, 0], b: [th, h], label: `${h} cm`, side: R }];
  if (o.slant) dims.push({ a: [0, h / 2], b: [th, h], label: o.slant, side: [-0.7, 0.7] });
  const given: Art = { outline: [[th, 0], [th + w, 0], [total, h / 2], [th + w, h], [th, h], [0, h / 2]], dims,
    dashed: [[[th, 0], [th, h]], [[th + w, 0], [th + w, h]], [[0, h / 2], [0, 0]], [[total, h / 2], [total, 0]]], right: [[[th, 0], [th + 1, 0], [th, 1]], [[th + w, 0], [th + w - 1, 0], [th + w, 1]]] };
  return { id, set, prompt: "Work out the area of this shape. The two triangles are the same.", given, worked: { dashed: [[[0, h / 2], [th, h / 2]]], dims: [{ a: [0, h / 2], b: [th, h / 2], label: `${th} cm`, side: U }] }, brief: o.brief, answer: ra + 2 * ta,
    steps: [`Triangle height: $(${total} - ${w}) \\div 2 = ${th}$ cm`, `A: rectangle  $${w} \\times ${h} = ${ra}$ cm²`, `B and C: two triangles  $2 \\times \\tfrac12 \\times ${h} \\times ${th} = ${area(2 * ta)}$ cm²`, `Total: $${ra} + ${area(2 * ta)} = ${area(ra + 2 * ta)}$ cm²`],
    pieces: [{ pts: rect(th, 0, th + w, h), fill: COL.rect, name: "A" }, { pts: [[0, h / 2], [th, 0], [th, h]], fill: COL.tri, name: "B", dx: 0.5, dy: -1.3 }, { pts: [[th + w, 0], [total, h / 2], [th + w, h]], fill: COL.tri, name: "C", dx: -0.5, dy: -1.3 }] };
}
/** A shaded outline with a cut-out; the working subtracts. */
function shaded(id: string, set: string, outline: P[], hole: P[], dims: Art["dims"], dashed: [P, P][], right: [P, P, P][], steps: string[], answer: number, brief: string, prompt = "Work out the shaded area."): Q {
  const given: Art = { outline, hole, base: COL.shade, dims, dashed, right };
  return { id, set, prompt, given, worked: { holeFill: COL.hole }, steps, answer, brief, pieces: [{ pts: outline, fill: COL.shade }, { pts: hole, fill: COL.hole, sign: -1 }] };
}
/** A rectangle w × h with a triangular hole (base `tb` along the bottom, height `th`), the hole placed inside. */
export function triHole(id: string, set: string, w: number, h: number, tb: number, th: number, brief: string): Q {
  const x0 = (w - tb) / 2, y0 = (h - th) / 2, hole: P[] = [[x0, y0], [x0 + tb, y0], [w / 2, y0 + th]];
  const ra = w * h, ta = (tb * th) / 2;
  return shaded(id, set, rect(0, 0, w, h), hole,
    [{ a: [0, h], b: [w, h], label: `${w} cm`, side: U }, { a: [w, 0], b: [w, h], label: `${h} cm`, side: R }, { a: [x0, y0], b: [x0 + tb, y0], label: `${tb} cm`, side: B, off: 30 }, { a: [w / 2, y0], b: [w / 2, y0 + th], label: `${th} cm`, side: R, off: 24 }],
    [[[w / 2, y0], [w / 2, y0 + th]]], [[[0, 0], [w, 0], [0, h]]],
    [`Rectangle: $${w} \\times ${h} = ${area(ra)}$ cm²`, `Hole: $\\tfrac12 \\times ${tb} \\times ${th} = ${area(ta)}$ cm²`, `Shaded: $${area(ra)} - ${area(ta)} = ${area(ra - ta)}$ cm²`], ra - ta, brief);
}
/** A right-angled triangle (base `b`, height `h`) with a right-angled triangular hole (base `hb`, height `hh`) whose right angle sits at (`hx`, `hy`).
 *  Both heights are upright edges, so each is labelled on its own edge and no dashed height is needed. */
function triInTri(id: string, set: string, b: number, h: number, hb: number, hh: number, hx: number, hy: number, brief: string): Q {
  const outline: P[] = [[0, 0], [b, 0], [0, h]], hole: P[] = [[hx, hy], [hx + hb, hy], [hx, hy + hh]];
  const oa = (b * h) / 2, ha = (hb * hh) / 2;
  return shaded(id, set, outline, hole,
    [{ a: [0, 0], b: [b, 0], label: `${b} cm`, side: B }, { a: [0, 0], b: [0, h], label: `${h} cm`, side: L }, { a: [hx, hy], b: [hx + hb, hy], label: `${hb} cm`, side: B }, { a: [hx, hy], b: [hx, hy + hh], label: `${hh} cm`, side: R }],
    [], [[[0, 0], [1, 0], [0, 1]], [[hx, hy], [hx + 1, hy], [hx, hy + 1]]],
    [`Whole triangle: $\\tfrac12 \\times ${b} \\times ${h} = ${area(oa)}$ cm²`, `Hole: $\\tfrac12 \\times ${hb} \\times ${hh} = ${area(ha)}$ cm²`, `Shaded: $${area(oa)} - ${area(ha)} = ${area(oa - ha)}$ cm²`], oa - ha, brief);
}
/** A parallelogram (base `base`, slanting by `off`, perpendicular height `ph`) with a triangle on its top edge. The picture gives the parallelogram's height
 *  and the total height; the triangle's height is found by subtraction. */
function paraAndTriangle(id: string, set: string, base: number, off: number, ph: number, total: number, brief: string): Q {
  const ah = total - ph, apex: P = [off + base / 2, total];
  const para: P[] = [[0, 0], [base, 0], [base + off, ph], [off, ph]];
  const given: Art = { outline: [[0, 0], [base, 0], [base + off, ph], apex, [off, ph]],
    dims: [{ a: [0, 0], b: [base, 0], label: `${base} cm`, side: B }, { a: [base + off, 0], b: [base + off, ph], label: `${ph} cm`, side: R }, { a: [0, 0], b: [0, total], label: `${total} cm`, side: L }],
    dashed: [[[base, 0], [base + off, 0]], [[base + off, 0], [base + off, ph]], [[off + base / 2, total], [0, total]]], right: [[[base + off, 0], [base + off - 1, 0], [base + off, 1]]] };
  const pa = base * ph, ta = (base * ah) / 2;
  return { id, set, prompt: "Work out the area of this shape.", given, brief, answer: pa + ta,
    worked: { dashed: [[[off, ph], [base + off, ph]], [[off + base / 2, ph], apex]], dims: [{ a: [off + base / 2, ph], b: apex, label: `${ah} cm`, side: R }] },
    steps: [`Triangle height: $${total} - ${ph} = ${ah}$ cm`, `A: parallelogram  $${base} \\times ${ph} = ${pa}$ cm²`, `B: triangle  $\\tfrac12 \\times ${base} \\times ${ah} = ${area(ta)}$ cm²`, `Total: $${pa} + ${area(ta)} = ${area(pa + ta)}$ cm²`],
    pieces: [{ pts: para, fill: COL.para, name: "A" }, { pts: [[off, ph], [base + off, ph], apex], fill: COL.tri, name: "B" }] };
}
/** A right-angled triangle (base `b`, height `h`) with a parallelogram cut out (base `pb`, perpendicular height `ph`, slanting by `po`); its lower left corner is at (`px`, `py`). */
function triParaHole(id: string, set: string, b: number, h: number, pb: number, ph: number, po: number, px: number, py: number, brief: string): Q {
  const outline: P[] = [[0, 0], [b, 0], [0, h]], hole: P[] = [[px, py], [px + pb, py], [px + po + pb, py + ph], [px + po, py + ph]];
  const oa = (b * h) / 2, ha = pb * ph;
  return shaded(id, set, outline, hole,
    [{ a: [0, 0], b: [b, 0], label: `${b} cm`, side: B }, { a: [0, 0], b: [0, h], label: `${h} cm`, side: L }, { a: [px, py], b: [px + pb, py], label: `${pb} cm`, side: B }, { a: [px + po, py], b: [px + po, py + ph], label: `${ph} cm`, side: R, at: 0.5 }],
    [[[px + po, py], [px + po, py + ph]]], [[[0, 0], [1, 0], [0, 1]], [[px + po, py], [px + po + 1, py], [px + po, py + 1]]],
    [`Whole triangle: $\\tfrac12 \\times ${b} \\times ${h} = ${area(oa)}$ cm²`, `Hole: $${pb} \\times ${ph} = ${area(ha)}$ cm²`, `Shaded: $${area(oa)} - ${area(ha)} = ${area(oa - ha)}$ cm²`], oa - ha, brief);
}
/** A rectangle w × h with a square hole of side `s`. */
export function squareHole(id: string, set: string, w: number, h: number, s: number, brief: string): Q {
  const x0 = (w - s) / 2, y0 = (h - s) / 2, ra = w * h;
  return shaded(id, set, rect(0, 0, w, h), rect(x0, y0, x0 + s, y0 + s),
    [{ a: [0, h], b: [w, h], label: `${w} cm`, side: U }, { a: [w, 0], b: [w, h], label: `${h} cm`, side: R }, { a: [x0, y0], b: [x0 + s, y0], label: `${s} cm`, side: B, off: 30 }, { a: [x0 + s, y0], b: [x0 + s, y0 + s], label: `${s} cm`, side: R, off: 24 }],
    [], [[[0, 0], [w, 0], [0, h]]],
    [`Rectangle: $${w} \\times ${h} = ${area(ra)}$ cm²`, `Hole: $${s} \\times ${s} = ${s * s}$ cm²`, `Shaded: $${area(ra)} - ${s * s} = ${area(ra - s * s)}$ cm²`], ra - s * s, brief);
}
/** A rectangle under a parallelogram (base × perpendicular height), or a parallelogram with a rectangular hole. */
export function parallelogram(id: string, set: string, base: number, rectH: number, ph: number, off: number, o: { slant?: string; hole?: [number, number, number, number]; brief: string }): Q {
  const para: P[] = [[0, rectH], [base, rectH], [base + off, rectH + ph], [off, rectH + ph]];
  const lower = rectH > 0, hy = rectH;
  const outline: P[] = lower ? [[0, 0], [base, 0], [base, rectH], [base + off, rectH + ph], [off, rectH + ph], [0, rectH]] : [[0, 0], [base, 0], [base + off, ph], [off, ph]];
  const dims: Art["dims"] = [{ a: [0, 0], b: [base, 0], label: `${base} cm`, side: B }];
  if (lower) dims.push({ a: [base, 0], b: [base, rectH], label: `${rectH} cm`, side: R });
  const heightDim = { a: [off, hy] as P, b: [off, hy + ph] as P, label: `${ph} cm`, side: R, off: 24 };
  if (lower) dims.push({ a: [0, 0], b: [0, hy + ph], label: `${hy + ph} cm`, side: L });   // the whole shape's height; the parallelogram's own height is found
  else dims.push({ a: [base + off, 0], b: [base + off, ph], label: `${ph} cm`, side: R });   // outside: dropped from the top right corner onto the extended base
  if (o.slant) dims.push({ a: [base, hy], b: [base + off, hy + ph], label: o.slant, side: [0.8, -0.6], off: 28 });
  const given: Art = { outline, dims, dashed: lower ? [[[off, hy + ph], [0, hy + ph]]] : [[[base, 0], [base + off, 0]], [[base + off, 0], [base + off, ph]]],
    right: lower ? [[[0, 0], [base, 0], [0, rectH]], [[base, 0], [0, 0], [base, rectH]]] : [[[base + off, 0], [base + off - 1, 0], [base + off, 1]]] };
  if (o.hole) {
    const [x0, y0, hw, hh] = o.hole, hole = rect(x0, y0, x0 + hw, y0 + hh), pa = base * ph;
    given.hole = hole; given.base = COL.shade;
    dims.push({ a: [x0, y0], b: [x0 + hw, y0], label: `${hw} cm`, side: B, off: 30 });
    if (hw === hh) given.ticks = [[[x0, y0], [x0 + hw, y0]], [[x0 + hw, y0], [x0 + hw, y0 + hh]], [[x0 + hw, y0 + hh], [x0, y0 + hh]], [[x0, y0 + hh], [x0, y0]]];   // a square: one edge labelled, all four marked equal
    else dims.push({ a: [x0 + hw, y0], b: [x0 + hw, y0 + hh], label: `${hh} cm`, side: R, off: 24 });
    return { id, set, prompt: "Work out the shaded area.", given, worked: { holeFill: COL.hole }, brief: o.brief, answer: pa - hw * hh,
      steps: [`Parallelogram: $${base} \\times ${ph} = ${pa}$ cm²`, `Hole: $${hw} \\times ${hh} = ${hw * hh}$ cm²`, `Shaded: $${pa} - ${hw * hh} = ${pa - hw * hh}$ cm²`],
      pieces: [{ pts: para, fill: COL.shade }, { pts: hole, fill: COL.hole, sign: -1 }] };
  }
  const total = base * rectH + base * ph;
  return { id, set, prompt: "Work out the area of this shape.", given, brief: o.brief, answer: total,
    worked: { dashed: [[[off, hy], [off, hy + ph]], [[0, hy], [base, hy]]], dims: [heightDim], right: [[[0, 0], [base, 0], [0, rectH]], [[base, 0], [0, 0], [base, rectH]], [[off, hy], [off + 1, hy], [off, hy + 1]]] },
    steps: [`Parallelogram height: $${hy + ph} - ${hy} = ${ph}$ cm`, `A: rectangle  $${base} \\times ${rectH} = ${base * rectH}$ cm²`, `B: parallelogram  $${base} \\times ${ph} = ${base * ph}$ cm²`, `Total: $${base * rectH} + ${base * ph} = ${total}$ cm²`],
    pieces: [{ pts: rect(0, 0, base, rectH), fill: COL.rect, name: "A" }, { pts: para, fill: COL.para, name: "B", dx: 1.5 }] };
}
// Trapezia are never split: pupils already have the formula, so a trapezium here is a piece that gets ½ × (a + b) × h. Every one is symmetrical
// (bottom edge longer than the top edge, the slanted sides equal), drawn with its perpendicular height.
export const trapArea = (bottom: number, top: number, h: number) => ((bottom + top) * h) / 2;
export const trapPts = (bottom: number, top: number, y0: number, h: number): P[] => { const o = (bottom - top) / 2; return [[0, y0], [bottom, y0], [o + top, y0 + h], [o, y0 + h]]; };

/** A rectangle (width `w`, height `rh`) with a symmetrical trapezium on top (bottom edge `w`, top edge `top`). The picture gives the rectangle's
 *  height and the total height; the trapezium's height is found by subtraction. */
export function rectAndTrapezium(id: string, set: string, w: number, rh: number, top: number, total: number, brief: string): Q {
  const th = total - rh, o = (w - top) / 2, ta = trapArea(w, top, th), ra = w * rh;
  const given: Art = { outline: [[0, 0], [w, 0], [w, rh], [o + top, total], [o, total], [0, rh]], dims: [{ a: [0, 0], b: [w, 0], label: `${w} cm`, side: B }, { a: [w, 0], b: [w, rh], label: `${rh} cm`, side: R }, { a: [o, total], b: [o + top, total], label: `${top} cm`, side: U }, { a: [0, 0], b: [0, total], label: `${total} cm`, side: L }],
    dashed: [[[o, total], [0, total]]], right: [[[0, 0], [w, 0], [0, rh]], [[w, 0], [0, 0], [w, rh]]] };
  return { id, set, prompt: "Work out the area of this shape.", given, worked: { dashed: [[[0, rh], [w, rh]], [[o, rh], [o, total]]], dims: [{ a: [o, rh], b: [o, total], label: `${th} cm`, side: R, off: 24 }] }, brief, answer: ra + ta,
    steps: [`Trapezium height: $${total} - ${rh} = ${th}$ cm`, `A: rectangle  $${w} \\times ${rh} = ${ra}$ cm²`, `B: trapezium  $\\tfrac12 \\times (${w} + ${top}) \\times ${th} = ${area(ta)}$ cm²`, `Total: $${ra} + ${area(ta)} = ${area(ra + ta)}$ cm²`],
    pieces: [{ pts: rect(0, 0, w, rh), fill: COL.rect, name: "A" }, { pts: trapPts(w, top, rh, th), fill: COL.trap, name: "B", dx: 1.2 }] };
}
/** A symmetrical trapezium (`bottom`, `top`, height `h`) with a rectangular hole: whole minus hole, the whole worked with the formula. */
function trapHole(id: string, set: string, bottom: number, top: number, h: number, hole: [number, number], brief: string): Q {
  const o = (bottom - top) / 2, [hw, hh] = hole, x0 = (bottom - hw) / 2, y0 = 1.5, ta = trapArea(bottom, top, h);
  const holePts = rect(x0, y0, x0 + hw, y0 + hh);
  return shaded(id, set, trapPts(bottom, top, 0, h), holePts,
    [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [o, h], b: [o + top, h], label: `${top} cm`, side: U }, { a: [o, 0], b: [o, h], label: `${h} cm`, side: R, off: 24 }, { a: [x0, y0], b: [x0 + hw, y0], label: `${hw} cm`, side: B, off: 30 }, { a: [x0 + hw, y0], b: [x0 + hw, y0 + hh], label: `${hh} cm`, side: R, off: 24 }],
    [[[o, 0], [o, h]]], [[[o, 0], [o + 1, 0], [o, 1]]],
    [`Trapezium: $\\tfrac12 \\times (${bottom} + ${top}) \\times ${h} = ${area(ta)}$ cm²`, `Hole: $${hw} \\times ${hh} = ${hw * hh}$ cm²`, `Shaded: $${area(ta)} - ${hw * hh} = ${area(ta - hw * hh)}$ cm²`], ta - hw * hh, brief);
}
/** A symmetrical trapezium with a triangle on its top edge. The picture gives the trapezium's height and the total height; the triangle's height is found by subtraction. */
function trapAndTriangle(id: string, set: string, bottom: number, top: number, th: number, total: number, brief: string): Q {
  const o = (bottom - top) / 2, ah = total - th, ta = trapArea(bottom, top, th), tri = (top * ah) / 2, mid = bottom / 2;
  const given: Art = { outline: [[0, 0], [bottom, 0], [o + top, th], [mid, total], [o, th]], dims: [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [o, th], b: [o + top, th], label: `${top} cm`, side: [0, -1], off: 26 }, { a: [o, 0], b: [o, th], label: `${th} cm`, side: R, off: 24 }, { a: [0, 0], b: [0, total], label: `${total} cm`, side: L }],
    dashed: [[[o, 0], [o, th]], [[mid, total], [0, total]]], right: [[[o, 0], [o + 1, 0], [o, 1]]] };
  return { id, set, prompt: "Work out the area of this shape.", given, worked: { dashed: [[[o, th], [o + top, th]], [[mid, th], [mid, total]]], dims: [{ a: [mid, th], b: [mid, total], label: `${ah} cm`, side: R, off: 22 }] }, brief, answer: ta + tri,
    steps: [`Triangle height: $${total} - ${th} = ${ah}$ cm`, `A: trapezium  $\\tfrac12 \\times (${bottom} + ${top}) \\times ${th} = ${area(ta)}$ cm²`, `B: triangle  $\\tfrac12 \\times ${top} \\times ${ah} = ${area(tri)}$ cm²`, `Total: $${area(ta)} + ${area(tri)} = ${area(ta + tri)}$ cm²`],
    pieces: [{ pts: trapPts(bottom, top, 0, th), fill: COL.trap, name: "A" }, { pts: [[o, th], [o + top, th], [mid, total]], fill: COL.tri, name: "B", dx: -1.1 }] };
}

// ---------- the trapezium recap (added 2026-12-02: the follow-up lesson folded in) ----------
export const img = (art: Art, x: number, y: number, w: number, h: number, pad: number, step?: number) =>
  ({ kind: "image", x, y, w, h, src: toSrc(drawArt(art, w, h, pad)), ...(step ? { step } : {}) }) as DeckElement;
/** A column of text lines, one per click, each as tall as its wrapped length needs. */
export function stack(lines: string[], x: number, y0: number, w: number, size = 40, gap = 14, last?: { bold: true; colour: string }): DeckElement[] {
  let y = y0;
  return lines.map((t, i) => {
    const chars = t.replace(/\\[a-z]+|[${}]/g, "").length, n = Math.max(1, Math.ceil((chars * size * 0.5) / w)), h = Math.max(100, Math.round(n * size * 1.5 + 40));
    const el = textEl(x, y, w, h, t, size, { step: i + 1, ...(i === lines.length - 1 && last ? last : {}) });
    y += h + gap; return el as DeckElement;
  });
}

// ---------- a single trapezium, in three positions ----------
export type Kind = "symmetric" | "right" | "side";
/** A trapezium as a worked question. `symmetric`: bottom edge longer, equal sloping sides (the sloping side may be marked as a distractor).
 *  `right`: one upright side (that side is the height). `side`: the parallel sides are upright, so the height runs across (bottom = the long
 *  upright side, top = the short one, h = the width). Whole-number lengths only, so no two decimals are ever multiplied. */
export function trapezium(id: string, set: string, kind: Kind, bottom: number, top: number, h: number, o: { slant?: string; brief: string }): Q {
  const sum = bottom + top, answer = (sum * h) / 2;
  must(Number.isInteger(answer), `${id}: the area ${answer} is not a whole number`);
  let outline: P[], dims: Art["dims"], dashed: [P, P][], right: [P, P, P][];
  if (kind === "symmetric") {
    const off = (bottom - top) / 2;
    outline = trapPts(bottom, top, 0, h);
    dims = [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [off, h], b: [off + top, h], label: `${top} cm`, side: U }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }];
    if (o.slant) dims.push({ a: [bottom, 0], b: [off + top, h], label: o.slant, side: [0.8, 0.6] });
    dashed = [[[off, 0], [off, h]]]; right = [[[off, 0], [off + 1, 0], [off, 1]]];
  } else if (kind === "right") {
    outline = [[0, 0], [bottom, 0], [top, h], [0, h]];
    dims = [{ a: [0, 0], b: [bottom, 0], label: `${bottom} cm`, side: B }, { a: [0, h], b: [top, h], label: `${top} cm`, side: U }, { a: [0, 0], b: [0, h], label: `${h} cm`, side: L }];
    if (o.slant) dims.push({ a: [bottom, 0], b: [top, h], label: o.slant, side: [0.8, 0.6] });
    dashed = []; right = [[[0, 0], [bottom, 0], [0, h]], [[0, h], [top, h], [0, 0]]];
  } else {   // the long parallel side is upright on the left (length `bottom`), the short one upright on the right (length `top`); the height is the width `h`
    const y1 = (bottom - top) / 2;
    outline = [[0, 0], [h, y1], [h, y1 + top], [0, bottom]];
    dims = [{ a: [0, 0], b: [0, bottom], label: `${bottom} cm`, side: L }, { a: [h, y1], b: [h, y1 + top], label: `${top} cm`, side: R }, { a: [0, y1], b: [h, y1], label: `${h} cm`, side: B }];
    dashed = [[[0, y1], [h, y1]]]; right = [[[0, y1], [h, y1], [0, bottom]], [[h, y1], [0, y1], [h, y1 + top]]];
  }
  const given: Art = { outline, dims, dashed, right };
  const steps = [
    `Parallel sides: $${bottom}$ and $${top}$`,
    `Add them: $${bottom} + ${top} = ${sum}$`,
    `Times the height: $${sum} \\times ${h} = ${sum * h}$`,
    `Halve it: $${sum * h} \\div 2 = ${answer}$ cm²`,
  ];
  return { id, set, prompt: "Work out the area of this trapezium.", given, worked: {}, steps, answer, brief: o.brief, pieces: [{ pts: outline, fill: COL.trap }] } as Q;
}

// ---------- the picture slides that are not questions ----------
/** Parts of a trapezium: the two parallel sides a and b, the perpendicular height h, and the sloping sides that are not used. */
export function partsSlide(): Slide {
  const art: Art = {
    outline: trapPts(12, 6, 0, 5), base: COL.trap,
    dims: [{ a: [0, 0], b: [12, 0], label: "b", side: B }, { a: [3, 5], b: [9, 5], label: "a", side: U }, { a: [3, 0], b: [3, 5], label: "h", side: R },
      { a: [0, 0], b: [3, 5], label: "sloping", side: [-0.8, 0.6] }, { a: [12, 0], b: [9, 5], label: "sloping", side: [0.8, 0.6] }],
    dashed: [[[3, 0], [3, 5]]], right: [[[3, 0], [4, 0], [3, 1]]],
  };
  return makeSlide("rc-parts", "teach", "Parts of a trapezium", [
    textEl(960, 60, 600, 40, "PARTS OF A TRAPEZIUM", 28, { bold: true, colour: LOOK.grey }),
    textEl(960, 110, 600, 200, "A trapezium has one pair of parallel sides.", 44, { bold: true }),
    ...stack(["$a$ and $b$ are the parallel sides.", "$h$ is the height, at right angles to $a$ and $b$.", "The sloping sides are not used."], 960, 340, 600, 40, 14, { bold: true, colour: LOOK.green }),
    img(art, 40, 110, 880, 700, 120),
  ] as never, "Names the three things the formula needs and the one thing it does not (the sloping sides), before any numbers.");
}

/** Why the formula works: two copies of a trapezium make a parallelogram with base a + b and the same height. All three pictures share one frame. */
export function whySlide(): Slide {
  const a = 5, b = 9, h = 4, off = (b - a) / 2;   // the trapezium: bottom 9, top 5, height 4 (area 28)
  const trap = trapPts(b, a, 0, h);
  const mid: P = [(b + (off + a)) / 2, h / 2];   // the copy is the trapezium turned half a turn about the middle of its right-hand side
  const turn = (p: P): P => [2 * mid[0] - p[0], 2 * mid[1] - p[1]];
  const copy = trap.map(turn);
  const para: P[] = [[0, 0], [b + a, 0], [b + a + off, h], [off, h]];
  must(Math.abs(shoelace(para) - 2 * shoelace(trap)) < 1e-9, "the two trapezia do not make the parallelogram");
  const bounds: P[] = [[0, 0], [b + a + off, h]];
  const first: Art = { outline: trap, base: COL.trap, bounds, dims: [{ a: [0, 0], b: [b, 0], label: `${b} cm`, side: B }, { a: [off, h], b: [off + a, h], label: `${a} cm`, side: U }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }], dashed: [[[off, 0], [off, h]]], right: [[[off, 0], [off + 1, 0], [off, 1]]] };
  const second: Art = { outline: para, bounds, pieces: [{ pts: trap, fill: COL.trap }, { pts: copy, fill: COL.tri }], dims: [], dashed: [], right: [] };
  const third: Art = { ...second, dims: [{ a: [0, 0], b: [b + a, 0], label: `${b} + ${a} = ${a + b} cm`, side: B }, { a: [off, 0], b: [off, h], label: `${h} cm`, side: R, off: 24 }], dashed: [[[off, 0], [off, h]]], right: [[[off, 0], [off + 1, 0], [off, 1]]] };
  const whole = (a + b) * h;
  return makeSlide("rc-why", "teach", "Why the formula works", [
    textEl(960, 60, 600, 40, "WHY IT WORKS", 28, { bold: true, colour: LOOK.grey }),
    textEl(960, 110, 600, 100, "Why the formula works", 44, { bold: true }),
    img(first, 40, 110, 880, 700, 90), img(second, 40, 110, 880, 700, 90, 1), img(third, 40, 110, 880, 700, 90, 2),
    ...stack([
      "Copy the trapezium and turn the copy upside down.",
      `A parallelogram: base $${a} + ${b} = ${a + b}$, height $${h}$`,
      `Parallelogram: $${a + b} \\times ${h} = ${whole}$ cm²`,
      `Half of it: $${whole} \\div 2 = ${whole / 2}$ cm²`,
      "Area $= \\tfrac12 \\times (a + b) \\times h$",
    ], 960, 225, 600, 40, 6, { bold: true, colour: LOOK.green }),
  ] as never, "The proof as a picture: a second copy turned over makes a parallelogram of base a + b and height h, so one trapezium is half of (a + b) × h.");
}

/** Two pupils' mistakes on one trapezium: the sloping side used as the height, and no halving. */
export function mistakesSlide(): Slide {
  const bottom = 15, top = 9, h = 4, slant = 5, sum = bottom + top;
  const art = trapezium("mk", "x", "symmetric", bottom, top, h, { slant: `${slant} cm`, brief: "" }).given;
  const right = (sum * h) / 2, ali = (sum * slant) / 2, beth = sum * h;
  must(right === 48 && ali === 60 && beth === 96, "the mistakes slide numbers changed");
  return makeSlide("rc-mistakes", "discussion", "Discuss", [
    textEl(100, 60, 700, 50, "FIND THE MISTAKES", 30, { bold: true, colour: "#be185d" }),
    textEl(100, 130, 700, 200, "Two pupils find the area of this trapezium. Both are wrong. What did each do?", 44),
    textEl(100, 330, 700, 110, `Ali: $\\tfrac12 \\times (${bottom} + ${top}) \\times ${slant} = ${ali}$`, 40, { step: 1 }),
    textEl(100, 450, 700, 110, `Beth: $(${bottom} + ${top}) \\times ${h} = ${beth}$`, 40, { step: 1 }),
    textEl(100, 580, 700, 160, "Ali used the sloping side as the height. Beth forgot to halve.", 40, { bold: true, step: 2 }),
    textEl(100, 750, 700, 110, `$\\tfrac12 \\times (${bottom} + ${top}) \\times ${h} = ${right}$ cm²`, 44, { bold: true, colour: LOOK.green, step: 3 }),
    img(art, 800, 110, 740, 700, 120),
  ] as never, "The two commonest errors on one trapezium: the sloping side as the height, and no half.");
}
export const plainQ = (q: Q): Slide => { const sl = questionSlide(q); return { ...sl, els: sl.els.filter((e) => !(e.kind === "text" && e.y === 60 && e.size === 28)) } as Slide; };
export const TM = trapezium("tm", "Model", "symmetric", 14, 8, 4, { slant: "5 cm", brief: "Models the four lines of working. The sloping side (5) is marked as the distractor." });
export const T2 = trapezium("t2", "Set T", "right", 11, 8, 4, { slant: "5 cm", brief: "A right-angled trapezium: the upright side is the height, and the sloping side (5) is the distractor." });
export const T3 = trapezium("t3", "Set T", "side", 10, 4, 6, { brief: "The trapezium on its side: the parallel sides are the upright ones, so the height is the width across. This is the layout pupils miss." });

// ---------- the lesson (about 60 minutes) ----------
// Add: model + three (house, bowtie with a sloping side, beside) + a parallelogram. Trap. Subtract: model + two. Stretch: model + two. Worksheet (8). Exit.
const M1 = house("m1", "Model", 8, 3, 3, { brief: "Models splitting a house shape: find the triangle's height from the wall and total heights, then each area, then add." });
const A1 = house("a1", "Set A", 6, 4, 3, { brief: "Rectangle and triangle. The wall and total heights are given, so the triangle's height is found first (7 − 4). Catches forgetting the half." });
const A2 = bowtie("a2", "Set A", 7, 6, 4, { slant: "5 cm", brief: "A box with an identical triangle on each side. The sloping side (5) is marked as a distractor: the height is the width each triangle sticks out." });
const A3 = beside("a3", "Set A", 8, 5, 3, "The triangle sits beside the rectangle, not on top: its base is the side of the rectangle, and its height is found from the widths (11 − 8).");
const C1 = parallelogram("c1", "Set A", 9, 3, 4, 3, { slant: "5 cm", brief: "A parallelogram on a rectangle. The sloping side (5) is marked: catches using it as the height." });
const M2 = triHole("m2", "Model", 9, 6, 6, 3, "Models whole minus cut-out for a shaded shape: the hole is a triangle.");
const B1 = triHole("b1", "Set B", 13, 7.5, 9, 5, "First subtract: a triangular hole in a rectangle, with one decimal length. Catches adding the two areas.");
const B2 = triInTri("b2", "Set B", 20, 12, 8, 5, 3, 2.5, "A triangle inside a triangle: both areas use the triangle formula, then subtract. Catches adding, and halving only one of them.");
const M4 = rectAndTrapezium("m4", "Model", 10, 3, 6, 7, "Models a trapezium as a piece of a composite shape: find its height from the total, then use the trapezium formula (no splitting) and add the rectangle.");
const D1 = trapHole("d1", "Set D", 12, 8, 5, [3, 2], "A trapezium with a rectangular hole: the formula for the whole, then subtract. Catches not halving the sum of the parallel sides.");
const D2 = trapAndTriangle("d2", "Set D", 14, 8, 5, 9, "A trapezium with a triangle on top: two formulas in one shape, and the triangle's height found from the total (9 \u2212 5).");

// ---------- the worksheet: eight questions, fading support (split shown, then independent), one decimal at most ----------
const W: { q: Q; split: boolean }[] = [
  { q: house("w1", "Sheet", 9, 5, 4), split: true },
  { q: beside("w2", "Sheet", 12, 6, 5, ""), split: true },
  { q: bowtie("w3", "Sheet", 9, 6, 4), split: false },
  { q: paraAndTriangle("w4", "Sheet", 12, 3, 5, 9, ""), split: false },
  { q: parallelogram("w5", "Sheet", 10, 0, 8, 2, { hole: [4, 2, 4, 4], brief: "" }), split: false },
  { q: triInTri("w6", "Sheet", 16, 12, 6, 5, 2, 2.5, ""), split: false },
  { q: trapAndTriangle("w7", "Sheet", 12, 6, 5, 8, ""), split: false },
  { q: rectAndTrapezium("w8", "Sheet", 8, 4, 4, 7, ""), split: false },
];
must(W.map((w) => w.q.answer).join() === [63, 87, 78, 84, 64, 81, 54, 50].join(), `the worksheet answers are ${W.map((w) => w.q.answer).join()}`);
const sheetItems: PictureSheetItem[] = W.map(({ q, split }) => {
  check(q);
  const asked: Art = split ? { ...q.given, dashed: [...(q.given.dashed ?? []), ...(q.worked.dashed ?? [])] } : q.given;
  return { src: toSrc(drawArt(asked, 560, 420, 72)), answerSrc: toSrc(drawArt(splitArt(q), 560, 420, 72)), working: q.steps.map(plain), answer: `Area = ${area(q.answer)} cm²` };
});
export const worksheetSlide = (): Slide => {
  const s = S.pictureSheet("cs-worksheet", { title: "Composite shapes", note: "Work out the area of each shape. Questions 1 and 2 show the split; after that, split the shape yourself. In question 3 the two triangles are the same. In question 5 the cut-out is a square.", items: sheetItems }, "perimeter-and-area");
  return { ...s, brief: "Eight authored questions, printed four to an A4 page with a worked answer copy. Support fades: the split is drawn for 1 and 2, then it is independent; every house or side-triangle gives the total and the part, so the triangle's height is found by subtraction; 4 is a parallelogram with a triangle on top, 5 a rectangle cut out of a parallelogram, 6 a triangle frame (a triangle cut out of a triangle), 7 is a trapezium with a triangle on top, 8 a trapezium on a rectangle (the trapezium formula is used, never a split). Answers appear on a click." };
};

// ---------- the exit ticket ----------
const E1 = house("e1", "Exit", 11, 4, 6);
const E2 = triHole("e2", "Exit", 17, 9, 8, 5, "");
must(E1.answer === 77 && E2.answer === 133, "the exit ticket answers are 77 and 133");
check(E1); check(E2);
const exitSlide = (): Slide => makeSlide("cs-exit", "retrieval", "Exit ticket", [
  ...titleEls("Exit ticket", "Find each area. Then write how you chose between adding and subtracting."),
  { kind: "image", x: 40, y: 240, w: 760, h: 560, src: toSrc(drawArt(E1.given, 760, 560, 110)) },
  { kind: "image", x: 800, y: 240, w: 760, h: 560, src: toSrc(drawArt(E2.given, 760, 560, 110)) },
  textEl(40, 810, 760, 70, "$\\tfrac12 \\times 11 \\times 6 = 33$, so $44 + 33 = 77$ cm²", 36, { align: "center", bold: true, colour: LOOK.green, step: 1 }),
  textEl(800, 810, 760, 70, "$153 - 20 = 133$ cm²  (subtract the hole)", 36, { align: "center", bold: true, colour: LOOK.green, step: 1 }),
] as never, "Two shapes: one add, one subtract. The written part checks they can say why.");

// ---------- the discussion slides ----------
const houseBare = (): Art => ({ outline: apexH(6, 4, 3), dims: [], dashed: [], right: [] });
const discussSplit = (): Slide => makeSlide("cs-discuss-split", "discussion", "Discuss", [
  textEl(100, 60, 700, 50, "DISCUSS", 30, { bold: true, colour: "#be185d" }),
  textEl(100, 130, 700, 330, "This shape is not a rectangle, a triangle or a parallelogram. How could you find its area?", 48),
  textEl(100, 560, 700, 280, "Split it into shapes we know. Find each area, then add them.", 44, { bold: true, step: 2 }),
  { kind: "image", x: 800, y: 110, w: 740, h: 700, src: toSrc(drawArt(houseBare(), 740, 700, 110)) },
  { kind: "image", x: 800, y: 110, w: 740, h: 700, src: toSrc(drawArt({ ...houseBare(), pieces: [{ pts: rect(0, 0, 6, 4), fill: COL.rect, name: "A" }, { pts: [[0, 4], [6, 4], [3, 7]], fill: COL.tri, name: "B" }], dashed: [[[0, 4], [6, 4]]] }, 740, 700, 110)), step: 1 },
] as never, "Opens the lesson: the class finds that a rectangle and a triangle make the house.");
const trapPicture: Art = { outline: [[0, 0], [10, 0], [5, 12]], dims: [{ a: [0, 0], b: [10, 0], label: "10 cm", side: B }, { a: [10, 0], b: [5, 12], label: "13 cm", side: [0.9, 0.4], off: 40 }, { a: [5, 0], b: [5, 12], label: "12 cm", side: R, off: 36 }], dashed: [[[5, 0], [5, 12]]], right: [[[5, 0], [0, 0], [5, 12]]] };
export const discussTrap = (): Slide => makeSlide("cs-discuss-trap", "discussion", "Discuss", [
  textEl(100, 60, 700, 50, "FIND THE MISTAKE", 30, { bold: true, colour: "#be185d" }),
  textEl(100, 130, 700, 330, "Sam says the area is $\\tfrac12 \\times 10 \\times 13 = 65$ cm². What went wrong?", 48),
  textEl(100, 540, 700, 140, "The height must be at right angles to the base. The sloping side is not the height.", 40, { bold: true, step: 1 }),
  textEl(100, 710, 700, 100, "Area $= \\tfrac12 \\times 10 \\times 12 = 60$ cm²", 44, { bold: true, colour: LOOK.green, step: 2 }),
  { kind: "image", x: 800, y: 110, w: 740, h: 700, src: toSrc(drawArt(trapPicture, 740, 700, 120)) },
] as never, "The sloping-side trap, named once for the whole lesson.");

// ---------- the deck ----------
const startItems = [
  Q.open("cs-s1", "perimeter-and-area", "level1", "A rectangle is $9$ cm by $4$ cm. What is its area?", "$36$ cm²"),
  Q.open("cs-s2", "perimeter-and-area", "level1", "A triangle has base $10$ cm and perpendicular height $6$ cm. What is its area?", "$30$ cm²"),
  Q.open("cs-s3", "perimeter-and-area", "level1", "A parallelogram has base $7$ cm, height $5$ cm and sloping side $6$ cm. What is its area?", "$35$ cm²"),
  Q.open("cs-s4", "perimeter-and-area", "level1", "A trapezium has parallel sides $6$ cm and $10$ cm, and height $4$ cm. What is its area?", "$32$ cm²"),
];

export default (): Omit<DeckDef, "toolPath"> => ({
  id: ID, title: "Composite shapes", tool: "perimeter-and-area", pitch: "middle",
  summary: "Find the area of a shape made from rectangles, triangles and parallelograms, by adding pieces or taking away a cut-out; trapezia as the stretch.",
  slides: [
    S.title("cs-title", "Composite shapes", "Area of shapes made from simpler shapes"),
    S.objective("cs-objective", "Work out the area of a shape made from simpler shapes.", ["Split a shape into rectangles, triangles and parallelograms", "Find a missing length before I calculate", "Add the areas, or subtract a cut-out", "Use the formula for the area of a trapezium"]),
    S.quick("cs-starter", "Quick recall", startItems, 2, "Areas of single shapes"),
    S.vocab("cs-vocab", [
      { term: "Composite shape", meaning: "A shape made by joining simpler shapes together." },
      { term: "Perpendicular height", meaning: "The height measured at right angles to the base, not along a sloping side." },
      { term: "Trapezium", meaning: "A quadrilateral with one pair of parallel sides." },
    ]),
    discussSplit(),
    plainQ(M1), plainQ(A1), plainQ(A2), discussTrap(), plainQ(A3), plainQ(C1),
    plainQ(M2), plainQ(B1), plainQ(B2),
    partsSlide(), whySlide(), plainQ(TM), plainQ(T2), plainQ(T3), mistakesSlide(),
    plainQ(M4), plainQ(D1), plainQ(D2),
    worksheetSlide(),
    exitSlide(),
    S.summary("cs-summary", "Summary", ["Split the shape into rectangles, triangles and parallelograms.", "Find any missing length first.", "Add the pieces, or take the hole away.", "Trapezium: $\\tfrac12 \\times (a + b) \\times h$.", "The height is always at right angles to the base."]),
  ],
});
