// Run with node specs/knowledge/check.mjs from the repository root.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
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
assert.doesNotMatch(corpus, /\b(?:(?:C|L1|L2)-\d+|Q(?:uestions?)?\s*\d{1,3}|(?:C1|C5|H5|H8|O|Hodder|Cambridge|Oxford)\s+(?:Exercise\s+)?(?:\d+(?:\.\d+|[A-Z])?\s+)?(?:no\.?\s*)?\d+|MP\d+\s+\d+)[a-z]?\b/i, "Keep numbered assignments in the exercise lookup");
const lines = name => read(join(mc, name)).split("\n");
const cells = line => line.split("|").slice(1,-1).map(s => s.trim());
const variants = new Set([...read(join(mc,"question-styles.md")).matchAll(/MC-(Q\d+)\b/g)].map(m=>m[1]));
const rules = new Set([...read(join(mc,"mathematics.md")).matchAll(/^## MC-(K\d+) /gm)].map(m=>m[1]));
const digest = text => createHash("sha256").update(text).digest("hex");
const credits = [], mappings = [], observations = [], exercises = [];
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
  const fields = cells(line);
  const status = fields.pop();
  const [key, scheme, split, tags, summary, credit] = fields;
  assert.equal(fields.length, key.startsWith("C-") ? 6 : 5, key);
  mappings.push({id:key, status, line});
  assert(summary && !seen.has(key), key);
  seen.add(key);
  assert.deepEqual({scheme, split}, inventory.get(key), key);
  const refs = tags.split(" ");
  for (const tag of refs) assert(styles.has(tag) || rules.has(tag) || variants.has(tag) || ["G","D","B","X"].includes(tag), line);
  assert.deepEqual(refs.filter(tag => ["D","B","X"].includes(tag)), owners.get(key) ?? [], key);
  if (linearSlope.has(key)) assert(refs.includes("S101"), key + " requires linear drag on a slope");
  if (refs.includes("S95")) assert.match(summary, /\b(time|duration)\b/i, key);
  if (refs.includes("S101")) assert.match(summary, /hill|incline|slope|climb/i, key);
  if (key.startsWith("C-") || credit) {
    credits.push(credit.replaceAll(" / ", " "));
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
  observations.push(line);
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
for (const line of read(join(mc, "exercises.md")).split("\n").slice(1)) {
  if (!line.startsWith("| ") || line.startsWith("| Source ")) continue;
  const [book,exercise,n,methods,status] = cells(line);
  assert(expected.delete([book, exercise, n].join("/")), line);
  const id = [book,exercise,n].join("/");
  exercises.push({id,status,line});
  for (const ref of methods.split("+")) {
    assert(styles.has(ref) || rules.has(ref) || variants.has(ref) || ["D","E","X"].includes(ref), line);
  }
}
assert.equal(expected.size, 0, "Unmapped exercises: "+[...expected].join(", "));
// Pin reviewed records separately from raw evidence. Any change reopens comparison.
const sampleSeed = "4311939e";
for (const rows of [mappings, exercises]) {
  const rank = id => digest(sampleSeed + ":" + id);
  const sample = new Set(rows.map(r => r.id).sort((a,b) => rank(a).localeCompare(rank(b))).slice(0,Math.ceil(rows.length/10)));
  for (const {id,status} of rows) {
    assert(["Sample","Source","Style","—"].includes(status), id);
    assert.equal(status === "Sample", sample.has(id), "Sample selection: " + id);
  }
}
const snapshot = JSON.parse(read(join(mc,"checks.json")));
const baseline = {
  reports: digest(observations.join("\n")),
  mappings: digest(mappings.map(row => row.line).join("\n")),
  exercises: digest(exercises.map(row => row.line).join("\n")),
};
const mode = process.argv[2];
let sources = snapshot.sources;
if (mode) {
  assert(["--sources","--candidate"].includes(mode) && process.argv[3], "Use --sources or --candidate with a private PDF directory");
  sources = JSON.parse(execFileSync("python3", [join(root,"mc_sources.py"),process.argv[3]],{encoding:"utf8"}));
}
assert.equal(digest(credits.join("\n")), sources.credits, "Credit or follow-through changed");
if (mode === "--candidate") {
  // Produce a reviewable diff. Never replace a baseline automatically.
  console.log(JSON.stringify({sources,...baseline},null,2));
} else {
  if (mode) assert.deepEqual(sources,snapshot.sources,"Private source evidence changed");
  for (const [section,value] of Object.entries(baseline)) {
    assert.equal(value,snapshot[section],section + " changed. Recheck against originals.");
  }
  if (mode) console.log("Private locator, question numbers, current credit sequence and report pages match.");
  console.log(`Consistency checks: ${seen.size} entries, ${owners.size} shared, ${reports.size} report locators, ${exerciseCount} exercises. No source certification.`);
}
