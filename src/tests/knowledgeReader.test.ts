import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../../api/knowledge";
import { devCookie } from "../../api/_devSession";
import { chapterTopics, readerTopics } from "../../api/_knowledgeTopics";
import { isCitation } from "../knowledge/citations";
import vercel from "../../vercel.json";

afterEach(() => vi.unstubAllEnvs());
const get = (query: string, cookie = "") => GET(new Request("https://example.org/api/knowledge?" + query, { headers: { cookie } }));
const request = (id: string, cookie = "") => get("section=" + encodeURIComponent(id), cookie);

it("keeps records private and restricts reads to the catalogue", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  expect((await request("roadmap")).status).toBe(401);
  expect((await request("roadmap", devCookie("invalid"))).status).toBe(401);
  for (const id of ["../workflow", "../brief", "manifest", "handoff", "constructor"])
    expect((await request(id, devCookie("test-only"))).status).toBe(404);
});

it("serves every listed section of every topic from the repository, with its status", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  const cookie = devCookie("test-only");
  for (const [topic, entry] of readerTopics) {
    expect(entry.status).toContain("Not independently approved");
    for (const [id] of entry.sections) {
      const result = await get("topic=" + topic + "&section=" + id, cookie);
      expect(result.headers.get("cache-control")).toContain("no-store");
      expect((await result.json()).markdown).toMatch(/^#/);
    }
  }
});

it("only opens registered topics, with or without a section", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  const cookie = devCookie("test-only");
  expect(await (await get("topic=MC", cookie)).json()).toMatchObject({ topic: "MC", id: "roadmap" });
  expect(await (await get("topic=MB&section=catalogues", cookie)).json()).toMatchObject({ topic: "MB", id: "catalogues" });
  expect(await (await get("topic=DA", cookie)).json()).toMatchObject({ topic: "DA", id: "roadmap", qualification: "AQA Further Mathematics 7366 and 7367" });
  expect(await (await get("topic=E", cookie)).json()).toMatchObject({ topic: "E", id: "roadmap", qualification: "AQA A-level Mathematics 7357" });
  expect(await (await get("topic=E-further&section=cases-practice", cookie)).json()).toMatchObject({ topic: "E-further", id: "cases-practice", title: "Trigonometry: further trigonometry" });
  expect(await (await get("topic=E-overview", cookie)).json()).toMatchObject({ topic: "E-overview", id: "overview" });
  expect(chapterTopics("E")).toEqual(["E-overview", "E-year-1", "E", "E-further"]);
  for (const topic of ["DZ", "constructor", "../MC", ""])
    expect((await get("topic=" + topic, cookie)).status).toBe(404);
});

it("hides bracketed source references but keeps judgements and worked content", () => {
  for (const body of ["C3 p3–4", "P1; C3 p3–4", "H p122", "E5", "C-11(b), L1-25(b)", "P7; C3 p21–22; H p132; O p242", "O 8.3"])
    expect(isCitation(body), body).toBe(true);
  for (const body of ["J", "J from F3", "1 + e", "A level", "i", "C-1 scored zero for it", "1/2", "no kinetic energy lost"])
    expect(isCitation(body), body).toBe(false);
});

it("keeps the deployed file pattern within Vercel's length limit", () => {
  // Vercel rejects the whole deployment above 256 characters, which no local build notices.
  expect(vercel.functions["api/knowledge.ts"].includeFiles.length).toBeLessThanOrEqual(256);
});
