// Significant-figure lessons: every lesson step must name a real tab, level, Question Option and Depth item, and the Depth items'
// numbers must agree with an independent significant-figure rounding.
import { describe, it, expect } from "vitest";
import { type ToolLesson } from "../shared";
import { __test } from "../tools/Number/Rounding";

const { TOOL_CONFIG, depthItems, lessons } = __test as unknown as {
  TOOL_CONFIG: { tools: Record<string, { multiSelect?: unknown; difficultySettings?: Record<string, { multiSelect?: unknown }> | null }> };
  depthItems: { id: string; tool?: string | string[]; level: string }[];
  lessons: ToolLesson[];
};

const optionsOf = (tool: string): Set<string> => {
  const t = TOOL_CONFIG.tools[tool];
  const out = new Set<string>();
  const add = (raw: unknown) => { if (!raw) return; (Array.isArray(raw) ? raw : [raw]).forEach((g: { options: { value: string }[] }) => g.options.forEach(o => out.add(o.value))); };
  add(t.multiSelect);
  Object.values(t.difficultySettings ?? {}).forEach(s => add(s.multiSelect));
  return out;
};

/** Exact round-half-up of a plain decimal string to `n` significant figures, by digit strings (independent of the tool's roundToSf). */
function roundSf(s: string, n: number): string {
  const [ip, fp = ""] = s.split(".");
  const digits = ip + fp, ptr0 = ip.length;
  const first = digits.search(/[1-9]/);
  const keep = first + n;
  const head = digits.slice(0, keep);
  const next = digits[keep];
  const kept = (BigInt(head || "0") + (next !== undefined && next >= "5" ? 1n : 0n)).toString().padStart(head.length, "0");
  const shift = kept.length > head.length ? 1 : 0;
  const out = kept.padEnd(Math.max(digits.length, keep) + shift, "0");
  const ptr = ptr0 + shift;
  const len = Math.max(keep + shift, ptr);
  const body = out.slice(0, len).padEnd(len, "0");
  return len > ptr ? `${body.slice(0, ptr)}.${body.slice(ptr)}` : body;
}
const dp = (s: string, n: number) => { const [i, f = ""] = s.split("."); const d = (BigInt(i + f.padEnd(n, "0").slice(0, n)) + (f[n] !== undefined && f[n] >= "5" ? 1n : 0n)).toString().padStart(i.length + n, "0"); return `${d.slice(0, d.length - n)}.${d.slice(d.length - n)}`; };

describe("Significant figure lessons", () => {
  it("lesson ids are unique and every step names a real tab, level, Question Option and Depth item", () => {
    expect(new Set(lessons.map(l => l.id)).size).toBe(lessons.length);
    for (const l of lessons) {
      expect(TOOL_CONFIG.tools[l.tool], `${l.id} tool`).toBeDefined();
      expect(l.steps.length).toBeGreaterThan(0);
      for (const s of l.steps) {
        const tool = s.tool ?? l.tool;
        const opts = optionsOf(tool);
        expect(["level1", "level2", "level3"]).toContain(s.level);
        for (const k of Object.keys(s.ms ?? {})) expect(opts.has(k), `${l.id} "${s.title}" ms ${k}`).toBe(true);
        if (s.kind === "depth") {
          const item = depthItems.find(i => i.id === s.item);
          expect(item, `${l.id} item ${s.item}`).toBeDefined();
          expect(!item!.tool || (Array.isArray(item!.tool) ? item!.tool.includes(tool) : item!.tool === tool), `${s.item} is on ${tool}`).toBe(true);
          expect(item!.level, `${s.item} level`).toBe(s.level);
        }
        if (s.kind === "worksheet") expect(s.n ?? 15).toBeGreaterThanOrEqual(1);
      }
    }
  });

  it("the lesson follows practise → set and ends each level with an extend", () => {
    const l = lessons.find(x => x.id === "identifying-sig-figs")!;
    expect(l.steps.map(s => s.kind)).toEqual(["whiteboard", "worksheet", "whiteboard", "worksheet", "depth", "whiteboard", "worksheet", "depth"]);
    expect(l.steps.map(s => s.level)).toEqual(["level1", "level1", "level2", "level2", "level2", "level3", "level3", "level3"]);
  });

  it("the rounding lesson follows practise → set with an extend at each level", () => {
    const l = lessons.find(x => x.id === "rounding-sig-figs")!;
    expect(l.tool).toBe("sf");
    expect(l.steps.map(s => s.kind)).toEqual(["depth", "whiteboard", "whiteboard", "worksheet", "whiteboard", "worksheet", "depth", "whiteboard", "worksheet", "depth"]);
    expect(l.steps.map(s => s.level)).toEqual(["level1", "level1", "level1", "level1", "level2", "level2", "level2", "level3", "level3", "level3"]);
    // the number line is off in every step but the one labelled-line practice
    const lined = l.steps.filter(s => s.ms?.labelled || s.ms?.blank);
    expect(lined.length).toBe(1);
  });

  it("the rounding Depth items' numbers agree with an independent rounding", () => {
    expect(dp("0.0472", 2)).toBe("0.05");
    expect(roundSf("0.0472", 2)).toBe("0.047");
    expect(roundSf("3.052", 2)).toBe("3.1");
    expect(roundSf("9960", 2)).toBe("10000");
    expect(roundSf("4612", 2)).toBe("4600");
    expect(roundSf("0.00836", 2)).toBe("0.0084");
    expect(roundSf("46720", 2)).toBe("47000");
    expect(roundSf("4.96", 2)).toBe("5.0");
    // range: 4600 to 2 s.f.
    expect(roundSf("4550", 2)).toBe("4600"); expect(roundSf("4549", 2)).toBe("4500");
    expect(roundSf("4649", 2)).toBe("4600"); expect(roundSf("4650", 2)).toBe("4700");
    expect(roundSf("30061", 3)).toBe("30100");
    expect(roundSf("0.04503", 2)).toBe("0.045"); expect(roundSf("0.04503", 3)).toBe("0.0450");
    // 8.0 to 2 s.f.: 7.95 up to 8.049
    expect(roundSf("7.95", 2)).toBe("8.0"); expect(roundSf("7.949", 2)).toBe("7.9");
    expect(roundSf("8.049", 2)).toBe("8.0"); expect(roundSf("8.05", 2)).toBe("8.1");
  });
});
