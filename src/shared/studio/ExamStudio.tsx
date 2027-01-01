import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Check, Clock, Eye, EyeOff, ListOrdered, MoreHorizontal, RefreshCw } from "lucide-react";
import type { DecisionProblem, ExamPart, SolveStep } from "../decision/types";
import { InlineMath } from "../components/MathRenderer";
import { Figure, FigurePanel } from "./figure";
import { ProjectButton, ProjectCard } from "./ProjectCard";
import QuestionText from "../decision/QuestionText";
import WorkingPopup from "./WorkingPopup";
import PanelStrip from "./PanelStrip";
import { DesignSwitch } from "../components/DesignSwitch";

// ═════════════════════════════════════════════════════════════════════
// ExamStudio — a template for an exam-style question, designed on its own (not inside DecisionShell).
//
//   Way in   `StudioMenu`: a plain list of question types, with one AS / A-level switch above it.
//   Stage    `StudioQuestion`: no header bar, no footer bar. The problem and its figure are the hero on the left (raised, with room around it); the parts are a rail
//            of cards on the right, each with its own colour, its marks, and one clear "Reveal" that opens the answer, the mark scheme and the working in place.
//            The only things that float are two small pills at the top corners and one round "New question" button; they sit over the page, they are not bars.
//
// It is presentational: it is given a `DecisionProblem` (with `.exam`) and a `shown(step)` that draws the figure, so any exam generator can use it.
// ═════════════════════════════════════════════════════════════════════

// one accent for everything: colour is not used to tell the parts apart
const A = { soft: "bg-indigo-50/70", ring: "ring-indigo-200", text: "text-indigo-700" };
const PAGE = "min-h-screen bg-gradient-to-b from-slate-100 to-slate-200/70 text-slate-900";
const viewStep = (view: unknown): SolveStep => ({ caption: "", edgeStates: {}, flowView: view as SolveStep["flowView"] });
const answerStepOf = (p: ExamPart): SolveStep | undefined => p.stepView ?? (p.view ? viewStep(p.view) : undefined);
/** a question that gives two figures: the one a part is about is named on the part (`figure`); a part with none is about the question's own figure */
const MAIN_FIGURE = "Figure 1";
const figureOf = (p: ExamPart): string => p.figure?.label ?? MAIN_FIGURE;

// ── Way in ─────────────────────────────────────────────────────────────────────────────────────
export interface StudioTopic { key: string; label: string; blurb: string; /** a heading the tile sits under (the tool's chooser groups) */ group?: string }

/** a plain list of question types and one AS / A-level switch above it; tapping a row starts that question at the chosen level */
export function StudioMenu({ eyebrow, title, topics, levels, level, onLevel, onStart, onBack, backLabel = "Home" }: {
  eyebrow: string; title: string; topics: StudioTopic[];
  levels: { label: string; hint: string }[]; level: number; onLevel: (n: number) => void;
  onStart: (topic: string) => void; onBack?: () => void; backLabel?: string;
}) {
  return (
    <div className={PAGE}>
      <main className="mx-auto max-w-4xl px-4 pt-6 pb-12">
        {onBack && <button onClick={onBack} className="text-xs font-medium text-slate-500 hover:text-slate-800">‹ {backLabel}</button>}
        <div className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-400">{eyebrow}</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
        {levels.length > 1 && <div className="mt-5 inline-flex rounded-full bg-slate-200/70 p-1">
          {levels.map((l, i) => (
            <button key={l.label} onClick={() => onLevel(i + 1)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${level === i + 1 ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>{l.label}</button>
          ))}
        </div>}
        {levels.length > 1 && <div className="mt-1.5 text-xs text-slate-500">{levels[level - 1]?.hint}</div>}
        {topics.filter((t, i) => (t.group ?? "") !== (topics[i - 1]?.group ?? "") || i === 0).map((first) => {
          const list = topics.filter((t) => (t.group ?? "") === (first.group ?? ""));
          return (
            <section key={first.group ?? ""}>
              {first.group && <h2 className="mt-7 text-xs font-semibold uppercase tracking-widest text-slate-400">{first.group}</h2>}
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {list.map((t) => (
                  <button key={t.key} onClick={() => onStart(t.key)}
                    className="group text-left rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-100">
                    <div className="text-lg font-semibold tracking-tight">{t.label}</div>
                    <div className="mt-1 text-sm text-slate-500 leading-snug">{t.blurb}</div>
                    <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700">Start <span className="transition group-hover:translate-x-1" aria-hidden>›</span></div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
        <div className="mt-10 max-w-[12rem]"><DesignSwitch compact /></div>
      </main>
    </div>
  );
}

/** the quiet "⋯" beside the title: Copy link and Print, and anything a tool adds later */
export function MoreMenu({ onShare, onPrint, children }: { onShare?: () => void; onPrint?: (what: "both" | "questions" | "answers") => void; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const item = "px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50";
  return (
    <span className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="More" className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><MoreHorizontal size={18} /></button>
      {open && (
        <>
          <span className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden />
          <span className="absolute right-0 top-9 z-40 flex w-52 flex-col overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-slate-200">
            <span className="contents" onClick={() => setOpen(false)}>{children}</span>
            <span className="mb-1 border-b border-slate-100 px-3 pb-2 pt-1"><DesignSwitch compact /></span>
            {onShare && <button onClick={() => { onShare(); setCopied(true); window.setTimeout(() => { setCopied(false); setOpen(false); }, 900); }} className={item}>{copied ? "Link copied" : "Copy link"}</button>}
            {onPrint && (
              <>
                <span className="mt-1 border-t border-slate-100 px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Print</span>
                {([["both", "Paper and mark scheme"], ["questions", "Question paper"], ["answers", "Mark scheme"]] as const).map(([k, label]) => (
                  <button key={k} onClick={() => { setOpen(false); onPrint(k); }} className={item}>{label}</button>
                ))}
              </>
            )}
          </span>
        </>
      )}
    </span>
  );
}

/** the question's opening: each line of it laid out as short paragraphs (one limit or fact each, the task on its own), and a line of working-out (starting with $) set in from the edge */
function IntroLines({ text, spaced, roomy }: { text: string; spaced?: boolean; roomy?: boolean }) {
  return <>{text.split("\n").map((ln, i) => ln.startsWith("$")
    ? <p key={i} className={`pl-4 ${spaced ? "mb-2" : ""}`}><InlineMath text={ln} /></p>
    : <div key={i} className={spaced ? "mb-2" : ""}><QuestionText prompt={ln} size={roomy ? "leading-relaxed" : ""} compact={!roomy} flat /></div>)}</>;
}

/** a window wide enough for the one-window stage (a laptop, a tablet held landscape): the real width, whatever "View as" says */
const useWide = (): boolean => {
  const [w, setW] = useState(() => typeof window !== "undefined" && window.innerWidth >= 1024);
  useEffect(() => { const on = () => setW(window.innerWidth >= 1024); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  return w;
};

// ── The question ───────────────────────────────────────────────────────────────────────────────
export function StudioQuestion({ problem, shown, eyebrow, onNew, onMenu, condense, onPrint, onShare, practiseHref }: {
  problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; eyebrow: string;
  onNew: () => void; onMenu: () => void;
  /** folds a part's working into its key steps; the pop-up then offers "Every step" to play the full working */
  condense?: (steps: SolveStep[]) => SolveStep[];
  /** print this question: the paper, the mark scheme, or both */
  onPrint?: (what: "both" | "questions" | "answers") => void;
  /** copy a link that rebuilds exactly this question */
  onShare?: () => void;
  /** where "Practise this" under a part goes (the skill page for that part's skill), or null when there is not one yet */
  practiseHref?: (target: { subTool: string; options?: Record<string, string>; tool?: string }) => string | null;
}) {
  const exam = problem.exam!;
  const parts = exam.parts;
  const [open, setOpen] = useState<boolean[]>(() => parts.map(() => false));
  const [working, setWorking] = useState<Record<number, boolean>>({});
  const [every, setEvery] = useState(false);
  const [projected, setProjected] = useState(false);
  const wide = useWide();
  const [sel, setSel] = useState(0);
  // the figures of the question, one page each of a carousel: Figure 1 is on show when the question opens, a part's own figure (a second network, a table) only when its button, a dot or an arrow turns to it
  const figures: { key: string; step: SolveStep | undefined }[] = [{ key: MAIN_FIGURE, step: undefined }];
  parts.forEach((q) => { if (q.figure && !figures.some((f) => f.key === q.figure!.label)) figures.push({ key: q.figure.label, step: viewStep(q.figure.view) }); });
  const manyFigures = figures.length > 1;
  // a question with no picture (a formulation with no table of data) gets no empty picture box: the question takes the whole card
  const figBox = useRef<HTMLDivElement>(null);
  const [hasFig, setHasFig] = useState(true);
  useLayoutEffect(() => { const el = figBox.current; if (manyFigures) setHasFig(true); else if (el) setHasFig(el.querySelector("svg, table, img, canvas") !== null || (el.textContent ?? "").trim().length > 0); }, [problem, sel, open, wide, manyFigures]);
  const revealed = open.filter(Boolean).length;
  const [turn, setTurn] = useState({ key: MAIN_FIGURE, n: 0 });
  const showFigure = (key: string) => setTurn((t) => ({ key, n: t.n + 1 }));
  // a revealed answer is drawn on its own part's figure, so the carousel turns to it (the one time it moves without a press)
  const toggle = (i: number) => {
    if (!open[i] && manyFigures && (parts[i].onDiagram || answerStepOf(parts[i]))) showFigure(figureOf(parts[i]));
    setOpen((o) => o.map((v, k) => (k === i ? !v : v))); setWorking((w) => ({ ...w, [i]: false }));
  };
  /** the part's figure button: only when the question has more than one figure; it turns the carousel to the figure the part is about */
  const figureButton = (q: ExamPart) => manyFigures ? (
    <button onClick={() => showFigure(figureOf(q))} className="ml-2 inline-flex h-7 items-center rounded-full border border-indigo-600 bg-indigo-50 px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-100">{figureOf(q)}</button>
  ) : null;
  /** the figures as a carousel; `step` is the answer drawn on the part on show, if any */
  const figureStrip = (onShow: ExamPart | undefined, answer: SolveStep | undefined) => (
    <PanelStrip active={turn.key} activeToken={String(turn.n)}
      panels={figures.map((f) => ({ key: f.key, title: f.key, body: <div className="relative h-full w-full"><div className="absolute inset-0 overflow-auto p-1" style={problem.gx || problem.sx ? undefined : { zoom: 0.8 }}>{shown(onShow && answer && figureOf(onShow) === f.key ? answer : f.step)}</div></div> }))} />
  );
  const allOpen = revealed === parts.length;

const practise = (p: ExamPart) => { const h = p.practise && practiseHref ? practiseHref(p.practise) : null; return h ? <a href={h} className="text-xs font-semibold text-indigo-700 hover:underline">Practise this</a> : null; };
  const card = (p: ExamPart, i: number) => {
    const a = A;
    const rawSteps = p.working ?? [];
    const wSteps = condense && !every ? condense(rawSteps) : rawSteps;
    const hasModel = !p.onDiagram && p.model.length > 0;
    const figStep = answerStepOf(p);
    return (
      <li key={i}>
        <div className={`rounded-2xl bg-white shadow-md shadow-slate-200/70 ring-1 transition ${open[i] ? `${a.ring} shadow-lg shadow-indigo-100/70` : "ring-slate-200"}`}>
          <div className="flex items-start gap-3 px-5 pt-4 pb-2.5">
            <span className={`shrink-0 text-sm font-semibold ${open[i] ? a.text : "text-slate-400"} pt-0.5`}>{open[i] ? <Check size={16} /> : p.label}</span>
            <div className="flex-1 min-w-0 text-[17px] leading-relaxed text-slate-900"><InlineMath text={p.prompt} /></div>
            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-500">{p.marks} {p.marks === 1 ? "mark" : "marks"}</span>
          </div>
          <div className="px-5 pb-4 pl-12">
            <button onClick={() => toggle(i)} aria-expanded={open[i]}
              className={`inline-flex items-center gap-2 rounded-full px-4 h-9 text-sm font-semibold transition ${open[i] ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-indigo-600 text-white shadow shadow-indigo-200 hover:bg-indigo-700"}`}>
              {open[i] ? <EyeOff size={16} /> : <Eye size={16} />} {open[i] ? "Hide answer" : "Reveal answer"}
            </button>
            {figureButton(p)}
          </div>
          {/* the answer opens in place */}
          <div style={{ display: "grid", gridTemplateRows: open[i] ? "1fr" : "0fr", transition: "grid-template-rows .35s ease" }}>
            <div className="overflow-hidden">
              <div className={`mx-3 mb-3 rounded-xl ${a.soft} p-4 flex flex-col gap-3.5`}>
                {figStep && <div className="rounded-xl bg-white p-2 shadow-sm"><Figure problem={problem} shown={shown} step={figStep} height={240} /></div>}
                {p.onDiagram
                  ? <div className={`text-sm font-semibold ${a.text}`}>The answer is drawn on the figure.</div>
                  : <div className="flex flex-col gap-1 text-base leading-relaxed">{p.model.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}</div>}
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">Mark scheme</div>
                  {p.scheme.map((m, j) => (
                    <div key={j} className="flex items-start gap-3 rounded-lg bg-white px-3 py-2 shadow-sm">
                      <span className="mt-0.5 shrink-0 rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-700">{m.code}</span>
                      <span className="text-sm text-slate-700 leading-snug"><InlineMath text={m.text} /></span>
                    </div>
                  ))}
                </div>
                {wSteps.length > 0 && (
                  <button onClick={() => setWorking((w) => ({ ...w, [i]: !w[i] }))} className={`self-start inline-flex items-center gap-1.5 text-xs font-semibold ${a.text} hover:underline`}>
                    <ListOrdered size={14} /> {working[i] ? "Hide the working" : "Show the working"}
                  </button>
                )}
                {open[i] && practise(p)}
                {working[i] && wSteps.length > 0 && (
                  <WorkingPopup key={String(every)} problem={problem} shown={shown} title={`Working · part ${p.label.replace(/[()]/g, "")}`} prompt={p.prompt} steps={wSteps} model={hasModel ? p.model : null}
                    onClose={() => setWorking((w) => ({ ...w, [i]: false }))}
                    toggle={condense && rawSteps.length !== condense(rawSteps).length ? { every, onToggle: () => setEvery((e) => !e) } : undefined} />
                )}
              </div>
            </div>
          </div>
        </div>
      </li>
    );
  };

  // ── the one-window stage (laptop, tablet landscape): nothing scrolls the page. The question and its figure fill the left; the parts are tabs on the right, one at a time, and a revealed
  //    answer that is drawn on the figure shows on the LEFT figure itself, so it never needs a second picture below.
  if (wide) {
    const p = parts[sel];
    const rawSteps = p.working ?? [];
    const wSteps = condense && !every ? condense(rawSteps) : rawSteps;
    const hasModel = !p.onDiagram && p.model.length > 0;
    const figStep = answerStepOf(p);
    const canFold = !!condense && rawSteps.length !== condense(rawSteps).length;
    return (
      <div className={`${PAGE} flex h-screen flex-col overflow-hidden`}>
        <header className="mx-auto flex w-full max-w-[1800px] shrink-0 items-center gap-4 px-4 pb-2 pt-3">
          <button onClick={onMenu} className="text-xs font-medium text-slate-500 hover:text-slate-800">‹ Topics</button>
          <div className="flex items-baseline gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">{eyebrow}</span>
            <h1 className="text-lg font-semibold tracking-tight">Exam question</h1>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-slate-600"><Clock size={14} /> about {exam.minutes} min · {exam.totalMarks} {exam.totalMarks === 1 ? "mark" : "marks"}</span>
          {(onShare || onPrint) && <MoreMenu onShare={onShare} onPrint={onPrint} />}
          <button onClick={onNew} className="inline-flex h-9 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow shadow-indigo-300/60 hover:bg-indigo-700"><RefreshCw size={16} /> New question</button>
        </header>

        <main className="mx-auto grid min-h-0 w-full max-w-[1800px] flex-1 grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-4 px-4 pb-4">
          <section className="relative flex min-h-0 flex-col rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
            <ProjectButton onClick={() => setProjected(true)} />
            <div className={`shrink-0 overflow-y-auto pr-10 leading-relaxed text-slate-900 ${hasFig ? "max-h-[38%] text-base" : "min-h-0 text-lg xl:text-xl"}`}>
              <IntroLines text={exam.intro} roomy={!hasFig} />
            </div>
            {/* the figure fits its box (nothing scrolls): the graph is scaled to the space left under the question */}
            <div className={hasFig ? "relative mt-3 min-h-0 flex-1 rounded-xl bg-slate-50 ring-1 ring-slate-200" : "hidden"}>
              {manyFigures
                ? figureStrip(open[sel] ? p : undefined, open[sel] ? figStep : undefined)
                : <div ref={figBox} className="absolute inset-0 overflow-auto p-1" style={problem.gx || problem.sx ? undefined : { zoom: 0.8 }}>{shown(open[sel] ? figStep : undefined)}</div>}
            </div>
            {open[sel] && figStep && <div className="mt-2 text-xs font-semibold text-indigo-700">Part {p.label.replace(/[()]/g, "")}: the answer is shown on the figure.</div>}
          </section>

          <section className="flex min-h-0 flex-col gap-3">
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {parts.map((q, i) => (
                <button key={i} onClick={() => setSel(i)} aria-pressed={sel === i}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ring-1 transition ${sel === i ? "bg-indigo-600 text-white ring-indigo-600 shadow" : "bg-white text-slate-700 ring-slate-300 hover:bg-slate-50"}`}>
                  {open[i] && <Check size={14} />}{q.label}
                </button>
              ))}
              <button onClick={() => { setOpen(parts.map(() => !allOpen)); setWorking({}); }} className="ml-auto text-xs font-semibold text-indigo-700 hover:underline">{allOpen ? "Hide all" : "Reveal all"}</button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1 text-xl leading-snug text-slate-900"><InlineMath text={p.prompt} /></div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{p.marks} {p.marks === 1 ? "mark" : "marks"}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => toggle(sel)} aria-expanded={open[sel]}
                  className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${open[sel] ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-indigo-600 text-white shadow shadow-indigo-200 hover:bg-indigo-700"}`}>
                  {open[sel] ? <EyeOff size={16} /> : <Eye size={16} />} {open[sel] ? "Hide answer" : "Reveal answer"}
                </button>
                {wSteps.length > 0 && <button onClick={() => setWorking((w) => ({ ...w, [sel]: true }))} className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"><ListOrdered size={16} /> Show the working</button>}
                {figureButton(p)}
                {open[sel] && practise(parts[sel])}
              </div>
              {open[sel] && (
                <div className={`rounded-xl ${A.soft} p-4 ring-1 ${A.ring} flex flex-col gap-3`}>
                  {p.onDiagram
                    ? <div className={`text-sm font-semibold ${A.text}`}>The answer is drawn on the figure.</div>
                    : <div className="flex flex-col gap-1 text-lg leading-relaxed">{p.model.map((l, k) => <div key={k} style={{ whiteSpace: "pre-line" }}><InlineMath text={l} /></div>)}</div>}
                  <div className="flex flex-col gap-1.5">
                    <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Mark scheme</div>
                    {p.scheme.map((m, j) => (
                      <div key={j} className="flex items-start gap-2.5 rounded-lg bg-white px-3 py-1.5 shadow-sm">
                        <span className="mt-0.5 shrink-0 rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-700">{m.code}</span>
                        <span className="text-sm leading-snug text-slate-700"><InlineMath text={m.text} /></span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>

        {projected && <ProjectCard label="Exam question" onClose={() => setProjected(false)} wide={!(problem.lp || problem.sx || problem.gx)}
          textLength={exam.intro.length + parts.reduce((n, q) => n + q.prompt.length, 0)}
          intro={<>
            <IntroLines text={exam.intro} spaced />
            <ol className="mt-3 flex flex-col gap-1.5 font-medium">
              {parts.map((q, i) => <li key={i} className="flex items-baseline gap-3"><span className="shrink-0 font-semibold text-indigo-700">{q.label}</span><span className="min-w-0 flex-1"><InlineMath text={q.prompt} /></span><span className="shrink-0 text-[0.6em] font-semibold text-slate-400">[{q.marks}]</span></li>)}
            </ol>
          </>}
          figure={problem.gx ? <div className="absolute inset-0">{shown(undefined)}</div> : <Figure problem={problem} shown={shown} step={undefined} />} />}
        {working[sel] && wSteps.length > 0 && (
          <WorkingPopup key={String(every)} problem={problem} shown={shown} title={`Working · part ${p.label.replace(/[()]/g, "")}`} prompt={p.prompt} steps={wSteps} model={hasModel ? p.model : null}
            onClose={() => setWorking((w) => ({ ...w, [sel]: false }))} toggle={canFold ? { every, onToggle: () => setEvery((e) => !e) } : undefined} />
        )}
      </div>
    );
  }

  return (
    <div className={PAGE}>
      <main className="mx-auto max-w-[1600px] px-4 pt-4 pb-20">
        <button onClick={onMenu} className="text-xs font-medium text-slate-500 hover:text-slate-800">‹ Topics</button>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{eyebrow}</div>
            <h1 className="text-3xl font-semibold tracking-tight">Exam question</h1>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Clock size={14} /> about {exam.minutes} min · {exam.totalMarks} {exam.totalMarks === 1 ? "mark" : "marks"}</span>
            {(onShare || onPrint) && <MoreMenu onShare={onShare} onPrint={onPrint} />}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2 [&>*]:min-w-0 items-start">
          {/* the hero: the problem and its figure */}
          <section className="relative rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 lg:sticky lg:top-4">
            <ProjectButton onClick={() => setProjected(true)} />
            <div className="text-base leading-relaxed text-slate-900">
              <IntroLines text={exam.intro} />
            </div>
            {manyFigures
              ? <div className="relative mt-3 h-[min(52vh,420px)] rounded-xl bg-slate-50 ring-1 ring-slate-200">{figureStrip(undefined, undefined)}</div>
              : <FigurePanel><Figure problem={problem} shown={shown} step={undefined} /></FigurePanel>}
          </section>

          {projected && <ProjectCard label="Exam question" onClose={() => setProjected(false)} wide={!(problem.lp || problem.sx || problem.gx)}
          textLength={exam.intro.length + parts.reduce((n, q) => n + q.prompt.length, 0)}
          intro={<>
            <IntroLines text={exam.intro} spaced />
            <ol className="mt-3 flex flex-col gap-1.5 font-medium">
              {parts.map((q, i) => <li key={i} className="flex items-baseline gap-3"><span className="shrink-0 font-semibold text-indigo-700">{q.label}</span><span className="min-w-0 flex-1"><InlineMath text={q.prompt} /></span><span className="shrink-0 text-[0.6em] font-semibold text-slate-400">[{q.marks}]</span></li>)}
            </ol>
          </>}
          figure={problem.gx ? <div className="absolute inset-0">{shown(undefined)}</div> : <Figure problem={problem} shown={shown} step={undefined} />} />}

          {/* the parts */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">{revealed === 0 ? "Work through the parts, then reveal each answer." : `${revealed} of ${parts.length} revealed`}</div>
              <button onClick={() => { setOpen(parts.map(() => !allOpen)); setWorking({}); }} className="text-xs font-semibold text-indigo-700 hover:underline">{allOpen ? "Hide all" : "Reveal all"}</button>
            </div>
            <ol className="flex flex-col gap-4">{parts.map(card)}</ol>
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

