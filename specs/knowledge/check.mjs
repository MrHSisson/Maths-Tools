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
