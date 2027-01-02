import { TAKEAWAYS, TERMS } from "../shared/revision/topic/DB.terms";
import { describe, it, expect } from "vitest";
import katex from "katex";
import topic from "../shared/revision/topic/DB";
import { WORKED } from "../shared/revision/topic/networkWorked";
import { ARCS, WEIGHTS, arcOf, network } from "../shared/revision/topic/exampleNetwork";

// everything here is worked out by brute force, independently of the pages
const NODES = network().nodes.map(n => n.id);
const sum = (arcs: string[], w: Record<string, number> = WEIGHTS) => arcs.reduce((a, e) => a + w[e], 0);
const total = sum(ARCS);
const subsets = (arcs: string[]): string[][] => arcs.reduce<string[][]>((all, a) => all.concat(all.map(s => [...s, a])), [[]]);
const joins = (arcs: string[], nodes: string[]) => {
  const seen = new Set([nodes[0]]);
  for (let i = 0; i < nodes.length; i++) for (const a of arcs) if (seen.has(a[0]) || seen.has(a[1])) { seen.add(a[0]); seen.add(a[1]); }
  return nodes.every(n => seen.has(n));
};
/** the least total of a spanning tree on these nodes, among the arcs allowed */
const mst = (nodes = NODES, arcs = ARCS, w: Record<string, number> = WEIGHTS, must: string[] = []) => Math.min(...subsets(arcs.filter(a => nodes.includes(a[0]) && nodes.includes(a[1])))
  .filter(s => s.length === nodes.length - 1 && must.every(m => s.includes(m)) && joins(s, nodes)).map(s => sum(s, w)));
const dist: Record<string, number> = {};
const d = (a: string, b: string): number => a === b ? 0 : dist[arcOf(a, b)] ?? Infinity;
Object.assign(dist, WEIGHTS);
for (const k of NODES) for (const i of NODES) for (const j of NODES) if (i !== j && d(i, k) + d(k, j) < d(i, j)) dist[arcOf(i, j)] = d(i, k) + d(k, j);
const orders = (list: string[]): string[][] => list.length < 2 ? [list] : list.flatMap(x => orders(list.filter(y => y !== x)).map(rest => [x, ...rest]));
const tours = orders(NODES.slice(1)).map(o => { const t = ["A", ...o, "A"]; return t.slice(1).reduce((a, n, i) => a + d(t[i], n), 0); });
const lower = (gone: string) => mst(NODES.filter(n => n !== gone)) + sum(ARCS.filter(a => a.includes(gone)).sort((a, b) => WEIGHTS[a] - WEIGHTS[b]).slice(0, 2));
const nearest = (start: string) => {
  let at = start, length = 0;
  const left = new Set(NODES.filter(n => n !== start));
  while (left.size) { const next = [...left].sort((a, b) => d(at, a) - d(at, b))[0]; length += d(at, next); left.delete(next); at = next; }
  return length + d(at, start);
};

const bigs = (id: string, tab: string) => WORKED[id].find(c => c.tab === tab)!.steps.map(s => s.big).filter(Boolean) as string[];
const routes = Object.values(WORKED).flat().flatMap(c => c.steps).filter(s => s.route).map(s => s.route!);

describe("Networks topic overview", () => {
  it("has nine areas whose maths renders, each with a worked page", () => {
    expect(topic.areas).toHaveLength(9);
    expect(Object.keys(WORKED).sort()).toEqual(topic.areas.map(a => a.id).sort());
    for (const area of topic.areas) {
      for (const col of area.cols) for (const line of col.split("\n")) {
        expect(".#=>+!").toContain(line[0]);
        line.split("$").forEach((part, i) => { if (i % 2) expect(() => katex.renderToString(part, { throwOnError: true })).not.toThrow(); });
      }
    }
  });

  it("traces only along roads, adding as the text says", () => {
    for (const route of routes) [...route].slice(1).forEach((node, i) => expect(ARCS).toContain(arcOf(route[i], node)));
  });

  it("every arc a picture shows exists", () => {
    for (const c of Object.values(WORKED).flat()) for (const s of c.steps) for (const p of [s.picture, ...(s.choices ?? []).map(x => x.picture)]) {
      for (const a of [...(p?.chosen ?? []), ...(p?.looking ?? []), ...(p?.out ?? []), ...(p?.added ?? []), ...(p?.copies ?? [])]) {
        expect([...ARCS, ...Object.keys(p!.extra ?? {})]).toContain(a);
      }
    }
  });

  it("spanning trees and changes", () => {
    expect(mst()).toBe(14);
    expect(mst(NODES, ARCS.filter(a => a !== "AB"))).toBe(14);
    expect(mst(NODES, ARCS.filter(a => a !== "BD"))).toBe(15);
    expect(mst(NODES, [...ARCS, "BE"], { ...WEIGHTS, BE: 3 })).toBe(12);
    expect(mst(NODES, ARCS, WEIGHTS, ["CE"])).toBe(16);
    const leafD = Math.min(...ARCS.filter(a => a.includes("D")).map(a => mst(NODES.filter(n => n !== "D")) + WEIGHTS[a]));
    expect(leafD).toBe(16);
    expect(total - mst()).toBe(25);
  });

  it("route inspection", () => {
    // the shortest walk using every road: repeat the cheapest set of roads that leaves the wanted nodes odd
    const walk = (odd: (o: string) => boolean) => total + Math.min(...subsets(ARCS).filter(copies => {
      const left = NODES.filter(n => [...ARCS, ...copies].filter(a => a.includes(n)).length % 2).join("");
      return odd(left);
    }).map(c => sum(c)));
    expect(bigs("route-inspection", "Closed route")).toContain(`${total} + 8 = ${walk(o => o === "")}`);
    expect(bigs("route-inspection", "Free start and finish")).toContain(`${total} + 4 = ${walk(o => o.length <= 2)}`);
    expect(bigs("route-inspection", "Given start and finish")).toContain(`${total} + 5 = ${walk(o => o === "AE")}`);
    for (const [route, length] of [["ABACBDEDCEA", 47], ["DBABCAECDE", 43], ["ABDBCAEDCE", 44]] as const) {
      const used = [...route].slice(1).map((n, i) => arcOf(route[i], n));
      expect(new Set(used).size).toBe(ARCS.length);
      expect(sum(used)).toBe(length);
    }
    for (const s of WORKED["route-inspection"].flatMap(c => c.steps)) for (const c of s.choices ?? []) {
      expect(Number(c.value.split("=").pop())).toBe(sum(c.picture.copies!));
    }
  });

  it("tours and bounds", () => {
    expect(tours).toHaveLength(24);
    expect(Math.min(...tours)).toBe(22);
    expect(nearest("A")).toBe(22);
    expect(nearest("D")).toBe(26);
    expect(d("A", "B") + d("B", "E") + d("E", "D") + d("D", "C") + d("C", "A")).toBe(26);
    expect(d("B", "E")).toBe(9);
    expect(d("A", "D")).toBe(9);
    expect([lower("A"), lower("D")]).toEqual([18, 21]);
    expect(Math.max(...NODES.map(lower))).toBe(21);
  });
});

describe("networks terms and takeaways", () => {
  it("has no repeated term or card, and every card belongs to a listed statement", () => {
    const names = TERMS.map((t) => t.term.toLowerCase()), ids = TAKEAWAYS.cards.map((c) => c.id);
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
    expect(ids.filter((n, i) => ids.indexOf(n) !== i)).toEqual([]);
    expect(TAKEAWAYS.cards.filter((c) => !TAKEAWAYS.statements.some((s) => s.code === c.statement))).toEqual([]);
  });

  it("renders every piece of maths", () => {
    const texts = [...TERMS.map((t) => t.meaning), ...TAKEAWAYS.cards.flatMap((c) => [c.front, c.back])];
    for (const text of texts) for (const m of text.matchAll(/\$([^$]+)\$/g)) expect(() => katex.renderToString(m[1], { throwOnError: true })).not.toThrow();
  });
});
