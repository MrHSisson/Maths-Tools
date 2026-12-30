import type { ReactNode } from "react";
import type { DecisionProblem, SolveStep } from "./types";
import { netOf } from "./index";
import NetworkView from "./representations/NetworkView";

/** The picture a skill question prints when its tool gives no print picture of its own (`skillPrint.figure`): the one on screen, if the question is about a network.
 *  Without this the worksheet would say "the network shows…" with no network. */
export function skillPrintFigure(p: DecisionProblem, renderCanvas: ((p: DecisionProblem, step: SolveStep | undefined) => ReactNode) | undefined): ReactNode {
  if (p.dim || !(p.flow || p.network?.nodes.length)) return null;
  if (renderCanvas) return renderCanvas(p, undefined);
  const net = netOf(p);
  return <NetworkView drawingNetwork={net} network={p.vertexOnlyQuestion ? { ...net, edges: [] } : net} background="#ffffff" />;
}
