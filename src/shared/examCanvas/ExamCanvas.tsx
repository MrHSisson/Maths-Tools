import { useState } from "react";
import { ChevronLeft, Shuffle } from "lucide-react";
import { EXAM_FAMILIES } from "./families";
import type { ExamBuilds, ExamChain, ExamFamily, ExamTopic } from "./types";

// The blank exam page of a topic: every family and chain has a place, and shows its question once one is built.
const card = "rounded-2xl border border-slate-300 bg-white shadow-card";

type Slot = { family: ExamFamily; chain: ExamChain };
const slotsFor = (topic: ExamTopic, key: string): Slot[] => {
  const all = EXAM_FAMILIES[topic].flatMap((family) => family.chains.map((chain) => ({ family, chain })));
  const chosen = all.filter((s) => s.chain.key === key || s.family.key === key);
  return chosen.length ? chosen : all;
};
const pickFrom = (slots: Slot[], not?: Slot): Slot => {
  const pool = slots.length > 1 ? slots.filter((s) => s.chain.key !== not?.chain.key) : slots;
  return pool[Math.floor(Math.random() * pool.length)];
};

export default function ExamCanvas({ topic, title, back, builds }: { topic: ExamTopic; title: string; back: string; builds: ExamBuilds }) {
  const [key, setKey] = useState(() => new URLSearchParams(window.location.search).get("tool") ?? "any");
  const [slot, setSlot] = useState(() => pickFrom(slotsFor(topic, key)));
  const choose = (next: string) => {
    setKey(next);
    setSlot(pickFrom(slotsFor(topic, next)));
    window.history.replaceState(null, "", `?tool=${next}`);
  };
  const Built = builds[slot.chain.key];
  const total = EXAM_FAMILIES[topic].reduce((n, f) => n + f.chains.length, 0);

  return (
    <div className="min-h-screen bg-[#f8f9fb] px-4 py-5 sm:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-4">
        <a href={back} className="inline-flex items-center gap-1 self-start text-sm font-medium text-slate-500 hover:text-slate-800"><ChevronLeft size={16} aria-hidden /> Back</a>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1 text-slate-600">{Object.keys(builds).length} of {total} chains built</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <select value={key} onChange={(e) => choose(e.target.value)} aria-label="Which questions" className="min-h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3 text-slate-800">
            <option value="any">All families</option>
            {EXAM_FAMILIES[topic].map((f) => (
              <optgroup key={f.key} label={f.name}>
                <option value={f.key}>{f.name}: any</option>
                {f.chains.map((c) => <option key={c.key} value={c.key}>{c.name}</option>)}
              </optgroup>
            ))}
          </select>
          <button type="button" onClick={() => setSlot((s) => pickFrom(slotsFor(topic, key), s))} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-indigo-700 px-4 font-semibold text-white shadow-card hover:bg-indigo-800">
            <Shuffle size={18} aria-hidden /> Another
          </button>
        </div>

        <section className={`${card} p-5`} aria-label="Question">
          <p className="text-sm font-medium text-slate-500">{slot.family.name}</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">{slot.chain.name}</h2>
          <p className="mt-1 text-sm text-slate-500">
            Marks {slot.chain.marks}{slot.chain.aLevel ? " · A level only" : ""} · current questions {slot.chain.refs.join(", ")}
          </p>
          {Built ? <Built /> : <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-10 text-center text-slate-500">Not built yet</p>}
        </section>
      </div>
    </div>
  );
}
