import {RowBars} from "../shared/representations/RowBars";
import {profiles} from "../shared/representations/profiles";
import { RatioTable } from "../shared/components/RatioTable";
import { type BarModelData } from "../shared/barModel";
import type { RatioTableData } from "../shared";
import { graphStepVisual } from "../shared/grapher/SmartGrapher";

// The pictures in a question's working: a ratio table growing row by row, or the fraction bar model. A generator slide draws them
// from the question's working steps; a fixed question carries them in its explanation lines as `caption\n@ratiotable {json}` or
// `caption\n@bar {json}` (made by `fromWorked`), so a hand-fixed question shows exactly what the tool shows.

import type { WorkedKind } from "./pictureLine";
export { parsePictureLine, pictureLine } from "./pictureLine";

/** One working picture, with its caption above it. `graph` is a graph that builds up beside the working (the Solving Trig Equations tool's), drawn from a step's `graphBuild` data. */
export function WorkedPicture({ type, data, caption }: { type: WorkedKind | "graph"; data: unknown; caption?: string }) {
  if (type === "graph") return <div style={{ width: "100%" }}>{graphStepVisual({ extra: data } as Parameters<typeof graphStepVisual>[0])}</div>;
  if (type === "ratioTable") return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{caption && <div style={{ fontSize: "0.75em", lineHeight: 1.4 }}>{caption}</div>}<RatioTable data={data as RatioTableData} scale={profiles.deck.tableScale} /></div>;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {caption && <div style={{ fontSize: "0.75em", lineHeight: 1.4 }}>{caption}</div>}
      <RowBars profile="deck" model={data as BarModelData}/>
    </div>
  );
}
