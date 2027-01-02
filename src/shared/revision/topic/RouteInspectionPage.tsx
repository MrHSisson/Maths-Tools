// Route inspection, worked on one network: the steps on one side, the network reacting to them on the other.
import { useEffect, useState } from "react";
import { ARCS, CASES, NODES, WEIGHTS, arcOf, type Arc, type Step } from "./routeInspection";

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";
const INK = "#0f172a", REPEAT = "#c2410c";

interface Picture { nodes?: string[]; degrees?: boolean; repeats?: Arc[]; allUsed?: boolean; used?: Arc[]; now?: Arc | null }

const DEGREE = (n: string) => ARCS.filter(a => a.includes(n)).length;

function Network({ nodes = [], degrees, repeats = [], allUsed, used, now }: Picture) {
  const arcs = ARCS.map(e => {
    const [x, y] = NODES[e[0]], [u, v] = NODES[e[1]], length = Math.hypot(u - x, v - y), mx = (x + u) / 2, my = (y + v) / 2;
    const line = (colour: string, width: number, dash?: string) => <line x1={x} y1={y} x2={u} y2={v} stroke={colour} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
    let drawn;
    if (now === e) drawn = line(REPEAT, 11);
    else if (repeats.includes(e)) drawn = <>
      {line(INK, 6)}
      <path d={`M${x} ${y}Q${mx - (v - y) / length * 92} ${my + (u - x) / length * 92} ${u} ${v}`} fill="none" stroke={REPEAT} strokeWidth={5} strokeDasharray="13 9" strokeLinecap="round" />
    </>;
    else if (used) drawn = used.includes(e) ? line(INK, 7) : line("#cbd5e1", 3, "8 8");
    else drawn = allUsed ? line(INK, 7) : line("#94a3b8", 3.5);
    return { e, mx, my, drawn };
  });
  return (
    <svg viewBox="0 0 920 540" className="h-full w-full" role="img" aria-label="The network of roads">
      {arcs.map(a => <g key={a.e}>{a.drawn}</g>)}
      {arcs.map(a => (
        <g key={a.e}>
          <rect x={a.mx - 17} y={a.my - 16} width={34} height={32} rx={10} fill="#fff" stroke="#e2e8f0" />
          <text x={a.mx} y={a.my + 8} textAnchor="middle" fontSize={23} fontWeight={700} fill={INK}>{WEIGHTS[a.e]}</text>
        </g>
      ))}
      {Object.entries(NODES).map(([n, [x, y]]) => {
        const marked = nodes.includes(n), dx = x < 300 ? -52 : x > 600 ? 52 : 0, dy = dx ? 0 : y < 200 ? -46 : 56;
        return (
          <g key={n}>
            <circle cx={x} cy={y} r={29} fill={marked ? INK : "#fff"} stroke={INK} strokeWidth={3.5} />
            <text x={x} y={y + 9} textAnchor="middle" fontSize={26} fontWeight={700} fill={marked ? "#fff" : INK}>{n}</text>
            {degrees && <text x={x + dx} y={y + dy + 6} textAnchor="middle" fontSize={19} fill="#64748b">deg {DEGREE(n)}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/** the network for a walk traced as far as its `at`-th node */
function traced(route: string, at: number): Picture & { length: number } {
  const used = Array.from({ length: at }, (_, i) => arcOf(route[i], route[i + 1]));
  return {
    used, now: at ? used[at - 1] : null, nodes: [route[at]],
    repeats: used.filter((a, i) => used.indexOf(a) !== i),
    length: used.reduce((total, a) => total + WEIGHTS[a], 0),
  };
}

export default function RouteInspectionPage({ phone, onBack }: { phone: boolean; onBack: () => void }) {
  const [caseIndex, setCase] = useState(0);
  const [stepIndex, setStep] = useState(0);
  const [choice, setChoice] = useState(0);
  const [at, setAt] = useState(0);           // how far along the route the trace has got
  const [run, setRun] = useState(0);         // bumped to trace again
  const current = CASES[caseIndex];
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
  const picture: Picture = trace ?? { ...step.picture, ...(picked ? { repeats: picked.repeats } : {}) };
  const last = current.steps.length - 1;
  const button = "min-h-[44px] rounded-full border border-slate-300 px-5 text-sm font-semibold disabled:opacity-35";

  return (
    <div className="mt-5 pb-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button onClick={onBack} className={`${button} bg-white text-slate-800 hover:bg-slate-100`}>← All of Networks</button>
        <h2 className="text-xl font-semibold text-slate-900">Route inspection</h2>
      </div>

      <div className={`mt-4 grid gap-4 ${phone ? "grid-cols-1" : "grid-cols-[minmax(0,26rem)_minmax(0,1fr)]"}`}>
        <section className={`${card} flex min-w-0 flex-col`}>
          <div role="tablist" aria-label="Which question" className="flex gap-3 border-b border-slate-200 px-4 pt-3 sm:gap-5">
            {CASES.map((c, i) => (
              <button key={c.tab} role="tab" aria-selected={i === caseIndex} onClick={() => go(i, 0)}
                className={`-mb-px border-b-2 pb-2.5 text-left text-[13px] font-semibold sm:text-sm ${i === caseIndex ? "border-slate-900 text-slate-900" : "border-transparent text-slate-500"}`}>{c.tab}</button>
            ))}
          </div>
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
                            className={`mt-1.5 flex min-h-[40px] w-full items-center justify-between rounded-lg border bg-white px-3 text-slate-900 ${j === choice ? "border-orange-700 font-semibold ring-1 ring-orange-700" : "border-slate-300"}`}>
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

        <section className={`${card} flex flex-col p-2 ${phone ? "sticky top-0 z-10 order-first" : "sticky top-4 h-[min(640px,calc(100dvh-2rem))] self-start"}`}>
          <p className="flex gap-4 px-2 pt-1 text-xs text-slate-500">
            <span><span aria-hidden className="mr-1.5 inline-block w-5 border-t-4 border-slate-900 align-middle" />used once</span>
            <span><span aria-hidden className="mr-1.5 inline-block w-5 border-t-4 border-dashed border-orange-700 align-middle" />the repeat</span>
          </p>
          <div className={phone ? "h-[200px]" : "min-h-0 flex-1"}><Network {...picture} /></div>
          <div className={`px-3 pb-2 text-center text-slate-900 ${phone ? "text-sm" : "min-h-[3.5rem] text-base"}`} aria-live="polite">
            {picked && <><p className="font-semibold">{picked.name}</p><p>repeats {picked.repeats.map(a => `${a[0]}–${a[1]}`).join(", ")}</p></>}
            {trace && step.route && <>
              <p className="text-lg font-bold tracking-wide">{[...step.route].map((node, i) => <span key={i} className={`mx-0.5 ${i === at ? "text-orange-700" : i > at ? "text-slate-300" : ""}`}>{node}</span>)}</p>
              <p>length so far: {trace.length}</p>
            </>}
          </div>
        </section>
      </div>
    </div>
  );
}
