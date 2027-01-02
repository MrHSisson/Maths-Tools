import { describe, expect, it } from "vitest";
import { layoutScene, validateScene } from "../shared/mechanics";
import topic from "../shared/revision/topic/MB";
import { WORKED } from "../shared/revision/topic/momentumWorked";

// a direct collision, solved from momentum and restitution
const collide = (m1: number, u1: number, m2: number, u2: number, e: number) => {
  const p = m1 * u1 + m2 * u2, gap = e * (u1 - u2);
  const v1 = (p - m2 * gap) / (m1 + m2);
  return [v1, v1 + gap];
};
const ke = (m: number, v: number) => 0.5 * m * v * v;

describe("momentum topic numbers", () => {
  it("direct collisions", () => {
    expect(collide(2, 5, 3, 0, 0.5)).toEqual([0.5, 3]);
    expect(collide(2, 5, 3, 0, 1)).toEqual([-1, 4]);
    expect(collide(2, 5, 3, 0, 0)).toEqual([2, 2]);
    const [a, b] = collide(2, 4, 1, -5, 1 / 3);
    expect(a).toBeCloseTo(0); expect(b).toBeCloseTo(3);
    expect((3 * 4 + 2 * -1) / 5).toBe(2);
  });
  it("conditions on e", () => {
    for (const [e, v1, v2] of [[0, 1.2, 1.2], [0.25, 0, 1.5], [0.5, -1.2, 1.8], [1, -3.6, 2.4]]) {
      const [x, y] = collide(1, 6, 4, 0, e);
      expect(x).toBeCloseTo(v1); expect(y).toBeCloseTo(v2);
      expect(4 * y).toBeCloseTo((24 * (1 + e)) / 5);
    }
    expect(1.8 * (2 / 3)).toBeCloseTo(1.2);
  });
  it("impulse, forces and vectors", () => {
    expect((6 * 2 + 4 * 3) / 4).toBe(6);
    expect((-10 * 2 + 4 * 3) / 4).toBe(-2);
    expect([0.5 * 4 - 3, 0.5 * -2 + 5]).toEqual([-1, 4]);
    expect(Math.hypot(-2, 8)).toBeCloseTo(8.25, 2);
    let area = 0;
    for (let t = 0.0005; t < 2; t += 0.001) area += 6 * t * t * 0.001;
    expect(area).toBeCloseTo(16, 3);
    expect(16 / 2 + 1).toBe(9);
    expect((2 * 8) / 2 + 3 * 8 + (1 * 8) / 2).toBe(36);
    expect((1.5 * 4 * 4) / 2 / 0.5).toBe(24);
  });
  it("walls, bouncing and angles", () => {
    expect(2 * 3 - 2 * -6).toBe(18);
    let total = 2, h = 2;
    for (let i = 0; i < 60; i++) { h *= 0.36; total += 2 * h; }
    expect(total).toBeCloseTo(4.25);
    const deg = 180 / Math.PI;
    expect(Math.atan(6 / 8) * deg).toBeCloseTo(36.9, 1);
    expect(Math.atan(3 / 8) * deg).toBeCloseTo(20.6, 1);
    expect(Math.hypot(8, 3)).toBeCloseTo(8.54, 2);
    expect(0.2 * 3 - 0.2 * -6).toBeCloseTo(1.8);
    expect(Math.hypot(6, 3)).toBeCloseTo(6.71, 2);
    expect(Math.tan(30 / deg) / Math.tan(60 / deg)).toBeCloseTo(1 / 3);
  });
  it("energy", () => {
    const after = (e: number) => { const [a, b] = collide(2, 5, 3, 0, e); return ke(2, a) + ke(3, b); };
    expect(ke(2, 5)).toBe(25);
    expect([after(1), after(0.5), after(0)]).toEqual([25, 13.75, 10]);
  });
});

describe("momentum topic pages", () => {
  it("has a worked page for each of nine areas", () => {
    expect(topic.areas).toHaveLength(9);
    for (const area of topic.areas) expect(WORKED[area.id]?.length, area.id).toBeGreaterThan(0);
    expect(Object.keys(WORKED)).toHaveLength(9);
  });
  it("draws every picture soundly, with no label on a line or another label", () => {
    for (const [id, cases] of Object.entries(WORKED)) for (const c of cases) for (const s of c.steps) {
      const scenes = s.choices?.map(x => x.picture) ?? [s.picture];
      for (const scene of scenes) {
        expect(scene, `${id}: ${s.title}`).toBeDefined();
        expect(validateScene(scene!), `${id}: ${s.title}`).toEqual([]);
        const layout = layoutScene(scene!, { showAnswer: false, fontSize: 20 });
        expect([...layout.unplaced, ...layout.clashes], `${id}: ${c.tab}: ${s.title}`).toEqual([]);
      }
    }
  });
});
