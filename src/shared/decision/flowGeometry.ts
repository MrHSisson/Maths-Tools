// ═══════════════════════════════════════════════════════════════════════════
// Where every label of a flow network sits — the single source for FlowView (which draws it) and the layout test
// (which measures it). Positions are fractions along an arc from its tail plus a side (see ArcLabelPos).
// ═══════════════════════════════════════════════════════════════════════════

import type { ArcLabelPos, FlowArc, FlowMode, FlowNet } from "./flow";

export interface Pt {
  x: number;
  y: number;
}

export const NODE_R = 22;
const FLOW_R = 16; // radius of the circled flow (two digits or fewer)
/** the circle grows to hold three- and four-digit flows (a flow never exceeds its arc's maximum) */
export const flowRadius = (maxDigits: number) => Math.max(FLOW_R, 4.8 * maxDigits + 4);
export const PILL_H = 24; // height of the "min, max" pill
const SIDE_OFF = 20; // how far beside the arc the circled flow and the potential arrows sit
const ARROW_BACK = 9; // a potential arrow runs from (centre − ARROW_BACK) to (centre + ARROW_FWD) along its direction
const ARROW_FWD = 12;
const NUM_GAP = 20; // its number sits this far beyond the arrow's centre

// ── exact distances between circles, rectangles and (thick) segments — used to place labels and to test the layout ──
export type Shape =
  | { k: "circle"; c: Pt; r: number }
  | { k: "rect"; x0: number; y0: number; x1: number; y1: number }
  | { k: "seg"; a: Pt; b: Pt; w: number };
type RectS = { x0: number; y0: number; x1: number; y1: number };
const pointSeg = (p: Pt, a: Pt, b: Pt) => {
  const vx = b.x - a.x, vy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy || 1)));
  return Math.hypot(p.x - (a.x + vx * t), p.y - (a.y + vy * t));
};
const pointRect = (p: Pt, r: RectS) => {
  const dx = Math.max(r.x0 - p.x, 0, p.x - r.x1), dy = Math.max(r.y0 - p.y, 0, p.y - r.y1);
  return dx === 0 && dy === 0 ? -Math.min(p.x - r.x0, r.x1 - p.x, p.y - r.y0, r.y1 - p.y) : Math.hypot(dx, dy);
};
const segSeg = (a: Pt, b: Pt, c: Pt, d: Pt) => {
  const cross = (o: Pt, p: Pt, q: Pt) => (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x);
  if (cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0) return 0;
  return Math.min(pointSeg(a, c, d), pointSeg(b, c, d), pointSeg(c, a, b), pointSeg(d, a, b));
};
/** gap between two shapes (negative = overlapping) */
export const dist = (s: Shape, t: Shape): number => {
  if (s.k === "circle" && t.k === "circle") return Math.hypot(s.c.x - t.c.x, s.c.y - t.c.y) - s.r - t.r;
  if (s.k === "circle" && t.k === "rect") return pointRect(s.c, t) - s.r;
  if (s.k === "circle" && t.k === "seg") return pointSeg(s.c, t.a, t.b) - s.r - t.w / 2;
  if (s.k === "rect" && t.k === "rect") {
    const dx = Math.max(s.x0 - t.x1, t.x0 - s.x1), dy = Math.max(s.y0 - t.y1, t.y0 - s.y1);
    return dx < 0 && dy < 0 ? Math.max(dx, dy) : Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  }
  if (s.k === "rect" && t.k === "seg") {
    let m = Infinity;
    for (let i = 0; i <= 20; i++) m = Math.min(m, pointRect({ x: t.a.x + ((t.b.x - t.a.x) * i) / 20, y: t.a.y + ((t.b.y - t.a.y) * i) / 20 }, s));
    return m - t.w / 2;
  }
  if (s.k === "seg" && t.k === "seg") return segSeg(s.a, s.b, t.a, t.b) - (s.w + t.w) / 2;
  return dist(t, s);
};
/** distance from a point to the segment a–b */
export const nearLine = pointSeg;
export const numberBox = (c: Pt, digits: number): Shape => ({ k: "rect", x0: c.x - (4.5 * digits + 2), y0: c.y - 9, x1: c.x + (4.5 * digits + 2), y1: c.y + 9 });
const digits = (n: number) => String(n).length;

export const pillWidth = (text: string) => Math.max(25.5, text.length * 10.54 + 10);

interface ArcGeometry {
  ux: number;
  uy: number;
  len: number;
  /** the drawn line, node edge to node edge */
  line: { a: Pt; b: Pt };
  boundsText: string;
  pill: { c: Pt; w: number; h: number };
  flowC: Pt;
  flowR: number;
  /** potential increase (along the arc) and decrease (against it): arrow end points and where the number is written */
  inc: { s0: Pt; e0: Pt; num: Pt };
  dec: { s0: Pt; e0: Pt; num: Pt };
  /** unit normal pointing to the "up" side of the arc (right of a vertical one) */
  normal: Pt;
  at: (t: number, off?: number) => Pt;
  /** every label this arc draws, as shapes (so other arcs can keep clear of them) */
  shapes: Shape[];
}

const pillShape0 = (pill: { c: Pt; w: number; h: number }): Shape => ({ k: "rect", x0: pill.c.x - pill.w / 2, y0: pill.c.y - pill.h / 2, x1: pill.c.x + pill.w / 2, y1: pill.c.y + pill.h / 2 });

/** Which of an arc's labels are drawn in the view being laid out. The positions were hand-mapped so all of them clear each other, but
 *  a view never draws the potentials together with the flow and bounds they replace — so the space reserved for the labels not drawn
 *  is free for the ones that are (see `roomier`). */
export interface LabelUse { pill: boolean; flow: boolean; pot: boolean }
const ALL_LABELS: LabelUse = { pill: true, flow: true, pot: true };
const CAP_ROOM = 16; // a label this clear of everything needs no more room
const ROOM_GAIN = 2; // only leave the hand-mapped spot for one at least this much roomier

function arcGeometry(net: FlowNet, arc: FlowArc, lp: ArcLabelPos, mode: FlowMode, allObstacles: Shape[] = [], use: LabelUse = ALL_LABELS): ArcGeometry {
  const byId = new Map(net.nodes.map((n) => [n.id, n]));
  const p = byId.get(arc.from)!;
  const q = byId.get(arc.to)!;
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const len = Math.hypot(dx, dy) || 1;
  // only labels near this arc can matter — keeps the search cheap on the big networks
  const obstacles = allObstacles.filter((o) => dist(o, { k: "seg", a: p, b: q, w: 0 }) < 130);
  const ux = dx / len;
  const uy = dy / len;
  let nx = -uy;
  let ny = ux;
  if (ny > 0 || (ny === 0 && nx < 0)) { nx = -nx; ny = -ny; }
  const at = (t: number, off = 0): Pt => ({ x: p.x + dx * t + nx * off, y: p.y + dy * t + ny * off });
  const boundsText = mode === "cap" ? `${arc.hi}` : `${arc.lo}, ${arc.hi}`;
  const hiDigits = digits(arc.hi);
  // wider numbers (three or four digits) sit a little further out so they clear their own arrow
  const numGap = NUM_GAP + Math.abs(ux) * 4.5 * Math.max(0, hiDigits - 2);
  const sideOff = SIDE_OFF + Math.abs(nx) * 4.5 * Math.max(0, hiDigits - 2);
  const arrowAt = (t: number, off: number, dir: 1 | -1) => {
    const c = at(t, lp.pot[1] * off);
    return {
      s0: { x: c.x - ux * ARROW_BACK * dir, y: c.y - uy * ARROW_BACK * dir },
      e0: { x: c.x + ux * ARROW_FWD * dir, y: c.y + uy * ARROW_FWD * dir },
      num: { x: c.x + ux * numGap * dir, y: c.y + uy * numGap * dir },
    };
  };
  const nodeShapes: Shape[] = net.nodes.map((n) => ({ k: "circle", c: { x: n.x, y: n.y }, r: NODE_R }));
  const otherLines = net.arcs.filter((x) => x.id !== arc.id).map((x) => {
    const f = byId.get(x.from)!, t2 = byId.get(x.to)!;
    const l = Math.hypot(t2.x - f.x, t2.y - f.y) || 1, vx = (t2.x - f.x) / l, vy = (t2.y - f.y) / l;
    return { a: { x: f.x + vx * NODE_R, y: f.y + vy * NODE_R }, b: { x: t2.x - vx * (NODE_R + 2), y: t2.y - vy * (NODE_R + 2) } };
  });
  const otherSegs: Shape[] = otherLines.map((l) => ({ k: "seg", a: l.a, b: l.b, w: 3 }));
  const pillW = pillWidth(boundsText);
  const pillAt = (t: number) => {
    const c = at(t);
    const shape: Shape = { k: "rect", x0: c.x - pillW / 2, y0: c.y - PILL_H / 2, x1: c.x + pillW / 2, y1: c.y + PILL_H / 2 };
    return { c, shape, gap: Math.min(...[...nodeShapes, ...obstacles, ...otherSegs].map((n) => dist(shape, n))) };
  };
  // a wide "min, max" pill slides along its arc until it clears the vertices at both ends
  let pillBest = pillAt(lp.label);
  // with no potentials in this view there is room to spare: move to a clearer spot on the arc if one is clearly roomier
  if (use.pill && !use.pot && pillBest.gap < CAP_ROOM) {
    let alt = pillBest;
    for (let t = 0.2; t <= 0.8001; t += 0.05) {
      const cand = pillAt(t);
      if (Math.min(cand.gap, CAP_ROOM) > Math.min(alt.gap, CAP_ROOM)) alt = cand;
    }
    if (Math.min(alt.gap, CAP_ROOM) > Math.min(pillBest.gap, CAP_ROOM) + ROOM_GAIN) pillBest = alt;
  }
  if (pillBest.gap < 3) {
    for (let k = 1; k <= 40 && pillBest.gap < 3; k++)
      for (const sgn of [1, -1]) {
        const t = lp.label + sgn * k * 0.012;
        if (t < 0.12 || t > 0.88) continue;
        const cand = pillAt(t);
        if (cand.gap > pillBest.gap) pillBest = cand;
      }
  }
  const flowR = flowRadius(hiDigits);
  const size = { inc: hiDigits, dec: hiDigits }; // the widest a potential can be is the bound itself
  const layoutWith = (pb: ReturnType<typeof pillAt>) => {
  const pill = { c: pb.c, w: pillW, h: PILL_H };
  const pillShape: Shape = pb.shape;
  // The two potential arrows sit beside the arc at lp.pot; slide them along the arc (towards whichever way clears) until
  // neither the arrows nor their numbers touch this arc's bounds pill or any vertex.
  const lineA = { a: { x: p.x + ux * NODE_R, y: p.y + uy * NODE_R }, b: { x: q.x - ux * (NODE_R + 2), y: q.y - uy * (NODE_R + 2) } };
  /** how much nearer the point is to this arc than to the nearest other arc (a label must clearly belong to its own arc) */
  const ownership = (pt: Pt) => Math.min(Infinity, ...otherLines.map((l) => pointSeg(pt, l.a, l.b))) - pointSeg(pt, lineA.a, lineA.b);
  const OWN = 8, CLEARANCE = 3;
  const shapesAt = (t: number) => {
    const inc = arrowAt(t, sideOff, 1), dec = arrowAt(t, -sideOff, -1);
    const sh: Shape[] = [
      { k: "seg", a: inc.s0, b: inc.e0, w: 2.5 }, numberBox(inc.num, size.inc),
      { k: "seg", a: dec.s0, b: dec.e0, w: 2.5 }, numberBox(dec.num, size.dec),
    ];
    const marks = [inc.num, dec.num, { x: (inc.s0.x + inc.e0.x) / 2, y: (inc.s0.y + inc.e0.y) / 2 }, { x: (dec.s0.x + dec.e0.x) / 2, y: (dec.s0.y + dec.e0.y) / 2 }];
    const clear = Math.min(...sh.flatMap((x) => [...(use.pill ? [pillShape] : []), ...nodeShapes, ...obstacles, ...otherSegs].map((y) => dist(x, y)))) - CLEARANCE;
    const own = Math.min(...marks.map(ownership)) - OWN;
    return { inc, dec, sh, score: clear < 0 ? clear - 100 : Math.min(clear, own) }; // touching another label is far worse than being a little ambiguous
  };
  let potT = lp.pot[0];
  let best = shapesAt(potT);
  for (let k = 1; k <= 45 && best.score < 0; k++)
    for (const sgn of [1, -1]) {
      const t = lp.pot[0] + sgn * k * 0.012;
      if (t < 0.1 || t > 0.9) continue;
      const cand = shapesAt(t);
      if (cand.score > best.score) { best = cand; potT = t; }
    }
  void potT;
  // the circled flow: slide along the arc (and try the other side) until it is clear of everything and clearly its own arc's
  const flowAtT = (t: number, side: 1 | -1) => {
    const c = at(t, Math.max(SIDE_OFF, flowR + 5) * side);
    const sh: Shape = { k: "circle", c, r: flowR };
    const clear = Math.min(...[...(use.pill ? [pillShape] : []), ...nodeShapes, ...obstacles, ...otherSegs].map((y) => dist(sh, y))) - CLEARANCE;
    const own = ownership(c) - OWN;
    return { c, score: clear < 0 ? clear - 100 : Math.min(clear, own) };
  };
  let flowBest = flowAtT(lp.flow[0], lp.flow[1]);
  for (let k = 1; k <= 45 && flowBest.score < 0; k++)
    for (const side of [lp.flow[1], (-lp.flow[1]) as 1 | -1])
      for (const sgn of [1, -1]) {
        const cand = flowAtT(lp.flow[0] + sgn * k * 0.012, side);
        if (cand.score > flowBest.score && lp.flow[0] + sgn * k * 0.012 > 0.1 && lp.flow[0] + sgn * k * 0.012 < 0.9) flowBest = cand;
      }
  if (use.flow && !use.pot) {
    // no potential arrows to keep clear of: try the whole arc, both sides, and take a clearly roomier spot over a cramped one
    const room = (x: { score: number }) => Math.min(x.score, CAP_ROOM);
    if (room(flowBest) < CAP_ROOM) {
      let alt = flowBest;
      for (let t = 0.2; t <= 0.8001; t += 0.05) for (const side of [1, -1] as const) {
        const cand = flowAtT(t, side);
        if (room(cand) > room(alt)) alt = cand;
      }
      if (room(alt) > room(flowBest) + ROOM_GAIN) flowBest = alt;
    }
  }
  return { pill, best, flowBest, score: Math.min(use.pot ? best.score : Infinity, use.flow ? flowBest.score : Infinity) };
  };
  // the pill sits where it was hand-mapped when everything clears; otherwise it slides along its arc until the whole arc's labels fit
  let chosen = layoutWith(pillBest);
  for (let k = 1; k <= 14 && chosen.score < 0; k++)
    for (const sgn of [1, -1]) {
      const t = lp.label + sgn * k * 0.04;
      if (t < 0.15 || t > 0.85) continue;
      const cand = pillAt(t);
      if (cand.gap < 3) continue;
      const trial = layoutWith(cand);
      if (trial.score > chosen.score) chosen = trial;
    }
  const { pill, best, flowBest } = chosen;
  return {
    ux, uy, len,
    line: { a: { x: p.x + ux * NODE_R, y: p.y + uy * NODE_R }, b: { x: q.x - ux * (NODE_R + 2), y: q.y - uy * (NODE_R + 2) } },
    boundsText,
    pill,
    flowC: flowBest.c,
    flowR,
    inc: best.inc,
    dec: best.dec,
    normal: { x: nx, y: ny },
    at,
    shapes: [
      ...(use.pill ? [pillShape0(pill)] : []),
      ...(use.flow ? [{ k: "circle", c: flowBest.c, r: flowR } as Shape] : []),
      ...(use.pot ? [
        { k: "seg", a: best.inc.s0, b: best.inc.e0, w: 2.5 } as Shape, numberBox(best.inc.num, size.inc),
        { k: "seg", a: best.dec.s0, b: best.dec.e0, w: 2.5 } as Shape, numberBox(best.dec.num, size.dec),
      ] : []),
    ],
  };
}

/**
 * Place every arc's labels together. Each arc is first laid out alone (its hand-mapped positions where they fit); then, for a few
 * passes, any arc re-solves with every OTHER arc's labels as obstacles, sliding along its own line only if something is in the way.
 */
export function layoutNetwork(net: FlowNet, labelPos: Record<string, ArcLabelPos>, mode: FlowMode, use: Record<string, LabelUse> = {}): Map<string, ArcGeometry> {
  const u = (id: string) => use[id] ?? ALL_LABELS;
  let geo = new Map(net.arcs.map((a) => [a.id, arcGeometry(net, a, labelPos[a.id], mode, [], u(a.id))]));
  for (let pass = 0; pass < 3; pass++) {
    const next = new Map(geo);
    for (const a of net.arcs) {
      const others = net.arcs.filter((x) => x.id !== a.id).flatMap((x) => next.get(x.id)!.shapes);
      const mine = next.get(a.id)!.shapes;
      // only an arc whose labels touch another arc's needs to move
      if (mine.every((m) => others.every((o) => dist(m, o) >= 3))) continue;
      next.set(a.id, arcGeometry(net, a, labelPos[a.id], mode, others, u(a.id)));
    }
    geo = next;
  }
  return geo;
}

// As in networkDrawing, try 24 bearings around each junction. Flow diagrams also
// have arrowheads, circled values, potential arrows, cut lines and vertex tags.
export function flowLetters(net: FlowNet, layout: ReturnType<typeof layoutNetwork>, extra: Shape[] = []) {
  const obstacles: Shape[] = [...extra];
  for (const g of layout.values()) {
    obstacles.push({ k: "seg", a: g.at(0), b: g.at(1), w: 3 },
      { k: "circle", c: g.at(1 - (NODE_R + 8) / g.len), r: 6 }, ...g.shapes);
  }
  const letters = new Map<string, { k: "circle"; c: Pt; r: number }>();
  for (const n of net.nodes) {
    const r = (n.label ?? n.id).length > 1 ? 14 : 10;
    let best = -Infinity;
    for (const offset of [24, 20, 28, 32]) {
      if (best >= 4) break;
      for (let i = 0; i < 24; i++) {
        const angle = i * Math.PI / 12;
        const c = { x: n.x + offset * Math.cos(angle), y: n.y + offset * Math.sin(angle) };
        const letter = { k: "circle" as const, c, r };
        let gap = Infinity;
        for (const s of obstacles) gap = Math.min(gap, dist(letter, s));
        const score = gap + (i % 6 === 0 ? 0.5 : 0) - Math.abs(offset - 24) * 0.1;
        if (score > best) { letters.set(n.id, letter); best = score; }
      }
    }
    obstacles.push(letters.get(n.id)!);
  }
  return letters;
}
