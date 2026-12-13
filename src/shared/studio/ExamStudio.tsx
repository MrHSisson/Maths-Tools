import { useState, type ReactNode } from "react";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Clock, Eye, EyeOff, ListOrdered, RefreshCw } from "lucide-react";
import type { DecisionProblem, ExamPart, SolveStep } from "../decision/types";
import StepCascade from "../decision/StepCascade";
import { InlineMath } from "../components/MathRenderer";

// ═════════════════════════════════════════════════════════════════════
// ExamStudio — a template for an exam-style question, designed on its own (not inside DecisionShell).
//
//   Way in   `StudioMenu`: one friendly screen — big topic tiles and a level — instead of tabs, pills and a control card on the question page.
//   Stage    `StudioQuestion`: no header bar, no footer bar. The problem and its figure are the hero on the left (raised, with room around it); the parts are a rail
//            of cards on the right, each with its own colour, its marks, and one clear "Reveal" that opens the answer, the mark scheme and the working in place.
//            The only things that float are two small pills at the top corners and one round "New question" button; they sit over the page, they are not bars.
//
// It is presentational: it is given a `DecisionProblem` (with `.exam`) and a `shown(step)` that draws the figure, so any exam generator can use it.
// ═════════════════════════════════════════════════════════════════════

const ACCENTS = [
  { name: "indigo", dot: "bg-indigo-600", soft: "bg-indigo-50", ring: "ring-indigo-200", text: "text-indigo-700", btn: "bg-indigo-600 hover:bg-indigo-700", edge: "border-indigo-400" },
  { name: "teal", dot: "bg-teal-600", soft: "bg-teal-50", ring: "ring-teal-200", text: "text-teal-700", btn: "bg-teal-600 hover:bg-teal-700", edge: "border-teal-400" },
  { name: "amber", dot: "bg-amber-500", soft: "bg-amber-50", ring: "ring-amber-200", text: "text-amber-700", btn: "bg-amber-500 hover:bg-amber-600", edge: "border-amber-400" },
  { name: "rose", dot: "bg-rose-600", soft: "bg-rose-50", ring: "ring-rose-200", text: "text-rose-700", btn: "bg-rose-600 hover:bg-rose-700", edge: "border-rose-400" },
  { name: "violet", dot: "bg-violet-600", soft: "bg-violet-50", ring: "ring-violet-200", text: "text-violet-700", btn: "bg-violet-600 hover:bg-violet-700", edge: "border-violet-400" },
];
const CODE_TONE: Record<string, string> = { B: "#1e3a8a", M: "#7c3aed", A: "#166534", E: "#b45309", R: "#b45309" };
const PAGE = "min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 text-slate-900";
const viewStep = (view: unknown): SolveStep => ({ caption: "", edgeStates: {}, flowView: view as SolveStep["flowView"] });
const answerStepOf = (p: ExamPart): SolveStep | undefined => p.stepView ?? (p.view ? viewStep(p.view) : undefined);

/** a pill that floats over the page (not a bar) */
const FLOAT = "rounded-full bg-white/90 backdrop-blur shadow-md ring-1 ring-slate-200";

// ── Way in ─────────────────────────────────────────────────────────────────────────────────────
export interface StudioTopic { key: string; label: string; blurb: string; icon: ReactNode }

export function StudioMenu({ eyebrow, title, topics, levels, level, onLevel, onStart, onBack }: {
  eyebrow: string; title: string; topics: StudioTopic[];
  levels: { label: string; hint: string }[]; level: number; onLevel: (n: number) => void;
  onStart: (topic: string) => void; onBack?: () => void;
}) {
  return (
    <div className={PAGE}>
      {onBack && <button onClick={onBack} className={`${FLOAT} fixed left-4 top-4 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-white`}><ArrowLeft size={16} /> Back</button>}
      <main className="mx-auto max-w-5xl px-4 pt-14 pb-12">
        <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{eyebrow}</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 max-w-xl text-sm text-slate-500">Choose the kind of question. You get a full exam question with marks, a mark scheme and the working, all in one place.</p>

        <div className="mt-5 inline-flex rounded-full bg-slate-200/70 p-1">
          {levels.map((l, i) => (
            <button key={l.label} onClick={() => onLevel(i + 1)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${level === i + 1 ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>{l.label}</button>
          ))}
        </div>
        <div className="mt-2 text-sm text-slate-500">{levels[level - 1]?.hint}</div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((t, i) => {
            const a = ACCENTS[i % ACCENTS.length];
            return (
              <button key={t.key} onClick={() => onStart(t.key)}
                className="group text-left rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${a.soft} ${a.text}`}>{t.icon}</div>
                <div className="mt-3 text-base font-semibold tracking-tight">{t.label}</div>
                <div className="mt-1 text-sm text-slate-500 leading-snug">{t.blurb}</div>
                <div className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${a.text}`}>Start <ChevronRight size={16} className="transition group-hover:translate-x-1" /></div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

// ── The figure, at a readable size ──────────────────────────────────────────────────────────────
function Figure({ problem, shown, step, height = 380 }: { problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; step: SolveStep | undefined; height?: number }) {
  if (problem.lp || problem.sx) return <div className="relative">{shown(step)}</div>;
  return <div className="relative w-full" style={{ height }}>{shown(step)}</div>;
}

// ── The question ───────────────────────────────────────────────────────────────────────────────
export function StudioQuestion({ problem, shown, eyebrow, onNew, onMenu, level, levelCount, onLevel }: {
  problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; eyebrow: string;
  onNew: () => void; onMenu: () => void; level: number; levelCount: number; onLevel: (n: number) => void;
}) {
  const exam = problem.exam!;
  const parts = exam.parts;
  const [open, setOpen] = useState<boolean[]>(() => parts.map(() => false));
  const [working, setWorking] = useState<Record<number, boolean>>({});
  const [at, setAt] = useState<Record<number, number>>({});
  const revealed = open.filter(Boolean).length;
  const toggle = (i: number) => { setOpen((o) => o.map((v, k) => (k === i ? !v : v))); setWorking((w) => ({ ...w, [i]: false })); };
  const allOpen = revealed === parts.length;

  const card = (p: ExamPart, i: number) => {
    const a = ACCENTS[i % ACCENTS.length];
    const wSteps = p.working ?? [];
    const hasModel = !p.onDiagram && p.model.length > 0;
    const beats = wSteps.length + (hasModel ? 1 : 0);
    const reach = Math.min(at[i] ?? 0, Math.max(0, beats - 1));
    const step = Math.min(reach, Math.max(0, wSteps.length - 1));
    const playing = working[i] && wSteps.length ? wSteps[step] : undefined;
    const figStep = playing ?? answerStepOf(p);
    return (
      <li key={i}>
        <div className={`rounded-xl bg-white shadow-sm ring-1 transition ${open[i] ? a.ring : "ring-slate-200"}`}>
          <div className="flex items-start gap-3 px-4 pt-3 pb-2">
            <span className={`shrink-0 text-sm font-semibold ${open[i] ? a.text : "text-slate-400"} pt-0.5`}>{open[i] ? <Check size={16} /> : p.label}</span>
            <div className="flex-1 min-w-0 text-base leading-relaxed text-slate-900"><InlineMath text={p.prompt} /></div>
            <span className="shrink-0 text-xs font-medium text-slate-400 pt-1">[{p.marks}]</span>
          </div>
          <div className="px-4 pb-3 pl-10">
            <button onClick={() => toggle(i)} aria-expanded={open[i]}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 h-8 text-xs font-semibold transition ${open[i] ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : `${a.btn} text-white`}`}>
              {open[i] ? <EyeOff size={14} /> : <Eye size={14} />} {open[i] ? "Hide answer" : "Reveal answer"}
            </button>
          </div>
          {/* the answer opens in place */}
          <div style={{ display: "grid", gridTemplateRows: open[i] ? "1fr" : "0fr", transition: "grid-template-rows .35s ease" }}>
            <div className="overflow-hidden">
              <div className={`mx-2 mb-2 rounded-lg ${a.soft} p-3 flex flex-col gap-3`}>
                {figStep && <div className="rounded-xl bg-white p-2 shadow-sm"><Figure problem={problem} shown={shown} step={figStep} height={240} /></div>}
                {p.onDiagram
                  ? <div className={`text-sm font-semibold ${a.text}`}>The answer is drawn on the figure.</div>
                  : <div className="flex flex-col gap-1 text-base leading-relaxed">{p.model.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}</div>}
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">Mark scheme</div>
                  {p.scheme.map((m, j) => (
                    <div key={j} className="flex items-start gap-3 rounded-lg bg-white px-2.5 py-1.5">
                      <span className="mt-0.5 shrink-0 rounded-md px-2 py-0.5 text-xs font-bold text-white" style={{ background: CODE_TONE[m.code[0]] ?? "#475569" }}>{m.code}</span>
                      <span className="text-sm text-slate-700 leading-snug"><InlineMath text={m.text} /></span>
                    </div>
                  ))}
                </div>
                {wSteps.length > 0 && (
                  <button onClick={() => { setWorking((w) => ({ ...w, [i]: !w[i] })); setAt((x) => ({ ...x, [i]: 0 })); }} className={`self-start inline-flex items-center gap-2 text-sm font-semibold ${a.text} hover:underline`}>
                    <ListOrdered size={16} /> {working[i] ? "Hide the working" : "Show the working, step by step"}
                  </button>
                )}
                {working[i] && wSteps.length > 0 && (
                  <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                    <div className="relative h-[240px]"><div className="absolute inset-0">
                      <StepCascade steps={wSteps} idx={step} answer={hasModel && reach >= wSteps.length ? p.model.join("\n") : null} all={false} big />
                    </div></div>
                    <div className="flex items-center gap-3 border-t border-slate-100 px-2.5 py-1.5">
                      <button onClick={() => setAt((x) => ({ ...x, [i]: Math.max(0, reach - 1) }))} disabled={reach === 0} aria-label="Previous step" className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-700 disabled:opacity-30"><ChevronLeft size={16} /></button>
                      <div className="flex-1 text-center text-sm font-semibold text-slate-500">Step {reach + 1} of {beats}</div>
                      <button onClick={() => setAt((x) => ({ ...x, [i]: Math.min(beats - 1, reach + 1) }))} disabled={reach >= beats - 1} aria-label="Next step" className={`flex h-8 w-8 items-center justify-center rounded-full text-white disabled:opacity-30 ${a.dot}`}><ChevronRight size={16} /></button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </li>
    );
  };

  return (
    <div className={PAGE}>
      {/* two small pills float over the page: back to the menu, and the level */}
      <button onClick={onMenu} className={`${FLOAT} fixed left-4 top-4 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-white`}><ArrowLeft size={16} /> Topics</button>

      <main className="mx-auto max-w-[1600px] px-4 pt-14 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{eyebrow}</div>
            <h1 className="text-2xl font-semibold tracking-tight">Exam question</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {levelCount > 1 && (
              <div className="inline-flex rounded-full bg-slate-200/70 p-1">
                {Array.from({ length: levelCount }, (_, i) => (
                  <button key={i} onClick={() => onLevel(i + 1)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${level === i + 1 ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>Level {i + 1}</button>
                ))}
              </div>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500"><Clock size={14} /> about {exam.minutes} min · {exam.totalMarks} marks</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr] items-start">
          {/* the hero: the problem and its figure */}
          <section className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-4">
            <div className="text-base leading-relaxed text-slate-900">
              {exam.intro.split("\n").map((ln, i) => <p key={i} className={ln.startsWith("$") ? "pl-4" : ""}><InlineMath text={ln} /></p>)}
            </div>
            <div className="mt-3 rounded-lg bg-slate-50 p-2 ring-1 ring-slate-100" style={{ backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
              <div className="rounded-xl bg-white/90 p-2"><Figure problem={problem} shown={shown} step={undefined} /></div>
            </div>
          </section>

          {/* the parts */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">{revealed === 0 ? "Work through the parts, then reveal each answer." : `${revealed} of ${parts.length} revealed`}</div>
              <button onClick={() => { setOpen(parts.map(() => !allOpen)); setWorking({}); }} className="text-xs font-semibold text-indigo-700 hover:underline">{allOpen ? "Hide all" : "Reveal all"}</button>
            </div>
            <ol className="flex flex-col gap-2.5">{parts.map(card)}</ol>
          </section>
        </div>
      </main>

      {/* the one thing that follows you: a round button, not a bar */}
      <button onClick={onNew} className="fixed bottom-4 right-4 sm:right-16 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 transition hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0">
        <RefreshCw size={16} /> New question
      </button>
    </div>
  );
}

