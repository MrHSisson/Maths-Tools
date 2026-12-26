// Checks freshly downloaded private sources against a topic's manifest.json:  node specs/knowledge/verify-sources.mjs <topic folder> <download folder>
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const [topic, dir] = process.argv.slice(2);
if (!topic || !dir) throw new Error("Usage: node specs/knowledge/verify-sources.mjs <topic folder> <download folder>");
const files = JSON.parse(readFileSync(join(topic, "manifest.json"), "utf8"));
let bad = 0;
for (const { file, bytes, sha256 } of files) {
  let ok = false;
  try {
    const data = readFileSync(join(dir, file));
    ok = data.length === bytes && createHash("sha256").update(data).digest("hex") === sha256;
  } catch { /* missing */ }
  if (!ok) { bad++; console.log("changed or missing:", file); }
}
console.log(`${files.length - bad} of ${files.length} files match`);
process.exit(bad ? 1 : 0);
