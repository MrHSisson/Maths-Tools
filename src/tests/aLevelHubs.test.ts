import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Hub from "../shared/components/ALevelHub";
import { ChapterReferences } from "../knowledge/ALevelReferences";
import { findPoints, locationLabel, readings } from "../tools/ALevel/navigation";
import { expect, it, vi } from "vitest";
import { emptyPlan, isProjectPlan, makeNode } from "../../api/_projectPlan";
import { ALL_TOOLS } from "../registry";
import { chapterMatrix, regularHubs, withCatalogue } from "../projectPlan/catalogue";
import { topicLayers } from "../projectPlan/FurtherMathsProgress";
import { chaptersFor, course, generators, specification } from "../tools/ALevel/course";

const dev = vi.hoisted(() => ({ on: false }));
vi.mock("../devMode", async (real) => ({ ...await real<object>(), useDevMode: () => dev.on }));

it("indexes the 7357 chapters once with their 7356 boundaries", () => {
  const chapters = course.flatMap(chaptersFor);
  expect(chapters.map(c => c.id).join("")).toBe("ABCDEFGHIJKLMNOPQRS");
  const statements = chapters.flatMap(c => c.statements);
  expect(statements).toHaveLength(88);
  expect(new Set(statements.map(s => s.ref)).size).toBe(88);
  expect(statements.filter(s => s.asPage)).toHaveLength(52);
  for (const c of chapters) {
    expect(c.statements.map(s => s.ref)).toEqual(c.statements.map((_, i) => c.id + (i+1)));
    expect(topicLayers(c.id).map(cell => cell.on)).toEqual([false, false, false, false]);
    for (const s of c.statements) {
      expect(s.page).toBeGreaterThanOrEqual(12);
      expect(s.page).toBeLessThanOrEqual(25);
      if (s.a2Adds) expect(s.asPage).toBeTruthy();
    }
  }
  expect(specification(23)).toContain("7357-SP-2017.PDF#page=23");
  expect(specification(19, 7356)).toContain("7356-SP-2017.PDF#page=19");
});

it("keeps every chapter in its own hub with no accidental Further Maths mappings", () => {
  const plan = withCatalogue(emptyPlan);
  expect(isProjectPlan(plan)).toBe(true);
  expect(chapterMatrix(regularHubs).rows).toHaveLength(19);
  for (const strand of course) {
    expect(ALL_TOOLS.find(t => t.id === strand.id)?.path).toBe("/" + strand.id);
    for (const c of chaptersFor(strand)) {
      const id = "spec:" + c.id;
      expect(plan.nodes.find(n => n.id === id)?.parent).toBe(strand.id);
      for (const tool of generators(c)) {
        expect(ALL_TOOLS.find(t => t.id === tool)?.hub).toBe(strand.id);
        expect(plan.nodes.find(n => n.id === tool)?.parent).toBe(id);
      }
    }
  }
});

it("moves only default Pure filings and preserves saved work and shared locations", () => {
  const old = makeNode("section:Pure Mathematics", null, "Pure Mathematics", "branch");
  const tool = makeNode("factor-theorem", old.id, "Factor theorem", "branch", "Keep this");
  const custom = makeNode("partial-fractions", "my-area", "Fractions", "branch");
  const kb = { ...makeNode("playbook:knowledge-base", null, "Knowledge Base", "branch"), sharedIn: ["playbook:a-level-further-maths"] };
  const migrated = withCatalogue({ ...emptyPlan, nodes: [old, tool, custom, kb] });
  expect(migrated.nodes.find(n => n.id === tool.id)).toEqual({ ...tool, parent: "spec:B" });
  expect(migrated.nodes.find(n => n.id === custom.id)).toEqual(custom);
  expect(migrated.nodes.find(n => n.id === kb.id)?.sharedIn).toContain("playbook:a-level-maths");
  expect(withCatalogue(migrated)).toEqual(migrated);
});

it("maps every point to a provisional locator across all 44 chapters", () => {
  const chapters = new Set<string>();
  const sections = new Set<string>();
  for (const c of course.flatMap(chaptersFor)) {
    for (const s of c.statements) {
      expect(findPoints(s.ref)[0]?.ref).toBe(s.ref);
      expect(readings(s.ref).length).toBeGreaterThan(0);
      for (const p of readings(s.ref)) {
        expect(p.page).toBeGreaterThan(0);
        expect(p.page).toBeLessThanOrEqual(p.book === 1 ? 1177 : 1395);
        chapters.add(p.book + "." + p.chapter);
        if (typeof p.section === "number") sections.add(locationLabel(p));
      }
    }
  }
  expect(chapters.size).toBe(44);
  expect(sections.size).toBe(176);
});

it("finds skills and exact book chapters across strands", () => {
  expect(findPoints("pulleys")[0].ref).toBe("R4");
  expect(findPoints("correlation tests")[0].ref).toBe("O1");
  expect(findPoints("Book 1 Ch 2").map(m => m.ref)).toEqual(["B1", "B2"]);
  expect(findPoints("Book 2 Ch 17").map(m => m.ref)).toContain("C4");
  expect(findPoints(" ")).toEqual([]);
});

it("keeps teacher links and search off every hub grid and the reading list in the Knowledge Base", () => {
  for (const strand of course) {
    dev.on = false;   // in development: the page asks for the password, and no chapter shows
    const locked = renderToStaticMarkup(createElement(Hub, { strand }));
    expect(locked).toContain('type="password"');
    expect(locked).not.toContain("<h2");
    dev.on = true;
    const home = renderToStaticMarkup(createElement(Hub, { strand }));
    expect(home.match(/<h2/g)).toHaveLength(strand.codes.length);
    expect(home).toContain("Not built yet");
    expect(home).not.toMatch(/<a |<input|Cambridge|Overarching themes/);
    for (const chapter of chaptersFor(strand)) {
      const refs = renderToStaticMarkup(createElement(ChapterReferences, { chapter }));
      expect(refs).toContain("AQA-7357-SP-2017.PDF");
      expect(refs).toContain("Cambridge");
    }
  }
});
