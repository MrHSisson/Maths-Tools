import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../../api/knowledge";
import { devCookie } from "../../api/_devSession";

afterEach(() => vi.unstubAllEnvs());
const request = (id: string, cookie = "") => GET(new Request("https://example.org/api/knowledge?section=" + encodeURIComponent(id), { headers: { cookie } }));

it("keeps records private and restricts reads to the catalogue", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  expect((await request("review")).status).toBe(401);
  expect((await request("review", devCookie("invalid"))).status).toBe(401);
  for (const id of ["../workflow", "manifest", "handoff", "constructor"])
    expect((await request(id, devCookie("test-only"))).status).toBe(404);
});

it("serves each reader section from the repository with scoped review limits", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  const cookie = devCookie("test-only");
  const page = await (await request("mathematics", cookie)).json();
  expect(page.markdown).toContain("MC-K3");
  expect(page.limits.length).toBeGreaterThan(0);
  for (const [id] of page.sections) {
    const result = await request(id, cookie);
    expect(result.headers.get("cache-control")).toContain("no-store");
    expect((await result.json()).markdown).toMatch(/^#/);
  }
});

it("only opens registered topics, with or without a section", async () => {
  vi.stubEnv("DEVELOPING_TOOLS_PASSWORD", "test-only");
  const get = (query: string) => GET(new Request("https://example.org/api/knowledge?" + query, {
    headers: { cookie: devCookie("test-only") },
  }));
  expect(await (await get("topic=MC")).json()).toMatchObject({ topic: "MC", id: "mathematics" });
  expect(await (await get("topic=MC&section=reports")).json()).toMatchObject({ topic: "MC", id: "reports" });
  for (const topic of ["MA", "constructor", "../MC", ""])
    expect((await get("topic=" + topic)).status).toBe(404);
});
