import { describe, expect, it } from "vitest";
import { DEPTH_ITEMS } from "../tools/Proportion/RatioManipulationDepth";
import { MISCONCEPTIONS } from "../shared/misconceptions";
import { gcd, lcm } from "../shared";
import { solve, specFromInput } from "../tools/Proportion/ratioCombining";

const item = (id: string) => DEPTH_ITEMS.find((i) => i.id === id)!;
const correct = (id: string) => item(id).options!.find((o) => o.correct)!.text;
const joined = (names: string[], givens: [string, string, number, number][]) => solve(specFromInput({ names, givens })).answer.join(" : ");
const ABC = ["A", "B", "C"], ABCD = ["A", "B", "C", "D"];
const combining = DEPTH_ITEMS.filter((i) => i.id.startsWith("cr-"));

describe("Combining Ratios Depth: the numbers", () => {
  it("every item belongs to the tab, every tag is in the vocabulary, and every level has all three purposes", () => {
    expect(combining.length).toBeGreaterThanOrEqual(12);
    for (const i of combining) {
      expect(i.tool).toBe("combiningRatios");
      expect(i.startHere, `${i.id} must not be a Start here (the bank has one per level)`).toBeUndefined();
      for (const o of i.options ?? []) if (o.tag) expect(MISCONCEPTIONS[o.tag], `${i.id}: ${o.tag}`).toBeTruthy();
    }
    for (const level of ["level1", "level2", "level3"]) {
      for (const purpose of ["diagnose", "explain", "extend"]) {
        expect(combining.some((i) => i.level === level && i.purpose === purpose && !i.needs), `${level} ${purpose}`).toBe(true);
      }
    }
  });

  it("3 : 4 and 4 : 7 join to 3 : 4 : 7", () => {
    expect(joined(ABC, [["A", "B", 3, 4], ["B", "C", 4, 7]])).toBe("3 : 4 : 7");
    expect(correct("cr-join")).toBe("$3 : 4 : 7$");
  });

  it("4 : 10 : 7 as B : C : A is 10 : 7 : 4, and the wrong options are A : B : C and C : B : A", () => {
    const [a, b, c] = [4, 10, 7];
    expect(correct("cr-reorder")).toBe(`$${b} : ${c} : ${a}$`);
    expect(item("cr-reorder").options!.map((o) => o.text)).toContain(`$${a} : ${b} : ${c}$`);
    expect(item("cr-reorder").options!.map((o) => o.text)).toContain(`$${c} : ${b} : ${a}$`);
  });

  it("A : C = 2 : 3 and B : C = 5 : 3 share C and give 2 : 5 : 3", () => {
    expect(joined(ABC, [["A", "C", 2, 3], ["B", "C", 5, 3]])).toBe("2 : 5 : 3");
  });

  it("3 : 5 and 10 : 7 give 6 : 10 : 7; adding 5 to each part of 3 : 5 is not an equivalent ratio, and nor is changing only the 5", () => {
    expect(joined(ABC, [["A", "B", 3, 5], ["B", "C", 10, 7]])).toBe("6 : 10 : 7");
    expect(correct("cr-add-gap")).toBe("$6 : 10 : 7$");
    expect(8 * 5).not.toBe(10 * 3);
    expect(6 * 5).toBe(10 * 3);
  });

  it("3 : 4 and 2 : 7: scale B : C by 2, giving 3 : 4 : 14", () => {
    expect(joined(ABC, [["A", "B", 3, 4], ["B", "C", 2, 7]])).toBe("3 : 4 : 14");
    expect([2 * 2, 7 * 2]).toEqual([4, 14]);
  });

  it("B as 2, 4 and 12: scale by 6 and 3, not 2 and not 12", () => {
    expect([12 / 2, 12 / 4]).toEqual([6, 3]);
    expect([2 * 12, 4 * 12]).toEqual([24, 48]);
    expect(joined(ABCD, [["B", "A", 2, 3], ["C", "B", 5, 4], ["B", "D", 12, 7]])).toBe("18 : 12 : 15 : 7");
  });

  it("4 : 6 and 6 : 10 join to 4 : 6 : 10, which divides by 2 to 2 : 3 : 5; 4 : 6 and 6 : 5 join to 4 : 6 : 5 with no common factor", () => {
    expect(joined(ABC, [["A", "B", 4, 6], ["B", "C", 6, 10]])).toBe("2 : 3 : 5");
    expect(correct("cr-simplest")).toBe("$2 : 3 : 5$");
    expect(gcd(gcd(4, 6), 10)).toBe(2);
    expect(joined(ABC, [["A", "B", 4, 6], ["B", "C", 6, 5]])).toBe("4 : 6 : 5");
    expect(gcd(gcd(4, 6), 5)).toBe(1);
  });

  it("3 : 5 and 2 : 7: each ratio's own shared part leaves B as 25 and 4; the lowest common multiple 10 gives 6 : 10 : 35; 20 gives 12 : 20 : 70", () => {
    expect([3 * 5, 5 * 5, 2 * 2, 7 * 2]).toEqual([15, 25, 4, 14]);
    expect(lcm(5, 2)).toBe(10);
    expect(joined(ABC, [["A", "B", 3, 5], ["B", "C", 2, 7]])).toBe("6 : 10 : 35");
    expect([3 * 4, 5 * 4, 2 * 10, 7 * 10]).toEqual([12, 20, 20, 70]);
    expect(gcd(gcd(12, 20), 70)).toBe(2);
    expect(correct("cr-own-factor")).toBe("$B$ is $25$ in one ratio and $4$ in the other");
  });

  it("3 : 4 and 6 : 5: the lowest common multiple of 4 and 6 is 12, giving 9 : 12 : 10; 24 gives 18 : 24 : 20", () => {
    expect(lcm(4, 6)).toBe(12);
    expect(joined(ABC, [["A", "B", 3, 4], ["B", "C", 6, 5]])).toBe("9 : 12 : 10");
    expect([3 * 6, 4 * 6, 6 * 4, 5 * 4]).toEqual([18, 24, 24, 20]);
  });

  it("3 : 4 and 8 : 3 give A : C = 6 : 3, which is 2 : 1; taking A and C straight from the ratios gives 3 : 3", () => {
    const spec = specFromInput({ names: ABC, givens: [["A", "B", 3, 4], ["B", "C", 8, 3]], ask: ["A", "C"] });
    const sol = solve(spec);
    expect(sol.joined).toEqual([6, 8, 3]);
    expect(sol.asked.join(" : ")).toBe("2 : 1");
    expect(correct("cr-leave-out")).toBe("$2 : 1$");
    const texts = item("cr-leave-out").options!.map((o) => o.text);
    expect(texts).toContain("$6 : 3$");
    expect(texts).toContain("$3 : 3$");
    expect(gcd(6, 3)).toBe(3);
  });

  it("4 : 9 : 6 is in simplest form, but A : C = 4 : 6 divides by 2 to 2 : 3", () => {
    expect(gcd(gcd(4, 9), 6)).toBe(1);
    expect(gcd(4, 6)).toBe(2);
    expect([4 / 2, 6 / 2]).toEqual([2, 3]);
    expect(item("cr-ac-simplest").needs).toEqual(["someParts"]);
  });

  it("the chain 2 : 3, 4 : 5, 3 : 7 gives 8 : 12 : 15 : 35, with C : D scaled by 5 after B is made 12", () => {
    expect(joined(ABCD, [["A", "B", 2, 3], ["B", "C", 4, 5], ["C", "D", 3, 7]])).toBe("8 : 12 : 15 : 35");
    expect([2 * 4, 3 * 4, 4 * 3, 5 * 3]).toEqual([8, 12, 12, 15]);
    expect([3 * 5, 7 * 5]).toEqual([15, 35]);
  });
});
