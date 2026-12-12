import type { Interval, Rat } from "../gameDominance";
import type { NumberBar } from "../gameTypes";

// Number lines for the range of a letter: each bar is shaded where x is allowed, with an open circle where an end is left out (strict)
// and a filled one where it is kept (weak). All the bars of a step share one scale, so the ends line up from one bar to the next.

const INK = "#334155";
const SHADE = "#1d4ed8";
const W = 440, LEFT = 96, RIGHT = 14, ROW = 40, TOP = 6;

const val = (r: Rat): number => r.n / r.d;
const text = (r: Rat): string => (r.d === 1 ? `${r.n < 0 ? "−" : ""}${Math.abs(r.n)}` : `${r.n < 0 ? "−" : ""}${Math.abs(r.n)}/${r.d}`);

function ends(range: Interval[]): Rat[] {
  const out: Rat[] = [];
  for (const i of range) { if (i.lo) out.push(i.lo.v); if (i.hi) out.push(i.hi.v); }
  return out;
}

export default function NumberLines({ bars }: { bars: NumberBar[] }) {
  if (bars.length === 0) return null;
  const all = bars.flatMap((b) => ends(b.range));
  const nums = all.map(val);
  const lo = nums.length ? Math.min(...nums) : -2, hi = nums.length ? Math.max(...nums) : 2;
  const span = hi - lo || 2;
  const min = lo - span * 0.4, max = hi + span * 0.4;
  const x = (v: number) => LEFT + ((v - min) / (max - min)) * (W - LEFT - RIGHT);
  const first = LEFT - 6, last = W - RIGHT + 6;
  // one tick per distinct value, labelled once under the bar it belongs to
  const seen = new Set<string>();
  const H = TOP + bars.length * ROW;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "26em", maxWidth: "100%", height: "auto", display: "block" }} role="img" aria-label="number lines">
      {bars.map((b, bi) => {
        const y = TOP + bi * ROW + 16;
        const parts: JSX.Element[] = [];
        b.range.forEach((iv, k) => {
          const a = iv.lo ? x(val(iv.lo.v)) : first, z = iv.hi ? x(val(iv.hi.v)) : last;
          parts.push(<line key={`s${k}`} x1={a} x2={z} y1={y} y2={y} stroke={SHADE} strokeWidth={6} strokeLinecap="butt" />);
          if (!iv.lo) parts.push(<polygon key={`la${k}`} points={`${first - 4},${y} ${first + 5},${y - 6} ${first + 5},${y + 6}`} fill={SHADE} />);
          if (!iv.hi) parts.push(<polygon key={`ra${k}`} points={`${last + 4},${y} ${last - 5},${y - 6} ${last - 5},${y + 6}`} fill={SHADE} />);
          for (const [e, side] of [[iv.lo, "lo"], [iv.hi, "hi"]] as const) {
            if (!e) continue;
            parts.push(<circle key={`c${k}${side}`} cx={x(val(e.v))} cy={y} r={5.5} fill={e.closed ? SHADE : "#fff"} stroke={SHADE} strokeWidth={2} />);
          }
        });
        const labels: JSX.Element[] = [];
        for (const r of ends(b.range)) {
          const key = `${bi}:${text(r)}`;
          if (seen.has(key)) continue;
          seen.add(key);
          labels.push(<text key={key} x={x(val(r))} y={y + 22} textAnchor="middle" fontSize={11} fill={INK}>{text(r)}</text>);
        }
        return (
          <g key={bi}>
            <text x={0} y={y + 4} fontSize={12} fontWeight={600} fill={INK}>{b.label}</text>
            <line x1={first} x2={last} y1={y} y2={y} stroke="#94a3b8" strokeWidth={1.5} />
            {parts}
            {labels}
          </g>
        );
      })}
    </svg>
  );
}
