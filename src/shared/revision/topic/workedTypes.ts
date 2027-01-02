// A worked page: one or more questions on a network, each a list of steps with the picture for that step.
import type { MatrixCellState } from "../../decision/types";
import type { Arc } from "./exampleNetwork";

export interface Picture {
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

export interface Choice { name: string; value: string; picture: Picture }

export interface Step {
  title: string;
  text: string[];                 // paragraphs
  big?: string;                   // the result line
  note?: string;
  choices?: Choice[];             // pick one to see it on the network
  picture?: Picture;
  route?: string;                 // trace this walk
}

export interface Case { tab: string; question: string; steps: Step[] }
