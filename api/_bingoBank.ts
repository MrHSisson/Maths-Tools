// The shared edits to the Maths Words Bingo question bank: questions added, built-in questions changed, built-in questions hidden.
// Pure (no node or browser APIs) so the page and the server check the very same rules.
export const bingoPackIds = ["shapes", "number", "fractions", "measures", "data", "algebra", "numwords", "algwords", "numskills", "tables", "add", "sub", "div", "collect"] as const;
export const bingoLevels = ["support", "core", "stretch"] as const;
export const bingoTopicIds = [
  "place-value", "addition", "subtraction", "multiplication", "division", "decimals-add-sub", "ineq-bidmas",
  "round-whole", "round-dp", "estimate-sf", "primes", "factors-multiples", "hcf", "lcm", "hcf-or-lcm",
  "fractions-percentages", "number-words", "collect-terms", "algebra-words",
  "ratio-proportion", "shapes", "measures", "probability", "statistics",
] as const;
export type BingoPackId = typeof bingoPackIds[number];
export type BingoLevel = typeof bingoLevels[number];

/** Pictures can be kept from the built-in bank but are never invented here, so only their kinds are checked. */
export const bingoPicKinds = [
  "angle", "poly", "tri", "quad", "lines", "circle", "boxplot", "tree", "histogram", "parabola", "bar", "pie", "solid", "line", "semi", "net",
  "clock", "linegraph", "scatter", "venn", "machine", "wall", "numberline", "piechart", "barchart", "tally", "ftree", "pfvenn",
] as const;

export type StoredClue =
  | { k: "def" | "sym"; s: string; lv?: BingoLevel; tp?: typeof bingoTopicIds[number] }
  | { k: "pic"; p: Record<string, string | number>; lv?: BingoLevel; tp?: typeof bingoTopicIds[number] };

export interface StoredWord {
  id: string;
  word: string;
  tex?: string;
  pack: BingoPackId;
  also?: BingoPackId[];
  lv: BingoLevel;
  tp?: typeof bingoTopicIds[number][];
  clues: StoredClue[];
}

export interface BingoStore {
  revision: number;
  /** A word whose id matches a built-in one replaces it; any other id is a new question. */
  words: StoredWord[];
  /** Built-in questions taken off the bank. */
  hidden: string[];
}

export const emptyBingoStore: BingoStore = { revision: 0, words: [], hidden: [] };

const isText = (v: unknown, max: number, required = false): v is string => typeof v === "string" && v.length <= max && (!required || !!v.trim());
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === "string" && (list as readonly string[]).includes(v);
const ID = /^[a-z0-9][a-z0-9-]{0,90}$/;

export function isStoredClue(c: unknown): c is StoredClue {
  if (!c || typeof c !== "object") return false;
  const x = c as Record<string, unknown>;
  if (x.lv !== undefined && !oneOf(bingoLevels, x.lv)) return false;
  if (x.tp !== undefined && !oneOf(bingoTopicIds, x.tp)) return false;
  if (x.k === "def" || x.k === "sym") return isText(x.s, 300, true);
  if (x.k !== "pic" || !x.p || typeof x.p !== "object" || Array.isArray(x.p)) return false;
  const p = x.p as Record<string, unknown>;
  return oneOf(bingoPicKinds, p.t) && Object.values(p).every(v => (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= 1000) || (typeof v === "string" && v.length <= 30));
}

export function isStoredWord(w: unknown): w is StoredWord {
  if (!w || typeof w !== "object") return false;
  const x = w as StoredWord;
  return typeof x.id === "string" && ID.test(x.id) && isText(x.word, 60, true) && (x.tex === undefined || isText(x.tex, 120, true))
    && oneOf(bingoPackIds, x.pack) && oneOf(bingoLevels, x.lv)
    && (x.tp === undefined || (Array.isArray(x.tp) && x.tp.length <= 12 && x.tp.every(t => oneOf(bingoTopicIds, t))))
    && (x.also === undefined || (Array.isArray(x.also) && x.also.length <= 10 && x.also.every(p => oneOf(bingoPackIds, p))))
    && Array.isArray(x.clues) && x.clues.length >= 1 && x.clues.length <= 40 && x.clues.every(isStoredClue);
}

export function isBingoStore(v: unknown): v is BingoStore {
  if (!v || typeof v !== "object") return false;
  const s = v as BingoStore;
  if (!Number.isSafeInteger(s.revision) || s.revision < 0 || !Array.isArray(s.words) || !Array.isArray(s.hidden)) return false;
  if (s.words.length > 3000 || s.hidden.length > 3000 || !s.words.every(isStoredWord) || !s.hidden.every(id => typeof id === "string" && ID.test(id))) return false;
  return new Set(s.words.map(w => w.id)).size === s.words.length;
}
