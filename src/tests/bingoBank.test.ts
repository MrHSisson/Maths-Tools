import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BlobNotFoundError, BlobPreconditionFailedError, get, head, put } from "@vercel/blob";
import { GET, POST } from "../../api/bingo-questions";
import { bingoLevels, bingoPackIds, bingoPicKinds, emptyBingoStore, isBingoStore, isStoredWord, type BingoStore, type StoredWord } from "../../api/_bingoBank";
import { editsOf, hiddenWords, newWordId, originOf, removeWord, resetWord, saveWord, toStoredWord } from "../shared/mathsWords/bankEdits";
import { ALL_WORDS, BUILT_IN_IDS, LEVELS, PACKS, builtInWord, rebuildBank, maxDistinct, eligibleWords, mulberry32, type PackId } from "../shared/mathsWords/words";
import { buildBoard } from "../tools/Interactive/WordsBingoData";

vi.mock("@vercel/blob", async importOriginal => ({ ...await importOriginal<typeof import("@vercel/blob")>(), get: vi.fn(), head: vi.fn(), put: vi.fn() }));

const word: StoredWord = { id: "custom-numskills-8x", word: "8x", tex: "8x", pack: "collect", lv: "support", clues: [{ k: "sym", s: "3x + 5x" }, { k: "def", s: "Collect 3x and 5x" }] };
const req = (body?: unknown, key = "test-key") => new Request("http://localhost/api/bingo-questions", {
  method: body ? "POST" : "GET", headers: { "x-admin-key": key }, body: body ? JSON.stringify(body) : undefined,
});
const stored = (s: BingoStore) => vi.mocked(get).mockImplementation(async () => ({ statusCode: 200, stream: new Response(JSON.stringify(s)).body!, blob: { etag: 'W/"x"' } }) as Awaited<ReturnType<typeof get>>);

beforeEach(() => { vi.resetAllMocks(); vi.stubEnv("DEVELOPING_TOOLS_API_KEY", "test-key"); });
afterEach(() => { vi.unstubAllEnvs(); rebuildBank(); });

describe("question bank service", () => {
  it("lets anyone read, starting empty", async () => {
    vi.mocked(get).mockRejectedValue(new BlobNotFoundError());
    const r = await GET();
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual(emptyBingoStore);
  });
  it("needs the key to write, and writes nothing without it", async () => {
    expect((await POST(req(emptyBingoStore, "wrong"))).status).toBe(401);
    expect(put).not.toHaveBeenCalled();
  });
  it("rejects an invalid bank: no hints, a made-up pack, duplicate ids", async () => {
    for (const bad of [
      { ...emptyBingoStore, words: [{ ...word, clues: [] }] },
      { ...emptyBingoStore, words: [{ ...word, pack: "topic" }] },
      { ...emptyBingoStore, words: [{ ...word, lv: "easy" }] },
      { ...emptyBingoStore, words: [word, word] },
      { ...emptyBingoStore, words: [{ ...word, clues: [{ k: "def", s: "   " }] }] },
      { ...emptyBingoStore, words: [{ ...word, clues: [{ k: "pic", p: { t: "script" } }] }] },
    ]) expect((await POST(req(bad))).status, JSON.stringify(bad).slice(0, 60)).toBe(400);
    expect(put).not.toHaveBeenCalled();
  });
  it("saves with the strong ETag, and bumps the revision", async () => {
    stored({ ...emptyBingoStore, revision: 3 });
    vi.mocked(head).mockResolvedValue({ etag: '"strong"' } as Awaited<ReturnType<typeof head>>);
    const next = { revision: 3, words: [word], hidden: ["shapes-kite"] };
    const r = await POST(req(next));
    expect(await r.json()).toEqual({ ...next, revision: 4 });
    expect(put).toHaveBeenCalledWith("bingo-questions.json", expect.any(String), expect.objectContaining({ ifMatch: '"strong"', access: "private" }));
  });
  it("refuses a stale revision and a concurrent write", async () => {
    stored({ ...emptyBingoStore, revision: 5 });
    vi.mocked(head).mockResolvedValue({ etag: '"strong"' } as Awaited<ReturnType<typeof head>>);
    expect((await POST(req({ ...emptyBingoStore, revision: 4 }))).status).toBe(409);
    vi.mocked(put).mockRejectedValue(new BlobPreconditionFailedError());
    expect((await POST(req({ ...emptyBingoStore, revision: 5 }))).status).toBe(409);
  });
});

describe("question bank rules", () => {
  it("the checker's lists match the real bank", () => {
    expect([...bingoPackIds].sort()).toEqual(PACKS.map(p => p.id).sort());
    expect([...bingoLevels]).toEqual(LEVELS.map(l => l.id));
    ALL_WORDS.forEach(w => expect(isStoredWord(toStoredWord(w)), w.id).toBe(true));   // every built-in word, pictures included, passes
    ALL_WORDS.forEach(w => w.clues.forEach(c => { if (c.k === "pic") expect(bingoPicKinds as readonly string[]).toContain(c.p.t); }));
  });
  it("adds, changes, hides and restores questions", () => {
    let s: BingoStore = emptyBingoStore;
    s = saveWord(s, word);
    expect(originOf(s, word.id)).toBe("added");
    const kite = toStoredWord(builtInWord("shapes-kite")!);
    s = saveWord(s, { ...kite, clues: [...kite.clues, { k: "def", s: "Shaped like the toy that flies" }] });
    expect(originOf(s, "shapes-kite")).toBe("changed");
    s = removeWord(s, "shapes-trapezium");
    expect(originOf(s, "shapes-trapezium")).toBe("hidden");
    expect(hiddenWords(s).map(w => w.id)).toEqual(["shapes-trapezium"]);
    expect(isBingoStore(s)).toBe(true);

    rebuildBank(editsOf(s));
    expect(ALL_WORDS.some(w => w.id === word.id)).toBe(true);
    expect(ALL_WORDS.some(w => w.id === "shapes-trapezium")).toBe(false);
    expect(ALL_WORDS.find(w => w.id === "shapes-kite")!.clues.length).toBe(kite.clues.length + 1);
    expect(ALL_WORDS.filter(w => w.id === "shapes-kite").length).toBe(1);

    s = resetWord(resetWord(removeWord(s, word.id), "shapes-kite"), "shapes-trapezium");
    expect(s).toEqual(emptyBingoStore);
    rebuildBank(editsOf(s));
    expect(ALL_WORDS.length).toBe(BUILT_IN_IDS.size);
  });
  it("deleting a question written here deletes it; only built-in ones are 'taken off'", () => {
    const s = removeWord(saveWord(emptyBingoStore, word), word.id);
    expect(s).toEqual(emptyBingoStore);
  });
  it("new ids never clash with a built-in one or each other", () => {
    const a = newWordId("collect", "8x", []);
    const b = newWordId("collect", "8x", [a]);
    expect(a).not.toBe(b);
    expect(BUILT_IN_IDS.has(a)).toBe(false);
    expect(isStoredWord({ ...word, id: a })).toBe(true);
  });
  it("a question added here follows the same rules as every other: one answer, levels, packs", () => {
    const added: StoredWord = { id: "custom-tables-30", word: "30", pack: "tables", lv: "core", clues: [{ k: "def", s: "The 5th multiple of 6", lv: "support" }] };
    rebuildBank(editsOf(saveWord(emptyBingoStore, added)));
    const f = (levels: ("support" | "core" | "stretch")[]) => ({ packs: ["tables"] as PackId[], kinds: ["def", "sym", "pic"] as ("def" | "sym" | "pic")[], levels });
    expect(maxDistinct(f(["support", "core", "stretch"]))).toBeGreaterThanOrEqual(25);
    for (let seed = 1; seed <= 40; seed++) {
      const b = buildBoard(f(["support", "core", "stretch"]), mulberry32(seed))!;
      expect(b.filter(w => w.word === "30").length).toBeLessThanOrEqual(1);     // the built-in 30 and the added 30 never share a board
    }
    expect(eligibleWords(f(["support"])).some(w => w.id === added.id)).toBe(true);
  });
  it("a changed built-in question keeps its place in the conflict rules", () => {
    const sq = toStoredWord(builtInWord("shapes-square")!);
    rebuildBank(editsOf(saveWord(emptyBingoStore, { ...sq, clues: [...sq.clues, { k: "def", s: "A regular quadrilateral" }] })));
    for (let seed = 1; seed <= 30; seed++) {
      const ids = buildBoard({ packs: ["shapes"], kinds: ["def", "sym", "pic"], levels: ["support", "core", "stretch"] }, mulberry32(seed))!.map(w => w.id);
      expect(ids.includes("shapes-square") && ids.includes("shapes-rectangle")).toBe(false);
    }
  });
});
