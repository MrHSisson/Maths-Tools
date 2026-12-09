import { PACKS, CLUE_KINDS, LEVELS, ALL_WORDS, type WordFilter, type PackId, type Level, type ClueKind } from "./words";
import { TOPIC_UNITS, type TopicId } from "./topics";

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

const pill = (on: boolean) =>
  `rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${on ? "border-sky-500 bg-sky-50 text-sky-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`;

/** The topics (grouped by unit) that have at least one hint, so an empty topic never shows. */
function TopicPicker({ filter, onChange }: FilterProps) {
  const have = new Set<TopicId>();
  ALL_WORDS.forEach(w => { (w.tp ?? []).forEach(t => have.add(t)); w.clues.forEach(c => c.tp && have.add(c.tp)); });
  const chosen = filter.topics ?? [];
  return (
    <>
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="font-semibold text-slate-900">Lesson topic</h2>
        <button className={miniBtn} onClick={() => onChange({ ...filter, topics: [] })}>Any topic</button>
      </div>
      <p className="text-sm text-slate-500 mb-3">Optional. Pick a topic to use only what was taught in it, from the key terms and questions you tick below.</p>
      <div className="flex flex-col gap-4">
        {TOPIC_UNITS.map(u => {
          const ids = u.topics.map(t => t.id).filter(t => have.has(t));
          if (ids.length === 0) return null;
          const all = ids.every(t => chosen.includes(t));
          return (
            <div key={u.id}>
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="text-sm font-semibold text-slate-700">{u.name}</h3>
                <button className={miniBtn} onClick={() => onChange({ ...filter, topics: all ? chosen.filter(t => !ids.includes(t)) : [...new Set([...chosen, ...ids])] })}>
                  {all ? "Clear unit" : "Whole unit"}
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {u.topics.filter(t => have.has(t.id)).map(t => (
                  <button key={t.id} className={pill(chosen.includes(t.id))} onClick={() => onChange({ ...filter, topics: toggle<TopicId>(chosen, t.id) })}>{t.name}</button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

/**
 * Where the words come from. Every game offers the mixed key term packs. Bingo also offers a topic and the two sides of every area:
 * Key terms (the language: a word and what it means) and Questions (the skill: an answer and a hint that takes working out).
 */
export function TopicsSection({ filter, onChange, unitPacks }: FilterProps & { unitPacks?: boolean }) {
  if (!unitPacks) {
    return (
      <PackGroup title="Key term packs" note="Mixed categories of vocabulary. A mixed board takes an even share from each." packs={PACKS.filter(p => p.group === "terms")}
        filter={filter} onChange={onChange} cols="lg:grid-cols-3" />
    );
  }
  return (
    <div className="flex flex-col gap-6">
      <div><TopicPicker filter={filter} onChange={onChange} /></div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <PackGroup title="Key terms" note="The language: a word, and what it means. A mixed board takes an even share from each pack." packs={PACKS.filter(p => p.side === "terms")}
            filter={filter} onChange={onChange} cols="lg:grid-cols-1" />
        </div>
        <div>
          <PackGroup title="Questions" note="The skill: an answer on the board, and a hint that takes working out. Each answer appears once on a board." packs={PACKS.filter(p => p.side === "questions")}
            filter={filter} onChange={onChange} cols="lg:grid-cols-1" />
        </div>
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
