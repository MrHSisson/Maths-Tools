import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { ALL_WORDS, PACKS, getBankVersion, type WordFilter } from "./words";
import { BLENDS, TOPIC_TREE, UNIT_TREE, leavesOf, type TopicId, type TopicNode, type TopicPick, type TopicSide, type UnitNode } from "./topics";

/**
 * The one menu for choosing what a bingo draws from. Every row, at any depth, is the same: a name, an optional chevron, and two
 * checkboxes (Key terms, Questions). A parent's box shows all, some or none of what is under it. Strands, units and blends are
 * only different ways to reach the same topics, so ticking a topic means the same thing everywhere.
 */

type Have = Map<TopicId, Set<TopicSide>>;
interface Row { id: string; name: string; topics: TopicId[]; children: Row[] }

const SIDES: { side: TopicSide; label: string }[] = [{ side: "terms", label: "Key terms" }, { side: "questions", label: "Questions" }];

/** Which sides each topic has content for. A side with nothing in it is greyed out. */
function useHave(): Have {
  const version = getBankVersion();
  return useMemo(() => {
    const m: Have = new Map();
    ALL_WORDS.forEach(w => {
      const side: TopicSide = PACKS.find(p => p.id === w.pack)?.side ?? "terms";
      w.clues.forEach(c => (c.tp ? [c.tp] : w.tp ?? []).forEach(t => m.set(t, (m.get(t) ?? new Set()).add(side))));
    });
    return m;
  }, [version]); // eslint-disable-line react-hooks/exhaustive-deps -- deliberate: the bank is a module-level array refilled in place; its version is the signal
}

/** A group with a single topic under it is just that topic, so it shows as one row rather than a chevron with one child. */
function topicRow(n: TopicNode): Row {
  const kids = n.children ?? [];
  if (kids.length === 1 && kids[0].topic) return { id: n.id, name: n.name, topics: [kids[0].topic], children: [] };
  return { id: n.id, name: n.name, topics: leavesOf(n), children: n.topic ? [] : kids.map(topicRow) };
}
function unitRow(n: UnitNode, have: Have): Row | null {
  const topics = (n.topics ?? []).filter(t => have.has(t));
  const children = (n.children ?? []).map(c => unitRow(c, have)).filter((r): r is Row => !!r);
  if (topics.length === 0 && children.length === 0) return null;
  const all = [...topics, ...children.flatMap(c => c.topics)];
  // a unit lists its topics as rows, named from the topic tree
  const named = topics.map(t => ({ id: `${n.id}:${t}`, name: topicName(t), topics: [t], children: [] as Row[] }));
  return { id: n.id, name: n.name, topics: all, children: [...children, ...named] };
}
const NAMES = new Map<TopicId, string>();
const collectNames = (n: TopicNode) => { if (n.topic) NAMES.set(n.topic, n.name); (n.children ?? []).forEach(collectNames); };
TOPIC_TREE.forEach(collectNames);
const topicName = (t: TopicId) => NAMES.get(t) ?? t;

const everything = (have: Have): TopicPick[] => [...have].map(([id, s]) => ({ id, sides: SIDES.map(x => x.side).filter(x => s.has(x)) }));
const sameAs = (a: TopicPick[], b: TopicPick[]) => {
  const key = (p: TopicPick) => `${p.id}:${[...p.sides].sort().join("+")}`;
  return a.length === b.length && new Set(a.map(key)).size === new Set([...a, ...b].map(key)).size;
};

/** All, some or none of a side, over the topics of a row that have that side. null when none of them do. */
function stateOf(row: Row, side: TopicSide, picks: TopicPick[], have: Have): "all" | "some" | "none" | null {
  const mine = row.topics.filter(t => have.get(t)?.has(side));
  if (mine.length === 0) return null;
  const on = mine.filter(t => picks.find(p => p.id === t)?.sides.includes(side)).length;
  return on === mine.length ? "all" : on === 0 ? "none" : "some";
}

function setSide(row: Row, side: TopicSide, on: boolean, picks: TopicPick[], have: Have): TopicPick[] {
  const mine = row.topics.filter(t => have.get(t)?.has(side));
  const rest = picks.filter(p => !mine.includes(p.id));
  const changed = mine.flatMap(id => {
    const had = picks.find(p => p.id === id)?.sides ?? [];
    const sides = on ? [...new Set([...had, side])] : had.filter(x => x !== side);
    return sides.length ? [{ id, sides } as TopicPick] : [];
  });
  return [...rest, ...changed];
}

function Box({ state, label, onClick }: { state: "all" | "some" | "none" | null; label: string; onClick: () => void }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = state === "some"; }, [state]);
  if (state === null) return <span className="w-[84px] shrink-0 text-center text-slate-300" aria-hidden>–</span>;
  return (
    <label className="w-[84px] shrink-0 flex items-center justify-center min-h-[44px] cursor-pointer" aria-label={label}>
      <input ref={ref} type="checkbox" checked={state === "all"} onChange={onClick} className="h-5 w-5 accent-sky-700 cursor-pointer" />
    </label>
  );
}

function RowView({ row, depth, open, toggleOpen, picks, have, onPicks }: {
  row: Row; depth: number; open: Set<string>; toggleOpen: (id: string) => void; picks: TopicPick[]; have: Have; onPicks: (p: TopicPick[]) => void;
}) {
  const isOpen = open.has(row.id);
  const states = SIDES.map(s => stateOf(row, s.side, picks, have));
  const empty = states.every(s => s === null);
  const chosen = row.topics.filter(t => picks.some(p => p.id === t)).length;
  return (
    <>
      <div className={`flex items-center border-b border-slate-100 ${empty ? "opacity-60" : ""}`}>
        <div className="flex-1 min-w-0 flex items-center" style={{ paddingLeft: depth * 20 }}>
          {row.children.length > 0 ? (
            <button onClick={() => toggleOpen(row.id)} aria-expanded={isOpen} aria-label={`${isOpen ? "Close" : "Open"} ${row.name}`}
              className="flex items-center gap-1 min-h-[44px] text-left min-w-0 hover:text-sky-800">
              {isOpen ? <ChevronDown size={20} className="shrink-0 text-slate-500" /> : <ChevronRight size={20} className="shrink-0 text-slate-500" />}
              <span className={`${depth === 0 ? "font-semibold" : "font-medium"} text-slate-900`}>{row.name}</span>
              {row.topics.length > 1 && !empty && <span className="ml-2 text-xs text-slate-500 whitespace-nowrap">{chosen} of {row.topics.filter(t => have.has(t)).length}</span>}
            </button>
          ) : (
            <span className="flex items-center min-h-[44px] pl-[25px] text-slate-900 font-medium">{row.name}{empty && <span className="ml-2 text-xs font-normal text-slate-500">coming soon</span>}</span>
          )}
        </div>
        {SIDES.map((s, i) => (
          <Box key={s.side} state={states[i]} label={`${s.label}: ${row.name}`}
            onClick={() => onPicks(setSide(row, s.side, states[i] !== "all", picks, have))} />
        ))}
      </div>
      {isOpen && row.children.map(c => <RowView key={c.id} row={c} depth={depth + 1} open={open} toggleOpen={toggleOpen} picks={picks} have={have} onPicks={onPicks} />)}
    </>
  );
}

const tab = (on: boolean) =>
  `px-4 min-h-[44px] font-semibold border-b-2 -mb-px transition-colors ${on ? "border-sky-700 text-sky-900" : "border-transparent text-slate-500 hover:text-slate-800"}`;

export function TopicMenu({ filter, onChange }: { filter: WordFilter; onChange: (f: WordFilter) => void }) {
  const have = useHave();
  const [view, setView] = useState<"topic" | "unit" | "blend">("topic");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggleOpen = (id: string) => setOpen(o => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const all = useMemo(() => everything(have), [have]);
  const picks = filter.topics ?? all;
  const commit = (p: TopicPick[]) => onChange({ ...filter, topics: sameAs(p, all) ? undefined : p });
  const topicRows = useMemo(() => TOPIC_TREE.map(topicRow), []);
  const unitRows = useMemo(() => UNIT_TREE.map(u => unitRow(u, have)).filter((r): r is Row => !!r), [have]);
  const whole: Row = { id: "all", name: "Everything", topics: all.map(p => p.id), children: [] };
  const chosen = picks.length;
  const clip = (b: TopicPick[]) => b.flatMap(p => { const s = p.sides.filter(x => have.get(p.id)?.has(x)); return s.length ? [{ id: p.id, sides: s }] : []; });

  return (
    <div>
      <div className="flex items-baseline justify-between mb-1">
        <h2 className="font-semibold text-slate-900">What to include</h2>
        <div className="flex gap-3 text-sm font-semibold text-sky-800">
          <button className="hover:underline" onClick={() => commit(all)}>Everything</button>
          <button className="hover:underline" onClick={() => commit([])}>None</button>
        </div>
      </div>
      <p className="text-sm text-slate-500 mb-3">
        Tick a topic, or open it to choose within. Key terms are the language (a word, and what it means). Questions are the skill (an answer, and a hint that takes working out).
        {" "}{filter.topics === undefined ? "Everything is ticked." : `${chosen} of ${all.length} topics chosen.`}
      </p>
      <div className="flex border-b border-slate-200 mb-1" role="tablist">
        {([["topic", "By topic"], ["unit", "By unit"], ["blend", "Blends"]] as const).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={view === id} className={tab(view === id)} onClick={() => setView(id)}>{label}</button>
        ))}
      </div>

      {view === "blend" ? (
        <div className="grid gap-3 sm:grid-cols-2 pt-3">
          {BLENDS.map(b => {
            const p = clip(b.picks);
            const on = filter.topics !== undefined && sameAs(p, filter.topics);
            return (
              <button key={b.id} onClick={() => commit(p)} aria-pressed={on}
                className={`text-left rounded-2xl border p-4 transition-colors ${on ? "border-sky-500 bg-sky-50" : "border-slate-300 bg-white hover:bg-slate-50"}`}>
                <div className="font-semibold text-slate-900">{b.name}</div>
                <div className="text-sm text-slate-500">{b.blurb}</div>
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <div className="flex items-center border-b border-slate-200">
            <div className="flex-1 min-w-0 text-sm font-semibold text-slate-500 pl-1">{view === "topic" ? "Strands of the national curriculum" : "Schemes of learning"}</div>
            {SIDES.map(s => (
              <div key={s.side} className="w-[84px] shrink-0 flex flex-col items-center">
                <span className="text-xs font-semibold text-slate-600 pt-1">{s.label}</span>
                <Box state={stateOf(whole, s.side, picks, have)} label={`${s.label}: everything`} onClick={() => commit(setSide(whole, s.side, stateOf(whole, s.side, picks, have) !== "all", picks, have))} />
              </div>
            ))}
          </div>
          {(view === "topic" ? topicRows : unitRows).map(r => (
            <RowView key={r.id} row={r} depth={0} open={open} toggleOpen={toggleOpen} picks={picks} have={have} onPicks={commit} />
          ))}
          {view === "unit" && unitRows.length === 0 && <p className="text-sm text-slate-500 py-3">No unit has content yet.</p>}
        </>
      )}
    </div>
  );
}

