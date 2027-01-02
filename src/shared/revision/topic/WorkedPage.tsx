// One area of a topic, worked: the steps on one side, the topic's picture reacting to them on the other.
import { useState } from "react";
import type { Case, PictureView, Step, WorkedProps } from "./workedTypes";

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";

export default function WorkedPage<P>({ title, topic, cases, phone, onBack, Picture }: Omit<WorkedProps, "areaId"> & { cases: Case<P>[]; Picture: PictureView<P> }) {
  const [caseIndex, setCase] = useState(0);
  const [stepIndex, setStep] = useState(0);
  const [choice, setChoice] = useState(0);
  const [run, setRun] = useState(0);         // bumped to trace again
  const current = cases[caseIndex];
  const step: Step<P> = current.steps[stepIndex];

  const go = (c: number, s: number) => { setCase(c); setStep(s); setChoice(0); };

  const picked = step.choices?.[choice];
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
          <Picture current={current} step={step} picked={picked} run={run} phone={phone} />
        </section>
      </div>
    </div>
  );
}
