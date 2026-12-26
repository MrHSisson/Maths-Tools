// Dimensional analysis on one page (Further Mechanics MA): a way back into the topic for someone who has met it, not a first lesson.
// Sources: specs/knowledge/reruns/MA (specification, exam chains and chapter-ends.md).

const card = "rounded-2xl border border-slate-300 bg-white shadow-card p-5";
const h = "text-lg font-semibold text-slate-900";

const WORDS: [string, string][] = [
  ["Dimensions", "What kind of quantity something is, built from mass M, length L and time T."],
  ["[ ]", "“The dimensions of”. [area] = L²."],
  ["Dimensionless", "No M, L or T left: numbers, angles, trig ratios, a length divided by a length. [k] = 1 says this."],
  ["Dimensionally consistent", "Every term has the same dimensions."],
];

const QUANTITIES: [string, string][] = [
  ["speed, velocity", "LT⁻¹"], ["acceleration, g", "LT⁻²"], ["force, weight, tension", "MLT⁻²"],
  ["momentum, impulse", "MLT⁻¹"], ["energy, work, moment", "ML²T⁻²"], ["power", "ML²T⁻³"],
  ["density", "ML⁻³"], ["pressure", "ML⁻¹T⁻²"],
];

const JOBS: { name: string; steps: string[]; example: string[] }[] = [
  {
    name: "Find the dimensions of something",
    steps: ["Pick an equation that contains it.", "Swap every other quantity for its dimensions.", "Rearrange."],
    example: ["F = Gm₁m₂ / r²", "[G] = [F][r²] / [m²]", "= MLT⁻² × L² ÷ M²", "[G] = M⁻¹L³T⁻²"],
  },
  {
    name: "Check a formula",
    steps: ["Work out each term on its own.", "Say that numbers are dimensionless.", "Compare, and state your conclusion."],
    example: ["v² = u² + 2as", "[v²] = [u²] = L²T⁻²", "[2as] = LT⁻² × L = L²T⁻²", "All match, so it is consistent."],
  },
  {
    name: "Predict a formula",
    steps: ["Write a product with unknown powers.", "Swap in dimensions.", "Match the powers of M, L and T, then solve."],
    example: ["t = k mᵃ lᵇ gᶜ", "T = Mᵃ Lᵇ⁺ᶜ T⁻²ᶜ", "a = 0, b + c = 0, −2c = 1", "t = k √(l / g)"],
  },
];

const SIGNALS: [string, string][] = [
  ["“k is a dimensionless constant”", "Leave k out of the dimensions."],
  ["A unit such as N m² kg⁻²", "Turn it into dimensions, using N = kg m s⁻²."],
  ["“does not depend on m”", "The power of m is 0."],
  ["Terms added or subtracted", "Each must have the same dimensions as the others."],
  ["cos(…) or sin(…)", "What is inside has no dimensions, and nor does the result."],
];

export default function DimensionalGlance() {
  return (
    <section className="mx-auto mt-5 flex max-w-4xl flex-col gap-4 text-[15px] leading-relaxed text-slate-700" aria-label="Dimensional analysis at a glance">
      <div className={card}>
        <h3 className={h}>The idea</h3>
        <p className="mt-2">Every quantity in mechanics is built from <b>mass (M)</b>, <b>length (L)</b> and <b>time (T)</b>. You can only add, subtract or equate things of the same kind. That is enough to test a formula, find what a constant measures, and work out the shape of a formula you do not know.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h3 className={h}>Words</h3>
          <dl className="mt-2 space-y-2">
            {WORDS.map(([term, meaning]) => (
              <div key={term}><dt className="font-semibold text-slate-900">{term}</dt><dd>{meaning}</dd></div>
            ))}
          </dl>
        </div>
        <div className={card}>
          <h3 className={h}>Worth knowing by heart</h3>
          <table className="mt-2 w-full">
            <tbody>
              {QUANTITIES.map(([name, dim]) => (
                <tr key={name} className="border-t border-slate-200 first:border-0"><th scope="row" className="py-1 text-left font-normal">{name}</th><td className="py-1 text-right font-semibold text-slate-900">{dim}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm text-slate-600">Forgotten one? Rebuild it from a formula you do know.</p>
        </div>
      </div>

      <h2 className="mt-2 text-lg font-semibold text-slate-900">Three jobs</h2>
      {JOBS.map(job => (
        <div key={job.name} className={`${card} grid gap-4 sm:grid-cols-2`}>
          <div>
            <h3 className={h}>{job.name}</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5">{job.steps.map(s => <li key={s}>{s}</li>)}</ol>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3 text-slate-900" aria-label="Example">
            {job.example.map((line, i) => <p key={line} className={i === job.example.length - 1 ? "mt-1 font-semibold" : ""}>{line}</p>)}
          </div>
        </div>
      ))}

      <div className={card}>
        <h3 className={h}>What the question is telling you</h3>
        <dl className="mt-2 divide-y divide-slate-200">
          {SIGNALS.map(([see, do_]) => (
            <div key={see} className="grid gap-x-4 py-1.5 sm:grid-cols-2"><dt className="font-semibold text-slate-900">{see}</dt><dd>{do_}</dd></div>
          ))}
        </dl>
      </div>

      <div className={card}>
        <h3 className={h}>Take away</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>An inconsistent formula is definitely wrong. A consistent one is only possibly right.</li>
          <li>Dimensions cannot find a number such as ½ or 2π.</li>
          <li>Predicting works for products of powers, with three equations: one each for M, L and T.</li>
          <li>Angles have units but no dimensions.</li>
        </ul>
      </div>
    </section>
  );
}
