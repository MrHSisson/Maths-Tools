import type { ReactNode } from "react";
import type { DecisionProblem, SolveStep } from "./types";
import { netOf } from "./index";
import NetworkView from "./representations/NetworkView";
import MatrixView from "./representations/MatrixView";
import { InlineMath } from "../components/MathRenderer";

/** a network stacked with a table or working keeps a little air around it; its size is its own (NetworkView `printScale`) */
const boxed = (picture: ReactNode) => <div style={{ width: "100%", margin: "4mm 0" }}>{picture}</div>;

/** The picture a skill question prints when its tool gives no print picture of its own (`skillPrint.figure`): the one on screen, if the question is about a network.
 *  Without this the worksheet would say "the network shows…" with no network. */
export function skillPrintFigure(p: DecisionProblem, renderCanvas: ((p: DecisionProblem, step: SolveStep | undefined) => ReactNode) | undefined): ReactNode {
  if (p.dim || !(p.flow || p.network?.nodes.length)) return null;
  if (renderCanvas) return renderCanvas(p, undefined);
  const net = netOf(p);
  const picture = <NetworkView step={p.questionStates && { caption: "", edgeStates: p.questionStates }} drawingNetwork={p.drawnNetwork ?? net} network={p.questionNetwork ?? (p.vertexOnlyQuestion ? { ...net, edges: [] } : net)} background="#ffffff" printScale />;
  // a question that gives a table (to draw from, or to complete) prints it under the picture
  if (p.matrixMode !== "question") return picture;
  const table = <div style={{ textAlign: "center" }}><MatrixView network={net} step={p.givenMatrix ? { edgeStates: {}, caption: "", matrix: p.givenMatrix } : undefined} bare missing="–" /></div>;
  // stacked, each the full width: a network to be drawn from the table needs the room, and comes after it
  return <div style={{ width: "100%" }}>{p.vertexOnlyQuestion ? <>{table}{boxed(picture)}</> : <>{boxed(picture)}{table}</>}</div>;
}

/** The model working a skill question prints on its answers page when its tool gives none of its own (`skillPrint.working`): the step-by-step captions. */
export function skillPrintWorking(steps: SolveStep[]): ReactNode {
  const lines = steps.map((s) => s.caption).filter(Boolean);
  return lines.length ? <ol style={{ margin: 0, paddingLeft: "5mm" }}>{lines.map((l, i) => <li key={i} style={{ marginBottom: "0.3mm", whiteSpace: "pre-line" }}><InlineMath text={l} /></li>)}</ol> : null;
}

/** The answers page of a question that converts between a network and its table, or fills a table in: the finished network or table itself, not only a sentence about it. */
export function skillPrintConversion(p: DecisionProblem, steps: SolveStep[]): ReactNode {
  const net = p.network && netOf(p);
  const table = steps[steps.length - 1]?.matrix;
  const drawing = (step?: SolveStep) => boxed(<NetworkView drawingNetwork={net} network={net!} step={step} background="#ffffff" printScale />);
  const filled = (keys: string[]) => <div style={{ textAlign: "center" }}><MatrixView network={net!} step={{ edgeStates: {}, caption: "", matrix: table, matrixCells: keys.map((k) => { const [r, c] = k.split("|"); return { r, c, state: "highlight" as const }; }) }} bare missing="–" /></div>;
  // green marks what the student had to add
  if (net && table && p.questionNetwork) {
    const added = net.edges.filter((e) => !p.questionNetwork!.edges.some((x) => x.id === e.id));
    return <div style={{ width: "100%" }}>{drawing({ caption: "", edgeStates: Object.fromEntries(added.map((e) => [e.id, "tree" as const])) })}{filled(p.givenMatrix?.blank ?? [])}</div>;
  }
  if (net && p.vertexOnlyQuestion) return drawing();
  if (net && table) return filled(p.givenMatrix?.tint ?? []);
  return skillPrintWorking(steps);
}
