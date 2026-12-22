import { dist, flowLetters, layoutNetwork } from "../shared/decision/flowGeometry";
// ─────────────────────────────────────────────────────────────────────────────
// Network Flows — solver reference numbers (specs/flow-networks.md §5) and
// property tests over every template × level × sub-tool × mode.
// ─────────────────────────────────────────────────────────────────────────────
import { describe, expect, it } from "vitest";
import {
  allAugmentingPaths, augment, buildFlowByPaths, cutCapacity, findAugmentingPath, flowValue, isAcyclic, isFeasibleFlow, maxFlow,
  minCutBruteForce, pathNodes, potentials, type Flow, type FlowNet,
} from "../shared/decision/flow";
import { EXAM_SUPER_TEMPLATES, EXAM_TEMPLATES, FLOW_TEMPLATES, SUPER_TEMPLATES } from "../shared/decision/flowTemplates";
import { generateFlowProblem } from "../shared/decision/flowGenerate";
import { solveFlowProblem, questionView } from "../shared/decision/flowSolve";
import { allCuts, cutCapacity as cutCap, decomposeFlow, flowOfValue, peelMissing } from "../shared/decision/flow";
import { cutGeometry } from "../shared/decision/cutCurve";
import type { FlowMode, FlowSubTool } from "../shared/decision/flow";

const big = FLOW_TEMPLATES.find((t) => t.id === "big8")!;
const bounds0: Record<string, [number, number]> = {
  SA: [2, 10], SB: [3, 12], AC: [0, 8], AD: [0, 8], BC: [0, 5], BD: [0, 10],
  CE: [6, 10], CF: [0, 3], DE: [0, 8], DF: [5, 7], ET: [6, 12], FT: [5, 13],
};
const f0: Flow = { SA: 8, SB: 7, AC: 8, AD: 0, BC: 0, BD: 7, CE: 8, CF: 0, DE: 0, DF: 7, ET: 8, FT: 7 };
const mkNet = (b: Record<string, [number, number]>): FlowNet => ({
  nodes: big.nodes,
  arcs: big.arcs.map((a) => ({ id: a.id, from: a.from, to: a.to, lo: b[a.id][0], hi: b[a.id][1] })),
});
const N0 = mkNet(bounds0);
const N1 = mkNet({ ...bounds0, CE: [6, 8], DE: [0, 2] });

describe("reference network N0", () => {
  it("f0 is a feasible flow of value 15", () => {
    expect(isFeasibleFlow(N0, f0)).toEqual({ ok: true, violations: [] });
    expect(flowValue(N0, f0)).toBe(15);
  });
  it("potentials at f0", () => {
    const p = potentials(N0, f0);
    const got = Object.fromEntries(Object.entries(p).map(([k, v]) => [k, `${v.fwd}/${v.bwd}`]));
    expect(got).toEqual({
      SA: "2/6", SB: "5/4", AC: "0/8", AD: "8/0", BC: "5/0", BD: "3/7",
      CE: "2/2", CF: "3/0", DE: "8/0", DF: "0/2", ET: "4/2", FT: "6/2",
    });
  });
  it("canonical augmentations are SADET 2, SBCET 2, SBCFT 3 → 22", () => {
    const run = maxFlow(N0, f0);
    expect(run.augmentations.map((a) => [pathNodes(a.path).join(""), a.path.bottleneck])).toEqual([
      ["SADET", 2], ["SBCET", 2], ["SBCFT", 3],
    ]);
    expect(run.value).toBe(22);
    expect(run.sSide).toEqual(["S"]);
    expect(minCutBruteForce(N0).capacity).toBe(22);
  });
  it("cut values", () => {
    expect(cutCapacity(N0, ["S", "A", "B", "D", "E"]).capacity).toBe(26); // 32 − 6
    expect(cutCapacity(N0, ["S", "A", "B", "C", "D"]).capacity).toBe(28);
    expect(cutCapacity(N0, ["S", "A", "C", "E"]).capacity).toBe(35);
  });
});

describe("reference network N1 (non-trivial minimum cut)", () => {
  it("max flow 20, min cut {S,A,B,C,D}", () => {
    expect(isFeasibleFlow(N1, f0).ok).toBe(true);
    const run = maxFlow(N1, f0);
    expect(run.augmentations.map((a) => [pathNodes(a.path).join(""), a.path.bottleneck])).toEqual([["SADET", 2], ["SBCFT", 3]]);
    expect(run.value).toBe(20);
    expect(run.sSide).toEqual(["S", "A", "B", "C", "D"]);
    expect(cutCapacity(N1, run.sSide).capacity).toBe(20);
  });
});

describe("templates", () => {
  for (const t of [...FLOW_TEMPLATES, ...EXAM_TEMPLATES, ...EXAM_SUPER_TEMPLATES]) {
    it(`${t.id}: arcs reference real nodes, acyclic, only declared arcs cross`, () => {
      const ids = new Set(t.nodes.map((n) => n.id));
      for (const a of t.arcs) {
        expect(ids.has(a.from) && ids.has(a.to)).toBe(true);
      }
      expect(isAcyclic({ nodes: t.nodes, arcs: t.arcs.map((a) => ({ ...a, lo: 0, hi: 1 })) })).toBe(true);
      const P = Object.fromEntries(t.nodes.map((n) => [n.id, n]));
      const ccw = (p: any, q: any, r: any) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
      const crossing: string[] = [];
      for (let i = 0; i < t.arcs.length; i++)
        for (let j = i + 1; j < t.arcs.length; j++) {
          const a = t.arcs[i], b = t.arcs[j];
          if (new Set([a.from, a.to, b.from, b.to]).size < 4) continue; // share a node
          const [p1, p2, p3, p4] = [P[a.from], P[a.to], P[b.from], P[b.to]];
          if (ccw(p1, p2, p3) * ccw(p1, p2, p4) < 0 && ccw(p3, p4, p1) * ccw(p3, p4, p2) < 0) crossing.push([a.id, b.id].sort().join("|"));
        }
      const declared = (t.crossings ?? []).map((c) => [...c].sort().join("|"));
      expect(crossing.sort()).toEqual(declared.sort());
    });
  }
});

const subTools: FlowSubTool[] = ["initialFlow", "missingFlow", "potentials", "cutValue", "augment", "maxFlow"];
describe("generated questions", () => {
  for (const level of [1, 2, 3] as const)
    for (const sub of subTools)
      for (const mode of ["cap", "minmax"] as FlowMode[]) {
        it(`L${level} ${sub} ${mode}: valid flow, solver agrees with brute force`, () => {
          for (let i = 0; i < 15; i++) {
            const p = generateFlowProblem(level, sub, mode);
            const d = p.flow!;
            expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
            expect(isAcyclic(d.net)).toBe(true);
            if (mode === "cap") expect(d.net.arcs.every((a) => a.lo === 0)).toBe(true);
            expect(d.net.arcs.every((a) => Number.isInteger(a.lo) && Number.isInteger(a.hi) && a.hi >= 1 && a.lo <= a.hi)).toBe(true);
            // max flow = brute-force min cut, from the given flow
            const run = maxFlow(d.net, d.flow);
            expect(isFeasibleFlow(d.net, run.flow).ok).toBe(true);
            expect(run.value).toBe(minCutBruteForce(d.net).capacity);
            expect(cutCapacity(d.net, run.sSide).capacity).toBe(run.value);
            for (const aug of run.augmentations) expect(isFeasibleFlow(d.net, augment(aug.before, aug.path)).ok).toBe(true);
            if (sub === "augment") {
              // the question asks for 2 or 3 augmentations in turn, and the labelling procedure really yields that many
              expect(d.rounds === 2 || d.rounds === 3).toBe(true);
              expect(run.augmentations.length).toBeGreaterThanOrEqual(d.rounds!);
              expect(findAugmentingPath(d.net, d.flow)).not.toBeNull();
              expect(allAugmentingPaths(d.net, d.flow).length).toBeGreaterThanOrEqual(1);
            }
          }
        });
      }
});

describe("initial flow", () => {
  it("decomposeFlow splits N0's f0 back into its flow", () => {
    const paths = decomposeFlow(N0, f0);
    const sum: Flow = Object.fromEntries(N0.arcs.map((a) => [a.id, 0]));
    for (const p of paths) for (const id of p.arcs) sum[id] += p.amount;
    expect(sum).toEqual(f0);
  });
  it("flowOfValue builds a feasible flow of the asked value", () => {
    const capNet: FlowNet = { ...N0, arcs: N0.arcs.map((a) => ({ ...a, lo: 0 })) };
    const f = flowOfValue(capNet, 12)!;
    expect(isFeasibleFlow(capNet, f).ok).toBe(true);
    expect(flowValue(capNet, f)).toBe(12);
  });
  for (const level of [1, 2, 3] as const)
    for (const style of ["paths", "find"] as const)
      for (const mode of ["cap", "minmax"] as FlowMode[]) {
        it(`L${level} ${style} ${mode}: answer flow is feasible, paths rebuild it, working ends on a valid check`, () => {
          for (let i = 0; i < 12; i++) {
            const p = generateFlowProblem(level, "initialFlow", mode, undefined, style);
            const d = p.flow!;
            expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
            const sum: Flow = Object.fromEntries(d.net.arcs.map((a) => [a.id, 0]));
            for (const pt of d.paths!) for (const id of pt.arcs) sum[id] += pt.amount;
            expect(sum).toEqual(d.flow);
            if (style === "paths" && level === 1) expect(d.paths!.length).toBe(2);
            if (level > 1) expect(d.paths!.some((pt) => pt.arcs.length >= 3), "uses a route through a cross arc").toBe(true);
            if (style === "find" && mode === "cap") expect(flowValue(d.net, d.flow)).toBe(d.target);
            if (style === "find" && mode === "minmax") expect(d.net.arcs.filter((a) => a.lo > 0).length).toBeGreaterThanOrEqual(2);
            const steps = solveFlowProblem(p);
            expect(steps.length).toBeGreaterThan(3);
            expect(steps[steps.length - 1].caption).not.toContain("(!)");
            expect(steps[steps.length - 2].caption).not.toContain("(!)");
          }
        });
      }
});

describe("Find a flow close to the maximum (the default)", () => {
  for (const mode of ["cap", "minmax"] as FlowMode[])
    for (const level of [1, 2, 3] as const)
      it(`L${level} ${mode}: the value is 1–3 below the true maximum, the flow is feasible and uses most of the network`, () => {
        for (let i = 0; i < 25; i++) {
          const p = generateFlowProblem(level, "initialFlow", mode, undefined, "find");
          const d = p.flow!;
          const start = mode === "cap" ? Object.fromEntries(d.net.arcs.map((a) => [a.id, 0])) : buildFlowByPaths(d.net)!.flow;
          const mx = maxFlow(d.net, start).value;
          expect(d.target).toBeDefined();
          expect(mx - d.target!).toBeGreaterThanOrEqual(1);
          expect(mx - d.target!).toBeLessThanOrEqual(3);
          expect(p.prompt).toContain(`value ${d.target}`);
          expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
          expect(flowValue(d.net, d.flow)).toBe(d.target);
          const used = d.net.arcs.filter((a) => d.flow[a.id] > 0).length;
          expect(used / d.net.arcs.length).toBeGreaterThanOrEqual(0.5);
        }
      });
});

describe("Find a flow of a set value on a min/max network", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: the prompt names the value, the answer is feasible and has exactly that value`, () => {
      let withTarget = 0;
      for (let i = 0; i < 25; i++) {
        const p = generateFlowProblem(level, "initialFlow", "minmax", undefined, "find", { target: "value" });
        const d = p.flow!;
        expect(d.target).toBeDefined();
        withTarget++;
        expect(p.prompt).toContain(`value ${d.target}`);
        expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
        expect(flowValue(d.net, d.flow)).toBe(d.target);
        const steps = solveFlowProblem(p);
        expect(steps.some((s) => s.caption.includes("still needed") || s.caption.includes("reached"))).toBe(true);
        expect(steps[steps.length - 1].caption).toContain(`of value ${d.target}`);
      }
      expect(withTarget).toBe(25);
    });
  it("'any' still asks for just a feasible flow", () => {
    const p = generateFlowProblem(2, "initialFlow", "minmax", undefined, "find", { target: "any" });
    expect(p.flow!.target).toBeUndefined();
    expect(p.prompt).not.toContain("of value");
  });
});

describe("Node capacities (split vertices)", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: the split network carries the question's flow, the restriction binds, and the working agrees with brute force`, () => {
      for (let i = 0; i < 15; i++) {
        const p = generateFlowProblem(level, "nodeCap", "cap");
        const d = p.flow!;
        const sp = d.split!;
        const ids = Object.keys(d.nodeCaps!);
        expect(ids.length).toBeGreaterThanOrEqual(1);
        expect(ids.length).toBeLessThanOrEqual(level === 1 ? 1 : 2);
        // splitting adds exactly one vertex and one arc per restricted vertex
        expect(sp.net.nodes.length).toBe(d.net.nodes.length + ids.length);
        expect(sp.net.arcs.length).toBe(d.net.arcs.length + ids.length);
        expect(isFeasibleFlow(sp.net, sp.flow).ok).toBe(true);
        expect(flowValue(sp.net, sp.flow)).toBe(flowValue(d.net, d.flow));
        for (const id of ids) {
          expect(sp.net.arcs.find((a) => a.id === sp.nodeArc[id])!.hi).toBe(d.nodeCaps![id]);
          // nothing arrives at the second half or leaves the first half except through the new arc
          expect(sp.net.arcs.filter((a) => a.to === sp.outNode[id]).map((a) => a.id)).toEqual([sp.nodeArc[id]]);
          expect(sp.net.arcs.filter((a) => a.from === sp.inNode[id]).map((a) => a.id)).toEqual([sp.nodeArc[id]]);
        }
        const run = maxFlow(sp.net, sp.flow);
        expect(run.value).toBe(minCutBruteForce(sp.net).capacity);
        expect(run.value).toBeLessThan(maxFlow(d.net, d.flow).value);
        expect(p.answer.value).toBe(run.value);
        expect(p.prompt).toContain("maximum throughput");
        const steps = solveFlowProblem(p);
        expect(steps.length).toBeGreaterThan(6);
        expect(steps.slice(1).every((st) => st.flowView?.net === sp.net)).toBe(true);
        expect(steps[steps.length - 1].caption).toContain(String(run.value));
      }
    });
});

describe("Supersource / supersink", () => {
  for (const level of [1, 2, 3] as const)
    for (const shape of ["sources", "sinks", "both"] as const)
      if (!(level === 1 && shape === "both")) // 5-vertex networks cannot have several sources AND several sinks
      it(`L${level} ${shape}: the question drops the super vertices; the working agrees with brute force`, () => {
        for (let i = 0; i < 12; i++) {
          const p = generateFlowProblem(level, "superST", "cap", undefined, undefined, { shape });
          const d = p.flow!;
          const sp = d.superST!;
          const srcs = Object.keys(sp.sources), snks = Object.keys(sp.sinks);
          expect(sp.removeS).toBe(shape !== "sinks");
          expect(sp.removeT).toBe(shape !== "sources");
          if (sp.removeS) { expect(srcs.length).toBeGreaterThanOrEqual(2); expect(sp.question.nodes.some((n) => n.id === "S")).toBe(false); }
          if (sp.removeT) { expect(snks.length).toBeGreaterThanOrEqual(2); expect(sp.question.nodes.some((n) => n.id === "T")).toBe(false); }
          // sources have nothing flowing in, sinks nothing flowing out, and no vertex is both
          for (const v of srcs) expect(sp.question.arcs.some((a) => a.to === v)).toBe(false);
          for (const v of snks) expect(sp.question.arcs.some((a) => a.from === v)).toBe(false);
          expect(srcs.filter((v) => snks.includes(v))).toEqual([]);
          // the supply / demand is the capacity of the arc the working adds
          for (const v of srcs) expect(d.net.arcs.find((a) => a.id === "S" + v)!.hi).toBe(sp.sources[v]);
          for (const v of snks) expect(d.net.arcs.find((a) => a.id === v + "T")!.hi).toBe(sp.sinks[v]);
          expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
          const run = maxFlow(d.net, d.flow);
          expect(run.value).toBe(minCutBruteForce(d.net).capacity);
          expect(run.value).toBeGreaterThan(flowValue(d.net, d.flow));
          expect(p.answer.value).toBe(run.value);
          const steps = solveFlowProblem(p);
          expect(steps[0].flowView?.net).toBe(sp.question);
          expect(steps[1].flowView?.focus?.slice().sort()).toEqual(sp.superArcs.slice().sort());
          expect(steps[steps.length - 1].caption).toContain(String(run.value));
          expect(questionView(p).net).toBe(sp.question);
        }
      });
});

describe("Cut values draw the cut at every level", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: the question view carries the cut`, () => {
      const p = generateFlowProblem(level, "cutValue", "cap");
      expect(p.flow!.showCutLine).toBe(true);
      expect(questionView(p).sSide).toEqual(p.flow!.sSide);
    });
});

describe("the dashed cut line", () => {
  for (const t of [...FLOW_TEMPLATES, ...EXAM_TEMPLATES]) {
    it(`${t.id}: a drawable cut is ONE line crossing exactly its arcs once, with ticks on them`, () => {
      const net: FlowNet = { nodes: t.nodes, arcs: t.arcs.map((a) => ({ id: a.id, from: a.from, to: a.to, lo: 1, hi: 2 })) };
      const byId = Object.fromEntries(t.nodes.map((n) => [n.id, n]));
      let drawable = 0;
      let withBack = 0;
      let proper = 0;
      for (const sSide of allCuts(net)) {
        const r = cutCap(net, sSide);
        const ids = [...r.forward, ...r.backward].map((a) => a.id);
        const g = cutGeometry(net, sSide, ids);
        if (sSide.length >= 2 && net.nodes.length - sSide.length >= 2) proper++;
        if (!g) continue;
        if (sSide.length >= 2 && net.nodes.length - sSide.length >= 2) {
          drawable++;
          if (r.backward.length > 0) withBack++;
        }
        expect(g.paths.length).toBe(1);
        for (const a of [...r.forward, ...r.backward]) {
          const tk = g.ticks[a.id];
          const p = byId[a.from], q = byId[a.to];
          const cross = (q.x - p.x) * (tk.y - p.y) - (q.y - p.y) * (tk.x - p.x);
          const dot = (tk.x - p.x) * (q.x - p.x) + (tk.y - p.y) * (q.y - p.y);
          expect(Math.abs(cross) / Math.hypot(q.x - p.x, q.y - p.y)).toBeLessThan(0.5);
          expect(dot).toBeGreaterThan(0);
          expect(dot).toBeLessThan((q.x - p.x) ** 2 + (q.y - p.y) ** 2);
        }
      }
      void withBack;
      expect(drawable).toBeGreaterThanOrEqual(Math.min(3, proper));
    }, 120_000); // the exam-sized networks have 256 cuts to draw
  }
});

describe("the question selectors", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: "Include a backward step" puts a backward step in augment and max-flow working`, () => {
      for (let i = 0; i < 8; i++) {
        const a = generateFlowProblem(level, "augment", "minmax", undefined, "paths", { backSteps: true }).flow!;
        expect(maxFlow(a.net, a.flow).augmentations.slice(0, a.rounds!).some((x) => x.path.steps.some((s) => s.dir === "back"))).toBe(true);
        const m = generateFlowProblem(level, "maxFlow", "minmax", undefined, "paths", { backSteps: true }).flow!;
        expect(maxFlow(m.net, m.flow).augmentations.some((x) => x.path.steps.some((s) => s.dir === "back"))).toBe(true);
      }
    });
  it("Include a backward arc: every cut has an arc coming back across it", () => {
    for (let i = 0; i < 12; i++) {
      const d = generateFlowProblem(2, "cutValue", "minmax", undefined, "paths", { cuts: "backward" }).flow!;
      expect(cutCap(d.net, d.sSide!).backward.length).toBeGreaterThan(0);
    }
  });
  it("Forward arcs only: every cut has no backward arc", () => {
    for (let i = 0; i < 12; i++) {
      const d = generateFlowProblem(2, "cutValue", "minmax", undefined, "paths", { cuts: "forward" }).flow!;
      expect(cutCap(d.net, d.sSide!).backward.length).toBe(0);
    }
  });
  it("Levels are graph size: the vertex count grows with the level", () => {
    const sizes = (lv: 1 | 2 | 3) => new Set(Array.from({ length: 25 }, () => generateFlowProblem(lv, "potentials", "cap").flow!.net.nodes.length));
    expect([...sizes(1)].every((n) => n >= 4 && n <= 5)).toBe(true);
    expect([...sizes(2)].every((n) => n >= 6 && n <= 7)).toBe(true);
    expect([...sizes(3)]).toEqual([8]);
  });
  it("Some reversed: a reversed question still has a feasible flow, stays acyclic and has some arc against the template", () => {
    let flipped = 0;
    for (let i = 0; i < 40; i++) {
      const d = generateFlowProblem(2, "potentials", "cap", undefined, "paths", { arcs: "reversed" }).flow!;
      expect(isAcyclic(d.net)).toBe(true);
      expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
      const tpl = FLOW_TEMPLATES.find((t) => t.id === d.templateId)!;
      if (d.net.arcs.some((a) => !tpl.arcs.some((t) => t.from === a.from && t.to === a.to))) flipped++;
    }
    expect(flipped).toBeGreaterThan(0);
  });
  it("Hexagon hub: the centre vertex always has an arc in and an arc out, and the variants differ", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      const d = generateFlowProblem(2, "potentials", "cap", "hexagon", "paths", { arcs: "reversed" }).flow!;
      if (d.templateId !== "hexagon") continue;
      expect(d.net.arcs.some((a) => a.to === "C")).toBe(true);
      expect(d.net.arcs.some((a) => a.from === "C")).toBe(true);
      seen.add(d.net.arcs.map((a) => a.id).sort().join(","));
    }
    expect(seen.size).toBeGreaterThan(8);
  });
});

describe("minimums are real, not a string of zeros", () => {
  for (const sub of ["potentials", "cutValue", "augment", "maxFlow"] as const)
    it(`${sub} (min and max): at most about one arc in seven has a minimum of 0, and no arc is unused`, () => {
      for (const level of [1, 2, 3] as const)
        for (let i = 0; i < 12; i++) {
          const d = generateFlowProblem(level, sub, "minmax").flow!;
          const zeros = d.net.arcs.filter((a) => a.lo === 0).length;
          expect(zeros, `${d.templateId} ${d.net.arcs.map((a) => a.id + ":" + a.lo).join(" ")}`).toBeLessThanOrEqual(Math.max(1, Math.floor(d.net.arcs.length * 0.15)));
          expect(d.net.arcs.every((a) => d.flow[a.id] > 0)).toBe(true);
        }
    });
});

describe("missing flow and flow from potentials", () => {
  for (const level of [1, 2, 3] as const)
    for (const mode of ["cap", "minmax"] as FlowMode[])
      it(`L${level} ${mode} missing flow: 1–2 arcs left out, every one found by flow in = flow out, in order`, () => {
        for (let i = 0; i < 15; i++) {
          const p = generateFlowProblem(level, "missingFlow", mode);
          const d = p.flow!;
          expect(d.missing!.length).toBeGreaterThanOrEqual(1);
          expect(d.missing!.length).toBeLessThanOrEqual(level === 1 ? 1 : 2);
          const order = peelMissing(d.net, d.missing!);
          expect(order, "solvable").not.toBeNull();
          // at each stage the vertex really has exactly one unknown arc and conservation gives the true value
          const unknown = new Set(d.missing!);
          for (const { arc, vertex } of order!) {
            const inc = d.net.arcs.filter((a) => (a.from === vertex || a.to === vertex));
            expect(inc.filter((a) => unknown.has(a.id)).length).toBe(1);
            const inn = inc.filter((a) => a.to === vertex).reduce((t, a) => t + (unknown.has(a.id) && a.id !== arc ? 0 : d.flow[a.id]), 0);
            const out = inc.filter((a) => a.from === vertex).reduce((t, a) => t + (unknown.has(a.id) && a.id !== arc ? 0 : d.flow[a.id]), 0);
            expect(inn).toBe(out);
            unknown.delete(arc);
          }
          const steps = solveFlowProblem(p);
          expect(steps.length).toBe(order!.length + 2);
          expect(steps[steps.length - 1].flowView!.flow).toEqual(d.flow);
        }
      });
  it("flow from potentials: the working ends with every flow found, equal to the question's flow", () => {
    for (const mode of ["cap", "minmax"] as FlowMode[])
      for (let i = 0; i < 10; i++) {
        const p = generateFlowProblem(2, "potentials", mode);
        const steps = solveFlowProblem(p);
        const last = steps[steps.length - 1].flowView!;
        expect(last.flow).toEqual(p.flow!.flow);
        expect(steps[0].flowView!.potentials).toBeTruthy();
        expect(steps[0].flowView!.flow).toBeUndefined(); // the question does not show the flows
      }
  });
});

describe("wording regressions found by the audit", () => {
  it("missing flow never prints a tautology like 'x = 5 = 5'", () => {
    for (let i = 0; i < 60; i++) for (const lv of [1, 2, 3] as const) {
      const steps = solveFlowProblem(generateFlowProblem(lv, "missingFlow", i % 2 ? "cap" : "minmax"));
      for (const s of steps) expect(s.caption).not.toMatch(/\b([xyz]) = (\d+) = \2\b/);
    }
  });
  it("capacity-only working never mentions a minimum", () => {
    for (const sub of ["augment", "maxFlow", "potentials", "cutValue", "missingFlow", "initialFlow"] as const)
      for (const lv of [1, 2, 3] as const)
        for (let i = 0; i < 8; i++) {
          const p = generateFlowProblem(lv, sub, "cap");
          for (const s of solveFlowProblem(p)) expect(s.caption, `${sub} L${lv}`).not.toMatch(/(?<!no )minimums?(?! cut)/i);
        }
  });
  it("the potentials prompt names potential increase and decrease", () => {
    for (const mode of ["cap", "minmax"] as FlowMode[]) {
      const p = generateFlowProblem(2, "potentials", mode);
      expect(p.prompt).toMatch(/potential increase/);
      expect(p.prompt).toMatch(/potential decrease/);
    }
  });
  it("min/max cuts never have a backward arc with minimum 0 (a pointless '− 0')", () => {
    for (let i = 0; i < 40; i++) {
      const d = generateFlowProblem(2, "cutValue", "minmax", undefined, "paths", { cuts: "backward" }).flow!;
      expect(cutCap(d.net, d.sSide!).backward.every((a) => a.lo > 0)).toBe(true);
    }
  });
});

describe("Augment flow working: potentials are labelled once, then only updated", () => {
  for (const mode of ["cap", "minmax"] as FlowMode[])
    for (const level of [1, 2, 3] as const)
      it(`L${level} ${mode}: one labelling beat, then find (with its smallest potential) / update per augmentation, each starting from the last update`, () => {
        for (let i = 0; i < 12; i++) {
          const p = generateFlowProblem(level, "augment", mode);
          const d = p.flow!;
          const steps = solveFlowProblem(p);
          const run = maxFlow(d.net, d.flow);
          const rounds = run.augmentations.slice(0, d.rounds!);
          expect(steps.length).toBe(1 + 2 * rounds.length + 1);
          // the formula appears once only
          expect(steps.filter((s) => /potential increase =/.test(s.caption)).length).toBe(1);
          expect(steps[0].flowView!.potentials).toEqual(Object.fromEntries(d.net.arcs.map((a) => [a.id, { fwd: a.hi - d.flow[a.id], bwd: d.flow[a.id] - a.lo }])));
          rounds.forEach((r, k) => {
            const [find, update] = steps.slice(1 + 2 * k, 3 + 2 * k);
            // the path beat reads potentials off the diagram: no recalculation
            expect(find.caption).not.toMatch(/ − /);
            expect(find.flowView!.potentials).toEqual(Object.fromEntries(d.net.arcs.map((a) => [a.id, { fwd: a.hi - r.before[a.id], bwd: r.before[a.id] - a.lo }])));
            expect(find.caption).toContain(`smallest = ${r.path.bottleneck}`);
            // the update beat draws the NEW potentials, which are the next round's starting point
            expect(update.flowView!.potentials).toEqual(Object.fromEntries(d.net.arcs.map((a) => [a.id, { fwd: a.hi - r.after[a.id], bwd: r.after[a.id] - a.lo }])));
            expect(update.runningTotal).toBe(flowValue(d.net, r.after));
          });
          expect(steps[steps.length - 1].flowView!.flow).toEqual(rounds[rounds.length - 1].after);
          expect(steps[steps.length - 1].runningTotal).toBe(p.answer.value);
        }
      });
});

describe("AS: Max flow = min cut", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: a maximal flow is shown and the cut equals it`, () => {
      for (let i = 0; i < 25; i++) {
        const p = generateFlowProblem(level, "maxCut", "cap");
        const d = p.flow!;
        expect(d.mode).toBe("cap");
        expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
        const value = flowValue(d.net, d.flow);
        // the flow shown really is maximal (no augmenting path), and the cut proves it
        expect(maxFlow(d.net, d.flow).augmentations.length).toBe(0);
        expect(minCutBruteForce(d.net).capacity).toBe(value);
        const cut = cutCap(d.net, d.sSide!);
        expect(cut.capacity).toBe(value);
        expect(d.sSide).toContain("S");
        expect(d.sSide).not.toContain("T");
        // every arc across the cut forward is full, every arc coming back is empty
        for (const a of cut.forward) expect(d.flow[a.id]).toBe(a.hi);
        for (const a of cut.backward) expect(d.flow[a.id]).toBe(0);
        expect(p.answer.value).toBe(value);
        const steps = solveFlowProblem(p);
        expect(steps[steps.length - 1].caption).toContain(String(value));
        expect(steps[steps.length - 1].runningTotal).toBe(value);
        // the question shows the flow and no cut line
        expect(questionView(p).flow).toEqual(d.flow);
      }
    });
});

describe("AS: Supersource / supersink (no augmentation)", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: add the super vertices and give the added capacities`, () => {
      for (let i = 0; i < 20; i++) {
        const p = generateFlowProblem(level, "superST", "cap", undefined, undefined, { course: "as" });
        const d = p.flow!;
        const sp = d.superST!;
        expect(d.course).toBe("as");
        expect(questionView(p).flow).toBeUndefined(); // no flow is shown in AS
        const steps = solveFlowProblem(p);
        expect(steps.length).toBe(2);
        expect(steps.every((s) => s.runningTotal === undefined && s.flowView?.flow === undefined)).toBe(true);
        for (const id of sp.superArcs) expect(steps[steps.length - 1].caption).toContain(String(d.net.arcs.find((a) => a.id === id)!.hi));
        expect(p.prompt).not.toMatch(/augment/i);
      }
    });
});

describe("AS: Max flow by inspection", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: routes alone reach the maximum, and a cut of the same value proves it`, () => {
      for (let i = 0; i < 25; i++) {
        const p = generateFlowProblem(level, "maxInspect", "cap", undefined, undefined, { course: "as" });
        const d = p.flow!;
        const value = flowValue(d.net, d.flow);
        expect(d.course).toBe("as");
        expect(isFeasibleFlow(d.net, d.flow).ok).toBe(true);
        // the routes add up to the flow, and the flow is maximal (no augmenting path of any kind)
        const sum: Record<string, number> = Object.fromEntries(d.net.arcs.map((a) => [a.id, 0]));
        for (const r of d.paths!) for (const id of r.arcs) sum[id] += r.amount;
        expect(sum).toEqual(d.flow);
        expect(maxFlow(d.net, d.flow).augmentations.length).toBe(0);
        expect(minCutBruteForce(d.net).capacity).toBe(value);
        expect(cutCap(d.net, d.sSide!).capacity).toBe(value);
        expect(p.answer.value).toBe(value);
        expect(questionView(p)).toEqual({}); // capacities only
        const steps = solveFlowProblem(p);
        expect(steps[steps.length - 1].caption).toContain(String(value));
        expect(steps.some((s) => /come back|back/i.test(s.caption))).toBe(false);
        // each route sends exactly what its tightest arc has left
        expect(steps.length).toBe(d.paths!.length + 4);
      }
    });
});

describe("AS: Table of cuts", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: every listed cut is valued, and the smallest bounds the maximum flow`, () => {
      for (let i = 0; i < 20; i++) {
        const p = generateFlowProblem(level, "cutTable", "cap", undefined, undefined, { course: "as" });
        const d = p.flow!;
        const cuts = d.cuts!;
        expect(cuts.length).toBe(level === 1 ? allCuts(d.net).length : 6);
        if (level === 1) { expect(d.cutsAll).toBe(true); expect(cuts.length).toBeGreaterThanOrEqual(4); expect(cuts.length).toBeLessThanOrEqual(8); }
        for (const c of cuts) { expect(c).toContain("S"); expect(c).not.toContain("T"); }
        const caps = cuts.map((c) => cutCap(d.net, c).capacity);
        const best = Math.min(...caps);
        expect(p.answer.value).toBe(best);
        expect(d.sSide).toEqual(cuts[caps.indexOf(best)]);
        // never below the true maximum flow, and equal to it when every cut is listed
        const mx = maxFlow(d.net, d.flow).value;
        expect(best).toBeGreaterThanOrEqual(mx);
        if (level === 1) expect(best).toBe(mx);
        const steps = solveFlowProblem(p);
        expect(steps.length).toBe(cuts.length + 2);
        expect(steps[steps.length - 1].caption).toContain(String(best));
        expect(steps[steps.length - 1].list!.items.length).toBe(cuts.length);
        expect(questionView(p)).toEqual({});
        // every listed cut appears in the prompt
        expect(p.prompt.match(/\d\. \{/g)!.length).toBe(cuts.length);
      }
    });
});

describe("AS: Cut values — only arcs from the S side to the T side are counted", () => {
  for (const level of [1, 2, 3] as const)
    it(`L${level}: no step mentions an arc coming back, and nothing is subtracted`, () => {
      for (let i = 0; i < 30; i++) {
        const p = generateFlowProblem(level, "cutValue", "cap", undefined, undefined, { course: "as" });
        const d = p.flow!;
        expect(d.course).toBe("as");
        const r = cutCap(d.net, d.sSide!);
        expect(p.answer.value).toBe(r.capacity);
        const steps = solveFlowProblem(p);
        expect(steps.length).toBe(3);
        expect(steps.every((s) => !/back|subtract|come/i.test(s.caption))).toBe(true);
        expect(steps.every((s) => s.flowView?.cutBackSilent === true)).toBe(true);
        expect(steps[steps.length - 1].caption).toContain(String(r.capacity));
      }
    });
});

it("keeps italic junction letters off directed arcs and their labels across flow templates", () => {
  for (const template of [...FLOW_TEMPLATES, ...SUPER_TEMPLATES, ...EXAM_TEMPLATES, ...EXAM_SUPER_TEMPLATES]) {
    const net = { nodes: template.nodes, arcs: template.arcs.map(a => ({ ...a, lo: 1, hi: 12 })) };
    const layout = layoutNetwork(net, Object.fromEntries(net.arcs.map(a => [a.id, a])), "minmax");
    const letters = flowLetters(net, layout);
    for (const n of net.nodes) {
      const letter = letters.get(n.id)!;
      const offset = Math.hypot(letter.c.x - n.x, letter.c.y - n.y);
      expect(Math.round(offset)).toBeGreaterThanOrEqual(20);
      expect(Math.round(offset)).toBeLessThanOrEqual(32);
      for (const g of layout.values()) {
        const line = { k: "seg" as const, a: g.at(0), b: g.at(1), w: 1.8 };
        const gap = Math.min(...[line, ...g.shapes].map(s => dist(letter, s)));
        expect(gap, template.id + " " + n.id).toBeGreaterThan(0);
      }
    }
  }
});
