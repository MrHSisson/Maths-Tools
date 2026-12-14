import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { DecisionProblem, LpRow, SolveStep } from "../decision/types";
import { Prose, Row } from "../decision/LpWorking";
import { SxSolution } from "../decision/SxWorking";
import { GxGraphOnly } from "../decision/GxWorking";
import { InlineMath } from "../components/MathRenderer";

// The working on a phone: no split and no big canvas. The graph (when there is one) stays pinned at a modest size at the top; below it the steps come down the page in small
// type. By default each finished step folds to one line (tap to open it again) so only the step you are on is open, with the lines it adds in blue.
// `open` (the phone's own pop-up) keeps every step so far open at reading size, like one page written down the screen, and scrolls to the newest step.

const rowsOf = (st: SolveStep): LpRow[] => {
  const v = st.lpView ?? st.gxView;
  return v && v.fresh ? v.rows.slice(v.rows.length - v.fresh) : [];
};

export default function PhoneWorking({ problem, steps, idx, answer, pinGraph = true, roomy = false, open: allOpen = false }: { problem: DecisionProblem; steps: SolveStep[]; idx: number; answer: string[] | null; pinGraph?: boolean; roomy?: boolean; open?: boolean }) {
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const endRef = useRef<HTMLDivElement>(null);
  const newest = useRef<HTMLLIElement>(null);
  useEffect(() => {
    // an open page brings the top of the newest step into view (a little of the step before above it); folded steps just follow the end
    if (allOpen && newest.current) newest.current.scrollIntoView({ block: "start", behavior: "smooth" });
    else endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [idx, answer, allOpen]);
  const cur = steps[Math.min(idx, steps.length - 1)];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {problem.gx && pinGraph && (
        <div className="h-[220px] shrink-0 border-b border-slate-100 bg-slate-50/60"><GxGraphOnly p={problem} step={cur} /></div>
      )}
      <div className={`min-h-0 flex-1 overflow-y-auto px-3 ${roomy ? "py-3" : "py-2"}`}>
        <ol className={`flex flex-col ${allOpen ? "gap-6 pb-6" : roomy ? "gap-2.5" : "gap-1.5"}`}>
          {steps.slice(0, idx + 1).map((st, i) => {
            const now = i === idx && !answer;
            const open = allOpen || now || opened[i];
            const rows = rowsOf(st);
            return (
              <li key={i} ref={i === idx && !answer ? newest : undefined} className={`scroll-mt-2 ${allOpen ? "" : `rounded-lg ${now ? "bg-indigo-50/70 ring-1 ring-indigo-200" : "bg-white ring-1 ring-slate-100"}`}`}>
                <button disabled={now || allOpen} onClick={() => setOpened((o) => ({ ...o, [i]: !o[i] }))} className={`flex w-full items-start gap-2 text-left ${allOpen ? "cursor-default px-0.5 pb-1.5" : "px-2.5 py-1.5"}`}>
                  {!allOpen && <span className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${now ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-500"}`}>{now ? i + 1 : <Check size={10} />}</span>}
                  <span className={`min-w-0 flex-1 ${roomy ? "text-[16px]" : allOpen ? "text-[14px]" : "text-[13px]"} leading-snug ${now && !allOpen ? "font-medium text-slate-900" : allOpen ? "text-slate-600" : `text-slate-500 ${open ? "" : "truncate"}`}`}><Prose text={st.caption} /></span>
                </button>
                {open && (st.sxView ? (
                  <div className={allOpen ? "" : "px-2.5 pb-2"} style={{ zoom: allOpen ? 1.25 : roomy ? 1 : 0.8 }}><SxSolution steps={[{ ...st, caption: "" }]} /></div>
                ) : rows.length > 0 && (
                  <div className={`flex flex-col items-start gap-1 ${allOpen ? "" : "px-2.5 pb-2 pl-8"}`} style={{ fontSize: roomy || allOpen ? 18 : 14 }}>
                    {rows.map((r, j) => <Row key={j} r={r} fresh={now} big={false} />)}
                  </div>
                ))}
              </li>
            );
          })}
          {answer && (
            <li className={allOpen ? "text-[17px] font-medium text-slate-900" : "rounded-lg bg-indigo-50/70 px-3 py-2 text-[15px] ring-1 ring-indigo-200"}>
              {answer.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}
            </li>
          )}
        </ol>
        <div ref={endRef} />
      </div>
    </div>
  );
}
