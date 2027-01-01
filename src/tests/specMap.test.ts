import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import spec from "../../specs/knowledge/aqa-7357/chapters.json";
import map from "../../specs/knowledge/aqa-7357/spec-map.json";
import { chapterKey, chaptersOf, mapChapters } from "../projectPlan/specMap";

describe("7357 spec map", () => {
  const letters = spec.map(c => c.id);
  it("files every textbook chapter once, under a real spec letter", () => {
    expect(new Set(mapChapters.map(chapterKey)).size).toBe(mapChapters.length);
    for (const [book, year, count] of [["Cambridge", 1, 22], ["Cambridge", 2, 22], ["Hodder", 1, 21], ["Hodder", 2, 22]] as const)
      expect(mapChapters.filter(c => c.book === book && c.year === year).map(c => c.chapter).sort((a, b) => a - b)).toEqual(Array.from({ length: count }, (_, i) => i + 1));
    for (const c of mapChapters) for (const l of [c.spec, ...c.also]) expect(letters).toContain(l);
  });
  it("gives every spec letter at least one chapter", () => {
    for (const l of letters) expect(chaptersOf(l).own.length + chaptersOf(l).shared.length).toBeGreaterThan(0);
  });
  // The runbook's "done": a record cannot be called audited without its files and both audit reports.
  it("calls a record audited only when it is complete", () => {
    const files = ["guide", "roadmap", "catalogues", "cases", "books-notes", "chapter-ends", "coverage", "correction-register"].map(f => `${f}.md`)
      .concat("sources.json", "agent-audit/round1-books.md", "agent-audit/round2-books.md");
    for (const r of map.records.filter(r => r.state === "audited"))
      expect(files.filter(f => !existsSync(`specs/knowledge/aqa-7357/topics/${r.folder}/${f}`)), r.folder).toEqual([]);
  });
  it("points only at chapters and record folders that exist", () => {
    const keys = mapChapters.map(chapterKey);
    for (const r of map.records) {
      expect(existsSync(`specs/knowledge/aqa-7357/topics/${r.folder}/guide.md`)).toBe(true);
      for (const c of r.chapters) expect(keys).toContain(c);
    }
    expect(readFileSync("specs/knowledge/aqa-7357/README.md", "utf8")).toContain("spec-map.json");
  });
});
