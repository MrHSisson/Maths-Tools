// Editing the shared bank: pure helpers over the stored edits (api/_bingoBank.ts). No network, so they are easy to test.
import { emptyBingoStore, type BingoStore, type StoredWord } from "../../../api/_bingoBank";
import { BUILT_IN_IDS, builtInWord, type BankEdits, type Clue, type MathsWord } from "./words";

const toMathsWord = (w: StoredWord): MathsWord => ({
  id: w.id, word: w.word, ...(w.tex ? { tex: w.tex } : {}), pack: w.pack, ...(w.also?.length ? { also: w.also } : {}), lv: w.lv, ...(w.tp?.length ? { tp: w.tp } : {}),
  clues: w.clues as unknown as Clue[],
});

export const toStoredWord = (w: MathsWord): StoredWord => ({
  id: w.id, word: w.word, ...(w.tex ? { tex: w.tex } : {}), pack: w.pack, ...(w.also?.length ? { also: w.also } : {}), lv: w.lv, ...(w.tp?.length ? { tp: w.tp } : {}),
  clues: JSON.parse(JSON.stringify(w.clues)),
});

export const editsOf = (s: BingoStore): BankEdits => ({ words: s.words.map(toMathsWord), hidden: s.hidden });

/** A new id for a question written here: it can never clash with a built-in one. */
export const newWordId = (pack: string, word: string, taken: Iterable<string>): string => {
  const base = `custom-${pack}-${word.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "q"}`;
  const used = new Set(taken);
  let id = base, n = 2;
  while (used.has(id) || BUILT_IN_IDS.has(id)) id = `${base}-${n++}`;
  return id;
};

/** Add a question, or change one (a changed built-in question is stored whole, under its own id, and replaces the built-in one). */
export function saveWord(store: BingoStore, w: StoredWord): BingoStore {
  return {
    ...store,
    words: [...store.words.filter(x => x.id !== w.id), w],
    hidden: store.hidden.filter(id => id !== w.id),
  };
}

/** Take a question off: a built-in one is hidden, one written here is deleted. */
export function removeWord(store: BingoStore, id: string): BingoStore {
  const words = store.words.filter(x => x.id !== id);
  return { ...store, words, hidden: BUILT_IN_IDS.has(id) && !store.hidden.includes(id) ? [...store.hidden, id] : store.hidden };
}

/** Put a built-in question back as it was written (undoes a change or a hide). */
export function resetWord(store: BingoStore, id: string): BingoStore {
  return { ...store, words: store.words.filter(x => x.id !== id), hidden: store.hidden.filter(h => h !== id) };
}

type WordOrigin = "built-in" | "changed" | "hidden" | "added";
export function originOf(store: BingoStore, id: string): WordOrigin {
  if (!BUILT_IN_IDS.has(id)) return "added";
  return store.hidden.includes(id) ? "hidden" : store.words.some(w => w.id === id) ? "changed" : "built-in";
}

/** Every built-in question taken off, as full words, so the editor can show them and bring them back. */
export const hiddenWords = (store: BingoStore): MathsWord[] => store.hidden.map(builtInWord).filter((w): w is MathsWord => !!w);

export { emptyBingoStore };
