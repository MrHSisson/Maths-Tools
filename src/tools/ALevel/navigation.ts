import pointers from "../../../specs/knowledge/aqa-7357/navigation.json";
import { chaptersFor, course, type Chapter } from "./course";

type Pointer = { skill: string; book: number; chapter: number; section: number | string; page: number };
const byRef: Record<string, Pointer[]> = pointers;
export const readings = (ref: string) => byRef[ref] ?? [];
export const locationLabel = (p: Pointer) =>
  `Book ${p.book} · Ch ${p.chapter} · ${typeof p.section === "number" ? "§" : ""}${p.section} · PDF ${p.page}`;

export function preview(chapter: Chapter) {
  const labels = chapter.statements.flatMap(s => readings(s.ref).map(p => p.skill));
  const unique = [...new Set(labels)];
  return unique.filter((_, i) => i === 0 || i === Math.floor(unique.length / 2) || i === unique.length - 1).join(" · ");
}

const points = course.flatMap(strand => chaptersFor(strand).flatMap(chapter =>
  chapter.statements.map(s => ({ strand, chapter, s, rows: readings(s.ref) }))));
const normalise = (v: string) => v.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
export function findPoints(query: string) {
  const term = normalise(query);
  if (!term) return [];
  return points.flatMap(({ strand, chapter, s, rows }) => {
    const match = (value: string) => normalise(value).includes(term);
    const hits = rows.filter(p => match(p.skill) ||
      [`book ${p.book}`, `book ${p.book} ch ${p.chapter}`, `book ${p.book} ch ${p.chapter} ${p.section}`].includes(term));
    const exact = s.ref.toLowerCase() === term;
    if (!exact && !hits.length && !match([chapter.name, s.text, s.a2Adds].join(" "))) return [];
    return [{ ref: s.ref, strand: strand.name, label: hits[0]?.skill ?? chapter.name,
      href: `/${strand.id}#${s.ref}`, rank: exact ? 0 : hits.length ? 1 : 2 }];
  }).sort((a,b) => a.rank - b.rank);
}
