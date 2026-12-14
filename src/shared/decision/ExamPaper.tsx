import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff, ListOrdered } from "lucide-react";
import type { DecisionProblem, ExamPart, SolveStep } from "./types";
import StepCascade from "./StepCascade";
import { Zoomable } from "./ExamQuestionSheet";
import { InlineMath } from "../components/MathRenderer";

// ═════════════════════════════════════════════════════════════════════
// ExamPaper — an exam-style question set out like a page of the paper.
//
// One scrolling column, the way the question would be printed: the context, the figure at a readable size, then the parts (a), (b), (c) with their
// marks in the right-hand margin and the total at the foot. Nothing is hidden behind tabs or one-part-at-a-time: the teacher can see the whole question.
// Each part answers on its own, under itself: "Show mark scheme" opens the answer, the marks (B1, M1, A1…) and, where the answer is drawn on a figure,
// that figure with the answer filled in. "Show working" opens the step by step beside that figure, inside the same part, so nothing on the page moves.
// A new question remounts it (key = exam.id), so revealed answers reset. Nothing typed is checked or scored.
//
// This is the exam half of the Decision shell's family: DecisionShell keeps the lesson-style stepped working; the exam frame (ExamFrame.tsx) and this
// page are its exam-paper counterpart, and read the same `ExamData`.
// ═════════════════════════════════════════════════════════════════════

const CODE_TONE: Record<string, string> = { B: "#1e3a8a", M: "#7c3aed", A: "#166534", E: "#b45309", R: "#b45309" };
const marksOf = (n: number) => `[${n} mark${n === 1 ? "" : "s"}]`;
const viewStep = (view: unknown): SolveStep => ({ caption: "", edgeStates: {}, flowView: view as SolveStep["flowView"] });

/** the step a part's answer figure shows: its own view, else the step it names */
const answerStepOf = (p: ExamPart): SolveStep | undefined => p.stepView ?? (p.view ? viewStep(p.view) : undefined);

/** a figure at a readable size on the page: a table of data or tableaux sizes itself; a graph or network gets a box of its own that opens larger when pressed */
function Figure({ problem, shown, step, label, tall }: { problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; step: SolveStep | undefined; label?: string; tall?: boolean }) {
  if (problem.lp || problem.sx) return <div className="relative">{shown(step)}</div>;
  const written = !!problem.dim || !!problem.mech;
  const height = tall ? "clamp(260px, 46dvh, 460px)" : written ? "clamp(220px, 34dvh, 360px)" : "clamp(240px, 42dvh, 420px)";
  return (
    <figure className="m-0">
      <Zoomable label={label ?? "Figure"} render={() => shown(step)} boxStyle={{ height }} className="rounded-xl border border-slate-200 bg-white overflow-hidden" />
      {label && <figcaption className="mt-1.5 text-center text-xs font-medium text-slate-500">{label} · press to enlarge</figcaption>}
    </figure>
  );
}

export default function ExamPaper({ problem, shown, footer, narrow, onPractise }: {
  problem: DecisionProblem;
  shown: (st: SolveStep | undefined) => ReactNode;
  footer?: ReactNode;
  /** a tablet or phone: the working stacks under the figure instead of sitting beside it */
  narrow: boolean;
  /** "Practise this": go to the tab (and options) where this part's skill is drilled */
  onPractise?: (target: { subTool: string; options?: Record<string, string> }) => void;
}) {
  const exam = problem.exam!;
  const parts = exam.parts;
  const [open, setOpen] = useState<boolean[]>(() => parts.map(() => false));
  const [working, setWorking] = useState<Record<number, boolean>>({});
  const [at, setAt] = useState<Record<number, number>>({});   // the working step each part has reached (0-based)

  const allOpen = open.every(Boolean);
  const setAllOpen = (on: boolean) => { setOpen(parts.map(() => on)); if (!on) setWorking({}); };
  const toggle = (i: number) => { setOpen((o) => o.map((v, k) => (k === i ? !v : v))); setWorking((w) => ({ ...w, [i]: false })); };

  // two figures: the question's own is Figure 1; a part that brings another (the forced-flow questions) shows it, named, above itself
  const twoFigures = parts.some((x) => x.figure);

  const answer = (p: ExamPart, i: number) => {
    const wSteps = p.working ?? [];
    const hasModel = !p.onDiagram && p.model.length > 0;
    const beats = wSteps.length + (hasModel ? 1 : 0);
    const reach = Math.min(at[i] ?? 0, Math.max(0, beats - 1));
    const step = Math.min(reach, Math.max(0, wSteps.length - 1));
    const playing = working[i] && wSteps.length ? wSteps[step] : undefined;
    const figStep = playing ?? answerStepOf(p);
    const hasFigure = !!figStep;
    const canWork = wSteps.length > 0 || (p.explain?.length ?? 0) > 0;
    return (
      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 flex flex-col gap-4">
        <div className={`grid gap-5 ${hasFigure && !narrow ? "grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start" : "grid-cols-1"}`}>
          {hasFigure && <div className="min-w-0"><Figure problem={problem} shown={shown} step={figStep} label={p.onDiagram ? "Answer on the figure" : undefined} /></div>}
          <div className="min-w-0 flex flex-col gap-3">
            {p.onDiagram
              ? <div className="text-sm font-semibold text-blue-900">The answer is drawn on the figure{hasFigure && !narrow ? "" : " above"}.</div>
              : <div className="flex flex-col gap-1.5 text-base text-slate-900 leading-relaxed">{p.model.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}</div>}
            <div className="flex flex-col gap-1.5 border-t border-slate-200 pt-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Mark scheme</div>
              {p.scheme.map((m, j) => (
                <div key={j} className="flex items-start gap-2">
                  <span className="shrink-0 rounded px-1.5 py-0.5 text-xs font-bold text-white" style={{ background: CODE_TONE[m.code[0]] ?? "#475569" }}>{m.code}</span>
                  <span className="text-sm text-slate-700 leading-snug"><InlineMath text={m.text} /></span>
                </div>
              ))}
            </div>
            {(canWork || (p.practise && onPractise)) && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1">
                {canWork && wSteps.length > 0 && (
                  <button onClick={() => { setWorking((w) => ({ ...w, [i]: !w[i] })); setAt((a) => ({ ...a, [i]: 0 })); }} aria-pressed={!!working[i]}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-blue-900 hover:underline"><ListOrdered size={17} /> {working[i] ? "Hide working" : "Show working"}</button>
                )}
                {p.practise && onPractise && <button onClick={() => onPractise(p.practise!)} className="min-h-[40px] text-sm font-semibold text-blue-900 hover:underline">Practise this</button>}
              </div>
            )}
            {wSteps.length === 0 && p.explain && p.explain.length > 0 && (
              <div className="rounded-lg border border-blue-200 bg-white px-4 py-3 flex flex-col gap-1 text-sm text-slate-800 leading-snug">
                {p.explain.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}
              </div>
            )}
          </div>
        </div>
        {working[i] && wSteps.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col">
            <div className="px-5 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Working</div>
            <div className="relative" style={{ height: narrow ? "46dvh" : "clamp(220px, 34dvh, 340px)" }}>
              <div className="absolute inset-0">
                <StepCascade steps={wSteps} idx={step} answer={hasModel && reach >= wSteps.length ? p.model.join("\n") : null} all={false} big />
              </div>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center gap-3">
              <button onClick={() => setAt((a) => ({ ...a, [i]: Math.max(0, reach - 1) }))} disabled={reach === 0} aria-label="Previous step"
                className="w-11 h-11 shrink-0 rounded-xl border border-slate-300 bg-white flex items-center justify-center text-blue-900 disabled:opacity-30"><ChevronLeft size={20} /></button>
              <span className="flex-1 text-center text-sm font-semibold text-slate-600">Step {reach + 1} of {beats}</span>
              <button onClick={() => setAt((a) => ({ ...a, [i]: Math.min(beats - 1, reach + 1) }))} disabled={reach >= beats - 1} aria-label="Next step"
                className="w-11 h-11 shrink-0 rounded-xl bg-blue-900 text-white flex items-center justify-center disabled:opacity-30"><ChevronRight size={20} /></button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <article className="mx-auto w-full max-w-[860px] px-4 sm:px-8 py-6 sm:py-8" aria-label="Exam question">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-slate-200 pb-3">
        <div className="text-sm font-semibold text-slate-800">Question <span className="font-normal text-slate-500">· {exam.totalMarks} mark{exam.totalMarks === 1 ? "" : "s"} · about {exam.minutes} min</span></div>
        <button onClick={() => setAllOpen(!allOpen)} className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-blue-900 hover:underline">
          {allOpen ? <EyeOff size={16} /> : <Eye size={16} />} {allOpen ? "Hide all mark schemes" : "Show all mark schemes"}
        </button>
      </header>

      <div className="mt-5 text-lg text-slate-900 leading-relaxed">
        {exam.intro.split("\n").map((ln, i) => <p key={i} className={ln.startsWith("$") ? "pl-6" : ""}><InlineMath text={ln} /></p>)}
      </div>

      <div className="mt-5">
        <Figure problem={problem} shown={shown} step={undefined} label={twoFigures ? "Figure 1" : undefined} tall />
        {footer && <div className="mt-2 flex justify-center">{footer}</div>}
      </div>

      <div className="mt-6 flex flex-col">
        {parts.map((p, i) => (
          <section key={i} className="border-t border-slate-200 py-5">
            {p.figure && p.figure.label !== parts[i - 1]?.figure?.label && (
              <div className="mb-4"><Figure problem={problem} shown={shown} step={viewStep(p.figure.view)} label={p.figure.label} /></div>
            )}
            <div className="flex items-start gap-4">
              <div className="w-8 shrink-0 text-lg font-semibold text-slate-900">{p.label}</div>
              <div className="flex-1 min-w-0 text-lg text-slate-900 leading-relaxed"><InlineMath text={p.prompt} /></div>
              <div className="shrink-0 whitespace-nowrap pt-1 text-sm font-medium text-slate-500">{marksOf(p.marks)}</div>
            </div>
            <div className="pl-12">
              <button onClick={() => toggle(i)} aria-expanded={open[i]}
                className={`mt-3 inline-flex items-center gap-2 rounded-lg px-4 min-h-[40px] text-sm font-semibold border transition-colors ${open[i] ? "bg-white border-slate-300 text-slate-700 hover:bg-slate-50" : "bg-blue-900 border-blue-900 text-white hover:bg-blue-800"}`}>
                {open[i] ? <EyeOff size={16} /> : <Eye size={16} />} {open[i] ? "Hide mark scheme" : "Show mark scheme"}
              </button>
              {open[i] && answer(p, i)}
            </div>
          </section>
        ))}
        <div className="border-t border-slate-300 pt-3 text-right text-sm font-medium text-slate-600">Total for question: {exam.totalMarks} mark{exam.totalMarks === 1 ? "" : "s"}</div>
      </div>
    </article>
  );
}
