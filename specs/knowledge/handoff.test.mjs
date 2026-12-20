import { createHash } from "node:crypto";
// Run with node --test specs/knowledge/handoff.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("handoff gates and all seven briefs in an isolated repository", t => {
  const cwd = mkdtempSync(join(tmpdir(), "handoff-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  git("init", "-q");
  for (const file of ["workflow.md", "handoff.mjs"])
    copyFileSync(new URL(file, import.meta.url), join(cwd, file));
  mkdirSync(join(cwd, "topic"));
  const sha = data => createHash("sha256").update(data).digest("hex");
  const manifest = JSON.stringify([{file:"page.pdf", bytes:1, sha256:sha("a")}]);
  const sourceRevision = sha(manifest);
  writeFileSync(join(cwd,"topic/manifest.json"),manifest);
  writeFileSync(join(cwd,"topic/review.md"),"## Signed");
  writeFileSync(join(cwd,"method.md"),"rule");
  const deps = sha(JSON.stringify([["method.md",sha("rule")]]));
  const content = sha(JSON.stringify([["topic/manifest.json",sourceRevision]]));
  git("add", ".");
  git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm","baseline");
  const receipt = { by:"Claude", verdict:"GO", scope:"all", commit:git("rev-parse","HEAD"), date:"2026-12-20", sourceRevision, deps, content,
    report:"review.md#signed", images:{author:[{file:"page.pdf",pages:"1"}],reviewer:[{file:"page.pdf",pages:"1"}]}, unread:["none"] };
  const base = { topic:"T", qualification:"Q", scope:"all", sources:"index", sourceRevision, dependsOn:["method.md"], next:"check", layer:"2", step:"abstract", findings:[], limits:[], extraction:receipt };
  function run(changes, error, args=["T"]) {
    writeFileSync(join(cwd,"topic/handoff.json"), JSON.stringify({...base,...changes}));
    const result = spawnSync(process.execPath, ["handoff.mjs",...args], { cwd, encoding:"utf8" });
    if (error) {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr,error);
    } else {
      assert.equal(result.status,0,result.stderr);
      assert.match(result.stdout,args.includes("--verify") ? /receipt checked|pending/ : /DRAFT/);
    }
  }
  for (const step of ["author","audit"]) run({step, layer:"1b", extraction:null});
  run({});
  run({}, null, ["--verify"]);
  for (const missing of [{images:{}},{images:{author:[],reviewer:["page 1"]}},{unread:[]}])
    run({extraction:{...receipt,...missing}}, /Missing image ledger/);
  run({extraction:{...receipt,report:"review.md#missing"}}, /Missing report anchor/);
  writeFileSync(join(cwd,"page.pdf"),"a");
  run({},null,["T","--verify","--sources",cwd]);
  writeFileSync(join(cwd,"page.pdf"),"b");
  run({},/Private file changed/,["T","--verify","--sources",cwd]);
  writeFileSync(join(cwd,"method.md"),"changed");
  run({},/Dependencies changed/,["--verify"]);
  writeFileSync(join(cwd,"method.md"),"rule");
  writeFileSync(join(cwd,"topic/manifest.json"),manifest+" ");
  run({},/Source revision changed/,["--verify"]);
  writeFileSync(join(cwd,"topic/manifest.json"),manifest);
  for (const step of ["correct","recheck"]) run({step, findings:["F1"]});
  for (const step of ["record","approval"]) run({step, abstraction:receipt});
  run({extraction:null}, /Missing independent GO/);
  run({extraction:{...receipt, verdict:"NO-GO"}}, /Missing independent GO/);
  run({sourceRevision:"v2"}, /Source revision changed/);
  run({findings:["F1"]}, /Resolve extraction/);
  run({step:"approval", abstraction:receipt, findings:["F1"]}, /Unresolved findings/);
  writeFileSync(join(cwd,"topic/claims.md"), "new claim");
  git("add",".");
  git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm","amend");
  run({step:"approval", abstraction:receipt}, /Topic changed/);
  run({step:"audit", abstraction:receipt}, /Topic changed/, ["--verify"]);
});
