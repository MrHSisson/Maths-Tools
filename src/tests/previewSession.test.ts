import { afterEach, expect, it, vi } from "vitest";
import { getDevMode, lockDevMode, refreshDevMode, setViewAsPublic, unlockDevMode } from "../devMode";

afterEach(() => vi.unstubAllGlobals());

it("keeps the public preview signed out without changing the reviewer's session", async () => {
  const frame = { getAttribute: (name: string) => name === "data-preview-view" ? "public" : null };
  vi.stubGlobal("window", { frameElement: frame });
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  refreshDevMode();
  expect(await unlockDevMode("example")).toContain("Admin view");
  expect(await lockDevMode()).toContain("Admin view");
  expect(getDevMode()).toBe(false);
  expect(request).not.toHaveBeenCalled();
});

it("shows the public view to an admin who asks for it, except in an admin or audit frame", async () => {
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); } });
  const win = { frameElement: null as unknown, dispatchEvent: () => true };
  vi.stubGlobal("window", win);
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => ({ active: true }) })));
  await unlockDevMode("example");
  expect(getDevMode()).toBe(true);
  setViewAsPublic(true);
  expect(getDevMode()).toBe(false);
  win.frameElement = { getAttribute: () => null, hasAttribute: (n: string) => n === "data-audit" };
  expect(getDevMode()).toBe(true);
  win.frameElement = null;
  await lockDevMode();
});
