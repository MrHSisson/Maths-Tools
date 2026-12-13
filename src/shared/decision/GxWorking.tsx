import type { CSSProperties } from "react";
import type { DecisionProblem, LpRow, SolveStep } from "./types";
import WorkingPage, { Newest } from "./WorkingPage";
import { Prose, Row } from "./LpWorking";
import LpGraphPicture, { type GraphView } from "./LpGraphPicture";
import { latticePoints, surroundingPoints } from "./lpGraph";

// The picture of a Graphical LP question: the graph (LpGraphPicture) at the top, drawn a piece at a time as the steps go, and the written working under it, the newest
// rows in blue. The key under the graph holds the equations, so the graph itself stays clean. The graph's size never changes as it fills.

const INK = "#0f172a";
// the graph stays in view while the working scrolls: pinned above the working on a narrow panel (a phone), and beside it on a wide one (laptop, tablet landscape)
const SPLIT = `.gx-wrap{display:flex;flex-direction:column;gap:.6em}
.gx-pic{position:sticky;top:0;z-index:2;background:#fff;padding:2px 0 6px}
.gx-pic svg{max-height:36vh !important}
.gx-rows{min-width:0}
@container (min-width: 600px){
.gx-wrap{flex-direction:row;align-items:flex-start;gap:1.2em}
.gx-pic{flex:none;width:60%;top:8px}
.gx-pic svg{max-height:none !important}
.gx-rows{flex:1;font-size:.84em}}`;

function viewOf(p: DecisionProblem, step: SolveStep | undefined, all?: boolean): GraphView | undefined {
  const d = p.gx;
  if (!d) return undefined;
  const v = step?.gxView;
  // a region that is given is drawn from the start; its corners are for the student to find
  const given = d.start === "diagram";
  // Reasoning, change: the graph shows the original problem (its optimum is given) until the change, then the changed one, with the old line of a changed limit ghosted
  const ch = d.reason?.type === "change" ? d.reason : undefined;
  const old = !!ch && !all && (!v || v.version === "before");
  const lines = ch && old ? ch.before.lines : d.lines;
  const objective = ch && old ? ch.before.obj : d.obj;
  const best = ch && old ? ch.before.best : d.best;
  const corners = ch && old ? ch.before.vertices : d.vertices;
  return {
    lines, shading: d.shading, win: d.win, grid: true,
    drawn: all || given ? lines.length : v?.drawn ?? 0,
    shaded: all || given ? lines.length : v?.shaded ?? 0,
    region: all || given ? true : v?.region ?? false,
    vertices: d.noCorners ? undefined : all ? corners : v ? corners.slice(0, v.vertices) : undefined,
    labels: all ? "always" : "hover",
    ghost: ch && ch.how === "limit" && ch.was && !old && (all || v?.ghost) ? [ch.was] : undefined,
    keySlots: ch ? Math.max(ch.before.lines.length, d.lines.length) + (ch.how === "limit" ? 1 : 0) : undefined,
    objective: objective && v?.objective ? { o: objective, ks: v.objective.ks.map((k) => [k[0], k[1]] as const), arrow: v.objective.arrow } : all && objective && d.value ? { o: objective, ks: [d.value], arrow: false } : undefined,
    mark: best && (all || v?.mark) ? best : undefined,
    // Integer solutions: the whole points of the region, the four around the optimum, and the best whole point
    lattice: d.integer && d.best && (all || v?.lattice)
      ? {
        pts: all || v?.lattice?.pts ? latticePoints(d.lines) : [],
        around: v?.lattice?.around ? surroundingPoints(d.lines, d.best).map((s) => s.at) : undefined,
        best: all || v?.lattice?.best ? [d.integer.best] : undefined,
      }
      : undefined,
  };
}

/** the question stage shows the region when it is given */
export function GxStageFigure({ p }: { p: DecisionProblem }) {
  const view = viewOf(p, undefined);
  return view && p.gx?.start === "diagram" ? <div style={{ width: "100%", maxWidth: 560, margin: "0 auto" }}><LpGraphPicture view={view} /></div> : null;
}

/** the graph alone at a step, full width, with no written working beside it (an exam answer drawn on the figure) */
export function GxGraphOnly({ p, step }: { p: DecisionProblem; step: SolveStep | undefined }) {
  const view = viewOf(p, step);
  return view ? <div className="lpx-fig" style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", padding: 8, boxSizing: "border-box" }}><style>{".lpx-fig svg{width:auto !important;height:100% !important;max-width:100% !important;max-height:100% !important}"}</style><LpGraphPicture view={view} /></div> : null;
}

export default function GxCanvas({ p, step }: { p: DecisionProblem; step: SolveStep | undefined }) {
  const view = viewOf(p, step);
  if (!view) return null;
  const v = step?.gxView;
  const rows: LpRow[] = v ? v.rows : [];
  const fresh = v?.fresh ?? 0;
  const old = rows.slice(0, rows.length - fresh), added = rows.slice(rows.length - fresh);
  const col: CSSProperties = { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.5em" };
  return (
    <WorkingPage watch={`${p.prompt}|${rows.length}`} heading="Your graph and working" hint={!v ? "Your graph and working build up here, one step at a time." : undefined}>
      <style>{SPLIT}</style>
      <div className="gx-wrap">
        <div className="gx-pic"><LpGraphPicture view={view} /></div>
        <div className="gx-rows" style={{ ...col, color: INK }}>
          {old.map((r, i) => <Row key={i} r={r} fresh={false} big={r.k === "tex"} />)}
          {added.length > 0 && <Newest><div style={col}>{added.map((r, i) => <Row key={old.length + i} r={r} fresh big={r.k === "tex"} />)}</div></Newest>}
        </div>
      </div>
    </WorkingPage>
  );
}

/** the whole solution as one open page (the phone): the finished graph first, then the working */
export function GxSolution({ p, steps }: { p: DecisionProblem; steps: SolveStep[] }) {
  const view = viewOf(p, undefined, true);
  return (
    <div className="flex flex-col gap-5">
      {view && <LpGraphPicture view={view} />}
      {steps.map((st, i) => {
        const v = st.gxView;
        const added = v && v.fresh ? v.rows.slice(v.rows.length - v.fresh) : [];
        return (
          <div key={i}>
            <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.45, marginBottom: 4 }}><Prose text={st.caption} /></div>
            <div className="flex flex-col gap-2 items-start" style={{ fontSize: 17, color: INK }}>{added.map((r, j) => <Row key={j} r={r} fresh={false} big={r.k === "tex"} />)}</div>
          </div>
        );
      })}
    </div>
  );
}

/** on paper: the blank axes the student draws on, under the question */
export function GxPrintFigure({ p }: { p: DecisionProblem }) {
  const d = p.gx;
  if (!d) return null;
  // a given region is printed drawn (its corners left for the student); otherwise the axes are blank for the student to draw on
  const given = d.start === "diagram";
  // a change question prints the ORIGINAL problem; the change is in the words
  const lines = d.reason?.type === "change" ? d.reason.before.lines : d.lines;
  const keySlots = d.reason?.type === "change" ? Math.max(d.reason.before.lines.length, d.lines.length) + (d.reason.how === "limit" ? 1 : 0) : undefined;
  return <div style={{ width: "100%", maxWidth: 520 }}><LpGraphPicture view={{ lines, drawn: given ? lines.length : 0, shaded: given ? lines.length : 0, region: given, shading: d.shading, win: d.win, grid: true, keySlots }} /></div>;
}
/** on the answers page: the finished graph, every corner labelled */
export function GxPrintWorking({ p }: { p: DecisionProblem }) {
  const view = viewOf(p, undefined, true);
  return view ? <div style={{ width: "100%", maxWidth: 520 }}><LpGraphPicture view={view} /></div> : null;
}
