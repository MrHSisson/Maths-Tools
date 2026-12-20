import {createHash} from "node:crypto";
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

  }
  for (const prior of [extraction,abstraction].filter(Boolean)) receipt(prior);
  assert(!abstraction || (layer === "2" && extraction), "Reopen dependent approvals");
  if (step === "abstract") assert(!findings.length, "Resolve extraction findings first");
  if (layer === "2") {
    assert(extraction, "Missing independent GO receipt");
    assert.equal(extraction.sourceRevision, record.sourceRevision, "Source revision changed. Reopen 1b.");
  }
  if (["record","approval"].includes(step)) {
    assert(abstraction, "Missing independent GO receipt");

    assert(abstraction.sourceRevision === record.sourceRevision, "Recheck abstraction against current inputs");
    assert(!findings.length, "Unresolved findings block sign-off");
  }
}

const sha = data => createHash("sha256").update(data).digest("hex");
const list = items => Array.isArray(items) && items.length && items.every(text);
const safe = file => text(file) && !file.startsWith("/") && !file.includes("\\") && !file.split("/").some(s => !s || s === ".." || s === ".");
const args = process.argv.slice(2);
const verify = args.includes("--verify");
const topic = args[0] === "--verify" ? null : args[0];
assert(topic || verify, "Supply TOPIC or --verify");
const sourceIndex = args.indexOf("--sources");
const privateDir = sourceIndex < 0 ? null : args[sourceIndex+1];
if (sourceIndex >= 0) assert(topic && text(privateDir), "Supply TOPIC --sources DIR");
const repo = git("rev-parse","--show-toplevel");
const matches = readdirSync(root, { recursive: true })
  .filter(path => path.endsWith("/handoff.json") && !path.startsWith("templates/"))
  .map(path => ({ path, record: JSON.parse(readFileSync(join(root, path), "utf8")) }))
  .filter(({record}) => !topic || record.topic === topic);
assert(matches.length && new Set(matches.map(m=>m.record.topic)).size === matches.length, "Missing or duplicated topic");
for (const {record:r, path} of matches) {
  const folder = dirname(path);
  const dir = join(root,folder);
  const location = relative(repo,dir);
  const manifest = readFileSync(join(dir,"manifest.json"));
  assert.equal(sha(manifest),r.sourceRevision,"Source revision changed. Reopen 1b.");
  const files = JSON.parse(manifest);
  assert(Array.isArray(files) && files.length && new Set(files.map(f=>f.file)).size === files.length,"Invalid manifest");
  for (const f of files) {
    assert(safe(f.file) && Number.isSafeInteger(f.bytes) && f.bytes > 0 && f.bytes < 10000000 && /^[a-f0-9]{64}$/.test(f.sha256),"Invalid source entry");
    if (privateDir) {
      const data = readFileSync(join(privateDir,f.file));
      assert(data.length === f.bytes && sha(data) === f.sha256, "Private file changed: "+f.file);
    }
  }
  assert(list(r.dependsOn) && r.dependsOn.every(safe), "Declare dependencies");
  const digest = paths => sha(JSON.stringify([...paths].sort().map(file=>[file,sha(readFileSync(join(repo,file)))])));
  const deps = digest(r.dependsOn);
  const content = digest(readdirSync(dir,{recursive:true,withFileTypes:true})
    .filter(f=>f.isFile()).map(f=>relative(repo,join(f.parentPath ?? f.path,f.name)))
    .filter(file=>![location+"/review.md",location+"/handoff.json"].includes(file)));
  if (args.includes("--fingerprints")) {
    assert(!verify,"Fingerprinting cannot replace verification");
    console.log(JSON.stringify({topic:r.topic,deps,content}));
    continue;
  }
  validate(r);
  for (const receipt of [r.extraction,r.abstraction].filter(Boolean)) {
    const ledger = rows => Array.isArray(rows) && rows.length > 0 && rows.every(row =>
      text(row?.file) && text(row.pages) && (files.some(f => f.file === row.file) ||
        (r.topic === "MC" && receipt.commit === "a4ee2543" && row.file === "historical summary")));
    assert(list(receipt.unread) && ledger(receipt.images?.author) && ledger(receipt.images?.reviewer),"Missing image ledger or unread ranges");
    assert(/^review\.md#[a-z0-9-]+$/.test(receipt.report) && readFileSync(join(dir,"review.md"),"utf8").split("\n")
      .some(line=>/^## /.test(line) && line.slice(3).toLowerCase().replace(/[^a-z0-9]+/g,"-")===receipt.report.split("#")[1]),"Missing report anchor");
    assert.equal(receipt.deps,deps,"Dependencies changed after review. Reopen affected checks.");
    assert.equal(receipt.sourceRevision,r.sourceRevision,"Source revision changed. Reopen 1b.");
  }
  if (r.abstraction) assert.equal(r.abstraction.content,content,"Topic changed after review. Reopen the affected checks.");
  if (verify) {
    console.log(r.topic, r.step, privateDir ? "private files matched" : "manifest only", r.abstraction ? "Layer 2 receipt checked" : "Layer 2 pending");
    continue;
  }
  const [actor, instruction] = steps[r.step];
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
}
