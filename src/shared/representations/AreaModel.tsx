import { DEFAULT_AREA_STAGES, acrossTotal, areaCells, areaText, cellProduct, downTotal, shares, sumText, type AreaStage } from "../areaModel";

import type { FillMode } from "./profiles";

type El = { across:number[]; down:number[]; stages?:AreaStage[]; proportional?:boolean; staged?:boolean; size?:number };
const INK = "#1e293b", QUIET = "#64748b", EDGE = "#94a3b8";
const TINTS = ["#e0f2fe", "#ede9fe", "#ccfbf1", "#fae8ff"];     // pale blues, purples and teals: never green, yellow or red
const FONT = "'Segoe UI',Arial,sans-serif";
const LEFT = 230, TOP = 200, RIGHT = 20, LINE_H = 72;
/** The grid draws at its own natural size (a box this wide and tall, up to a cap), centred in the element, so a small grid on a big slide stays small. */
const COL_W = 430, ROW_H = 185, MAX_GW = 1240, MAX_GH = 560;

/** A square bracket across the top (`axis` "x") or down the side ("y"), from `a` to `b`, `at` the other coordinate, opening towards the grid. */
const bracket = (axis: "x" | "y", a: number, b: number, at: number) =>
  axis === "x" ? `M ${a} ${at + 16} L ${a} ${at} L ${b} ${at} L ${b} ${at + 16}` : `M ${at + 16} ${a} L ${at} ${a} L ${at} ${b} L ${at + 16} ${b}`;

/** The area model (grid method) as a slide piece. The whole grid is laid out at its full size from the first click, so nothing moves:
 *  later clicks only fade things in (opacity, never mounting). Filled in shows what each click has reached; Structure only is the numbers
 *  split across the top and down the side with empty boxes to fill; Blank is the empty grid. A box is always its row part times its
 *  column part, so a wrong box cannot be shown. */
export function AreaModelEl({ el, fill, stage }: { el: El; fill: FillMode; stage: number }) {
  const stages: readonly AreaStage[] = el.stages ?? DEFAULT_AREA_STAGES;
  const staged = !!el.staged && fill === "filled";
  const on = (s: AreaStage) => fill === "filled" && stages.includes(s) && (!staged || stage >= stages.indexOf(s) + 1);
  const acrossOn = fill === "structure" || on("across"), downOn = fill === "structure" || on("down");
  const k = el.size ?? 1;

  const captions = fill === "filled" ? (["total", "area"] as const).filter((s) => stages.includes(s)) : [];
  const BOT = captions.length ? 28 + captions.length * LINE_H : 20;
  const gx = LEFT, gy = TOP, gw = Math.min(MAX_GW, el.across.length * COL_W), gh = Math.min(MAX_GH, el.down.length * ROW_H);
  const W = LEFT + gw + RIGHT, H = TOP + gh + BOT;
  const colShare = shares(el.across, !!el.proportional), rowShare = shares(el.down, !!el.proportional);
  const colX = colShare.reduce<number[]>((acc, s) => [...acc, acc[acc.length - 1] + s * gw], [gx]);
  const rowY = rowShare.reduce<number[]>((acc, s) => [...acc, acc[acc.length - 1] + s * gh], [gy]);
  const cells = areaCells(el.across, el.down);
  const productsAvailable = fill==="filled" && stages.includes("products");
  const partFont = 62, wholeFont = 70;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W * k} height={H * k} preserveAspectRatio="xMidYMid meet" style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }} role="img" aria-label={`Area model for ${downTotal(el.down)} lots of ${acrossTotal(el.across)}`} data-area-model>
      {/* the number across the top: the whole, a bracket over its parts, and each part over its column */}
      <g style={{ opacity: acrossOn ? 1 : 0 }} data-across>
        <text x={(gx + gx + gw) / 2} y={70} textAnchor="middle" fontSize={wholeFont} fontWeight={700} fill={INK} fontFamily={FONT}>{acrossTotal(el.across)}</text>
        <path d={bracket("x", gx + 6, gx + gw - 6, 92)} fill="none" stroke={QUIET} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {el.across.map((p, c) => <text key={c} x={(colX[c] + colX[c + 1]) / 2} y={TOP - 28} textAnchor="middle" fontSize={partFont} fontWeight={600} fill={INK} fontFamily={FONT} data-part={`across-${c}`}>{p}</text>)}
      </g>
      {/* the number down the side */}
      <g style={{ opacity: downOn ? 1 : 0 }} data-down>
        <text x={56} y={(gy + gy + gh) / 2 + wholeFont * 0.35} textAnchor="middle" fontSize={wholeFont} fontWeight={700} fill={INK} fontFamily={FONT}>{downTotal(el.down)}</text>
        <path d={bracket("y", gy + 6, gy + gh - 6, 112)} fill="none" stroke={QUIET} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {el.down.map((p, r) => <text key={r} x={LEFT - 28} y={(rowY[r] + rowY[r + 1]) / 2 + partFont * 0.35} textAnchor="end" fontSize={partFont} fontWeight={600} fill={INK} fontFamily={FONT} data-part={`down-${r}`}>{p}</text>)}
      </g>
      {/* the boxes */}
      {cells.map((c) => {
        const x0 = colX[c.col], x1 = colX[c.col + 1], y0 = rowY[c.row], y1 = rowY[c.row + 1];
        const cw = x1 - x0, ch = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        const products = cellProduct(c.down, c.across);
        const wordFont = Math.min(42, (cw - 24) / (products.length * 0.53));
        const valueFont = Math.min(84, ch * 0.42, (cw - 24) / (String(c.value).length * 0.6));
        const valueY = productsAvailable ? y0 + ch * 0.74 : cy;
        return (
          <g key={`${c.row}-${c.col}`} data-cell={`${c.row}-${c.col}`}>
            <rect x={x0} y={y0} width={cw} height={ch} fill={fill === "blank" ? "white" : TINTS[(c.row * 2 + c.col) % TINTS.length]} stroke={EDGE} strokeWidth={5} />
            {productsAvailable && <text x={cx} y={y0 + ch * 0.32} textAnchor="middle" fontSize={wordFont} fontWeight={500} fill={QUIET} fontFamily={FONT} style={{ opacity: on("products") ? 1 : 0 }} data-products>{products}</text>}
            {fill==="filled" && <text x={cx} y={valueY + valueFont * 0.35} textAnchor="middle" fontSize={valueFont} fontWeight={700} fill={INK} fontFamily={FONT} style={{ opacity: on("values") ? 1 : 0 }} data-value={c.value}>{c.value}</text>}
          </g>
        );
      })}
      {/* the boxes added up, and the same as an area */}
      {captions.map((s, i) => (
        <text key={s} x={(gx + gx + gw) / 2} y={gy + gh + 20 + (i + 1) * LINE_H - 14} textAnchor="middle" fontSize={58} fontWeight={600} fill={INK} fontFamily={FONT} style={{ opacity: on(s) ? 1 : 0 }} data-caption={s}>
          {s === "total" ? sumText(el.across, el.down) : areaText(el.across, el.down)}
        </text>
      ))}
    </svg>
    </div>
  );
}
