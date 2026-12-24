import { useState } from "react";
import { ChevronRight, Shuffle } from "lucide-react";

/** One kind of exam question (the card) and the exact types inside it. */
export interface ExamCategory { name: string; text: string; types: string[] }

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";

/**
 * A mock-up of a chapter's Exam Questions tab, shown in Developing-tools mode only: the layout and what each tap would
 * open, with no generators behind it.
 */
export function ExamPlanMockup({ categories }: { categories: ExamCategory[] }): JSX.Element {
  const [picked, setPicked] = useState<{ category: string; type: string } | null>(null);
  const all = categories.flatMap(c => c.types.map(type => ({ category: c.name, type })));
  // never the same type twice in a row
  const pickFrom = (pool: { category: string; type: string }[]) => {
    const fresh = pool.filter(x => x.type !== picked?.type || x.category !== picked.category);
    const from = fresh.length ? fresh : pool;
    setPicked(from[Math.floor(Math.random() * from.length)]);
  };
  return <div className="flex flex-col gap-4">
    <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Mock-up: the layout only. No questions are built behind it yet.</p>
    <button type="button" onClick={() => pickFrom(all)} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-indigo-700 px-4 font-semibold text-white shadow-card hover:bg-indigo-800">
      <Shuffle size={18} aria-hidden /> Randomise
    </button>
    <p role="status" className={picked ? "rounded-xl border border-dashed border-indigo-400 bg-indigo-50 px-3 py-2 text-sm text-indigo-900" : "sr-only"}>
      {picked && <>Would open: <span className="font-semibold">{picked.category} · {picked.type}</span></>}
    </p>
    {categories.map(c => <section key={c.name} className={`${card} overflow-hidden`}>
      <button type="button" aria-label={`Random question: ${c.name}`} onClick={() => pickFrom(all.filter(x => x.category === c.name))}
        className="flex w-full items-center gap-3 border-l-4 border-indigo-600 bg-indigo-50/60 px-4 py-3 text-left hover:bg-indigo-50 sm:px-5">
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold text-slate-900">{c.name}</span>
          <span className="block text-sm text-slate-500">{c.text}</span>
        </span>
        <Shuffle size={16} className="shrink-0 text-indigo-700" aria-hidden />
      </button>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] border-t border-slate-300">
        {c.types.map(type => <li key={type} className="-mb-px border-b border-slate-200">
          <button type="button" onClick={() => setPicked({ category: c.name, type })} className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-50 sm:px-5">
            {type}<ChevronRight size={16} className="shrink-0 text-slate-400" aria-hidden />
          </button>
        </li>)}
      </ul>
    </section>)}
  </div>;
}
