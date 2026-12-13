// Node 22.18+ runs the same TypeScript model used in the browser.
import { readFileSync } from "node:fs";
import { parseSheet, sample, pages } from "../src/worksheets/model.ts";
import katex from "katex";
const [action, file] = process.argv.slice(2);
if (action === "sample") {
  console.log(JSON.stringify(sample("Two-step equations", 2, 5, "Lined", 10), null, 2));
} else if (action === "check" && file) {
  const sheet = parseSheet(readFileSync(file, "utf8"));
  function check(text, label) {
    if (!text.trim()) throw Error(label + " is empty");
    const parts = text.split("$");
    if (parts.length % 2 === 0) throw Error(label + " has unmatched maths delimiters");
    for (let i = 1; i < parts.length; i += 2) {
      if (!parts[i].trim()) throw Error(label + " contains empty maths");
      katex.renderToString(parts[i], {throwOnError:true});
    }
  }
  check(sheet.title, "Title");
  if (sheet.instruction) check(sheet.instruction, "Instructions");
  sheet.items.forEach(({question,answer}, i) => {
    check(question, "Question " + (i+1));
    check(answer, "Answer " + (i+1));
  });
  console.log(sheet.items.length + " pairs, " + pages(sheet).length + " A4 page(s) per copy. Check fit in the editor.");
} else {
  console.error("Use worksheet.mjs sample or worksheet.mjs check FILE.json");
  process.exitCode = 1;
}
