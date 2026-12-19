// Checks where the printed exam questions break across pages. Usage (needs Playwright's Chromium and poppler's pdftotext):
//   mkdir -p /tmp/exam-pages && EXAM_PAGINATION_DIR=/tmp/exam-pages npx vitest run src/tests/examPaginationSamples.test.ts
//   node scripts/checkExamPagination.mjs /tmp/exam-pages
// It prints each sample to PDF and fails if a page starts with a part's lone mark "(n)" or "(Total …)", ends on a part's prompt or a lone label, if the page with a question
// number lacks its part (a), or if a part's prompt and its mark are on different pages. With the pagination rules in printExam.ts removed, most samples fail; with them, none.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH ?? "playwright/test");   // as the other smoke scripts
const dir = process.argv[2];
if (!dir) { console.error("usage: node scripts/checkExamPagination.mjs <dir of sample .html files>"); process.exit(2); }
const browser = await chromium.launch();
const failures = [];
const files = readdirSync(dir).filter((f) => f.endsWith(".html"));
for (const f of files) {
  const page = await browser.newPage();
  await page.goto(`file://${join(dir, f)}`);
  await page.waitForTimeout(150);
  const pdf = join(dir, f.replace(".html", ".pdf"));
  await page.pdf({ path: pdf, format: "A4", printBackground: true, preferCSSPageSize: true });
  await page.close();
  const pages = Number(/Pages:\s+(\d+)/.exec(execFileSync("pdfinfo", [pdf]).toString())[1]);
  const text = Array.from({ length: pages }, (_, i) => execFileSync("pdftotext", ["-layout", "-f", String(i + 1), "-l", String(i + 1), pdf, "-"]).toString().split("\n").map((l) => l.trim()).filter((l) => l && !/Page \d+ of \d+/.test(l)));
  const head = (lines) => /Name _|Mark scheme$/.test(lines[0] ?? "");
  text.forEach((lines, i) => {
    const body = head(lines) ? lines.slice(1) : lines;
    if (!body.length) return;
    const where = `${f} p${i + 1}`;
    if (/^\(\d+\)$/.test(body[0]) || body[0].startsWith("(Total")) failures.push(`${where}: starts with a lone mark "${body[0]}"`);
    const last = body[body.length - 1];
    if (/^\([a-z]\)\s+\S/.test(last) && !/\(\d+\)$/.test(last)) failures.push(`${where}: ends on a part prompt "${last.slice(0, 50)}"`);
    if (/^\([a-z]\)$/.test(last) || /^\d+\.$/.test(last)) failures.push(`${where}: ends on a lone label "${last}"`);
    if (head(lines) && !/Mark scheme$/.test(lines[0]) && body.slice(0, 3).some((l) => /^\d+\.(\s|$)/.test(l)) && !body.some((l) => /^\(a\)\s/.test(l))) failures.push(`${where}: the question number is on a page with no part (a)`);
    if (!/Mark scheme$/.test(lines[0] ?? "")) {
      let open = null;
      for (const l of body) { if (/^\([a-z]\)\s+\S/.test(l)) open = l; else if (/^\(\d+\)$/.test(l)) open = null; }
      if (open && i + 1 < text.length) failures.push(`${where}: part "${open.slice(0, 40)}" continues onto the next page`);
    }
  });
}
await browser.close();
console.log(`${files.length} samples checked, ${failures.length} problem${failures.length === 1 ? "" : "s"}`);
for (const x of failures) console.log("  " + x);
process.exit(failures.length ? 1 : 0);
