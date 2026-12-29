// Organisation / drift checks — keep the repo's hand-maintained "which tool is
// on which shell" bookkeeping honest, so docs can't silently rot.
//
// THIS FILE IS THE AUTHORITATIVE, CI-CHECKED SHELL STATUS FOR EVERY TOOL.
// CLAUDE.md's migration section is a human summary that points here; when the two
// disagree, this file wins. Adding or migrating a tool sometimes means updating a
// list below — that is the point: the failure message tells you exactly which one.
//
// What it enforces:
//   1. Every tool file is categorised (ToolShell, or one of the three lists).
//   2. The lists have no stale entries, no overlaps.
//   3. A tool in the migration backlog has NOT already been migrated.
//   4. Every ToolShell (question-generator) tool exports `__test` — so it is
//      covered by the generator smoke suite.
//   5. Every tool file on disk is registered in src/registry.ts (no orphans).

import { describe, it, expect } from "vitest";
import { ALL_TOOLS } from "../registry";
import { ARCHIVED_CATEGORIES } from "../archive/computerScience";

// ── Read every tool's SOURCE text, keyed by "Category/Name" (no extension) ──────
const rawTools = import.meta.glob("../tools/**/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

// The live registry plus the archive (benched strands are registered there, not in the registry — src/archive/computerScience.ts).
const registrySrc = Object.values(
  import.meta.glob(["../registry.ts", "../archive/*.ts"], { query: "?raw", import: "default", eager: true }) as Record<
    string,
    string
  >,
).join("\n").replace(/import\('\.\.\/tools\//g, "import('./tools/");

const key = (globPath: string) => globPath.replace(/^\.\.\/tools\//, "").replace(/\.tsx$/, "");
const src: Record<string, string> = Object.fromEntries(
  Object.entries(rawTools).map(([p, s]) => [key(p), s]),
);
const ALL_KEYS = Object.keys(src).sort();

const rendersToolShell = (k: string) => /<ToolShell[\s/>]/.test(src[k]);
const exportsTest = (k: string) => /export const __test\b/.test(src[k]);

// ── The categorisation (seeded from the state at creation; keep it current) ─────

// Question-generator tools that still hand-roll an old embedded shell and should
// eventually move onto ToolShell. Remove a tool here once it renders <ToolShell/>.
const MIGRATION_BACKLOG: string[] = [];

// Not question generators — standalone by design (manipulatives, dev-only pages,
// bespoke tools), OR question generators whose PDF-batch-output purpose doesn't fit
// ToolShell's whiteboard/worked-example/worksheet model. These never migrate to
// ToolShell and never need __test.
const STANDALONE_BY_DESIGN = [
  "ALevel/Pure",
  "ALevel/Statistics",
  "ALevel/Mechanics",
  "Binary/BinaryCounting",
  "Decision/CpaChanges",
  "Decision/CpaCharts",
  "Decision/CpaExam",
  "Decision/LpExam",
  "Decision/CpaNetworks",
  "Decision/CpaTimes",
  "Decision/FormulatingLP",
  "Decision/GraphicalLP",
  "Decision/SimplexAlgorithm",
  "Decision/LinearProgrammingRoadmap",
  "Decision/DecisionOverview",
  "Decision/NetworkFundamentals",
  "Decision/NetworkModelling",
  "Decision/MinimumSpanningTree",
  "Decision/NetworkFlows",
  "Decision/RouteInspection",
  "Decision/TravellingSalesperson",
  "Decision/GamePayoffs",
  "Decision/GamePlaySafe", "Decision/GameDominance", "Decision/GameMixed", "Decision/GameLp",
  "FurtherMechanics/DimensionalAnalysis",
  "FurtherMechanics/DimensionalAnalysisExam",
  "FurtherMechanics/WorkDone",
  "FurtherMechanics/Energy",
  "FurtherMechanics/Power",
  "FurtherMechanics/Elastic",
  "FurtherMechanics/Flashcards",
  "FurtherMechanics/FurtherMechanics",
  "Generators/FunctionalSkillsGenerator",
  "Generators/MultiplicationGenerator",
  "Generators/NegativeOperationsGenerator",
  "Generators/TimesTablesGenerator",
  "Interactive/ALevelBingo",
  "Interactive/ALevelVegas",
  "Interactive/AlgebraTiles",
  "Interactive/GrapherLab",
  "Interactive/NegativeCounters",
  "Interactive/ParallelLinesInteractive",
  "Interactive/UnitCircle",
  "Interactive/WordsBingo",
  "Interactive/WordsHangman",
  "Interactive/WordsPairs",
  "Interactive/p-value",
  "TeacherTools/AdventCalendar",
  "TeacherTools/NameWheel",
  "TeacherTools/Printables",
  "TeacherTools/StudioLab",
  "TeacherTools/PrintElements",
  "TeacherTools/ToolShellLab",
  // the blank exam pages: one slot per family and chain, no generator yet
  "FurtherMechanics/MomentumExam",
  "FurtherMechanics/EnergyExam",
  "FurtherMechanics/CircularMotionExam",
  "FurtherMechanics/CentresOfMassExam",
  "Decision/NetworksExam",
  "Decision/FlowExamFamilies",
  "Decision/CpaExamFamilies",
  "FurtherMechanics/DimensionalAnalysisFamilies",
  "Decision/GraphsExam",
  "Decision/LpExamFamilies",
  "Decision/GameExam",
  "Decision/BinaryOperationsExam",
  "TeacherTools/Workbench",
  "TeacherTools/StudioLayouts",
  "TeacherTools/StudioFormulating",
  "TeacherTools/StudioGraphical", "TeacherTools/StudioFlows", "TeacherTools/StudioFlowCuts", "TeacherTools/StudioFlowMax", "TeacherTools/StudioFlowAugment", "TeacherTools/StudioFlowRefine", "TeacherTools/StudioFlowExam", "TeacherTools/StudioSimplex", "TeacherTools/StudioWorkDone", "TeacherTools/StudioEnergy", "TeacherTools/StudioPower", "TeacherTools/StudioElastic", "TeacherTools/StudioGamePayoffs", "TeacherTools/StudioGamePlaySafe", "TeacherTools/StudioGameDominance", "TeacherTools/StudioGameMixed", "TeacherTools/StudioGameLp", "TeacherTools/StudioMinimumSpanningTree", "TeacherTools/StudioTravellingSalesperson", "TeacherTools/StudioRouteInspection", "TeacherTools/StudioNetworkFundamentals", "TeacherTools/StudioNetworkModelling", "TeacherTools/StudioCpaNetworks", "TeacherTools/StudioCpaTimes", "TeacherTools/StudioCpaChanges", "TeacherTools/StudioCpaCharts", "TeacherTools/StudioCpaExam", "TeacherTools/StudioNetworkFlows", "TeacherTools/StudioDimensionalAnalysis",
  "TeacherTools/Visualiser",
];

// Computer Science tools — a separate subject on CSShell, never ToolShell.
// Their build/migration work is tracked in docs/architecture/CS_SHELL_PLAN.md.
const CS_TOOLS = [
  "ComputerScience/CpuArchitecture",
  "ComputerScience/CpuPerformance",
  "ComputerScience/EmbeddedSystems",
];

const NON_TOOLSHELL_LISTS = [
  ["MIGRATION_BACKLOG", MIGRATION_BACKLOG] as const,
  ["STANDALONE_BY_DESIGN", STANDALONE_BY_DESIGN] as const,
  ["CS_TOOLS", CS_TOOLS] as const,
];

describe("organisation — shell status bookkeeping", () => {
  it("every list entry is a real tool file (no stale/renamed entries)", () => {
    for (const [name, list] of NON_TOOLSHELL_LISTS)
      for (const k of list)
        expect(ALL_KEYS, `${name} lists "${k}", which is not a tool file — remove or fix it`).toContain(k);
  });

  it("the three lists do not overlap", () => {
    const seen = new Map<string, string>();
    for (const [name, list] of NON_TOOLSHELL_LISTS)
      for (const k of list) {
        expect(seen.has(k), `"${k}" is in both ${seen.get(k)} and ${name} — it belongs in one`).toBe(false);
        seen.set(k, name);
      }
  });

  it("every non-ToolShell tool is categorised in exactly one list", () => {
    const categorised = new Set([...MIGRATION_BACKLOG, ...STANDALONE_BY_DESIGN, ...CS_TOOLS]);
    for (const k of ALL_KEYS) {
      if (rendersToolShell(k)) continue;
      expect(
        categorised.has(k),
        `"${k}" does not render <ToolShell/> and is not categorised. Add it to MIGRATION_BACKLOG ` +
          `(a generator to be migrated), STANDALONE_BY_DESIGN (never migrates), or CS_TOOLS in ` +
          `src/tests/organisation.test.ts.`,
      ).toBe(true);
    }
  });

  it("no backlog / standalone / CS tool secretly renders <ToolShell/>", () => {
    for (const k of MIGRATION_BACKLOG)
      expect(
        rendersToolShell(k),
        `"${k}" now renders <ToolShell/> — it has been migrated. Remove it from MIGRATION_BACKLOG.`,
      ).toBe(false);
    for (const [name, list] of [
      ["STANDALONE_BY_DESIGN", STANDALONE_BY_DESIGN] as const,
      ["CS_TOOLS", CS_TOOLS] as const,
    ])
      for (const k of list)
        expect(
          rendersToolShell(k),
          `"${k}" is in ${name} but renders <ToolShell/> — reclassify it (it looks like a generator now).`,
        ).toBe(false);
  });
});

describe("organisation — test coverage", () => {
  it("every ToolShell tool exports __test (so the smoke suite covers it)", () => {
    for (const k of ALL_KEYS) {
      if (!rendersToolShell(k)) continue;
      expect(
        exportsTest(k),
        `"${k}" renders <ToolShell/> but has no \`export const __test\` — add it so the generator ` +
          `smoke tests (generators.test.ts) cover this tool.`,
      ).toBe(true);
    }
  });
});

describe("organisation — registry integrity", () => {
  it("every tool file on disk is registered in src/registry.ts (or the archive)", () => {
    for (const k of ALL_KEYS)
      expect(
        registrySrc.includes(`import('./tools/${k}')`),
        `"${k}" exists under src/tools but is not registered in src/registry.ts ` +
          `(no \`import('./tools/${k}')\`). Register it, or it is unreachable and untested.`,
      ).toBe(true);
  });
});

describe("organisation — archive", () => {
  it("archived tools are not live: no route, no landing-page listing", () => {
    const live = new Set(ALL_TOOLS.flatMap(t => [t.id, t.path]));
    for (const c of ARCHIVED_CATEGORIES)
      for (const t of c.tools) {
        expect(live.has(t.id), `${t.id} is archived but also in the live registry`).toBe(false);
        expect(live.has(t.path), `${t.path} is archived but also in the live registry`).toBe(false);
      }
    expect(ALL_TOOLS.some(t => t.path === "/cpu-architecture")).toBe(false);
  });
});

// A source file that nothing imports is dead: delete it, or wire it in.
describe("no unused source files", () => {
  const all = import.meta.glob<string>(["/src/**/*.{ts,tsx,js,mjs}", "/api/**/*.ts", "/scripts/**/*.mjs", "!**/*.d.ts"], { query: "?raw", import: "default", eager: true });
  const resolve = (from: string, spec: string) => {
    const base = spec.startsWith("/") ? spec : new URL(spec, "file://" + from).pathname;
    const path = base.split("?")[0];
    return [path, path + ".ts", path + ".tsx", path + ".mjs", path + ".js", path + "/index.ts", path + "/index.tsx", path.replace(/\.js$/, ".ts")].find((c) => c in all);
  };

  it("every file is reached from the app, the API, a script or a test", () => {
    const seen = new Set(Object.keys(all).filter((p) => p === "/src/main.tsx" || p.startsWith("/api/") || p.startsWith("/scripts/") || p.startsWith("/src/tests/") || p.includes(".test.")));
    const todo = [...seen];
    while (todo.length) {
      const from = todo.pop()!;
      for (const m of all[from].matchAll(/["'`]((?:\.{1,2}\/|\/src\/)[^"'`\n]*)["'`]/g)) {
        const to = resolve(from, m[1]);
        if (to && !seen.has(to)) { seen.add(to); todo.push(to); }
      }
    }
    expect(Object.keys(all).filter((p) => !seen.has(p))).toEqual([]);
  });
});
