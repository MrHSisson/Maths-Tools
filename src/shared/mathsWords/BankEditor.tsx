import { useMemo, useState } from "react";
import { Plus, Trash2, X, RotateCcw } from "lucide-react";
import { isStoredWord, type BingoStore, type StoredClue, type StoredWord } from "../../../api/_bingoBank";
import { MathRenderer } from "../components/MathRenderer";
import { PicView } from "./Pics";
import { newWordId, originOf, removeWord, resetWord, saveWord, toStoredWord } from "./bankEdits";
import { saveBank } from "./customBank";
import { TOPIC_TREE, type TopicId, type TopicNode } from "./topics";
import { ALL_WORDS, LEVELS, PACKS, type Level, type MathsWord, type PackId, type Pic } from "./words";

const field = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-sky-500";
const label = "block text-sm font-semibold text-slate-700 mb-1";
const small = "rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-800";

const answerKey = (s: string) => s.toLowerCase().replace(/\s+/g, "");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const katexOk = (tex: string) => { const k = (window as any).katex; if (!k) return true; try { k.renderToString(tex, { throwOnError: true }); return true; } catch { return false; } };

const leaves = (n: TopicNode): TopicNode[] => (n.topic ? [n] : (n.children ?? []).flatMap(leaves));

/**
 * Add a question or change one. A built-in question that is changed is stored whole under its own id and replaces the built-in one;
 * "Put back as written" removes the change. Saving writes to the shared bank every word game reads.
 */
export function BankEditor({ initial, store, defaultPack, onClose }: { initial: MathsWord | null; store: BingoStore; defaultPack: PackId; onClose: () => void }) {
  const start: StoredWord = useMemo(() => initial
    ? toStoredWord(initial)
    : { id: "", word: "", pack: defaultPack, lv: "core", clues: [{ k: "def", s: "" }] }, [initial, defaultPack]);
  const [word, setWord] = useState(start.word);
  const [tex, setTex] = useState(start.tex ?? "");
  const [pack, setPack] = useState<PackId>(start.pack);
  const [lv, setLv] = useState<Level>(start.lv);
  const [topic, setTopic] = useState<TopicId | "">(start.tp?.[0] ?? "");
  const [clues, setClues] = useState<StoredClue[]>(start.clues);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const origin = initial ? originOf(store, initial.id) : "added";
  const sameAnswer = ALL_WORDS.filter(w => w.id !== initial?.id && answerKey(w.word) === answerKey(word) && word.trim());
  const setClue = (i: number, c: StoredClue) => setClues(clues.map((x, j) => (j === i ? c : x)));

  const problems: string[] = [];
  if (!word.trim()) problems.push("Add the answer.");
  if (tex.trim() && !katexOk(tex)) problems.push("The maths version of the answer is not valid.");
  if (clues.some(c => c.k !== "pic" && !c.s.trim())) problems.push("Every hint needs text.");
  clues.forEach((c, i) => { if (c.k === "sym" && c.s.trim() && !katexOk(c.s)) problems.push(`Hint ${i + 1} is not valid maths.`); });

  const run = async (next: BingoStore) => {
    setBusy(true); setError("");
    const message = await saveBank(next);
    setBusy(false);
    if (message) setError(message); else onClose();
  };

  const save = () => {
    const w: StoredWord = {
      id: start.id || newWordId(pack, word, [...store.words.map(x => x.id), ...ALL_WORDS.map(x => x.id)]),
      word: word.trim(), ...(tex.trim() ? { tex: tex.trim() } : {}), pack, lv, ...(topic ? { tp: [topic] } : {}), ...(start.also?.length ? { also: start.also } : {}),
      clues: clues.map(c => (c.k === "pic" ? c : { ...c, s: c.s.trim() })),
    };
    if (!isStoredWord(w)) { setError("That question is not valid. Check the answer and hints."); return; }
    void run(saveWord(store, w));
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-3" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-lift w-full max-w-2xl max-h-[94vh] overflow-y-auto p-5" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{initial ? "Edit question" : "Add a question"}</h2>
            <p className="text-sm text-slate-500">
              {origin === "added" && initial ? "Written here." : origin === "changed" ? "A built-in question you have changed." : origin === "hidden" ? "A built-in question that is taken off." : initial ? "Built in. Changing it saves your version over it." : "The board holds the answer; the class hears a hint."}
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>

        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="be-word">Answer on the board</label>
              <input id="be-word" className={field} value={word} onChange={e => setWord(e.target.value)} placeholder="e.g. 8x, or Factor" />
            </div>
            <div>
              <label className={label} htmlFor="be-tex">Show as maths (optional)</label>
              <input id="be-tex" className={field} value={tex} onChange={e => setTex(e.target.value)} placeholder="e.g. 8x or 2^2\times 3" />
              {tex.trim() && <div className="mt-1 text-lg"><MathRenderer latex={tex} /></div>}
            </div>
            <div>
              <label className={label} htmlFor="be-pack">Pack</label>
              <select id="be-pack" className={field} value={pack} onChange={e => setPack(e.target.value as PackId)}>
                {PACKS.map(p => <option key={p.id} value={p.id}>{p.side === "terms" ? "Key terms: " : "Questions: "}{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="be-topic">Lesson topic (optional)</label>
              <select id="be-topic" className={field} value={topic} onChange={e => setTopic(e.target.value as TopicId | "")}>
                <option value="">None</option>
                {TOPIC_TREE.map(strand => (
                  <optgroup key={strand.id} label={strand.name}>{leaves(strand).map(t => <option key={t.topic} value={t.topic}>{t.name}</option>)}</optgroup>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="be-lv">Level (for hints without their own)</label>
              <select id="be-lv" className={field} value={lv} onChange={e => setLv(e.target.value as Level)}>
                {LEVELS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
          </div>

          {sameAnswer.length > 0 && (
            <p className="rounded-lg bg-amber-50 text-amber-900 text-sm px-3 py-2">
              {sameAnswer.length === 1 ? "Another question" : `${sameAnswer.length} other questions`} already has the answer “{sameAnswer[0].word}”. They never share a board, so you are usually better adding this as another hint on that question.
            </p>
          )}

          <div>
            <div className={label}>Hints (the class sees one at a time)</div>
            <div className="grid gap-2">
              {clues.map((c, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {c.k === "pic" ? <span className="text-sm font-semibold text-slate-600">Picture</span> : (
                      <select aria-label="Kind of hint" className={small} value={c.k} onChange={e => setClue(i, { ...c, k: e.target.value as "def" | "sym" })}>
                        <option value="def">Words</option>
                        <option value="sym">Maths</option>
                      </select>
                    )}
                    <select aria-label="Level of this hint" className={small} value={c.lv ?? ""} onChange={e => setClue(i, { ...c, lv: (e.target.value || undefined) as Level | undefined })}>
                      <option value="">Same as the question</option>
                      {LEVELS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                    </select>
                    <button onClick={() => setClues(clues.filter((_, j) => j !== i))} disabled={clues.length === 1} aria-label="Remove this hint"
                      className="ml-auto p-1.5 rounded-lg text-slate-500 hover:bg-white disabled:opacity-30"><Trash2 size={16} /></button>
                  </div>
                  {c.k === "pic" ? (
                    <div style={{ height: 90, maxWidth: 220 }}><PicView p={c.p as unknown as Pic} /></div>
                  ) : (
                    <>
                      <input className={field} value={c.s} onChange={e => setClue(i, { ...c, s: e.target.value })} aria-label={`Hint ${i + 1}`}
                        placeholder={c.k === "sym" ? "e.g. 3x + 5x" : "e.g. The 3rd multiple of 15"} />
                      {c.k === "sym" && c.s.trim() && <div className="mt-1 text-xl"><MathRenderer latex={c.s} /></div>}
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => setClues([...clues, { k: "def", s: "" }])} className={`${small} flex items-center gap-1 font-semibold`}><Plus size={14} />Words hint</button>
              <button onClick={() => setClues([...clues, { k: "sym", s: "" }])} className={`${small} flex items-center gap-1 font-semibold`}><Plus size={14} />Maths hint</button>
            </div>
          </div>
        </div>

        {(problems.length > 0 || error) && (
          <div className="mt-4 rounded-lg bg-rose-50 text-rose-900 text-sm px-3 py-2">{error || problems[0]}</div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button onClick={save} disabled={busy || problems.length > 0} className="rounded-xl bg-blue-900 text-white font-semibold px-5 py-2.5 disabled:opacity-40">
            {busy ? "Saving…" : "Save"}
          </button>
          <button onClick={onClose} className="rounded-xl border border-slate-300 font-semibold px-4 py-2.5">Cancel</button>
          <div className="ml-auto flex gap-2">
            {initial && (origin === "changed" || origin === "hidden") && (
              <button onClick={() => void run(resetWord(store, initial.id))} disabled={busy} className="flex items-center gap-1.5 rounded-xl border border-slate-300 font-semibold px-3 py-2.5 text-slate-700">
                <RotateCcw size={16} />Put back as written
              </button>
            )}
            {initial && origin !== "hidden" && (
              <button onClick={() => void run(removeWord(store, initial.id))} disabled={busy} className="flex items-center gap-1.5 rounded-xl border border-rose-300 text-rose-800 font-semibold px-3 py-2.5">
                <Trash2 size={16} />{origin === "added" ? "Delete" : "Take off the bank"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
