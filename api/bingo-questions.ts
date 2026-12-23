import { hasDevSession, matchesSecret } from "./_devSession.js";
import { get, head, put, BlobNotFoundError, BlobPreconditionFailedError } from "@vercel/blob";
import { emptyBingoStore, isBingoStore, type BingoStore } from "./_bingoBank.js";

// The shared edits to the Maths Words Bingo question bank, in one private JSON file (the same pattern as the project dashboard).
// Anyone can read it (the games load it); only a Developing-tools session or the admin key can change it.
const path = "bingo-questions.json";
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

function authorised(req: Request) {
  if (hasDevSession(req)) return null;
  const key = process.env.DEVELOPING_TOOLS_API_KEY;
  if (!key && !process.env.DEVELOPING_TOOLS_PASSWORD) return json({ error: "The question bank service is not configured." }, 503);
  return matchesSecret(req.headers.get("x-admin-key"), key) ? null : json({ error: "Not authorised." }, 401);
}

async function read(forWrite = false): Promise<{ store: BingoStore; etag?: string }> {
  try {
    const etag = forWrite ? (await head(path)).etag : undefined;
    const result = await get(path, { access: "private", useCache: false });
    if (!result) return { store: emptyBingoStore };
    if (result.statusCode !== 200) throw new Error("Unexpected question bank response");
    const store: unknown = await new Response(result.stream).json();
    if (!isBingoStore(store)) throw new Error("Invalid stored question bank");
    return { store, etag };
  } catch (error) {
    if (error instanceof BlobNotFoundError) return { store: emptyBingoStore };
    throw error;
  }
}

export async function GET() {
  return json((await read()).store);
}

export async function POST(req: Request) {
  const denied = authorised(req);
  if (denied) return denied;
  let proposed: unknown;
  try { proposed = await req.json(); } catch { return json({ error: "Invalid JSON." }, 400); }
  if (!isBingoStore(proposed)) return json({ error: "Invalid question bank. Check every question has an answer, a pack, a level and at least one hint." }, 400);

  const current = await read(true);
  if (current.store.revision !== proposed.revision) return json({ error: "The question bank changed. Reload it and try again." }, 409);
  const store: BingoStore = { ...proposed, revision: proposed.revision + 1 };
  try {
    await put(path, JSON.stringify(store), {
      access: "private", contentType: "application/json", addRandomSuffix: false,
      allowOverwrite: !!current.etag, ...(current.etag ? { ifMatch: current.etag } : {}),
    });
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError || (error instanceof Error && error.message.includes("already exists"))) {
      return json({ error: "The question bank changed. Reload it and try again." }, 409);
    }
    throw error;
  }
  return json(store);
}
