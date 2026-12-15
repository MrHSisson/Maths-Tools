import {estTW,tickMark,type AngleDrawing,type AngleLabel,type Pt} from "./angles";

interface DiagramProps { includeAnswer?:boolean; reserveAnswer?: boolean; q: AngleDrawing; showAnswer: boolean; small?: boolean; labelBg?: string; dataIndex?: number; fillBox?: boolean; /** Worked example: the current step index (reveals derived angles). */ step?: number; /** Worked example: indices into q.angles that the current step is about (others fade). Undefined = no emphasis. */ focus?: number[]; }

export function TriangleDiagram({ q, showAnswer, includeAnswer=true, reserveAnswer=false, small = false, labelBg = "#ffffff", dataIndex, fillBox = false, focus, step }: DiagramProps) {
  // A derived angle exists only from the step that finds it; a hidden label can be revealed at a step.
  const visible = (ang: AngleLabel) => ang.appearsAt === undefined || (step !== undefined && step >= ang.appearsAt);
  const labelOn = (ang: AngleLabel) => !ang.hideLabel || (ang.showAtStep !== undefined && step !== undefined && step >= ang.showAtStep);
  const isFound = (ang: AngleLabel) => ang.appearsAt !== undefined || ang.showAtStep !== undefined;
  // "on" = the step is about this angle, "off" = fade it, "normal" = no emphasis at all.
  const emph = (i: number): "on" | "off" | "normal" => (focus ? (focus.includes(i) ? "on" : "off") : "normal");
  const FOCUS = "#d97706";
  const BASE_SIZE = small ? 220 : 380;
  const fontSize = small ? 13 : 22;
  const strokeW = small ? 2 : 2.5;
  const arcR = small ? 14 : 22;
  const unknownArcR = small ? 18 : 28;
  const leaderLen = small ? 28 : 48;

  const geomPts: Pt[] = q.edges.flatMap(([a, b]) => [a, b]);
  if (q.straightLineExt) { geomPts.push(q.straightLineExt.from, q.straightLineExt.to); }
  const geomPad = small ? 20 : 40;
  const gMinX = Math.min(...geomPts.map(p => p.x)) - geomPad, gMaxX = Math.max(...geomPts.map(p => p.x)) + geomPad;
  const gMinY = Math.min(...geomPts.map(p => p.y)) - geomPad, gMaxY = Math.max(...geomPts.map(p => p.y)) + geomPad;
  const gbw = gMaxX - gMinX, gbh = gMaxY - gMinY;
  const scl = BASE_SIZE / Math.max(gbw, gbh, 1);
  const tx0 = (x: number) => (x - gMinX) * scl;
  const ty0 = (y: number) => (y - gMinY) * scl;
  const tp0 = (p: Pt): Pt => ({ x: tx0(p.x), y: ty0(p.y) });
  const geomVerts = q.edges.flatMap(([a, b]) => [a, b]);
  const centroid: Pt = {
    x: tx0(geomVerts.reduce((s, p) => s + p.x, 0) / geomVerts.length),
    y: ty0(geomVerts.reduce((s, p) => s + p.y, 0) / geomVerts.length),
  };

  function outwardBisector(arcVertex: Pt, arcFrom: Pt, arcTo: Pt): Pt {
    const v = tp0(arcVertex), f = tp0(arcFrom), t2 = tp0(arcTo);
    const ax = f.x - v.x, ay = f.y - v.y, cx = t2.x - v.x, cy = t2.y - v.y;
    const lenA = Math.hypot(ax, ay), lenC = Math.hypot(cx, cy);
    if (lenA < 0.001 || lenC < 0.001) return { x: 0, y: -1 };
    const bx = ax / lenA + cx / lenC, by = ay / lenA + cy / lenC;
    const blen = Math.hypot(bx, by);
    if (blen < 0.001) return { x: -ay / lenA, y: ax / lenA };
    return { x: -(bx / blen), y: -(by / blen) };
  }

  function labelLayout(arcVertex: Pt, arcFrom: Pt, arcTo: Pt, r: number, avoid: Pt[] = []): { tip: Pt; labelPt: Pt } {
    const v = tp0(arcVertex), ob = outwardBisector(arcVertex, arcFrom, arcTo);
    const tip: Pt = { x: v.x - ob.x * (r / 2), y: v.y - ob.y * (r / 2) };
    const cos45 = Math.SQRT2 / 2;
    const dirCW:  Pt = { x: ob.x * cos45 + ob.y * cos45, y: -ob.x * cos45 + ob.y * cos45 };
    const dirCCW: Pt = { x: ob.x * cos45 - ob.y * cos45, y:  ob.x * cos45 + ob.y * cos45 };
    const labelCW:  Pt = { x: tip.x + dirCW.x  * leaderLen, y: tip.y + dirCW.y  * leaderLen };
    const labelCCW: Pt = { x: tip.x + dirCCW.x * leaderLen, y: tip.y + dirCCW.y * leaderLen };
    const distCW  = Math.hypot(labelCW.x  - centroid.x, labelCW.y  - centroid.y);
    const distCCW = Math.hypot(labelCCW.x - centroid.x, labelCCW.y - centroid.y);
    // Preferred side first (away from the triangle's centre); if another label is already there, try the other side,
    // then each side with a longer leader — so two angles at one vertex (a straight line through D) never overlap.
    const cwFirst = distCW >= distCCW;
    const farther = (d: Pt): Pt => ({ x: tip.x + d.x * leaderLen * 1.8, y: tip.y + d.y * leaderLen * 1.8 });
    const farthest = (d: Pt): Pt => ({ x: tip.x + d.x * leaderLen * 2.6, y: tip.y + d.y * leaderLen * 2.6 });
    const candidates = cwFirst
      ? [labelCW, labelCCW, farther(dirCW), farther(dirCCW), farthest(dirCW), farthest(dirCCW)]
      : [labelCCW, labelCW, farther(dirCCW), farther(dirCW), farthest(dirCCW), farthest(dirCW)];
    const gap = fontSize * 3.4;
    const clearance = (c: Pt) => avoid.reduce((m, a) => Math.min(m, Math.hypot(a.x - c.x, a.y - c.y)), Infinity);
    // The first spot that clears every placed label; if the vertex is crowded, the best-separated one.
    const labelPt = candidates.find(c => clearance(c) > gap) ?? candidates.reduce((best, c) => (clearance(c) > clearance(best) ? c : best), candidates[0]);
    return { tip, labelPt };
  }

  const placedLabels: Pt[] = [];
  const labelLayouts = q.angles.map(ang => {
    if ((ang.hideLabel && ang.showAtStep === undefined) || (ang.showRightAngleSquare && !ang.isUnknown)) return null;
    const lay = labelLayout(ang.arcVertex, ang.arcFrom, ang.arcTo, ang.isUnknown ? unknownArcR : arcR, placedLabels);
    placedLabels.push(lay.labelPt);
    return lay;
  });

  const allSvgPts: Pt[] = geomPts.map(p => tp0(p));
  labelLayouts.forEach(d => { if (d) allSvgPts.push(d.labelPt); });
  const labelPad = small ? 28 : 40;
  const svgMinX = Math.min(...allSvgPts.map(p => p.x)) - labelPad, svgMaxX = Math.max(...allSvgPts.map(p => p.x)) + labelPad;
  const svgMinY = Math.min(...allSvgPts.map(p => p.y)) - labelPad, svgMaxY = Math.max(...allSvgPts.map(p => p.y)) + labelPad;
  const svgW = svgMaxX - svgMinX, svgH = svgMaxY - svgMinY;

  const tx = (x: number) => tx0(x) - svgMinX;
  const ty = (y: number) => ty0(y) - svgMinY;
  const tp = (p: Pt): Pt => ({ x: tx(p.x), y: ty(p.y) });
  const tps = (p: Pt): Pt => ({ x: p.x - svgMinX, y: p.y - svgMinY });

  function arcPath(arcVertex: Pt, arcFrom: Pt, arcTo: Pt, r: number): string {
    const v = tp(arcVertex), f = tp(arcFrom), t2 = tp(arcTo);
    const a1 = Math.atan2(f.y - v.y, f.x - v.x), a2 = Math.atan2(t2.y - v.y, t2.x - v.x);
    const sx = v.x + r * Math.cos(a1), sy = v.y + r * Math.sin(a1);
    const ex = v.x + r * Math.cos(a2), ey = v.y + r * Math.sin(a2);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    return `M ${sx} ${sy} A ${r} ${r} 0 0 ${diff > 0 ? 1 : 0} ${ex} ${ey}`;
  }

  function sectorFill(arcVertex: Pt, arcFrom: Pt, arcTo: Pt, r: number): string {
    const v = tp(arcVertex), f = tp(arcFrom), t2 = tp(arcTo);
    const a1 = Math.atan2(f.y - v.y, f.x - v.x), a2 = Math.atan2(t2.y - v.y, t2.x - v.x);
    const sx = v.x + r * Math.cos(a1), sy = v.y + r * Math.sin(a1);
    const ex = v.x + r * Math.cos(a2), ey = v.y + r * Math.sin(a2);
    let diff = a2 - a1;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    return `M ${v.x} ${v.y} L ${sx} ${sy} A ${r} ${r} 0 0 ${diff > 0 ? 1 : 0} ${ex} ${ey} Z`;
  }

  function rightAngleSq(arcVertex: Pt, arcFrom: Pt, arcTo: Pt): JSX.Element {
    const v = tp(arcVertex), f = tp(arcFrom), t2 = tp(arcTo);
    const sz = small ? 9 : 14;
    const lenA = Math.hypot(f.x - v.x, f.y - v.y), lenC = Math.hypot(t2.x - v.x, t2.y - v.y);
    const uA = { x: (f.x - v.x) / lenA * sz, y: (f.y - v.y) / lenA * sz };
    const uC = { x: (t2.x - v.x) / lenC * sz, y: (t2.y - v.y) / lenC * sz };
    const p1 = { x: v.x + uA.x, y: v.y + uA.y };
    const p2 = { x: v.x + uA.x + uC.x, y: v.y + uA.y + uC.y };
    const p3 = { x: v.x + uC.x, y: v.y + uC.y };
    return <polyline points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill="none" stroke="#1e293b" strokeWidth={strokeW * 0.8} />;
  }

  // Square off the viewBox around the fitted content so a tall/wide triangle never
  // overflows its panel and the diagram aspect is always 1 (handleDiagramPrint then
  // needs no per-question _aspect). On reveal, reserve a band at the bottom for the
  // "x = …" answer and shrink the diagram into the space above — the viewBox stays
  // square so the SVG never grows past its box (ScaleToFit only scales up).
  const side = Math.max(svgW, svgH);
  const vbX = (svgW - side) / 2, vbY = (svgH - side) / 2;
  const bcx = svgW / 2;
  const ansFs = fontSize * 1.35;
  const bandH = (showAnswer && includeAnswer) || reserveAnswer ? ansFs * 1.9 : 0;
  const shapeF = (showAnswer && includeAnswer) || reserveAnswer ? (side - bandH) / side : 1;
  const shapeTransform = `translate(${bcx} ${vbY}) scale(${shapeF}) translate(${-bcx} ${-vbY})`;
  const extraProps = dataIndex !== undefined ? { "data-q-index": dataIndex } : {};
  return (
    <svg viewBox={`${vbX} ${vbY} ${side} ${side}`} preserveAspectRatio="xMidYMid meet" style={{ display: "block", overflow: "visible", width: "100%", height: fillBox ? "100%" : "auto" }} {...extraProps}>
      <g transform={shapeTransform}>
      {q.straightLineExt && <line x1={tx(q.straightLineExt.from.x)} y1={ty(q.straightLineExt.from.y)} x2={tx(q.straightLineExt.to.x)} y2={ty(q.straightLineExt.to.y)} stroke="#1e293b" strokeWidth={strokeW} strokeLinecap="round" />}
      {q.edges.map(([a, b], i) => <line key={i} x1={tx(a.x)} y1={ty(a.y)} x2={tx(b.x)} y2={ty(b.y)} stroke="#1e293b" strokeWidth={strokeW} strokeLinecap="round" />)}
      {q.isoTickEdges?.flatMap(([a, b], i) => tickMark(a, b).map((t, ti) => <line key={`tick-${i}-${ti}`} x1={tx(t.x1)} y1={ty(t.y1)} x2={tx(t.x2)} y2={ty(t.y2)} stroke="#1e293b" strokeWidth={strokeW + 0.5} strokeLinecap="round" />))}
      {q.angles.map((ang, i) => {
        if (!visible(ang)) return null;
        const e = emph(i);
        if (ang.isUnknown) return <path key={`sh-${i}`} d={sectorFill(ang.arcVertex, ang.arcFrom, ang.arcTo, unknownArcR)} fill="#bfdbfe" fillOpacity={e === "off" ? 0.12 : 0.45} stroke="none" />;
        if (e === "on" && !ang.showRightAngleSquare) return <path key={`sh-${i}`} d={sectorFill(ang.arcVertex, ang.arcFrom, ang.arcTo, arcR * 1.25)} fill={isFound(ang) ? "#bbf7d0" : "#fde68a"} fillOpacity="0.8" stroke="none" />;
        return null;
      })}
      {q.angles.map((ang, i) => {
        if (!visible(ang)) return null;
        const e = emph(i);
        const fade = e === "off" ? 0.22 : 1;
        if (ang.showRightAngleSquare) return <g key={`arc-${i}`} opacity={fade}>{rightAngleSq(ang.arcVertex, ang.arcFrom, ang.arcTo)}</g>;
        const on = e === "on" && !ang.isUnknown;
        return <path key={`arc-${i}`} opacity={fade} d={arcPath(ang.arcVertex, ang.arcFrom, ang.arcTo, ang.isUnknown ? unknownArcR : on ? arcR * 1.25 : arcR)} fill="none" stroke={ang.isUnknown ? "#2563eb" : isFound(ang) ? "#16a34a" : on ? FOCUS : "#475569"} strokeWidth={ang.isUnknown ? (small ? 2 : 2.5) : on ? 3.5 : isFound(ang) ? 2.5 : (small ? 1.5 : 2)} />;
      })}
      {q.angles.map((ang, i) => {
        if (ang.showRightAngleSquare && !ang.isUnknown) return null;
        if (!visible(ang) || !labelOn(ang)) return null;
        const layout = labelLayouts[i]; if (!layout) return null;
        const tip = tps(layout.tip), lp = tps(layout.labelPt);
        const label = ang.isUnknown && !showAnswer ? ang.label : ang.isUnknown ? `${ang.value}°` : ang.label;
        const tw = estTW(label, fontSize), th = fontSize * 1.4;
        const e = emph(i);
        const found = isFound(ang) && !ang.isUnknown;   // a value the working has just found: green
        const colour = ang.isUnknown ? "#2563eb" : found ? "#16a34a" : e === "on" ? FOCUS : "#6b7280";
        const dx = tip.x - lp.x, dy = tip.y - lp.y, dlen = Math.hypot(dx, dy);
        const ux = dlen > 0.001 ? dx / dlen : 0, uy = dlen > 0.001 ? dy / dlen : 0;
        const boxHalfW = tw / 2 + 4, boxHalfH = th / 2 + 2;
        const tEdge = dlen > 0.001 ? Math.min(Math.abs(boxHalfW / (ux || 0.0001)), Math.abs(boxHalfH / (uy || 0.0001))) : 0;
        const lineStart: Pt = { x: lp.x + ux * (tEdge + 2), y: lp.y + uy * (tEdge + 2) };
        const arrowSize = small ? 5 : 7, px = -uy, py = ux;
        const arrowBase: Pt = { x: tip.x - ux * arrowSize, y: tip.y - uy * arrowSize };
        const arrowPt1: Pt  = { x: arrowBase.x + px * arrowSize * 0.45, y: arrowBase.y + py * arrowSize * 0.45 };
        const arrowPt2: Pt  = { x: arrowBase.x - px * arrowSize * 0.45, y: arrowBase.y - py * arrowSize * 0.45 };
        return (
          <g key={`lbl-${i}`} opacity={e === "off" ? 0.28 : 1}>
            <line x1={lineStart.x} y1={lineStart.y} x2={arrowBase.x} y2={arrowBase.y} stroke={colour} strokeWidth={small ? 1 : 1.5} strokeDasharray={small ? "3 2" : "5 3"} strokeLinecap="round" />
            <polygon points={`${tip.x},${tip.y} ${arrowPt1.x},${arrowPt1.y} ${arrowPt2.x},${arrowPt2.y}`} fill={colour} />
            <rect x={lp.x - tw / 2 - 4} y={lp.y - th / 2 - 2} width={tw + 8} height={th + 4} rx={4} fill={found ? "#dcfce7" : e === "on" && !ang.isUnknown ? "#fef3c7" : labelBg} fillOpacity="0.97" stroke={found ? "#16a34a" : e === "on" && !ang.isUnknown ? FOCUS : "#000000"} strokeWidth={found || (e === "on" && !ang.isUnknown) ? 1.6 : 0.5} />
            <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle" fontSize={fontSize} fontWeight={ang.isUnknown || found ? "bold" : "600"} fontStyle={ang.isUnknown && !showAnswer ? "italic" : "normal"} fill={ang.isUnknown ? "#1d4ed8" : found ? "#166534" : "#111827"}>{label}</text>
          </g>
        );
      })}
      </g>
      {showAnswer && includeAnswer && (
        <text x={bcx} y={vbY + side - bandH / 2} textAnchor="middle" dominantBaseline="middle" fontSize={ansFs} fontWeight="bold" fill="#166534">{q.answer}</text>
      )}
    </svg>
  );
}
