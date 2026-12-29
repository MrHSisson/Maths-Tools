import { afterEach, expect, it, vi } from "vitest";
import { getDevMode, lockDevMode, refreshDevMode, unlockDevMode } from "../devMode";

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
