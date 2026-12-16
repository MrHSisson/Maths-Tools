import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, FileText, SlidersHorizontal, X } from "lucide-react";
import type { DecisionProblem, SolveStep } from "../decision/types";
import { InlineMath } from "../components/MathRenderer";
import { useLayoutMode, usePhoneDevice } from "../layoutMode";
import { Figure } from "./figure";
import { ExpandButton } from "./Expandable";
import type { CSSProperties } from "react";
import { rowsOf } from "./StepContent";
import WorkingPage, { Newest } from "../decision/WorkingPage";
import { Row } from "../decision/LpWorking";
import type { SolveStep as MechStep } from "../decision/types";
import StepCascade from "../decision/StepCascade";
import QuestionText from "../decision/QuestionText";
import { GxGraphOnly } from "../decision/GxWorking";
import { MechPinned, buildChosen } from "../mechanics/MechWorking";
import PhoneWorking from "./PhoneWorking";
import StepContent from "./StepContent";
import { BigPicture, SmallPicture, type PicturePart } from "./PicturePair";

const useNarrowWindow = (): boolean => {
  const [n, setN] = useState(() => typeof window !== "undefined" && window.innerWidth <= 640);
  useEffect(() => { const on = () => setN(window.innerWidth <= 640); window.addEventListener("resize", on); return () => window.removeEventListener("resize", on); }, []);
  return n;
};

/** The working as a pop-up, the same for an exam part and a skill question: the whole screen on a phone (one list of small steps, finished ones folded), and on a laptop or tablet the working
 *  space on the left with the steps beside it. `toggle` offers the key steps / every step switch when the tool can fold its working. */
/** the mechanics canvas: the same working page every canvas tool uses (heading, centred column, the rows each step adds, the newest in blue); the picture is not on it, it is above the reasons */
function MechPage({ steps, idx }: { steps: MechStep[]; idx: number }) {
  const upto = steps.slice(0, idx + 1);
  const col = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5em" } as const;
  return (
    <WorkingPage watch={`${idx}`}>
      <div style={col}>
        {upto.map((st, i) => {
          const rows = rowsOf(st), line = <div key={i} style={{ ...col, marginTop: i ? "0.7em" : 0 }}>{rows.map((r, j) => <Row key={j} r={r} fresh={i === idx} big={r.k === "tex"} />)}</div>;
          return i === idx ? <Newest key={i}>{line}</Newest> : line;
        })}
      </div>
    </WorkingPage>
  );
}

/** how the laptop's width is shared: the picture to the working, in fifths or halves (written out whole so Tailwind sees them) */
const SPLITS = [
  { id: "23", label: "2:3", title: "Picture two fifths, working three fifths", pic: "lg:w-[40%]", work: "lg:w-[60%]" },
  { id: "11", label: "1:1", title: "Picture and working half each", pic: "lg:w-[50%]", work: "lg:w-[50%]" },
  { id: "32", label: "3:2", title: "Picture three fifths, working two fifths", pic: "lg:w-[60%]", work: "lg:w-[40%]" },
  { id: "21", label: "2:1", title: "Picture two thirds, working one third", pic: "lg:w-[66%]", work: "lg:w-[34%]" },
] as const;
type SplitId = (typeof SPLITS)[number]["id"];

/** the working's view settings in one place: steps or canvas, how a laptop shares its width, and (where a page has it) every step or only the key ones */
function ViewMenu({ phone, form, onForm, splits, every }: { phone: boolean; form: "steps" | "canvas"; onForm: (f: "steps" | "canvas") => void; splits: { id: SplitId; onPick: (id: SplitId) => void } | null; every?: { every: boolean; onToggle: () => void } }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.stopPropagation(); setOpen(false); } };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key, true);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key, true); };
  }, [open]);
  const seg = (on: boolean) => `h-8 flex-1 px-3 text-xs font-semibold ${on ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"}`;
  return (
    <div ref={box} className="relative" onClick={(e) => e.stopPropagation()}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="View settings" title="View settings" className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"><SlidersHorizontal size={14} />{!phone && "View"}</button>
      {open && (
        <div role="dialog" aria-label="View settings" className="absolute right-0 top-10 z-20 w-64 space-y-3 rounded-xl border border-slate-200 bg-white p-3 shadow-lift">
          <div>
            <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Working</div>
            <div className="flex overflow-hidden rounded-full ring-1 ring-slate-300"><button onClick={() => onForm("steps")} className={seg(form === "steps")}>Steps</button><button onClick={() => onForm("canvas")} className={seg(form === "canvas")}>Canvas</button></div>
          </div>
          {splits && (
            <div>
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Picture : working</div>
              <div className="flex overflow-hidden rounded-full ring-1 ring-slate-300">{SPLITS.map((x) => <button key={x.id} onClick={() => splits.onPick(x.id)} title={x.title} className={seg(splits.id === x.id)}>{x.label}</button>)}</div>
            </div>
          )}
          {every && (
            <div>
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Steps shown</div>
              <div className="flex overflow-hidden rounded-full ring-1 ring-slate-300"><button onClick={() => every.every && every.onToggle()} className={seg(!every.every)}>Key steps</button><button onClick={() => !every.every && every.onToggle()} className={seg(every.every)}>Every step</button></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function WorkingPopup({ problem, shown, parts, title, prompt, steps, model, onClose, toggle, onShowQuestion }: {
  /** opens the Enlarged Question (question, givens and picture) over the working; the Question button and the picture both use it */
  onShowQuestion?: () => void;
  problem: DecisionProblem; shown: (st: SolveStep | undefined) => ReactNode; parts?: (st: SolveStep | undefined) => PicturePart[] | null;
  title: string; prompt: string; steps: SolveStep[]; model: string[] | null; onClose: () => void;
  toggle?: { every: boolean; onToggle: () => void };
}) {
  const layoutPhone = useLayoutMode().phone, phoneDevice = usePhoneDevice(), narrow = useNarrowWindow(), phone = layoutPhone || phoneDevice || narrow;   // the real window width wins over "View as": the split cannot fit in under 641px   // a phone held sideways is still a phone
  const [at, setAt] = useState(() => Math.max(0, Number(new URLSearchParams(window.location.search).get("wstep")) || 0));   // wstep=N opens part-way through (the layouts page)
  const [bigKey, setBigKey] = useState("");   // which of two pictures is the large one (the first, until one is tapped)
  // the working's form: numbered steps (a laptop's default) or one written canvas (a phone's); a switch in the header flips it, ?form=steps|canvas fixes it for the layouts page
  const formParam = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("form");
  const [form, setForm] = useState<"steps" | "canvas">(formParam === "steps" || formParam === "canvas" ? formParam : phone ? "canvas" : "steps");
  const splitParam = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("split");
  const [splitPick, setSplitPick] = useState<SplitId | null>(SPLITS.some((x) => x.id === splitParam) ? (splitParam as SplitId) : null);   // null: the page's own proportion (a mechanics scene needs less width than a network)
  const [qPop, setQPop] = useState(false);
  // laptop: the question on request, as a pop-up over the working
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
  // a mechanics diagram that does not change (every Diagram Display but "build") is a static picture: it sits above the reasons and the canvas keeps the room
  // a blurred diagram the teacher chose to Build keeps building in the working
  const mech = problem.mech && buildChosen(problem.mech) ? { ...problem.mech, display: "build" as const } : problem.mech;
  const mechStatic = !!mech?.scene && mech.display === "hidden";   // a hidden scene: the page the teacher fills in stands in for the picture (the old mechanics page); any other scene is a picture like the rest
  const diagram = !!(problem.gx || (mech?.scene && !mechStatic) || problem.network || problem.flow || problem.cpa || steps.some((x) => x.gxView || x.flowView || x.cpaView || Object.keys(x.edgeStates ?? {}).length > 0));
  // a graph or a mechanics diagram holds its maths in written rows beside the picture (the open page); a network, flow or critical path picture is only reasons, so those are the numbered steps
  const pair = !phone && figStep && parts ? parts(figStep) : null;   // a network and its matrix: a large picture and a small one that swap
  const pairBig = pair ? (pair.find((x) => x.key === bigKey) ?? pair.find((x) => x.current) ?? pair[0]) : null, pairSmall = pair && pairBig ? pair.find((x) => x !== pairBig) ?? null : null;
  const rowsTool = diagram && !!(problem.gx || mech?.scene);   // graph and mechanics working carries its maths lines in rows
  const canvasForm = form === "canvas";
  const split = SPLITS.find((x) => x.id === (splitPick ?? (mech?.scene ? "11" : "21")))!;
  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-slate-900/40 sm:items-center sm:p-3" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="relative flex w-full flex-col bg-white sm:h-[96vh] sm:max-w-none sm:rounded-2xl sm:shadow-2xl [&_.step-badge]:!hidden" style={{ "--new-ink": "#0f172a" } as CSSProperties}>
        <div className={`flex items-center justify-between gap-3 border-b border-slate-200 ${phone ? "py-1.5 pl-4 pr-2" : "px-4 py-3"}`}>
          <div className={phone ? "shrink-0 text-sm font-semibold" : "min-w-0 flex-1 text-sm font-semibold"}>{title}</div>
          {phone && (
            <button onClick={() => setQOpen((o) => !o)} aria-expanded={qOpen} className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-left">
              <span className="min-w-0 flex-1 truncate text-xs text-slate-600"><span className="font-semibold text-slate-800">Q · </span>{!qOpen && <InlineMath text={prompt.replace(/\n+/g, " ")} />}{qOpen && "showing below"}</span>
              <ChevronDown size={14} className={`shrink-0 text-slate-400 transition ${qOpen ? "rotate-180" : ""}`} />
            </button>
          )}
          {!phone && <button onClick={() => (onShowQuestion ? onShowQuestion() : setQPop(true))} className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"><FileText size={14} /> Question</button>}
          <ViewMenu phone={phone} form={form} onForm={setForm} splits={phone ? null : { id: split.id, onPick: setSplitPick }} every={toggle} />
          <button onClick={onClose} aria-label="Close the working" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        {phone && qOpen && <div className="max-h-[38vh] overflow-y-auto border-b border-slate-100 px-4 py-2.5"><QuestionText prompt={prompt} size="text-[13px] sm:text-sm" compact flat /></div>}
        {phone ? (
          /* phone: no split; the graph (if any) is pinned and the steps come down the page like written working, every step so far open at reading size */
          <PhoneWorking problem={problem} shown={shown} parts={parts} steps={steps} idx={step} answer={model && reach >= steps.length ? model : null} open={canvasForm} />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col gap-3 bg-slate-100/70 p-3 lg:flex-row">
            {figStep && (diagram
              /* a dedicated diagram: just the diagram on the left, at the size that fits; all the written working is in the steps on the right */
              ? <div className={`h-[42%] shrink-0 px-2 pb-2 pt-8 lg:h-auto lg:flex-none ${split.pic} relative rounded-xl border border-slate-200 bg-white shadow-sm before:absolute before:left-3.5 before:top-2.5 before:text-[11px] before:font-semibold before:uppercase before:tracking-wider before:text-slate-400 before:content-['Picture']`}>
                  <div className="absolute inset-x-2 bottom-2 top-8">{(problem.gx || mech) && <ExpandButton render={() => (problem.gx ? <GxGraphOnly p={problem} step={figStep} /> : <div className="flex h-full items-center justify-center [&_svg]:h-auto [&_svg]:max-h-full [&_svg]:w-full"><MechPinned data={mech!} view={figStep.mechView} /></div>)} />}{problem.gx ? <GxGraphOnly p={problem} step={figStep} /> : mech ? <div className="flex h-full items-center justify-center [&_svg]:h-auto [&_svg]:w-full"><MechPinned data={mech} view={figStep.mechView} /></div> : pairBig ? <BigPicture part={pairBig} /> : <Figure problem={problem} shown={shown} step={figStep} height={420} fill />}</div>
                </div>
              : mechStatic
              ? <div data-working-bottom="" className="min-h-0 max-h-[48%] shrink-0 overflow-auto px-2 pb-2 pt-8 lg:max-h-none lg:min-w-0 lg:flex-1 relative rounded-xl border border-slate-200 bg-white shadow-sm before:absolute before:left-3.5 before:top-2.5 before:text-[11px] before:font-semibold before:uppercase before:tracking-wider before:text-slate-400 before:content-['Picture']" style={{ "--working-scale": 0.74 } as CSSProperties}>
                  <div className="relative h-[320px] w-full lg:h-full lg:min-h-[320px]"><MechPage steps={steps} idx={step} /></div>
                </div>
              : <div data-working-bottom="" className="min-h-0 max-h-[48%] shrink-0 overflow-auto px-2 pb-2 pt-8 lg:max-h-none lg:min-w-0 lg:flex-1 relative rounded-xl border border-slate-200 bg-white shadow-sm before:absolute before:left-3.5 before:top-2.5 before:text-[11px] before:font-semibold before:uppercase before:tracking-wider before:text-slate-400 before:content-['Picture']" style={{ "--working-scale": 0.74 } as CSSProperties}>
                  {pairBig
                    ? <div className="relative h-[320px] w-full lg:h-full lg:min-h-[320px]"><BigPicture part={pairBig} /></div>
                    : <Figure problem={problem} shown={shown} step={figStep} height={420} fill />}
                </div>)}
            <div className={`flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ${diagram ? "" : splitPick ? `lg:flex-none ${split.work}` : "lg:w-[42%] lg:flex-none"}`}>
              <div className="shrink-0 border-b border-slate-100 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Working</div>
              {/* two patterns: a picture beside the page (the page is both the maths and the reasons), or a canvas that holds the working with only the reasons beside it */}
              {canvasForm
                ? <PhoneWorking problem={problem} steps={steps} idx={step} answer={model && reach >= steps.length ? model : null} pinGraph={false} open scale={1} />
                : <div className="flex min-h-0 flex-1 flex-col">
                  {pairSmall && <div className="shrink-0 border-b border-slate-100 px-3 py-3"><SmallPicture part={pairSmall} onSwap={() => setBigKey(pairSmall.key)} className="h-[34vh] max-h-[300px] min-h-[150px] w-full" /></div>}
                  <div className="relative min-h-0 flex-1"><div className="absolute inset-0">
                    <StepCascade steps={steps} idx={step} answer={model && reach >= steps.length ? model.join("\n") : null} all={false} body={rowsTool ? (st, i, now) => <StepContent st={st} size="small" fresh={now && i === step} /> : undefined} />
                  </div></div></div>}
            </div>
          </div>
        )}
        {qPop && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/30 p-6" onClick={() => setQPop(false)}>
            <div role="dialog" aria-label="The question" onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
              <div className="mb-3 flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Question</span><button onClick={() => setQPop(false)} aria-label="Close the question" className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={18} /></button></div>
              <QuestionText centre prompt={prompt} size="text-xl" flat />
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-4 py-3">
          <button onClick={() => setAt(Math.max(0, reach - 1))} disabled={reach === 0} className="h-10 rounded-full px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 disabled:opacity-30">‹ Back</button>
          <span className="text-xs font-semibold text-slate-400">Step {reach + 1} of {beats}</span>
          <button onClick={() => (reach >= beats - 1 ? onClose() : setAt(reach + 1))} className="h-10 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700">{reach >= beats - 1 ? "Done" : "Next step ›"}</button>
        </div>
      </div>
    </div>
  );
}
