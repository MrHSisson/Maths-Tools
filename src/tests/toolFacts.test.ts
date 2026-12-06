import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";
import { TOOLS } from "../admin/facts";

describe("tool facts", () => {
  it("is in step with the code (run `npm run facts` after changing tools or the registry)", () => {
    expect(() => execFileSync("node", ["scripts/toolFacts.mjs", "--check"], { stdio: "pipe" })).not.toThrow();
  });
  it("dashboard pages are in step with the docs they come from (run `npm run facts`)", () => {
    expect(() => execFileSync("node", ["scripts/adminDocs.mjs", "--check"], { stdio: "pipe" })).not.toThrow();
  });
  it("lists every registered tool once with a name, route and shell", () => {
    expect(new Set(TOOLS.map(t => t.id)).size).toBe(TOOLS.length);
    TOOLS.forEach(t => { expect(t.name, t.id).toBeTruthy(); expect(t.path.startsWith("/"), t.id).toBe(true); expect(t.shell, t.id).toBeTruthy(); });
    expect(TOOLS.find(t => t.id === "indices")).toMatchObject({ depth: true, lessons: true, teach: true, shell: "ToolShell" });
  });
  it("classifies every entry so techniques, games and sandboxes never count as whole tools", () => {
    TOOLS.forEach(t => expect(["tool", "sandbox", "game", "generator", "workshop"], t.id).toContain(t.kind));
    TOOLS.filter(t => t.id.startsWith("technique-preview-")).forEach(t => expect(t.kind, t.id).toBe("workshop"));
    expect(TOOLS.find(t => t.id === "indices")?.kind).toBe("tool");
    expect(TOOLS.find(t => t.id === "algebra-tiles")?.kind).toBe("sandbox");
    expect(TOOLS.find(t => t.id === "maths-words-bingo")?.kind).toBe("game");
  });
});
