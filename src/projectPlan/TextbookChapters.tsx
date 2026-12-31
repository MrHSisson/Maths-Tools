import { chapterKey, chaptersOf, progressOf, stateOf } from "./specMap";

const label = { audited: "Recorded", draft: "Draft only", none: "Not yet" } as const;

/** On a 7357 chapter card: the textbook chapters that make up this spec letter, and which have a record. */
export function TextbookChapters({ letter }: { letter: string }) {
  const { own, shared } = chaptersOf(letter);
  const { done, total } = progressOf(letter);
  const rows = [...own, ...shared];
  if (!rows.length) return null;
  return (
    <details className="rounded-xl border border-slate-200 bg-white px-3">
      <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-slate-900">Textbook chapters · {done} of {total} Cambridge recorded</summary>
      <ul className="divide-y divide-slate-200 pb-1">
        {rows.map(c => (
          <li key={chapterKey(c)} className="flex items-baseline justify-between gap-3 py-2 text-sm">
            <span className="min-w-0"><span className="text-slate-500">{c.book} Y{c.year} ch {c.chapter}</span> {c.title}{c.spec !== letter && <span className="text-slate-500"> (filed under {c.spec})</span>}</span>
            <span className={`shrink-0 text-xs font-semibold ${stateOf(c) === "audited" ? "text-teal-800" : stateOf(c) === "draft" ? "text-amber-800" : "text-slate-500"}`}>{label[stateOf(c)]}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
