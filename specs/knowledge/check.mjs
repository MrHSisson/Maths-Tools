// Run with node specs/knowledge/check.mjs from the repository root.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import assert from "node:assert/strict";

const root = "specs/knowledge";
const read = path => readFileSync(path, "utf8");
function checkLinks(dir) {
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.isDirectory()) checkLinks(path);
    else if (file.name.endsWith(".md")) {
      for (const [, url] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
        if (/^https?:/.test(url)) continue;
        const target = resolve(dirname(path), url.split("#")[0]);
        assert(existsSync(target), path + " → " + url);
        assert(!target.startsWith(resolve("specs/ideas") + sep), "Keep Layer 3 outside the extraction: " + path);
      }
    }
  }
}
checkLinks(root);

const mc = join(root, "mechanics/MC-work-energy-and-power");
const corpus = read("specs/corpus/mechanics-mc-question-styles.md");
assert(!/^\| ID .*\| Home \|/m.test(corpus), "Keep proposed tool assignments in Layer 3");
const styles = new Set([...corpus.matchAll(/^\| (S\d+) \|/gm)].map(m => m[1]));
const lines = name => read(join(mc, name)).split("\n");
const cells = line => line.split("|").slice(1,-1).map(s => s.trim());
const inventory = new Map();
for (const line of lines("index.md").filter(line => /^\| (C|L1|L2)-/.test(line))) {
  const [key, question, scheme, split] = cells(line);
  assert(!inventory.has(key), key);
  assert.match(question, /^\d+$/);
  assert.match(scheme, /^\d+\*?$/);
  assert.equal(scheme.endsWith("*"), key === "L2-24");
  assert.match(split, /^[1-9]\d*(\+[1-9]\d*)*$/);
  inventory.set(key, {scheme, split});
}
for (const prefix of ["C-", "L1-", "L2-"]) {
  const keys = [...inventory.keys()].filter(k => k.startsWith(prefix));
  assert(keys.length);
  keys.forEach((key, i) => assert.equal(key, prefix + (i+1)));
}
const owners = new Map();
for (const line of lines("specification.md").filter(line => /^\| [DBX] \|/.test(line))) {
  const [flag, ids, clause] = cells(line);
  assert.match(clause, {D:/\bMD[1-6]/, B:/\bMB[1-4]/, X:/\bI\d+/}[flag]);
  for (const key of ids.split(", ")) {
    if (!owners.has(key)) owners.set(key, []);
    assert(!owners.get(key).includes(flag), key);
    owners.get(key).push(flag);
  }
}
// Audited cases where the distinction depends on the resistance law.
const linearSlope = new Set(["C-52", "L1-28", "L1-41", "L1-43", "L2-9", "L2-24", "L2-40"]);
const seen = new Set();
for (const line of lines("chains.md").filter(line => /^\| (C|L1|L2)-/.test(line))) {
  const [key, scheme, split, tags, summary, credit] = cells(line);
  assert(summary && !seen.has(key), key);
  seen.add(key);
  assert.deepEqual({scheme, split}, inventory.get(key), key);
  const refs = tags.split(" ");
  for (const tag of refs) assert(styles.has(tag) || ["G","D","B","X"].includes(tag), line);
  assert.deepEqual(refs.filter(tag => ["D","B","X"].includes(tag)), owners.get(key) ?? [], key);
  if (linearSlope.has(key)) assert(refs.includes("S101"), key + " requires linear drag on a slope");
  if (refs.includes("S95")) assert.match(summary, /\b(time|duration)\b/i, key);
  if (refs.includes("S101")) assert.match(summary, /hill|incline|slope|climb/i, key);
  if (key.startsWith("C-") || credit) {
    const counts = credit.split(" / ").map(group => {
      const tokens = group.split(" ");
      for (const token of tokens) assert.match(token, /^[MABRE]F?$/, key);
      return tokens.length;
    });
    assert.equal(counts.join("+"), split, key);
  }
}
assert.deepEqual(seen, new Set(inventory.keys()));
for (const key of linearSlope) assert(seen.has(key), key);
for (const key of owners.keys()) assert(seen.has(key), key);
const reports = new Set();
for (const line of lines("reports.md").filter(line => /^\| (C|L1|L2)-/.test(line))) {
  const [key, page, finding] = cells(line);
  assert(seen.has(key) && !reports.has(key) && finding, line);
  assert.match(page, /^\d+(–\d+)?$/);
  reports.add(key);
}
const expected = new Set();
for (const line of lines("textbooks.md").filter(line => /^\| (C1|C5|H5|H8|O) \|/.test(line))) {
  const [book, exercise, pages, count] = cells(line);
  assert.match(pages, /^\d+(–\d+)?$/);
  assert.match(count, /^[1-9]\d*$/);
  for (let n=1; n<=Number(count); n++) {
    const id = [book, exercise, n].join("/");
    assert(!expected.has(id), id);
    expected.add(id);
  }
}
const exerciseCount = expected.size;
assert(exerciseCount);
const variants = new Set([...read(join(mc,"question-styles.md")).matchAll(/MC-(Q\d+)\b/g)].map(m=>m[1]));
// Regression examples checked against the printed tasks during the first audit.
const anchors = {
  "C5/5D/5": "S95", "O/7.1B/24": "S42+D", "O/7.1B/25": "S94",
  "O/7.1B/26": "S101", "O/7.2B/8": "S78", "O/7.2B/12": "Q13",
  "H8/8.2/8": "Q13", "H8/8.2/10": "Q14",
};
for (const line of read(join(mc, "exercises.md")).split("\n").slice(1)) {
  if (!line.startsWith("| ") || line.startsWith("| Source ")) continue;
  const [,book,exercise,n,methods] = line.split("|").map(s=>s.trim());
  assert(expected.delete([book, exercise, n].join("/")), line);
  const id = [book,exercise,n].join("/");
  if (anchors[id]) assert.equal(methods, anchors[id], id);
  for (const ref of methods.split("+")) {
    assert(styles.has(ref) || variants.has(ref) || ["D","E","X"].includes(ref), line);
  }
}
assert.equal(expected.size, 0, "Unmapped exercises: "+[...expected].join(", "));
console.log(`Structural checks only: ${seen.size} entries, ${owners.size} shared, ${reports.size} report locators, ${exerciseCount} exercises. No source certification.`);
