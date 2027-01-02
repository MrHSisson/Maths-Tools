// The glossary behind the underlined words in Decision-tool working: every term must actually occur in some generated solution
// (no dead entries), the first occurrence only is marked, and a merged Prim-on-a-table solution keeps the table in step.
import { describe, expect, it } from "vitest";
import { DECISION_GLOSSARY, glossSegments } from "../shared/decision/glossary";
import { __problem as mst } from "../tools/Decision/MinimumSpanningTree";
import { __problem as tsp } from "../tools/Decision/TravellingSalesperson";
import { __problem as ri } from "../tools/Decision/RouteInspection";
import { __flow } from "../tools/Decision/NetworkFlows";
import { generateMstNetwork, primTrace } from "../shared/decision/mst";
import { solvePrimMatrix } from "../shared/decision/mstSolve";
import { solveGame } from "../shared/decision/gameSolve";
import { __seed as gamePay } from "../tools/Decision/GamePayoffs";
import { __seed as gameSafe } from "../tools/Decision/GamePlaySafe";
import { __seed as gameDom } from "../tools/Decision/GameDominance";
import { __seed as gameMix } from "../tools/Decision/GameMixed";
import { __seed as gameLp } from "../tools/Decision/GameLp";

function captions(): string[] {
  const out: string[] = [];
  for (const ex of [mst, tsp, ri]) for (const st of ex.subTools ?? []) {
    const ctx = typeof st === "string" ? { subTool: st, options: {} } : st;
    for (const lv of [1, 2, 3]) for (let i = 0; i < 3; i++) for (const s of ex.solve(ex.generate(lv, ctx))) out.push(s.caption);
  }
  for (const st of ["initialFlow", "missingFlow", "potentials", "augment", "cutValue", "maxFlow", "nodeCap", "superST"])
    for (const lv of [1, 2, 3]) for (const s of __flow.solve(__flow.generate(lv, { subTool: st, options: {} }))) out.push(s.caption);
  for (const ex of [gamePay, gameSafe, gameDom, gameMix, gameLp]) for (const st of ex.subTools) {
    const ctx = { subTool: st.key, options: {} };
    for (let lv = 1; lv <= (st.levels ?? 3); lv++) for (let i = 0; i < 6; i++) for (const s of solveGame(ex.generate(lv, ctx))) out.push(s.caption);
  }
  return out;
}

describe("glossary", () => {
  it("every term has a definition and occurs in some solution", () => {
    const all = captions();
    for (const t of DECISION_GLOSSARY) {
      expect(t.definition.length, t.id).toBeGreaterThan(20);
      expect(all.some((c) => t.pattern.test(c)), `no caption uses "${t.id}"`).toBe(true);
    }
  });
  it("marks only the first occurrence, and not twice across steps", () => {
    const seen = new Set<string>();
    const a = glossSegments("CD (8): C–E–D already joined → cycle. Reject.", seen);
    expect(a.filter((s) => s.term).map((s) => s.term!.id)).toEqual(["cycle"]);
    expect(a.map((s) => s.text).join("")).toBe("CD (8): C–E–D already joined → cycle. Reject.");
    const b = glossSegments("EF (12): E–D–F already joined → cycle. Reject.", seen);
    expect(b.some((s) => s.term)).toBe(false);
  });
  it("Eulerian does not swallow semi-Eulerian", () => {
    const segs = glossSegments("neither Eulerian nor semi-Eulerian", new Set());
    expect(segs.filter((s) => s.term).map((s) => s.term!.id)).toEqual(["eulerian", "semi"]);
  });
});

describe("Prim on a table, the laptop's one beat per edge", () => {
  it("the new column is numbered, its row crossed out and the entry ringed in the same beat", () => {
    for (let i = 0; i < 20; i++) {
      const { network, start } = generateMstNetwork(3, "primMatrix");
      const run = primTrace(network, start);
      const steps = solvePrimMatrix(network, start).filter((s) => !s.lookUp).map((s) => (s.wide ? { ...s, ...s.wide } : s));
      expect(steps.length).toBe(run.entries.length + 2);
      run.entries.forEach((en, k) => {
        const s = steps[1 + k];
        expect(s.matrixOrder![en.added]).toBe(String(k + 2));
        expect(s.matrixCrossed).toContain(en.added);
        expect(s.matrixCircled).toContain(`${en.added}|${en.from}`);
        expect(s.matrixCircled!.length).toBe(k + 1);
        expect(s.matrixCells!.length).toBe(en.candidates.length - 1);
        expect(s.network!.edges.length).toBe(k + 1);   // only the chosen edges are drawn
        expect(s.caption).toContain(`cross out row ${en.added}`);
        expect(s.runningTotal).toBe(en.total);
      });
    }
  });
});
