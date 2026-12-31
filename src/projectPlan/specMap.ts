// Which textbook chapters make up each AQA 7357 spec letter, and which of them have a record. Data: specs/knowledge/aqa-7357/spec-map.json.
import map from "../../specs/knowledge/aqa-7357/spec-map.json";

export type MapState = "audited" | "draft" | "none";
export const mapChapters = map.chapters;
export const chapterKey = (c: { book: string; year: number; chapter: number }) => `${c.book} Y${c.year} ch${c.chapter}`;
export const recordOf = (c: { book: string; year: number; chapter: number }) => map.records.find(r => r.chapters.includes(chapterKey(c)));
export const stateOf = (c: { book: string; year: number; chapter: number }): MapState => (recordOf(c)?.state as MapState) ?? "none";

/** A letter's own chapters (Cambridge then Hodder, Year 1 first), and the chapters filed elsewhere that it also uses. */
export const chaptersOf = (letter: string) => ({
  own: mapChapters.filter(c => c.spec === letter),
  shared: mapChapters.filter(c => c.also.includes(letter)),
});

/** "2 of 4" Cambridge chapters audited: the short progress line. Cambridge is the yardstick; a letter with no chapter of its own uses its shared ones. */
export function progressOf(letter: string) {
  const { own, shared } = chaptersOf(letter);
  const books = (list: typeof own) => list.filter(c => c.book === "Cambridge");
  const list = books(own).length ? books(own) : books(shared);
  return { done: list.filter(c => stateOf(c) === "audited").length, draft: list.filter(c => stateOf(c) === "draft").length, total: list.length };
}
