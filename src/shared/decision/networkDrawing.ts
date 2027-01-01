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
export function networkDrawing({ nodes, edges }: Network, directed = false) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const paths = edges.map(e => {
    const a = byId.get(e.from)!, b = byId.get(e.to)!;
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length, ny = dx / length;
    const side = nodes.filter(n => n !== a && n !== b).map(n => (n.x-a.x)*nx + (n.y-a.y)*ny);
    // Only bow a long supporting edge into the empty half-plane outside the hull.
    const outward = side.every(d => d > 20) ? -1 : side.every(d => d < -20) ? 1 : 0;
    // two arcs between one pair (one each way) bow apart: the same bend is the opposite side for the opposite direction
    const twin = edges.some(o => o !== e && o.from === e.to && o.to === e.from);
    const bend = twin ? 27 : length > 265 && edges.length < nodes.length * 2
      ? outward * Math.min(66, Math.round(length * .095)) : 0;
    const point = (t: number, shift = 0) => {
      const h = bend * 4*t*(1-t) + shift;
      return offset(a, dx*t + nx*h, dy*t + ny*h);
    };
    const control = point(.5, bend);
    // an arrow stops short of its vertex, so the head is not hidden under the dot
    const from = bend ? control : a, run = distance(from, b) || 1;
    const end = directed ? offset(b, (from.x - b.x) * 7 / run, (from.y - b.y) * 7 / run) : b;
    const d = bend ? `M${a.x} ${a.y} Q${control.x} ${control.y} ${end.x} ${end.y}` : `M${a.x} ${a.y} L${end.x} ${end.y}`;
    const parallel = point(.5, bend + (bend < 0 ? -18 : 18));
    const copy = `M${a.x} ${a.y} Q${parallel.x} ${parallel.y} ${b.x} ${b.y}`;
    const count = bend ? 12 : 1;
    const segments = Array.from({ length: count }, (_, i) => [point(i/count), point((i+1)/count)] as const);
    return { e, d, copy, point, segments, ny };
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
  const occupied = [...letters.values(), ...nodes].map(p => ({ ...p, half: 12 }));
  const lines = new Map<string, { d: string; copy: string; x: number; y: number; inline: boolean; badge: Point }>();
  // The width of 29.5 or 380 matters on both sides of the arc, including
  // the order number that will appear later in Prim's or Kruskal's working.
  const halfWidth = (w: number) => Math.max(11, String(w).length * 5.5 + 2);
  const pending = paths.map(({ e }, i) => ({ ...anchors[i], half: halfWidth(e.weight) }));
  for (const [index, { e, d, copy, point, ny }] of paths.entries()) {
    const t = e.labelAt ?? .5;
    const half = halfWidth(e.weight);
    const normal = Math.ceil(12 * Math.abs(ny) + half * Math.sqrt(1 - ny*ny)) + 4;
    let position = point(t), inline = true;
    let badge = offset(position,half + 4,-15);
    let best = -Infinity;
    // Try beside the line first. For crowded regions keep a small white
    // break in the road, and try neighbouring positions along the same arc.
    search: for (const u of [t,.5,.4,.6,.3,.7,.22,.78]) {
      for (const shift of [-normal, normal, 0]) {
        const p = point(u,shift);
        const radius = Math.hypot(half,10);
        if (shift && gap(p) < normal - 4) continue;
        const otherGap = Math.min(...paths.filter(other => other.e !== e).flatMap(other =>
          other.segments.map(([a,b]) => clearance(p,a,b))));
        if (shift && otherGap < normal + 7) continue;
        const obstacles = [...occupied, ...pending.slice(index + 1)];
        const room = Math.min(otherGap - radius, ...obstacles.map(q =>
          Math.max(Math.abs(p.x-q.x) - half - q.half, Math.abs(p.y-q.y) - 23)));
        if (room < best) continue;
        for (const dir of [1,-1]) {
          const order = offset(p,dir*(half + 4),-15);
          const safe = Math.min(room, gap(order)-11, ...obstacles.map(q => distance(order,q)-q.half-14));
          if (safe > best) {
            best = safe;
            position = p;
            badge = order;
            inline = !shift;
          }
          if (best >= 1) break search;
        }
      }
    }
    occupied.push({ ...position, half }, { ...badge, half: 11 });
    lines.set(e.id, { d, copy, ...position, inline, badge });
  }
  // Include the extremities of bows, type and late order badges in the viewBox.
  const points = [...segments.flat(), ...occupied];
  const xs = points.map(p => p.x), ys = points.map(p => p.y);
  const x = Math.min(...xs)-28, y = Math.min(...ys)-23;
  const frame = { x, y, w: Math.max(...xs)+28-x, h: Math.max(...ys)+23-y };
  return { letters, lines, frame };
}
