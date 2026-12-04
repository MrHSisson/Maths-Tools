import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronDown, Check, Home, Info, ArrowRight, Presentation, Compass } from "lucide-react";
import { PAGE_BG } from "../colors";
import { useLayoutMode } from "../layoutMode";
import { type Roadmap, type RoadmapPart, type RoadmapStep, type RoadmapTopic, type Progress, legacyTicks, partProgress, readTicks, roadmapProgress, stepKey, storageKey, topicProgress } from "./model";

// The page for one roadmap (the data shape is model.ts): the whole section on one page, as nested parts and topics, with a tick on every step (one per level). Ticks are kept on this
// device only. A step opens its tool or deck; the page changes nothing in the tool.

/** the ticked steps of a roadmap, kept in localStorage; an earlier version of the page that ticked whole stages is carried over once */
function useTicks(r: Roadmap): { done: ReadonlySet<string>; toggle: (key: string) => void } {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    try {
      const own = window.localStorage.getItem(storageKey(r));
      if (own !== null) { setDone(readTicks(own, r)); return; }
      const old = r.legacyKey ? legacyTicks(window.localStorage.getItem(r.legacyKey), r) : new Set<string>();
      setDone(old);
    } catch { /* ticks are just not remembered */ }
  }, [r]);
  const toggle = useCallback((key: string) => setDone((d) => {
    const next = new Set(d);
    if (!next.delete(key)) next.add(key);
    try { window.localStorage.setItem(storageKey(r), JSON.stringify([...next])); } catch { /* the tick just is not remembered */ }
    return next;
  }), [r]);
  return { done, toggle };
}

const Bar = ({ p }: { p: Progress }) => (
  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={p.total} aria-valuenow={p.done}>
    <div className={`h-full rounded-full ${p.done === p.total && p.total > 0 ? "bg-emerald-600" : "bg-blue-900"}`} style={{ width: `${p.total ? (100 * p.done) / p.total : 0}%` }} />
  </div>
);
const Count = ({ p }: { p: Progress }) => <span className={`shrink-0 text-xs font-semibold ${p.done === p.total && p.total > 0 ? "text-emerald-700" : "text-slate-500"}`}>{p.done} of {p.total}</span>;

function StepRow({ s, ticked, toggle }: { s: RoadmapStep; ticked: boolean; toggle: (k: string) => void }) {
  const deck = s.kind === "deck";
  return (
    <li className="flex items-stretch gap-2">
      <button type="button" onClick={() => toggle(stepKey(s))} aria-pressed={ticked} aria-label={`${ticked ? "Unmark" : "Mark"} ${s.label}, ${s.sub}, as ${deck ? "viewed" : "done"}`}
        className={`flex w-11 shrink-0 items-center justify-center rounded-xl border ${ticked ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-300 bg-white text-transparent hover:border-slate-400 hover:text-slate-300"}`}>
        <Check size={18} />
      </button>
      <a href={s.href} className={`flex min-h-[48px] min-w-0 flex-1 items-center gap-3 rounded-xl border px-3 py-2 text-left hover:bg-blue-50 ${ticked ? "border-emerald-200 bg-emerald-50/40" : "border-slate-300 bg-slate-50"}`}>
        {deck && <Presentation size={18} className="shrink-0 text-blue-900" />}
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-slate-900">{s.label}</span><span className="block text-xs text-slate-500">{s.sub}</span></span>
        <ArrowRight size={16} className="shrink-0 text-slate-400" />
      </a>
    </li>
  );
}

function Topic({ t, done, toggle }: { t: RoadmapTopic; done: ReadonlySet<string>; toggle: (k: string) => void }) {
  const [more, setMore] = useState(false);
  const p = topicProgress(t, done);
  const groups = Array.from(new Set(t.steps.map((s) => s.group ?? "")));
  const hasMore = !!(t.does || t.can?.length || t.tip || t.towards);
  return (
    <li id={`topic-${t.id}`} className="scroll-mt-4">
      <div className={`rounded-2xl border bg-white shadow-card ${p.done === p.total && p.total > 0 ? "border-emerald-300" : "border-slate-300"}`}>
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-slate-900">{t.title}</h3>
              <p className="text-sm text-slate-500">{t.short}</p>
              {t.scale && <span className="mt-1.5 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">{t.scale}</span>}
            </div>
            <Count p={p} />
          </div>
          <div className="mt-2"><Bar p={p} /></div>
          {groups.map((g) => (
            <div key={g} className="mt-4">
              {g && <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">{g}</div>}
              <ul className="grid gap-2 sm:grid-cols-2">{t.steps.filter((s) => (s.group ?? "") === g).map((s) => <StepRow key={stepKey(s)} s={s} ticked={done.has(stepKey(s))} toggle={toggle} />)}</ul>
            </div>
          ))}
          {hasMore && (
            <button type="button" onClick={() => setMore((m) => !m)} aria-expanded={more} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900">
              <ChevronDown size={16} className={`transition-transform ${more ? "rotate-180" : ""}`} /> About this topic
            </button>
          )}
          {more && (
            <div className="mt-2">
              {t.does && <p className="text-sm leading-relaxed text-slate-700">{t.does}</p>}
              {!!t.can?.length && <><div className="mt-3 text-sm font-semibold text-slate-700">Students can…</div><ul className="mt-1 list-disc pl-5 text-sm text-slate-700">{t.can.map((c) => <li key={c}>{c}</li>)}</ul></>}
              {t.tip && <p className="mt-3 text-sm text-slate-500">{t.tip}</p>}
            </div>
          )}
        </div>
        {more && t.towards && (
          <div className="flex items-start gap-2 rounded-b-2xl border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 sm:px-5">
            <Compass size={16} className="mt-0.5 shrink-0 text-blue-900" /><p><span className="font-semibold text-slate-800">Builds towards what comes next. </span>{t.towards}</p>
          </div>
        )}
      </div>
    </li>
  );
}

function Part({ part, done, toggle, open, setOpen }: { part: RoadmapPart; done: ReadonlySet<string>; toggle: (k: string) => void; open: boolean; setOpen: (o: boolean) => void }) {
  const p = partProgress(part, done);
  return (
    <section id={`part-${part.id}`} className="scroll-mt-4">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-3 rounded-2xl border border-slate-300 bg-white p-4 text-left shadow-card hover:bg-slate-50 sm:p-5">
        <ChevronDown size={20} className={`shrink-0 text-slate-400 transition-transform ${open ? "" : "-rotate-90"}`} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-3"><span className="text-xl font-semibold text-slate-900">{part.title}</span><Count p={p} /></span>
          <span className="mt-0.5 block text-sm text-slate-500">{part.summary}</span>
          <span className="mt-2 block"><Bar p={p} /></span>
        </span>
      </button>
      {open && (
        <div className="mt-3 pl-0 sm:pl-6">
          {part.assumes && <p className="mb-3 text-xs text-slate-500"><b className="font-semibold text-slate-600">Assumed:</b> {part.assumes}</p>}
          <ol className="flex flex-col gap-3">{part.topics.map((t) => <Topic key={t.id} t={t} done={done} toggle={toggle} />)}</ol>
          {part.gate && <p className="mt-3 rounded-2xl border border-slate-300 bg-white p-4 text-sm text-slate-700 shadow-card sm:p-5"><span className="font-semibold text-slate-900">The gate at the end. </span>{part.gate}</p>}
        </div>
      )}
    </section>
  );
}

export default function RoadmapPage({ roadmap }: { roadmap: Roadmap }) {
  const { phone } = useLayoutMode();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { done, toggle } = useTicks(roadmap);
  const total = roadmapProgress(roadmap, done);
  const go = (to: string) => { window.location.href = to; };
  const jump = (id: string) => { setOpen((o) => ({ ...o, [id]: true })); window.setTimeout(() => document.getElementById(`part-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 0); };
  const isOpen = (id: string) => open[id] ?? true;

  return (
    <div className="min-h-screen" style={{ background: PAGE_BG }}>
      <div className={`mx-auto max-w-4xl ${phone ? "px-4 py-4" : "px-6 py-8"}`}>
        <div className="mb-3 flex items-center gap-4">
          <button onClick={() => go("/")} className="inline-flex items-center gap-2 rounded-xl py-1 pr-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><Home size={18} /> Home</button>
          <button onClick={() => go(roadmap.backTo.href)} className="inline-flex items-center gap-1 rounded-xl py-1 pr-2 text-sm font-semibold text-slate-600 hover:text-slate-900"><ChevronLeft size={18} /> {roadmap.backTo.label}</button>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">{roadmap.title}</h1>
            <p className="mt-1 text-slate-500">{roadmap.subtitle}</p>
          </div>
          <button type="button" onClick={() => setAboutOpen((o) => !o)} aria-expanded={aboutOpen} aria-label="About this roadmap"
            className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${aboutOpen ? "bg-blue-900 text-white" : "text-slate-400 hover:bg-slate-100 hover:text-blue-900"}`}>
            <Info size={20} />
          </button>
        </div>
        {aboutOpen && <p role="note" className="mt-3 rounded-xl bg-slate-900 p-3 text-sm leading-snug text-white">{roadmap.about}</p>}

        {/* the whole section at a glance */}
        <nav aria-label="The parts" className="mt-5 rounded-2xl border border-slate-300 bg-white p-4 shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Your progress</h2>
            <Count p={total} />
          </div>
          <div className="mt-2"><Bar p={total} /></div>
          <ol className="mt-3 grid gap-2 sm:grid-cols-3">
            {roadmap.parts.map((part, i) => {
              const p = partProgress(part, done);
              const complete = p.done === p.total && p.total > 0;
              return (
                <li key={part.id}>
                  <button type="button" onClick={() => jump(part.id)} className="flex w-full items-start gap-3 rounded-xl border border-slate-200 px-3 py-2 text-left hover:bg-slate-50">
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${complete ? "bg-emerald-600" : "bg-blue-900"}`}>{complete ? <Check size={13} /> : i + 1}</span>
                    <span className="min-w-0"><span className="block text-sm font-semibold text-slate-900">{part.title}</span><span className="block text-xs text-slate-500">{p.done} of {p.total} steps</span></span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-5 flex flex-col gap-4">
          {roadmap.parts.map((part) => <Part key={part.id} part={part} done={done} toggle={toggle} open={isOpen(part.id)} setOpen={(o) => setOpen((x) => ({ ...x, [part.id]: o }))} />)}
        </div>

        {roadmap.notes.map((n) => (
          <div key={n.title} className="mt-5 rounded-2xl border border-slate-300 bg-white p-4 shadow-card sm:p-5">
            <h2 className="text-lg font-semibold text-slate-900">{n.title}</h2>
            {n.intro && <p className="mt-1 text-sm text-slate-600">{n.intro}</p>}
            <ul className="mt-3 flex flex-col gap-3 text-sm text-slate-700">
              {n.items.map((it) => (
                <li key={it.heading}>
                  <div className="flex flex-wrap items-center gap-2"><span className="font-semibold text-slate-900">{it.heading}</span>{it.tag && <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${it.good ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-500"}`}>{it.tag}</span>}</div>
                  <p className="mt-0.5 text-slate-600">{it.text}</p>
                </li>
              ))}
            </ul>
            {n.footnote && <p className="mt-3 text-xs text-slate-400">{n.footnote}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
