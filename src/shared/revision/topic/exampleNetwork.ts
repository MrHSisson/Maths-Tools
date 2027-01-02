// The one network every Networks worked page uses, drawn by the site's NetworkView.
import type { Network } from "../../decision/types";

export type Arc = string;   // two node letters in order, e.g. "AB"

const PLACES: [string, number, number][] = [["A", 40, 150], ["B", 180, 40], ["C", 210, 145], ["D", 400, 55], ["E", 385, 235]];
export const WEIGHTS: Record<Arc, number> = { AB: 4, AC: 3, BC: 2, BD: 5, CD: 6, CE: 7, DE: 4, AE: 8 };
export const ARCS: Arc[] = Object.keys(WEIGHTS);
export const arcOf = (a: string, b: string): Arc => [a, b].sort().join("");

/** the network, with any arcs a question adds to it */
export function network(extra: Record<Arc, number> = {}): Network {
  return {
    nodes: PLACES.map(([id, x, y]) => ({ id, x, y })),
    edges: Object.entries({ ...WEIGHTS, ...extra }).map(([id, weight]) => ({ id, from: id[0], to: id[1], weight })),
  };
}
