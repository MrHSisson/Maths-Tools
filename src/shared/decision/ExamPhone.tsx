import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff, FileText, HelpCircle, RefreshCw, SlidersHorizontal } from "lucide-react";
import type { DecisionProblem, SolveStep } from "./types";
import StepCascade from "./StepCascade";
import ExamQuestionSheet, { ExamQuestionBody } from "./ExamQuestionSheet";
import { InlineMath } from "../components/MathRenderer";
import { PAGE_BG } from "../colors";

// ═══════════════════════════════════════════════════════════════════════════
// ExamPhone — an exam-style question on a phone, as a screen of its own: no site header, no footer, no cards.
//   1. The question: the context and the figure the paper gives, at a readable size, and one button to start part (a).
//   2. Each part, one at a time: the context folded to a line (tap to open), the part in large type, its answer on request (the picture it is drawn on is
//      shown with it), the marks under the answer, and a (?) for the step by step working.
// One fixed bar at the thumb: back, show / hide the answer, next. Everything else is plain text on white, separated by rules, not boxes.
// ═══════════════════════════════════════════════════════════════════════════

/** the context on one line for the folded strip: the sentence lines as they are, the lines that are only maths (the conditions) joined with commas */
const oneLine = (intro: string): string => {
  const ls = intro.split("\n");
  return [ls.filter((l) => !l.startsWith("$")).join(" "), ls.filter((l) => l.startsWith("$")).join(", ")].filter(Boolean).join(" ");
};

const CODE_TONE: Record<string, string> = { B: "#1e3a8a", M: "#7c3aed", A: "#166534", E: "#b45309", R: "#b45309" };

export default function ExamPhone({ problem, shown, onHome, onNew, onOptions, onPractise }: {
  problem: DecisionProblem;
  shown: (st: SolveStep | undefined) => ReactNode;
  onHome: () => void;
  onNew: () => void;
  onOptions: () => void;
  onPractise?: (target: { subTool: string; options?: Record<string, string> }) => void;
}) {
  const exam = problem.exam!;
  const parts = exam.parts;
  const [active, setActive] = useState(-1);                       // -1: the question itself
  const [open, setOpen] = useState<boolean[]>(() => parts.map(() => false));
  const [why, setWhy] = useState(false);                          // the step by step of the active part
  const [at, setAt] = useState(0);
  const [introOpen, setIntroOpen] = useState(false);
  const [sheet, setSheet] = useState(false);                     // the whole question in a pop-out

  const atQuestion = active < 0;
  const p = atQuestion ? undefined : parts[active];
  const revealed = !!p && open[active];
  const wSteps = p?.working ?? [];
  const hasAnswer = !!p && !p.onDiagram && p.model.length > 0;
  const beats = wSteps.length + (hasAnswer ? 1 : 0);
  const working = revealed && why && wSteps.length > 0;

  // the picture: the working step being read, else the part's answer figure, else (only for a drawn figure) the figure as given
  const playing = working ? wSteps[Math.min(at, wSteps.length - 1)] : undefined;
  const answerStep: SolveStep | undefined = p && revealed
    ? (p.stepView ?? (p.view ? { caption: "", edgeStates: {}, flowView: p.view as SolveStep["flowView"] } : undefined))
    : undefined;
  const figStep = playing ?? answerStep ?? (p?.figure ? { caption: "", edgeStates: {}, flowView: p.figure.view as SolveStep["flowView"] } : undefined);
  // a table of data (a formulation) belongs to the question screen only: the parts have the whole screen for their words
  const showFigure = atQuestion || !!figStep || (!problem.lp && !!p);

  const go = (i: number) => { setActive(i); setWhy(false); setAt(0); };
  const lastPart = active === parts.length - 1;

  const bar = "absolute inset-x-0 bottom-0 z-[61] bg-white border-t border-slate-200 px-3 pt-1.5 flex items-center gap-2";
  const barStyle = { paddingBottom: "0.5rem" };
  const circle = "w-10 h-10 shrink-0 rounded-full border border-slate-300 flex items-center justify-center text-blue-900 disabled:opacity-30 active:bg-slate-100";
  const big = "flex-1 h-10 rounded-full bg-blue-900 text-white font-medium text-sm flex items-center justify-center gap-2 active:bg-blue-800";

  return (
    <div className={`fixed inset-0 z-[60] flex flex-col ${atQuestion ? "p-2" : "bg-white"}`} style={{ ...(atQuestion ? { background: PAGE_BG } : {}), paddingTop: atQuestion ? "max(0.5rem, env(safe-area-inset-top))" : "env(safe-area-inset-top)" }}>
    <div className={`relative flex-1 min-h-0 flex flex-col bg-white ${atQuestion ? "rounded-2xl border border-slate-300 shadow-card overflow-hidden" : ""}`}>
      <div className="shrink-0 h-11 px-1 flex items-center">
        <button onClick={onHome} aria-label="Back" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100"><ChevronLeft size={24} /></button>
        <div className="flex-1 text-center text-xs font-medium text-slate-500">
          {atQuestion ? `Question · ${exam.totalMarks} mark${exam.totalMarks === 1 ? "" : "s"} · about ${exam.minutes} min` : `Part ${active + 1} of ${parts.length}`}
        </div>
        <button onClick={() => setSheet(true)} aria-label="Show the whole question" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100"><FileText size={20} /></button>
        <button onClick={onNew} aria-label="New question" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100"><RefreshCw size={20} /></button>
        <button onClick={onOptions} aria-label="Options" className="w-11 h-11 rounded-full flex items-center justify-center text-slate-600 active:bg-slate-100"><SlidersHorizontal size={20} /></button>
      </div>

      {working ? (
        <>
          <div className="shrink-0 px-4 pb-2 text-sm text-slate-900 leading-snug"><b className="mr-2">{p!.label}</b><span className="line-clamp-2"><InlineMath text={p!.prompt} /></span></div>
          {showFigure && figStep && <div className="shrink-0 relative mx-2 overflow-hidden" style={{ height: "34dvh" }}>{shown(figStep)}</div>}
          <div className="flex-1 min-h-0 relative border-t border-slate-100">
            <div className="absolute inset-0"><StepCascade steps={wSteps} idx={Math.min(at, wSteps.length - 1)} answer={hasAnswer && at >= wSteps.length ? p!.model.join("\n") : null} all={false} big /></div>
          </div>
          <div className={bar} style={barStyle}>
            <button onClick={() => setAt(Math.max(0, at - 1))} disabled={at === 0} aria-label="Previous step" className={circle}><ChevronLeft size={24} /></button>
            <button onClick={() => { if (at >= beats - 1) { setWhy(false); setAt(0); } else setAt(at + 1); }} className={big}>
              {at >= beats - 1 ? "Back to the question" : <>Step {at + 1} of {beats} <ChevronRight size={20} /></>}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-20">
            {atQuestion ? (
              <div className="pt-3 px-1"><ExamQuestionBody problem={problem} shown={shown} phone /></div>
            ) : (
              <button onClick={() => setIntroOpen(!introOpen)} className="w-full text-left py-2 border-b border-slate-100">
                <span className={`block text-sm text-slate-500 leading-snug ${introOpen ? "" : "truncate"}`}><InlineMath text={oneLine(exam.intro)} /></span>
              </button>
            )}
            {showFigure && !atQuestion && (
              <div className="relative -mx-2 mt-2" style={problem.lp ? undefined : { height: atQuestion ? "min(62dvh, 30rem)" : "44dvh" }}>{shown(figStep)}</div>
            )}
            {p && (
              <div className="pt-3">
                <div className="flex items-start gap-3">
                  <div className="text-base font-bold text-slate-900 shrink-0">{p.label}</div>
                  <div className="flex-1 text-base text-slate-900 leading-snug"><InlineMath text={p.prompt} /></div>
                  <div className="text-sm font-bold text-slate-400 shrink-0 whitespace-nowrap pt-1">[{p.marks}]</div>
                </div>
                {revealed && (
                  <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-3">
                    <div className="flex items-start gap-2">
                      <div className="flex-1 flex flex-col gap-1.5 text-base text-slate-900 leading-snug">
                        {p.onDiagram ? <div className="text-sm font-semibold text-blue-900">Shown on the diagram</div> : p.model.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}
                      </div>
                      {(wSteps.length > 0 || (p.explain?.length ?? 0) > 0) && (
                        <button onClick={() => { if (wSteps.length) { setWhy(true); setAt(0); } else setIntroOpen(false); }} aria-label="Explain this answer" className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-slate-500 active:bg-slate-100"><HelpCircle size={24} /></button>
                      )}
                    </div>
                    {wSteps.length === 0 && p.explain && (
                      <div className="text-sm text-slate-700 leading-snug flex flex-col gap-1">{p.explain.map((l, k) => <div key={k}><InlineMath text={l} /></div>)}</div>
                    )}
                    <div className="flex flex-col gap-1.5 pt-1">
                      {p.scheme.map((m, j) => (
                        <div key={j} className="flex items-start gap-2">
                          <span className="shrink-0 rounded px-1.5 py-0.5 text-xs font-bold text-white" style={{ background: CODE_TONE[m.code[0]] ?? "#475569" }}>{m.code}</span>
                          <span className="text-[13px] text-slate-600 leading-snug"><InlineMath text={m.text} /></span>
                        </div>
                      ))}
                    </div>
                    {p.practise && onPractise && <button onClick={() => onPractise(p.practise!)} className="self-start text-sm font-semibold text-blue-900 py-2">Practise this</button>}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className={bar} style={barStyle}>
            {atQuestion ? (
              <button onClick={() => go(0)} className={big}>Start {parts[0].label} <ChevronRight size={20} /></button>
            ) : (
              <>
                <button onClick={() => go(active - 1)} aria-label="Previous part" className={circle}><ChevronLeft size={20} /></button>
                <button onClick={() => setOpen((o) => o.map((v, k) => (k === active ? !v : v)))} className={big}>{revealed ? <><EyeOff size={18} /> Hide answer</> : <><Eye size={18} /> Show answer</>}</button>
                {lastPart
                  ? <button onClick={onNew} aria-label="New question" className={circle}><RefreshCw size={20} /></button>
                  : <button onClick={() => go(active + 1)} aria-label="Next part" className={circle}><ChevronRight size={20} /></button>}
              </>
            )}
          </div>
        </>
      )}
      {sheet && <ExamQuestionSheet problem={problem} shown={shown} phone onClose={() => setSheet(false)} />}
    </div>
    </div>
  );
}
