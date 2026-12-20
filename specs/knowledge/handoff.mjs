// Read-only. Never attach private text, advance a gate or contact the other agent.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = dirname(fileURLToPath(import.meta.url));
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const text = value => typeof value === "string" && value.trim().length > 0;
const steps = {
  author: ["Codex", "Prepare the inventory, make the private extraction and self-check every range. Stop for independent review."],
  audit: ["Claude", "Conduct the independent audit. Return findings and a scoped verdict without editing files."],
  abstract: ["Codex", "Consolidate only the accepted extraction. Trace every item and deduction both ways. Stop for independent review."],
  correct: ["Codex", "Check each finding against print. Correct or explain with evidence, check related cases and return the diff."],
  recheck: ["Claude", "Independently re-derive affected items and adjacent cases. Close or reopen each finding. Return a read-only report."],
  record: ["Codex", "Reconcile both signed scopes with the current revision. Record decisions and exclusions and update coverage. Stop for Harry."],
  approval: ["Harry", "Decide whether to progress. Record merge, rollout and design permissions separately."],
};

function validate(record) {
  const { step, layer, extraction, abstraction, findings, limits } = record;
  for (const key of ["topic", "qualification", "scope", "sources", "sourceRevision", "next"])
    assert(text(record[key]), "Missing " + key);
  assert(Object.hasOwn(steps, step) && ["1b", "2"].includes(layer), "Unknown step or layer");
  assert(Array.isArray(findings) && Array.isArray(limits) && [...findings,...limits].every(text), "List findings and limits explicitly");
  if (step === "author") assert(layer === "1b", "Author sources in 1b");
  if (["abstract","record","approval"].includes(step)) assert(layer === "2", "Requires layer 2");
  if (["correct","recheck"].includes(step)) assert(findings.length, "Name each affected finding");
  function receipt(r) {
    assert(r?.verdict === "GO" && r.by === "Claude" && text(r.scope) && /^\d{4}-\d\d-\d\d$/.test(r.date) && /^[a-f0-9]{7,40}$/.test(r.commit), "Missing independent GO receipt");
    git("merge-base", "--is-ancestor", r.commit, "HEAD");
  }
  if (step === "abstract") assert(!findings.length, "Resolve extraction findings first");
  if (layer === "2") {
    receipt(extraction);
    assert.equal(extraction.sourceRevision, record.sourceRevision, "Source revision changed. Reopen 1b.");
  }
  if (["record","approval"].includes(step)) {
    receipt(abstraction);
    git("merge-base", "--is-ancestor", extraction.commit, abstraction.commit);
    assert(abstraction.sourceRevision === record.sourceRevision, "Recheck abstraction against current inputs");
    assert(!findings.length, "Unresolved findings block sign-off");
  }
}

const topic = process.argv[2];
assert(topic, "Usage: node specs/knowledge/handoff.mjs TOPIC");
const matches = readdirSync(root, { recursive: true })
  .filter(path => path.endsWith("/handoff.json") && !path.startsWith("templates/"))
  .map(path => ({ path, record: JSON.parse(readFileSync(join(root, path), "utf8")) }))
  .filter(({record}) => record.topic === topic);
assert(matches.length === 1, "Expected one handoff for " + topic + ". Check the topic or initialise it from templates/topic.");
const [{record: r, path}] = matches;
validate(r);
const folder = dirname(path);
const [actor, instruction] = steps[r.step];
const location = relative(git("rev-parse", "--show-toplevel"), join(root, folder));
if (["record","approval"].includes(r.step)) {
  const changed = git("diff", "--name-only", r.abstraction.commit, "HEAD", "--", folder)
    .split("\n").filter(name => name && !/\/(handoff.json|review.md)$/.test(name));
  assert(!changed.length, "Topic changed after review. Reopen the affected checks.");
}
const guide = readFileSync(join(root,"workflow.md"),"utf8");
const template = guide.split("### " + r.step + "\n")[1]?.split("\n#")[0]?.trim();
assert(template, "Missing handoff template");
const dirty = git("status", "--porcelain");
const branch = git("branch", "--show-current") || "detached HEAD";
console.log([
  dirty && "DRAFT · Uncommitted changes. Commit and regenerate before sending.",
  actor + " · " + r.qualification + " · " + topic + " · Layer " + r.layer,
  "Repository MrHSisson/Maths-Tools",
  "Branch " + branch + " · " + git("rev-parse", "HEAD"),
  "Record " + location + "/handoff.json" + (existsSync(join(root,folder,"review.md")) ? " · review.md in the same folder" : ""),
  r.scope, "Private index " + r.sources, r.sourceRevision,
  ...[r.extraction,r.abstraction].map((item,i) => item && "Previous " + ["1b","2"][i] + " GO · " + item.commit + " · " + item.scope),
  instruction, r.next,
  r.layer === "1b" ? "Compare source → extraction for completeness and extraction → source for fidelity. Stop before abstraction."
    : "Derive tasks from print before opening mappings. Check extraction → abstraction for omissions and abstraction → source for support.",
  "Open the page images. Record the files, page ranges, unreadable material and exclusions. OCR is for navigation only.",
  ...r.findings.map(item => "Open · " + item), ...r.limits.map(item => "Limit · " + item),
  template, "Follow specs/knowledge/workflow.md. Stop at the assigned step. No automatic merge, rollout or resource design."
].filter(Boolean).join("\n"));
