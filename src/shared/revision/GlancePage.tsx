// The one layout for a topic "At a Glance" page: a way back into a topic for someone who has met it, not a first lesson.
// Each topic supplies its words and numbers; the content comes from specs/knowledge/reruns/<code>.

const card = "rounded-2xl border border-slate-300 bg-white shadow-card p-5";
const h = "text-lg font-semibold text-slate-900";

export interface Glance {
  title: string;
  idea: string;
  words: [string, string][];
  know: { title: string; rows: [string, string][]; note?: string };
  jobsTitle: string;
  jobs: { name: string; steps: string[]; example: string[]; level?: string }[];
  signals: [string, string][];
  takeaways: string[];
}

export default function GlancePage({ glance }: { glance: Glance }) {
  return (
    <section className="mx-auto mt-5 flex max-w-4xl flex-col gap-4 text-[15px] leading-relaxed text-slate-700" aria-label={`${glance.title} at a glance`}>
      <div className={card}>
        <h3 className={h}>The idea</h3>
        <p className="mt-2">{glance.idea}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h3 className={h}>Words</h3>
          <dl className="mt-2 space-y-2">
            {glance.words.map(([term, meaning]) => (
              <div key={term}><dt className="font-semibold text-slate-900">{term}</dt><dd>{meaning}</dd></div>
            ))}
          </dl>
        </div>
        <div className={card}>
          <h3 className={h}>{glance.know.title}</h3>
          <table className="mt-2 w-full">
            <tbody>
              {glance.know.rows.map(([name, value]) => (
                <tr key={name} className="border-t border-slate-200 first:border-0"><th scope="row" className="py-1 pr-3 text-left align-top font-normal">{name}</th><td className="py-1 text-right align-top font-semibold text-slate-900">{value}</td></tr>
              ))}
            </tbody>
          </table>
          {glance.know.note && <p className="mt-2 text-sm text-slate-600">{glance.know.note}</p>}
        </div>
      </div>

      <h2 className="mt-2 text-lg font-semibold text-slate-900">{glance.jobsTitle}</h2>
      {glance.jobs.map(job => (
        <div key={job.name} className={`${card} grid gap-4 sm:grid-cols-2`}>
          <div>
            <h3 className={h}>{job.name}</h3>
            {job.level && <p className="text-sm text-slate-500">{job.level}</p>}
            <ol className="mt-2 list-decimal space-y-1 pl-5">{job.steps.map(s => <li key={s}>{s}</li>)}</ol>
          </div>
          <div className="overflow-x-auto rounded-xl bg-slate-50 px-4 py-3 text-slate-900" aria-label="Example">
            {job.example.map((line, i) => <p key={i} className={i === job.example.length - 1 ? "mt-1 font-semibold" : ""}>{line}</p>)}
          </div>
        </div>
      ))}

      <div className={card}>
        <h3 className={h}>What the question is telling you</h3>
        <dl className="mt-2 divide-y divide-slate-200">
          {glance.signals.map(([see, then]) => (
            <div key={see} className="grid gap-x-4 py-1.5 sm:grid-cols-2"><dt className="font-semibold text-slate-900">{see}</dt><dd>{then}</dd></div>
          ))}
        </dl>
      </div>

      <div className={card}>
        <h3 className={h}>Take away</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">{glance.takeaways.map(t => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
