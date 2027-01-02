// The pictures on the momentum worked pages, made with the shared mechanics scenes (MechDiagram draws them).
import { buildCollision, buildEnergyBars, type CollisionBall, type Scene, type SceneElement } from "../../mechanics";

type Ball = [mass: string, speed: string, way: 1 | -1 | 0, name?: string];
const ball = ([mass, speed, way, name]: Ball): CollisionBall => ({ mass, speed, way, name });

/** one row per moment, e.g. rows([["Before", [...]], ["After", [...]]]) */
export const line = (rows: [string, Ball[]][], wall?: boolean): Scene =>
  buildCollision({ wall, rows: rows.map(([title, balls]) => ({ title, balls: balls.map(ball) })) });

/** a force–time graph: points in (t, F) with the area under it shaded */
export function forceTime(points: [number, number][], tMax: number, fMax: number, area: string, tMarks: number[], fMarks: number[]): Scene {
  const at = ([t, f]: [number, number]) => ({ x: t / tMax, y: f / fMax });
  return { w: 520, h: 320, alt: "A force–time graph with the area under it shaded.", elements: [{
    type: "graph", id: "graph", x: 70, y: 50, w: 370, h: 220, curve: points.map(at),
    xTitle: { text: "t" }, yTitle: { text: "F (N)" },
    area: { from: points[0][0] / tMax, to: points[points.length - 1][0] / tMax, label: { text: area } },
    marks: [...tMarks.map(t => ({ axis: "x" as const, at: t / tMax, label: { text: String(t) } })),
      ...fMarks.map(f => ({ axis: "y" as const, at: f / fMax, label: { text: String(f) }, guide: true }))],
  }] };
}

/** height against time for a ball dropped and bouncing: each rebound is e² as high and e times as long */
export function bouncing(e: number, labels: string[]): Scene {
  const curve: { x: number; y: number }[] = [];
  const total = 1 + 2 * e + 2 * e * e;
  for (let i = 0; i <= 20; i++) { const t = i / 20; curve.push({ x: t / total, y: 1 - t * t }); }
  let start = 1;
  for (const k of [1, 2]) {
    const half = e ** k;
    for (let i = 1; i <= 24; i++) { const s = i / 12 - 1; curve.push({ x: (start + half * (s + 1)) / total, y: half * half * (1 - s * s) }); }
    start += 2 * half;
  }
  return { w: 520, h: 320, alt: "Height against time for a bouncing ball.", elements: [{
    type: "graph", id: "graph", x: 90, y: 50, w: 370, h: 226, curve, xTitle: { text: "t" }, yTitle: { text: "height" },
    marks: [1, e * e, e ** 4].map((h, i) => ({ axis: "y" as const, at: h, label: { text: labels[i] } })),
  }] };
}

const W = 520, FLOOR = 232, HIT = 260;

/** a ball meeting a wall at an angle: its velocity in and out, split along the wall and into it */
export function bounce(inn: [number, number], out: [number, number], scale: number,
  text: { in?: string; out?: string; inAlong: string; inInto: string; outAlong: string; outInto: string; a?: string; b?: string }): Scene {
  const p = { x: HIT, y: FLOOR };
  const from = { x: HIT - inn[0] * scale, y: FLOOR - inn[1] * scale };
  const to = { x: HIT + out[0] * scale, y: FLOOR - out[1] * scale };
  const deg = (r: number) => (r * 180) / Math.PI;
  const alpha = deg(Math.atan2(inn[1], inn[0])), beta = deg(Math.atan2(out[1], out[0]));
  const part = (id: string, a: { x: number; y: number }, b: { x: number; y: number }, label: string): SceneElement =>
    ({ type: "force", id, kind: "component", tone: "velocity", from: a, to: b, label: label ? { text: label } : undefined });
  const elements: SceneElement[] = [
    { type: "surface", id: "wall", kind: "ground", a: { x: 24, y: FLOOR }, b: { x: W - 24, y: FLOOR }, hatch: true },
    { type: "force", id: "v-in", kind: "velocity", from, to: p, label: text.in ? { text: text.in } : undefined },
    { type: "force", id: "v-out", kind: "velocity", from: p, to, label: text.out ? { text: text.out } : undefined },
    part("in-along", from, { x: p.x, y: from.y }, text.inAlong),
    part("in-into", from, { x: from.x, y: p.y }, text.inInto),
    part("out-along", { x: p.x, y: to.y }, to, text.outAlong),
    part("out-into", { x: to.x, y: p.y }, to, text.outInto),
  ];
  if (text.a) elements.push({ type: "arc", id: "alpha", at: p, r: 46, from: 180 - alpha, to: 180, label: { text: text.a } });
  if (text.b) elements.push({ type: "arc", id: "beta", at: p, r: 58, from: 0, to: beta, label: { text: text.b } });
  return { w: W, h: 262, elements, alt: "A ball hitting a wall at an angle and bouncing off." };
}

/** momentum before, the impulse, and momentum after, drawn nose to tail from the components (i to the right, j up) */
export function triangle(before: [number, number], impulse: [number, number], labels: [string, string, string]): Scene {
  const s = 48, o = { x: 270, y: 240 };
  const at = (x: number, y: number) => ({ x: o.x + x * s, y: o.y - y * s });
  const end = at(before[0] + impulse[0], before[1] + impulse[1]);
  return { w: W, h: 320, alt: "Momentum before plus impulse equals momentum after.", elements: [
    { type: "force", id: "mu", kind: "velocity", from: o, to: at(before[0], before[1]), label: { text: labels[0] } },
    { type: "force", id: "impulse", kind: "applied", from: at(before[0], before[1]), to: end, label: { text: labels[1] } },
    { type: "force", id: "mv", kind: "driving", from: o, to: end, label: { text: labels[2] } },
    { type: "marker", id: "origin", at: o, name: "O", dir: 225 },
  ] };
}

/** kinetic energy before and after, as shares of the energy before */
export const energy = (columns: [name: string, ke: number][]): Scene =>
  buildEnergyBars({ legend: false, columns: columns.map(([name, ke]) => ({ name: { text: name }, ke: ke / 25 })) });
