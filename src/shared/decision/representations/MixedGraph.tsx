import type { MixedGraphView } from "../gameTypes";

// The graph of expected pay-offs for a mixed strategy (specs/game-mixed.md §5): the probability along the bottom from 0 to 1, A's expected
// pay-off up the side, one straight line for each strategy of the other player. The boundary (the lowest line for A, the highest for B) is
// laid under the lines in gold, and the best point is ringed with dashed guides to both axes. No fixed height: it scales with its width.

const COLOURS = ["#2563eb", "#dc2626", "#16a34a", "#9333ea", "#ea580c", "#0891b2"];
const INK = "#1e293b";
const GRID = "#e2e8f0";
const MATHS = "KaTeX_Main, 'Times New Roman', serif";
const W = 380, H = 280, LEFT = 46, RIGHT = 54, TOP = 14, BOTTOM = 50;
const SUBS = "₀₁₂₃₄₅₆₇₈₉";

function Label({ x, y, text, color, bold, anchor }: { x: number; y: number; text: string; color: string; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  const m = text.match(/^([^₀-₉]*)([₀-₉]+)(.*)$/);
  const common = { x, y, fontSize: 13, fontWeight: bold ? 700 : 500, fill: color, textAnchor: anchor ?? "start" } as const;
  if (!m) return <text {...common}>{text}</text>;
  return <text {...common}>{m[1]}<tspan fontSize={9.5} dy={3}>{[...m[2]].map((c) => SUBS.indexOf(c)).join("")}</tspan><tspan dy={-3}>{m[3]}</tspan></text>;
}

export default function MixedGraph({ g, fill }: { g: MixedGraphView; fill?: boolean }) {   // fill: take all the room the panel gives (the Studio's picture pages)
  const [y0, y1] = g.y;
  const px = (t: number) => LEFT + t * (W - LEFT - RIGHT);
  const py = (v: number) => TOP + (1 - (v - y0) / (y1 - y0)) * (H - TOP - BOTTOM);
  const lines = g.lines.slice(0, g.drawn);
  const val = (l: { a: number; b: number }, t: number) => l.a * t + l.b;

  // the boundary of the lines drawn so far: the lowest (A mixes) or highest (B mixes) at the ends and at every crossing
  const ts = new Set<number>([0, 1]);
  for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
    if (lines[i].a === lines[j].a) continue;
    const t = (lines[j].b - lines[i].b) / (lines[i].a - lines[j].a);
    if (t > 0 && t < 1) ts.add(t);
  }
  const env = [...ts].sort((p, q) => p - q).map((t) => {
    const vs = lines.map((l) => val(l, t));
    return [t, g.upper ? Math.max(...vs) : Math.min(...vs)] as const;
  });

  // tick marks up the side: whole numbers, no more than about eight
  const step = Math.max(1, Math.ceil((y1 - y0) / 8));
  const ticks: number[] = [];
  for (let v = Math.ceil(y0 / step) * step; v <= y1; v += step) ticks.push(v);

  // labels at the right-hand end of each line, pushed apart so they do not overlap
  const ends = lines.map((l, i) => ({ i, y: py(val(l, 1)) })).sort((p, q) => p.y - q.y);
  for (let k = 1; k < ends.length; k++) if (ends[k].y - ends[k - 1].y < 14) ends[k].y = ends[k - 1].y + 14;
  const labelY = new Map(ends.map((e) => [e.i, e.y]));

  const showOpt = !!g.opt;
  const bottom = H - BOTTOM;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={fill ? { width: "100%", height: "100%", display: "block" } : { width: "24em", maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="graph of expected pay-offs">
      {ticks.map((v) => (
        <g key={v}>
          <line x1={LEFT} x2={W - RIGHT} y1={py(v)} y2={py(v)} stroke={v === 0 ? "#94a3b8" : GRID} strokeWidth={v === 0 ? 1.5 : 1} />
          {!(showOpt && Math.abs(py(v) - py(g.opt!.v)) < 16) && <text x={LEFT - 7} y={py(v) + 4} fontSize={12} fontFamily={MATHS} textAnchor="end" fill="#64748b">{v < 0 ? `−${-v}` : v}</text>}
        </g>
      ))}
      <line x1={LEFT} x2={LEFT} y1={TOP} y2={bottom} stroke="#94a3b8" strokeWidth={1.5} />
      <line x1={LEFT} x2={W - RIGHT} y1={bottom} y2={bottom} stroke="#94a3b8" strokeWidth={1.5} />
      {[0, 1].filter((t) => !(showOpt && Math.abs(px(t) - px(g.opt!.t)) < 26)).map((t) => <g key={t}><line x1={px(t)} x2={px(t)} y1={bottom} y2={bottom + 5} stroke="#94a3b8" /><text x={px(t)} y={bottom + 18} fontSize={12} fontFamily={MATHS} textAnchor="middle" fill="#64748b">{t}</text></g>)}
      <text x={(LEFT + W - RIGHT) / 2} y={H - 8} fontSize={12} fill="#475569" textAnchor="middle">{g.axis.replace(/\$/g, "")}</text>
      {g.boundary && lines.length > 0 && (
        <polyline points={env.map(([t, v]) => `${px(t)},${py(v)}`).join(" ")} fill="none" stroke="#fde68a" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      )}
      {lines.map((l, i) => {
        const on = !g.active || g.active.includes(i);
        const c = COLOURS[i % COLOURS.length];
        return <line key={i} x1={px(0)} y1={py(val(l, 0))} x2={px(1)} y2={py(val(l, 1))} stroke={c} strokeWidth={on ? 3 : 2} opacity={on ? 1 : 0.55} strokeLinecap="round" />;
      })}
      {lines.map((l, i) => <Label key={i} x={px(1) + 7} y={(labelY.get(i) ?? py(val(l, 1))) + 4} text={l.label} color={COLOURS[i % COLOURS.length]} bold />)}
      {showOpt && g.opt && (
        <g>
          <line x1={px(g.opt.t)} x2={px(g.opt.t)} y1={py(g.opt.v)} y2={bottom} stroke={INK} strokeDasharray="4 4" strokeWidth={1.3} />
          <line x1={LEFT} x2={px(g.opt.t)} y1={py(g.opt.v)} y2={py(g.opt.v)} stroke={INK} strokeDasharray="4 4" strokeWidth={1.3} />
          <circle cx={px(g.opt.t)} cy={py(g.opt.v)} r={6.5} fill="#fff" stroke={INK} strokeWidth={2.5} />
          <text x={px(g.opt.t)} y={bottom + 18} fontSize={12.5} fontWeight={700} fontFamily={MATHS} textAnchor="middle" fill={INK}>{g.opt.tLabel}</text>
          <text x={LEFT - 7} y={py(g.opt.v) + 4} fontSize={12.5} fontWeight={700} fontFamily={MATHS} textAnchor="end" fill={INK}>{g.opt.vLabel}</text>
        </g>
      )}
    </svg>
  );
}
