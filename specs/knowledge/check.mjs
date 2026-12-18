// Run with node specs/knowledge/check.mjs from the repository root.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";

const root = "specs/knowledge";
const read = path => readFileSync(path, "utf8");
function checkLinks(dir) {
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.isDirectory()) checkLinks(path);
    else if (file.name.endsWith(".md")) {
      for (const [, url] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
        if (!/^https?:/.test(url)) assert(existsSync(join(dirname(path), url.split("#")[0])), path + " → " + url);
      }
    }
  }
}
checkLinks(root);

const mc = join(root, "mechanics/MC-work-energy-and-power");
const styles = new Set([...read("specs/corpus/mechanics-mc-question-styles.md").matchAll(/^\| (S\d+) \|/gm)].map(m => m[1]));
function rows(name) {
  const table = new Map();
  for (const line of read(join(mc, name)).split("\n")) {
    if (!/^\| (C|L1|L2)-/.test(line)) continue;
    const [, id, page, marks, tags, summary, credit] = line.split("|").map(s => s.trim());
    assert(!table.has(id), "Duplicate " + id);
    assert.match(page, /^\d+\*?$/);
    assert.match(marks, /^[1-9]\d*(\+[1-9]\d*)*$/);
    table.set(id, { page, marks, tags, summary, credit });
  }
  return table;
}
const items = rows("index.md");
const chains = rows("chains.md");
assert.equal(items.size, 138);
assert.equal(chains.size, items.size);
for (const [set, count] of Object.entries({ C: 54, L1: 44, L2: 40 })) {
  for (let i = 1; i <= count; i++) {
    const key = set + "-" + i;
    const row = chains.get(key);
    assert(row?.summary && items.has(key), key);
    assert.equal(row.page.endsWith("*"), key === "L2-24", key);
    assert.equal(row.marks.split("+").reduce((s, m) => s + Number(m), 0), Number(items.get(key).marks), key);
    if (set === "C") {
      const totals = row.credit.split(" / ").map(group => {
        const tokens = group.split(" ");
        for (const token of tokens) assert.match(token, /^[MABRE]F?$/, key);
        return tokens.length;
      });
      assert.equal(totals.join("+"), row.marks, key);
    }
    for (const tag of row.tags.split(" ")) assert(styles.has(tag) || ["G", "D", "B", "X"].includes(tag), key + " " + tag);
  }
}
console.log("Knowledge links, MC question IDs, style references and mark splits passed.");

const sets = {
  C1: {"1A":8, "1B":10, "1C":11, "1D":14, MP1:17},
  C5: {"5A":7, "5B":18, "5C":10, "5D":10, MP5:19},
  H5: {"5.1":9, "5.2":13, "5.3":15},
  H8: {"8.1":8, "8.2":10, "8.3":9, "8.4":12},
  O: {"7.1A":15, "7.1B":28, "7.2A":10, "7.2B":14},
};
const expected = new Set();
for (const [book, sections] of Object.entries(sets)) {
  for (const [exercise, count] of Object.entries(sections)) {
    for (let n=1; n<=count; n++) expected.add([book, exercise, n].join("/"));
  }
}
const variants = new Set([...read(join(mc,"question-styles.md")).matchAll(/MC-(Q\d+)\b/g)].map(m=>m[1]));
for (const line of read(join(mc, "exercises.md")).split("\n").slice(1)) {
  if (!line.startsWith("| ") || line.startsWith("| Source ")) continue;
  const [,book,exercise,n,methods] = line.split("|").map(s=>s.trim());
  assert(expected.delete([book, exercise, n].join("/")), line);
  for (const ref of methods.split("+")) {
    assert(styles.has(ref) || variants.has(ref) || ["D","E","X"].includes(ref), line);
  }
}
assert.equal(expected.size, 0, "Unmapped exercises: "+[...expected].join(", "));
console.log("All 267 exercise IDs and practice references resolve.");

// Keep the teacher copy aligned with the local authoring trial. Worked checks are written separately.
const { trial } = await import("./mechanics/MC-work-energy-and-power/exam.mjs");
const sample = trial("28");
const paper = read(join(mc,"paper.md"));
for (const line of sample.split("\n")) {
  if (line.startsWith("MC") || line === "Suggested marking" || !line.trim()) continue;
  assert(paper.includes(line), "Trial paper out of date: " + line);
}
assert.equal([...sample.matchAll(/\[(\d+)\]/g)].reduce((s,m)=>s+Number(m[1]),0),28);
console.log(trial("--check").trim());
