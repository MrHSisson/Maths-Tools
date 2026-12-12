import { useState, type ReactNode } from "react";
import { LAYOUTS } from "./layouts";
import { SlideCanvas } from "./SlideCanvas";
import { CANVAS_W } from "./types";

type Layout = (typeof LAYOUTS)[number];
function category(layout: Layout) {
  if (["blank", "title", "two-column"].includes(layout.key)) return "Basic";
  if (layout.group) return layout.group;
  switch (layout.family) {
    case "teach": return "Diagrams";
    case "structure": case "language": return "Teaching";
    case "practice": return "Practice";
    case "retrieval": return "Retrieval";
    default: return "Depth & talk";
  }
}

const groups = [...new Set(LAYOUTS.map(category))];

function Tile({ layout, pick }: { layout: Layout; pick: (l: Layout) => void }) {
  const [sample] = useState(() => layout.make("preview-" + layout.key));
  return <button type="button" title={layout.use} aria-label={layout.label} onClick={() => pick(layout)}
    className="flex flex-col items-center gap-1 rounded-lg p-1 text-xs font-medium text-slate-700 hover:bg-blue-50 focus-visible:ring-2">
    <div aria-hidden="true" className="pointer-events-none overflow-hidden rounded border border-slate-200 bg-white">
      <SlideCanvas slide={sample} scale={136 / CANVAS_W} />
    </div>
    {layout.label}
  </button>;
}

export function LayoutChooser({ pick, templates }: { pick: (l: Layout) => void; templates?: ReactNode }) {
  const [active, setActive] = useState("Basic");
  return <div className="flex">
    <div className="flex w-32 shrink-0 flex-col gap-1 border-r border-slate-200 p-1">
      {(templates ? [...groups, "My templates"] : groups).map(name =>
        <button type="button" key={name} aria-pressed={name === active} onClick={() => setActive(name)}
          className="rounded-md px-2 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 aria-pressed:bg-blue-600 aria-pressed:text-white">{name}</button>)}
    </div>
    <div key={active} className="max-h-[min(340px,50vh)] min-w-0 flex-1 overflow-y-auto">
      {active === "My templates" ? templates :
        <div className="flex flex-wrap justify-evenly gap-y-1">
          {LAYOUTS.filter(l => category(l) === active).map(l => <Tile key={l.key} layout={l} pick={pick} />)}
        </div>}
    </div>
  </div>;
}
