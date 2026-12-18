import { useEffect, useMemo, useState } from "react";
import LpExamCanvas from "../../shared/decision/LpExamCanvas";
import { FlowView, questionView, flowBox } from "../../shared/decision";
import { generateLpExam } from "../../shared/decision/lpExam";
import { generateFlowExam, type ExamChain } from "../../shared/decision/flowExam";
import { generateDimExam, type DimChain } from "../../shared/decision/dimExam";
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

/** every exam-style generator that prints through the shared printer, one entry per question type (a critical-path question prints through its own sheet, so it is not here yet) */
interface Source { id: string; label: string; make: () => DecisionProblem }
const FLOW: [string, string][] = [["examCut", "cut"], ["examFlow", "maximum flow"], ["examSuper", "supersource"], ["examTable", "table of cuts"], ["examAug", "augmenting path"], ["examAugSuper", "augmenting with a supersource"], ["examLower", "lower capacities"], ["examForced", "forced arcs"]];
const SOURCES: Source[] = [
  { id: "lpF", label: "Linear programming · formulate", make: () => generateLpExam(1, "lpF") },
  { id: "lpG1", label: "Linear programming · draw and solve", make: () => generateLpExam(1, "lpG1") },
  { id: "lpS2", label: "Linear programming · minimise by simplex", make: () => generateLpExam(2, "lpS2") },
  ...FLOW.map(([c, l]): Source => ({ id: c, label: `Network flows · ${l}`, make: () => generateFlowExam(2, c as ExamChain) })),
  ...(["circle", "find", "constant", "consistent", "models", "zero"] as DimChain[]).map((c): Source => ({ id: `dim-${c}`, label: `Dimensional analysis · ${c}`, make: () => generateDimExam(1, c) })),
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

const safe = <T,>(f: () => T): T | null => { try { return f(); } catch { return null; } };

/** true once the element has been scrolled near the screen: a paper is only drawn then, so a page of twenty is not twenty prints at once */
function useSeen(): [(el: HTMLElement | null) => void, boolean] {
  const [seen, setSeen] = useState(false);
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (!el || seen) return;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setSeen(true); }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [el, seen]);
  return [setEl, seen];
}

const SCALE = 0.46;
function Preview({ source, kind, tick }: { source: Source; kind: PrintKind; tick: number }) {
  const [html, setHtml] = useState<string>("");
  const [ref, seen] = useSeen();
  const problem = useMemo(() => (seen ? safe(source.make) : null), [source, seen]);
  useEffect(() => {
    if (!problem?.exam) return;
    let live = true;
    void examPrintInputs([problem], canvasOf, "Print elements").then((inputs) => { if (live) setHtml(examSetHtml(inputs, { schemes: false }).replace("</head>", "<style>body { box-sizing: border-box; padding: 20mm 22mm; }</style></head>")); });
    return () => { live = false; };
  }, [problem, tick]);
  return (
    <figure ref={ref} style={{ width: 794 * SCALE }} className="m-0">
      <div style={{ width: 794 * SCALE, height: 1123 * SCALE }} className="border border-slate-300 rounded-lg overflow-hidden bg-white shadow-card">
        {html ? <iframe title={`${source.label} · ${PRINT_KINDS[kind].label}`} srcDoc={html} style={{ width: 794, height: 1123, border: 0, transform: `scale(${SCALE})`, transformOrigin: "0 0" }} /> : <div className="p-4 text-xs text-slate-400">{seen ? "Drawing…" : ""}</div>}
      </div>
      <figcaption className="text-xs text-slate-600 mt-1.5 leading-snug">{source.label}</figcaption>
    </figure>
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
  const coverage = useMemo(() => SOURCES.map((c) => ({ source: c, kinds: safe(() => kindsOf(c.make())) })), []);
  const changed = Object.keys(kindOverrides()).length;

  return (
    <div className="min-h-screen px-4 py-8" style={{ background: "#f8f9fb" }} data-tick={tick}>
      <div className="max-w-6xl mx-auto">
        <a href="/workbench" className="text-sm text-slate-500 hover:text-slate-700">← Workbench</a>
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
                <tr key={c.source.id} className="border-t border-slate-200">
                  <td className="p-3 text-slate-800">{c.source.label}</td>
                  {PRINT_KIND_ORDER.map((k) => <td key={k} className="p-3 text-slate-700">{c.kinds ? (c.kinds.includes(k) ? `● ${styles[k].align}` : "") : "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 grid gap-12">
          {PRINT_KIND_ORDER.map((k) => {
            const users = coverage.filter((c) => c.kinds?.includes(k));
            return (
              <section key={k}>
                <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
                  <div style={{ maxWidth: 560 }}>
                    <h2 className="text-xl font-semibold text-slate-900">{PRINT_KINDS[k].label} <span className="text-sm font-normal text-slate-500">· {users.length} {users.length === 1 ? "question type uses" : "question types use"} it</span></h2>
                    <p className="text-sm text-slate-600 mt-1">{PRINT_KINDS[k].about}.</p>
                  </div>
                  <div className="inline-flex rounded-lg border border-slate-300 overflow-hidden" role="group" aria-label={`${PRINT_KINDS[k].label} alignment`}>
                    {(["left", "centre"] as const).map((a) => (
                      <button key={a} onClick={() => set(k, a)} aria-pressed={styles[k].align === a}
                        className={`px-4 py-1.5 text-sm font-semibold ${styles[k].align === a ? "bg-slate-900 text-white" : "bg-white text-slate-700"}`}>{a === "left" ? "Left" : "Centre"}</button>
                    ))}
                  </div>
                  {styles[k].align !== PRINT_KINDS[k].align && <span className="text-xs text-amber-700">Changed from the default ({PRINT_KINDS[k].align}).</span>}
                </div>
                <div className="mt-4 flex flex-wrap gap-5">
                  {users.map((u) => <Preview key={u.source.id} source={u.source} kind={k} tick={tick} />)}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
