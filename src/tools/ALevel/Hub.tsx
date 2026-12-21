import { ALL_TOOLS } from "../../registry";
import { SpecLanding, type SpecChapter } from "../../shared/components/SpecLanding";
import { course, chaptersFor, generators, practice, specification, type Chapter, type Strand } from "./course";

const link = "font-semibold text-indigo-700 underline decoration-indigo-300 underline-offset-2 hover:text-indigo-900";
const interactive: Record<string, string> = { E: "unit-circle", O: "p-value" };

function Summary({ chapter }: { chapter: Chapter }) {
  const extra = ALL_TOOLS.find(tool => tool.id === interactive[chapter.id] && tool.enabled !== false);
  return <section className="mt-5 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-card">
    <header className="border-b border-slate-200 bg-indigo-50 px-4 py-3 text-sm text-slate-700">
      <strong>AQA 7357 · {chapter.id}</strong> · Specification summary
      <p className="mt-1">Follow a reference to the original wording. A2 marks content beyond AS.</p>
    </header>
    <ul className="divide-y divide-slate-200 px-4">
      {chapter.statements.map(s => <li className="flex items-start gap-4 py-4" key={s.ref}>
        <a className={`${link} min-w-10 font-mono`} href={specification(s.page)} target="_blank" rel="noreferrer" title={`AQA 7357 · page ${s.page}`}>{s.ref}</a>
        <div className="min-w-0 text-[15px] leading-relaxed text-slate-900">
          <p>{s.text}</p>
          {s.a2Adds && <p className="mt-2">{s.a2Adds}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
            {(!s.asPage || s.a2Adds) && <span className="rounded bg-amber-100 px-2 py-1 font-semibold text-amber-900">{s.asPage ? "A2 extension above" : "A2 only"}</span>}
            {s.asPage && <a className={link} href={specification(s.asPage, 7356)} target="_blank" rel="noreferrer">AS · p {s.asPage}</a>}
            <a className={link} href={specification(s.page)} target="_blank" rel="noreferrer">A-level · p {s.page}</a>
          </div>
          {(practice[s.ref] ?? []).map(id => {
            const tool = ALL_TOOLS.find(t => t.id === id && t.enabled !== false);
            return tool && <a key={id} className={`${link} mt-2 block`} href={tool.path}>Practise {tool.name}</a>;
          })}
        </div>
      </li>)}
    </ul>
    {extra && <a className={`${link} hidden border-t border-slate-200 p-4 sm:block`} href={extra.path}>Explore with {extra.name}</a>}
  </section>;
}

function buildChapter(chapter: Chapter): SpecChapter {
  return {
    id: chapter.id, name: chapter.name, resources: [],
    specification: <Summary chapter={chapter} />,
    statements: chapter.statements.map(s => ({ ...s, as: !!s.asPage, legacy: [], status: "unverified" })),
    tools: generators(chapter).flatMap(id => {
      const tool = ALL_TOOLS.find(t => t.id === id);
      return tool ? [{ name: tool.name, path: tool.path, live: tool.enabled !== false }] : [];
    }),
  };
}

export default function Hub({ strand }: { strand: Strand }) {
  return <SpecLanding public title={strand.name} subtitle={`AQA A-level Mathematics · 7357 · ${strand.assessment}`}
    about="These chapter summaries follow AQA 7357 and compare AS 7356. Mathematical argument, problem solving and modelling run through the course. Practice links cover selected skills."
    chapters={chaptersFor(strand).map(buildChapter)}
    introduction={<div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      <a className={link} href={specification(7)} target="_blank" rel="noreferrer">AQA specification</a>
      <a className={link} href={specification(11)} target="_blank" rel="noreferrer">Overarching themes</a>
      {strand.id === "a-level-statistics" && <a className={link} href={specification(26)} target="_blank" rel="noreferrer">Large data set and technology</a>}
      {strand.id === "a-level-mechanics" && <a className={link} href={`/${course[0].id}#J`}>J · Vectors</a>}
    </div>} />
}
