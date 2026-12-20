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
  git("add", ".");
  git("-c","user.name=Test","-c","user.email=test@example.invalid","commit","-qm","baseline");
  const receipt = { by:"Claude", verdict:"GO", scope:"all", commit:git("rev-parse","HEAD"), date:"2026-12-20", sourceRevision:"v1" };
  const base = { topic:"T", qualification:"Q", scope:"all", sources:"index", sourceRevision:"v1", next:"check", layer:"2", step:"abstract", findings:[], limits:[], extraction:receipt };
  function run(changes, error) {
    writeFileSync(join(cwd,"topic/handoff.json"), JSON.stringify({...base,...changes}));
    const result = spawnSync(process.execPath, ["handoff.mjs","T"], { cwd, encoding:"utf8" });
    if (error) {
      assert.notEqual(result.status, 0);
      assert.match(result.stderr,error);
    } else {
      assert.equal(result.status,0,result.stderr);
      assert.match(result.stdout,/DRAFT/);
    }
  }
  for (const step of ["author","audit"]) run({step, layer:"1b", extraction:null});
  run({});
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
});
