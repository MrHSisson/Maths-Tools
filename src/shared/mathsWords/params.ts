import { TOPIC_IDS, type TopicId } from "./topics";
import { PACKS, CLUE_KINDS, LEVELS, TERM_PACK_IDS, type ClueKind, type Level, type PackId, type WordFilter } from "./words";

const KIND_IDS = CLUE_KINDS.map(k => k.id);
const LEVEL_IDS = LEVELS.map(l => l.id);
const KS_TO_LEVEL: Record<string, Level> = { "2": "support", "3": "core", "4": "stretch" };

/**
 * Read the shared word filter from the URL. `allowed` is the packs a game offers (default: the key term packs).
 * Old links still work: `ks=2,3` becomes levels, and `topics=` is read as packs.
 */
export function readFilter(allowed: PackId[] = TERM_PACK_IDS): WordFilter {
  const q = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const list = (key: string) => (q.get(key) ?? "").split(",").filter(Boolean);
  const ok = (p: string): p is PackId => allowed.includes(p as PackId) && PACKS.some(x => x.id === p);
  const packs = [...list("packs"), ...list("topics")].filter(ok);
  const kinds = list("clues").filter((k): k is ClueKind => KIND_IDS.includes(k as ClueKind));
  const levels = [...list("levels"), ...list("ks").map(k => KS_TO_LEVEL[k])].filter((l): l is Level => LEVEL_IDS.includes(l as Level));
  const topics = list("focus").filter((t): t is TopicId => TOPIC_IDS.includes(t as TopicId));
  return {
    topics,
    packs: packs.length || q.has("packs") && list("topics").length ? packs : allowed.slice(),
    kinds: kinds.length ? kinds : KIND_IDS.slice(),
    levels: levels.length ? levels : LEVEL_IDS.slice(),
  };
}

export function writeParams(f: WordFilter, extra: Record<string, string> = {}) {
  const q = new URLSearchParams({ packs: f.packs.join(","), clues: f.kinds.join(","), levels: f.levels.join(","), ...(f.topics?.length ? { focus: f.topics.join(",") } : {}), ...extra });
  window.history.replaceState(null, "", `${window.location.pathname}?${q}`);
}
