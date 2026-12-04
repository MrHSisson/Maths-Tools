import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronDown, Check, Home, Info, ArrowRight, Presentation } from "lucide-react";
import { PAGE_BG } from "../colors";
import { useLayoutMode } from "../layoutMode";
import { type Roadmap, type RoadmapPart, type RoadmapStep, type RoadmapTopic, allSteps, legacyTicks, partProgress, readTicks, roadmapProgress, stepKey, storageKey, topicProgress } from "./model";

// The page for one roadmap (the data shape is model.ts): a student's path through a section, as one column in series. Parts are headings, each topic's steps run down a rail one
// below the other, and a tick on the rail marks a step done. Only the part the student is up to is open; the next step is marked; a topic's detail is behind its (i).
// Ticks are kept on this device only. A step opens its tool or deck; the page changes nothing in the tool.

/** the ticked steps of a roadmap, kept in localStorage; an earlier version of the page that ticked whole stages is carried over once */
function useTicks(r: Roadmap): { done: ReadonlySet<string>; toggle: (key: string) => void } {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  useEffect(() => {
    try {
      const own = window.localStorage.getItem(storageKey(r));
      if (own !== null) { setDone(readTicks(own, r)); return; }
      setDone(r.legacyKey ? legacyTicks(window.localStorage.getItem(r.legacyKey), r) : new Set<string>());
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

const Count = ({ done, total }: { done: number; total: number }) => <span className={`shrink-0 text-xs font-semibold ${done === total && total > 0 ? "text-emerald-700" : "text-slate-400"}`}>{done} of {total}</span>;

function Step({ s, ticked, next, toggle }: { s: RoadmapStep; ticked: boolean; next: boolean; toggle: (k: string) => void }) {
  const deck = s.kind === "deck";
  return (
    <li className="relative">
      {/* the tick sits on the rail */}
      <button type="button" onClick={() => toggle(stepKey(s))} aria-pressed={ticked} aria-label={`${ticked ? "Unmark" : "Mark"} ${s.label}, ${s.sub}, as ${deck ? "viewed" : "done"}`}
        className="absolute -left-[39px] top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full">
        <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${ticked ? "border-emerald-600 bg-emerald-600 text-white" : next ? "border-blue-900 bg-white text-transparent ring-4 ring-blue-100" : "border-slate-300 bg-white text-transparent"}`}><Check size={14} strokeWidth={3} /></span>
      </button>
      <a href={s.href} className={`flex min-h-[52px] items-center gap-3 rounded-xl border px-4 py-2.5 hover:bg-blue-50 ${next ? "border-blue-900 bg-white shadow-card" : ticked ? "border-slate-200 bg-white/60" : "border-slate-300 bg-white"}`}>
        {deck && <Presentation size={18} className="shrink-0 text-blue-900" />}
        <span className="min-w-0 flex-1">
          <span className={`block text-sm font-semibold ${ticked ? "text-slate-500" : "text-slate-900"}`}>{s.label}{next && <span className="ml-2 rounded-full bg-blue-900 px-2 py-0.5 align-middle text-[11px] font-semibold text-white">Next</span>}</span>
          <span className="block text-xs text-slate-500">{s.sub}</span>
        </span>
        <ArrowRight size={16} className="shrink-0 text-slate-400" />
      </a>
    </li>
  );
}

function Topic({ t, done, nextKey, toggle }: { t: RoadmapTopic; done: ReadonlySet<string>; nextKey: string | undefined; toggle: (k: string) => void }) {
  const [more, setMore] = useState(false);
  const p = topicProgress(t, done);
  const hasMore = !!(t.does || t.can?.length || t.tip || t.towards || t.scale);
  return (
    <li id={`topic-${t.id}`} className="scroll-mt-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-slate-900">{t.title}</h3>
          <p className="text-sm text-slate-500">{t.short}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1 pt-1">
          <Count done={p.done} total={p.total} />
          {hasMore && (
            <button type="button" onClick={() => setMore((m) => !m)} aria-expanded={more} aria-label={`About ${t.title}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full ${more ? "bg-blue-900 text-white" : "text-slate-400 hover:bg-slate-100 hover:text-blue-900"}`}><Info size={18} /></button>
          )}
        </div>
      </div>
      {more && (
        <div className="mt-2 rounded-xl bg-slate-100 p-3 text-sm leading-relaxed text-slate-700">
          {t.scale && <p className="text-xs font-semibold text-slate-500">{t.scale}</p>}
          {t.does && <p className={t.scale ? "mt-1" : ""}>{t.does}</p>}
          {!!t.can?.length && <><p className="mt-2 font-semibold">You can…</p><ul className="mt-0.5 list-disc pl-5">{t.can.map((c) => <li key={c}>{c}</li>)}</ul></>}
          {t.tip && <p className="mt-2 text-slate-500">{t.tip}</p>}
          {t.towards && <p className="mt-2 text-slate-500"><span className="font-semibold text-slate-700">Next: </span>{t.towards}</p>}
        </div>
      )}
      <ol className="mt-3 ml-5 flex flex-col gap-2 border-l-2 border-slate-200 pl-8">
        {t.steps.map((s) => <Step key={stepKey(s)} s={s} ticked={done.has(stepKey(s))} next={stepKey(s) === nextKey} toggle={toggle} />)}
      </ol>
    </li>
  );
}

function Part({ part, done, nextKey, toggle, open, setOpen }: { part: RoadmapPart; done: ReadonlySet<string>; nextKey: string | undefined; toggle: (k: string) => void; open: boolean; setOpen: (o: boolean) => void }) {
  const p = partProgress(part, done);
  const complete = p.done === p.total && p.total > 0;
  return (
    <section id={`part-${part.id}`} className="scroll-mt-4">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-left shadow-card hover:bg-slate-50">
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${complete ? "bg-emerald-600" : "bg-blue-900"}`}>{complete ? <Check size={15} strokeWidth={3} /> : <ChevronDown size={16} className={`transition-transform ${open ? "" : "-rotate-90"}`} />}</span>
        <span className="min-w-0 flex-1"><span className="block text-lg font-semibold text-slate-900">{part.title}</span>{!open && <span className="block text-sm text-slate-500">{part.summary}</span>}</span>
        <Count done={p.done} total={p.total} />
      </button>
      {open && (
        <div className="mt-4 px-1 sm:px-3">
          <p className="mb-4 text-sm text-slate-500">{part.summary}</p>
          <ol className="flex flex-col gap-8">{part.topics.map((t) => <Topic key={t.id} t={t} done={done} nextKey={nextKey} toggle={toggle} />)}</ol>
          {part.gate && <p className="mt-6 text-sm text-slate-500"><span className="font-semibold text-slate-700">By the end: </span>{part.gate}</p>}
        </div>
      )}
    </section>
  );
}

export default function RoadmapPage({ roadmap }: { roadmap: Roadmap }) {
  const { phone } = useLayoutMode();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [teacherOpen, setTeacherOpen] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const { done, toggle } = useTicks(roadmap);
  const total = roadmapProgress(roadmap, done);
  const steps = allSteps(roadmap);
  const next = steps.find((s) => !done.has(stepKey(s)));
  const nextKey = next ? stepKey(next) : undefined;
  // the part the student is up to is open; the others are one line each until opened
  const nextPart = next ? roadmap.parts.find((p) => p.topics.some((t) => t.steps.some((s) => stepKey(s) === nextKey))) : undefined;
  const isOpen = (id: string) => open[id] ?? (id === (nextPart ?? roadmap.parts[0])?.id);
  const go = (to: string) => { window.location.href = to; };

  return (
    <div className="min-h-screen" style={{ background: PAGE_BG }}>
      <div className={`mx-auto max-w-2xl ${phone ? "px-4 py-4" : "px-6 py-8"}`}>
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

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="text-sm font-semibold text-slate-600">{total.done} of {total.total} steps done</span>
          {next && <a href={next.href} className="inline-flex items-center gap-1.5 rounded-full bg-blue-900 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Next: {next.label} <ArrowRight size={15} /></a>}
        </div>

        <div className="mt-5 flex flex-col gap-4">
          {roadmap.parts.map((part) => <Part key={part.id} part={part} done={done} nextKey={nextKey} toggle={toggle} open={isOpen(part.id)} setOpen={(o) => setOpen((x) => ({ ...x, [part.id]: o }))} />)}
        </div>

        {roadmap.notes.length > 0 && (
          <div className="mt-8">
            <button type="button" onClick={() => setTeacherOpen((o) => !o)} aria-expanded={teacherOpen} className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-900">
              <ChevronDown size={16} className={`transition-transform ${teacherOpen ? "" : "-rotate-90"}`} /> For teachers: textbook exercises and what the tools do not cover
            </button>
            {teacherOpen && roadmap.notes.map((n) => (
              <div key={n.title} className="mt-3 rounded-2xl border border-slate-300 bg-white p-4 shadow-card">
                <h2 className="text-base font-semibold text-slate-900">{n.title}</h2>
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
        )}
      </div>
    </div>
  );
}
