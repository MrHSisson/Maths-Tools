// The roadmap: the counting (src/shared/roadmap/model.ts), the data of the Linear Programming roadmap (every step is a real link into a real sub-tool, level and option, and the tool
// makes a question from it), and that the page draws.
import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import RoadmapPage from "../shared/roadmap/RoadmapPage";
import { allSteps, legacyTicks, partProgress, readTicks, roadmapProgress, stepKey, topicProgress, type Roadmap } from "../shared/roadmap/model";
import { LINEAR_PROGRAMMING } from "../roadmaps/linearProgramming";
import { __seed as formulating } from "../tools/Decision/FormulatingLP";
import { __seed as graphicalLp } from "../tools/Decision/GraphicalLP";
import { __seed as simplexLp } from "../tools/Decision/SimplexAlgorithm";
import { withSeededRandom } from "./seededRandom";

const TINY: Roadmap = {
  id: "t", title: "T", subtitle: "", about: "", backTo: { label: "Back", href: "/" }, notes: [], legacyKey: "old",
  parts: [{ id: "p", title: "P", summary: "", topics: [
    { id: "a", title: "A", short: "", legacyStage: 1, steps: [{ label: "x", sub: "", href: "/x?level=1" }, { label: "x", sub: "", href: "/x?level=2" }] },
    { id: "b", title: "B", short: "", legacyStage: 2, steps: [{ label: "y", sub: "", href: "/y" }] },
  ] }],
};

describe("roadmap counting", () => {
  it("counts a topic, a part and the whole roadmap from the ticked steps", () => {
    const done = new Set(["/x?level=1", "/y"]);
    expect(topicProgress(TINY.parts[0].topics[0], done)).toEqual({ done: 1, total: 2 });
    expect(partProgress(TINY.parts[0], done)).toEqual({ done: 2, total: 3 });
    expect(roadmapProgress(TINY, done)).toEqual({ done: 2, total: 3 });
  });
  it("drops a stored tick that is no longer a step, and survives bad storage", () => {
    expect([...readTicks(JSON.stringify(["/x?level=1", "/gone", 7]), TINY)]).toEqual(["/x?level=1"]);
    expect(readTicks("not json", TINY).size).toBe(0);
    expect(readTicks(null, TINY).size).toBe(0);
  });
  it("carries a tick on a whole stage from the earlier page over to every step of that topic", () => {
    expect([...legacyTicks(JSON.stringify([1]), TINY)].sort()).toEqual(["/x?level=1", "/x?level=2"]);
    expect(legacyTicks("[3]", TINY).size).toBe(0);
    expect(legacyTicks("oops", TINY).size).toBe(0);
  });
});

describe("the Linear Programming roadmap data", () => {
  const steps = allSteps(LINEAR_PROGRAMMING);
  const TOOLS: Record<string, { subTools: Array<{ key: string; levels?: number }>; options: Array<{ key: string; forSubTools?: string[]; multi?: boolean; choices: Array<{ value: string }> }>; generate: (level: number, ctx?: never) => unknown }> = {
    "/lp-formulate": formulating as never, "/lp-graphical": graphicalLp as never, "/lp-simplex": simplexLp as never,
  };
  it("has a section of three parts and every topic has a step", () => {
    expect(LINEAR_PROGRAMMING.parts.map((p) => p.id)).toEqual(["formulating", "graphical", "simplex"]);
    for (const t of LINEAR_PROGRAMMING.parts.flatMap((p) => p.topics)) expect(t.steps.length, t.id).toBeGreaterThan(0);
  });
  it("never uses a link twice (a link is the tick of its step) and never repeats a topic id", () => {
    const keys = steps.map(stepKey);
    expect(new Set(keys).size).toBe(keys.length);
    const ids = LINEAR_PROGRAMMING.parts.flatMap((p) => [p.id, ...p.topics.map((t) => t.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("points every deck step at a deck that exists", () => {
    for (const s of steps.filter((x) => x.kind === "deck")) {
      const id = s.href.replace("/decks/", "");
      expect(existsSync(`src/decks/data/${id}.json`), s.href).toBe(true);
    }
  });
  it("opens every tool step on a real sub-tool and level, with options the tool has, and the tool makes a question from it", () => {
    withSeededRandom(41, () => {
      for (const s of steps.filter((x) => x.kind !== "deck")) {
        const u = new URL(s.href, "http://x");
        const tool = TOOLS[u.pathname];
        expect(tool, s.href).toBeDefined();
        const sub = u.searchParams.get("tool") ?? "";
        const level = parseInt(u.searchParams.get("level") ?? "", 10);
        const st = tool.subTools.find((t) => t.key === sub);
        expect(st, `${s.href}: sub-tool`).toBeDefined();
        expect(level, `${s.href}: level`).toBeGreaterThanOrEqual(1);
        expect(level, `${s.href}: level`).toBeLessThanOrEqual(st?.levels ?? 1);
        const options: Record<string, string> = {};
        for (const [k, v] of u.searchParams) {
          if (!k.startsWith("o_")) continue;
          const key = k.slice(2);
          const o = tool.options.find((x) => x.key === key);
          expect(o, `${s.href}: option ${key}`).toBeDefined();
          expect(!o?.forSubTools || o.forSubTools.includes(sub), `${s.href}: ${key} is for ${o?.forSubTools}`).toBe(true);
          for (const part of v.split(",")) expect(o?.choices.some((c) => c.value === part), `${s.href}: ${key}=${part}`).toBe(true);
          options[key] = v;
        }
        for (let i = 0; i < 3; i++) expect(() => tool.generate(level, { subTool: sub, options } as never), s.href).not.toThrow();
      }
    });
  });
});

describe("the roadmap page", () => {
  it("opens the part the student is up to, one line for the others, and draws its steps in series with a tick beside each link", () => {
    const html = renderToStaticMarkup(createElement(RoadmapPage, { roadmap: LINEAR_PROGRAMMING }));
    const steps = allSteps(LINEAR_PROGRAMMING);
    for (const p of LINEAR_PROGRAMMING.parts) expect(html).toContain(p.title);
    expect(html).toContain(`0 of ${steps.length} steps done`);
    // nothing ticked: the first part is open and the rest are shut
    expect((html.match(/aria-expanded="true"/g) ?? []).length).toBeGreaterThanOrEqual(1);
    expect(html).toContain('id="topic-formulate-constraint"');
    expect(html).not.toContain('id="topic-simplex-start"');
    // the first step is the one marked Next, and the page offers it as the way in
    const first = LINEAR_PROGRAMMING.parts[0].topics[0].steps[0];
    expect(html).toContain(`Next: ${first.label}`);
    const open = LINEAR_PROGRAMMING.parts[0].topics.flatMap((t) => t.steps);
    for (const s of open) expect(html).toContain(`href="${s.href.replace(/&/g, "&amp;")}"`);
    expect((html.match(/aria-pressed="false"/g) ?? []).length).toBe(open.length);
    // a topic's detail is behind its (i), not drawn until asked for
    expect(html).not.toContain("You can…");
  });
});
