import { useState, type ReactNode } from "react";
import { ChevronRight, Maximize2, X } from "lucide-react";
import type { DecisionProblem, SolveStep } from "./types";
import { InlineMath } from "../components/MathRenderer";

// ═══════════════════════════════════════════════════════════════════════════
// ExamQuestionSheet — the whole question as the paper sets it, in a pop-out: the context (one condition to a line), the figure it gives, and every part
// (a), (b)… with its marks, ending in the total. No answers, no working: just the question, formatted to read from top to bottom.
// The same card on every size: a sheet over the page (inset on a phone, centred on a tablet or laptop).
// ═══════════════════════════════════════════════════════════════════════════

/** a picture that opens larger, on its own, when pressed: a figure or graph in a focused view with its name and a close button. `render` draws the picture to fill its box. */
export function Zoomable({ render, label, boxStyle, className = "" }: { render: () => ReactNode; label: string; boxStyle?: React.CSSProperties; className?: string }) {
  const [big, setBig] = useState(false);
  return (
    <>
      <div role="button" tabIndex={0} onClick={() => setBig(true)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setBig(true); }} aria-label={`Enlarge ${label}`} className={`relative block w-full cursor-zoom-in ${className}`} style={boxStyle}>
        {render()}
        <span className="absolute top-1 right-1 rounded-full bg-white/90 border border-slate-200 text-slate-500 w-7 h-7 flex items-center justify-center pointer-events-none"><Maximize2 size={14} /></span>
      </div>
      {big && (
        <div className="fixed inset-0 z-[80] bg-white flex flex-col" style={{ paddingTop: "env(safe-area-inset-top)" }} role="dialog" aria-label={label}>
          <div className="shrink-0 h-11 px-4 flex items-center justify-between border-b border-slate-100">
            <div className="text-sm font-semibold text-slate-800">{label}</div>
            <button onClick={() => setBig(false)} aria-label="Close" className="-mr-3 w-11 h-11 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100"><X size={20} /></button>
          </div>
          <div className="flex-1 min-h-0 relative p-2">{render()}</div>
        </div>
      )}
    </>
  );
}

/** the question itself, formatted as the paper sets it: context, figure, every part with its marks, the total */
export function ExamQuestionBody({ problem, shown, phone }: { problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; phone: boolean }) {
  const exam = problem.exam!;
  const marks = (n: number) => `[${n} mark${n === 1 ? "" : "s"}]`;
  // a table of data sizes itself; a graph or network gets a small box of its own, named Figure 1, and opens larger when pressed
  const auto = !!problem.lp || !!problem.sx;
  const named = !!problem.gx;
  const figure = auto
    ? <div className="relative mt-3">{shown(undefined)}</div>
    : (
      <div className="mt-3">
        <Zoomable label={named ? "Figure 1" : "Figure"} render={() => shown(undefined)} boxStyle={{ height: named ? (phone ? "min(30dvh, 15rem)" : "min(32dvh, 16rem)") : (phone ? "min(38dvh, 19rem)" : "min(40dvh, 20rem)") }} />
        {named && <div className="text-center text-xs font-medium text-slate-500 mt-1">Figure 1 · tap to enlarge</div>}
      </div>
    );
  return (
    <>
      <div className="text-base text-slate-900 leading-relaxed">
        {exam.intro.split("\n").map((ln, i) => <p key={i} className={ln.startsWith("$") ? "pl-5" : ""}><InlineMath text={ln} /></p>)}
      </div>
      {figure}
      <div className="mt-4 flex flex-col">
        {exam.parts.map((p, i) => (
          <div key={i} className="flex items-start gap-3 py-3 border-t border-slate-100">
            <div className="font-semibold text-slate-900 w-7 shrink-0">{p.label}</div>
            <div className="flex-1 text-base text-slate-900 leading-snug"><InlineMath text={p.prompt} /></div>
            <div className="text-sm text-slate-500 shrink-0 whitespace-nowrap">{marks(p.marks)}</div>
          </div>
        ))}
        <div className="border-t border-slate-200 pt-2 text-right text-sm font-medium text-slate-600">Total for question: {exam.totalMarks} mark{exam.totalMarks === 1 ? "" : "s"}</div>
      </div>
    </>
  );
}

export default function ExamQuestionSheet({ problem, shown, phone, onClose, action }: {
  problem: DecisionProblem;
  shown: (st: SolveStep | undefined) => ReactNode;
  phone: boolean;
  onClose: () => void;
  /** a button pinned at the foot of the card (the phone: "Show working", which goes through the answers) */
  action?: { label: string; onClick: () => void };
}) {
  const exam = problem.exam!;
  return (
    <div className={`fixed inset-0 z-[70] bg-slate-900/40 flex items-center justify-center ${phone ? "p-2" : "p-6"}`} style={phone ? { paddingTop: "max(0.5rem, env(safe-area-inset-top))" } : undefined}
      onClick={onClose} role="dialog" aria-label="The whole question">
      <div className={`w-full max-w-3xl flex flex-col bg-white rounded-2xl border border-slate-300 shadow-lift overflow-hidden ${phone ? "h-full" : "max-h-full"}`} onClick={(e) => e.stopPropagation()}>
        <div className="shrink-0 h-11 px-4 flex items-center justify-between border-b border-slate-100">
          <div className="text-sm font-semibold text-slate-800">The question <span className="font-normal text-slate-500">· {exam.totalMarks} mark{exam.totalMarks === 1 ? "" : "s"} · about {exam.minutes} min</span></div>
          <button onClick={onClose} aria-label="Close" className="-mr-3 w-11 h-11 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-100"><X size={20} /></button>
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto px-5 pb-8 pt-4">
          <ExamQuestionBody problem={problem} shown={shown} phone={phone} />
        </div>
        {action && (
          <div className="shrink-0 border-t border-slate-100 px-3 py-2.5">
            <button onClick={action.onClick} className="w-full h-10 rounded-full bg-blue-900 text-white font-medium text-sm flex items-center justify-center gap-2 active:bg-blue-800">{action.label} <ChevronRight size={20} /></button>
          </div>
        )}
      </div>
    </div>
  );
}
