import type { CSSProperties, ReactNode } from "react";

// The laptop's working: the one layout every Studio tool uses (see the layout guide, /studio-layouts). A Picture card on the left (none, or one picture), a Working card on the right
// that holds, when a step has two pictures, the second picture over the working (steps or canvas), and the width shared by the chosen split. A tool never lays any of this out itself:
// it hands over its picture, an optional second picture and its working, and WorkingPopup adapts each kind of picture (graph, mechanics scene, network, table) to `picture`.
interface Props {
  /** the picture on the left; null for a tool with none */
  picture: ReactNode | null;
  /** the picture draws to the size of its box (a graph, a network, a scene) rather than being a page that scrolls (written working, a tableau) */
  fill: boolean;
  /** a step's second picture, over the working */
  second: ReactNode | null;
  /** the working: steps or canvas */
  working: ReactNode;
  /** what the left card is called: Picture, or Question for a tool with no picture */
  pictureLabel?: string;
  /** the width classes of the chosen split */
  split: { pic: string; work: string };
}

const label = "before:absolute before:left-3.5 before:top-2.5 before:text-[11px] before:font-semibold before:uppercase before:tracking-wider before:text-slate-400 before:content-[attr(data-label)]";

export default function WorkingLayout({ picture, fill, second, working, split, pictureLabel = "Picture" }: Props) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 bg-slate-100/70 p-3 lg:flex-row">
      {picture !== null && (fill
        ? <div data-label={pictureLabel} className={`relative h-[42%] shrink-0 rounded-xl border border-slate-200 bg-white px-2 pb-2 pt-8 shadow-sm lg:h-auto lg:flex-none ${split.pic} ${label}`}>
            <div className="absolute inset-x-2 bottom-2 top-8">{picture}</div>
          </div>
        : <div data-label={pictureLabel} data-working-bottom="" style={{ "--working-scale": 0.74 } as CSSProperties} className={`relative max-h-[48%] min-h-0 shrink-0 overflow-auto rounded-xl border border-slate-200 bg-white px-2 pb-2 pt-8 shadow-sm lg:max-h-none lg:min-w-0 lg:flex-none ${split.pic} ${label}`}>{picture}</div>)}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="shrink-0 border-b border-slate-100 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Working</div>
        {second && <div className="shrink-0 border-b border-slate-100 px-3 py-3">{second}</div>}
        <div className="flex min-h-0 flex-1 flex-col">{working}</div>
      </div>
    </div>
  );
}
