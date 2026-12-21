import chapters from "../../../specs/knowledge/aqa-7357/chapters.json";

export const course = [
  { id: "a-level-pure", name: "Pure Mathematics", codes: "ABCDEFGHIJ", assessment: "A–I can appear on all three papers. Vectors (J) are assessed on Paper 2." },
  { id: "a-level-statistics", name: "Statistics", codes: "KLMNO", assessment: "Paper 3 combines statistics with Pure A–I." },
  { id: "a-level-mechanics", name: "Mechanics", codes: "PQRS", assessment: "Paper 2 combines mechanics with vectors and Pure A–I." },
] as const;
export type Strand = typeof course[number];
export type Chapter = typeof chapters[number];
export function chaptersFor(strand: Strand) {
  return chapters.filter(c => strand.codes.includes(c.id));
}
export const chapterByCode = new Map(chapters.map(c => [c.id, c]));
export const specification = (page: number, code: 7356 | 7357 = 7357) =>
  `https://filestore.aqa.org.uk/resources/mathematics/specifications/AQA-${code}-SP-2017.PDF#page=${page}`;

// Practice links indicate a contribution to a statement, never full coverage.
export const practice: Record<string, string[]> = {
  B6: ["factor-theorem"], B10: ["partial-fractions"], D1: ["binomial-expansion"], E7: ["solving-trig-equations"],
};
export function generators(chapter: Chapter) {
  return [...new Set(chapter.statements.flatMap(s => practice[s.ref] ?? []))];
}
