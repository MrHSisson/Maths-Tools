import { PACKS, CLUE_KINDS, LEVELS, type WordFilter, type PackId, type Level, type ClueKind } from "./words";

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

/** Every pack is the same kind of thing. Key term packs are mixed categories of vocabulary; unit packs (Bingo only) are one unit's answers and hints. */
export function TopicsSection({ filter, onChange, unitPacks }: FilterProps & { unitPacks?: boolean }) {
  return (
    <>
      <PackGroup title="Key term packs" note="Mixed categories of vocabulary. A mixed board takes an even share from each." packs={PACKS.filter(p => p.group === "terms")}
        filter={filter} onChange={onChange} cols="lg:grid-cols-3" />
      {unitPacks && (
        <div className="mt-6">
          <PackGroup title="Unit packs" note="A unit's answers, each with hints. Untick the key term packs above to play a unit on its own." packs={PACKS.filter(p => p.group === "units")}
            filter={filter} onChange={onChange} cols="lg:grid-cols-4" />
        </div>
      )}
    </>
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
