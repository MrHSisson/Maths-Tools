import { useState, type ReactNode } from "react";
import { ChevronDown, Eye, EyeOff, ListOrdered, RefreshCw } from "lucide-react";
import type { DecisionProblem, DecisionShellProps, ShellOption, SolveStep } from "../decision/types";
import { holds, levelOption, offeredAt, optionValue, resolvedOptions } from "../decision/options";
import { generateFromSeed, generateSeeded, replaySeeded } from "../seededGenerate";
import { extras } from "../questionExtras";
import { InlineMath } from "../components/MathRenderer";
import { useLayoutMode } from "../layoutMode";
import { MoreMenu, StudioMenu, type StudioTopic } from "./ExamStudio";
import { Figure, FigurePanel } from "./figure";
import WorkingPopup from "./WorkingPopup";

// ═════════════════════════════════════════════════════════════════════
// StudioSkill — the Studio design for an ordinary skill tool (one question, its working, its answer), taking the same props as DecisionShell so a Decision tool can be switched over by
// changing one component name:   <DecisionShell {...p} />   →   <StudioSkill {...p} />
//
//   Way in   the question types as tiles, with a level switch (StudioMenu).
//   Question the question and its picture on a card; "Show the working" opens the working pop-up (WorkingPopup); "Reveal answer" opens the answer in place; one round "New question".
//   Options  behind the "⋯" menu: a sheet that lists the tool's Question Options exactly as the tool defines them.
//   Link     ?tool=&level=&seed=&o_<option>= rebuilds the same question (a stale or invalid link falls back to the menu).
// Not wired yet: print, pinned / recent questions, the sandbox.
// ═════════════════════════════════════════════════════════════════════

type Chosen = Record<string, string>;
const seedOf = (p: DecisionProblem): number | undefined => { const s = extras(p)._seed; return typeof s === "number" ? s : undefined; };

export default function StudioSkill({ generate, solve, renderCanvas, config, condense }: DecisionShellProps & { condense?: (steps: SolveStep[], problem: DecisionProblem, subTool: string) => SolveStep[] }) {
  const groups: ShellOption[] = config.options ?? [];
  const tools = config.subTools?.length ? config.subTools : [{ key: "", label: config.pageTitle, blurb: config.purpose, levels: config.levels }];
  const maxLevels = Math.max(config.levels ?? 1, ...tools.map((t) => t.levels ?? 0));
  const levelsOf = (sub: string) => tools.find((t) => t.key === sub)?.levels ?? config.levels ?? 1;
  const labelList = (sub: string): string[] => (Array.isArray(config.levelLabels) ? config.levelLabels : config.levelLabels?.[sub] ?? config.levelLabels?.default ?? []);

  const ctxOf = (sub: string, lv: number, chosen: Chosen) => ({ subTool: sub, options: resolvedOptions(groups, chosen, lv, sub) });
  const make = (sub: string, lv: number, chosen: Chosen) => generateSeeded(() => generate(lv, ctxOf(sub, lv, chosen)));

  const fromLink = () => {
    try {
      const q = new URLSearchParams(window.location.search);
      const sub = q.get("tool") ?? "", lv = Number(q.get("level")), seedRaw = q.get("seed");
      if (!tools.some((t) => t.key === sub) || !Number.isInteger(lv) || lv < 1 || lv > levelsOf(sub) || seedRaw === null || seedRaw === "" || !Number.isFinite(Number(seedRaw))) return null;
      const chosen: Chosen = {};
      for (const o of groups) { const v = q.get(`o_${o.key}`); if (v && v.split(",").every((x) => o.choices.some((c) => c.value === x))) chosen[o.key] = v; }
      return { sub, lv, chosen, problem: generateFromSeed(Number(seedRaw), () => generate(lv, ctxOf(sub, lv, chosen))) };
    } catch { return null; }
  };
  const [start0] = useState(fromLink);
  const [sub, setSub] = useState<string | null>(start0 ? start0.sub : null);
  const [level, setLevel] = useState(start0?.lv ?? 1);
  const [chosen, setChosen] = useState<Chosen>(start0?.chosen ?? {});
  const [problem, setProblem] = useState<DecisionProblem | null>(start0?.problem ?? null);
  const [optsOpen, setOptsOpen] = useState(false);   // phone and tablet: the options fold away under the title
  const [infoFor, setInfoFor] = useState<string | null>(null);
  const laptop = useLayoutMode().laptop;
  const [working, setWorking] = useState(false);
  const [every, setEvery] = useState(false);
  const [answer, setAnswer] = useState(false);

  const setUrl = (s: string | null, lv: number, ch: Chosen, p: DecisionProblem | null) => {
    const seed = p && seedOf(p);
    if (s === null || seed === undefined) { window.history.replaceState(null, "", window.location.pathname); return; }
    const q = new URLSearchParams({ tool: s, level: String(lv), seed: String(seed) });
    for (const [k, v] of Object.entries(ch)) q.set(`o_${k}`, v);
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}`);
  };
  const show = (s: string | null, lv: number, ch: Chosen, p: DecisionProblem | null) => { setSub(s); setLevel(lv); setChosen(ch); setProblem(p); setAnswer(false); setWorking(false); setUrl(s, lv, ch, p); };

  const topics: StudioTopic[] = tools.map((t) => ({ key: t.key, label: t.label, blurb: t.blurb ?? "" }));
  const levelLabels = Array.from({ length: maxLevels }, (_, i) => ({ label: `Level ${i + 1}`, hint: labelList(sub ?? tools[0].key)[i] ?? "" }));

  if (sub === null || !problem) {
    return <StudioMenu eyebrow={config.pageTitle} title={config.instruction ? `${config.instruction}s` : "Questions"} topics={topics} levels={levelLabels} level={level} onLevel={setLevel}
      onStart={(key) => { const lv = Math.min(level, levelsOf(key)); show(key, lv, {}, make(key, lv, {})); }} onBack={() => { window.location.href = "/"; }} />;
  }

  const tool = tools.find((t) => t.key === sub)!;
  const values = Object.fromEntries(groups.map((o) => [o.key, optionValue(o, chosen[o.key], level, sub)]));
  // (a tool may define the same option twice, as FormulatingLP does for its two display options: the first is the one shown)
  const offered = groups.filter((o, i) => groups.findIndex((g) => g.key === o.key) === i && offeredAt(o, level, sub) && levelOption(o, level).choices.length > 0 && holds(o.when, values));
  const levelCount = levelsOf(sub);

  const change = (o: ShellOption, value: string) => {
    const next = { ...chosen, [o.key]: value };
    // an option that only changes how the SAME question is shown redraws it from its seed; any other waits for the next question (the current one is never thrown away)
    if (o.displayOnly) {
      const again = replaySeeded(problem, () => generate(level, ctxOf(sub, level, next)));
      show(sub, level, next, again ?? problem);
    } else { setChosen(next); setUrl(sub, level, next, problem); }
  };
  const pick = (o: ShellOption, v: string) => {
    if (!o.multi) return change(o, v);
    const on = values[o.key].split(",").filter(Boolean);
    const next = on.includes(v) ? on.filter((x) => x !== v) : [...on, v];
    if (next.length) change(o, levelOption(o, level).choices.map((c) => c.value).filter((x) => next.includes(x)).join(","));
  };

  const shown = (st: SolveStep | undefined): ReactNode => (renderCanvas ? renderCanvas(problem, st) : null);
  const steps = solve(problem);
  const folded = condense ? condense(steps, problem, sub) : steps;
  const wSteps = every ? steps : folded;
  const answerText = problem.answer?.text ?? "";
  const qs = config.questionStage;

  const optionsPanel = offered.length > 0 && (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">Question options</h2>
        <button onClick={() => show(sub, level, chosen, make(sub, level, chosen))} className="text-xs font-semibold text-indigo-700 hover:underline">New question with these</button>
      </div>
      <div className="flex flex-col gap-3.5">
        {offered.map((o) => {
          const on = values[o.key].split(",");
          return (
            <div key={o.key}>
              <div className="mb-1 flex items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-700">{o.label}</span>
                {o.multi && <span className="text-[11px] text-slate-400">tick any</span>}
                {o.info && <button onClick={() => setInfoFor(infoFor === o.key ? null : o.key)} aria-label={`About ${o.label}`} aria-expanded={infoFor === o.key} className="flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-slate-400 ring-1 ring-slate-300 hover:text-slate-600">i</button>}
                {o.displayOnly && <span className="ml-auto text-[11px] text-slate-400">applies now</span>}
              </div>
              {infoFor === o.key && o.info && <p className="mb-1.5 text-xs leading-snug text-slate-500">{o.info}</p>}
              <div className="flex flex-wrap gap-1.5">
                {levelOption(o, level).choices.map((c) => {
                  const off = !!c.disabledWhen && holds(c.disabledWhen, values), sel = on.includes(c.value);
                  return <button key={c.value} disabled={off} onClick={() => pick(o, c.value)} aria-pressed={sel} title={c.sub}
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${sel ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"} ${off ? "opacity-40" : ""}`}>{c.label}</button>;
                })}
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] leading-snug text-slate-400">A choice that changes the numbers applies to the next question; the question you are on is kept.</p>
    </section>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 text-slate-900">
      <main className="mx-auto max-w-6xl px-4 pt-4 pb-28">
        <button onClick={() => show(null, level, {}, null)} className="text-xs font-medium text-slate-500 hover:text-slate-800">‹ Topics</button>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{tool.label}</div>
            <h1 className="text-3xl font-semibold tracking-tight">{config.instruction ?? "Question"}</h1>
          </div>
          <div className="flex items-center gap-2">
            {levelCount > 1 && (
              <div className="inline-flex rounded-full bg-slate-200/70 p-1">
                {Array.from({ length: levelCount }, (_, i) => (
                  <button key={i} onClick={() => show(sub, i + 1, {}, make(sub, i + 1, {}))} title={labelList(sub)[i]} aria-pressed={level === i + 1}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${level === i + 1 ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>Level {i + 1}</button>
                ))}
              </div>
            )}
            <MoreMenu onShare={() => { void navigator.clipboard?.writeText(window.location.href); }} />
          </div>
        </div>
        {levelCount > 1 && labelList(sub)[level - 1] && <div className="mt-1.5 text-xs text-slate-500">{labelList(sub)[level - 1]}</div>}

        {/* phone and tablet: the options fold under the title; a laptop keeps them beside the question */}
        {!laptop && offered.length > 0 && (
          <div className="mt-3">
            <button onClick={() => setOptsOpen((o) => !o)} aria-expanded={optsOpen} className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-2.5 text-left text-sm font-semibold ring-1 ring-slate-200">
              <span>Question options <span className="font-normal text-slate-400">· {offered.length}</span></span>
              <ChevronDown size={16} className={`text-slate-400 transition ${optsOpen ? "rotate-180" : ""}`} />
            </button>
            {optsOpen && <div className="mt-2">{optionsPanel}</div>}
          </div>
        )}

        <div className={`mt-4 grid items-start gap-4 ${laptop && offered.length > 0 ? "lg:grid-cols-[minmax(0,1fr)_320px]" : ""}`}>
          <div className="min-w-0">
            <section className="rounded-2xl bg-white p-5 shadow-lg shadow-indigo-100/60 ring-1 ring-slate-100">
              <div className="text-[15px] leading-relaxed text-slate-900 sm:text-[17px]">{problem.prompt.split("\n").map((ln, i) => <p key={i} className={i ? "mt-2" : ""}><InlineMath text={ln} /></p>)}</div>
              {/* the picture the tool gives the question: its own question figure when it has one (the table of data, the tableau), else its canvas; nothing when it has none */}
              {(!qs?.figure || !qs.hasFigure || qs.hasFigure(problem)) && <FigurePanel>{qs?.figure ? qs.figure(problem) : <Figure problem={problem} shown={shown} step={undefined} />}</FigurePanel>}
            </section>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button onClick={() => setWorking(true)} className="inline-flex h-9 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700"><ListOrdered size={16} /> Show the working</button>
              {answerText && <button onClick={() => setAnswer((a) => !a)} aria-expanded={answer} className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50">{answer ? <EyeOff size={16} /> : <Eye size={16} />} {answer ? "Hide answer" : "Reveal answer"}</button>}
            </div>
            {answer && answerText && <section className="mt-3 rounded-2xl bg-indigo-50/70 p-4 text-base leading-relaxed ring-1 ring-indigo-200">{answerText.split("\n").map((ln, i) => <div key={i}><InlineMath text={ln} /></div>)}</section>}
          </div>
          {laptop && offered.length > 0 && <aside className="lg:sticky lg:top-4">{optionsPanel}</aside>}
        </div>
      </main>

      {working && <WorkingPopup key={String(every)} problem={problem} shown={shown} title="Working" prompt={problem.prompt} steps={wSteps} model={null} onClose={() => setWorking(false)}
        toggle={folded.length !== steps.length ? { every, onToggle: () => setEvery((e) => !e) } : undefined} />}

      <button onClick={() => show(sub, level, chosen, make(sub, level, chosen))} className="fixed bottom-4 right-4 sm:right-16 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 transition hover:bg-indigo-700">
        <RefreshCw size={16} /> New question
      </button>
    </div>
  );
}
