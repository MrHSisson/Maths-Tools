// One area of a topic, worked: the steps on one side, the network or its table reacting to them on the other.
// The drawing and the table are the site's own (NetworkView, MatrixView), so they look as they do in the tools.
import { useEffect, useMemo, useState } from "react";
import NetworkView, { EDGE_STYLE } from "../../decision/representations/NetworkView";
import MatrixView from "../../decision/representations/MatrixView";
import type { EdgeState, NodeRole, SolveStep } from "../../decision/types";
import { ARCS, WEIGHTS, arcOf, network, type Arc } from "./exampleNetwork";
import type { Case, Picture, Step } from "./workedTypes";

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";

/** the shortest distances between every pair, and which of them go through another node */
function shortest(extra: Record<Arc, number>) {
  const net = network(extra), ids = net.nodes.map(n => n.id);
  const values: Record<string, Record<string, number>> = {};
  for (const a of ids) values[a] = Object.fromEntries(ids.map(b => [b, a === b ? 0 : Infinity]));
  for (const e of net.edges) values[e.from][e.to] = values[e.to][e.from] = e.weight;
  const indirect = new Set<string>();
  for (const k of ids) for (const i of ids) for (const j of ids) {
    if (values[i][k] + values[k][j] < values[i][j]) { values[i][j] = values[i][k] + values[k][j]; indirect.add(`${i}|${j}`); }
  }
  return { values, indirect: [...indirect] };
}

function toStep(p: Picture): SolveStep {
  const edgeStates: Record<string, EdgeState> = {};
  const set = (arcs: Arc[] | undefined, state: EdgeState) => arcs?.forEach(a => { edgeStates[a] = state; });
  if (p.gone) set(ARCS.filter(a => a.includes(p.gone!)), "rejected");
  set(p.chosen, "tree");
  set(p.looking, "considering");
  set(p.out, "rejected");
  set(p.added, "added");
  const nodeRoles: Record<string, NodeRole> = {};
  p.done?.forEach(n => { nodeRoles[n] = "visited"; });
  p.current?.forEach(n => { nodeRoles[n] = "current"; });
  if (p.gone) nodeRoles[p.gone] = "deleted";
  return {
    caption: "", edgeStates, copies: p.copies, nodeRoles, nodeStates: p.labels, edgeOrder: p.order,
    matrix: p.table?.shortest ? shortest(p.extra ?? {}) : undefined,
    matrixTitle: p.table?.title,
    matrixCrossed: p.table?.crossed,
    matrixOrder: p.table?.order,
    matrixCells: p.table?.cells?.map(([r, c, state]) => ({ r, c, state })),
  };
}

/** the picture for a walk traced as far as its `at`-th node */
function traced(route: string, at: number): { picture: Picture; length: number } {
  const used = Array.from({ length: at }, (_, i) => arcOf(route[i], route[i + 1]));
  return {
    picture: {
      chosen: used, looking: used.slice(-1), current: [route[at]],
      copies: used.filter((a, i) => used.indexOf(a) !== i),
    },
    length: used.reduce((total, a) => total + WEIGHTS[a], 0),
  };
}

const KEY: { show: (p: Picture) => boolean; label: string; colour: string; dashed?: boolean }[] = [
  { show: p => !!p.chosen?.length, label: "taken", colour: EDGE_STYLE.tree.stroke },
  { show: p => !!p.looking?.length, label: "looking at", colour: EDGE_STYLE.considering.stroke },
  { show: p => !!p.out?.length || !!p.gone, label: "not used", colour: EDGE_STYLE.rejected.stroke, dashed: true },
  { show: p => !!p.added?.length, label: "added on", colour: EDGE_STYLE.added.stroke },
  { show: p => !!p.copies?.length, label: "travelled again", colour: EDGE_STYLE.added.stroke, dashed: true },
];

export default function WorkedPage({ title, topic, cases, phone, onBack }: { title: string; topic: string; cases: Case[]; phone: boolean; onBack: () => void }) {
  const [caseIndex, setCase] = useState(0);
  const [stepIndex, setStep] = useState(0);
  const [choice, setChoice] = useState(0);
  const [at, setAt] = useState(0);           // how far along the route the trace has got
  const [run, setRun] = useState(0);         // bumped to trace again
  const current = cases[caseIndex];
  const step: Step = current.steps[stepIndex];

  const go = (c: number, s: number) => { setCase(c); setStep(s); setChoice(0); setAt(0); };

  useEffect(() => {
    const route = step.route;
    if (!route) return;
    setAt(0);
    const timer = window.setInterval(() => setAt(a => {
      if (a >= route.length - 1) { window.clearInterval(timer); return a; }
      return a + 1;
    }), 650);
    return () => window.clearInterval(timer);
  }, [step, run]);

  const picked = step.choices?.[choice];
  const trace = step.route ? traced(step.route, Math.min(at, step.route.length - 1)) : null;
  const picture: Picture = trace?.picture ?? picked?.picture ?? step.picture ?? {};
  // the drawing is laid out once for the question, with every arc it will ever show, so nothing moves between steps
  const layout = useMemo(() => network(Object.assign({}, ...current.steps.map(s => s.picture?.extra ?? {}))), [current]);
  const net = network(picture.extra);
  const key = KEY.filter(k => k.show(picture));
  const last = current.steps.length - 1;
  const button = "min-h-[44px] rounded-full border border-slate-300 px-5 text-sm font-semibold disabled:opacity-35";

  return (
    <div className="mt-5 pb-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button onClick={onBack} className={`${button} bg-white text-slate-800 hover:bg-slate-100`}>← All of {topic}</button>
        <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      </div>

      <div className={`mt-4 grid gap-4 ${phone ? "grid-cols-1" : "grid-cols-[minmax(0,26rem)_minmax(0,1fr)]"}`}>
        <section className={`${card} flex min-w-0 flex-col`}>
          {cases.length > 1 && (
            <div role="tablist" aria-label="Which question" className="flex gap-3 border-b border-slate-200 px-4 pt-3 sm:gap-5">
              {cases.map((c, i) => (
                <button key={c.tab} role="tab" aria-selected={i === caseIndex} onClick={() => go(i, 0)}
                  className={`-mb-px border-b-2 pb-2.5 text-left text-[13px] font-semibold sm:text-sm ${i === caseIndex ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500"}`}>{c.tab}</button>
              ))}
            </div>
          )}
          <p className="px-4 pt-3 text-base font-semibold leading-snug text-slate-900">{current.question}</p>
          <ol className="flex-1 p-2">
            {current.steps.map((s, i) => {
              const on = i === stepIndex;
              return (
                <li key={s.title} className={`grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 rounded-xl px-2 py-1 ${on ? "bg-slate-100" : ""}`}>
                  <span aria-hidden className={`mt-2 grid h-[26px] w-[26px] place-items-center rounded-full border text-xs font-bold ${on ? "border-slate-900 bg-slate-900 text-white" : i < stepIndex ? "border-slate-200 bg-slate-200 text-slate-600" : "border-slate-400 text-slate-500"}`}>{i + 1}</span>
                  <div>
                    <button onClick={() => go(caseIndex, i)} aria-current={on ? "step" : undefined}
                      className={`min-h-[40px] w-full text-left text-[15px] font-semibold ${on ? "text-slate-900" : "text-slate-600"}`}>{s.title}</button>
                    {on && (
                      <div className="pb-2 text-[15px] leading-relaxed text-slate-700">
                        {s.text.map(p => <p key={p}>{p}</p>)}
                        {s.choices?.map((c, j) => (
                          <button key={c.name} onClick={() => setChoice(j)} aria-pressed={j === choice}
                            className={`mt-1.5 flex min-h-[40px] w-full items-center justify-between rounded-lg border bg-white px-3 text-slate-900 ${j === choice ? "border-violet-700 font-semibold ring-1 ring-violet-700" : "border-slate-300"}`}>
                            <span>{c.name}</span><span>{c.value}</span>
                          </button>
                        ))}
                        {s.big && <p className="mt-1 text-lg font-bold text-slate-900">{s.big}</p>}
                        {s.note && <p className="mt-2 rounded-lg bg-white px-3 py-1.5 text-sm text-slate-600">{s.note}</p>}
                        {s.route && <button onClick={() => setRun(r => r + 1)} className={`${button} mt-2 bg-white text-slate-800`}>Trace it again</button>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="flex gap-2 border-t border-slate-200 px-4 py-2.5">
            <button onClick={() => go(caseIndex, stepIndex - 1)} disabled={stepIndex === 0} className={`${button} bg-white text-slate-800`}>Back</button>
            <button onClick={() => go(caseIndex, stepIndex + 1)} disabled={stepIndex === last} className={`${button} border-slate-900 bg-slate-900 text-white`}>Next step</button>
          </div>
        </section>

        <section className={`${card} flex flex-col p-2 ${phone ? "sticky top-0 z-10 order-first" : "sticky top-4 h-[min(440px,calc(100dvh-2rem))] self-start"}`}>
          <p className="flex min-h-[1.25rem] flex-wrap gap-x-4 px-2 pt-1 text-xs text-slate-500">
            {key.map(k => (
              <span key={k.label}><span aria-hidden className="mr-1.5 inline-block w-5 align-middle" style={{ borderTop: `4px ${k.dashed ? "dashed" : "solid"} ${k.colour}` }} />{k.label}</span>
            ))}
          </p>
          <div className={phone ? (picture.table ? "py-1" : "h-[220px]") : "min-h-0 flex-1"}>
            {picture.table
              ? <div className="flex h-full items-center justify-center"><div style={{ zoom: phone ? 1 : 1.15 }}><MatrixView network={net} step={toStep(picture)} bare /></div></div>
              : <NetworkView network={net} drawingNetwork={layout} step={toStep(picture)} background="#ffffff" />}
          </div>
          <div className={`px-3 pb-2 text-center text-slate-900 ${phone ? "text-sm" : "min-h-[3.5rem] text-base"}`} aria-live="polite">
            {picked && <p className="font-semibold">{picked.name}: {picked.value}</p>}
            {trace && step.route && <>
              <p className="text-lg font-bold tracking-wide">{[...step.route].map((node, i) => <span key={i} className={`mx-0.5 ${i === at ? "text-amber-700" : i > at ? "text-slate-300" : ""}`}>{node}</span>)}</p>
              <p>length so far: {trace.length}</p>
            </>}
          </div>
        </section>
      </div>
    </div>
  );
}
