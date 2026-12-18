import { useEffect, useMemo, useState } from "react";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { FlowView, questionView, flowBox } from "../../shared/decision";
import { generateLpExam } from "../../shared/decision/lpExam";
import { generateFlowExam } from "../../shared/decision/flowExam";
import { generateCpaExam } from "../../shared/decision/cpaExam";
import { generateDimExam } from "../../shared/decision/dimExam";
import { examPrintInputs } from "../../shared/decision/examPrintInputs";
import { examSetHtml, kindOfRole } from "../../shared/decision/printExam";
import { PRINT_KINDS, PRINT_KIND_ORDER, kindOverrides, kindStyles, setKindOverride, type PrintAlign, type PrintKind } from "../../shared/decision/printKinds";
import type { DecisionProblem, SolveStep } from "../../shared/decision/types";
import type { ReactNode } from "react";

// Print elements — every kind of thing a printed question can hold (text, problem statement, table, diagram, tableau, graph), each shown as it prints on a real generated question,
// with one switch per kind for left or centre. A choice is kept on this device and used by every print from here; "Copy the defaults" gives the table to paste into
// src/shared/decision/printKinds.ts when a choice should become the site's. Below, a coverage table says which kinds each generator sends. Developing-tools mode only.

/** the picture of any generated problem, as the exam template draws it (a linear programme, a network, a precedence network) */
const canvasOf = (p: DecisionProblem, step: SolveStep | undefined): ReactNode => {
  if (p.flow) return <FlowView net={(step?.flowView ?? questionView(p)).net ?? p.flow.net} mode={p.flow.mode} view={step?.flowView ?? questionView(p)} labelPos={(step?.flowView ?? questionView(p)).labelPos ?? p.flow.labelPos} frame={p.flow.superST ? flowBox(p.flow.net) : undefined} />;
  return <LpExamCanvas p={p} step={step} />;
};

interface Sample { kind: PrintKind; title: string; why: string; make: () => DecisionProblem }
/** the question that shows each kind best (the kinds with no question of their own show on the one that has them) */
const SAMPLES: Sample[] = [
  { kind: "text", title: "Text", why: "the stem and each part's prompt (every question has them)", make: () => generateLpExam(1, "lpF") },
  { kind: "statement", title: "Problem statement", why: "Minimise … subject to …, set with the question's text", make: () => generateLpExam(2, "lpS2") },
  { kind: "table", title: "Table of data", why: "the table a question gives", make: () => generateLpExam(1, "lpF") },
  { kind: "diagram", title: "Network or diagram", why: "a network drawn from the question", make: () => generateFlowExam(2, "any") },
  { kind: "tableau", title: "Tableau", why: "a minimise-by-simplex question", make: () => generateLpExam(2, "lpS2") },
  { kind: "graph", title: "Graph", why: "axes and what is drawn on them", make: () => generateLpExam(1, "lpG1") },
];

/** which kinds a generated question sends: the question's picture (or none, when the screen's picture stays on screen), the displayed statement, and each part's picture */
export function kindsOf(p: DecisionProblem): PrintKind[] {
  const e = p.exam!;
  const out = new Set<PrintKind>(["text"]);
  if (e.statement?.length) out.add("statement");
  if (!e.screenFigureOnly && !p.dim) out.add(e.figureKind ?? "diagram");
  for (const part of e.parts) if (part.role || part.figure || part.view || part.blankStep) out.add(kindOfRole(part.role));
  return PRINT_KIND_ORDER.filter((k) => out.has(k));
}

const COVERAGE: { label: string; make: () => DecisionProblem }[] = [
  { label: "Linear programming · formulate", make: () => generateLpExam(1, "lpF") },
  { label: "Linear programming · draw and solve", make: () => generateLpExam(1, "lpG1") },
  { label: "Linear programming · minimise by simplex", make: () => generateLpExam(2, "lpS2") },
  { label: "Network flows", make: () => generateFlowExam(2, "any") },
  { label: "Critical path (AS)", make: () => generateCpaExam(1, "asAny") },
  { label: "Critical path (A-level)", make: () => generateCpaExam(2, "alAny") },
  { label: "Dimensional analysis", make: () => generateDimExam(1, "any") },
];

const safe = <T,>(f: () => T): T | null => { try { return f(); } catch { return null; } };

function Preview({ sample, tick }: { sample: Sample; tick: number }) {
  const [html, setHtml] = useState<string>("");
  const problem = useMemo(() => safe(sample.make), [sample]);
  useEffect(() => {
    if (!problem?.exam) return;
    let live = true;
    void examPrintInputs([problem], canvasOf, "Print elements").then((inputs) => { if (live) setHtml(examSetHtml(inputs, { schemes: false }).replace("</head>", "<style>body { box-sizing: border-box; padding: 20mm 22mm; }</style></head>")); });
    return () => { live = false; };
  }, [problem, tick]);
  if (!problem?.exam) return <div className="text-sm text-slate-500 p-6">This sample could not be generated.</div>;
  return (
    <div style={{ width: 794 * 0.62, height: 1123 * 0.62 }} className="border border-slate-300 rounded-lg overflow-hidden bg-white shadow-card">
      <iframe title={`${sample.title} sample`} srcDoc={html} style={{ width: 794, height: 1123, border: 0, transform: "scale(0.62)", transformOrigin: "0 0" }} />
    </div>
  );
}

export default function PrintElements() {
  const [tick, setTick] = useState(0);
  const styles = kindStyles();
  const set = (k: PrintKind, a: PrintAlign) => { setKindOverride(k, a === PRINT_KINDS[k].align ? null : a); setTick((t) => t + 1); };
  const reset = () => { for (const k of PRINT_KIND_ORDER) setKindOverride(k, null); setTick((t) => t + 1); };
  const copy = () => {
    const text = PRINT_KIND_ORDER.map((k) => `${k}: ${styles[k].align}`).join("\n");
    void navigator.clipboard?.writeText(text);
  };
  const coverage = useMemo(() => COVERAGE.map((c) => ({ label: c.label, kinds: safe(() => kindsOf(c.make())) })), []);
  const changed = Object.keys(kindOverrides()).length;

  return (
    <div className="min-h-screen px-4 py-8" style={{ background: "#f8f9fb" }} data-tick={tick}>
      <div className="max-w-6xl mx-auto">
        <a href="/" className="text-sm text-slate-500 hover:text-slate-700">← Home</a>
        <h1 className="text-3xl font-semibold text-slate-900 mt-2">Print elements</h1>
        <p className="text-slate-600 mt-2 max-w-3xl">Each kind of thing a printed question can hold, shown as it prints on a real generated question. Pick left or centre for a kind and every print from this device follows; the pages below update at once.</p>
        <div className="flex gap-2 mt-4">
          <button onClick={copy} className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700">Copy the settings</button>
          <button onClick={reset} disabled={!changed} className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 disabled:opacity-40">Back to the defaults</button>
        </div>

        <h2 className="text-xl font-semibold text-slate-900 mt-8 mb-3">Which kinds each question sends</h2>
        <div className="rounded-2xl border border-slate-300 bg-white shadow-card overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-slate-500"><th className="p-3 font-semibold">Question</th>{PRINT_KIND_ORDER.map((k) => <th key={k} className="p-3 font-semibold">{PRINT_KINDS[k].label}</th>)}</tr></thead>
            <tbody>
              {coverage.map((c) => (
                <tr key={c.label} className="border-t border-slate-200">
                  <td className="p-3 text-slate-800">{c.label}</td>
                  {PRINT_KIND_ORDER.map((k) => <td key={k} className="p-3 text-slate-700">{c.kinds ? (c.kinds.includes(k) ? `● ${styles[k].align}` : "") : "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-10">
          {SAMPLES.map((s) => (
            <section key={s.kind} className="flex flex-wrap gap-6 items-start">
              <div style={{ width: 280 }}>
                <h2 className="text-xl font-semibold text-slate-900">{s.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{PRINT_KINDS[s.kind].about}. Shown on {s.why}.</p>
                <div className="mt-3 inline-flex rounded-lg border border-slate-300 overflow-hidden" role="group" aria-label={`${s.title} alignment`}>
                  {(["left", "centre"] as const).map((a) => (
                    <button key={a} onClick={() => set(s.kind, a)} aria-pressed={styles[s.kind].align === a}
                      className={`px-4 py-1.5 text-sm font-semibold ${styles[s.kind].align === a ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>{a === "left" ? "Left" : "Centre"}</button>
                  ))}
                </div>
                {styles[s.kind].align !== PRINT_KINDS[s.kind].align && <p className="text-xs text-amber-700 mt-2">Changed from the default ({PRINT_KINDS[s.kind].align}).</p>}
              </div>
              <Preview sample={s} tick={tick} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
