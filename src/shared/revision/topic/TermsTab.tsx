// The Terms & Takeaways tab of a topic: the Terms are a searchable glossary, the Takeaways are flip cards (the shared FlashcardDeck) with every card listed below.
import { useState } from "react";
import FlashcardDeck from "../../flashcards/FlashcardDeck";
import { MathText } from "../../flashcards/MathText";
import type { CardSet } from "../../flashcards/types";
import type { Term } from "./DB.terms";

type View = "terms" | "takeaways";
const query = () => new URLSearchParams(window.location.search);

/** The switch is kept in the address (`section=terms`, `view=takeaways`), so a link or an audit flag comes back to it. */
function keep(view: View) {
  const url = new URL(window.location.href);
  url.searchParams.set("section", "terms");
  url.searchParams.delete("area");
  if (view === "takeaways") url.searchParams.set("view", view); else url.searchParams.delete("view");
  window.history.replaceState(window.history.state, "", url);
}

export default function TermsTab({ terms, cards }: { terms: Term[]; cards: CardSet }) {
  const [view, setView] = useState<View>(() => (query().get("view") === "takeaways" ? "takeaways" : "terms"));
  const [find, setFind] = useState("");
  const needle = find.trim().toLowerCase();
  const shown = [...terms].sort((a, b) => a.term.localeCompare(b.term)).filter((t) => !needle || `${t.term} ${t.also ?? ""}`.toLowerCase().includes(needle));
  const box = "rounded-2xl border border-slate-300 bg-white shadow-card";
  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Terms or takeaways" className="flex gap-2">
        {(["terms", "takeaways"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => { setView(v); keep(v); }}
            className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold capitalize ${view === v ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700"}`}>{v}</button>
        ))}
      </div>
      {view === "terms" ? (
        <>
          <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find a word" aria-label="Find a word" className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-base" />
          <dl className={`${box} divide-y divide-slate-200`}>
            {shown.map((t) => (
              <div key={t.term} className="grid gap-x-4 px-4 py-3 sm:grid-cols-[13rem_minmax(0,1fr)]">
                <dt className="font-semibold text-slate-900">{t.term}{t.also && <span className="block text-sm font-normal text-slate-500">or {t.also}</span>}</dt>
                <dd className="text-slate-700"><MathText text={t.meaning} /></dd>
              </div>
            ))}
            {!shown.length && <p className="px-4 py-3 text-slate-500">No word matches.</p>}
          </dl>
        </>
      ) : (
        <>
          <FlashcardDeck set={cards} />
          <details className={`${box} px-4 py-3`}>
            <summary className="cursor-pointer font-semibold text-slate-800">See all {cards.cards.length} cards</summary>
            <ul className="mt-2 divide-y divide-slate-200">
              {cards.cards.map((c) => (
                <li key={c.id} className="py-3">
                  <p className="font-semibold text-slate-900"><MathText text={c.front} /></p>
                  <p className="mt-1 text-slate-700"><MathText text={c.back} /></p>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </div>
  );
}
