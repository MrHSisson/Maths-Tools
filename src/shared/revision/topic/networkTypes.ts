// What a Networks worked step shows.
import type { MatrixCellState } from "../../decision/types";
import type { Arc } from "./exampleNetwork";
import type { Case, Choice } from "./workedTypes";

export interface NetworkPic {
  chosen?: Arc[];                 // taken: in the tree, the tour or the route
  looking?: Arc[];                // being compared now
  out?: Arc[];                    // rejected or removed
  added?: Arc[];                  // joined on afterwards
  copies?: Arc[];                 // travelled a second time
  extra?: Record<Arc, number>;    // arcs that are not in the network to start with
  current?: string[];             // picked-out nodes
  done?: string[];                // nodes already reached
  gone?: string;                  // a deleted node
  labels?: Record<string, string>;// text on a node
  order?: Record<Arc, string>;    // the number an arc was chosen at
  /** show the distance table instead of the drawing */
  table?: {
    shortest?: boolean;           // shortest distances, with routes through other nodes marked
    title?: string;
    crossed?: string[];
    order?: Record<string, string>;
    cells?: [string, string, MatrixCellState][];
  };
}

export type NetworkCase = Case<NetworkPic>;
export type NetworkChoice = Choice<NetworkPic>;
