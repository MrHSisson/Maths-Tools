import { expect, it } from "vitest";
import { __problem as trees } from "../tools/Decision/MinimumSpanningTree";
import { __problem as routes } from "../tools/Decision/RouteInspection";
import { __problem as tours } from "../tools/Decision/TravellingSalesperson";
import { validateProblem, referenceOptimalTour } from "../shared/decision/validate";
import { inspectRoute, greedyTrap } from "../shared/decision/routeInspection";
import { generateFromSeed } from "../shared/seededGenerate";

for (const level of [1, 2, 3]) {
  it(`L${level} cycle exchanges and exact contextual weights`, () => {
    for (const setting of ["decimal","cost"]) for (const subTool of ["kruskal","primNetwork","primMatrix"]) {
      expect(validateProblem({...trees,subTools:[{subTool,options:{setting,ties:"alternative"}}]},[level],5)).toEqual([]);
    }
  });
  for (const weights of ["holds","breaks","either"]) {
    it(`L${level} ${weights} deliberate shortest routes`, () => {
      for (const challenge of ["via","pairing"]) for (let seed=1;seed<=4;seed++) {
        const p = generateFromSeed(seed,()=>routes.generate(level,{subTool:"closed",options:{challenge,triangle:weights,setting:"context"}}));
        const r = inspectRoute(p.network!);
        expect(challenge==="pairing" ? greedyTrap(r) : r.repeated.some(path=>path.length>2)).toBe(true);
        expect(routes.solve(p).slice(-1)[0]?.runningTotal).toBe(p.answer.value);
      }
    },20000);
    it(`L${level} ${weights} deliberate tour outcomes`, () => {
      for (let seed=1;seed<=4;seed++) for (const subTool of ["bounds","upper","lower"]) {
        const p = generateFromSeed(seed,()=>tours.generate(level,{subTool,options:{interval:"equal",tour:"suboptimal",deletions:"compare",starts:"two",weights}}));
        const opt = referenceOptimalTour(p.network!);
        if (subTool==="bounds") expect([p.bounds?.lower,p.bounds?.upper]).toEqual([opt,opt]);
        if (subTool==="upper") { expect(p.answer.value).toBeGreaterThan(opt); expect(p.improvement?.total).toBe(opt); }
        if (subTool==="lower") expect(p.compareDeletion).toBeTruthy();
        expect(tours.solve(p).slice(-1)[0]?.runningTotal).toBe(p.answer.value);
      }
    },20000);
  }
}

it("keeps decimal and three-digit weights, letters and order markers inside each drawing", async () => {
  const { networkDrawing } = await import("../shared/decision/networkDrawing");
  const { legibleShape } = await import("../shared/decision/graphBank");
  for (let seed=1; seed<=80; seed++) {
    const options = { setting: seed%2 ? "decimal" : "cost", size: seed%5 ? "level" : "huge" };
    const p = generateFromSeed(seed,()=>trees.generate(1+seed%3,{subTool:"kruskal",options}));
    const net = p.network!;
    expect(legibleShape(net.nodes,net.edges.map(e=>({a:e.from,b:e.to})))).toBe(true);
    const { lines, frame, letters } = networkDrawing(net);
    const labels = [...letters.values(), ...lines.values()];
    for (const point of [...labels,...[...lines.values()].map(l=>l.badge)]) {
      expect(Math.min(point.x-frame.x,frame.x+frame.w-point.x,point.y-frame.y,frame.y+frame.h-point.y)).toBeGreaterThanOrEqual(20);
    }
    for (const [i, a] of labels.entries()) {
      expect(labels.slice(i+1).every(b=>Math.abs(a.x-b.x)>24 || Math.abs(a.y-b.y)>18), "seed "+seed).toBe(true);
    }
  }
});
