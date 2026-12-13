import type { Interval, Rat } from "../gameDominance";
import type { NumberBar } from "../gameTypes";

// Number lines for the range of a letter. Each bar is shaded where x is allowed, with an open circle where an end is left out (strict) and a
// filled one where it is kept (weak). All the bars of a step share one scale, so the ends line up from one bar to the next. The bar that is the
// answer ("all together", "either") sits on a green card and is drawn heavier than the working above it.

const INK = "#1e293b";
const MUTE = "#64748b";
const AXIS = "#cbd5e1";
const BLUE = "#2563eb";
const GREEN = "#16a34a";
const MATHS = "KaTeX_Main, 'Times New Roman', serif";
const W = 400, LEFT = 24, RIGHT = 24, ROW = 64, TOP = 4;

const val = (r: Rat): number => r.n / r.d;
const text = (r: Rat): string => (r.d === 1 ? `${r.n < 0 ? "−" : ""}${Math.abs(r.n)}` : `${r.n < 0 ? "−" : ""}${Math.abs(r.n)}/${r.d}`);
const SUBS = "₀₁₂₃₄₅₆₇₈₉";

function ends(range: Interval[]): Rat[] {
  const out: Rat[] = [];
  for (const i of range) { if (i.lo) out.push(i.lo.v); if (i.hi) out.push(i.hi.v); }
  return out;
}

/** the range as an inequality, in plain symbols: "x > 5", "−3 ≤ x ≤ 0 or x > 2" */
function inequality(range: Interval[]): string {
  if (range.length === 0) return "no values of x";
  return range.map((iv) => {
    if (!iv.lo && !iv.hi) return "all values of x";
    if (iv.lo && iv.hi && iv.lo.v.n === iv.hi.v.n && iv.lo.v.d === iv.hi.v.d) return `x = ${text(iv.lo.v)}`;
    if (!iv.lo) return `x ${iv.hi!.closed ? "≤" : "<"} ${text(iv.hi!.v)}`;
    if (!iv.hi) return `x ${iv.lo.closed ? "≥" : ">"} ${text(iv.lo.v)}`;
    return `${text(iv.lo.v)} ${iv.lo.closed ? "≤" : "<"} x ${iv.hi.closed ? "≤" : "<"} ${text(iv.hi.v)}`;
  }).join(" or ");
}

/** "B₂" as the letter and a true subscript */
function Name({ x, y, text: t, bold }: { x: number; y: number; text: string; bold: boolean }) {
  const m = t.match(/^([^₀-₉]*)([₀-₉]+)(.*)$/);
  const weight = bold ? 700 : 600;
  if (!m) return <text x={x} y={y} fontSize={13} fontWeight={weight} fill={INK}>{t}</text>;
  return (
    <text x={x} y={y} fontSize={13} fontWeight={weight} fill={INK}>
      {m[1]}<tspan fontSize={9.5} dy={3}>{[...m[2]].map((c) => SUBS.indexOf(c)).join("")}</tspan><tspan dy={-3}>{m[3]}</tspan>
    </text>
  );
}

export default function NumberLines({ bars }: { bars: NumberBar[] }) {
  if (bars.length === 0) return null;
  const nums = bars.flatMap((b) => ends(b.range)).map(val);
  const lo = nums.length ? Math.min(...nums) : -2, hi = nums.length ? Math.max(...nums) : 2;
  const span = hi - lo || 2;
  const min = lo - span * 0.45, max = hi + span * 0.45;
  const x = (v: number) => LEFT + ((v - min) / (max - min)) * (W - LEFT - RIGHT);
  const first = LEFT - 2, last = W - RIGHT + 2;
  const showZero = min < 0 && max > 0 && nums.every((v) => Math.abs(x(v) - x(0)) > 16);
  const H = TOP + bars.length * ROW + 6;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "26em", maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="number lines">
      {bars.map((b, bi) => {
        const top = TOP + bi * ROW, y = top + 38;
        const c = b.final ? GREEN : BLUE;
        const labelled = new Set<string>();
        const parts: JSX.Element[] = [];
        b.range.forEach((iv, k) => {
          const a = iv.lo ? x(val(iv.lo.v)) : first, z = iv.hi ? x(val(iv.hi.v)) : last;
          parts.push(<rect key={`s${k}`} x={a} y={y - 4} width={Math.max(0, z - a)} height={8} rx={4} fill={c} opacity={b.final ? 1 : 0.85} />);
          if (!iv.lo) parts.push(<polygon key={`la${k}`} points={`${first - 6},${y} ${first + 4},${y - 7} ${first + 4},${y + 7}`} fill={c} />);
          if (!iv.hi) parts.push(<polygon key={`ra${k}`} points={`${last + 6},${y} ${last - 4},${y - 7} ${last - 4},${y + 7}`} fill={c} />);
        });
        const dots: JSX.Element[] = [], nums: JSX.Element[] = [];
        b.range.forEach((iv, k) => {
          for (const [e, side] of [[iv.lo, "lo"], [iv.hi, "hi"]] as const) {
            if (!e) continue;
            dots.push(<circle key={`c${k}${side}`} cx={x(val(e.v))} cy={y} r={6.5} fill={e.closed ? c : "#fff"} stroke={c} strokeWidth={2.5} />);
            const t = text(e.v);
            if (labelled.has(t)) continue;
            labelled.add(t);
            nums.push(<text key={`n${k}${side}`} x={x(val(e.v))} y={y + 24} textAnchor="middle" fontSize={13} fontFamily={MATHS} fill={INK}>{t}</text>);
          }
        });
        return (
          <g key={bi}>
            {b.final && <rect x={1} y={top + 1} width={W - 2} height={ROW - 4} rx={10} fill="#f0fdf4" stroke="#bbf7d0" />}
            <Name x={14} y={top + 20} text={b.label} bold={!!b.final} />
            <text x={W - 14} y={top + 20} textAnchor="end" fontSize={13} fontFamily={MATHS} fontStyle="italic" fill={MUTE}>{inequality(b.range)}</text>
            <line x1={first} x2={last} y1={y} y2={y} stroke={AXIS} strokeWidth={2} strokeLinecap="round" />
            {showZero && <line x1={x(0)} x2={x(0)} y1={y - 7} y2={y + 7} stroke="#94a3b8" strokeWidth={1.5} />}
            {showZero && bi === bars.length - 1 && <text x={x(0)} y={y + 24} textAnchor="middle" fontSize={12} fontFamily={MATHS} fill="#94a3b8">0</text>}
            {parts}
            {dots}
            {nums}
          </g>
        );
      })}
    </svg>
  );
}
