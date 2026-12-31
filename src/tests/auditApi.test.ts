import { beforeEach, describe, expect, it, vi } from "vitest";

// The audit's shared save (/api/audit), against an in-memory Blob that behaves like the real one: ETags, ifMatch, no silent overwrite.
let blob: { body: string; etag: number } | undefined;
let clash: (() => void) | undefined;
vi.mock("@vercel/blob", () => {
  class BlobNotFoundError extends Error {}
  class BlobPreconditionFailedError extends Error {}
  return {
    BlobNotFoundError, BlobPreconditionFailedError,
    head: async () => { if (!blob) throw new BlobNotFoundError(); return { etag: String(blob.etag) }; },
    get: async () => (blob ? { statusCode: 200, stream: new Response(blob.body).body } : null),
    put: async (_path: string, body: string, o: { allowOverwrite?: boolean; ifMatch?: string }) => {
      clash?.(); clash = undefined;
      if (blob && !o.allowOverwrite) throw new Error("This blob already exists");
      if (blob && o.ifMatch !== String(blob.etag)) throw new BlobPreconditionFailedError();
      blob = { body, etag: (blob?.etag ?? 0) + 1 };
    },
  };
});

const { GET, POST } = await import("../../api/audit");
const entry = (note: string) => ({ marks: { "Prints well": "pass" }, note, flags: [] });
const call = (body?: unknown, key = "k") => new Request("https://site/api/audit", { method: body === undefined ? "GET" : "POST", headers: { "x-admin-key": key }, body: body === undefined ? undefined : JSON.stringify(body) });

describe("audit record", () => {
  beforeEach(() => { blob = undefined; clash = undefined; process.env.DEVELOPING_TOOLS_API_KEY = "k"; });

  it("refuses anyone without a session or the key", async () => {
    expect((await GET(call(undefined, "wrong"))).status).toBe(401);
    expect((await POST(call({ id: "cpa-times/forward", entry: entry("x") }, "wrong"))).status).toBe(401);
  });
  it("starts empty, saves one sub-tool at a time and keeps the others", async () => {
    expect(await (await GET(call())).json()).toEqual({});
    await POST(call({ id: "cpa-times/forward", entry: entry("one") }));
    await POST(call({ id: "cpa-times/backward", entry: entry("two") }));
    expect(Object.keys(await (await GET(call())).json())).toEqual(["cpa-times/forward", "cpa-times/backward"]);
  });
  it("does not lose a mark saved by another device at the same moment", async () => {
    await POST(call({ id: "a/one", entry: entry("first") }));
    clash = () => { blob = { body: JSON.stringify({ "a/one": entry("first"), "a/two": entry("other device") }), etag: 99 }; };
    expect((await POST(call({ id: "a/three", entry: entry("third") }))).status).toBe(200);
    expect(Object.keys(await (await GET(call())).json())).toEqual(["a/one", "a/two", "a/three"]);
  });
  it("rejects a malformed entry", async () => {
    expect((await POST(call({ id: "../x", entry: entry("a") }))).status).toBe(400);
    expect((await POST(call({ id: "a/b", entry: { marks: { x: "maybe" }, note: "", flags: [] } }))).status).toBe(400);
  });
});
