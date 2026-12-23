import {useId} from "react";
import {validIntegerJump} from "../integerJump";
import {useLayoutMode} from "../layoutMode";

export function BlankNumberLineSVG() {
  const width = 750, height = 100, padding = 50, lineY = 50, numSlots = 14;
  const spacing = (width - 2 * padding) / (numSlots - 1);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }} preserveAspectRatio="xMidYMid meet">
      <polygon points={`${padding - 22},${lineY} ${padding - 10},${lineY - 6} ${padding - 10},${lineY + 6}`} fill="#6b7280" />
      <line x1={padding - 15} y1={lineY} x2={width - padding + 15} y2={lineY} stroke="#6b7280" strokeWidth={3} strokeLinecap="round" />
      <polygon points={`${width - padding + 22},${lineY} ${width - padding + 10},${lineY - 6} ${width - padding + 10},${lineY + 6}`} fill="#6b7280" />
      {Array.from({ length: numSlots }, (_, i) => (
        <line key={i} x1={padding + i * spacing} y1={lineY - 12} x2={padding + i * spacing} y2={lineY + 12} stroke="#6b7280" strokeWidth={2} />
      ))}
    </svg>
  );
}

/** `stage` 0 = just the start point; 1 (default) = the jump and where it lands. */
export function IntegerLine({start:a, change, stage=1}:{start:number;change:number;stage?:number}) {
  const markerId = "integer-jump-"+useId().replace(/:/g,"");
  const {phone} = useLayoutMode();
  if (!validIntegerJump(a,change)) return null;
  const answer = a+change;
  const direction = change>0 ? "right" : change<0 ? "left" : "none";
  const steps = Math.abs(change);
  const minVal = Math.min(a, answer) - 3;
  const maxVal = Math.max(a, answer) + 3;
  const range = maxVal - minVal;
  // a phone draws on a narrow canvas, so the numbers are not shrunk to unreadable
  const width = phone ? 360 : 750, height = 180, padding = phone ? 30 : 50, lineY = height * 0.65;
  const getX = (val: number) => padding + ((val - minVal) / range) * (width - 2 * padding);
  const ticks: number[] = [];
  for (let i = minVal; i <= maxVal; i++) ticks.push(i);
  // on a long line, label only every few ticks so the numbers never overlap; 0, the start and the landing point are always labelled
  const every = Math.ceil(24 / ((width - 2 * padding) / range));
  const key = [0, a, answer];
  const labelled = (tick: number) => key.includes(tick) || (tick % every === 0 && key.every(k => Math.abs(k - tick) >= every));
  const arrowColor = direction === "right" ? "#059669" : direction === "left" ? "#dc2626" : "#6b7280";
  const arrowLabel = direction === "right" ? `+${steps}` : direction === "left" ? `−${steps}` : "0";
  const startX = getX(a), endX = getX(answer), midX = (startX + endX) / 2;


  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ display: "block", width: "100%", height: "auto" }} preserveAspectRatio="xMidYMid meet">
      {stage>=1 && <defs>
        <marker id={markerId} markerWidth={10} markerHeight={7} refX={9} refY={3.5} orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={arrowColor} />
        </marker>
      </defs>}
      <line x1={padding - 15} y1={lineY} x2={width - padding + 15} y2={lineY} stroke="#4b5563" strokeWidth={3} strokeLinecap="round" />
      <polygon points={`${width - padding + 22},${lineY} ${width - padding + 10},${lineY - 6} ${width - padding + 10},${lineY + 6}`} fill="#4b5563" />
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={getX(tick)} y1={lineY - (tick === 0 ? 12 : 8)} x2={getX(tick)} y2={lineY + (tick === 0 ? 12 : 8)} stroke={tick === 0 ? "#1e40af" : "#4b5563"} strokeWidth={tick === 0 ? 3 : 2} />
          {labelled(tick) && <text x={getX(tick)} y={lineY + 28} textAnchor="middle" fontSize={15} fill={tick === 0 ? "#1e40af" : "#374151"} fontWeight={tick === 0 ? "bold" : "500"}>{tick}</text>}
        </g>
      ))}
      <circle cx={startX} cy={lineY} r={10} fill="#7c3aed" stroke="#5b21b6" strokeWidth={2} />
      <text x={startX} y={lineY - 18} textAnchor="middle" fontSize={14} fill="#7c3aed" fontWeight="bold">Start</text>
      {stage >= 1 && direction !== "none" && (
        <>
          <path d={`M ${startX} ${lineY - 14} Q ${midX} ${lineY - 59} ${endX} ${lineY - 14}`} fill="none" stroke={arrowColor} strokeWidth={3} strokeLinecap="round" markerEnd={`url(#${markerId})`} />
          <rect x={midX - 22} y={lineY - 83} width={44} height={24} rx={4} fill="white" stroke={arrowColor} strokeWidth={2} />
          <text x={midX} y={lineY - 66} textAnchor="middle" fontSize={16} fill={arrowColor} fontWeight="bold">{arrowLabel}</text>
        </>
      )}
      {stage >= 1 && <circle cx={endX} cy={lineY} r={10} fill="#059669" stroke="#047857" strokeWidth={2} />}
    </svg>
  );
}
