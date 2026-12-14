import { useState, type ReactNode } from "react";
import { Eye, EyeOff, ListOrdered, RefreshCw, X } from "lucide-react";
import type { DecisionProblem, DecisionShellProps, ShellOption, SolveStep } from "../decision/types";
import { holds, levelOption, offeredAt, optionValue, resolvedOptions } from "../decision/options";
import { generateFromSeed, generateSeeded, replaySeeded } from "../seededGenerate";
import { extras } from "../questionExtras";
import { InlineMath } from "../components/MathRenderer";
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
  const [sheet, setSheet] = useState(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 text-slate-900">
      <main className="mx-auto max-w-4xl px-4 pt-4 pb-24">
        <button onClick={() => show(null, level, {}, null)} className="text-xs font-medium text-slate-500 hover:text-slate-800">‹ Topics</button>
        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">{tool.label}{levelCount > 1 ? ` · Level ${level}` : ""}</div>
            <h1 className="text-3xl font-semibold tracking-tight">{config.instruction ?? "Question"}</h1>
          </div>
          <MoreMenu onShare={() => { void navigator.clipboard?.writeText(window.location.href); }}>
            {offered.length > 0 && <button onClick={() => setSheet(true)} className="px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50">Question options…</button>}
          </MoreMenu>
        </div>

        <section className="mt-4 rounded-2xl bg-white p-5 shadow-lg shadow-indigo-100/60 ring-1 ring-slate-100">
          <div className="text-[17px] leading-relaxed text-slate-900">{problem.prompt.split("\n").map((ln, i) => <p key={i}><InlineMath text={ln} /></p>)}</div>
          {/* the picture the tool gives the question: its own question figure when it has one (the table of data, the tableau), else its canvas; nothing when it has none */}
          {(!qs?.figure || !qs.hasFigure || qs.hasFigure(problem)) && <FigurePanel>{qs?.figure ? qs.figure(problem) : <Figure problem={problem} shown={shown} step={undefined} />}</FigurePanel>}
        </section>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button onClick={() => setWorking(true)} className="inline-flex h-9 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow shadow-indigo-200 hover:bg-indigo-700"><ListOrdered size={16} /> Show the working</button>
          {answerText && <button onClick={() => setAnswer((a) => !a)} aria-expanded={answer} className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50">{answer ? <EyeOff size={16} /> : <Eye size={16} />} {answer ? "Hide answer" : "Reveal answer"}</button>}
        </div>
        {answer && answerText && <section className="mt-3 rounded-2xl bg-indigo-50/70 p-4 text-base leading-relaxed ring-1 ring-indigo-200">{answerText.split("\n").map((ln, i) => <div key={i}><InlineMath text={ln} /></div>)}</section>}
      </main>

      {working && <WorkingPopup key={String(every)} problem={problem} shown={shown} title="Working" prompt={problem.prompt.split("\n")[0]} steps={wSteps} model={null} onClose={() => setWorking(false)}
        toggle={folded.length !== steps.length ? { every, onToggle: () => setEvery((e) => !e) } : undefined} />}

      {sheet && (
        <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-slate-900/40 sm:items-center sm:p-6" onClick={() => setSheet(false)}>
          <div role="dialog" aria-modal="true" aria-label="Question options" onClick={(e) => e.stopPropagation()} className="flex w-full flex-col bg-white sm:max-h-[85vh] sm:max-w-lg sm:rounded-2xl sm:shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <div className="text-sm font-semibold">Question options</div>
              <button onClick={() => setSheet(false)} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
              <p className="mb-3 text-xs text-slate-500">The next question follows these choices{offered.some((o) => o.displayOnly) ? "; a choice that only changes how it is shown applies at once" : ""}.</p>
              {offered.map((o) => {
                const on = values[o.key].split(",");
                return (
                  <div key={o.key} className="mb-4">
                    <div className="text-sm font-semibold">{o.label}</div>
                    {o.info && <div className="mb-1.5 text-xs leading-snug text-slate-500">{o.info}</div>}
                    <div className="flex flex-wrap gap-1.5">
                      {levelOption(o, level).choices.map((c) => {
                        const off = !!c.disabledWhen && holds(c.disabledWhen, values), sel = on.includes(c.value);
                        return <button key={c.value} disabled={off} onClick={() => pick(o, c.value)} aria-pressed={sel} title={c.sub}
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${sel ? "bg-indigo-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"} ${off ? "opacity-40" : ""}`}>{c.label}{c.sub ? <span className={`ml-1.5 font-normal ${sel ? "text-indigo-100" : "text-slate-400"}`}>{c.sub}</span> : null}</button>;
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-slate-200 px-4 py-3 text-right"><button onClick={() => setSheet(false)} className="h-10 rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700">Done</button></div>
          </div>
        </div>
      )}

      <button onClick={() => show(sub, level, chosen, make(sub, level, chosen))} className="fixed bottom-4 right-4 sm:right-16 z-20 inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xl shadow-indigo-300/60 transition hover:bg-indigo-700">
        <RefreshCw size={16} /> New question
      </button>
    </div>
  );
}
