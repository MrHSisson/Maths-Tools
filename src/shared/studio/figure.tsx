import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { DecisionProblem, SolveStep } from "../decision/types";
import { ExpandButton } from "./Expandable";

// ── The figure, at a readable size ──────────────────────────────────────────────────────────────
export function Figure({ problem, shown, step, height = 380, fill }: { problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; step: SolveStep | undefined; height?: number | string; fill?: boolean }) {
  // `fill`: the working pop-up. Written working (formulation, simplex) is laid out to fill a box, so it needs one with a height of its own; a graph sizes itself.
  if (fill && !problem.gx) return <div className="relative h-[320px] w-full lg:h-full lg:min-h-[320px] max-lg:h-full max-lg:min-h-[320px]">{shown(step)}<ExpandButton clearProject render={() => shown(step)} /></div>;
  if (problem.lp || problem.sx) return <div className="relative max-lg:pt-9">{shown(step)}<ExpandButton clearProject render={() => shown(step)} /></div>;
  return <div className={`relative w-full ${problem.cpa ? "max-lg:pt-9" : ""}`} style={{ height }}>{shown(step)}<ExpandButton clearProject render={() => shown(step)} /></div>;
}

/** the picture under the question: its panel only exists when the picture has something to draw (a formulation with no table of data has none, so no empty space is left for it) */
export function FigurePanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const inner = useRef<HTMLDivElement>(null);
  const [has, setHas] = useState(true);
  // checked after every render: the panel is reused when a new question replaces the old one, so one without a picture must not inherit the last one's panel
  useLayoutEffect(() => { const el = inner.current; setHas(!!el && (el.querySelector("svg, table, img, canvas") !== null || (el.textContent ?? "").trim().length > 0)); }, [children]);
  return (
    <div className={has ? `mt-3 rounded-lg bg-slate-50 p-2 ring-1 ring-slate-200 ${className}` : "hidden"} style={{ backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
      <div ref={inner} className="lg:h-full"><div className="rounded-xl bg-white/90 p-2 lg:h-full">{children}</div></div>
    </div>
  );
}

