import { jumpClick, lineClicks, lineEnd, tickLabels } from "../numberLine";
import type {NumberLineJump} from "../numberLine";
import type { FillMode } from "./profiles";

import {BlankNumberLineSVG,IntegerLine} from "./IntegerLine";
type El = { signed?:boolean; w:number; h:number; jumps:NumberLineJump[]; max?:number; labelEvery?:number; caption?:string; staged?:boolean; size?:number };
const INK = "#1e293b";
const TONES = { a: "#1d4ed8", b: "#7c3aed" };
const FONT = "'Segoe UI',Arial,sans-serif";

/** The number line with jumps as a slide piece. The whole line is laid out at its full scale from the first click (so nothing moves) and
 *  each jump fades in on its own click, with the number it lands on and (on the last click) the caption. Filled in shows the jumps;
 *  Structure only is the line with its numbers to draw the jumps on; Blank is the line alone. */
export function NumberLineEl({ el, fill, stage }: { el: El; fill: FillMode; stage: number }) {
  if(el.signed) {
    const jump=el.jumps[0];
    if(!jump || fill==="blank") return <BlankNumberLineSVG/>;
    return <IntegerLine start={jump.from} change={jump.to-jump.from}
      stage={fill==="structure"?0:el.staged?stage:1}/>;
  }
  const max = lineEnd(el.jumps, el.max);
  const staged = !!el.staged && fill === "filled";
  const shown = (i: number) => fill === "filled" && (!staged || stage >= jumpClick(el.jumps[i], i));
  const allIn = fill === "filled" && (!staged || stage >= lineClicks(el.jumps));
  const sz = el.size ?? 1;
  const PAD = 70, W = el.w, axisY = el.h * 0.68;
  const x = (n: number) => PAD + (n / max) * (W - PAD * 2);
  const labels = tickLabels(el.jumps, max, el.labelEvery);
  const labelShown = (n: number) => n === 0 || (fill === "structure" ? true : fill === "filled" && el.jumps.some((j, i) => j.to === n && shown(i)));
  const kept = labels.slice(1).map((n, i) => n - labels[i]);
  const tickFont = Math.max(28, Math.min(46 * sz, ((W - PAD * 2) / max) * Math.min(...kept, max) * 0.42));

  return (
    <svg viewBox={`0 0 ${el.w} ${el.h}`} preserveAspectRatio="xMidYMid meet" style={{ width: "100%", height: "100%", display: "block" }} role="img" aria-label="Number line" data-number-line>
      <line x1={PAD - 20} y1={axisY} x2={W - PAD + 30} y2={axisY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${W - PAD + 14} ${axisY - 12} L ${W - PAD + 32} ${axisY} L ${W - PAD + 14} ${axisY + 12}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {fill==="filled" && el.jumps.map((j, i) => {
        const x0 = x(j.from), x1 = x(j.to), run = x1 - x0;
        const lift = Math.min(170 * sz, Math.max(70, run * 0.7));
        const tone = TONES[j.tone ?? "a"], label = j.label ?? `+${j.to - j.from}`;
        const font = Math.min(40 * sz, Math.max(24, run * 0.45));
        return (
          <g key={i} style={{ opacity: shown(i) ? 1 : 0 }} data-jump={i}>
            <path d={`M ${x0} ${axisY - 4} Q ${(x0 + x1) / 2} ${axisY - 4 - lift * 1.7} ${x1} ${axisY - 8}`} fill="none" stroke={tone} strokeWidth={5} strokeLinecap="round" />
            <path d={`M ${x1 - 12} ${axisY - 26} L ${x1} ${axisY - 8} L ${x1 + 7} ${axisY - 30}`} fill="none" stroke={tone} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            <text x={(x0 + x1) / 2} y={axisY - 4 - lift * 0.85 - 12} textAnchor="middle" fontSize={font} fontWeight={600} fill={tone} fontFamily={FONT}>{label}</text>
          </g>
        );
      })}
      {labels.map((n) => (
        <g key={n} style={{ opacity: labelShown(n) ? 1 : 0 }} data-tick={n}>
          <line x1={x(n)} y1={axisY - 14} x2={x(n)} y2={axisY + 14} stroke={INK} strokeWidth={5} />
          <text x={x(n)} y={axisY + 14 + tickFont + 8} textAnchor="middle" fontSize={tickFont} fontWeight={600} fill={INK} fontFamily={FONT}>{n}</text>
        </g>
      ))}
      {fill==="filled" && el.caption && <text x={W / 2} y={el.h - 22} textAnchor="middle" fontSize={56 * sz} fontWeight={700} fill={INK} fontFamily={FONT} style={{ opacity: allIn ? 1 : 0 }} data-caption>{el.caption}</text>}
    </svg>
  );
}
