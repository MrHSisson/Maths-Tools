// Local browser test: every worksheet pinned to a deck matches its intended pagination (questions, and the answer sheet).
//   npm run dev, then: npm run smoke:deck-print -- <deck id>
// Opens the deck, presses Print sheet / Answer sheet on each pinned worksheet slide, takes the HTML the print window would get
// (KaTeX read from node_modules, since a sandbox has no CDN), checks HTML layout and Chromium PDF pagination after fonts load.
import { createRequire } from "node:module";
import fs from "node:fs";
import { loadDeck, serveDeck } from "./deckPage.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH ?? "playwright/test");
const base = process.env.SMOKE_URL ?? "http://127.0.0.1:5173";
const id = process.argv[2] ?? "manipulating-ratios";
const deck = loadDeck(id);                     // the repo copy, or DECK_FILE; served to the page below (decks are not bundled with the app)
const slides = deck.slides;
const pinned = slides.map((s, i) => ({ s, n: i + 1 })).filter(({ s }) => s.els.some((e) => e.kind === "worksheet" && e.pin));
const browser = await chromium.launch({ ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ["--no-sandbox"] });
let bad = 0;
for (const { s, n } of pinned) for (const button of ["Print sheet", "Answer sheet"]) {
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1200 } });
  await ctx.route("https://cdn.jsdelivr.net/npm/katex@*/dist/**", (r) => { const f = r.request().url().split("/dist/")[1].split("?")[0]; const p = `${process.cwd()}/node_modules/katex/dist/${f}`; fs.existsSync(p) ? r.fulfill({ path: p }) : r.abort(); });
  await serveDeck(ctx, id, deck);
  await ctx.route("**/api/dev-session", route => route.fulfill({ json: { active: true } }));
  const page = await ctx.newPage();
  // Render in a child frame first so generated sheets can call the opener's layout engine.
  await page.addInitScript(() => {
    window.open = () => {
      const f = document.createElement("iframe"); f.id = "print-frame"; f.style.cssText = "position:fixed;left:0;top:0;width:800px;height:1130px;border:0";
      document.body.appendChild(f);
      const w = f.contentWindow; w.opener = window; w.print = () => {};
      return { document: { write: (h) => { w.document.open(); w.document.write(h); }, close: () => w.document.close() }, focus() {}, print() {} };
    };
  });
  await page.goto(`${base}/decks/${id}?s=${n}`);
  await page.getByRole("button", { name: button }).first().click();
  await page.waitForFunction(() => document.getElementById("print-frame")?.contentDocument?.querySelectorAll(".page").length, null, { timeout: 15000 }).catch(() => {});
  const frame = page.frameLocator("#print-frame");
  await frame.locator(".page").first().waitFor();
  const rendered = await frame.locator("html").evaluate(async root => {
    const d = root.ownerDocument;
    await d.fonts.ready;
    const copy = root.cloneNode(true);
    copy.querySelectorAll("script").forEach(node => node.remove());
    return "<!doctype html>" + copy.outerHTML;
  });
  const print = await ctx.newPage();
  await print.emulateMedia({ media: "print" });
  await print.setContent(rendered);
  // Textbook sections flow naturally inside 14mm side and 14/12mm vertical margins.
  // Compare against the physical printable area, not the height of the last text baseline.
  const el = s.els.find(e => e.kind === "worksheet" && e.pin);
  if (el.textbook) {
    const [width,height] = el.pin.paper === "A5" ? [120,184] : [182,271];
    await print.addStyleTag({content: `@media screen { .page { width:${width}mm; min-height:${height}mm } }`});
    await print.emulateMedia({media:"screen"});
  }
  const result = await print.evaluate(async () => {
    const d = document;
    await d.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const pages = [...d.querySelectorAll(".page")];
    const errors = [];
    for (const [i, node] of pages.entries()) {
      if (!node.textContent.trim() || node.querySelector(".katex-error")) errors.push("empty or invalid maths on " + (i+1));
      if (node.scrollWidth > node.clientWidth + 2 || node.scrollHeight > node.clientHeight + 2) errors.push("overflow on " + (i+1) + " (" + (node.scrollWidth-node.clientWidth) + "px wide, " + (node.scrollHeight-node.clientHeight) + "px high)");
    }
    return { pages: pages.length, errors, groups: pages.map(node => [...node.querySelectorAll("article .n")].map(n => Number(n.textContent))) };
  });
  const { bookSheet, pictureSheet, vennSheet, authored } = el;
  let expected = 1;
  if (bookSheet && button === "Print sheet") expected = Math.min(2, bookSheet.parts.length);
  if (pictureSheet) expected = Math.ceil(pictureSheet.items.length / 4);
  if (vennSheet) expected = Math.ceil(vennSheet.items.length / (vennSheet.grid ? 4 : 3));
  if (authored?.length) {
    // Each change of scaffold can start a section. Check coverage and capacity independently.
    const numbers = result.groups.flat();
    if (numbers.length !== authored.length || numbers.some((n,i) => n !== i+1) ||
        result.groups.some(g => !g.length || g.length > 4)) result.errors.push("incorrect section contents");
    expected = result.groups.length;
  }
  await print.emulateMedia({media:"print"});
  const pdf = await print.pdf({ preferCSSPageSize: true });
  // Chromium emits one uncompressed page dictionary per physical page.
  const physical = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length ?? 0;
  if (physical !== expected) result.errors.push("PDF pages: " + physical);
  const ok = result.pages > 0 && result.pages === expected && !result.errors.length;
  console.log(ok ? "ok" : "BAD", "slide", n, button, result.pages, "pages, expected", expected, ...result.errors);
  if (!ok) bad++;
  await ctx.close();
}
await browser.close();
if (bad) { console.error(`${bad} print${bad > 1 ? "s" : ""} failed layout checks`); process.exit(1); }
