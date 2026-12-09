import { PACKS, TOPICS, CLUE_KINDS, KEY_STAGES, type WordFilter, type PackId, type TopicId, type ClueKind, type Ks } from "./words";

const chip = (on: boolean) =>
  `text-left rounded-2xl border p-4 transition-colors ${on ? "border-sky-500 bg-sky-50" : "border-slate-300 bg-white hover:bg-slate-50"}`;

const toggle = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);

type FilterProps = { filter: WordFilter; onChange: (f: WordFilter) => void };

const miniBtn = "text-sm font-semibold text-sky-800 hover:underline";

export function TopicsSection({ filter, onChange, topicSets }: FilterProps & { topicSets?: boolean }) {
  const topics = filter.topics ?? [];
  return (
    <>
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="font-semibold text-slate-900">Topics</h2>
        <div className="flex gap-3">
          <button className={miniBtn} onClick={() => onChange({ ...filter, packs: PACKS.map(p => p.id) })}>All</button>
          <button className={miniBtn} onClick={() => onChange({ ...filter, packs: [] })}>None</button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PACKS.map(p => (
          <button key={p.id} className={chip(filter.packs.includes(p.id))}
            onClick={() => onChange({ ...filter, packs: toggle<PackId>(filter.packs, p.id) })}>
            <div className="font-semibold text-slate-900">{p.name}</div>
            <div className="text-sm text-slate-500">{p.blurb}</div>
          </button>
        ))}
      </div>
      {topicSets && (
        <>
          <div className="flex items-baseline justify-between mt-6 mb-1">
            <h2 className="font-semibold text-slate-900">Topic sets</h2>
            <div className="flex gap-3">
              <button className={miniBtn} onClick={() => onChange({ ...filter, topics: TOPICS.map(t => t.id) })}>All</button>
              <button className={miniBtn} onClick={() => onChange({ ...filter, topics: [] })}>None</button>
            </div>
          </div>
          <p className="text-sm text-slate-500 mb-3">Unit sets for a class that has just finished a topic. They ignore Level. Switch the topics above to None to play a topic set on its own.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map(t => (
              <button key={t.id} className={chip(topics.includes(t.id))}
                onClick={() => onChange({ ...filter, topics: toggle<TopicId>(topics, t.id) })}>
                <div className="font-semibold text-slate-900">{t.name}</div>
                <div className="text-sm text-slate-500">{t.blurb}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export function LevelSection({ filter, onChange }: FilterProps) {
  return (
    <>
      <h2 className="font-semibold text-slate-900 mb-3">Level</h2>
      <div className="grid gap-3">
        {KEY_STAGES.map(k => (
          <button key={k.id} className={chip(filter.ks.includes(k.id))}
            onClick={() => onChange({ ...filter, ks: toggle<Ks>(filter.ks, k.id) })}>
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
