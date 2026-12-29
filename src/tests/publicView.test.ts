import { afterEach, expect, it, vi } from "vitest";
import { getDevMode, getSignedIn, refreshDevMode, setPublicView } from "../devMode";

afterEach(() => vi.unstubAllGlobals());

it("shows the public view without signing out", async () => {
  const store = new Map<string, string>();
  vi.stubGlobal("window", { frameElement: null, dispatchEvent: () => true });
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, v),
    removeItem: (k: string) => store.delete(k),
  });
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ active: true })));
  refreshDevMode();
  await vi.waitFor(() => expect(getDevMode()).toBe(true));
  setPublicView(true);
  expect(getDevMode()).toBe(false);
  expect(getSignedIn()).toBe(true);
  setPublicView(false);
  expect(getDevMode()).toBe(true);
});
