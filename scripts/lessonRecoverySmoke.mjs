// Use a local build with SMOKE_URL. All API requests stay inside Playwright.
import { createRequire } from "node:module";
import { loadDeck } from "./deckPage.mjs";
const { chromium, expect } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH ?? "playwright/test");
const base = process.env.SMOKE_URL ?? "http://127.0.0.1:5173";
const deck = loadDeck("estimation");
const key = "mt-deck:estimation";
const slide = deck.slides.findIndex(s => s.id === "est-round-set");
if (slide < 0) throw Error("Missing practice fixture");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"] });
deck.slides.push({ id: "empty-fixture", title: "Blank", family: "practice", els: [] });
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const button = name => page.getByRole("button", { name, exact: true }).first();
const saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)).slides, key);
const writes = [];
await page.route("**/api/**", route => {
  const request = route.request();
  if (request.url().endsWith("/dev-session")) return route.fulfill({json:{active:true}});
  if (request.method() !== "GET") writes.push(request.url());
  return route.fulfill({status:503,json:{error:"Offline fixture"}});
});
await page.addInitScript(({key, deck}) => {
  if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(deck));
}, {key, deck});
page.on("dialog", d => d.accept());
try {
  await page.goto(base + "/decks/estimation?edit=1&s=" + (slide + 1));
  const tabs = page.getByText("Questions", {exact:true}).first();
  await tabs.waitFor();
  const original = await saved();
  const dialog = page.locator("dialog[open]").last();
  for (const exit of ["Cancel", "Escape", "Close"]) {
    if (exit === "Escape") await page.goto(base + "/decks/estimation?edit=1&s=" + deck.slides.length);
    if (exit === "Close") await page.goto(base + "/decks/estimation?edit=1&s=" + (slide + 1));
    for (const [menu, item] of [["Write","One at a time"],["Write","Question grid"],["Generate","Live question"],["Generate","Worksheet"]]) {
      const start = writes.length;
      await tabs.click();
      await button(menu).click();
      await page.getByText(item,{exact:true}).first().click();
      await expect(dialog).toBeVisible();
      expect(await saved()).toEqual(original);
      if (exit === "Cancel") await button("Cancel").click();
      else if (exit === "Escape") await page.keyboard.press("Escape");
      else await button(menu === "Write" ? "Close question editor" : "Close generator configuration").click();
      await expect(dialog).toBeHidden();
      if (exit === "Cancel") {
        await page.reload();
        await tabs.waitFor();
      }
      expect(await saved()).toEqual(original);
      expect(writes.slice(start)).toEqual([]);
      console.log("PASS", item, exit);
    }
  }
  await tabs.click();
  await button("Write").click();
  await page.getByText("One at a time",{exact:true}).first().click();
  await dialog.getByLabel("Question",{exact:true}).fill("Round 74 to the nearest ten.");
  await dialog.getByLabel("Answer",{exact:true}).fill("70");
  await dialog.getByRole("textbox", {name:/Worked steps/}).fill("74 is nearer to 70 than 80.");
  await button("Apply to slide").click();
  await expect.poll(async () => (await saved())[slide].els.length).toBe(original[slide].els.length+1);
  await page.keyboard.press("Control+z");
  await expect.poll(saved).toEqual(original);
  console.log("PASS apply once and undo once");
  await page.goto(base + "/worksheets");
  await expect(page.getByRole("heading", {name:"Worksheets"})).toBeVisible();
  expect(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith("worksheet:")))).toEqual([]);
  await page.getByRole("button",{name:/Solving equations/}).first().click();
  await expect(page.locator(".ws aside")).toHaveCount(0);
  const parts = page.locator("article .book-part");
  await parts.first().waitFor();
  const count = await parts.count();
  await parts.first().click();
  await page.getByTitle("Delete",{exact:true}).click();
  await expect(parts).toHaveCount(count-1);
  await page.reload();
  await expect(parts).toHaveCount(count-1);
  await button("Undo").click();
  await expect(parts).toHaveCount(count);
  await button("Redo").click();
  await expect(parts).toHaveCount(count-1);
  await button("Back to worksheets").click();
  await button("New worksheet").click();
  await expect(button("Undo")).toBeDisabled();
  console.log("PASS worksheet recovery and draft isolation");
} finally { await browser.close(); }
