import { ChevronRight, Shuffle } from "lucide-react";

/** A chapter's exam questions by kind: each card is a group of question types, and every one opens in the exam tool. */
export interface ExamPlan { path: string; /** show the chapter's existing exam card under the tab too */ keepExam?: boolean; categories: { key: string; name: string; text: string; types: { key: string; name: string }[] }[] }

const card = "rounded-2xl border border-slate-300 bg-white shadow-card";

export function ExamPlanTab({ plan }: { plan: ExamPlan }): JSX.Element {
  const to = (key: string) => `${plan.path}?tool=${key}`;
  return <div className="flex flex-col gap-4">
    <a href={to("any")} className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-indigo-700 px-4 font-semibold text-white shadow-card hover:bg-indigo-800">
      <Shuffle size={18} aria-hidden /> Randomise
    </a>
    {plan.categories.map(c => <section key={c.key} className={`${card} overflow-hidden`}>
      <a href={to(c.key)} aria-label={`Random question: ${c.name}`} className="flex items-center gap-3 border-l-4 border-indigo-600 bg-indigo-50/60 px-4 py-3 hover:bg-indigo-50 sm:px-5">
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold text-slate-900">{c.name}</span>
          <span className="block text-sm text-slate-500">{c.text}</span>
        </span>
        <Shuffle size={16} className="shrink-0 text-indigo-700" aria-hidden />
      </a>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] border-t border-slate-300">
        {c.types.map(t => <li key={t.key} className="-mb-px border-b border-slate-200">
          <a href={to(t.key)} className="flex min-h-11 items-center justify-between gap-2 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 sm:px-5">
            {t.name}<ChevronRight size={16} className="shrink-0 text-slate-400" aria-hidden />
          </a>
        </li>)}
      </ul>
    </section>)}
  </div>;
}
