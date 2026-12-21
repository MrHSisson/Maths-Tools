import { useState } from "react";
import { Blocks, type Section } from "../admin/DevelopmentsPage";
import docs from "../generated/adminDocs.json";
import { LayoutGuide } from "../tools/TeacherTools/StudioLayouts";

const deckTitle = /\bdecks?\b/i;
const summary = "min-h-11 cursor-pointer py-3 text-sm font-medium";

const featureSections = (docs.features as Section[]).filter(section => section.level === 3 && !deckTitle.test(section.title));
const guideSections = (docs.guide as Section[]).filter(section => !deckTitle.test(section.title) && section.blocks.length);
const techniqueSections = (docs.techniques as Section[]);
type PlanReferenceView = "feature-guide" | "build-guide" | "layout-guide" | "techniques-guide";

export function PlanReference({ view }: { view: PlanReferenceView }) {
  const [query, setQuery] = useState("");
  if (view === "layout-guide") return <section className="min-w-0 space-y-2"><h3 className="text-sm font-semibold">Layout guide</h3><p className="text-xs text-slate-500">How every Decision and Mechanics tool shows its working, on the real Studio page.</p><LayoutGuide /></section>;
  const needle = query.trim().toLowerCase();

  const title = view === "feature-guide" ? "Feature guide" : view === "techniques-guide" ? "Techniques guide" : "How tools are built";
  const matches = (name: string) => name.toLowerCase().includes(needle);

  return <section className="min-w-0 space-y-2">
    <h3 className="text-sm font-semibold">{title}</h3>
    <input type="search" aria-label={`Search ${title.toLowerCase()}`} placeholder="Search"
      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
      value={query} onChange={event => setQuery(event.target.value)} />
    <div className="divide-y divide-slate-200 break-words">
      {(view === "feature-guide" ? featureSections : view === "techniques-guide" ? techniqueSections : guideSections)
        .filter(item => matches(item.title)).map(item => (
          <details key={item.title}>
            <summary className={summary}>{item.title}</summary>
            <div className="pb-3"><Blocks blocks={item.blocks} /></div>
          </details>
        ))}
    </div>
  </section>;
}

export function isPlanReference(view: string | null | undefined): view is PlanReferenceView {
  return view === "feature-guide" || view === "build-guide" || view === "layout-guide" || view === "techniques-guide";
}
