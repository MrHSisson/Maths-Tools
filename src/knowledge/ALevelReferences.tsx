import { useState } from "react";
import { Search } from "lucide-react";
import { ALL_TOOLS } from "../registry";
import { chapterByCode, practice, specification, type Chapter } from "../tools/ALevel/course";
import { findPoints, locationLabel, readings } from "../tools/ALevel/navigation";

const link = "font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-900";
const interactive: Record<string, string> = { E: "unit-circle", O: "p-value" };

export function ReferenceSearch() {
  const [point, setPoint] = useState("");
  const chapter = chapterByCode.get(point[0]);
  const [query, setQuery] = useState("");
  const results = findPoints(query);
  return <div className="mt-5">
    <p className="mb-1 text-sm font-semibold text-slate-700">Search Pure, Statistics and Mechanics</p>
    <label className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 focus-within:ring-2 focus-within:ring-indigo-500">
      <Search size={18} className="shrink-0 text-slate-500" />
      <input type="search" value={query} onChange={e => { setQuery(e.target.value); setPoint(""); }} aria-label="Search all A-level Maths topics"
        placeholder="Find a skill or AQA code" className="min-w-0 flex-1 bg-transparent py-3 text-base outline-none" />
    </label>
    {query.trim() && <div className="mt-2 max-h-72 overflow-auto rounded-xl border border-slate-200 bg-white">
      <p role="status" className="px-4 py-2 text-sm text-slate-600">{results.length ? `${results.length} matching specification point${results.length === 1 ? "" : "s"}` : "No matches. Try a skill, a code or Book 1 Ch 22."}</p>
      {results.map(r => <button key={r.ref} type="button" onClick={() => setPoint(r.ref)} className="flex w-full items-center text-left gap-3 border-t px-4 py-3 text-sm hover:bg-indigo-50">
        <strong className="w-8 shrink-0 text-indigo-700">{r.ref}</strong><span className="flex-1 font-medium">{r.label}</span><span className="text-xs text-slate-500">{r.strand}</span>
      </button>)}
    </div>}
    {chapter && <ChapterReferences key={point} chapter={chapter} point={point} />}
    <div className="my-3 flex flex-wrap gap-3 text-sm">
      <a className={link} href={specification(7)} target="_blank" rel="noreferrer">AQA specification</a>
      <a className={link} href={specification(11)} target="_blank" rel="noreferrer">Overarching themes</a>
      <a className={link} href={specification(26)} target="_blank" rel="noreferrer">Large data set and technology</a>
    </div>
  </div>;
}

export function ChapterReferences({ chapter, point }: { chapter: Chapter; point?: string }) {
  const extra = ALL_TOOLS.find(tool => tool.id === interactive[chapter.id] && tool.enabled !== false);
  const selected = chapter.statements.find(s => s.ref === point);
  const [scope, setScope] = useState(selected?.ref ?? "All");
  const visible = chapter.statements.filter(s => scope === "All" || scope === s.ref ||
    (scope === "AS" && s.asPage) || (scope === "A2" && (!s.asPage || s.a2Adds)));
  return <section className="mt-5 pb-4">
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {["All", "AS", "A2", ...(selected ? [selected.ref] : [])].map(key =>
        <button type="button" key={key} aria-pressed={scope === key} onClick={() => setScope(key)}
          className={`rounded-full border px-4 py-2 font-semibold ${scope === key ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-300 bg-white text-slate-700"}`}>
          {key === "A2" ? "Beyond AS" : key}
        </button>)}
      {extra && <a className={`${link} ml-auto hidden sm:block`} href={extra.path} target="_blank" rel="noreferrer">Explore with {extra.name}</a>}
    </div>
    <p className="my-3 text-sm text-slate-600">{scope === "AS" || scope === "A2" ? "Showing specification content only. Select All for Cambridge references and practice." : "AQA defines the scope. Cambridge references are provisional starting points using original PDF pages."}</p>
    {!visible.length && <p className="rounded-xl bg-white p-4">No {scope === "AS" ? "AS content" : "additional A-level content"} listed for this chapter.</p>}
    <div className="space-y-4">
      {visible.map(s => <article key={s.ref} className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card">
        <header className="flex flex-wrap items-center gap-3 border-b bg-indigo-50/60 px-4 py-3">
          <span className="rounded-lg bg-indigo-700 px-3 py-1 font-mono font-bold text-white">{s.ref}</span>
          <div className="ml-auto flex gap-3 text-sm">
            {s.asPage && scope !== "A2" && <a className={link} href={specification(s.asPage, 7356)} target="_blank" rel="noreferrer">AS · p {s.asPage}</a>}
            <a className={link} href={specification(s.page)} target="_blank" rel="noreferrer">A-level · p {s.page}</a>
          </div>
        </header>
        <div className="grid gap-4 p-4">
          <div className="space-y-3 text-[15px] leading-relaxed text-slate-800">
            {s.asPage && scope !== "A2" && <p>{s.text}</p>}
            {scope !== "AS" && (!s.asPage || s.a2Adds) && <p><strong className="mr-2 rounded bg-amber-100 px-2 py-1 text-xs text-amber-900">Beyond AS</strong>{s.asPage ? s.a2Adds : s.text}</p>}
            {scope !== "AS" && scope !== "A2" && (practice[s.ref] ?? []).map(id => {
              const tool = ALL_TOOLS.find(t => t.id === id && t.enabled !== false);
              return tool && <a key={id} className={`${link} block`} href={tool.path} target="_blank" rel="noreferrer">Practise {tool.name}</a>;
            })}
          </div>
          {scope !== "AS" && scope !== "A2" && <ul className="divide-y divide-slate-200 rounded-xl bg-slate-50 px-3">
            {readings(s.ref).map(p => <li key={locationLabel(p)} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2">
              <span className="text-sm font-medium text-slate-900">{p.skill}</span>
              <span className="text-xs tabular-nums text-slate-600">{locationLabel(p)}</span>
            </li>)}
          </ul>}
        </div>
      </article>)}
    </div>
  </section>;
}
