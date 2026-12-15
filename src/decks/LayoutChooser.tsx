import { useState } from "react";
import { LAYOUTS } from "./layouts";
import { SlideCanvas } from "./SlideCanvas";
import { Printer, RefreshCw, Search, Trash2 } from "lucide-react";
import { CANVAS_W, type Slide } from "./types";

type Layout = (typeof LAYOUTS)[number];
function category(layout: Layout) {
  if (["blank", "title", "two-column"].includes(layout.key)) return "Basic";
  if (layout.group) return layout.group;
  switch (layout.family) {
    case "teach": return "Diagrams";
    case "structure": case "language": return "Teaching";
    case "practice": return "Questions";
    case "retrieval": return "Retrieval";
    default: return "Depth & talk";
  }
}

const groups = [...new Set(LAYOUTS.map(category))];

// Empty question slides have no authored content yet. Illustrate their behaviour
// without mounting a generator or copying example data into the user's lesson.
function QuestionSample({ kind }: { kind: string }) {
  const grid = kind === "quickfire";
  const print = kind === "worksheet";
  const single = kind === "generator" || kind === "practice";
  return <div className="relative flex h-[75px] w-[134px] items-center justify-center border-t-2 border-blue-800 bg-white p-2 text-slate-700">
    {single ? <>
      <span className="text-base font-semibold">{kind === "generator" ? "7 × 8 = ?" : "3x + 4 = 16"}</span>
      {kind === "generator" ? <RefreshCw size={12} className="absolute bottom-1 right-2 text-blue-700" /> :
        <div className="absolute bottom-2 flex gap-1">{[0, 1, 2].map(i => <span key={i} className={`h-1 w-1 rounded-full ${i ? "bg-slate-300" : "bg-blue-700"}`} />)}</div>}
    </> : <div className={`grid h-full gap-1 ${grid ? "w-full grid-cols-2" : print ? "w-12 grid-cols-2 border border-slate-300 p-1 shadow-sm" : "w-full grid-cols-3"}`}>
      {Array.from({ length: grid ? 4 : 12 }, (_, i) => grid ?
        <span key={i} className="flex items-center justify-center rounded bg-blue-50 text-[10px]">{i + 2} × 6</span> :
        <span key={i} className="flex items-center gap-1">{!print && <span className="text-[7px] leading-none text-blue-700">{i + 1}</span>}<span className="h-0.5 flex-1 bg-slate-300" /></span>)}
    </div>}
    {print && <Printer size={14} className="absolute bottom-2 right-2 text-blue-700" />}
  </div>;
}

function Tile({ name, hint, slide, choose, sample }: { sample?: string; name: string; hint?: string; slide: Slide; choose: () => void }) {
  return <button type="button" title={hint ?? name} aria-label={name} onClick={choose}
    className="flex w-36 flex-col items-center gap-1.5 rounded-lg p-1 text-xs font-medium text-slate-700 hover:bg-blue-50 focus-visible:ring-2">
    <div aria-hidden="true" ref={node => node?.setAttribute("inert", "")} className="pointer-events-none overflow-hidden rounded border border-slate-200 bg-white">
      {sample ? <QuestionSample kind={sample} /> : <SlideCanvas slide={slide} scale={134 / CANVAS_W} />}
    </div>
    <span className="w-full truncate">{name}</span>
  </button>;
}

function BuiltIn({ layout, pick }: { layout: Layout; pick: (l: Layout) => void }) {
  const [sample] = useState(() => layout.make("preview-" + layout.key));
  return <Tile sample={layout.family === "practice" ? layout.key : undefined} name={layout.label} hint={layout.use} slide={sample} choose={() => pick(layout)} />;
}

export function LayoutChooser({ pick, templates = [], insert, remove }: {
  pick: (l: Layout) => void;
  templates?: { name: string; slide: Slide }[];
  insert?: (slide: Slide) => void;
  remove?: (name: string) => void;
}) {
  const [active, setActive] = useState("Basic");
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const searching = !!query.trim();
  const matches = (text: string) => terms.every(term => text.toLowerCase().includes(term));
  const layouts = LAYOUTS.filter(l => searching ? matches([l.label, l.key, category(l), l.family, l.key === "quickfire" ? "grid" : "", l.use].join(" ")) : category(l) === active);
  const saved = templates.filter(t => searching ? matches(t.name) : active === "My templates");
  return <div>
    <div className="relative m-1 mb-2">
      <Search size={15} className="absolute left-2.5 top-2.5 text-slate-400" />
      <input type="search" aria-label="Find a layout" placeholder="Find a layout" value={query} onChange={e => setQuery(e.target.value)}
        className="h-9 w-full rounded-lg bg-slate-100 pl-8 pr-2 text-sm focus:bg-white focus:ring-2 focus:ring-blue-500" />
    </div>
    <div className="flex max-[460px]:flex-col">
      <div className="flex w-32 shrink-0 flex-col gap-1 border-r border-slate-200 p-1 max-[460px]:w-full max-[460px]:flex-row max-[460px]:overflow-x-auto max-[460px]:border-0">
        {(templates.length ? [...groups, "My templates"] : groups).map(name =>
          <button type="button" key={name} aria-pressed={!searching && name === active} onClick={() => { setActive(name); setQuery(""); }}
            className="shrink-0 rounded-md px-2 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 aria-pressed:bg-blue-50 aria-pressed:text-blue-800">{name}</button>)}
      </div>
      <div key={searching ? "results" : active} className="max-h-[min(360px,50vh)] min-w-0 flex-1 overflow-y-auto">
        <div className="flex flex-wrap justify-evenly gap-y-2">
          {layouts.map(l => <BuiltIn key={l.key} layout={l} pick={pick} />)}
          {saved.map(t => <div key={t.name} className="relative">
            <Tile name={t.name} slide={t.slide} choose={() => insert?.(t.slide)} />
            <button aria-label={`Remove template ${t.name}`} title="Remove template" className="absolute right-1 top-1 rounded-md bg-white p-1.5 text-slate-500 hover:text-red-700"
              onClick={() => { if (window.confirm(`Remove “${t.name}” from your templates?`)) remove?.(t.name); }}><Trash2 size={14} /></button>
          </div>)}
          {!layouts.length && !saved.length && <p role="status" className="p-4 text-sm text-slate-500">No matching layouts</p>}
        </div>
      </div>
    </div>
  </div>;
}
