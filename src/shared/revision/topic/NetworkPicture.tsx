// The picture on a Networks worked page: the example network or its table, in the site's own drawing (NetworkView, MatrixView).
import { useEffect, useMemo, useState } from "react";
import NetworkView, { EDGE_STYLE } from "../../decision/representations/NetworkView";
import MatrixView from "../../decision/representations/MatrixView";
import type { EdgeState, NodeRole, SolveStep } from "../../decision/types";
import { ARCS, WEIGHTS, arcOf, network, type Arc } from "./exampleNetwork";
import type { NetworkPic } from "./networkTypes";
import type { PictureProps } from "./workedTypes";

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

function toStep(p: NetworkPic): SolveStep {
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
function traced(route: string, at: number): { picture: NetworkPic; length: number } {
  const used = Array.from({ length: at }, (_, i) => arcOf(route[i], route[i + 1]));
  return {
    picture: {
      chosen: used, looking: used.slice(-1), current: [route[at]],
      copies: used.filter((a, i) => used.indexOf(a) !== i),
    },
    length: used.reduce((total, a) => total + WEIGHTS[a], 0),
  };
}

const KEY: { show: (p: NetworkPic) => boolean; label: string; colour: string; dashed?: boolean }[] = [
  { show: p => !!p.chosen?.length, label: "taken", colour: EDGE_STYLE.tree.stroke },
  { show: p => !!p.looking?.length, label: "looking at", colour: EDGE_STYLE.considering.stroke },
  { show: p => !!p.out?.length || !!p.gone, label: "not used", colour: EDGE_STYLE.rejected.stroke, dashed: true },
  { show: p => !!p.added?.length, label: "added on", colour: EDGE_STYLE.added.stroke },
  { show: p => !!p.copies?.length, label: "travelled again", colour: EDGE_STYLE.added.stroke, dashed: true },
];

export default function NetworkPicture({ current, step, picked, run, phone }: PictureProps<NetworkPic>) {
  // how far along the route the trace has got, remembered against the step and run it belongs to
  const [trail, setTrail] = useState({ step, run, at: 0 });
  const at = trail.step === step && trail.run === run ? trail.at : 0;

  useEffect(() => {
    const route = step.route;
    if (!route) return;
    let reached = 0;
    const timer = window.setInterval(() => {
      reached += 1;
      setTrail({ step, run, at: reached });
      if (reached >= route.length - 1) window.clearInterval(timer);
    }, 650);
    return () => window.clearInterval(timer);
  }, [step, run]);

  const trace = step.route ? traced(step.route, Math.min(at, step.route.length - 1)) : null;
  const picture: NetworkPic = trace?.picture ?? picked?.picture ?? step.picture ?? {};
  // the drawing is laid out once for the question, with every arc it will ever show, so nothing moves between steps
  const layout = useMemo(() => network(Object.assign({}, ...current.steps.map(s => s.picture?.extra ?? {}))), [current]);
  const net = network(picture.extra);
  const key = KEY.filter(k => k.show(picture));

  return (
    <>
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
    </>
  );
}
