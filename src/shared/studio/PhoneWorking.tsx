import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { DecisionProblem, LpRow, SolveStep } from "../decision/types";
import { Prose, Row } from "../decision/LpWorking";
import { SxSolution } from "../decision/SxWorking";
import { GxGraphOnly } from "../decision/GxWorking";
import { InlineMath } from "../components/MathRenderer";

// The working on a phone: no split and no big canvas. The graph (when there is one) stays pinned at a modest size at the top; below it the steps come down the page in small
// type. Each finished step folds to one line (tap to open it again) so only the step you are on is open, with the lines it adds in blue.

const rowsOf = (st: SolveStep): LpRow[] => {
  const v = st.lpView ?? st.gxView;
  return v && v.fresh ? v.rows.slice(v.rows.length - v.fresh) : [];
};

export default function PhoneWorking({ problem, steps, idx, answer, pinGraph = true, roomy = false }: { problem: DecisionProblem; steps: SolveStep[]; idx: number; answer: string[] | null; pinGraph?: boolean; roomy?: boolean }) {
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [idx, answer]);
  const cur = steps[Math.min(idx, steps.length - 1)];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {problem.gx && pinGraph && (
        <div className="h-[220px] shrink-0 border-b border-slate-100 bg-slate-50/60"><GxGraphOnly p={problem} step={cur} /></div>
      )}
      <div className={`min-h-0 flex-1 overflow-y-auto px-3 ${roomy ? "py-3" : "py-2"}`}>
        <ol className={`flex flex-col ${roomy ? "gap-2.5" : "gap-1.5"}`}>
          {steps.slice(0, idx + 1).map((st, i) => {
            const now = i === idx && !answer;
            const open = now || opened[i];
            const rows = rowsOf(st);
            return (
              <li key={i} className={`rounded-lg ${now ? "bg-indigo-50/70 ring-1 ring-indigo-200" : "bg-white ring-1 ring-slate-100"}`}>
                <button disabled={now} onClick={() => setOpened((o) => ({ ...o, [i]: !o[i] }))} className="flex w-full items-start gap-2 px-2.5 py-1.5 text-left">
                  <span className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${now ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>{now ? i + 1 : <Check size={10} />}</span>
                  <span className={`min-w-0 flex-1 ${roomy ? "text-[16px]" : "text-[13px]"} leading-snug ${now ? "font-medium text-slate-900" : `text-slate-500 ${open ? "" : "truncate"}`}`}><Prose text={st.caption} /></span>
                </button>
                {open && (st.sxView ? (
                  <div className="px-2.5 pb-2" style={{ zoom: roomy ? 1 : 0.8 }}><SxSolution steps={[{ ...st, caption: "" }]} /></div>
                ) : rows.length > 0 && (
                  <div className="flex flex-col items-start gap-1 px-2.5 pb-2 pl-8" style={{ fontSize: roomy ? 18 : 14 }}>
                    {rows.map((r, j) => <Row key={j} r={r} fresh={now} big={false} />)}
                  </div>
                ))}
              </li>
            );
          })}
          {answer && (
            <li className="rounded-lg bg-indigo-50/70 px-3 py-2 text-[15px] ring-1 ring-indigo-200">
              {answer.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}
            </li>
          )}
        </ol>
        <div ref={endRef} />
      </div>
    </div>
  );
}
