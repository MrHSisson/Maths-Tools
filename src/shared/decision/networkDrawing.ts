import type { Network } from "./types";

type Point = { x: number; y: number };
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const offset = (a: Point, x: number, y: number) => ({ x: a.x + x, y: a.y + y });

function clearance(p: Point, a: Point, b: Point) {
  const x = b.x - a.x, y = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * x + (p.y - a.y) * y) / (x*x + y*y || 1)));
  return distance(p, offset(a, t*x, t*y));
}

// Place everything from the original question. Reserve space for later annotations
// even on the first frame so that revealing the working never displaces a label.
export function networkDrawing({ nodes, edges }: Network) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const paths = edges.map(e => {
    const a = byId.get(e.from)!, b = byId.get(e.to)!;
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length, ny = dx / length;
    const side = nodes.filter(n => n !== a && n !== b).map(n => (n.x-a.x)*nx + (n.y-a.y)*ny);
    // Only bow a long supporting edge into the empty half-plane outside the hull.
    const outward = side.every(d => d > 20) ? -1 : side.every(d => d < -20) ? 1 : 0;
    const bend = length > 265 && edges.length < nodes.length * 2 ? outward * 24 : 0;
    const point = (t: number, shift = 0) => {
      const h = bend * 4*t*(1-t) + shift;
      return offset(a, dx*t + nx*h, dy*t + ny*h);
    };
    const control = point(.5, bend);
    const d = bend ? `M${a.x} ${a.y} Q${control.x} ${control.y} ${b.x} ${b.y}` : `M${a.x} ${a.y} L${b.x} ${b.y}`;
    const count = bend ? 12 : 1;
    const segments = Array.from({ length: count }, (_, i) => [point(i/count), point((i+1)/count)] as const);
    return { e, d, point, segments, ny };
  });
  const segments = paths.flatMap(p => p.segments);
  const gap = (p: Point) => Math.min(...segments.map(([a,b]) => clearance(p,a,b)));
  const anchors = paths.map(path => path.point(path.e.labelAt ?? .5));
  const letters = new Map<string, Point>();
  for (const n of nodes) {
    let best = -Infinity;
    for (let i = 0; i < 24; i++) {
      const angle = i * Math.PI / 12;
      const p = offset(n, 24*Math.cos(angle), 24*Math.sin(angle));
      const score = Math.min(gap(p), ...anchors.map(q => distance(p,q) - 16)) + (i%6 === 0 ? 2 : 0);
      if (score > best) { letters.set(n.id,p); best = score; }
    }
  }
  const occupied = [...letters.values(), ...nodes];
  const lines = new Map<string, { d: string; x: number; y: number; inline: boolean }>();
  for (const { e, d, point, ny } of paths) {
    const t = e.labelAt ?? .5;
    const normal = Math.abs(ny) > .65 ? 16 : 20;
    let position = point(t), inline = true;
    // Keep the baked inline position available for cramped complete graphs.
    for (const sign of [-1, 1]) {
      const p = point(t, sign * normal);
      const order = offset(p,15,-15);
      if (gap(p) < 13 || gap(order) < 11) continue;
      if (paths.some(other => other.e !== e && other.segments.some(([a, b]) => clearance(p, a, b) < normal + 8))) continue;
      if (occupied.some(q => distance(p,q) < 33 || distance(order,q) < 29)) continue;
      if (paths.some(other => other.e !== e && distance(p,other.point(other.e.labelAt ?? .5)) < 43)) continue;
      position = p;
      inline = false;
      break;
    }
    occupied.push(position, offset(position,15,-15));
    lines.set(e.id, { d, ...position, inline });
  }
  return { letters, lines };
}
