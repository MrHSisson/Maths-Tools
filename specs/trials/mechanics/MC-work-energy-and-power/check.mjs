import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// Keep the teacher copy aligned with the local authoring trial. Worked checks are written separately.
const { trial } = await import("./exam.mjs");
const sample = trial("28");
const paper = readFileSync(new URL("./paper.md", import.meta.url), "utf8");
for (const line of sample.split("\n")) {
  if (line.startsWith("MC") || line === "Suggested marking" || !line.trim()) continue;
  assert(paper.includes(line), "Trial paper out of date: " + line);
}
assert.equal([...sample.matchAll(/\[(\d+)\]/g)].reduce((s,m)=>s+Number(m[1]),0),28);
console.log(trial("--check").trim());
