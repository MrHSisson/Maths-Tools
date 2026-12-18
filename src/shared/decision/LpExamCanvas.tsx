import type { DecisionProblem, SolveStep } from "./types";
import LpCanvas from "./LpWorking";
import GxCanvas, { GxGraphOnly } from "./GxWorking";
import { SxBlocksOnly } from "./SxWorking";
import { Row } from "./LpWorking";
import { lpStatement } from "./lpExam";

// The picture of a Linear Programming exam-style question (lpExam.ts): the table of data a formulation gives, the blank axes a graph is drawn on, or the tableaux of a
// simplex question. At the question nothing is worked yet, so the picture is only what the paper gives; each part's own answer then fills it in (or, for a tableau, replaces it).
// A step with no rows is the blank figure a printed paper gives the student to draw on.

function DataTable({ p }: { p: DecisionProblem }) {
  const info = p.lp?.info;
  const t = info && info.kind === "problem" && info.showTable ? info.table : undefined;
  if (!t) return null;
  const cell = { border: "1px solid #cbd5e1", padding: "0.3em 0.35em", overflowWrap: "normal", wordBreak: "normal", hyphens: "manual" } as const;
  return (
    <div style={{ display: "flex", justifyContent: "var(--fig-justify, center)", alignItems: "center", minHeight: "100%", padding: "12px 4px", color: "#0f172a", fontSize: "clamp(11px, 3vw, 20px)" }}>
      <table style={{ borderCollapse: "collapse", maxWidth: "100%" }}>
        <thead><tr>{t.head.map((h, i) => <th key={i} style={{ ...cell, background: "#f1f5f9", fontWeight: 600, textAlign: i === 0 ? "left" : "center" }}>{h}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ ...cell, textAlign: j === 0 ? "left" : "center", fontWeight: j === 0 ? 600 : 400 }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function LpExamCanvas({ p, step }: { p: DecisionProblem; step: SolveStep | undefined }) {
  if (p.gx) {
    const v = step?.gxView;
    // nothing drawn yet: the blank axes. A step with no rows is an answer drawn on the figure (graph alone); one with rows is the (?) working beside the graph
    if (!v || (v.drawn === 0 && !v.region && !v.vertices && !v.objective)) return <GxGraphOnly p={p} step={undefined} />;
    return v.rows.length === 0 ? <GxGraphOnly p={p} step={step} /> : <GxCanvas p={p} step={step} />;
  }
  if (p.sx) {
    if (step?.sxView) return <SxBlocksOnly blocks={step.sxView.blocks} />;
    // the problem itself, displayed as the paper displays it, while no tableau is being worked
    return <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.7em", height: "100%", padding: 16, fontSize: "clamp(16px, 2.6cqw, 26px)", color: "#0f172a" }}>{lpStatement(p).map((t, i) => <Row key={i} r={{ k: "tex", t }} fresh={false} big />)}</div>;
  }
  if (p.lp) return step?.lpView ? <LpCanvas p={p} step={step} /> : <DataTable p={p} />;
  return null;
}
