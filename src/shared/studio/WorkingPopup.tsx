import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, X } from "lucide-react";
import type { DecisionProblem, SolveStep } from "../decision/types";
import StepCascade from "../decision/StepCascade";
import { InlineMath } from "../components/MathRenderer";
import { useLayoutMode, usePhoneDevice } from "../layoutMode";
import { Figure } from "./figure";
import type { CSSProperties } from "react";
import QuestionText from "../decision/QuestionText";
import { GxGraphOnly } from "../decision/GxWorking";
import PhoneWorking from "./PhoneWorking";

const useNarrowWindow = (): boolean => {
  const [n, setN] = useState(() => typeof window !== "undefined" && window.innerWidth <= 640);
  useEffect(() => { const on = () => setN(window.innerWidth <= 640); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  return n;
};

/** The working as a pop-up, the same for an exam part and a skill question: the whole screen on a phone (one list of small steps, finished ones folded), and on a laptop or tablet the working
 *  space on the left with the steps beside it. `toggle` offers the key steps / every step switch when the tool can fold its working. */
export default function WorkingPopup({ problem, shown, title, prompt, steps, model, onClose, toggle }: {
  problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode;
  title: string; prompt: string; steps: SolveStep[]; model: string[] | null; onClose: () => void;
  toggle?: { every: boolean; onToggle: () => void };
}) {
  const layoutPhone = useLayoutMode().phone, phoneDevice = usePhoneDevice(), narrow = useNarrowWindow(), phone = layoutPhone || phoneDevice || narrow;   // the real window width wins over "View as": the split cannot fit in under 641px   // a phone held sideways is still a phone
  const [at, setAt] = useState(0);
  const [qOpen, setQOpen] = useState(!phone);   // the question is always whole: open at full width on a laptop, folded to one line on a phone until asked for
  const beats = steps.length + (model ? 1 : 0);
  const reach = Math.min(at, Math.max(0, beats - 1));
  const step = Math.min(reach, Math.max(0, steps.length - 1));
  const figStep = steps[step];
  // the question folds away by itself once the steps begin (the room goes to the working); opening or closing it by hand then stays as chosen
  const qTouched = useRef(false);
  useEffect(() => { if (step > 0 && !qTouched.current) setQOpen(false); }, [step]);
  // ← / → (or Space) step through the working, Home and End go to the first step and the last; Esc closes it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "Escape") { onClose(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey || (t && /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))) return;
      const onControl = !!t && /^(BUTTON|A|SUMMARY)$/.test(t.tagName);
      if (e.key === "ArrowRight" || (e.key === " " && !onControl)) { e.preventDefault(); setAt((i) => Math.min(beats - 1, Math.min(i, beats - 1) + 1)); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); setAt((i) => Math.max(0, Math.min(i, beats - 1) - 1)); }
      else if (e.key === "Home" && !onControl) setAt(0);
      else if (e.key === "End" && !onControl) setAt(beats - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [beats, onClose]);
  // a tool with a dedicated diagram (a graph, a network, a flow) puts it on the left and the running working on the right; written working (a formulation, a tableau) is the left page and its steps the right
  const diagram = !!(problem.gx || problem.network || problem.flow || problem.cpa || steps.some((x) => x.gxView || x.flowView || x.cpaView || Object.keys(x.edgeStates ?? {}).length > 0));
  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-slate-900/40 sm:items-center sm:p-3" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="flex w-full flex-col bg-white sm:h-[96vh] sm:max-w-none sm:rounded-2xl sm:shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
          <div className="min-w-0 flex-1 text-sm font-semibold">{title}</div>
          {toggle && <button onClick={toggle.onToggle} className="text-xs font-semibold text-indigo-700 hover:underline">{toggle.every ? "Key steps" : "Every step"}</button>}
          <button onClick={onClose} aria-label="Close the working" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        {phone && (
          <div className="border-b border-slate-100">
          <button onClick={() => setQOpen((o) => !o)} aria-expanded={qOpen} className="flex w-full items-start gap-2 px-4 py-2 text-left">
            <span className={`min-w-0 flex-1 text-[13px] leading-snug text-slate-600 ${qOpen ? "" : "truncate"}`}>{qOpen ? null : <span className="font-semibold text-slate-800">Question · </span>}{qOpen ? null : <InlineMath text={prompt.replace(/\n+/g, " ")} />}{qOpen && <span className="font-semibold text-slate-800">Question</span>}</span>
            <ChevronDown size={16} className={`mt-0.5 shrink-0 text-slate-400 transition ${qOpen ? "rotate-180" : ""}`} />
          </button>
          {qOpen && <div className="max-h-[38vh] overflow-y-auto px-4 pb-2.5"><QuestionText prompt={prompt} size="text-[13px] sm:text-sm" compact flat /></div>}
        </div>
        )}
        {phone ? (
          /* phone: no split; the graph (if any) is pinned and the steps come down the page like written working, every step so far open at reading size */
          <PhoneWorking problem={problem} steps={steps} idx={step} answer={model && reach >= steps.length ? model : null} open />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            {figStep && (diagram
              /* a dedicated diagram: just the diagram on the left, at the size that fits; all the written working is in the steps on the right */
              ? <div className="relative h-[42%] shrink-0 border-b border-slate-100 bg-slate-50/60 p-2 lg:h-auto lg:w-[46%] lg:border-b-0 lg:border-r">
                  <div className="absolute inset-2">{problem.gx ? <GxGraphOnly p={problem} step={figStep} /> : <Figure problem={problem} shown={shown} step={figStep} height={420} fill />}</div>
                </div>
              : <div data-working-bottom="" className="min-h-0 max-h-[48%] shrink-0 overflow-auto border-b border-slate-100 bg-slate-50/60 p-2 lg:max-h-none lg:min-w-0 lg:flex-1 lg:border-b-0 lg:border-r" style={{ "--working-scale": 0.74 } as CSSProperties}>
                  <Figure problem={problem} shown={shown} step={figStep} height={420} fill />
                </div>)}
            <div className={`flex min-h-0 min-w-0 flex-1 flex-col ${diagram ? "" : "lg:w-[360px] lg:flex-none xl:w-[400px]"}`}>
              {/* the question stays in view above the steps: whole, foldable, never a strip across the top */}
              <div className="shrink-0 border-b border-slate-200 bg-slate-50">
                <button onClick={() => { qTouched.current = true; setQOpen((o) => !o); }} aria-expanded={qOpen} className="flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Question</span>
                  <ChevronDown size={14} className={`text-slate-400 transition ${qOpen ? "rotate-180" : ""}`} />
                </button>
                {qOpen && <div className="max-h-[30vh] overflow-y-auto px-3 pb-2.5"><QuestionText prompt={prompt} size="text-[13px]" compact flat /></div>}
              </div>
              {diagram
                ? <PhoneWorking problem={problem} steps={steps} idx={step} answer={model && reach >= steps.length ? model : null} pinGraph={false} roomy />
                : <div className="relative min-h-0 flex-1"><div className="absolute inset-0">
                    <StepCascade steps={steps} idx={step} answer={model && reach >= steps.length ? model.join("\n") : null} all={false} />
                  </div></div>}
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 sm:pr-20">
          <button onClick={() => setAt(Math.max(0, reach - 1))} disabled={reach === 0} className="h-10 rounded-full px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 disabled:opacity-30">‹ Back</button>
          <span className="text-xs font-semibold text-slate-400">Step {reach + 1} of {beats}</span>
          <button onClick={() => (reach >= beats - 1 ? onClose() : setAt(reach + 1))} className="h-10 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700">{reach >= beats - 1 ? "Done" : "Next step ›"}</button>
        </div>
      </div>
    </div>
  );
}
