import { PACKS, CLUE_KINDS, LEVELS, ALL_WORDS, type WordFilter, type PackId, type Level, type ClueKind } from "./words";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { TOPIC_UNITS, type TopicId, type TopicPick, type TopicSide } from "./topics";
import { AREAS, type Subtopic } from "./areas";

const chip = (on: boolean) =>
  `text-left rounded-2xl border p-4 transition-colors ${on ? "border-sky-500 bg-sky-50" : "border-slate-300 bg-white hover:bg-slate-50"}`;

const toggle = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);

type FilterProps = { filter: WordFilter; onChange: (f: WordFilter) => void };

const miniBtn = "text-sm font-semibold text-sky-800 hover:underline";

function PackGroup({ title, note, packs, filter, onChange, cols }: FilterProps & { title: string; note?: string; packs: typeof PACKS; cols: string }) {
  const ids = packs.map(p => p.id);
  return (
    <>
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <div className="flex gap-3">
          <button className={miniBtn} onClick={() => onChange({ ...filter, packs: [...new Set([...filter.packs, ...ids])] })}>All</button>
          <button className={miniBtn} onClick={() => onChange({ ...filter, packs: filter.packs.filter(p => !ids.includes(p)) })}>None</button>
        </div>
      </div>
      {note && <p className="text-sm text-slate-500 mb-3">{note}</p>}
      <div className={`grid gap-3 sm:grid-cols-2 ${cols} ${note ? "" : "mt-2"}`}>
        {packs.map(p => (
          <button key={p.id} className={chip(filter.packs.includes(p.id))}
            onClick={() => onChange({ ...filter, packs: toggle<PackId>(filter.packs, p.id) })}>
            <div className="font-semibold text-slate-900">{p.name}</div>
            <div className="text-sm text-slate-500">{p.blurb}</div>
          </button>
        ))}
      </div>
    </>
  );
}

const pillBtn = "min-h-[40px] inline-flex items-center rounded-full border px-3.5 text-sm font-semibold transition-colors";
const pillOn = "border-sky-500 bg-sky-50 text-sky-900";
const pillOff = "border-slate-300 bg-white text-slate-700 hover:bg-slate-50";
const pillSome = "border-sky-400 border-dashed bg-white text-sky-900";

const setPacks = (f: WordFilter, ids: PackId[], on: boolean): WordFilter =>
  ({ ...f, packs: on ? [...new Set([...f.packs, ...ids])] : f.packs.filter(p => !ids.includes(p)) });

/** One side (Key terms or Questions) of a row: on when every pack of that side is ticked, dashed when only some are, and "none yet" when the row has none. */
function SidePill({ label, ids, filter, onChange }: FilterProps & { label: string; ids: PackId[] }) {
  if (ids.length === 0) return <span className="px-2 text-sm text-slate-400">no {label.toLowerCase()} yet</span>;
  const n = ids.filter(id => filter.packs.includes(id)).length;
  const all = n === ids.length;
  return (
    <button aria-pressed={all} onClick={() => onChange(setPacks(filter, ids, !all))} className={`${pillBtn} ${all ? pillOn : n > 0 ? pillSome : pillOff}`}>
      {label}
    </button>
  );
}

function SidePills({ subs, filter, onChange }: FilterProps & { subs: Subtopic[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <SidePill label="Key terms" ids={subs.flatMap(x => x.terms)} filter={filter} onChange={onChange} />
      <SidePill label="Questions" ids={subs.flatMap(x => x.questions)} filter={filter} onChange={onChange} />
    </div>
  );
}

function Chevron({ open, label, onClick, children }: { open: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-expanded={open} aria-label={`${open ? "Close" : "Open"} ${label}`}
      className="flex items-center gap-2 min-h-[40px] text-left font-semibold text-slate-900 hover:text-sky-800">
      {open ? <ChevronDown size={20} className="shrink-0 text-slate-500" /> : <ChevronRight size={20} className="shrink-0 text-slate-500" />}
      {children}
    </button>
  );
}

function AreaRow({ area, filter, onChange }: FilterProps & { area: typeof AREAS[number] }) {
  const [open, setOpen] = useState(false);
  const ids = area.subs.flatMap(x => [...x.terms, ...x.questions]);
  const n = ids.filter(id => filter.packs.includes(id)).length;
  // An area with one subtopic has nothing to open: it is just a row with its two buttons.
  if (area.subs.length === 1) {
    const sub = area.subs[0];
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 py-2">
        <div className="min-h-[40px] flex flex-col justify-center pl-7"><span className="font-semibold text-slate-900">{area.name}</span><span className="text-sm text-slate-500">{sub.blurb}</span></div>
        <SidePills subs={[sub]} filter={filter} onChange={onChange} />
      </div>
    );
  }
  return (
    <div className="py-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Chevron open={open} label={area.name} onClick={() => setOpen(!open)}>
          <span>{area.name}</span><span className="text-sm font-normal text-slate-500">{n} of {ids.length} ticked</span>
        </Chevron>
        <SidePills subs={area.subs} filter={filter} onChange={onChange} />
      </div>
      {open && (
        <div className="mt-1 ml-3 border-l border-slate-200 pl-4 divide-y divide-slate-100">
          {area.subs.map(sub => (
            <div key={sub.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div className="min-h-[40px] flex flex-col justify-center"><span className="font-semibold text-slate-900">{sub.name}</span><span className="text-sm text-slate-500">{sub.blurb}</span></div>
              <SidePills subs={[sub]} filter={filter} onChange={onChange} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Which sides each lesson topic has: a topic with no questions yet only offers Key terms. */
function topicSides(): Map<TopicId, Set<TopicSide>> {
  const m = new Map<TopicId, Set<TopicSide>>();
  ALL_WORDS.forEach(w => {
    const side = PACKS.find(p => p.id === w.pack)?.side ?? "terms";
    w.clues.forEach(c => (c.tp ? [c.tp] : w.tp ?? []).forEach(t => m.set(t, (m.get(t) ?? new Set()).add(side))));
  });
  return m;
}

const SIDE_LABEL: Record<TopicSide, string> = { terms: "Key terms", questions: "Questions" };

/** One side of a set of topics: on when every topic that has this side includes it, dashed when only some do. */
function TopicSidePill({ side, ids, have, filter, onChange }: FilterProps & { side: TopicSide; ids: TopicId[]; have: Map<TopicId, Set<TopicSide>> }) {
  const mine = ids.filter(id => have.get(id)?.has(side));
  if (mine.length === 0) return <span className="px-2 text-sm text-slate-400">no {SIDE_LABEL[side].toLowerCase()} yet</span>;
  const picks = filter.topics ?? [];
  const n = mine.filter(id => picks.find(p => p.id === id)?.sides.includes(side)).length;
  const all = n === mine.length;
  const set = (on: boolean): TopicPick[] => {
    const rest = picks.filter(p => !mine.includes(p.id));
    const changed = mine.flatMap(id => {
      const had = picks.find(p => p.id === id)?.sides ?? [];
      const sides = on ? [...new Set([...had, side])] : had.filter(x => x !== side);
      return sides.length ? [{ id, sides } as TopicPick] : [];
    });
    return [...rest, ...changed];
  };
  return (
    <button aria-pressed={all} onClick={() => onChange({ ...filter, topics: set(!all) })} className={`${pillBtn} ${all ? pillOn : n > 0 ? pillSome : pillOff}`}>
      {SIDE_LABEL[side]}
    </button>
  );
}

function TopicSidePills({ ids, have, filter, onChange }: FilterProps & { ids: TopicId[]; have: Map<TopicId, Set<TopicSide>> }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <TopicSidePill side="terms" ids={ids} have={have} filter={filter} onChange={onChange} />
      <TopicSidePill side="questions" ids={ids} have={have} filter={filter} onChange={onChange} />
    </div>
  );
}

/** Lesson units open into topics, the same way areas open into subtopics, and every row has Key terms and Questions. A topic narrows whatever is ticked above. */
function LessonTopics({ filter, onChange }: FilterProps) {
  const have = topicSides();
  const picks = filter.topics ?? [];
  const [open, setOpen] = useState<string[]>(() => TOPIC_UNITS.filter(u => u.topics.some(t => picks.some(p => p.id === t.id))).map(u => u.id));
  return (
    <div className="divide-y divide-slate-100">
      {TOPIC_UNITS.map(u => {
        const topics = u.topics.filter(t => have.has(t.id));
        if (topics.length === 0) return null;
        const ids = topics.map(t => t.id);
        const isOpen = open.includes(u.id);
        const chosen = ids.filter(id => picks.some(p => p.id === id)).length;
        // A unit with one topic has nothing to open: it is just a row with its two buttons.
        if (topics.length === 1) {
          return (
            <div key={u.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div className="min-h-[40px] flex flex-col justify-center pl-7"><span className="font-semibold text-slate-900">{u.name}</span></div>
              <TopicSidePills ids={ids} have={have} filter={filter} onChange={onChange} />
            </div>
          );
        }
        return (
          <div key={u.id} className="py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Chevron open={isOpen} label={u.name} onClick={() => setOpen(isOpen ? open.filter(x => x !== u.id) : [...open, u.id])}>
                <span>{u.name}</span><span className="text-sm font-normal text-slate-500">{chosen} of {ids.length} chosen</span>
              </Chevron>
              <TopicSidePills ids={ids} have={have} filter={filter} onChange={onChange} />
            </div>
            {isOpen && (
              <div className="mt-1 ml-3 border-l border-slate-200 pl-4 divide-y divide-slate-100">
                {topics.map(t => (
                  <div key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span className="min-h-[40px] flex items-center font-semibold text-slate-900">{t.name}</span>
                    <TopicSidePills ids={[t.id]} have={have} filter={filter} onChange={onChange} />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Where the words come from. Every game offers the mixed key term packs. Bingo offers one tree: each area opens into subtopics, and every
 * row has Key terms (the language) and Questions (the skill) side by side, so you can take either or both. Lesson topics narrow the result.
 */
export function TopicsSection({ filter, onChange, unitPacks }: FilterProps & { unitPacks?: boolean }) {
  if (!unitPacks) {
    return (
      <PackGroup title="Key term packs" note="Mixed categories of vocabulary. A mixed board takes an even share from each." packs={PACKS.filter(p => p.group === "terms")}
        filter={filter} onChange={onChange} cols="lg:grid-cols-3" />
    );
  }
  const every = AREAS.flatMap(a => a.subs.flatMap(x => [...x.terms, ...x.questions]));
  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="font-semibold text-slate-900">What to include</h2>
          <div className="flex gap-3">
            <button className={miniBtn} onClick={() => onChange(setPacks(filter, every, true))}>All</button>
            <button className={miniBtn} onClick={() => onChange(setPacks(filter, every, false))}>None</button>
          </div>
        </div>
        <p className="text-sm text-slate-500 mb-2">Open an area to choose its subtopics. Each row has Key terms (a word and what it means) and Questions (an answer, and a hint that takes working out). A mixed board takes an even share from each pack.</p>
        <div className="divide-y divide-slate-100">
          {AREAS.map(a => <AreaRow key={a.id} area={a} filter={filter} onChange={onChange} />)}
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between mb-1">
          <h2 className="font-semibold text-slate-900">Lesson topic</h2>
          <button className={miniBtn} onClick={() => onChange({ ...filter, topics: [] })}>Any topic</button>
        </div>
        <p className="text-sm text-slate-500 mb-2">Optional. Open a unit and pick what was taught, with Key terms, Questions or both. Only those words and hints are used, from what is ticked above.</p>
        <LessonTopics filter={filter} onChange={onChange} />
      </div>
    </div>
  );
}

export function LevelSection({ filter, onChange }: FilterProps) {
  return (
    <>
      <h2 className="font-semibold text-slate-900 mb-3">Level</h2>
      <div className="grid gap-3">
        {LEVELS.map(k => (
          <button key={k.id} className={chip(filter.levels.includes(k.id))}
            onClick={() => onChange({ ...filter, levels: toggle<Level>(filter.levels, k.id) })}>
            <div className="font-semibold text-slate-900">{k.name}</div>
            <div className="text-sm text-slate-500">{k.blurb}</div>
          </button>
        ))}
      </div>
    </>
  );
}

export function CluesSection({ filter, onChange }: FilterProps) {
  return (
    <>
      <h2 className="font-semibold text-slate-900 mb-3">Clues</h2>
      <div className="grid gap-3">
        {CLUE_KINDS.map(k => (
          <button key={k.id} className={chip(filter.kinds.includes(k.id))}
            onClick={() => onChange({ ...filter, kinds: toggle<ClueKind>(filter.kinds, k.id) })}>
            <div className="font-semibold text-slate-900">{k.name}</div>
            <div className="text-sm text-slate-500">{k.blurb}</div>
          </button>
        ))}
      </div>
    </>
  );
}

export const optionChip = chip;
